"""Ротация только версий стенда закрытого пакета MAGRAROM."""
import json
import os
import re
from urllib.error import HTTPError
from urllib.request import Request, urlopen

PACKAGE = "https://api.github.com/users/Sokrtt/packages/container/magrarom"
TAG = re.compile(r"staging-[0-9a-f]{40}-(amd64|arm64)")
DIGEST = re.compile(r"sha256:[0-9a-f]{64}")
KEEP = 5


def api(path="", method="GET"):
    request = Request(PACKAGE + path, method=method, headers={
        "Accept": "application/vnd.github+json",
        "Authorization": "Bearer " + os.environ["GH_TOKEN"],
    })
    try:
        with urlopen(request, timeout=20) as response:
            if method == "GET":
                return json.load(response)
            if response.status != 204:
                raise RuntimeError(f"Неожиданный ответ GHCR {response.status}")
    except HTTPError as error:
        raise SystemExit(f"{method} {path} — HTTP {error.code}. Проверьте доступ Actions "
                         "к пакету magrarom. Для удаления требуется Admin.") from None


def versions():
    page = 1
    seen = set()
    while True:
        batch = api(f"/versions?per_page=100&page={page}")
        for item in batch:
            if item["id"] in seen:
                raise SystemExit("Список версий изменился во время чтения")
            seen.add(item["id"])
            yield item
        if len(batch) < 100:
            return
        page += 1


def plan(items, protected):
    counts = {"amd64": 0, "arm64": 0}
    for item in sorted(items, key=lambda v: (v["created_at"], v["id"]), reverse=True):
        tags = item["metadata"]["container"]["tags"]
        match = TAG.fullmatch(tags[0]) if len(tags) == 1 else None
        if not match or not DIGEST.fullmatch(item["name"]):
            print("Пропуск", item["id"], tags)
            continue
        arch = match[1]
        counts[arch] += 1
        if counts[arch] <= KEEP or item["name"] in protected:
            print("Сохранить", tags[0], item["name"])
        else:
            print("К удалению", tags[0], item["name"])
            yield item


def main():
    package = api()
    if (package["name"], package["package_type"], package["visibility"]) != (
        "magrarom", "container", "private"
    ):
        raise SystemExit("Ожидался закрытый контейнерный пакет magrarom")
    protected = set(os.getenv("PROTECTED_DIGESTS", "").replace(",", " ").split())
    if not all(DIGEST.fullmatch(value) for value in protected):
        raise SystemExit("Некорректный GHCR_PROTECTED_DIGESTS")
    candidates = list(plan(versions(), protected))
    print("Кандидатов на удаление", len(candidates))
    if os.getenv("APPLY") != "true":
        print("Предпросмотр без удаления")
        return
    for item in candidates:
        path = f"/versions/{int(item['id'])}"
        current = api(path)
        if any(current[key] != item[key] for key in ("id", "name", "metadata", "updated_at")):
            raise SystemExit("Версия изменилась после формирования плана")
        api(path, "DELETE")
        print("Удалена версия", item["id"])


if __name__ == "__main__":
    main()
