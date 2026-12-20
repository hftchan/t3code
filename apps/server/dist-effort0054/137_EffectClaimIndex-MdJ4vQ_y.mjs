#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){let e=yield*t;yield*e`DROP INDEX IF EXISTS orchestration_v2_effect_outbox_claim_idx`,yield*e`
    CREATE INDEX orchestration_v2_effect_outbox_claim_idx
    ON orchestration_v2_effect_outbox(status, available_at, created_at, effect_id)
  `});export{n as default};
//# sourceMappingURL=137_EffectClaimIndex-MdJ4vQ_y.mjs.map