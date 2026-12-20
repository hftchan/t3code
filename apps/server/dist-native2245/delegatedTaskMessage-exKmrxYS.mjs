#!/usr/bin/env node

const e=`role = 'user' AND json_valid(payload_json) AND (
  json_extract(payload_json, '$.notification.source.kind') = 'monitor'
  OR json_extract(payload_json, '$.delegatedCompletion') IS NOT NULL
)`;export{e as t};
//# sourceMappingURL=delegatedTaskMessage-exKmrxYS.mjs.map