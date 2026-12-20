export type BaselineModel = "gpt-5-mini" | "claude-haiku-4.5";

export interface AutoRouteDecision {
  task: "inline-completion" | "chat" | "multi-file-edit";
  selectedModel: BaselineModel;
  mode: "auto";
}

export function routeBaselineTask(task: AutoRouteDecision["task"]): AutoRouteDecision {
  return {
    task,
    selectedModel: task === "inline-completion" ? "gpt-5-mini" : "claude-haiku-4.5",
    mode: "auto",
  };
}
