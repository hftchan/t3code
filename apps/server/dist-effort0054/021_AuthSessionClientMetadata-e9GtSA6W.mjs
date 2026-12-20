#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;(yield*e`
    PRAGMA table_info(auth_pairing_links)
  `).some(e=>e.name===`label`)||(yield*e`
      ALTER TABLE auth_pairing_links
      ADD COLUMN label TEXT
    `);let n=yield*e`
    PRAGMA table_info(auth_sessions)
  `;n.some(e=>e.name===`client_label`)||(yield*e`
      ALTER TABLE auth_sessions
      ADD COLUMN client_label TEXT
    `),n.some(e=>e.name===`client_ip_address`)||(yield*e`
      ALTER TABLE auth_sessions
      ADD COLUMN client_ip_address TEXT
    `),n.some(e=>e.name===`client_user_agent`)||(yield*e`
      ALTER TABLE auth_sessions
      ADD COLUMN client_user_agent TEXT
    `),n.some(e=>e.name===`client_device_type`)||(yield*e`
      ALTER TABLE auth_sessions
      ADD COLUMN client_device_type TEXT NOT NULL DEFAULT 'unknown'
    `),n.some(e=>e.name===`client_os`)||(yield*e`
      ALTER TABLE auth_sessions
      ADD COLUMN client_os TEXT
    `),n.some(e=>e.name===`client_browser`)||(yield*e`
      ALTER TABLE auth_sessions
      ADD COLUMN client_browser TEXT
    `)});export{n as default};
//# sourceMappingURL=021_AuthSessionClientMetadata-e9GtSA6W.mjs.map