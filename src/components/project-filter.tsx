"use client";

import { Check } from "lucide-react";
import { useSyncExternalStore, type ReactNode } from "react";

const changeEvent = "projectfilterchange";
const param = "group";

function subscribe(onChange: () => void) {
  window.addEventListener(changeEvent, onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener(changeEvent, onChange);
    window.removeEventListener("popstate", onChange);
  };
}

const readGroup = () => new URLSearchParams(window.location.search).get(param);

/** Lựa chọn nằm trên URL (?group=...) nên bấm Back vẫn giữ. Giá trị lạ thì hiện tất cả. Không có JavaScript thì ẩn bộ lọc. */
export function ProjectFilter({
  groups,
  labels,
  children,
}: {
  groups: { value: string; id: string }[];
  labels: { filter: string; all: string };
  children: ReactNode;
}) {
  const requested = useSyncExternalStore(subscribe, readGroup, () => null);
  const current = groups.find(({ id }) => id === requested);

  function select(id: string | null) {
    const url = new URL(window.location.href);
    if (id) url.searchParams.set(param, id);
    else url.searchParams.delete(param);
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event(changeEvent));
  }

  return (
    <div data-filter={current?.id}>
      <div role="group" aria-label={labels.filter} className="requires-js mb-6 flex flex-wrap gap-2 md:mb-8">
        {[{ id: null, value: labels.all }, ...groups].map(({ id, value }) => {
          const selected = id === (current?.id ?? null);
          return (
            <button
              key={value}
              type="button"
              lang={id ? "en" : undefined}
              aria-pressed={selected}
              onClick={() => select(id)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-control border px-4 text-small ${
                selected
                  ? "border-accent bg-surface font-semibold text-primary"
                  : "border-interactive text-secondary hover:bg-muted hover:text-primary"
              }`}
            >
              {selected && <Check aria-hidden="true" size={16} className="text-accent" />}
              {value}
            </button>
          );
        })}
      </div>
      {children}
    </div>
  );
}
