#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";let e;function graphemeSegmenter(){return e??=new Intl.Segmenter(void 0,{granularity:`grapheme`})}function graphemePrefix(e,t){if(t<=0)return``;if(e.length<=t)return e;let n=graphemeSegmenter().segment(e.slice(0,t+2)),r=n.containing(t).index;for(;r>0&&/^\p{M}/u.test(e.slice(r,r+2));)r=n.containing(r-1).index;return e.slice(0,r)}export{graphemeSegmenter as n,graphemePrefix as t};
//# sourceMappingURL=graphemePrefix-R57_mOeU.mjs.map