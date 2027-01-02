"use client";

import { Check, Monitor, Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { readStorage, storageKeys, writeStorage } from "@/lib/storage";
import { DisclosureMenu } from "./disclosure-menu";

const options = [
  { value: "light", Icon: Sun },
  { value: "dark", Icon: Moon },
  { value: "system", Icon: Monitor },
] as const;
type Theme = (typeof options)[number]["value"];

const changeEvent = "themechange";

function getTheme(): Theme {
  const value = document.documentElement.dataset.theme;
  return value === "light" || value === "dark" ? value : "system";
}

function applyTheme(theme: string | null) {
  const root = document.documentElement;
  if (theme === "light" || theme === "dark") root.dataset.theme = theme;
  else delete root.dataset.theme;
  window.dispatchEvent(new Event(changeEvent));
}

function subscribe(onChange: () => void) {
  // Đồng bộ khi người dùng đổi giao diện ở một tab khác.
  const onStorage = (event: StorageEvent) => {
    if (event.key === storageKeys.theme || event.key === null)
      applyTheme(readStorage(storageKeys.theme));
  };
  window.addEventListener(changeEvent, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(changeEvent, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function ThemeMenu({
  labels,
  placement,
}: {
  labels: Record<Theme | "label", string>;
  placement: "below" | "above";
}) {
  const current = useSyncExternalStore<Theme>(subscribe, getTheme, () => "system");

  return (
    <DisclosureMenu
      label={`${labels.label}: ${labels[current]}`}
      icon={options.map(({ value, Icon }) => (
        <Icon
          key={value}
          aria-hidden="true"
          size={20}
          strokeWidth={1.8}
          className={`theme-icon theme-icon-${value}`}
        />
      ))}
      className="requires-js"
      popoverClassName={placement === "below" ? "top-13" : "bottom-13"}
    >
      {options.map(({ value, Icon }) => (
        <button
          key={value}
          type="button"
          aria-pressed={current === value}
          onClick={() => {
            writeStorage(storageKeys.theme, value === "system" ? null : value);
            applyTheme(value);
          }}
          className="flex min-h-11 w-full items-center gap-2.5 rounded-[6px] px-3 text-left text-small whitespace-nowrap hover:bg-muted"
        >
          <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
          {labels[value]}
          {/* Luôn giữ chỗ cho dấu chọn để menu không đổi chiều rộng. */}
          <Check
            aria-hidden="true"
            size={16}
            className={`ml-auto shrink-0 text-accent ${current === value ? "" : "invisible"}`}
          />
        </button>
      ))}
    </DisclosureMenu>
  );
}
