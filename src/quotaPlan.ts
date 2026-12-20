export interface CopilotFreeQuota {
  monthlyCompletionsLimit: number;
  monthlyChatLimit: number;
  usedCompletions: number;
  usedChat: number;
}

export interface QuotaSummary {
  remainingCompletions: number;
  remainingChat: number;
  completionsPct: number;
  chatPct: number;
}

export function evaluateFreeQuota(usedCompletions: number, usedChat: number): QuotaSummary {
  const limitC = 2000;
  const limitChat = 50;
  return {
    remainingCompletions: Math.max(0, limitC - usedCompletions),
    remainingChat: Math.max(0, limitChat - usedChat),
    completionsPct: Number(((Math.min(usedCompletions, limitC) / limitC) * 100).toFixed(1)),
    chatPct: Number(((Math.min(usedChat, limitChat) / limitChat) * 100).toFixed(1)),
  };
}
