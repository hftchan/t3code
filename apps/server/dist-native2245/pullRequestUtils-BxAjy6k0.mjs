#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{F_ as e,Wa as t,Xa as n}from"./Schema-CJjxrQG8.mjs";function trimOptionalString(e){let t=e?.trim()??``;return t.length>0?t:null}function isCommitSha(e){return/^[0-9a-f]{7,64}$/i.test(e)}function toIsoUtc(r){return e(n(r),{onNone:()=>r,onSome:t})}function normalizeRefName(e){return e.replace(/^refs\/heads\//,``)}function normalizeHost(e){return e.trim().toLowerCase()}export{trimOptionalString as a,toIsoUtc as i,normalizeHost as n,normalizeRefName as r,isCommitSha as t};
//# sourceMappingURL=pullRequestUtils-BxAjy6k0.mjs.map