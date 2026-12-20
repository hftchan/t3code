#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import*as e from"node:path";function expandHomePath(t,n){return t&&(t===`~`?n:t.startsWith(`~/`)||t.startsWith(`~\\`)?e.join(n,t.slice(2)):t)}const t=/* @__PURE__ */ new Set([`CODEX_HOME`,`CLAUDE_CONFIG_DIR`,`GROK_HOME`]);function expandHomeVariable(e,n,r){return t.has(e)?expandHomePath(n,r):n}export{expandHomeVariable as n,expandHomePath as t};
//# sourceMappingURL=pathExpansion-DhwHvRgh.mjs.map