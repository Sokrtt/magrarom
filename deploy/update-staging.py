#!/usr/bin/env python3
"""На VPS запускается только установленная локально копия, без git pull."""
import fcntl
import json
import os
from pathlib import Path
import re
import subprocess
import time
from urllib.request import Request, urlopen

ROOT = Path("/var/www/magrarom")
REPO = "Sokrtt/magrarom"
WORKFLOW = "staging-image.yml"
IMAGE = "ghcr.io/sokrtt/magrarom@sha256:"
HOST = "magrarom.sssklad.ru"
SITE = "https://" + HOST
COMPOSE = ["docker", "compose", "-f", "compose.staging.yaml"]


def api(path):
    req = Request(f"https://api.github.com/repos/{REPO}/{path}",
                  headers={"Accept": "application/vnd.github+json", "User-Agent": "magrarom-staging"})
    with urlopen(req, timeout=15) as response:
        return json.load(response)


def command(*args, timeout=120, env=None):
    return subprocess.check_output(args, text=True, timeout=timeout, env=env).strip()


def save(name, value):
    tmp = Path(name + ".new")
    tmp.write_text(value + "\n")
    tmp.replace(name)


def reference(value):
    if not re.fullmatch(re.escape(IMAGE) + "[0-9a-f]{64}", value):
        raise ValueError("Недопустимый адрес образа")
    return value


def current():
    return reference(Path(".env").read_text().strip().removeprefix("MAGRAROM_IMAGE="))


def check(ref):
    container = command(*COMPOSE, "ps", "-q", "site")
    state = command("docker", "inspect", "-f", "{{.Config.Image}} {{.State.Health.Status}}", container)
    if state != ref + " healthy":
        raise RuntimeError("Образ или статус контейнера не соответствует ожидаемому")
    for path, marker in [("/", 'rel="canonical" href="' + SITE + '/"'),
                         ("/catalog", 'name="robots" content="noindex'),
                         ("/contacts", 'rel="canonical" href="' + SITE + '/contacts"'),
                         ("/robots.txt", "Disallow: /")]:
        result = command("curl", "--noproxy", "*", "--silent", "--show-error", "--max-time", "8",
                         "--resolve", HOST + ":443:127.0.0.1", "--write-out", "\n%{http_code}",
                         SITE + path)
        body, status = result.rsplit("\n", 1)
        if status != "200" or marker not in body:
            raise RuntimeError(f"Ошибка проверки {path}, HTTP {status}")


def activate(ref):
    command(*COMPOSE, "up", "-d", "--no-build", "--pull", "never", "--no-deps",
            "--wait", "--wait-timeout", "90", "site", env={**os.environ, "MAGRAROM_IMAGE": ref})
    # Nginx может держать прежний IP контейнера в DNS-кеше 10 секунд.
    for attempt in range(6):
        try:
            check(ref)
            return
        except (RuntimeError, subprocess.SubprocessError):
            if attempt == 5:
                raise
            time.sleep(3)


def rollback():
    key, old = Path(".pending").read_text().split()
    print("Откат на", old, flush=True)
    activate(reference(old))
    save(".env", "MAGRAROM_IMAGE=" + old)
    save(".processed", key)
    Path(".pending").unlink()
    print("Предыдущая версия восстановлена и проверена", flush=True)


def deploy(key, new):
    old = current()
    check(old)
    previous = Path(".previous")
    stale = reference(previous.read_text().strip().removeprefix("MAGRAROM_IMAGE=")) if previous.exists() else None
    save(".pending", key + " " + old)
    try:
        activate(new)
        save(".previous", "MAGRAROM_IMAGE=" + old)
        save(".env", "MAGRAROM_IMAGE=" + new)
        save(".processed", key)
        Path(".pending").unlink()
    except Exception:
        rollback()
        raise
    print("Успешное обновление", key, new, flush=True)
    # Удаляем только устаревшую ссылку этого стенда, без глобальной очистки Docker.
    if stale and stale not in (old, new):
        subprocess.run(["docker", "image", "rm", stale], check=False)



def main():
    os.umask(0o077)
    os.chdir(ROOT)
    with open(".deploy.lock", "a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        if Path(".pending").exists():
            rollback()
            return
        runs = api(f"actions/workflows/{WORKFLOW}/runs?branch=main&event=push&per_page=1")["workflow_runs"]
        if not runs or runs[0]["conclusion"] != "success":
            return
        run = runs[0]
        if (run["head_branch"] != "main" or run["event"] != "push"
                or run["head_repository"]["full_name"].lower() != REPO.lower()
                or run["path"] != ".github/workflows/" + WORKFLOW):
            raise RuntimeError("Неожиданный источник сборки")
        key = f'{int(run["id"])}-{int(run["run_attempt"])}'
        if Path(".processed").exists() and Path(".processed").read_text().strip() == key:
            return
        sha = run["head_sha"]
        if not re.fullmatch("[0-9a-f]{40}", sha):
            raise ValueError("Неверный SHA")
        jobs = api(f'actions/runs/{int(run["id"])}/attempts/{int(run["run_attempt"])}/jobs')["jobs"]
        # Digest передаётся в имени задания verify в staging-image.yml.
        prefix = "Проверка GHCR — "
        job, = [j for j in jobs if j["name"].startswith(prefix) and j["conclusion"] == "success"]
        new = reference(job["name"].removeprefix(prefix))
        if new == current():
            check(new)
            save(".processed", key)
            return
        command("docker", "pull", "--platform", "linux/amd64", new, timeout=300)
        label = '{{.Architecture}} {{index .Config.Labels "org.opencontainers.image.revision"}}'
        if command("docker", "image", "inspect", "--format", label, new) != "amd64 " + sha:
            raise RuntimeError("Архитектура или коммит не совпадают")
        if api("git/ref/heads/main")["object"]["sha"] != sha:
            print("В main уже есть более свежий коммит, пропуск", key)
            save(".processed", key)
            return
        deploy(key, new)


if __name__ == "__main__":
    main()
