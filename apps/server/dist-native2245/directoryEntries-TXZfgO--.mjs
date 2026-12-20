#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{Wc as e,zl as t}from"./Schema-CJjxrQG8.mjs";const compareEntryNames=(e,t)=>e.name<t.name?-1:+(e.name>t.name),directoryCandidateNames=e=>e.filter(({type:e})=>e===`Directory`||e===`SymbolicLink`||e===`Unknown`).map(({name:e})=>e),resolveEntryType=(n,r,i)=>i===`SymbolicLink`||i===`Unknown`?n.stat(r).pipe(e(e=>e.type)):t(i);export{directoryCandidateNames as n,resolveEntryType as r,compareEntryNames as t};
//# sourceMappingURL=directoryEntries-TXZfgO--.mjs.map