#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";function signalProcessGroup(e,t){if(!Number.isSafeInteger(e)||e<=1)throw Object.assign(/* @__PURE__ */ Error(`kill ESRCH: not a spawned process group (${e})`),{code:`ESRCH`});process.kill(-e,t)}export{signalProcessGroup as t};
//# sourceMappingURL=processGroup-BeyNAIEL.mjs.map