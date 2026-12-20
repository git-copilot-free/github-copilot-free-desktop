import { SUPPORTED_EDITORS } from "./editorSetup.js";
import { routeBaselineTask } from "./modelAuto.js";
import { evaluateFreeQuota } from "./quotaPlan.js";

const usedC = Number(process.argv[3] ?? 240);
const usedChat = Number(process.argv[5] ?? 12);

console.log(
  JSON.stringify(
    {
      tier: "GitHub Copilot Free",
      quota: evaluateFreeQuota(usedC, usedChat),
      autoRouting: [routeBaselineTask("inline-completion"), routeBaselineTask("chat")],
      editors: SUPPORTED_EDITORS,
    },
    null,
    2
  )
);
