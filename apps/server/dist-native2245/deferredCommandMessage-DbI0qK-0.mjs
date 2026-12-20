#!/usr/bin/env node

const e=` 	
\r\v\f\u00A0\u1680\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF`,t=`role = 'user' AND json_valid(payload_json) AND trim(json_extract(payload_json, '$.text'), '${e}') GLOB '/*'`;export{e as n,t};
//# sourceMappingURL=deferredCommandMessage-DbI0qK-0.mjs.map