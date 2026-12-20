#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{pc as e,ul as t}from"./Schema-CJjxrQG8.mjs";import{i as n,r}from"./Argument-CPLaHpqQ.mjs";import{a as i,c as a,t as o}from"./Command-CkiYlvK5.mjs";const s=o(`__claude-history`,{method:r(`method`),sessionId:r(`session-id`),options:r(`options`).pipe(n)}).pipe(i,a(({method:n,sessionId:r,options:i})=>t(()=>import(`./claudeHistoryWorker-xSneyoM_.mjs`)).pipe(e(({runClaudeHistoryWorker:e})=>t(()=>e(n,r,i._tag===`Some`?i.value:void 0))))));export{s as claudeHistoryCommand};
//# sourceMappingURL=claudeHistory-Doxyr0rI.mjs.map