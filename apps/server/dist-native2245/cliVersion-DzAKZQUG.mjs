#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{t as e}from"./package-DG_nP01P.mjs";function printCliVersion(){let{NO_COLOR:t,FORCE_COLOR:n,TERM:r}=process.env,i=r!==`dumb`&&!t&&(!!n&&n!==`0`&&n.toLowerCase()!==`false`||process.stdout.isTTY===!0),{version:a}=e;process.stdout.write(i?`\x1b[1mt3\x1b[0m \x1b[2mv\x1b[0m\x1b[1m${a}\x1b[0m\n`:`t3 v${a}\n`)}export{printCliVersion};
//# sourceMappingURL=cliVersion-DzAKZQUG.mjs.map