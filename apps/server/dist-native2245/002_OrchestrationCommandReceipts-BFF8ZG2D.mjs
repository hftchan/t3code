#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{r as e}from"./SqlClient-BGNH7kZk.mjs";import{kc as t}from"./Schema-CJjxrQG8.mjs";var n=t(function*(){let t=yield*e;yield*t`
    CREATE TABLE IF NOT EXISTS orchestration_command_receipts (
      command_id TEXT PRIMARY KEY,
      aggregate_kind TEXT NOT NULL,
      aggregate_id TEXT NOT NULL,
      accepted_at TEXT NOT NULL,
      result_sequence INTEGER NOT NULL,
      status TEXT NOT NULL,
      error TEXT
    )
  `,yield*t`
    CREATE INDEX IF NOT EXISTS idx_orch_command_receipts_aggregate
    ON orchestration_command_receipts(aggregate_kind, aggregate_id)
  `,yield*t`
    CREATE INDEX IF NOT EXISTS idx_orch_command_receipts_sequence
    ON orchestration_command_receipts(result_sequence)
  `});export{n as default};
//# sourceMappingURL=002_OrchestrationCommandReceipts-BFF8ZG2D.mjs.map