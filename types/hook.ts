export type HookCategory =
  | "Safety"
  | "Automation"
  | "Notifications"
  | "Formatting"
  | "Observability"
  | "Context"
  | "Testing";

export type HookType = "command" | "http" | "prompt" | "agent";

export type Hook = {
  id: string;
  name: string;
  category: HookCategory;
  description: string;
  repoUrl: string;
  event: string;
  type: HookType;
  author: string;
};
