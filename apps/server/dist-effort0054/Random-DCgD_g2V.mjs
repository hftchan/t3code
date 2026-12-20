#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{bd as e,pu as t,zl as n}from"./Schema-CJjxrQG8.mjs";const r=e,randomWith=e=>t(t=>n(e(t.getRef(r)))),i=/*#__PURE__*/ randomWith(e=>e.nextDoubleUnsafe()),nextIntBetween=(e,t,n)=>{let r=n?.halfOpen===!0?0:1;return randomWith(n=>{let i=Math.ceil(e),a=Math.floor(t);return Math.floor(n.nextDoubleUnsafe()*(a-i+r))+i})};export{nextIntBetween as n,i as t};
//# sourceMappingURL=Random-DCgD_g2V.mjs.map