#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;(yield*e`
    PRAGMA table_info(auth_pairing_links)
  `).some(e=>e.name===`proof_key_thumbprint`)||(yield*e`
      ALTER TABLE auth_pairing_links
      ADD COLUMN proof_key_thumbprint TEXT
    `)});export{n as default};
//# sourceMappingURL=032_AuthPairingProofKeyThumbprint-BVb9z1OZ.mjs.map