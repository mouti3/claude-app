import { Hook } from "@/types/hook";

export const hooks: Hook[] = [
  {
    id: "block-env-edits",
    name: "Block .env File Edits",
    category: "Safety",
    description:
      "Prevents Claude from reading or modifying .env files and other secrets. Blocks the tool call before it executes.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    event: "PreToolUse",
    type: "command",
    author: "karanb192",
  },
  {
    id: "block-force-push",
    name: "Prevent Force Push",
    category: "Safety",
    description:
      "Intercepts Bash tool calls and blocks any git push --force command to protect shared branches.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    event: "PreToolUse",
    type: "command",
    author: "karanb192",
  },
  {
    id: "auto-prettier",
    name: "Auto Prettier Formatter",
    category: "Formatting",
    description:
      "Runs Prettier on any file Claude edits, immediately after the write completes. Keeps code consistently formatted.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
    event: "PostToolUse",
    type: "command",
    author: "disler",
  },
  {
    id: "auto-eslint-fix",
    name: "Auto ESLint Fix",
    category: "Formatting",
    description:
      "Runs eslint --fix on edited TypeScript/JavaScript files after every write. Catches lint errors before Claude sees them.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
    event: "PostToolUse",
    type: "command",
    author: "disler",
  },
  {
    id: "desktop-notify-stop",
    name: "Desktop Notification on Stop",
    category: "Notifications",
    description:
      "Sends a native OS desktop notification when Claude finishes a task so you can step away while it works.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    event: "Stop",
    type: "command",
    author: "karanb192",
  },
  {
    id: "slack-ping-complete",
    name: "Slack Ping on Completion",
    category: "Notifications",
    description:
      "Posts a Slack message to a configured channel when Claude stops, including the session summary.",
    repoUrl: "https://github.com/johnlindquist/claude-hooks",
    event: "Stop",
    type: "http",
    author: "johnlindquist",
  },
  {
    id: "tool-event-logger",
    name: "Tool Event Logger",
    category: "Observability",
    description:
      "Appends every tool call and its result to a structured JSONL log file for auditing and debugging Claude sessions.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
    event: "PostToolUse",
    type: "command",
    author: "disler",
  },
  {
    id: "multi-agent-dashboard",
    name: "Multi-Agent Observability Dashboard",
    category: "Observability",
    description:
      "Streams hook events to a real-time dashboard so you can monitor multiple Claude agents working in parallel.",
    repoUrl: "https://github.com/disler/claude-code-hooks-multi-agent-observability",
    event: "PostToolUse",
    type: "http",
    author: "disler",
  },
  {
    id: "context-reinject",
    name: "Context Re-injection After Compaction",
    category: "Context",
    description:
      "Re-injects a project context prompt after Claude compacts its conversation, preventing loss of key instructions.",
    repoUrl: "https://github.com/hesreallyhim/awesome-claude-code",
    event: "PostCompact",
    type: "prompt",
    author: "hesreallyhim",
  },
  {
    id: "auto-run-tests",
    name: "Auto Run Tests After Edit",
    category: "Testing",
    description:
      "Automatically runs the relevant test suite after Claude edits a source file, surfacing failures immediately.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
    event: "PostToolUse",
    type: "command",
    author: "disler",
  },
  {
    id: "verify-tests-before-stop",
    name: "Verify Tests Pass Before Stop",
    category: "Testing",
    description:
      "Checks that the test suite is green before allowing Claude to declare a task complete. Blocks premature stops.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    event: "Stop",
    type: "command",
    author: "karanb192",
  },
  {
    id: "direnv-integration",
    name: "direnv Integration",
    category: "Automation",
    description:
      "Runs direnv allow automatically when Claude changes the working directory, keeping environment variables in sync.",
    repoUrl: "https://github.com/johnlindquist/claude-hooks",
    event: "CwdChanged",
    type: "command",
    author: "johnlindquist",
  },
];
