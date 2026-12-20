#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";function quoteColonPlainScalars(e){return e.replace(/^([\w-]+:[ \t]*)([^\r\n]*)/gm,(e,t,n)=>{let r=n.search(/[ \t]#/),i=r===-1?n.length:r;if(r!==-1)for(;i>0&&(n[i-1]===` `||n[i-1]===`	`);)--i;let a=n.slice(0,i);return!/:[ \t]/.test(a)||/^(?:["'[\]{}|>&*!#%@`]|[-?:](?:[ \t]|$))/.test(a)?e:`${t}${JSON.stringify(a)}${n.slice(i)}`})}export{quoteColonPlainScalars as t};
//# sourceMappingURL=skillFrontmatter-BsSUm2yU.mjs.map