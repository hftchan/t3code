#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import*as e from"node:readline";import*as t from"node:dns";function runPeerNameLookupWorker(){e.createInterface({input:process.stdin}).on(`line`,e=>{let{id:n,host:r,options:i}=JSON.parse(e);t.lookup(r,{...i,all:!0},(e,t)=>{let r=e===null?{id:n,addresses:t}:{id:n,code:e.code,message:e.message};process.stdout.write(`${JSON.stringify(r)}\n`)})})}export{runPeerNameLookupWorker};
//# sourceMappingURL=peerNameLookupWorker-DIonf6rb.mjs.map