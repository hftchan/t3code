#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import*as e from"node:child_process";const t=`/usr/bin/env`;let n;const supportsEnvChdir=()=>n??=new Promise(n=>e.execFile(t,[`-C`,`/`,`--`,`/bin/sh`,`-c`,`:`],e=>n(e===null)));function envTrampoline(e,n,r){if(!(e===``||e===`-`||e.includes(`=`)))return{command:t,args:[...r===void 0?[]:[`-C`,r],`--`,e,...n]}}export{supportsEnvChdir as n,envTrampoline as t};
//# sourceMappingURL=envTrampoline-JIyHC0FC.mjs.map