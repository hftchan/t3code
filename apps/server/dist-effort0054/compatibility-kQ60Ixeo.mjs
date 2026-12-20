#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{ru as e}from"./Schema-CJjxrQG8.mjs";const noCompatibilityPolicy=()=>e;function brokenVersionDetail(e){if(e.advisory?.status!==`broken`)return;let t=e.advisory.recommendedVersion??e.advisory.recommendedRange??`a newer version`;return`${e.name} ${e.version} does not work with this T3 Code release. ${e.action??`Update ${e.name}`} to ${t}, then retry.`}export{noCompatibilityPolicy as n,brokenVersionDetail as t};
//# sourceMappingURL=compatibility-kQ60Ixeo.mjs.map