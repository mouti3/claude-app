"use client";

import { HookCategory } from "@/types/hook";

const categories: Array<HookCategory | "All"> = [
  "All",
  "Safety",
  "Automation",
  "Notifications",
  "Formatting",
  "Observability",
  "Context",
  "Testing",
];

type Props = {
  selected: HookCategory | "All";
  onChange: (category: HookCategory | "All") => void;
};

export default function FilterBar({ selected, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            selected === cat
              ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
              : "border border-black/[.08] dark:border-white/[.12] text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
