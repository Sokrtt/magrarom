"use client";

import { useState } from "react";

export function Share() {
  const [message, setMessage] = useState("");
  async function share() {
    try {
      if (navigator.share) await navigator.share({ title: document.title, url: location.href });
      else {
        await navigator.clipboard.writeText(location.href);
        setMessage("Ссылка скопирована");
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setMessage(location.href);
    }
  }
  return <button onClick={share} aria-live="polite">{message || "Поделиться"}</button>;
}
