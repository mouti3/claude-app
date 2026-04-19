import { Hook, HookCategory } from "@/types/hook";

const categoryColors: Record<HookCategory, string> = {
  Safety: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  Automation: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  Notifications: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  Formatting: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  Observability: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400",
  Context: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  Testing: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
};

export default function HookCard({ hook }: { hook: Hook }) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-black/[.08] dark:border-white/[.1] bg-white dark:bg-zinc-900 p-5 shadow-sm hover:-translate-y-1 transition-transform duration-200">
      <div className="flex items-start justify-between gap-2">
        <h2 className="font-semibold text-base text-zinc-900 dark:text-zinc-50 leading-snug">
          {hook.name}
        </h2>
        <span
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${categoryColors[hook.category]}`}
        >
          {hook.category}
        </span>
      </div>

      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
        {hook.description}
      </p>

      <div className="flex items-center gap-2 flex-wrap">
        <span className="rounded-md bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-xs font-mono text-zinc-600 dark:text-zinc-400">
          {hook.event}
        </span>
        <span className="rounded-md bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-xs font-mono text-zinc-600 dark:text-zinc-400">
          {hook.type}
        </span>
      </div>

      <div className="mt-auto flex items-center justify-between pt-2 border-t border-black/[.06] dark:border-white/[.06]">
        <span className="text-xs text-zinc-400 dark:text-zinc-500">
          @{hook.author}
        </span>
        <a
          href={hook.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-colors"
        >
          View Repo →
        </a>
      </div>
    </div>
  );
}
