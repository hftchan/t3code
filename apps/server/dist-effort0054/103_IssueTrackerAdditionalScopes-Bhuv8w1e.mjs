#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{kc as e}from"./Schema-CJjxrQG8.mjs";import{r as t}from"./SqlClient-BGNH7kZk.mjs";var n=e(function*(){yield*(yield*t)`
    ALTER TABLE issue_tracker_bindings ADD COLUMN additional_scopes TEXT NOT NULL DEFAULT '[]'
  `});export{n as default};
//# sourceMappingURL=103_IssueTrackerAdditionalScopes-Bhuv8w1e.mjs.map