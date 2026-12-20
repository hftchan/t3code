#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){yield*(yield*t)`
    CREATE TABLE IF NOT EXISTS home_widgets (
      widget_id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      elements_json TEXT NOT NULL,
      thread_id TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `});export{n as default};
//# sourceMappingURL=148_HomeWidgets-BcnAFOfT.mjs.map