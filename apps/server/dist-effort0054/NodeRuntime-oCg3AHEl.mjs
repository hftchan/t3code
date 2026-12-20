#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{i as e}from"./Runtime-D0V9QHvU.mjs";const t=/* @__PURE__ */ e(({fiber:e,teardown:t})=>{let n=!1;e.addObserver(e=>{process.removeListener(`SIGINT`,onSigint),process.removeListener(`SIGTERM`,onSigint),t(e,e=>{(n||e!==0)&&process.exit(e)})});function onSigint(){n=!0,e.interruptUnsafe(e.id)}process.on(`SIGINT`,onSigint),process.on(`SIGTERM`,onSigint)});export{t};
//# sourceMappingURL=NodeRuntime-oCg3AHEl.mjs.map