#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{Ss as e,Wc as t}from"./Schema-CJjxrQG8.mjs";import{n}from"./Random-DCgD_g2V.mjs";const r=e(Array.from({length:16},()=>n(0,256,{halfOpen:!0}))).pipe(t(e=>{e[6]=e[6]&15|64,e[8]=e[8]&63|128;let t=e.map(e=>e.toString(16).padStart(2,`0`)).join(``);return`${t.slice(0,8)}-${t.slice(8,12)}-${t.slice(12,16)}-${t.slice(16,20)}-${t.slice(20)}`}));export{r as t};
//# sourceMappingURL=randomUuid-D72sR11-.mjs.map