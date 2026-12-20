#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";function turnScopedSelectionTransition(){return{type:`apply_on_next_turn`}}function acpSelectionTransition(e){return e.current.model!==e.target.model&&!e.sessionCapabilities.sessions.supportsModelSwitchInSession?{type:`reject`,reason:`The active ACP session does not expose a model-switch capability.`}:{type:`apply_on_next_turn`}}export{turnScopedSelectionTransition as n,acpSelectionTransition as t};
//# sourceMappingURL=selectionTransition-BDp48p7t.mjs.map