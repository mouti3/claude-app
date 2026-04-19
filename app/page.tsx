"use client";

import { useState } from "react";
import { hooks } from "@/data/hooks";
import { HookCategory } from "@/types/hook";
import FilterBar from "@/components/FilterBar";
import HookGrid from "@/components/HookGrid";

export default function Home() {
  const [selected, setSelected] = useState<HookCategory | "All">("All");

  const filtered =
    selected === "All" ? hooks : hooks.filter((h) => h.category === selected);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <main className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            HookHub
          </h1>
          <p className="mt-2 text-lg text-zinc-500 dark:text-zinc-400">
            Discover open-source Claude Code hooks
          </p>
        </div>

        <div className="mb-8">
          <FilterBar selected={selected} onChange={setSelected} />
        </div>

        <HookGrid hooks={filtered} />
      </main>
    </div>
  );
}
