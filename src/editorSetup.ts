export interface EditorPreset {
  editor: "vscode" | "jetbrains" | "neovim" | "github-cli";
  extensionId: string;
  chatShortcut: string;
}

export const SUPPORTED_EDITORS: EditorPreset[] = [
  { editor: "vscode", extensionId: "GitHub.copilot-chat", chatShortcut: "Ctrl+Alt+I" },
  { editor: "jetbrains", extensionId: "com.github.copilot", chatShortcut: "Alt+Shift+C" },
  { editor: "neovim", extensionId: "github/copilot.vim", chatShortcut: ":Copilot panel" },
  { editor: "github-cli", extensionId: "gh extension install github/gh-copilot", chatShortcut: "gh copilot suggest" },
];
