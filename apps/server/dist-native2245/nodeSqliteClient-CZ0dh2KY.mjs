#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import*as e from"node:util";import*as t from"node:sqlite";import*as n from"node:worker_threads";import{d as r,n as i}from"./Cache-BPLC5Xhr.mjs";import{$ as a,As as o,Bc as s,Bh as c,Bs as l,Cl as u,Cs as d,Gh as f,Gs as p,Hh as m,Hl as h,Id as ee,Il as g,Kf as te,Ml as ne,Nl as _,O_ as v,Os as y,Ps as b,Qs as re,Rf as ie,Rl as x,Ss as ae,Td as S,Ul as C,Vc as w,Wc as T,Wh as E,Wl as oe,Ws as D,Xh as O,Xs as se,Yf as k,Yh as ce,Zl as le,_c as A,ag as ue,au as j,bc as de,d_ as fe,eg as M,el as pe,eu as N,ey as P,hh as F,iu as me,j_ as he,kc as ge,ks as _e,lu as I,nf as L,o_ as ve,ou as ye,pc as R,pl as z,pu as B,q as V,qd as be,rg as H,rl as xe,ru as U,sl as Se,tc as W,tf as Ce,th as we,ul as G,vc as K,vf as Te,vv as q,wc as Ee,xs as De,zf as Oe,zh as ke,zl as J}from"./Schema-CJjxrQG8.mjs";import{On as Y,g as Ae}from"./Stream-Bn2Ft5-H.mjs";import{a as je,d as Me,i as Ne,l as Pe,n as Fe,o as Ie,r as Le,s as X}from"./SqlClient-BGNH7kZk.mjs";const Z=O(`@t3tools/shared/nodeSqliteClient/ReadOnly`,{defaultValue:()=>void 0}),readOnly=e=>j(t=>t(z(e,Z,t))),connectionOwner=e=>{let t=H(e.context,we);if(t?._tag!==`Span`)return{fiberId:e.id,name:`untraced`};let n=t;for(;n.name===`sqlite`||n.name===`sql.transaction`;){let e=v(n.parent);if(e?._tag!==`Span`)break;n=e}return{fiberId:e.id,name:n.name,traceId:n.traceId,spanId:n.spanId}},annotateAcquired=(e,t,n)=>{let r=H(e.context,we);r?._tag===`Span`&&t!==void 0&&(r.attribute(`db.connection`,t.connection),r.attribute(`db.lock_wait_ms`,t.lockWaitMs),n!==void 0&&(r.attribute(`db.lock_owner_at_start.fiber_id`,n.fiberId),r.attribute(`db.lock_owner_at_start.name`,n.name),n.traceId!==void 0&&r.attribute(`db.lock_owner_at_start.trace_id`,n.traceId),n.spanId!==void 0&&r.attribute(`db.lock_owner_at_start.span_id`,n.spanId)))},Re=O(`@t3tools/shared/nodeSqliteClient/TransactionAcquire`,{defaultValue:()=>void 0});var UnsupportedNodeSqliteVersionError=class extends a()(`UnsupportedNodeSqliteVersionError`,{nodeVersion:V,requirement:V}){get message(){return`Node.js ${this.nodeVersion} is missing required node:sqlite APIs. Upgrade to ${this.requirement}.`}},UnsupportedNodeSqliteOperationError=class extends a()(`UnsupportedNodeSqliteOperationError`,{}){get message(){return`Node SQLite does not support executeStream.`}};const ze=A(`checkNodeSqliteCompat`)(function(){let e=process.versions.node.split(`.`).map(Number),t=e[0]??0,n=e[1]??0;return t===22&&n>=16||t===23&&n>=11||t>=24?I:se(new UnsupportedNodeSqliteVersionError({nodeVersion:process.versions.node,requirement:`Node.js >=22.16, >=23.11, or >=24`}))}),classifyError=(e,t,n)=>(q(e,`errcode`)&&typeof e.errcode==`number`&&!q(e,`errno`)&&Object.assign(e,{errno:e.errcode}),Pe(e,{message:t,operation:n})),isBlob=t=>ArrayBuffer.isView(t)||e.types.isAnyArrayBuffer(t),bindingSize=e=>typeof e==`string`?e.length:isBlob(e)?e.byteLength:0,hasLargeBinding=e=>{try{let t=0;for(let n of e)if((typeof n==`object`||typeof n==`function`)&&n!==null&&!isBlob(n)){for(let e of Object.values(Object.getOwnPropertyDescriptors(n)))if(e.enumerable){if(!(`value`in e))return!0;t+=bindingSize(e.value)}}else t+=bindingSize(n);return t>65536}catch{return!0}},Be=`ERR_SQLITE_NOT_WAL`,Ve=/^\s*PRAGMA\s+incremental_vacuum\s*\(\s*[1-9]\d{0,3}\s*\)/i,He=`
const { parentPort, workerData } = require("node:worker_threads");
const { DatabaseSync } = require("node:sqlite");
const describe = (error) => ({
  message: String(error && error.message ? error.message : error),
  code: error && error.code,
  errcode: error && error.errcode,
  errstr: error && error.errstr,
});
let db;
try {
  // A read-only open cannot be undone by SQL, unlike PRAGMA query_only.
  const next = new DatabaseSync(workerData.filename, {
    readOnly: workerData.readOnly,
    allowExtension: workerData.allowExtension,
  });
  next.exec("PRAGMA busy_timeout = 5000;");
  // Reads the header, so a file that is not a database fails here rather than on first use.
  const mode = String(next.prepare("PRAGMA journal_mode").get().journal_mode).toLowerCase();
  // Without WAL a reader's shared lock blocks the writer's commits, so refuse.
  if (workerData.requireWal && mode !== "wal") {
    throw Object.assign(new Error("database uses journal_mode " + mode + ", not wal"), { code: ${JSON.stringify(Be)} });
  }
  db = next;
  parentPort.postMessage({ type: "ready" });
} catch (error) {
  parentPort.postMessage({ type: "unavailable", ...describe(error) });
}
const statements = new Map();
const prepare = (sql, cached) => {
  if (!cached) return { statement: db.prepare(sql) };
  const entry = statements.get(sql) ?? { statement: db.prepare(sql) };
  statements.delete(sql);
  if (statements.size >= workerData.prepareCacheSize) statements.delete(statements.keys().next().value);
  statements.set(sql, entry);
  return entry;
};
parentPort.on("message", (request) => {
  if (request.type === "close") {
    // Closing lets SQLite checkpoint and remove the WAL, which terminating would skip.
    try {
      if (db !== undefined) db.close();
    } catch {}
    parentPort.close();
    return;
  }
  const { id, values, raw, safeIntegers, received, savepoints, batch } = request;
  let sql = request.sql;
  let operation = "open";
  let iterator;
  let atomic = false;
  try {
    if (db === undefined) throw new Error("database connection is unavailable");
    operation = "execute";
    if (request.atomic) {
      db.exec("BEGIN IMMEDIATE");
      atomic = true;
    }
    for (const savepoint of savepoints) db.exec(savepoint);
    const canceled = () => workerData.readOnly && Atomics.load(received, 1);
    let rows = [];
    let bytes = 0;
    let pendingBatch = false;
    const counts = batch ? [] : undefined;
    for (const query of batch ?? [request]) {
      sql = query.sql;
      operation = "prepare";
      const entry = prepare(sql, query.cached);
      const { statement } = entry;
      operation = "execute";
      entry.hasRows ??= statement.columns().length > 0 || ${Ve}.test(sql);
      if (!entry.hasRows) {
        // A discarded result is read as BigInt: see the same line in the in-process client.
        statement.setReadBigInts(!raw || safeIntegers);
        const result = statement.run(...query.params);
        if (raw) rows = result;
        counts?.push(0);
        continue;
      }
      // A sort or aggregate can scan the entire table before yielding its first row.
      if (canceled()) break;
      statement.setReadBigInts(safeIntegers);
      let count = 0;
      // Node 23.11 returns objects and has no array mode. Atomic batches use objects.
      if (values || statement.setReturnArrays) statement.setReturnArrays(values ?? false);
      iterator = statement.iterate(...query.params);
      for (const row of iterator) {
        let rowBytes = 0;
        for (const key in row) {
          const value = row[key];
          rowBytes += typeof value === "string" ? value.length * 2
            : ArrayBuffer.isView(value) ? value.byteLength : 8;
        }
        if (rows.length > 0 && (rows.length >= 16384 || bytes + rowBytes > 8 * 1024 * 1024)) {
          // Build the next batch during receipt, but allow only one unacknowledged message.
          if (pendingBatch) Atomics.wait(received, 0, 0);
          if (canceled()) break;
          Atomics.store(received, 0, 0);
          parentPort.postMessage({ id, rows, more: true });
          rows = [];
          bytes = 0;
          pendingBatch = true;
        }
        rows.push(row);
        count++;
        bytes += rowBytes;
      }
      counts?.push(count);
    }
    if (pendingBatch) Atomics.wait(received, 0, 0);
    if (atomic) {
      db.exec("COMMIT");
      atomic = false;
    }
    if (counts) parentPort.postMessage({ id, rows, counts });
    else parentPort.postMessage({ id, rows: canceled() ? [] : rows });
  } catch (error) {
    // A step that throws leaves its statement active; an active write blocks every later COMMIT.
    try {
      iterator?.return();
    } catch {}
    if (atomic && db.isTransaction !== false) {
      // Never lend a connection with a failed rollback to another writer.
      try {
        db.exec("ROLLBACK");
      } catch (rollback) {
        // Older node:sqlite versions lack isTransaction, and SQLite can roll back on its own.
        if (!/no transaction is active/i.test(rollback.message)) {
          try { db.close(); } catch {}
          db = undefined;
          parentPort.close();
        }
      }
    }
    // A failed iterator can report its previous SQLite error when the statement is reused.
    statements.delete(sql);
    parentPort.postMessage({ id, error: { operation, ...describe(error) } });
  }
});
`,Q=/* @__PURE__ */ new WeakSet,Ue=O(`@t3tools/shared/nodeSqliteClient/AtomicWrite`,{defaultValue:()=>!1}),We=A(`SqliteClient.withAtomicBatches`)(function*(e,t){return!Q.has(e)||(yield*Z)||he(yield*g(e.transactionService))?yield*e.withTransaction(h(()=>t(t=>e.withTransaction(e.batch(t))))):yield*_(R(e.reserve,n=>t(t=>e.batch(t).pipe(z(e.transactionService,[n,0]),z(Ue,!0)))))}),Ge={open:`Failed to open database`,prepare:`Failed to prepare statement`,execute:`Failed to execute statement`},failed=(e,t,n)=>new X({reason:classifyError(e,t,n)}),failedWith=({message:e,code:t,errcode:n,errstr:r},i)=>failed(Object.assign(Error(e),{code:t,errcode:n,errstr:r}),Ge[i],i),endsReadTransaction=e=>/^\s*ROLLBACK\b|^\s*COMMIT\b/i.test(e),Ke=m(10),qe=m(1),Je=c(1),$=K(function*(e){let t=e.role===`reader`?`Database reader`:`Database writer`,r=e.readOnly,i,a=0,o=[],s,start=()=>{let c=new n.Worker(He,{eval:!0,workerData:{filename:e.filename,readOnly:r,requireWal:e.role===`reader`,allowExtension:!1,prepareCacheSize:200}}),announce=()=>{},l=new Promise(e=>{announce=e}),u,d=/* @__PURE__ */ new Map,stop=t=>{u=t,e.role===`writer`&&(s=t),announce({type:`unavailable`,message:t}),i?.worker===c&&(i=void 0);for(let[e,n]of d)n.resume(n.endsTransaction?{id:e,rows:[]}:{id:e,error:{operation:`execute`,message:t}});d.clear()};c.on(`message`,t=>{if(`type`in t){announce(t),d.size===0&&c.unref();return}let n=d.get(t.id);if(n!==void 0){if(`rows`in t&&t.more){for(let e of t.rows)n.rows.push(e);Atomics.store(n.received,0,1),Atomics.notify(n.received,0)}else if(d.delete(t.id),d.size===0&&c.unref(),e.onReply?.(),`rows`in t&&n.rows.length>0){for(let e of t.rows)n.rows.push(e);n.resume({...t,rows:n.rows})}else n.resume(t)}}),c.on(`error`,e=>stop(`${t} failed: ${e.message}`)),c.on(`exit`,e=>stop(`${t} exited with code ${e}`));let request=t=>B(n=>{let i=`sql`in t&&(r?endsReadTransaction(t.sql):/^\s*ROLLBACK\b/i.test(t.sql));if(u!==void 0)return i?J([]):W(failedWith({message:u},`execute`));let s=!!M(n.context,Fe),l=b(n=>{let r=a++,l=new Int32Array(new SharedArrayBuffer(2*Int32Array.BYTES_PER_ELEMENT));d.set(r,{endsTransaction:i,received:l,rows:[],resume:e=>{if(`error`in e)return n(W(failedWith(e.error,e.error.operation)));if(!e.counts)return n(J(e.rows));let t=0;return n(J(e.counts.map(n=>{let r=e.rows.slice(t,t+n);return t+=n,r})))}}),d.size===1&&c.ref();let u=`sql`in t&&t.cached&&!hasLargeBinding(t.params),f={id:r,safeIntegers:s,...t,cached:u,received:l,savepoints:[...o]};try{c.postMessage(f)}catch(e){throw d.delete(r),d.size===0&&c.unref(),e}if(o.length=0,e.role!==`writer`)return C(()=>{Atomics.store(l,1,1)})});return e.role===`writer`?me(l):l});return i={worker:c,connection:P({execute(e,t,n){let r=request({sql:e,params:t,cached:!0,values:!1,raw:!1});return n?T(r,n):r},...e.role===`writer`&&{executeBatch:K(function*(e){if(yield*Ue){let t=e.map(([e,t])=>({sql:e,params:t,cached:!hasLargeBinding(t)}));return yield*request({batch:t,atomic:!0})}let t=[],n=[t],r=!1;for(let[i,a]of e){let e=hasLargeBinding(a);e&&r&&(t=[],n.push(t)),t.push({sql:i,params:a,cached:!e}),r||=e}return n.length===1?yield*request({batch:t}):(yield*de(n,e=>request({batch:e}))).flat()})},executeRaw(e,t){return request({sql:e,params:t,cached:!0,values:!1,raw:!0})},executeValues(e,t){return request({sql:e,params:t,cached:!0,values:!0,raw:!1})},executeValuesUnprepared(e,t){return request({sql:e,params:t??[],cached:!1,values:!0,raw:!1})},executeUnprepared(e,t,n){let i=r&&/^\s*BEGIN\b/i.test(e)?`BEGIN`:e,a=h(()=>{if(!r&&/^SAVEPOINT effect_sql_\d+$/.test(i))return o.push(i),J([]);let e=/^ROLLBACK TO SAVEPOINT (effect_sql_\d+)$/.exec(i);if(e!==null){let t=o.lastIndexOf(`SAVEPOINT ${e[1]}`);if(t!==-1)return o.splice(t),J([])}return(i===`COMMIT`||i===`ROLLBACK`)&&(o.length=0),request({sql:i,params:t??[],cached:!1,values:!1,raw:!1})});return n?T(a,n):a},executeStream(e,t){return Ae(new UnsupportedNodeSqliteOperationError)}}),started:l},i};yield*De(()=>G(async()=>{let t=i;t!==void 0&&(e.role===`writer`&&await new Promise(e=>{t.worker.once(`exit`,()=>e()),t.worker.ref(),t.worker.postMessage({type:`close`})}),await t.worker.terminate())}));let retire=e=>{i?.worker===e&&(i=void 0),e.terminate()};return h(()=>{if(i===void 0&&s!==void 0)return W(failedWith({message:s},`execute`));let n;try{n=i??start()}catch(e){return W(failed(e,Ge.open,`open`))}let r=G(()=>n.started);return R(B(t=>(M(t.context,Z)??P)(e.role===`reader`?le(r,Ke):_e(r))),e=>{let r=v(e);return r?.type===`ready`?i===n?J(n.connection):W(failedWith({message:`${t} stopped while starting`},`open`)):(retire(n.worker),W(failedWith(r??{message:`${t} did not open the database within ${f(Ke)} ms`},`open`)))})})}),startFailure=e=>{let t=e.reason.cause;return{reason:t instanceof Error?t.message:e.message,permanent:q(t,`code`)&&t.code===Be}},Ye=K(function*(e,t){let n=yield*$({filename:e,role:`reader`,readOnly:!0}),r=yield*ne,i=yield*p(),recover=e=>x(e).pipe(d(n),pe({onSuccess:()=>h(()=>(t.unavailable=!1,s(`SQLite reader worker available again; reads use the reader workers`))),onFailure:t=>{let{reason:n,permanent:r}=startFailure(t);return r?s(`SQLite reader worker retries stopped permanently; reads use the writer`,{reason:n}):recover(ke(E(e,2),Je))}}));return h(()=>t.unavailable?U:n.pipe(T(e=>t.unavailable?void 0:e),D(e=>{if(t.unavailable)return U;t.unavailable=!0;let{reason:n,permanent:a}=startFailure(e);return w(`SQLite reader worker unavailable; reads use the writer`,{reason:n}).pipe(d(a?I:Ee(recover(qe),r)),ye(e=>i),y(void 0))})))}),sqliteVersion=()=>{let e=new t.DatabaseSync(`:memory:`);try{return String(e.prepare(`SELECT sqlite_version() AS version`).get()?.version)}finally{e.close()}},Xe=K(function*(e){let warn=e=>w(`SQLite checkpoint worker unavailable; the writer checkpoints its own WAL`,{reason:e}),t=sqliteVersion(),[r=0,i=0]=t.split(`.`).map(Number);if(r<3||r===3&&i<51){yield*warn(`SQLite ${t} has no NOOP checkpoint`);return}let a=fe(()=>new n.Worker(`
const { parentPort, workerData } = require("node:worker_threads");
const { DatabaseSync } = require("node:sqlite");
let db;
let frames;
let passive;
let idle;
const check = (force) => {
  if (db === undefined) {
    db = new DatabaseSync(workerData.filename);
    db.exec("PRAGMA busy_timeout = 5000;");
    // macOS requires F_FULLFSYNC to flush the drive cache.
    db.exec("PRAGMA checkpoint_fullfsync = ON;");
    frames = db.prepare("PRAGMA wal_checkpoint(NOOP)");
    passive = db.prepare("PRAGMA wal_checkpoint(PASSIVE)");
  }
  const before = frames.get();
  let state = before;
  if (state.log - state.checkpointed >= workerData.frames || (force && state.log > state.checkpointed)) {
    passive.get();
    state = frames.get();
  }
  // The WAL restarts only once every frame is checkpointed, so catch up when writes pause.
  // A reader pinning the WAL stops progress; the next write retries instead of a timer loop.
  const progressed = !force || state.checkpointed > before.checkpointed;
  if (state.log > state.checkpointed && progressed) {
    idle = setTimeout(() => run(true), workerData.idleMs);
  }
  parentPort.postMessage({ type: "checked", log: state.log, checkpointed: state.checkpointed });
};
const run = (force) => {
  clearTimeout(idle);
  try {
    check(force);
  } catch (error) {
    parentPort.postMessage({ type: "failed", message: String(error && error.message ? error.message : error) });
  }
};
parentPort.on("message", () => run(false));
`,{eval:!0,workerData:{filename:e,frames:1e3,idleMs:100}}));if(ve(a)){yield*warn(String(a.failure));return}let o=a.success,s=u(yield*p()),c=!1,stop=e=>{c||(c=!0,o.terminate(),s(warn(e)))};o.on(`message`,e=>{e?.type===`failed`&&stop(String(e.message))}),o.on(`error`,e=>stop(e.message)),o.on(`exit`,e=>stop(`exited with code ${e}`)),o.unref(),yield*De(()=>G(()=>(c=!0,o.terminate())));let l=!1;return()=>{c||l||(l=!0,setTimeout(()=>{l=!1,c||o.postMessage(0)},50))}}),Ze=A(`makeWithDatabase`)(function*(e){yield*ze();let n=Ie(),a=e.filename!==`:memory:`&&e.filename!==``,s=ge(function*(){let n=yield*ne,a=yield*N({try:()=>new t.DatabaseSync(e.filename,{readOnly:e.readonly??!1,allowExtension:!1}),catch:e=>new X({reason:classifyError(e,`Failed to open database`,`open`)})});yield*L(n,N({try:()=>a.close(),catch:e=>new X({reason:classifyError(e,`Failed to close database`,`close`)})}).pipe(Se));let o=/* @__PURE__ */ new WeakMap,hasRows=e=>{let t=o.get(e);if(t!==void 0)return t;let n=e.columns().length>0||Ve.test(e.sourceSQL);return o.set(e,n),n},prepare=e=>N({try:()=>a.prepare(e),catch:e=>new X({reason:classifyError(e,`Failed to prepare statement`,`prepare`)})}),s=yield*r(prepare,{capacity:200,timeToLive:e=>te(e)?c(10):ce}),statementFor=(e,t)=>hasLargeBinding(t)?prepare(e):i(s,e),runStatement=(e,t,n=`rows`)=>B(r=>{let i=!1,a;try{if(e.setReadBigInts(!!M(r.context,Fe)),hasRows(e))i=n===`values`,i&&e.setReturnArrays(!0),a=k(e.all(...t));else{n!==`raw`&&e.setReadBigInts(!0);let r=e.run(...t);a=k(n===`raw`?r:[])}}catch(e){a=Oe(new X({reason:classifyError(e,`Failed to execute statement`,`execute`)}))}if(i)try{e.setReturnArrays(!1)}catch(e){return ie(new X({reason:classifyError(e,`Failed to reset statement result mode`,`resetResultMode`)}))}return a}),run=(e,t,n=!1)=>R(statementFor(e,t),e=>runStatement(e,t,n?`raw`:`rows`)),runValues=(e,t)=>R(statementFor(e,t),e=>runStatement(e,t,`values`));return P({execute(e,t,n){return n?T(run(e,t),n):run(e,t)},executeRaw(e,t){return run(e,t,!0)},executeValues(e,t){return runValues(e,t)},executeValuesUnprepared(e,t){return R(prepare(e),e=>runStatement(e,t??[],`values`))},executeUnprepared(e,t,n){let r=prepare(e).pipe(R(e=>runStatement(e,t??[])));return n?T(r,n):r},executeStream(e,t){return Ae(new UnsupportedNodeSqliteOperationError)}})}),u=yield*Y(1),f=e.writerWorker===!0&&a,p,m=f?yield*$({filename:e.filename,role:`writer`,readOnly:e.readonly??!1,onReply:()=>p?.()}):J(yield*s),ee=yield*m;f&&e.readonly!==!0&&(p=yield*Xe(e.filename),p!==void 0&&(yield*ee.executeUnprepared(`PRAGMA wal_autocheckpoint = 10000`,[],void 0)));let g={unavailable:!1},_=e.readerWorker&&a?yield*de(Array.from({length:4}),()=>T(ae([Ye(e.filename,g),Y(1)]),([e,t])=>({acquire:e,lock:t,claimed:!1}))):[],v=yield*Y(_.length),b=T(m,e=>({name:`writer`,lock:u,connection:e})),x,route=(e,t)=>B(n=>{if(_.length===0||g.unavailable||!M(n.context,Z))return b;let r=d(t(v.take(1)),h(()=>{let t=_.find(e=>!e.claimed);t.claimed=!0;let n=d(C(()=>{t.claimed=!1}),v.release(1));return y(e(n),t)}));return R(z(r,F,!0),e=>R(z(e.acquire,Z,t),t=>t===void 0?b:J({name:`reader`,lock:e.lock,connection:t})))}),acquired=(e,t,n)=>({connection:e.name,lockWaitMs:Number((t.monotonicTimeNanosUnsafe()-n)/1000n)/1e3}),borrower=e=>j(t=>{let n=I,claimed=e=>C(()=>{n=e});return B(n=>{let r=n.getRef(S).monotonicTimeNanosUnsafe();return R(route(claimed,t),n=>t(borrowTarget(n,e,r)))}).pipe(re(h(()=>n)))}),borrowTarget=(e,t,n)=>B(r=>{let i=r.getRef(S),a=e.name===`writer`?x:void 0,o=e.name===`writer`?connectionOwner(r):void 0,s=h(()=>(e.name===`writer`&&(x=o),r.getRef(Te)&&r.getRef(je)&&annotateAcquired(r,acquired(e,i,n),a),t(e.connection))),c=e.name===`writer`?xe(s,()=>C(()=>{x===o&&(x=void 0)})):s;return e.lock.withPermits(1)(c)}),claimedUntilScopeCloses=e=>B(t=>L(ue(t.context,Ce),e)),w=j(e=>B(t=>{let n=t.getRef(S).monotonicTimeNanosUnsafe(),r=t.getRef(Re),i=r?.restore??e;return R(route(claimedUntilScopeCloses,i),e=>{let a=ue(t.context,Ce),o=t.getRef(S),s=e.name===`writer`?x:void 0,c=e.name===`writer`?connectionOwner(t):void 0,l=oe(i(e.lock.take(1)),()=>(e.name===`writer`&&(x=c),r!==void 0&&(r.acquired=acquired(e,o,n),r.ownerAtWaitStart=s),L(a,C(()=>{e.name===`writer`&&x===c&&(x=void 0)}).pipe(d(e.lock.release(1))))));return y(z(l,F,!0),e.connection)})})),isNoTransactionError=e=>{let t=e.reason.cause,n=typeof t==`string`?t:q(t,`message`)&&typeof t.message==`string`?t.message:``;return/no transaction is active/i.test(n)},E=yield*Ne({driver:`node:sqlite`,acquirer:w,borrower,compiler:n,transactionAcquirer:w,beginTransaction:e.readonly===!0?`BEGIN`:`BEGIN IMMEDIATE`,onCommitFailure:e=>l(e.executeUnprepared(`ROLLBACK`,[],void 0),isNoTransactionError,()=>I).pipe(o),spanAttributes:[...e.spanAttributes?Object.entries(e.spanAttributes):[],[`db.system.name`,`sqlite`]]});f&&!e.readonly&&Q.add(E);let D=E.withTransaction;return Object.assign(E,{withTransaction:e=>j(t=>{let n={ownerAtWaitStart:void 0,restore:t},r=B(t=>(annotateAcquired(t,n.acquired,n.ownerAtWaitStart),n.restore=void 0,e));return t(D(r).pipe(z(Re,n)))})})}),layer=e=>ee(Le,Ze(e)).pipe(be(Me));export{readOnly as n,We as r,layer as t};
//# sourceMappingURL=nodeSqliteClient-CZ0dh2KY.mjs.map