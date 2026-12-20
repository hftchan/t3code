#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;(yield*e`
    PRAGMA table_info(peer_environment_links)
  `).some(e=>e.name===`fenced`)||(yield*e`
      ALTER TABLE peer_environment_links ADD COLUMN fenced INTEGER NOT NULL DEFAULT 0
    `)});export{n as default};
//# sourceMappingURL=071_PeerLinkFence-C4XT4ouf.mjs.map