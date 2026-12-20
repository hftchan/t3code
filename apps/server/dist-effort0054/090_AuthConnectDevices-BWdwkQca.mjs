#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t,n=yield*e`
    PRAGMA table_info(auth_pairing_links)
  `;n.some(e=>e.name===`requires_connect_approval`)||(yield*e`
      ALTER TABLE auth_pairing_links
      ADD COLUMN requires_connect_approval INTEGER NOT NULL DEFAULT 0
    `),n.some(e=>e.name===`requested_client_json`)||(yield*e`
      ALTER TABLE auth_pairing_links
      ADD COLUMN requested_client_json TEXT
    `),(yield*e`
    PRAGMA table_info(auth_sessions)
  `).some(e=>e.name===`proof_key_thumbprint`)||(yield*e`
      ALTER TABLE auth_sessions
      ADD COLUMN proof_key_thumbprint TEXT
    `),yield*e`
    CREATE TABLE IF NOT EXISTS auth_connect_devices (
      proof_key_thumbprint TEXT PRIMARY KEY,
      client_json TEXT,
      approved_at TEXT NOT NULL
    )
  `});export{n as default};
//# sourceMappingURL=090_AuthConnectDevices-BWdwkQca.mjs.map