#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";function isRecord(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function stableStringify(e){return Array.isArray(e)?`[${e.map(stableStringify).join(`,`)}]`:isRecord(e)?`{${Object.entries(e).filter(([,e])=>e!==void 0).sort(([e],[t])=>e<t?-1:+(e>t)).map(([e,t])=>`${JSON.stringify(e)}:${stableStringify(t)}`).join(`,`)}}`:JSON.stringify(e)??`null`}export{stableStringify as t};
//# sourceMappingURL=relaySigning-BLVpPkuH.mjs.map