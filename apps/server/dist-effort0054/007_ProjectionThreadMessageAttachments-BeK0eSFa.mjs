#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{r as e}from"./SqlClient-BGNH7kZk.mjs";import{kc as t}from"./Schema-CJjxrQG8.mjs";var n=t(function*(){yield*(yield*e)`
    ALTER TABLE projection_thread_messages
    ADD COLUMN attachments_json TEXT
  `});export{n as default};
//# sourceMappingURL=007_ProjectionThreadMessageAttachments-BeK0eSFa.mjs.map