# github-copilot-free

Workspace configuration kit and TypeScript quota companion for **GitHub Copilot Free** — the zero-cost GitHub tier offering **2,000 inline code completions/month**, **50 chat and agent requests/month**, and Auto model routing across baseline models (**GPT-5 mini** and **Claude Haiku 4.5**) inside Visual Studio Code, JetBrains IDEs, Neovim, and GitHub CLI.

<p align="center">
<img width="516" height="387" alt="image" src="https://github.com/user-attachments/assets/cf389f67-8ef6-4707-aafe-ba7891c45e04" />

<img width="1792" height="732" alt="images2" src="https://github.com/user-attachments/assets/76a1ab9f-d4c1-4b8e-8570-0e837d072506" />

## Monthly Quota Tracking and Auto Model Routing
- **Allowance accounting**: tracks remaining monthly inline completions (`2,000/mo`) and chat/agent budget (`50/mo`) inside [`quotaPlan.ts`](files/src/quotaPlan.ts).
- **Auto baseline routing**: models default Auto selection between `gpt-5-mini` and `claude-haiku-4.5` for low-latency autocomplete and inline chat via [`modelAuto.ts`](files/src/modelAuto.ts).

<p align="center">

  <img width="576" height="303" alt="image" src="https://github.com/user-attachments/assets/40450a07-ecea-48e9-b1ae-a20db2e3ab6c" />


## VS Code, JetBrains, Neovim, and Copilot CLI Setup
1. Generates clean editor settings and keybinding profiles (`Ctrl+Alt+I` Chat, `Ctrl+Shift+I` Edits) through [`editorSetup.ts`](files/src/editorSetup.ts).
2. Inspect local quota budgets via `npx tsx files/src/cli.ts --used-completions 240 --used-chat 12`.

<img width="764" height="401" alt="image" src="https://github.com/user-attachments/assets/8d57e781-66a2-49a9-bb4e-48ece1e87229" />
