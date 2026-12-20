#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{$ as e,$n as t,An as n,As as r,At as i,Bg as a,Cs as o,D as s,Dd as c,F as l,F_ as u,Ga as d,Gf as f,Gt as p,Hl as m,Hn as h,I as g,I_ as _,Id as v,If as y,Il as b,It as x,Ja as S,Jc as C,Jo as ee,Ka as te,Lc as ne,Mc as re,Ml as ie,N as w,Nf as ae,O as T,Os as oe,Pt as se,R_ as ce,Rt as E,Ss as D,Su as le,Tc as ue,Tf as O,Tt as de,Ul as k,Un as fe,Us as A,Ut as j,Vc as pe,Wa as M,Wc as N,Wl as me,Wo as he,Xf as ge,Xh as _e,Y as P,Za as F,Zh as ve,_c as I,_l as ye,a as be,bc as xe,bu as Se,c_ as Ce,cl as we,d_ as Te,do as L,ec as Ee,eo as De,eu as Oe,ey as ke,ft as Ae,if as je,iu as Me,js as Ne,kc as R,lu as Pe,m as Fe,n as z,o_ as Ie,of as Le,p as Re,pc as B,pl as ze,pt as Be,q as V,ro as Ve,tc as He,uf as Ue,uh as We,ul as Ge,vc as H,ws as Ke,xf as qe,xs as Je,zf as Ye,zl as U}from"./Schema-CJjxrQG8.mjs";import{C as Xe,Ct as Ze,Dt as Qe,E as $e,F as et,H as tt,It as nt,L as rt,Ln as it,Lt as at,Nn as ot,Nt as st,On as ct,Ot as lt,Q as ut,Rn as dt,S as ft,T as pt,U as mt,Zt as ht,an as gt,b as _t,dn as vt,et as yt,i as bt,l as xt,on as St,p as Ct,pt as wt,rt as Tt,un as Et,yt as Dt,zn as Ot}from"./Stream-Bn2Ft5-H.mjs";import{C as kt,E as At,a as jt,c as Mt,m as Nt,n as Pt,s as Ft,t as It,y as Lt}from"./Queue-D-CLVDGw.mjs";import{t as Rt}from"./ChildProcessSpawner-CCewrKIR.mjs";import{s as zt}from"./HostProcess-DU2-q7al.mjs";import{Ai as Bt,Ba as Vt,Ci as Ht,Dh as Ut,Dp as Wt,Ea as Gt,Eh as Kt,Fa as qt,Ga as Jt,Gh as W,Ha as Yt,Hh as G,Hm as Xt,Ia as Zt,Ji as Qt,Ka as $t,Li as en,Mi as tn,Na as nn,Oi as rn,Pa as an,Qa as on,Ra as sn,Rh as K,Rn as cn,Si as ln,Th as un,Ti as dn,Ua as fn,Va as pn,Wa as mn,_i as hn,aa as gn,bm as _n,ch as vn,da as yn,ea as bn,ga as xn,ia as Sn,id as Cn,jh as wn,la as Tn,ma as En,mh as Dn,na as On,oa as kn,qa as An,ro as jn,vh as Mn,wh as Nn,wi as Pn,yh as Fn,za as In,zh as Ln,zi as Rn,zn}from"./src-D5gE9Iv1.mjs";import{n as Bn,u as Vn}from"./Cache-BPLC5Xhr.mjs";import{r as Hn}from"./SqlClient-BGNH7kZk.mjs";import{E as Un}from"./config-BPkxavlQ.mjs";import{g as Wn}from"./observability-B0OY1H_L.mjs";import{d as Gn}from"./model-0c6x_jnY.mjs";import{N as Kn,a as qn,b as Jn,c as Yn,d as Xn,g as Zn,i as Qn,l as $n,m as er,s as tr}from"./toolOutput-DN-VBqLP.mjs";import{n as q}from"./nodeSqliteClient-CZ0dh2KY.mjs";import{g as nr}from"./path-CvBdqte3.mjs";import{n as rr}from"./git-BhiUGvfe.mjs";import{t as ir}from"./url-DRqgKjUF.mjs";import{r as ar}from"./sourceControlDefinitions-Dj35xUbB.mjs";import{t as or}from"./hostDrivePath-BmR50I4H.mjs";import{i as sr,o as cr,r as lr}from"./Errors-DLMWLZNR.mjs";import{t as ur}from"./graphemePrefix-R57_mOeU.mjs";import{a as dr,c as fr,n as pr,o as mr,r as hr}from"./orchestrationV2ThreadError-BP9or9ro.mjs";import{a as gr,c as _r,i as vr,n as yr,r as br,t as xr}from"./orchestrationV2PendingBackgroundWork-CTPQLWid.mjs";import{n as Sr,t as Cr}from"./deferredCommandMessage-DbI0qK-0.mjs";import{d as wr}from"./toolActivity-DocAhTDG.mjs";import{n as Tr,r as Er,t as Dr}from"./orchestrationV2Timeline-KmAkAjV3.mjs";import{t as Or}from"./delegatedTaskMessage-exKmrxYS.mjs";import{o as kr}from"./messageSearchIndex-D9593MQ3.mjs";import*as Ar from"node:crypto";var LiveStreamBufferError=class extends e()(`LiveStreamBufferError`,{message:V}){};const jr=/["\\\u0000-\u001f]/;function jsonStringBytes(e){let t=e.length;if(t<=64){let n=2;for(let r=0;r<t;r+=1){let i=e.charCodeAt(r);if(i>=32&&i<=127)n+=i===34||i===92?2:1;else if(i<32)n+=i===10||i===13||i===9||i===8||i===12?2:6;else if(i<2048)n+=2;else if(i>=55296&&i<=57343){if(i<=56319&&r+1<t){let t=e.charCodeAt(r+1);if(t>=56320&&t<=57343){n+=4,r+=1;continue}}n+=6}else n+=3}return n}return jr.test(e)||!e.isWellFormed()?Buffer.byteLength(JSON.stringify(e)):2+Buffer.byteLength(e)}function estimateJsonBytes(e,t=0){switch(typeof e){case`string`:return jsonStringBytes(e);case`number`:return Number.isFinite(e)?Number.isInteger(e)&&e>=0&&e<1e9?e<10?1:e<100?2:e<1e3?3:e<1e4?4:e<1e5?5:e<1e6?6:e<1e7?7:e<1e8?8:9:String(e).length:4;case`boolean`:return e?4:5;case`object`:{if(e===null)return 4;if(t>32)return Buffer.byteLength(JSON.stringify(e)??``);if(d(e))return 26;if(`toJSON`in e&&typeof e.toJSON==`function`)return estimateJsonBytes(e.toJSON(),t+1);if(Array.isArray(e)){let n=2;for(let r=0;r<e.length;r++){r>0&&(n+=1);let i=e[r];n+=i===void 0||typeof i==`function`||typeof i==`symbol`?4:estimateJsonBytes(i,t+1)}return n}if(e instanceof Uint8Array)return 2+e.byteLength*2;let n=2,r=!0,i=e;for(let e in i){if(!Object.hasOwn(i,e))continue;let a=i[e];a!==void 0&&typeof a!=`function`&&typeof a!=`symbol`&&(r||(n+=1),r=!1,n+=jsonStringBytes(e)+1+estimateJsonBytes(a,t+1))}return n}default:return 0}}const Mr=/* @__PURE__ */ new WeakMap;function estimateSerializedBytes(e){let t=Mr.get(e);if(t!==void 0)return t;let n=estimateJsonBytes(e,0);return Mr.set(e,n),n}const Nr=I(`makeLiveStreamBudget`)(function*(e){let t=e?.maxItems??1e3,n=e?.maxSerializedBytes??8388608,r=yield*ae(),i=yield*ae(),s,c=/* @__PURE__ */ new Set,l=0,release=e=>{for(let t of e)c.delete(t)&&(l-=t.serializedBytes)};yield*Je(()=>k(()=>release(c)).pipe(o(y(i,void 0))));let u=m(()=>s?He(s):Pe),d=I(`LiveStreamBudget.overflow`)(function*(e,i){return s??=new LiveStreamBufferError({message:`The live event buffer is full. Resume from the last received sequence.`}),yield*O(r,s),yield*pe(`orchestration live event buffer is full`,{retainedItems:c.size,retainedSerializedBytes:l,nextItems:e,nextSerializedBytes:i,maxItems:t,maxSerializedBytes:n}),yield*s}),retain=(e,r=e)=>m(()=>{if(s)return He(s);let i=estimateSerializedBytes(r),a=c.size+1,o=l+i;if(a>t||o>n)return d(a,o);let u={value:e,serializedBytes:i};return c.add(u),l=o,U(u)}),replace=(e,r,i=e=>e)=>m(()=>{if(s)return He(s);let a=r.map(e=>({value:e,serializedBytes:estimateSerializedBytes(i(e))})),o=c.size+a.length,u=l+a.reduce((e,t)=>e+t.serializedBytes,0);for(let t of e)c.has(t)&&(--o,u-=t.serializedBytes);if(o>t||u>n)return d(o,u);release(e);for(let e of a)c.add(e);return l=u,U(a)}),deliver=e=>tt(R(function*(){yield*u;let t=yield*Le(yield*ie),n={pull:yield*ht(e).pipe(Ue(t))},s=[];return yield*Je(()=>k(()=>{release(s),s=[],n.pull=re})),yield*qe(r).pipe(A({LiveStreamBufferError:e=>k(()=>{n.pull=re}).pipe(o(je(t,Ye(e))),o(k(()=>{let e=new Set(s);for(let t of c)e.has(t)||release([t])})),o(y(i,void 0)))}),ue),R(function*(){release(s),s=[],yield*u;let e=yield*ye(n.pull,qe(r));return s=e,yield*u,a(e,e=>e.value)})})).pipe(st);return{retain,replace,release,deliver,check:u,failed:qe(r),closed:qe(i),usage:k(()=>({retainedItems:c.size,retainedSerializedBytes:l}))}}),Pr=I(`LiveStreamBudget.retainLiveStream`)(function*(e,t){let n=yield*At(),r=!1,i=I(`LiveStreamBudget.close`)(function*(e){r||(r=!0,t.release(yield*Pt(n).pipe(we(()=>[]))),e&&(yield*Ft(n,e)),yield*Lt(n))});return yield*Je(()=>i()),yield*t.failed.pipe(A({LiveStreamBufferError:i}),ue),yield*e.pipe(Qe(e=>t.retain(e).pipe(B(e=>Nt(n,e)),Me)),ye(t.failed),Ee,B(e=>f(e)?Mt(n,e.cause):jt(n)),ue({startImmediately:!0})),mt(n)}),bufferLatestLiveStream=(e,t,n)=>gt(R(function*(){let r=yield*Nr(n),i=yield*It(1),a=yield*ct(1),s=/* @__PURE__ */ new Map,c=!1,close=e=>a.withPermit(R(function*(){c||(c=!0,r.release(s.values()),s.clear(),e&&(yield*Ft(i,e)),yield*Lt(i))}));return yield*Je(()=>close()),yield*r.failed.pipe(A({LiveStreamBufferError:close}),ue),yield*e.pipe(Qe(e=>a.withPermit(R(function*(){if(yield*r.check,c)return;let n=t(e),a=s.get(n);if(a&&a.value.sequence>=e.sequence)return;let o=s.size===0,[l]=yield*r.replace(a?[a]:[],[e]);s.set(n,l),o&&(yield*Nt(i,void 0))}).pipe(Me))),ye(r.failed),Ee,B(e=>f(e)?Mt(i,e.cause):jt(i)),ue({startImmediately:!0})),r.deliver(tt(U(kt(i).pipe(o(a.withPermit(k(()=>{let e=Array.from(s.values()).sort((e,t)=>e.value.sequence-t.value.sequence);return s.clear(),e})))))))})),replayAndBufferProjectedLiveEvents=(e,t)=>gt(R(function*(){let n=yield*Nr(t),r=yield*Le(yield*ie),i=yield*e.subscribe.pipe(Ue(r)),a=e.afterSequence??0,o=yield*Pr(rt(dt(i)).pipe(pt(t=>t.sequence>a&&(e.filter?.(t)??!0)),ut(e.project),ft(je(r,ge))),n),s=gt(e.latestSequence.pipe(N(t=>(a=Math.max(t,e.afterSequence??0),e.replay(t).pipe(pt(t=>e.filter?.(t)??!0),Dt(1),Tt(t=>n.retain(e.project(t))))))));return n.deliver(Ct(s,o.pipe(pt(e=>e.value.sequence>a||(n.release([e]),!1)))))})),turnItemCanChangeUserWait=e=>e.type===`secret_request`||e.type===`link_request`||e.type===`user_message`;function subagentUserWait(e){let t=e.lineage.relationshipToParent===`subagent`&&!$t(e);if(!t&&e.lineage.sideChat!==!0)return null;let n=e.pendingRuntimeRequest;if(t&&n!==null&&n.kind!==`auth_refresh`&&(n.kind!==`user_input`||n.userOnly===!0)&&(e.activityRunStatus!=null||n.kind===`user_input`))return{id:n.id,waitsForInput:n.kind===`user_input`};let r=null;for(let t of e.pendingBackgroundTasks??[]){if(t.needsUserAction!==!0)continue;let e=t.needsUserActionAt??``;(r===null||e>r.at||e===r.at&&t.taskId>r.taskId)&&(r={taskId:t.taskId,at:e})}return r===null?null:{id:r.at===``?`background:${r.taskId}`:`background:${r.taskId}@${r.at}`,waitsForInput:!0}}function buildAgentAwarenessDeepLink(e){return`/threads/${encodeURIComponent(e.environmentId)}/${encodeURIComponent(e.threadId)}`}function projectThreadAwarenessV2(e){let{environmentId:t,project:n,thread:r}=e;if(!pn(r.lineage))return null;let i=e.pendingSubagentRequest??null,a=resolveThreadAwarenessPhaseV2(r,i);if(a===null||a===`completed`&&(r.latestRunStopRequested===!0||r.latestRunQuiet===!0)||r.delegatedFrom!=null&&(a===`completed`||a===`failed`))return null;let o=r.activityRunStatus??r.status;if(r.settledOverride===`settled`&&(a===`completed`||a===`failed`||a===`running`&&o===`completed`)&&!xr(r.pendingBackgroundTasks??[]))return null;let s=a===`completed`?`Review the completed task.`:a===`failed`?`The agent run failed.`:void 0;return{environmentId:t,threadId:r.id,projectTitle:n.title,threadTitle:r.title,phase:a,headline:headlineForPhase(a),...s===void 0?{}:{detail:s},modelTitle:r.modelSelection.model,updatedAt:M(i===null?r.updatedAt:De(r.updatedAt,i.updatedAt)),deepLink:buildAgentAwarenessDeepLink({environmentId:t,threadId:r.id})}}function resolveThreadAwarenessPhaseV2(e,t){if(e.pendingRuntimeRequest?.kind===`user_input`)return`waiting_for_input`;if(e.pendingRuntimeRequest!==null&&e.pendingRuntimeRequest.kind!==`auth_refresh`)return`waiting_for_approval`;if(yr(e.pendingBackgroundTasks??[]))return`waiting_for_input`;if(t!==null)return t.waitsForInput===!0?`waiting_for_input`:`waiting_for_approval`;switch(e.activityRunStatus??e.status){case`preparing`:case`starting`:return`starting`;case`running`:case`waiting`:return`running`;case`completed`:return xr(e.pendingBackgroundTasks??[])||_r(e)?`running`:`completed`;case`failed`:return`failed`;case`idle`:case`queued`:case`interrupted`:case`cancelled`:case`rolled_back`:return null}}function headlineForPhase(e){switch(e){case`starting`:return`Starting agent`;case`running`:return`Agent is working`;case`waiting_for_approval`:return`Approval needed`;case`waiting_for_input`:return`Waiting for input`;case`completed`:return`Agent finished`;case`failed`:return`Agent failed`;case`stale`:return`Update delayed`}}const Fr=8388608,Ir=H(function*(e,t,n){if(t===n)return{kind:`events`,throughSequence:n};let r=n-t;if(r<0)return{kind:`snapshot`};if(r<=512){let r=yield*e.shellChangesAfter(t);if(r?.throughSequence===n)return{kind:`changes`,...r}}if(r<=1e3&&t>=(yield*e.prunedThroughSequence)){let i=yield*e.getReplayStats({afterSequence:t,throughSequence:n});if(i.rawPayloadBytes<=Fr)return{kind:`events`,throughSequence:n};yield*ne(`orchestration replay over its payload budget`,{afterSequence:t,headSequence:n,replayGap:r,eventCount:i.eventCount,payloadBytes:i.rawPayloadBytes,payloadBudgetBytes:Fr})}let i=yield*e.shellChangesAfter(t);return i===void 0||i.throughSequence<n?{kind:`snapshot`}:{kind:`changes`,...i}}),Lr=H(function*(e){return e.resumeFrom!==void 0&&(yield*Ir(e.events,e.resumeFrom,yield*e.events.latestApplicationSequence)).kind!==`snapshot`?{resumable:!0}:yield*e.loadSnapshot});function projectIdentitiesDigest(e){let t=Ar.createHash(`sha256`);for(let n of e)t.update(JSON.stringify([n.id,n.repositoryIdentity??null]));return t.digest(`base64url`)}function resumeIdentityRoots(e){if(e.knownProjectIdentities!==projectIdentitiesDigest(e.projects))return e.resolvedRepositoryIdentityRoots;let t=new Set(e.projects.flatMap(e=>e.repositoryIdentity==null?[e.workspaceRoot]:[]));return e.resolvedRepositoryIdentityRoots.filter(e=>t.has(e))}const bufferShellLiveStream=(e,t)=>bufferLatestLiveStream(e,e=>{switch(e.kind){case`cursor`:return`cursor`;case`project.updated`:return`project:${e.project.id}`;case`project.removed`:return`project:${e.projectId}`;case`thread.updated`:return`thread:${e.location}:${e.thread.id}`;case`thread.patched`:case`thread.removed`:return`thread:${e.location}:${e.threadId}`}},t);function buildActiveShellSnapshot(e){return{schemaVersion:e.threads.schemaVersion,snapshotSequence:e.snapshotSequence,projects:e.projects,threads:e.threads.threads,archivedThreads:[]}}function shellTrimFacts(e){let t=/* @__PURE__ */ new Set,n=/* @__PURE__ */ new Set,r=/* @__PURE__ */ new Set,i=[];for(let a of e)a.hasRemoteTasks===!0&&r.add(a.id),a.lineage.relationshipToParent===`subagent`?(n.add(a.id),a.lineage.parentThreadId&&t.add(a.lineage.parentThreadId)):pn(a.lineage)&&a.settledOverride===`settled`&&a.settledAt!==null&&i.push(L(a.settledAt));i.sort((e,t)=>t-e);let a=i[24]??i.at(-1),o=/* @__PURE__ */ new Map,s=/* @__PURE__ */ new Set;for(let n of e)a!==void 0&&mn(n,a)&&o.set(n.projectId,(o.get(n.projectId)??0)+1),n.lineage.relationshipToParent===`subagent`&&t.has(n.id)&&(n.lineage.parentThreadId&&s.add(n.lineage.parentThreadId),s.add(n.lineage.rootThreadId));return{subagentThreadIds:n,remoteTaskParentIds:r,nestedSubagentAncestorIds:s,olderSettledBeforeMs:a,olderSettledCounts:Array.from(o,([e,t])=>({projectId:e,count:t}))}}function subagentChainIds(e,t){let n,r=/* @__PURE__ */ new Set;for(let i of e){if(i.lineage.relationshipToParent!==`subagent`||!t(i))continue;n??=new Map(e.map(e=>[e.id,e]));let a=i;for(;a?.lineage.relationshipToParent===`subagent`&&!r.has(a.id);){r.add(a.id);let e=a.lineage.parentThreadId;a=e===null?void 0:n.get(e)}}return r}function hiddenChildAncestorIds(e){let t=/* @__PURE__ */ new Set;for(let n of e)pn(n.lineage)||(n.lineage.parentThreadId!==null&&t.add(n.lineage.parentThreadId),t.add(n.lineage.rootThreadId));return t}function omitIdleSubagentShellsWith(e,t){let n=subagentChainIds(e,e=>Yt(e)||t.remoteTaskParentIds.has(e.id));return e.filter(e=>e.lineage.relationshipToParent!==`subagent`||n.has(e.id))}function omitOlderSettledShellsWith(e,t){let n=L(e.now),r=t.olderSettledBeforeMs??n,i=hiddenChildAncestorIds(e.threads);return{threads:e.threads.filter(e=>!mn(e,r)||e.pinnedAt!=null||fn(e.id)||e.snoozedUntil!=null&&L(e.snoozedUntil)>n||Yt(e)||i.has(e.id)||t.nestedSubagentAncestorIds.has(e.id)||t.remoteTaskParentIds.has(e.id)),olderSettled:{before:M(F(r)),asOfSequence:e.snapshotSequence,counts:t.olderSettledCounts}}}function trimShellSnapshot(e,t,n){let r=n.omitIdleSubagents?omitIdleSubagentShellsWith(e.threads,t):e.threads;if(!n.omitOlderSettled)return{...e,threads:r};let i=omitOlderSettledShellsWith({threads:r,snapshotSequence:e.snapshotSequence,now:n.now},t);return{...e,threads:i.threads,olderSettled:i.olderSettled}}function selectSubscriberThreads(e,t){let n=shellTrimFacts(e),r=subagentChainIds(e,e=>!t.omitIdleSubagents||e.mayBeLive||e.hasRemoteTasks),i=hiddenChildAncestorIds(e.filter(e=>r.has(e.id)||e.lineage.sideChat===!0)),a=n.olderSettledBeforeMs;return{facts:n,ids:e.flatMap(e=>e.lineage.relationshipToParent===`subagent`?r.has(e.id)?[e.id]:[]:!t.omitOlderSettled||a===void 0||!mn(e,a)||e.pinnedAt!=null||fn(e.id)||e.snoozedUntil!=null||e.mayBeLive||e.hasRemoteTasks||i.has(e.id)||n.nestedSubagentAncestorIds.has(e.id)?[e.id]:[])}}const Rr=I(`ShellStream.loadSubscriberShellSnapshot`)(function*(e){let t=e.options.omitIdleSubagents||e.options.omitOlderSettled,n=yield*e.sql.withTransaction(R(function*(){let n=t?selectSubscriberThreads(yield*e.listShellIndex,e.options):void 0;return{facts:n?.facts,decodeThreads:yield*e.readThreads(n?.ids),projects:yield*e.listProjects,snapshotSequence:yield*e.latestSequence}})).pipe(q),r=buildActiveShellSnapshot({projects:n.projects,threads:yield*n.decodeThreads,snapshotSequence:n.snapshotSequence}),i=n.facts??shellTrimFacts(r.threads);return{snapshot:trimShellSnapshot(r,i,{...e.options,now:yield*Ve}),subagentThreadIds:i.subagentThreadIds}}),zr=I(`ShellStream.loadShellSnapshotParts`)(function*(e){let t=yield*e.sql.withTransaction(D({decodeThreads:e.readThreads,projects:e.listProjects,snapshotSequence:e.latestSequence})).pipe(q);return{projects:t.projects,threads:yield*t.decodeThreads,snapshotSequence:t.snapshotSequence}}),Br=I(`ShellStream.loadOlderSettledThreadsPage`)(function*(e){let t=yield*e.sql.withTransaction(R(function*(){let t=yield*e.listThreads;return{listed:t,decodeThreads:t.threadIds.length===0?null:yield*e.readThreads(t.threadIds),snapshotSequence:yield*e.latestSequence}})).pipe(q),n=t.decodeThreads===null?[]:(yield*t.decodeThreads).threads,r=new Map(t.listed.threadIds.map((e,t)=>[e,t]));return{snapshotSequence:t.snapshotSequence,threads:n.toSorted((e,t)=>r.get(e.id)-r.get(t.id)),counts:t.listed.counts}}),Vr=/* @__PURE__ */ new Set([`thread.settled`,`thread.unsettled`,`thread.snoozed`,`thread.unsnoozed`,`thread.auto-settle-set`,`thread.pinned`,`thread.unpinned`,`thread.pin-reordered`,`thread.active-reordered`,`thread.model-selection-updated`,`thread.provider-switched`]);function isSubagentTranscriptEvent(e){switch(e.type){case`turn-item.updated`:return!turnItemCanChangeUserWait(e.payload);case`node.updated`:return e.payload.kind!==`root_turn`||e.payload.runId!==null;case`provider-turn.updated`:case`message.updated`:return!0;default:return!1}}function shouldPublishShellApplicationEvent(e,t){if(`aggregateKind`in e)return!0;let{event:n}=e;return n.type===`thread.created`?(n.payload.lineage.relationshipToParent===`subagent`&&t.add(n.threadId),!0):n.type===`thread.deleted`||!(t.has(n.threadId)&&isSubagentTranscriptEvent(n))}function toShellApplicationEvent(e){return`aggregateKind`in e?{aggregateKind:e.aggregateKind,aggregateId:e.aggregateId,type:e.type,sequence:e.sequence}:{sequence:e.sequence,event:{threadId:e.event.threadId},...Vr.has(e.event.type)&&{acknowledgesCommand:!0}}}function coalesceShellApplicationEvents(e){let t=/* @__PURE__ */ new Map;for(let n of e){let e=`aggregateKind`in n?`project:${n.aggregateId}`:`thread:${n.event.threadId}`,r=t.get(e);t.set(e,r&&`acknowledgesCommand`in r?{...n,acknowledgesCommand:!0}:n)}return Array.from(t.values()).sort((e,t)=>e.sequence-t.sequence)}function composeShellStreamWithEnrichment(e){let t=tt(R(function*(){let t=yield*It(0);yield*Je(()=>Lt(t));let n=2,drain=e=>e.pipe(Ee,B(e=>f(e)?Mt(t,e.cause):--n===0?jt(t):Pe),ue);yield*drain(e.tail.pipe(lt(e=>R(function*(){let n=yield*ae();yield*Nt(t,{items:e,acknowledged:n}),yield*qe(n)})))),yield*drain(e.enrichment.pipe(lt(e=>Nt(t,{items:e}))));let r;return R(function*(){r&&(yield*y(r,void 0));let e=yield*kt(t);return r=e.acknowledged,e.items})})).pipe(st);return Ct(e.initial,t)}const Hr=t(z(jn));function dedupeShellEnrichment(e){return at(()=>{let t;return e.pipe(pt(e=>{if(e.kind!==`snapshot`)return(e.kind===`project.updated`||e.kind===`project.removed`)&&(t=void 0),!0;if(e.resolvedRepositoryIdentityRoots===void 0||e.snapshot.threads.length>0||e.snapshot.archivedThreads.length>0)return t=void 0,!0;let n=new Set(e.resolvedRepositoryIdentityRoots),r=t;return r!==void 0&&n.size===r.roots.size&&[...n].every(e=>r.roots.has(e))&&Hr(r.projects,e.snapshot.projects)?!1:(t={projects:e.snapshot.projects,roots:n},!0)}))})}function shellStreamItemFromEnrichmentRefresh(e){let t=[...new Set(e.changes.map(e=>e.workspaceRoot))];return{kind:`snapshot`,snapshot:{...e.snapshot,projects:e.snapshot.projects.filter(e=>t.includes(e.workspaceRoot)),threads:[],archivedThreads:[]},resolvedRepositoryIdentityRoots:t}}function enrichmentSnapshotItem(e,t){let n=[...new Set(t)];return{kind:`snapshot`,snapshot:{...e,projects:e.projects.filter(e=>n.includes(e.workspaceRoot)),threads:[],archivedThreads:[]},resolvedRepositoryIdentityRoots:n}}function shellStreamItemsFromInitialSnapshot(e){let t={kind:`snapshot`,snapshot:e.snapshot};if(e.resolvedRepositoryIdentityRoots.length===0)return[t];let hasResolvedIdentity=t=>{let n=!1;for(let r of e.snapshot.projects)if(r.workspaceRoot===t&&(n=!0,r.repositoryIdentity==null))return!1;return n},n=[...new Set(e.resolvedRepositoryIdentityRoots)].filter(e=>!hasResolvedIdentity(e));return n.length===0?[t]:[t,enrichmentSnapshotItem(e.snapshot,n)]}function shellStreamItemsFromResumeSnapshot(e){return e.resolvedRepositoryIdentityRoots.length===0?[]:[enrichmentSnapshotItem(e.snapshot,e.resolvedRepositoryIdentityRoots)]}const Ur=5e3;function shellValuesEqual(e,t){if(Object.is(e,t))return!0;if(e===null||t===null||typeof e!=`object`||typeof t!=`object`)return!1;if(d(e)&&d(t))return L(e)===L(t);if(Array.isArray(e)||Array.isArray(t)){if(!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(!shellValuesEqual(e[n],t[n]))return!1;return!0}let n=e,r=t,i=0;for(let e in n)if(Object.hasOwn(n,e)&&n[e]!==void 0&&(i++,!shellValuesEqual(n[e],r[e])))return!1;let a=0;for(let e in r)Object.hasOwn(r,e)&&r[e]!==void 0&&a++;return i===a}function diffThreadShell(e,t){if(e.id!==t.id)return null;let n=e,r=t;for(let e in n)if(e!==`id`&&Object.hasOwn(n,e)&&n[e]!==void 0&&r[e]===void 0)return null;let i={},a=0;for(let e in r){if(e===`id`||!Object.hasOwn(r,e))continue;let t=r[e];if(t!==void 0&&!shellValuesEqual(n[e],t)){if(a++,a>12)return null;i[e]=t}}return i}function rememberSentThread(e,t,n){if(e.delete(t.id),e.set(t.id,{thread:t,sentAt:n}),e.size>2048){let t=e.keys().next().value;t!==void 0&&e.delete(t)}}function applyShellStreamWireOptions(e,t){let n=t.compactShell===!0,r=t.compactIds===!0,i=t.acceptShellDeltas===!0;return!n&&!r&&!i?e:e.pipe(yt(()=>/* @__PURE__ */ new Map,(e,t)=>N(c,a=>{let o=[];for(let s of t)switch(s.kind){case`snapshot`:if(i&&s.resolvedRepositoryIdentityRoots===void 0){e.clear();for(let t of s.snapshot.threads)rememberSentThread(e,t,a)}o.push({...s,...n?{compactShell:!0}:{},...r?{idTable:!0}:{}});break;case`project.updated`:o.push(n?{...s,compactShell:!0}:s);break;case`thread.removed`:e.delete(s.threadId),o.push(s);break;case`thread.updated`:{let t=`acknowledgesCommand`in s&&s.acknowledgesCommand===!0,r={kind:`thread.updated`,sequence:s.sequence,location:s.location,thread:s.thread,...n?{compactShell:!0}:{}};if(s.location!==`active`){e.delete(s.thread.id),o.push(r);break}if(!i){o.push(r);break}let c=e.get(s.thread.id);if(c!==void 0){let n=diffThreadShell(c.thread,s.thread);if(n!==null){let r=Object.keys(n);if(!t&&a-c.sentAt<Ur&&(r.length===0||r.length===1&&r[0]===`updatedAt`))break;rememberSentThread(e,s.thread,a),o.push(r.length===0?{kind:`cursor`,sequence:s.sequence}:{kind:`thread.patched`,sequence:s.sequence,location:s.location,threadId:s.thread.id,patch:n});break}}rememberSentThread(e,s.thread,a),o.push(r);break}default:o.push(s)}return[e,o]})))}function sameThreadShellIgnoringUpdatedAt(e,t){let n=e,r=t,i=0;for(let e in n)if(Object.hasOwn(n,e)&&e!==`updatedAt`&&n[e]!==void 0&&(i++,!shellValuesEqual(n[e],r[e])))return!1;let a=0;for(let e in r)Object.hasOwn(r,e)&&e!==`updatedAt`&&r[e]!==void 0&&a++;return i===a}function skipUnchangedThreadShells(e){return at(()=>{let t=/* @__PURE__ */ new Map;return e.pipe($e(e=>N(c,n=>{if(e.kind===`snapshot`)return e.resolvedRepositoryIdentityRoots===void 0&&t.clear(),!0;if(e.kind===`thread.removed`)return t.delete(e.threadId),!0;if(e.kind!==`thread.updated`)return!0;let r=t.get(e.thread.id);return r!==void 0&&!(`acknowledgesCommand`in e)&&n-r.sentAt<Ur&&sameThreadShellIgnoringUpdatedAt(e.thread,r.thread)?!1:(t.set(e.thread.id,{thread:e.thread,sentAt:n}),!0)})))})}function shellStreamItemFromThreadShell(e){return e.shell===null?{kind:`thread.removed`,sequence:e.stored.sequence,location:`active`,threadId:e.stored.event.threadId}:e.shell.archivedAt===null?{kind:`thread.updated`,sequence:e.stored.sequence,location:`active`,thread:e.shell,...`acknowledgesCommand`in e.stored&&{acknowledgesCommand:!0}}:{kind:`thread.removed`,sequence:e.stored.sequence,location:`active`,threadId:e.shell.id}}const nextInWalk=e=>pn(e.lineage)?null:e.lineage.parentThreadId,needsChain=e=>!pn(e.lineage)&&Yt(e);function firstMissingAncestor(e,t){let n=/* @__PURE__ */ new Set,r=nextInWalk(e);for(;r!==null&&!n.has(r);){n.add(r);let e=t.get(r);if(e===void 0)return r;r=e}}function holdSnapshot(e,t){e.held=new Map(t.threads.map(e=>[e.id,nextInWalk(e)])),e.complete=!0,e.coveredThrough=t.snapshotSequence,e.absent=new Set(t.threads.flatMap(t=>{let n=needsChain(t)?firstMissingAncestor(t,e.held):void 0;return n===void 0?[]:[n]}))}const guardShellChains=e=>t=>t.pipe(yt(()=>({held:/* @__PURE__ */ new Map,complete:!1,coveredThrough:-1,absent:/* @__PURE__ */ new Set}),(t,n)=>R(function*(){let r=[];for(let i of n)if(i.kind===`snapshot`)i.resolvedRepositoryIdentityRoots===void 0&&holdSnapshot(t,i.snapshot),r.push(i);else if(!(`sequence`in i&&i.sequence<=t.coveredThrough)){if(i.kind===`thread.removed`&&t.held.delete(i.threadId),i.kind===`thread.updated`){let n=i.thread;if(i.location!==`active`)t.held.delete(n.id);else{let a=needsChain(n)?firstMissingAncestor(n,t.held):void 0;if(a!==void 0&&!t.absent.has(a)&&(t.complete||a!==n.lineage.rootThreadId)){let n=yield*e;if(holdSnapshot(t,n),r.push({kind:`snapshot`,snapshot:n}),i.sequence<=t.coveredThrough)continue}t.held.set(n.id,nextInWalk(n))}}r.push(i)}return[t,r]})));function makeShellChangeLog(e=50){let t=/* @__PURE__ */ new Map,n,r=1/0,recordThread=(e,t)=>{let{event:n,sequence:r}=e;return{threadId:n.threadId,sequence:r,subagentSequence:isSubagentTranscriptEvent(n)?t?.subagentSequence??0:r,acknowledgedSequence:`acknowledgesCommand`in toShellApplicationEvent(e)?r:t?.acknowledgedSequence??0,subagentCreatedSequence:n.type===`thread.created`&&n.payload.lineage.relationshipToParent===`subagent`?r:t?.subagentCreatedSequence??0}};return{record(i){for(let a of i){if(n===void 0)r=a.sequence-1;else if(a.sequence!==n+1&&(r=Math.max(r,a.sequence-1,n),a.sequence<=n))continue;n=a.sequence;let i=`aggregateKind`in a?`project:${a.aggregateId}`:`thread:${a.event.threadId}`,o=t.get(i);if(t.delete(i),t.set(i,`aggregateKind`in a?{aggregateKind:a.aggregateKind,aggregateId:a.aggregateId,type:a.type,sequence:a.sequence}:recordThread(a,o===void 0||`aggregateKind`in o?void 0:o)),t.size>e){let[e,n]=t.entries().next().value;t.delete(e),r=Math.max(r,n.sequence)}}},changesAfter(e){if(n===void 0||e<r||e>n)return;let i=[];for(let n of t.values())n.sequence>e&&i.push(n);return{throughSequence:n,changes:i}}}}function shellReplayFromChanges(e,t,n){return e.flatMap(e=>{if(`aggregateKind`in e)return[e];e.subagentCreatedSequence>t&&n.add(e.threadId);let r=n.has(e.threadId)?e.subagentSequence:e.sequence;return r<=t?[]:[{sequence:r,event:{threadId:e.threadId},...e.acknowledgedSequence>t&&{acknowledgesCommand:!0}}]}).sort((e,t)=>e.sequence-t.sequence)}const Wr=`event-log-pruned-through`,Gr=`event-log-prune-mark`;var OrchestrationEventStore=class extends ve()(`t3/persistence/OrchestrationEventStore`){};const Kr=E(Cn),qr=i(zn),Jr=j(Be),Yr=j(cn),Xr=T([`project.created`,`project.meta-updated`,`project.deleted`]),Zr=T([`client`,`server`,`provider`]),Qr=P({eventId:Fn,streamId:wn,type:Xr,causationEventId:l(Fn),correlationId:l(Dn),actorKind:Zr,occurredAt:Nn,commandId:l(Dn),payloadJson:Jr,metadataJson:Yr}),$r=P({sequence:Ut,eventId:Fn,type:Xr,aggregateKind:s(`project`),aggregateId:wn,occurredAt:Nn,commandId:l(Dn),causationEventId:l(Fn),correlationId:l(Dn),payload:Jr,metadata:Yr}),ei=i(en),ti=x(en),ni=i(En.mapFields(({event:e,...t})=>t)),ri=i(j(Be)),ii=x(j(Be)),parseJson=e=>{if(typeof e!=`string`)return ri(e);try{return U(JSON.parse(e))}catch{return ri(e)}};function metadataForV2Event(e){return{...e.runId===void 0?{}:{runId:e.runId},...e.nodeId===void 0?{}:{nodeId:e.nodeId},...e.driver===void 0?{}:{driver:e.driver},...e.providerInstanceId===void 0?{}:{providerInstanceId:e.providerInstanceId},...e.rawEventId===void 0?{}:{rawEventId:e.rawEventId},...e.cleanup===void 0?{}:{cleanup:e.cleanup}}}const ai=H(function*(e){let t=yield*parseJson(e.payload_json),n=yield*parseJson(e.metadata_json),r=typeof n==`object`&&n?n:{},i=yield*ei({id:e.event_id,threadId:e.stream_id,type:e.event_type,occurredAt:e.occurred_at,payload:t,...r.runId===void 0?{}:{runId:r.runId},...r.nodeId===void 0?{}:{nodeId:r.nodeId},...r.driver===void 0?{}:{driver:r.driver},...r.providerInstanceId===void 0?{}:{providerInstanceId:r.providerInstanceId},...r.rawEventId===void 0?{}:{rawEventId:r.rawEventId},...r.cleanup===void 0?{}:{cleanup:r.cleanup}}),{sequence:a,commandId:o}=yield*ni({sequence:e.sequence,commandId:e.command_id});return{sequence:a,commandId:o,event:i}}),oi=H(function*(e){return yield*qr({sequence:e.sequence,eventId:e.event_id,type:e.event_type,aggregateKind:e.aggregate_kind,aggregateId:e.stream_id,occurredAt:e.occurred_at,commandId:e.command_id,causationEventId:e.causation_event_id,correlationId:e.correlation_id,payload:yield*parseJson(e.payload_json),metadata:yield*parseJson(e.metadata_json)})});function rowToApplicationStoredEvent(e){return e.aggregate_kind===`project`?oi(e):ai(e)}const si=p(Xr),keepKnownEventTypeRow=e=>(e.aggregate_kind===`project`?si(e.event_type):Vt(e.event_type))?U(!0):pe(`Skipping an application event row with an unknown event type`,{aggregateKind:e.aggregate_kind,sequence:e.sequence,eventTypeLength:e.event_type.length}).pipe(oe(!1));function inferActorKind(e){return e.commandId!==null&&e.commandId.startsWith(`provider:`)?`provider`:e.commandId!==null&&e.commandId.startsWith(`server:`)?`server`:e.metadata.providerTurnId!==void 0||e.metadata.providerItemId!==void 0||e.metadata.adapterKey!==void 0?`provider`:e.commandId===null?`server`:`client`}function toPersistenceSqlOrDecodeError(e,t){return r=>n(r)?lr(t)(r):sr(e)(r)}const ci=R(function*(){let e=yield*Hn,t=yield*Ot(),n=makeShellChangeLog(),i=/* @__PURE__ */ new Map,a=e`CASE
    WHEN orchestration_events.event_type IN ('subagent.updated', 'turn-item.updated')
      AND json_type(orchestration_events.payload_json, '$.promptSequence') = 'integer'
    THEN json_set(
      json_remove(orchestration_events.payload_json, '$.promptSequence'),
      '$.prompt',
      (SELECT json_extract(anchor.payload_json, '$.prompt')
       FROM orchestration_events AS anchor
       WHERE anchor.sequence = json_extract(orchestration_events.payload_json, '$.promptSequence'))
    )
    ELSE orchestration_events.payload_json
  END`,s=cr({Request:Qr,Result:$r,execute:t=>e`
        INSERT INTO orchestration_events (
          event_id,
          aggregate_kind,
          stream_id,
          stream_version,
          event_type,
          occurred_at,
          command_id,
          causation_event_id,
          correlation_id,
          actor_kind,
          payload_json,
          metadata_json,
          application_event_version
        )
        VALUES (
          ${t.eventId},
          'project',
          ${t.streamId},
          COALESCE(
            (
              SELECT stream_version + 1
              FROM orchestration_events
              WHERE aggregate_kind = 'project'
                AND stream_id = ${t.streamId}
              ORDER BY stream_version DESC
              LIMIT 1
            ),
            0
          ),
          ${t.type},
          ${t.occurredAt},
          ${t.commandId},
          ${t.causationEventId},
          ${t.correlationId},
          ${t.actorKind},
          ${t.payloadJson},
          ${t.metadataJson},
          2
        )
        RETURNING
          sequence,
          event_id AS "eventId",
          event_type AS "type",
          aggregate_kind AS "aggregateKind",
          stream_id AS "aggregateId",
          occurred_at AS "occurredAt",
          command_id AS "commandId",
          causation_event_id AS "causationEventId",
          correlation_id AS "correlationId",
          payload_json AS "payload",
          metadata_json AS "metadata"
      `}),appendProjectEvent=e=>s({eventId:e.eventId,streamId:e.aggregateId,type:e.type,causationEventId:e.causationEventId,correlationId:e.correlationId,actorKind:inferActorKind(e),occurredAt:e.occurredAt,commandId:e.commandId,payloadJson:e.type===`project.deleted`||!e.payload.projectIcon?e.payload:{...e.payload,projectIcon:Kr(e.payload.projectIcon)},metadataJson:e.metadata}).pipe(B(e=>qr(e)),C(toPersistenceSqlOrDecodeError(`OrchestrationEventStore.appendProjectEvent:insert`,`OrchestrationEventStore.appendProjectEvent:decode`))),readApplicationRows=t=>e`
      SELECT
        sequence,
        event_id,
        command_id,
        aggregate_kind,
        stream_id,
        event_type,
        occurred_at,
        ${a} AS payload_json,
        metadata_json,
        application_event_version,
        causation_event_id,
        correlation_id
      FROM orchestration_events
      ${t.commandId===void 0?t.onlyAgentEvents===!0?e``:e`INDEXED BY idx_orchestration_events_application_high_water`:e`INDEXED BY idx_orch_events_command_id`}
      WHERE sequence > ${t.afterSequence}
        AND sequence <= ${t.throughSequence??2**53-1}
        AND (
          ${t.onlyAgentEvents===!0?e`application_event_version = 2 AND aggregate_kind = 'thread'`:e`aggregate_kind = 'project'
                    OR (application_event_version = 2 AND aggregate_kind = 'thread')`}
        )
        AND ${e.and([...t.threadId===void 0?[]:[e`stream_id = ${t.threadId}`],...t.commandId===void 0?[]:[e`command_id = ${t.commandId}`],...t.eventType===void 0?[]:[e`event_type = ${t.eventType}`]])}
      ORDER BY sequence ASC
      LIMIT ${t.limit}
    `.pipe(q),c=H(function*(t,n,r,a,o=!1){let s=t.type===`subagent.updated`||t.type===`turn-item.updated`&&t.payload.type===`subagent`?t.payload:void 0,c=s===void 0?void 0:`${t.threadId}:${t.type}:${s.id}`;if(c!==void 0&&r!==void 0){if(r.has(c))return;r.add(c)}let l=yield*ti(t),u=c===void 0?void 0:i.get(c),d=yield*ii(l.payload),f=u!==void 0&&s!==void 0?e`CASE WHEN EXISTS (
                  SELECT 1 FROM orchestration_events
                  WHERE sequence = ${u}
                    AND aggregate_kind = 'thread'
                    AND stream_id = ${t.threadId}
                    AND json_type(payload_json, '$.promptSequence') IS NULL
                    AND json_extract(payload_json, '$.prompt') = ${s.prompt}
                ) THEN json_set(${d}, '$.prompt', '', '$.promptSequence', CAST(${u} AS INTEGER))
                ELSE ${d} END`:e`${d}`,p=o&&t.type===`node.updated`?t.payload.id:void 0;return{statement:e`
      INSERT INTO orchestration_events (
        event_id,
        aggregate_kind,
        stream_id,
        stream_version,
        event_type,
        occurred_at,
        command_id,
        causation_event_id,
        correlation_id,
        actor_kind,
        payload_json,
        metadata_json,
        application_event_version
      )
      SELECT
        ${t.id},
        'thread',
        ${t.threadId},
        COALESCE(
          (
            SELECT MAX(stream_version) + 1
            FROM orchestration_events
            WHERE aggregate_kind = 'thread' AND stream_id = ${t.threadId}
          ),
          0
        ),
        ${t.type},
        ${l.occurredAt},
        ${n??null},
        NULL,
        ${n??null},
        ${t.rawEventId===void 0?`server`:`provider`},
        ${p===void 0?a?e`json_set(${f}, '$.ordinal', ${a})`:f:e`incoming.payload`},
        ${yield*ii(metadataForV2Event(t))},
        2
      ${p===void 0?e``:e`
        FROM (SELECT ${f} AS payload) incoming
        WHERE NOT EXISTS (SELECT 1 FROM orchestration_v2_projection_nodes
          WHERE node_id = ${p} AND payload_json = incoming.payload)
      `}
      RETURNING sequence${a?e`, json_extract(payload_json, '$.ordinal') AS ordinal`:e``}${u===void 0?e``:e`, json_type(payload_json, '$.promptSequence') IS NULL AS stores_full_prompt`}
    `,promptKey:c,hint:u,event:t,payloadJson:d}}),l=H(function*(t){let n=[],r=0;for(;r<t.events.length;){let a=[],o=t.events.length>1?/* @__PURE__ */ new Set:void 0;for(;r<t.events.length&&a.length<64;){let e=yield*c(t.events[r],t.commandId,o);if(e===void 0)break;a.push(e),r++}let s=a.length===1?[yield*a[0].statement]:yield*e.batch(a.map(({statement:e})=>e));for(let[e,{event:r,promptKey:o,hint:c}]of a.entries()){let a=s[e]?.[0];if(o!==void 0&&a!==void 0&&(i.delete(o),i.set(o,c===void 0||a.stores_full_prompt===1?a.sequence:c),i.size>4096)){let e=i.keys().next().value;e!==void 0&&i.delete(e)}let{sequence:l,commandId:u}=yield*ni({sequence:a?.sequence,commandId:t.commandId??null});n.push({sequence:l,commandId:u,event:r})}}return n},C(toPersistenceSqlOrDecodeError(`OrchestrationEventStore.appendAgentEvents:insert`,`OrchestrationEventStore.appendAgentEvents:decode`))),readAgentEvents=e=>{let t=e?.limit===void 0?2**53-1:Math.max(0,Math.floor(e.limit));return t===0?_t:wt({cursor:e?.afterSequence??0,remaining:t},({cursor:t,remaining:n})=>{let r=Math.min(n,500);return readApplicationRows({afterSequence:t,...e?.throughSequence===void 0?{}:{throughSequence:e.throughSequence},...e?.threadId===void 0?{}:{threadId:e.threadId},...e?.commandId===void 0?{}:{commandId:e.commandId},...e?.eventType===void 0?{}:{eventType:e.eventType},onlyAgentEvents:!0,limit:r}).pipe(C(sr(`OrchestrationEventStore.readAgentEvents:query`)),N(t=>{let i=t.at(-1),a=n-t.length;return[t,i===void 0||t.length<r||a<=0||e?.throughSequence!==void 0&&i.sequence>=e.throughSequence?_():ce({cursor:i.sequence,remaining:a})]}))}).pipe(bt({capacity:1}),e?.skipUnknownEventTypes===!0?$e(keepKnownEventTypeRow):ke,Tt(e=>ai(e).pipe(C(lr(`OrchestrationEventStore.readAgentEvents:decode`)))),St(`OrchestrationEventStore.readAgentEvents`))},getAgentReplayStats=t=>e`
      SELECT
        COUNT(*) AS "eventCount",
        COALESCE(SUM(payload_bytes), 0) AS "rawPayloadBytes",
        COALESCE(MAX(event_type = 'thread.created'), 0) AS "hasCreateEvent"
      FROM (
        SELECT octet_length(${a}) AS payload_bytes, event_type
        FROM orchestration_events INDEXED BY idx_orchestration_events_agent_stream_sequence
        WHERE aggregate_kind = 'thread'
          AND stream_id = ${t.threadId}
          AND application_event_version = 2
          AND sequence > ${t.afterSequence}
          AND sequence <= ${t.throughSequence}
        ORDER BY sequence ASC
        LIMIT ${Math.max(0,Math.floor(t.maxEvents))+1}
      )
    `.pipe(q,C(sr(`OrchestrationEventStore.getAgentReplayStats:query`)),N(e=>({eventCount:e[0]?.eventCount??0,rawPayloadBytes:e[0]?.rawPayloadBytes??0,hasCreateEvent:(e[0]?.hasCreateEvent??0)!==0}))),getReplayStats=t=>e`
      SELECT
        COUNT(*) AS "eventCount",
        COALESCE(SUM(octet_length(${a})), 0) AS "rawPayloadBytes"
      FROM orchestration_events INDEXED BY idx_orchestration_events_application_high_water
      WHERE sequence > ${t.afterSequence}
        AND sequence <= ${t.throughSequence}
        AND (
          aggregate_kind = 'project'
          OR (application_event_version = 2 AND aggregate_kind = 'thread')
        )
    `.pipe(q,C(sr(`OrchestrationEventStore.getReplayStats:query`)),N(e=>({eventCount:e[0]?.eventCount??0,rawPayloadBytes:e[0]?.rawPayloadBytes??0}))),latestAgentSequence=t=>e`
      SELECT MAX(sequence) AS sequence
      FROM orchestration_events
      ${t===void 0?e`INDEXED BY idx_orchestration_events_application_sequence`:e`INDEXED BY idx_orchestration_events_agent_stream_sequence`}
      WHERE application_event_version = 2
        AND aggregate_kind = 'thread'
        ${t===void 0?e``:e`AND stream_id = ${t}`}
    `.pipe(q,N(e=>e[0]?.sequence??0),C(sr(`OrchestrationEventStore.latestAgentSequence:query`))),u=e`
    SELECT MAX(sequence) AS sequence
    FROM orchestration_events INDEXED BY idx_orchestration_events_application_high_water
    WHERE aggregate_kind = 'project'
      OR (application_event_version = 2 AND aggregate_kind = 'thread')
  `.pipe(q,N(e=>e[0]?.sequence??0),C(sr(`OrchestrationEventStore.latestApplicationSequence:query`))),d=e`
    SELECT last_sequence FROM orchestration_v2_projection_metadata
    WHERE projection_name = ${Wr}
  `.pipe(q,N(e=>e[0]?.last_sequence??0),C(sr(`OrchestrationEventStore.prunedThroughSequence:query`))),catchUpApplicationEvents=e=>wt(e.afterSequence,t=>readApplicationRows({afterSequence:t,throughSequence:e.throughSequence,limit:500}).pipe(C(sr(`OrchestrationEventStore.readApplicationEvents:query`)),N(t=>{let n=t.at(-1);return[t,n===void 0||t.length<500||n.sequence>=e.throughSequence?_():ce(n.sequence)]}))).pipe(bt({capacity:1}),e.skipUnknownEventTypes===!0?$e(keepKnownEventTypeRow):ke,Tt(e=>rowToApplicationStoredEvent(e).pipe(C(lr(`OrchestrationEventStore.readApplicationEvents:decode`)))),St(`OrchestrationEventStore.readApplicationEvents`)),streamProjectedApplicationEvents=e=>replayAndBufferProjectedLiveEvents({subscribe:it(t),latestSequence:u,afterSequence:e.afterSequence??0,project:e.project,...e.filter===void 0?{}:{filter:e.filter},replay:t=>catchUpApplicationEvents({afterSequence:e?.afterSequence??0,throughSequence:t})}).pipe(xt(`LiveStreamBufferError`,e=>Xe(sr(`OrchestrationEventStore.streamApplicationEvents:buffer`)(e)))),streamApplicationEvents=e=>streamProjectedApplicationEvents({...e,project:e=>e});return{appendProjectEvent,prepareProgressInsert:H(function*(e,t,n){return yield*c(e,void 0,void 0,t,n)},C(lr(`OrchestrationEventStore.prepareProgressInsert`))),appendAgentEvents:l,readAgentEvents,getAgentReplayStats,getReplayStats,latestAgentSequence,latestApplicationSequence:u,prunedThroughSequence:d,readApplicationEvents:catchUpApplicationEvents,shellChangesAfter:e=>k(()=>n.changesAfter(e)),publishCommitted:e=>k(()=>n.record(e)).pipe(o(ot(t,e)),r),streamApplicationEvents,streamProjectedApplicationEvents}}),li=v(OrchestrationEventStore,ci);function visibleThreadPullRequests(e){let isVisible=e=>e.source!==`stack-dismissed`;return e.every(isVisible)?e:e.filter(isVisible)}function threadPullRequestUpdatedAtMs(e){let t=e.snapshot?.updatedAt??e.linkedAt,n=Date.parse(t);return Number.isNaN(n)?0:n}function threadSearchPullRequests(e){let entry=(e,t)=>({number:e.number,title:t,references:[`${e.repository}#${e.number}`,e.url]}),t=e.branchPullRequest?[entry(e.branchPullRequest,null)]:[];if(e.pullRequests!==void 0&&e.pullRequests.length>0){let n=visibleThreadPullRequests(e.pullRequests).map((e,t)=>({link:e,index:t,updatedAt:threadPullRequestUpdatedAtMs(e)})).sort((e,t)=>t.updatedAt-e.updatedAt||e.index-t.index),r=e.branchPullRequest,i=r&&ir(r.url)?.host,a=r&&i?e.pullRequests.find(e=>e.number===r.number&&e.repository.toLowerCase()===r.repository.toLowerCase()&&ir(e.url)?.host===i):void 0;return(a?[]:t).concat(n.map(({link:e},t)=>{let n=t<3?e.snapshot?.title:null,i=entry(e,n??null);return r&&e===a&&e.url!==r.url?{...i,references:[...i.references,r.url]}:i}))}return e.linkedPullRequest?t.concat(entry(e.linkedPullRequest,null)):t}function isOpen(e){return e.snapshot===null||e.snapshot.state===`open`}function latestUpdatedAt(e){let t=e.snapshot?.updatedAt??e.linkedAt,n=Date.parse(t);return Number.isNaN(n)?0:n}function landedBeforeLinked(e,t){let n=e.snapshot;if(n===null||n.state===`open`)return!1;let r=Date.parse(n.mergedAt??n.closedAt??``),i=Date.parse(t.linkedAt);return!Number.isNaN(r)&&!Number.isNaN(i)&&r<i}function linkedAtMs(e){let t=Date.parse(e.linkedAt);return Number.isNaN(t)?0:t}function maxTimestamp(e,t){let n=-1/0;for(let r of e){let e=t(r);e>n&&(n=e)}return n}function layersFromTop(e){return e.layers.length<=1?e.layers:e.layers.map((t,n)=>({link:t,index:n,depth:e.depths[n]})).sort((e,t)=>t.depth-e.depth||t.index-e.index).map(e=>e.link)}function makeThreadPullRequests(e){let parse=t=>e.parseChangeRequestUrl(t)?.link??null;function normalizeThreadPullRequestKey(t){let n=t.url===void 0?null:parse(t.url),r=t.authority??(n?.repository===rr(t.repository.trim())&&n.number===t.number?n.authority:void 0),i=e.canonicalRepositoryKey(`${(r??t.host).trim().toLowerCase()}/${t.repository.trim().toLowerCase()}`),a=i.indexOf(`/`);return{host:i.slice(0,a),repository:i.slice(a+1),number:t.number}}function legacyThreadPullRequestKey(t,n){let r=parse(t.url);if(r!==null&&r.number===t.number&&(r.authority!==void 0||r.host!==new URL(t.url).hostname.toLowerCase()||e.findByRepositoryKey(`${r.host}/${r.repository}`)!==void 0))return normalizeThreadPullRequestKey(r);let i=n;if(i===void 0)try{i=new URL(t.url).hostname}catch{i=`unknown`}return{host:i.trim().toLowerCase()||`unknown`,repository:t.repository.trim().toLowerCase(),number:t.number}}function threadPullRequestKeysEqual(e,t){return threadPullRequestKeyOf(e)===threadPullRequestKeyOf(t)}let t=/* @__PURE__ */ new WeakMap,n=/* @__PURE__ */ new WeakMap,r=/* @__PURE__ */ new WeakMap,i=/* @__PURE__ */ new WeakMap;function normalizedKeyOf(e){let n=t.get(e);return n===void 0&&(n=normalizeThreadPullRequestKey(e),t.set(e,n)),n}function threadPullRequestKeyOf(e){let t=normalizedKeyOf(e);return`${t.host}/${t.repository}#${t.number}`}function resolveThreadCurrentPullRequest(e){if(r.has(e))return r.get(e);let t=computeThreadCurrentPullRequest(e);return r.set(e,t),t}function computeThreadCurrentPullRequest(e){let t=visibleThreadPullRequests(e);if(t.length===0)return null;let n=t.filter(isOpen);if(n.length===1)return{kind:`single`,link:n[0]};let r=resolveThreadPullRequestChains(e);if(n.length>1){let e=[];for(let t of r){let n=layersFromTop(t).filter(isOpen);n.length>0&&e.push(n)}let t=e.length===1?e[0]:e.map((e,t)=>({layers:e,index:t,newestLinkedAt:maxTimestamp(e,linkedAtMs)})).sort((e,t)=>t.newestLinkedAt-e.newestLinkedAt||e.index-t.index).flatMap(e=>e.layers);return{kind:`stack`,open:t,top:t[0]}}if(r.length===1)return{kind:`single`,link:layersFromTop(r[0])[0]};let i=t[0],a=latestUpdatedAt(i);for(let e=1;e<t.length;e++){let n=t[e],r=latestUpdatedAt(n);r>a&&(i=n,a=r)}return{kind:`single`,link:i}}function resolveThreadCurrentPullRequestLink(e){let t=resolveThreadCurrentPullRequest(e);return t===null?null:t.kind===`single`?t.link:t.top}function resolveThreadPullRequestChains(e){let t=n.get(e);if(t!==void 0)return t;let r=visibleThreadPullRequests(e),i=[],a=/* @__PURE__ */ new Set,o=/* @__PURE__ */ new Map;for(let e of r){if(e.stack===null)continue;let t=normalizedKeyOf(e),n=`${t.host}/${t.repository}#stack:${e.stack.id}`,r=o.get(n)??[];r.push(e),o.set(n,r)}for(let e of o.values()){let t=new Set(e.map(e=>e.number)),n=e[0].stack.layers,r=n.filter(e=>t.has(e.number)).length;for(let i of e.slice(1)){let e=i.stack.layers,a=e.filter(e=>t.has(e.number)).length;(a>r||a===r&&e.length>n.length)&&(n=e,r=a)}let o=new Map(n.map((e,t)=>[e.number,t]));e.sort((e,t)=>(o.get(e.number)??n.length)-(o.get(t.number)??n.length));for(let t of e)a.add(threadPullRequestKeyOf(t));i.push({kind:`native`,layers:e,depths:e.map((e,t)=>t)})}let s=a.size===0?r:r.filter(e=>!a.has(threadPullRequestKeyOf(e))),branchKey=(e,t)=>{let n=normalizedKeyOf(e);return`${n.host}/${n.repository}:${t}`},c=/* @__PURE__ */ new Map;for(let e of s){if(e.snapshot===null)continue;let t=branchKey(e,e.snapshot.headBranch);c.set(t,c.has(t)?null:e)}let parentOf=e=>{if(e.snapshot===null)return;let t=c.get(branchKey(e,e.snapshot.baseBranch));return t==null||t===e||landedBeforeLinked(e,t)?void 0:t},l=/* @__PURE__ */ new Map;for(let e of s){let t=parentOf(e);if(t===void 0)continue;let n=threadPullRequestKeyOf(t),r=l.get(n)??[];r.push(e),l.set(n,r)}for(let e of s){if(parentOf(e)!==void 0)continue;let t=[],n=[],r=[{link:e,depth:0}];for(let e=r.pop();e!==void 0;e=r.pop()){let i=threadPullRequestKeyOf(e.link);if(a.has(i))continue;a.add(i),t.push(e.link),n.push(e.depth);let o=l.get(i)??[];for(let t=o.length-1;t>=0;--t)r.push({link:o[t],depth:e.depth+1})}t.length>0&&i.push({kind:`derived`,layers:t,depths:n})}for(let e of s)a.has(threadPullRequestKeyOf(e))||i.push({kind:`derived`,layers:[e],depths:[0]});return n.set(e,i),i}function resolveThreadPullRequestBadge(e,t){if(e===void 0||e.length===0)return null;if(t!==void 0)return computeThreadPullRequestBadge(e,t);if(i.has(e))return i.get(e);let n=computeThreadPullRequestBadge(e,e=>e.snapshot);return i.set(e,n),n}function computeThreadPullRequestBadge(e,t){let n=visibleThreadPullRequests(e);if(n.length===0)return null;let r=!0,i=!1,a=!0;for(let e of n){let n=t(e),o=n?.state??`open`;(o!==`open`||n?.isDraft!==!0)&&(r=!1),o===`open`&&(i=!0),o!==`merged`&&(a=!1)}let o=r?`draft`:i?`open`:a?`merged`:`closed`;return n.length>1&&resolveThreadPullRequestChains(e).length===1?{kind:`stack`,layers:n.length,state:o}:{kind:`pull-request`,others:n.length-1,state:o}}function threadPullRequestsOf(e){if(e.pullRequests!==void 0)return e.pullRequests;let t=e.linkedPullRequest;return t==null?[]:[{...legacyThreadPullRequestKey(t),url:t.url,source:`manual`,linkedAt:`1970-01-01T00:00:00.000Z`,snapshot:null,stack:null}]}function isThreadPullRequestDismissed(e,t){let n=e.filter(e=>e.source===`stack-dismissed`);if(n.length===0)return!1;let r=parse(t),i=t.toLowerCase();return n.some(e=>e.url.toLowerCase()===i||r!==null&&threadPullRequestKeysEqual(e,r))}function applyThreadPullRequestLinkUpdate(e,t){let n=!1;return{...e,pullRequests:threadPullRequestsOf(e).flatMap(e=>threadPullRequestKeysEqual(e,t)?n?[]:(n=!0,[t]):[e])}}return{normalizeThreadPullRequestKey,legacyThreadPullRequestKey,threadPullRequestKeysEqual,threadPullRequestKeyOf,resolveThreadCurrentPullRequest,resolveThreadCurrentPullRequestLink,resolveThreadPullRequestChains,resolveThreadPullRequestBadge,threadPullRequestsOf,isThreadPullRequestDismissed,applyThreadPullRequestLinkUpdate}}const{normalizeThreadPullRequestKey:ui,legacyThreadPullRequestKey:di,threadPullRequestKeysEqual:fi,threadPullRequestKeyOf:pi,resolveThreadPullRequestChains:mi,threadPullRequestsOf:hi,applyThreadPullRequestLinkUpdate:gi}=makeThreadPullRequests(ar),_i=t(z(Ht));function dedupeSubagentBodies(e,t){let n=e.prompt!==``&&t?.prompt===e.prompt,r=e.result!==null&&t?.result===e.result;return!n&&!r?e:{...e,...n?{prompt:``,promptOmitted:!0}:{},...r?{result:null,resultOmitted:!0}:{}}}function dedupeTurnItemBodies(e,t){switch(e.type){case`user_message`:case`assistant_message`:return e.text!==``&&t.messageText(e.messageId)===e.text?{...e,text:``,textOmitted:!0}:e;case`checkpoint`:{let n=t.checkpointFiles(e.checkpointId);return e.files.length>0&&n!==void 0&&_i(n,e.files)?{...e,files:[],filesOmitted:!0}:e}case`subagent`:return dedupeSubagentBodies(e,t.subagent(e.subagentId));default:return e}}function snapshotBodySource(e){let t,n,r;return{messageText:n=>(t??=new Map(e.messages.map(e=>[e.id,e.text]))).get(n),checkpointFiles:t=>(n??=new Map(e.checkpoints.map(e=>[e.id,e.files]))).get(t),subagent:t=>(r??=new Map(e.subagents.map(e=>[e.id,e]))).get(t)}}function mapLocalTurnItems(e,t){let n=/* @__PURE__ */ new Map,r=!1,once=e=>{let i=n.get(e);return i===void 0&&(i=t(e),n.set(e,i),r||=i!==e),i},i=e.visibleTurnItems.map(t=>{if(t.visibility!==`local`&&t.sourceThreadId!==e.thread.id)return t;let n=once(t.item);return n===t.item?t:{...t,item:n}}),a=e.turnItems.map(once);return r?{...e,visibleTurnItems:i,turnItems:a}:e}function dedupeSnapshotBodies(e){let t=snapshotBodySource(e);return mapLocalTurnItems(e,e=>dedupeTurnItemBodies(e,t))}function historyPageBodySource(e){let t,n;return{messageText:n=>e.messages===void 0||e.messages.length===0?void 0:(t??=new Map(e.messages.map(e=>[e.id,e.text]))).get(n),checkpointFiles:()=>void 0,subagent:t=>e.subagents===void 0||e.subagents.length===0?void 0:(n??=new Map(e.subagents.map(e=>[e.id,e]))).get(t)}}function mapHistoryPageItems(e,t){let n=!1,r=e.items.map(e=>{let r=t(e.item);return r===e.item?e:(n=!0,{...e,item:r})});return n?{...e,items:r}:e}function dedupeHistoryPageBodies(e){if((e.messages===void 0||e.messages.length===0)&&(e.subagents===void 0||e.subagents.length===0))return e;let t=historyPageBodySource(e);return mapHistoryPageItems(e,e=>dedupeTurnItemBodies(e,t))}const vi=16384,J=262144,yi=/!?\[([^\]]+)\]\((?:\\.|[^\\()]|\((?:\\.|[^\\()])*\))*\)/g,bi=`
\u2026 output truncated for transport`,xi=Buffer.byteLength(bi,`utf8`);function isSettledTurnItemStatus(e){return e===`completed`||e===`failed`||e===`cancelled`||e===`interrupted`}function compactSingleLinePreview(e,t){let n=``,r=!1;for(let i=0;i<e.length;i+=1){let a=e[i];if(/\s/u.test(a))n.length>0&&(r=!0);else if(r&&=(n+=` `,!1),n+=a,n.length>t)break}return n.length<=t?n:`${ur(n,t-1).trimEnd()}\u2026`}function compactReasoningPreview(e,t){let n=/^\s*(\*\*[^*\r\n]+\*\*)[ \t]*\r?\n/.exec(e);if(n===null)return compactSingleLinePreview(e,t);let r=n[1];if(r.length>t)return compactSingleLinePreview(e,t);let i=e.slice(n[0].length),a=t-r.length-1;if(a<=1)return i.trim().length===0?r:a===1?`${r}\n\u2026`:r;let o=compactSingleLinePreview(i,a);return o.length===0?r:`${r}\n${o}`}function computeCheckpointFilesTotal(e){let t=0,n=0;for(let r of e)t+=r.additions,n+=r.deletions;return{count:e.length,additions:t,deletions:n}}function compactSettledSubagentBodies(e){if(!isSettledTurnItemStatus(e.status))return e;let t=!!e.title?.trim(),n=!!(e.result?.trim()||e.progress?.trim()),r=e.prompt,i=e.promptOmitted;t&&n?e.prompt.length>0&&(r=``,i=!0):e.prompt.length>280&&(r=compactSingleLinePreview(e.prompt,280),i=!0);let a=e.result,o=e.resultOmitted;return e.status!==`failed`&&e.result!==null&&e.result.length>320&&(a=compactSingleLinePreview(e.result.replace(yi,`$1`),320),o=!0),r===e.prompt&&i===e.promptOmitted&&a===e.result&&o===e.resultOmitted?e:{...e,prompt:r,result:a,...i===!0?{promptOmitted:!0}:{},...o===!0?{resultOmitted:!0}:{}}}function compactSubagentRecordForWire(e){return compactSettledSubagentBodies(e)}function omitCheckpointRecordFiles(e){return e.files.length===0?e:{...e,files:[],filesTotal:e.filesTotal??computeCheckpointFilesTotal(e.files)}}function omitCheckpointTurnItemFiles(e){return e.type!==`checkpoint`||e.files.length===0?e:{...e,files:[],filesTotal:e.filesTotal??computeCheckpointFilesTotal(e.files),filesOmitted:!0}}function compactTurnItemBodyForWire(e){switch(e.type){case`reasoning`:{if(e.streaming||!isSettledTurnItemStatus(e.status)||e.text.length<=240)return e;let t=compactReasoningPreview(e.text,200);return t.length===0?{...e,text:``}:{...e,text:t,textOmitted:!0}}case`subagent`:return compactSettledSubagentBodies(e);case`checkpoint`:return omitCheckpointTurnItemFiles(e);default:return e}}function omitProjectionCheckpointFilesForWire(e){let t=!1,n=e.checkpoints.map(e=>{let n=omitCheckpointRecordFiles(e);return n!==e&&(t=!0),n}),r=/* @__PURE__ */ new Map,i=!1,once=e=>{let t=r.get(e);return t===void 0&&(t=omitCheckpointTurnItemFiles(e),r.set(e,t),t!==e&&(i=!0)),t},a=e.visibleTurnItems.map(e=>{let t=once(e.item);return t===e.item?e:{...e,item:t}}),o=e.turnItems.map(once);return!t&&!i?e:{...e,...t?{checkpoints:n}:{},...i?{turnItems:o,visibleTurnItems:a}:{}}}function compactProjectionItemBodiesForWire(e){let t=!1,n=e.subagents.map(e=>{let n=compactSubagentRecordForWire(e);return n!==e&&(t=!0),n}),r=/* @__PURE__ */ new Map,i=!1,once=e=>{let t=r.get(e);return t===void 0&&(t=compactTurnItemBodyForWire(e),r.set(e,t),t!==e&&(i=!0)),t},a=e.visibleTurnItems.map(e=>{let t=once(e.item);return t===e.item?e:{...e,item:t}}),o=e.turnItems.map(once);return!t&&!i?e:{...e,...t?{subagents:n}:{},...i?{turnItems:o,visibleTurnItems:a}:{}}}function compactHistoryPageForWire(e){let t=!1,n=e.items.map(e=>{let n=compactTurnItemBodyForWire(e.item);return n===e.item?e:(t=!0,{...e,item:n})}),r=!1,i=e.subagents?.map(e=>{let t=compactSubagentRecordForWire(e);return t!==e&&(r=!0),t});return!t&&!r?e:{...e,...t?{items:n}:{},...r&&i!==void 0?{subagents:i}:{}}}function compactThreadStreamItemForWire(e){if(e.kind!==`event`)return e;let{event:t}=e;switch(t.type){case`turn-item.updated`:{let n=compactTurnItemBodyForWire(t.payload);return n===t.payload?e:{...e,event:{...t,payload:n}}}case`subagent.updated`:{let n=compactSubagentRecordForWire(t.payload);return n===t.payload?e:{...e,event:{...t,payload:n}}}default:return e}}function truncateDetail(e,t=32768){if(e===void 0||e.length<=t&&Buffer.byteLength(e,`utf8`)<=t)return e;let n=t-xi;return`${new TextDecoder(`utf-8`,{ignoreBOM:!0}).decode(Buffer.from(e.slice(0,n),`utf8`).subarray(0,n),{stream:!0})}${bi}`}function boundFileChangeForStorage(e){if(e.type!==`file_change`)return e;let{diffStr:t,oldStr:n,newStr:r}=e,i={...e,...t===void 0?{}:{diffStr:truncateDetail(t)},...n===void 0?{}:{oldStr:truncateDetail(n)},...r===void 0?{}:{newStr:truncateDetail(r)}};return i.diffStr===t&&i.oldStr===n&&i.newStr===r?e:i}function summarizeDynamicValue(e){let t;try{if(typeof e==`string`&&e.length>vi)t=e;else{let n=JSON.stringify(e)??String(e);if(Buffer.byteLength(n,`utf8`)<=vi)return e;t=typeof e==`string`?e:n}}catch{t=`Unserializable tool output`}let n=/\S/u.exec(t)?.index,r=n===void 0?`Large tool output`:``,i=!1;for(let e=n??t.length;e<t.length;e+=1){let n=t[e];if(n===`
`)break;if(/\s/u.test(n))i=!0;else if(i&&(r+=` `),r+=n,i=!1,r.length>160)break}return{summary:r.length<=160?r:`${ur(r,159).trimEnd()}\u2026`,truncated:!0}}const Si=/* @__PURE__ */ new WeakMap;function capCheckpointFiles(e){if(e.files.length<=200||e.filesTotal!==void 0)return e;let t=Si.get(e);if(t!==void 0)return t;let n={...e,files:e.files.slice(0,200),filesTotal:computeCheckpointFilesTotal(e.files)};return Si.set(e,n),n}function projectRewindCheckpoint(e){let t=capCheckpointFiles(e);return In(t)&&!t.conversationOnly?{...t,conversationOnly:!0}:t}function capProjectionCheckpointFilesForWire(e){let t=e.checkpoints.map(projectRewindCheckpoint),n=e.turnItems.map(capCheckpointItemFiles),r=e.visibleTurnItems.map(e=>{let t=capCheckpointItemFiles(e.item);return t===e.item?e:{...e,item:t}}),unchanged=(e,t)=>e.every((e,n)=>e===t[n]);return unchanged(t,e.checkpoints)&&unchanged(n,e.turnItems)&&unchanged(r,e.visibleTurnItems)?e:{...e,checkpoints:t,turnItems:n,visibleTurnItems:r}}function capCheckpointItemFiles(e){return e.type===`checkpoint`?capCheckpointFiles(e):e}function projectTurnItemForWireBase(e){switch(e.type){case`notification`:{if(e.source.kind!==`command`)return e;let t=truncateDetail(e.detail);return t===e.detail?e:{...e,detail:t,detailTruncated:!0}}case`checkpoint`:return capCheckpointFiles(e);case`handoff`:{let{summary:t,...n}=e;return n}case`command_execution`:{let{output:t,...n}=e,r=Qn(e);return{...n,...r?{outputIndicatesFailure:!0}:{},...t?.trim()?{outputOmitted:!0}:{}}}case`file_change`:{let{diffStr:t,oldStr:n,newStr:r,...i}=e;return e.status===`failed`&&t?.trim()?{...i,diffStr:truncateDetail(t)}:i}case`subagent`:return{...e,prompt:truncateDetail(e.prompt)??``,progress:truncateDetail(e.progress),result:e.result===null?null:truncateDetail(e.result)??null};case`dynamic_tool`:{let{output:t,...n}=e,r=qn(t,e.toolName);return{...n,input:summarizeDynamicValue(e.input),...r===void 0?{}:{output:r},...hasDynamicValue(t)?{outputOmitted:!0}:{}}}default:return e}}function projectTurnItemForWire(e,t){let n=projectTurnItemForWireBase(e);return t?.compactItemBodies===!0?compactTurnItemBodyForWire(n):n}function hasDynamicValue(e){return e==null?!1:typeof e==`string`?e.trim().length>0:Array.isArray(e)?e.length>0:typeof e!=`object`||Object.keys(e).length>0}function boundDynamicValue(e){if(e===void 0)return e;if(typeof e==`string`)return truncateDetail(e,J);let t;try{t=JSON.stringify(e)??String(e)}catch{return`Unserializable tool value`}return Buffer.byteLength(t,`utf8`)<=J?e:truncateDetail(t,J)}function boundToolResult(e){let t=Xn(e),n=boundDynamicValue(t);if(typeof n!=`string`||typeof t==`string`)return n;let r=Zn(t);return r.length===0?n:[{type:`text`,text:n},...r.map(e=>({type:`image`,mimeType:e.mimeType}))]}function boundToolOutput(e){if(typeof e!=`object`||!e||!(`result`in e))return boundToolResult(e);let t=`t3McpApp`in e?Kn(e[Jn]):void 0;if(t===void 0)return boundToolResult(e);let n=boundDynamicValue(e.result)===e.result;return{[Jn]:t,result:n?e.result:boundToolResult(e.result)}}function projectTurnItemForDetail(e){switch(e.type){case`notification`:return e.source.kind===`command`&&e.detail!==void 0?{...e,detail:truncateDetail(e.detail,J)??``}:e;case`command_execution`:return{...e,input:truncateDetail(e.input,J)??``,output:truncateDetail(e.output,J)};case`dynamic_tool`:return{...e,input:boundDynamicValue(e.input),output:boundToolOutput(e.output)};case`reasoning`:{if(e.textOmitted===void 0)return e;let{textOmitted:t,...n}=e;return n}case`checkpoint`:{if(e.filesOmitted===void 0)return e;let{filesOmitted:t,...n}=e;return n}case`subagent`:{let{promptOmitted:t,resultOmitted:n,...r}=e;return{...r,prompt:truncateDetail(e.prompt,J)??``,progress:truncateDetail(e.progress,J),result:e.result===null?null:truncateDetail(e.result,J)??null}}case`file_change`:return{...projectTurnItemForWire(e),...e.diffStr===void 0?{}:{diffStr:truncateDetail(e.diffStr,J)},...!e.diffStr?.trim()&&e.oldStr!==void 0?{oldStr:truncateDetail(e.oldStr,J)}:{},...!e.diffStr?.trim()&&e.newStr!==void 0?{newStr:truncateDetail(e.newStr,J)}:{}};case`handoff`:return projectTurnItemForWire(e);default:return e}}function projectContextHandoffForWire(e){let{history:t,delivery:n,...r}=e;return{...r,summaryText:``,...n===void 0?{}:{delivery:{nativeThreadId:n.nativeThreadId,status:n.status,itemIds:[]}}}}function projectThreadProjectionForWire(e,t){let n=/* @__PURE__ */ new Map,project=e=>{let r=`${e.threadId}:${e.id}`,i=n.get(r);if(i!==void 0)return i;let a=projectTurnItemForWire(e,t);return n.set(r,a),a};return{...e,checkpoints:e.checkpoints.map(projectRewindCheckpoint),contextHandoffs:e.contextHandoffs.map(projectContextHandoffForWire),...t?.compactItemBodies===!0?{subagents:e.subagents.map(compactSubagentRecordForWire)}:{},turnItems:e.turnItems.map(project),visibleTurnItems:e.visibleTurnItems.map(e=>({...e,item:project(e.item)}))}}function projectDomainEventForWire(e){return e.type===`turn-item.updated`?{...e,payload:projectTurnItemForWire(e.payload)}:e.type===`context-handoff.updated`?{...e,payload:projectContextHandoffForWire(e.payload)}:e.type===`checkpoint.captured`?{...e,payload:projectRewindCheckpoint(e.payload)}:e}const Ci=/* @__PURE__ */ new WeakMap;function projectStoredEventForWire(e){let t=Ci.get(e);if(t!==void 0)return t;let n=projectDomainEventForWire(e.event);if(n===e.event)return e;let r={...e,event:n};return Ci.set(e,r),r}const wi=/* @__PURE__ */ new WeakMap;function threadStreamEventItem(e){let t=wi.get(e);if(t!==void 0)return t;let n={kind:`event`,sequence:e.sequence,event:e.event};return wi.set(e,n),n}function remember(e,t,n){e.delete(t),e.set(t,n),e.size>32&&e.delete(e.keys().next().value)}function makeLiveBodyDeduper(){let e=/* @__PURE__ */ new Map,t=/* @__PURE__ */ new Map,n=/* @__PURE__ */ new Map,r={messageText:t=>e.get(t),checkpointFiles:e=>t.get(e),subagent:e=>n.get(e)},rememberSubagent=({id:e,prompt:t,result:r})=>remember(n,e,{prompt:t,result:r});return i=>{if(i.kind===`snapshot`){let{messages:n,checkpoints:r,subagents:a}=i.projection;for(let t of n)remember(e,t.id,t.text);for(let e of r)remember(t,e.id,e.files);for(let e of a)rememberSubagent(e);return i}if(i.kind===`text-delta`){if(i.target===`message`){let t=e.get(i.id);t!==void 0&&t.length===i.offset?remember(e,i.id,`${t}${i.chunk}`):e.delete(i.id)}return i}if(i.kind!==`event`)return i;let{event:a}=i;switch(a.type){case`message.updated`:return remember(e,a.payload.id,a.payload.text),i;case`checkpoint.captured`:return remember(t,a.payload.id,a.payload.files),i;case`subagent.updated`:{let e=dedupeSubagentBodies(a.payload,n.get(a.payload.id));return rememberSubagent(a.payload),e===a.payload?i:{...i,event:{...a,payload:e}}}case`turn-item.updated`:{let e=dedupeTurnItemBodies(a.payload,r);return e===a.payload?i:{...i,event:{...a,payload:e}}}default:return i}}}const Ti=/[\u03C2\u2018\u2019\u201C\u201D]/,foldCharacters=e=>Ti.test(e)?e.replace(/\u03C2/g,`\u03C3`).replace(/[\u2018\u2019]/g,`'`).replace(/[\u201C\u201D]/g,`"`):e,foldThreadSearchCase=e=>foldCharacters(e.replaceAll(`\u0130`,`i`).toLowerCase()),escapeRegExp=e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`),splitsCharacter=(e,t)=>e.charCodeAt(t)>=768&&e.slice(t-1,t+1).normalize(`NFC`).length===1;let Ei=null;function compileThreadSearchQuery(e){if(Ei!==null&&Ei.query===e)return Ei;let t=[...new Set([e,e.normalize(`NFC`),e.normalize(`NFD`)].map(foldThreadSearchCase))],n=t[0],r=n.split(/\s+/),i=null;if(r.length>1||t.length>1){let n=r[0]===``?`(?<!\\s)`:``,a=t.map(e=>e.split(/\s+/).map(escapeRegExp).join(`\\s+`)),o=t.indexOf(foldThreadSearchCase(e.normalize(`NFD`)));t.length>1&&(a[o]+=`(?![\\p{M}\\u1160-\\u11FF\\uD7B0-\\uD7FF])`),i=RegExp(`${n}(?:${a.join(`|`)})`,`gu`)}return Ei={query:e,folded:n,pattern:i},Ei}function scanThreadSearchOccurrences(e,t,n,r){if(e.length===0||t.length===0)return 0;let i=foldThreadSearchCase(e),{folded:a,pattern:o}=compileThreadSearchQuery(t);if(o!==null){let e=0;o.lastIndex=0;for(let t=o.exec(i);t!==null;t=o.exec(i))t[0].length===0?o.lastIndex+=1:splitsCharacter(i,o.lastIndex)?o.lastIndex=t.index+(i.codePointAt(t.index)>65535?2:1):(n?.push(t.index),r?.push(t[0].length),e+=1);return e}let s=0,c=0;for(;c<=i.length-a.length;){let e=i.indexOf(a,c);if(e===-1)break;splitsCharacter(i,e+a.length)||(n?.push(e),r?.push(a.length),s+=1),c=e+a.length}return s}function countThreadSearchOccurrences(e,t){return scanThreadSearchOccurrences(e,t)}function findThreadSearchOccurrences(e,t,n){let r=[];return scanThreadSearchOccurrences(e,t,r,n),r}var TextKey=class extends We{};function textKey(e,t,n,r){return new TextKey({text:e.type===`proposed_plan`?e.markdown:e.type===`user_message`||e.type===`assistant_message`?e.text:``,role:e.type===`proposed_plan`?`plan`:e.type===`user_message`?`user`:`assistant`,streaming:e.type===`assistant_message`&&e.streaming,hasContext:e.type===`user_message`&&e.context!==void 0,cwd:t,skills:n,theme:r})}const Di=Ge(()=>import(`./threadFindText-BPY97j3-.mjs`));function parseText(e,t,n,r){return t.role===`plan`?e.searchablePlanSegments(t.text,t.cwd,t.theme,n,r):e.searchableMessageSegments({role:t.role,text:t.text,streaming:t.streaming,context:t.hasContext?{version:1,records:[]}:void 0},t.cwd,t.skills,t.theme,n,r)??[]}function documentFor(e,t){return{position:e.position,visibility:e.visibility,sourceThreadId:e.sourceThreadId,sourceItemId:e.sourceItemId,entryId:e.item.type===`user_message`||e.item.type===`assistant_message`?e.item.messageId:e.item.id,runId:e.item.runId,count:t}}function countSegments(e,t){return e.reduce((e,n)=>e+countThreadSearchOccurrences(n,t),0)}const Oi=/[\p{L}\p{N}]/u;function sharedRun(e,t,n,r,i){let a=0;for(;;){for(;e[t]!==void 0&&!Oi.test(e[t]);)t+=i;for(;n[r]!==void 0&&!Oi.test(n[r]);)r+=i;if(e[t]===void 0||e[t]!==n[r])return a;a++,t+=i,r+=i}}function startOccurrence(e,t,n){let{near:r}=n;if(!r)return n.occurrence;let i=e.join(`
`),a={occurrence:0,shared:0},o=0,s=0;for(let n of e){let e=[],c=findThreadSearchOccurrences(n,t,e);for(let[t,n]of c.entries()){let c=s+n,l=sharedRun(r.before,r.before.length-1,i,c-1,-1)+sharedRun(r.after,0,i,c+e[t],1);l>a.shared&&(a={occurrence:o,shared:l}),o++}s+=n.length+1}return a.occurrence}function selectMatch(e,t){let n=e.reduce((e,t)=>e+t.count,0),r=t.index??0;if(t.index===void 0&&t.start){let i=e.findIndex(e=>e.entryId===t.start?.entryId);i>=0&&(r=e.slice(0,i).reduce((e,t)=>e+t.count,0)+Math.min(t.start.occurrence,e[i].count),r>=n&&(r=0))}let i=t.index===void 0&&n>0?((r+(t.offset??0))%n+n)%n:Math.min(r,Math.max(0,n-1)),a=i;for(let t of e){if(a<t.count)return{totalMatches:n,activeIndex:i,document:t,occurrence:a};a-=t.count}return{totalMatches:n,activeIndex:i,document:null,occurrence:0}}function resultForSelection(e,t,n){let r=0,i=t.flatMap(({entryId:e,runId:t,count:n})=>{let i={entryId:e,runId:t,count:n,startIndex:r};return r+=n,n>0?[i]:[]}),a=i.findIndex(t=>t.entryId===e.document?.entryId),o=i.length<=17?i:Array.from({length:17},(e,t)=>i[(a+t-8+i.length)%i.length]);return{snapshotSequence:n,totalMatches:e.totalMatches,activeIndex:e.activeIndex,navigation:o,match:e.document===null?null:{entryId:e.document.entryId,runId:e.document.runId,occurrence:e.occurrence}}}const ki=I(`makeThreadFind`)(function*(e){let t=yield*Hn,n=yield*b(Rt),r=yield*Ne(u(n,{onNone:()=>U(!0),onSome:e=>or().pipe(ze(Rt,e))})),a=yield*zt,o=x(j(P({threadId:G,cwd:h(V),query:h(V),skills:yn.fields.skills,theme:yn.fields.theme}))),s=x(j(z(G))),c=x(j(z(P({threadId:G,id:W})))),l=i(j(Gt)),d=p(Ae([ProjectionStoreReadError,ProjectionStoreThreadNotFoundError])),f=I(`ThreadFind.load`)(function*(e,n){if(n.length===0)return[];let r=yield*c(n.map(e=>({threadId:e.sourceThreadId,id:e.sourceItemId}))).pipe(C(t=>new ProjectionStoreReadError({threadId:e,cause:t}))),i=yield*t`
      SELECT item.thread_id, item.turn_item_id, item.payload_json,
        COALESCE(json_extract(item.payload_json, '$.messageId'), item.turn_item_id) AS entry_id,
        json_extract(item.payload_json, '$.runId') AS run_id,
        json_extract(item.payload_json, '$.type') AS item_type,
        trim(json_extract(item.payload_json, '$.text'), ${Sr}) = '' AS empty_text
      FROM orchestration_v2_projection_turn_items AS item
      JOIN json_each(${r}) AS wanted
        ON item.thread_id = json_extract(wanted.value, '$.threadId')
          AND item.turn_item_id = json_extract(wanted.value, '$.id')
    `.pipe(C(t=>new ProjectionStoreReadError({threadId:e,cause:t}))),a=/* @__PURE__ */ new Map;for(let e of i){let t=a.get(e.thread_id);t||a.set(e.thread_id,t=/* @__PURE__ */ new Map),t.set(e.turn_item_id,e)}return yield*xe(n,t=>{let n=a.get(t.sourceThreadId)?.get(t.sourceItemId);return n===void 0?He(new ProjectionStoreReadError({threadId:e})):U({...t,payload:n.payload_json,entryId:n.entry_id,runId:n.run_id,type:n.item_type,emptyText:n.empty_text===1})})}),makeTextCache=e=>Vn({capacity:e,lookup:e=>le(r,Di,(t,n)=>parseText(n,e,t,a))}),m=yield*vt({acquire:D({text:makeTextCache(8192),largeText:makeTextCache(32),scans:k(()=>/* @__PURE__ */ new Map),rendered:k(()=>({current:void 0}))}),idleTimeToLive:`1 minute`}),g=I(`ThreadFind.readRevision`)(function*(e){let n=yield*s(e);return(yield*t`
      WITH RECURSIVE source_threads(thread_id) AS (
        SELECT value FROM json_each(${n})
        UNION
        SELECT json_extract(t.payload_json, '$.forkedFrom.threadId')
        FROM orchestration_v2_projection_threads t
        JOIN source_threads s ON s.thread_id = t.thread_id
        WHERE json_extract(t.payload_json, '$.forkedFrom.type') = 'run'
      )
      SELECT COALESCE(MAX(sequence), 0) AS sequence FROM orchestration_events
      -- The planner otherwise walks every V2 event backwards from the newest,
      -- which takes seconds for a thread that has been idle a long time.
      INDEXED BY idx_orch_events_stream_sequence
      WHERE application_event_version = 2 AND aggregate_kind = 'thread'
        AND stream_id IN (SELECT thread_id FROM source_threads)
    `)[0]?.sequence??0}),_=I(`ThreadFind.snapshot`)(function*(n,r,i){let{threadId:a,theme:s}=n,c=yield*t`
      SELECT COALESCE(json_extract(t.payload_json, '$.worktreePath'), p.workspace_root) AS cwd
      FROM orchestration_v2_projection_threads t JOIN projection_projects p ON p.project_id = t.project_id
      WHERE t.thread_id = ${a} AND t.deleted_at IS NULL AND p.deleted_at IS NULL
    `;if(!c[0])return yield*new ProjectionStoreThreadNotFoundError({threadId:a});let l=c[0].cwd??void 0,u=yield*o({threadId:a,cwd:l,query:n.query,skills:n.skills??[],...s===void 0?{}:{theme:s}}),d=n.start?.near?void 0:r.get(u);if(d&&d.sequence===(yield*g(d.sourceThreadIds))){let e=selectMatch(d.documents,n);return r.delete(u),r.set(u,d),{result:resultForSelection(e,d.documents,d.sequence)}}let p=yield*o({threadId:a,cwd:l,skills:n.skills??[],...s===void 0?{}:{theme:s}}),m=i.current;if(m?.key===p&&m.sequence===(yield*g(m.sourceThreadIds)))return{rendered:m.documents,cwd:l,sequence:m.sequence,cacheKey:u,documentKey:p,sourceThreadIds:m.sourceThreadIds};let h=yield*e(a),_=[.../* @__PURE__ */ new Set([a,...h.map(e=>e.sourceThreadId)])],v=yield*g(_),y=h.map((e,t)=>({...e,position:t})).filter(e=>[`user_message`,`assistant_message`,`proposed_plan`,`user_input_request`].includes(e.item.type)),b=H(function*(e){let t=[];for(let n=0;n<e.length;n+=128)t.push(...yield*f(a,e.slice(n,n+128)));return t}),x=yield*b(y),S=new Set(x.flatMap(e=>e.type===`assistant_message`&&e.emptyText&&e.runId!==null?[e.runId]:[]));return{payloads:x,toolPayloads:yield*b(h.map((e,t)=>({...e,position:t})).filter(e=>e.item.type===`dynamic_tool`&&e.item.runId!==null&&S.has(e.item.runId))),cwd:l,sequence:v,cacheKey:u,documentKey:p,sourceThreadIds:_}},e=>t.withTransaction(e).pipe(q),(e,t)=>e.pipe(C(e=>d(e)?e:new ProjectionStoreReadError({threadId:t.threadId,cause:e})))),searchThreadStream=e=>gt(R(function*(){let{scans:t,rendered:n,...r}=yield*Et(m),i=yield*_(e,t,n);if(i.result)return nt(i.result);let{cwd:a,sequence:o,cacheKey:s,documentKey:c,sourceThreadIds:u}=i,d=i.payloads??[],f=i.toolPayloads??[],decode=t=>l(t.payload).pipe(N(e=>({...t,item:e})),C(t=>new ProjectionStoreReadError({threadId:e.threadId,cause:t}))),p=/* @__PURE__ */ new Map;for(let e of d){if(e.type!==`user_input_request`)continue;let{item:t}=yield*decode(e);t.type===`user_input_request`&&t.questionAnswer&&p.set(`async-answer:${t.questionAnswer.requestId}`,t.runId)}let h=/* @__PURE__ */ new Set;for(let e of f){let{item:t}=yield*decode(e);t.type===`dynamic_tool`&&(t.status===`completed`&&Yn(t)||$n(t))&&h.add(t.runId)}let g=i.rendered??d.filter(e=>e.type!==`user_input_request`&&(e.type!==`user_message`||p.get(e.entryId)!==e.runId)),v=/* @__PURE__ */ new Map,y=H(function*(t){let n=v.get(t.position);if(n)return n;let i;if(`segments`in t)i=t;else{let n=yield*decode(t),o=textKey(n.item,a,e.skills??[],e.theme),s=n.item.type===`assistant_message`&&t.emptyText&&h.has(n.item.runId)?[]:yield*Bn(o.text.length<=32768?r.text:r.largeText,o);i={...documentFor(n,0),segments:s,sourceLength:o.text.length}}let o={...i,count:countSegments(i.segments,e.query)};return v.set(t.position,o),yield*Se,o}),b=R(function*(){for(let e of g)yield*y(e);let r=g.map(e=>v.get(e.position));if(n.current=r.length<=8192&&r.reduce((e,t)=>e+t.sourceLength+t.segments.reduce((e,t)=>e+t.length,0),0)<=2097152?{key:c,sequence:o,documents:r,sourceThreadIds:u}:void 0,t.delete(s),t.set(s,{sequence:o,documents:r.map(({segments:e,sourceLength:t,...n})=>n),sourceThreadIds:u}),t.size>8){let e=t.keys().next().value;e!==void 0&&t.delete(e)}let{start:i}=e,a=i?.near&&r.find(e=>e.entryId===i.entryId);return resultForSelection(selectMatch(r,a?{...e,start:{entryId:i.entryId,occurrence:startOccurrence(a.segments,e.query,i)}}:e),r,o)});if(e.index!==void 0||(e.offset??0)!==0)return et(b);let x=Math.max(0,g.findIndex(t=>t.entryId===e.start?.entryId));for(let t=0;t<=g.length;t++){let n=g[(x+t)%g.length];if(!n)break;let r=yield*y(n),i=t===0&&n.entryId===e.start?.entryId?Math.min(startOccurrence(r.segments,e.query,e.start),r.count):0;if(i>=r.count)continue;let a={complete:!1,snapshotSequence:o,totalMatches:1,activeIndex:0,match:{entryId:r.entryId,runId:r.runId,occurrence:i}};return Ct(nt(a),et(b))}return et(b)}));return{searchThreadStream,searchThread:e=>searchThreadStream(e).pipe(Ze,N(e=>e[e.length-1]))}});function unsentManualContinuationSource(e,t){let n=e?.manualContinuationOfRunId;if(n===void 0)return;let r=new Map(t.runs.map(e=>[e.id,e])),i=new Set(t.providerTurns.filter(sn).map(e=>e.runAttemptId)),latestAttempt=(e,n)=>Math.max(0,...t.attempts.filter(t=>t.runId===e&&n(t)).map(e=>e.attemptOrdinal)),a=/* @__PURE__ */ new Set;for(;n!==void 0&&!a.has(n);){a.add(n);let e=r.get(n);if(e===void 0)return;let t=latestAttempt(n,e=>i.has(e.id));if(latestAttempt(n,e=>e.reason===`steering_restart`)>t)return e;if(t>0)return;if(e.manualContinuationOfRunId===void 0)return e;n=e.manualContinuationOfRunId}}const isShownUserMessageItem=e=>e.type===`user_message`&&(e.inputIntent!==`queued_turn`||e.status!==`pending`)&&!e.messageId.startsWith(`async-answer:`)&&!Zt({role:`user`,...e}),isModelSwitchCandidate=e=>e.status!==`rolled_back`&&e.status!==`queued`,anchorsModelSwitch=(e,t)=>isModelSwitchCandidate(e)&&(t.has(e.userMessageId)||e.contextHandoffId!==null);function modelSwitchSince(e,t,n){let r=new Set(e.turnItems.flatMap(e=>e.type===`user_message`&&isShownUserMessageItem(e)?[e.messageId]:[])),i;for(let t of e.runs)anchorsModelSwitch(t,r)&&(i===void 0||dr(t,i))&&(i=t);let a=i?.modelSelection??n;return a===void 0||Gn(a,t)?{}:{modelSwitch:{from:a,to:t}}}const Ai=/(?:^#{1,6}\s+\S|^```|^\|.+\|\s*$)/m,ji=/^\s*(?:[-*+]|\d+\.)\s+\S/gm,Mi=/(?:^|[\s._:/-])(?:askuserquestion|ask_question)$/i,Ni=/(?:^|[\s._:/-])(?:askuserquestion|ask_question|request_secret)$/i,Pi=/(?:^|[._:/-])(?:watch_pull_request|unwatch_pull_request|link_pull_requests?|link_issue|t3_background_wait|taskstop|manage_task|t3_preview_close|preview_close|device_close|t3_thread_organize)$/i;function isShortInterimNarration(e){return e.length<320&&!e.includes(`

`)&&!Ai.test(e)&&!e.match(ji)&&Tr(e)}function isThinReply(e){return e.length<=260&&!Ai.test(e)&&(e.match(ji)?.length??0)<2}const Fi=/* @__PURE__ */ new Set([`user_input_request`,`approval_request`,`secret_request`,`link_request`,`feedback_request`,`handoff_request`]);function turnItemFoldReplyEntry(e){return e?.type===`reasoning`?{kind:`reasoning`}:e!==void 0&&Fi.has(e.type)?{kind:`interactive-pause`}:{kind:`work`,toolName:e?.type===`dynamic_tool`?e.toolName??void 0:void 0}}function isAsyncAssistantReply(e){return e.kind===`assistant`&&e.delivery===`async`}function findTerminalTurnFoldAssistantIndex(e){return e.findLastIndex(e=>e.kind===`assistant`&&e.delivery!==`async`)}function selectTurnFoldSteerAnswerIds(e,t){let n=/* @__PURE__ */ new Set,r=!1,i=null;for(let a of e){if(a.kind===`reasoning`||isAsyncAssistantReply(a))continue;let e=a.kind===`assistant`?a:null;i!==null&&a.kind===`work`&&a.unread===!0&&t?.onUnread?.(a),i!==null&&e!==null&&(n.add(i),t?.includeConfirmingReply===!0&&n.add(e.id)),i=null,a.kind===`steer`?r=!0:e!==null&&r&&(i=e.id,r=!1)}return n}function toolMatches(e,t,n){return e.kind===`work`?e.unread===!0?(n?.(e),!1):e.toolName!==void 0&&t.test(e.toolName):!1}function replyBefore(e,t,n){for(let r=t-1;r>=0;--r){let t=e[r];if(!(t.kind===`reasoning`||n(t)))return t.kind===`assistant`?t:null}return null}function selectRetainedTurnFoldAssistantIds(e,t){let n=/* @__PURE__ */ new Set;for(let[r,i]of e.entries())if(isAsyncAssistantReply(i))n.add(i.id);else{if(i.kind===`question-answer`){let i=replyBefore(e,r,e=>isAsyncAssistantReply(e)||toolMatches(e,Mi,t));i!==null&&i.phase!==`commentary`&&n.add(i.id)}if(i.kind===`steer`){let i=!1,a=replyBefore(e,r,e=>{if(isAsyncAssistantReply(e))return!0;let n=e.kind===`interactive-pause`||e.kind===`question-answer`||toolMatches(e,Ni,t);return i||=n,n});if(a===null||a.phase===`commentary`)continue;let o=a.text.trim();(i||o.length>=120&&!isShortInterimNarration(o))&&n.add(a.id)}}let r=findTerminalTurnFoldAssistantIndex(e),i=e[r];if(i?.kind!==`assistant`)return n;let a=i.text.trim();if(!isThinReply(a))return n;let o=0,s=replyBefore(e,r,e=>e.kind===`assistant`?isAsyncAssistantReply(e)||e.text.trim().length<180:toolMatches(e,Pi,t)?(o+=1,o<=4):!1);if(s===null||s.phase!==void 0)return n;let c=s.text.trim();return c.length>=a.length*1.5&&!isShortInterimNarration(c)&&n.add(s.id),n}const Y={maxUserTurns:10,maxItems:75,maxTurnItems:500,maxEncodedBytes:1048576,trimUnmatchedTurn:!0},Ii=Y.maxEncodedBytes/4,Li={maxUserTurns:40,maxItems:150,maxTurnItems:1e3,maxRawTurns:300,maxEncodedBytes:2097152};function isConversationHistoryItem(e){return![`command_execution`,`reasoning`,`file_change`,`dynamic_tool`].includes(e.type)}const Ri={maxRawTurns:1/0,maxItems:4e3,maxEncodedBytes:8388608},zi=Y.maxItems+2,Bi=Y.maxTurnItems+2;function normalizeDeferredWorkMode(e){if(e===!0||e===`work`)return`work`;if(e===`turn`)return`turn`}const Vi=P({v:s(1),seq:Ut,st:w,si:w,p:Ut,o:fe(Ut),inclusive:fe(be),dt:fe(be),ds:fe(be)}),Hi=se(j(Vi));var InvalidThreadHistoryCursorError=class extends e()(`InvalidThreadHistoryCursorError`,{}){get message(){return`Invalid thread history cursor.`}};function bytesOfJson(e){return typeof e==`object`&&e?estimateSerializedBytes(e):estimateJsonBytes(e)}function projectedRowEncodedBytes(e){if(`toJSON`in e&&typeof e.toJSON==`function`)return estimateSerializedBytes(e);let t=2,n=!0,r=e;for(let e in r){if(!Object.hasOwn(r,e))continue;let i=r[e];i!==void 0&&typeof i!=`function`&&typeof i!=`symbol`&&(n||(t+=1),n=!1,t+=jsonStringBytes(e)+1+bytesOfJson(i))}return t}function projectedRowBoundedSnapshotEncodedBytes(e,t){let n=projectedRowEncodedBytes(e);return e.visibility===`local`||String(e.sourceThreadId)===String(t)?n+estimateSerializedBytes(e.item):n}function renumberPositions(e){return e.map((e,t)=>e.position===t?e:{...e,position:t})}function encodeCursorPayload(e){return Buffer.from(JSON.stringify(e),`utf8`).toString(`base64url`)}function encodeThreadHistoryCursor(e){return encodeCursorPayload({v:1,seq:e.snapshotSequence,st:String(e.sourceThreadId),si:String(e.sourceItemId),p:e.position,...e.ordinal===void 0?{}:{o:e.ordinal},...e.inclusive?{inclusive:!0}:{},...e.deferredTurn?{dt:!0}:{},...e.deferredTurn&&e.deferredSubagents!==void 0?{ds:e.deferredSubagents}:{}})}function decodeThreadHistoryCursor(e){if(e.length===0||e.length>4096)throw new InvalidThreadHistoryCursorError;try{let t=Buffer.from(e,`base64url`).toString(`utf8`);return Hi(t)}catch{throw new InvalidThreadHistoryCursorError}}function isThreadHistoryTurnStart(e){return e.type===`user_message`&&(e.inputIntent===`turn_start`||e.inputIntent===`queued_turn`)}const Ui=[`command_execution`,`reasoning`,`file_change`,`file_search`,`web_search`,`dynamic_tool`];function isDeferrableWorkItem(e){return e.status===`completed`&&e.persistentOutput!==!0&&Ui.some(t=>t===e.type)}function isFoldableWorkItem(e){return e.runId!=null&&(e.runStatus===`completed`||e.attemptStatus===`superseded`)&&isDeferrableWorkItem(e)}function isFoldableTurnItemCandidate(e){return e.runId!=null&&e.runStatus===`completed`&&e.attemptStatus!==`superseded`&&(e.type===`assistant_message`||e.type===`subagent`||e.type===`checkpoint`)}function isTerminalSubagentStatus(e){return e===`completed`||e===`failed`||e===`cancelled`||e===`interrupted`}function itemHasAttachments(e){return e.hasAttachments===!0||(e.attachments?.length??0)>0}function isBlankSettledAssistantItem(e){return e.type===`assistant_message`&&e.streaming!==!0&&!itemHasAttachments(e)&&!/\S/.test(e.text??``)}function isWithdrawnAssistantItem(e){return e.type===`assistant_message`&&e.status===`cancelled`&&(e.text?.length??0)===0&&!itemHasAttachments(e)}function isWorkspacePreparationItem(e){return e.isWorkspacePreparation===!0||e.type===`command_execution`&&e.input===`Preparing workspace`}function rowToTurnFoldReplyEntry(e){let{item:t}=e;return t.workDetailsUnread===!0&&(t.type===`dynamic_tool`||t.type===`command_execution`)?{kind:`work`,unread:!0}:t.type===`user_message`?t.inputIntent===`steer`||t.inputIntent===`promoted_queued_to_steer`?{kind:`steer`}:null:t.type===`assistant_message`?isWithdrawnAssistantItem(t)||isBlankSettledAssistantItem(t)?null:{kind:`assistant`,id:String(e.sourceItemId),text:t.text??``,...t.phase===void 0?{}:{phase:t.phase},...t.delivery===`async`?{delivery:`async`}:{}}:t.type===`checkpoint`||t.type===`system_notice`||t.type===`todo_list`||isWorkspacePreparationItem(t)?null:t.type===`user_input_request`?t.hasQuestionAnswer===!0||t.questionAnswer!==void 0?{kind:`question-answer`}:{kind:`interactive-pause`}:turnItemFoldReplyEntry(t)}function computeCompletedRunTurnFoldInfo(e,t,n,r){let i=/* @__PURE__ */ new Map;for(let r of e){let{item:e}=r;if(e.runId==null||e.runStatus!==`completed`||t.has(e.runId))continue;let a=`${r.sourceThreadId}:${e.runId}`;if(n!==void 0&&!n.has(a))continue;let o=i.get(a);o?o.push(r):i.set(a,[r])}let a=/* @__PURE__ */ new Map;for(let[e,t]of i){let n=/* @__PURE__ */ new Map,i=!1,o=!1,s=!1,c=-1,l=[],u=[],d=[];for(let e=0;e<t.length;e+=1){let r=t[e],{item:a}=r;n.set(r,e),a.type===`assistant_message`?(a.streaming===!0&&(i=!0),a.phase===`final_answer`&&d.push(String(r.sourceItemId)),isWithdrawnAssistantItem(a)||(a.delivery===`async`?isBlankSettledAssistantItem(a)||(s=!0):c=e)):a.type===`subagent`&&!isTerminalSubagentStatus(a.status)&&(o=!0);let f=rowToTurnFoldReplyEntry(r);f!==null&&(l.push(f),u.push(e))}let f=findTerminalTurnFoldAssistantIndex(l),p=f>=0?u[f]:-1,m=p>=0||!s&&c>=0,h=p>=0?p:!s&&c>=0?c:t.length,g=r===void 0?void 0:e=>r(t[u[l.indexOf(e)]]),_=new Set(selectRetainedTurnFoldAssistantIds(l,g));m&&_.add(String(t[h].sourceItemId));for(let e of d)_.add(e);for(let e of selectTurnFoldSteerAnswerIds(l,{includeConfirmingReply:!0,onUnread:g}))_.add(e);a.set(e,{indexByRow:n,hasStreamingAssistant:i,hasLiveSubagent:o,hasTerminalAssistant:m,terminalAssistantIndex:h,retainedAssistantIds:_})}return a}function blockedTurnFoldRunIds(e){return new Set(e.flatMap(({item:e})=>e.runId!=null&&((e.type===`run_interrupt_request`||e.type===`run_interrupt_result`)&&e.status!==`cancelled`||e.type===`error`&&e.status===`failed`&&e.parentItemId==null)?[e.runId]:[]))}function selectTurnFoldCandidateRuns(e){let t=findCursorEndIndex(e.items,decodeThreadHistoryCursor(e.cursor));if(t<=0)return[];let n=e.inlineLimit??150,r=blockedTurnFoldRunIds(e.items),i=/* @__PURE__ */ new Map,a=/* @__PURE__ */ new Map;for(let t of e.items){let{item:e}=t;if(e.runId==null)continue;let n=`${t.sourceThreadId}:${e.runId}`;if(e.type===`user_message`&&i.set(n,(i.get(n)??0)+1),r.has(e.runId)||!isFoldableWorkItem(e)&&!isFoldableTurnItemCandidate(e))continue;let o=`${n}:${i.get(n)??0}:${e.attemptId??``}`,s=a.get(o);s?s.rows.push(t):a.set(o,{runKey:n,sourceThreadId:t.sourceThreadId,runId:e.runId,rows:[t]})}let o=/* @__PURE__ */ new Set,s=/* @__PURE__ */ new Map;for(let t of a.values()){let r=t.rows.findIndex(e=>isFoldableWorkItem(e.item));if(r<0)continue;let i=r===0?t.rows:t.rows.slice(r);if(i.length<=n)continue;let a=!1;for(let t=1;t<i.length;t+=1){let n=i[t];(e.retainEntryId===void 0||n.sourceItemId!==e.retainEntryId&&n.item.messageId!==e.retainEntryId)&&o.add(n),isFoldableTurnItemCandidate(n.item)&&(a=!0)}a&&!s.has(t.runKey)&&s.set(t.runKey,{key:t.runKey,sourceThreadId:t.sourceThreadId,runId:t.runId})}if(s.size===0)return[];let c=e.items.slice(0,t),l=threadHistoryTurnStarts(c.map(e=>e.item),e.prefix?.startedRuns),u=e.prefix?.hasUserTurn===!0||c.some(e=>isThreadHistoryUserTurn(e.item))?e.policy.maxUserTurns:void 0,d=u===void 0?e.policy.maxItems:e.policy.maxTurnItems??e.policy.maxItems,f=e.policy.maxRawTurns??150,p=[],m=/* @__PURE__ */ new Set,selectRun=e=>{if(e?.item.runId==null)return;let t=`${e.sourceThreadId}:${e.item.runId}`,n=s.get(t);n!==void 0&&!m.has(t)&&(m.add(t),p.push(n))};selectRun(e.items[t]);let h=0,g=0,_=0;for(let e=c.length-1;e>=0;--e){let t=c[e];if(h>0&&(h>=d||u!==void 0&&(g>=u||_>=f)))break;selectRun(t),o.has(t)||(h+=1),isThreadHistoryUserTurn(t.item)&&(g+=1),l[e]&&(_+=1)}return p}function planDeferredWorkGroups(e,t){let n=t?.inlineLimit??150,r=t?.mode??`work`,i=t?.latestStartedRunId??null,a=t?.subagentMode??`normal`,o=blockedTurnFoldRunIds(e),s=r===`turn`?computeCompletedRunTurnFoldInfo(e,o,t?.turnFoldRunKeys,t?.onUnreadWorkRow):void 0,c=/* @__PURE__ */ new Map,l=/* @__PURE__ */ new Map;for(let t of e){let e=t.item;if(e.runId==null)continue;let n=`${t.sourceThreadId}:${e.runId}`;if(e.type===`user_message`&&c.set(n,(c.get(n)??0)+1),o.has(e.runId))continue;let u=isFoldableWorkItem(e);if(!u&&r===`turn`&&e.attemptStatus!==`superseded`){let r=s?.get(n),o=r?.indexByRow.get(t);r!==void 0&&!r.hasStreamingAssistant&&o!==void 0&&o<r.terminalAssistantIndex&&(e.type===`assistant_message`?u=e.status===`completed`&&e.streaming!==!0&&e.delivery!==`async`&&!itemHasAttachments(e)&&!r.retainedAssistantIds.has(String(t.sourceItemId)):e.type===`subagent`?u=a===`exclude`?!1:a===`include`?e.isWorkflowSubagent!==!0:!r.hasLiveSubagent&&isTerminalSubagentStatus(e.status)&&e.isWorkflowSubagent!==!0&&(i===null||e.runId!==i):e.type===`checkpoint`&&(u=r.hasTerminalAssistant))}if(!u)continue;let d=`${n}:${c.get(n)??0}:${e.attemptId??``}`,f=l.get(d)??[];f.push(t),l.set(d,f)}let u=[];for(let e of l.values()){let t=e.findIndex(e=>isFoldableWorkItem(e.item));if(t<0)continue;let i=t===0?e:e.slice(t);i.length<=n||u.push({anchor:i[0],rows:i,deferredTurn:r===`turn`&&i.some(e=>!isDeferrableWorkItem(e.item)),deferredSubagents:r===`turn`&&i.some(e=>e.item.type===`subagent`),hasDeferredTurnContent:r===`turn`&&i.some(e=>e.item.type===`assistant_message`||e.item.type===`subagent`)})}return u}function deferWorkHistoryRows(e,t=150,n,r=`work`,i,a){let o=planDeferredWorkGroups(e,{inlineLimit:t,mode:r,latestStartedRunId:i,turnFoldRunKeys:a});if(o.length===0)return[...e];let s=/* @__PURE__ */ new Set,c=/* @__PURE__ */ new Map;for(let{anchor:e,rows:t,deferredTurn:r,deferredSubagents:i,hasDeferredTurnContent:a}of o){let o=t.at(-1);for(let e of t.slice(1))(n===void 0||e.sourceItemId!==n&&e.item.messageId!==n)&&s.add(e);let l=a&&t.slice(1).some(e=>s.has(e)&&(e.item.type===`assistant_message`||e.item.type===`subagent`));c.set(e,{...e,item:{...e.item,deferredWork:{cursor:encodeThreadHistoryCursor({snapshotSequence:0,sourceThreadId:o.sourceThreadId,sourceItemId:o.sourceItemId,position:o.item.ordinal??o.position,inclusive:!0,...r?{deferredTurn:!0,deferredSubagents:i}:{}}),itemCount:t.length,lastOrdinal:o.item.ordinal??o.position,...l?{deferredTurn:!0}:{}}}})}return e.flatMap(e=>s.has(e)?[]:[c.get(e)??e])}function selectDeferredWorkPage(e){let t=decodeThreadHistoryCursor(e.cursor),n=findCursorEndIndex(e.items,t),r=e.items.findIndex(t=>t.sourceItemId===e.throughEntryId),i=r>=0?e.items[r]:e.anchor,a=r>=0?r:0;if(i===void 0||r>=0&&r>=n)throw new InvalidThreadHistoryCursorError;let o,s=t.dt===!0?t.ds!==!1:void 0;if(t.dt===!0){if(r<0)throw new InvalidThreadHistoryCursorError;let t=e.items[r],i=planDeferredWorkGroups(e.items,{mode:`turn`,inlineLimit:0,subagentMode:s?`include`:`exclude`,turnFoldRunKeys:t.item.runId==null?/* @__PURE__ */ new Set:/* @__PURE__ */ new Set([`${t.sourceThreadId}:${t.item.runId}`])}).find(e=>e.anchor.sourceThreadId===t.sourceThreadId&&e.anchor.sourceItemId===t.sourceItemId);if(i===void 0)throw new InvalidThreadHistoryCursorError;let c=new Set(i.rows);o=e.items.slice(a,n).filter(e=>c.has(e))}else o=e.items.slice(a,n).filter(e=>e.sourceThreadId===i.sourceThreadId&&e.item.runId===i.item.runId&&e.item.attemptId===i.item.attemptId&&isDeferrableWorkItem(e.item));return selectOlderTimelinePage({items:o,exclusiveEndIndex:o.length,snapshotSequence:e.snapshotSequence,rowEncodedBytes:e.rowEncodedBytes,policy:Li,...t.dt===!0?{deferredTurn:!0,deferredSubagents:s}:{}})}function threadHistoryTurnStarts(e,t){let n=new Set(t);return e.map(e=>{if(e.type!==`user_message`&&e.type!==`notification`)return!1;let t=e.runId!=null&&!n.has(e.runId);return e.runId!=null&&n.add(e.runId),e.type===`notification`?t:isThreadHistoryTurnStart(e)})}function isThreadHistoryUserTurn(e){return isThreadHistoryTurnStart(e)&&e.type===`user_message`&&e.createdBy===`user`}function isThreadHistoryHumanUserMessage(e){return e.type===`user_message`&&e.createdBy===`user`}function selectOlderTimelinePage(e){let t=e.policy??Y,n=e.rowEncodedBytes??projectedRowEncodedBytes,r=Math.min(Math.max(e.exclusiveEndIndex,0),e.items.length);if(r<=0)return{items:[],nextCursor:null,hasMoreHistory:!1};let i=[],a=0,o=0,s=0,c=e.items.slice(0,r),l=threadHistoryTurnStarts(c.map(e=>e.item),e.prefix?.startedRuns),u=e.prefix?.hasUserTurn===!0||c.some(e=>isThreadHistoryUserTurn(e.item))?t.maxUserTurns:void 0,d=u===void 0?t.maxItems:t.maxTurnItems??t.maxItems;for(let c=r-1;c>=0;--c){let r=e.items[c];if(i.length>0&&(i.length>=d||u!==void 0&&(o>=u||s>=(t.maxRawTurns??150))))break;let f=n(r);if(i.length>0&&a+f>t.maxEncodedBytes)break;i.push(r),a+=f,isThreadHistoryUserTurn(r.item)&&(o+=1),l[c]&&(s+=1)}let f=i.at(-1);o===0&&t.trimUnmatchedTurn===!0&&i.splice(t.maxItems),i.reverse();let p=i[0],m=p?e.items.findIndex(e=>e.sourceThreadId===p.sourceThreadId&&e.sourceItemId===p.sourceItemId):-1,h=m>0,g=h&&o===0&&i.some(e=>isThreadHistoryHumanUserMessage(e.item)),_=h&&o===0&&(g?e.prefix?.hasUserTurn===!0||e.items.slice(0,m).some(e=>isThreadHistoryUserTurn(e.item)):e.prefix?.hasUserTurn===!0||e.prefix?.hasHumanUserMessage===!0||e.items.slice(0,m).some(e=>isThreadHistoryHumanUserMessage(e.item))),v=h&&p?encodeThreadHistoryCursor({snapshotSequence:e.snapshotSequence,sourceThreadId:p.sourceThreadId,sourceItemId:p.sourceItemId,position:p.position,ordinal:p.visibility===`local`?p.item.ordinal:void 0,...e.deferredTurn===!0?{deferredTurn:!0,deferredSubagents:e.deferredSubagents}:{}}):null;return{items:renumberPositions(i),nextCursor:v,hasMoreHistory:h,..._?{hasEarlierUserMessage:!0}:{},...e.prefix===void 0?{}:{oldestScanned:f}}}function selectRecentTimelineWindow(e){return selectOlderTimelinePage({items:e.items,exclusiveEndIndex:e.items.length,snapshotSequence:e.snapshotSequence,...e.policy===void 0?{}:{policy:e.policy},...e.rowEncodedBytes===void 0?{}:{rowEncodedBytes:e.rowEncodedBytes},...e.prefix===void 0?{}:{prefix:e.prefix},...e.deferredTurn===!0?{deferredTurn:!0,deferredSubagents:e.deferredSubagents}:{}})}function findCursorEndIndex(e,t){let n=e.findIndex(e=>String(e.sourceThreadId)===t.st&&String(e.sourceItemId)===t.si);if(n!==-1)return n+ +!!t.inclusive;let r=t.o;if(r!==void 0){let n=e.findIndex(e=>e.visibility===`local`&&String(e.sourceThreadId)===t.st&&e.item.ordinal!==void 0&&(e.item.ordinal>r||e.item.ordinal===r&&String(e.sourceItemId)>=t.si));return n===-1?e.length:n}let i=e.findIndex(e=>t.inclusive?String(e.sourceThreadId)===t.st&&(e.item.ordinal??e.position)>t.p:e.position>=t.p);return i===-1?e.length:i}function olderHistoryPagePolicy(e){let t=e.policy??Li;if(e.throughEntryId===void 0)return t;let n=findCursorEndIndex(e.items,decodeThreadHistoryCursor(e.cursor)),r=e.items.findIndex(t=>(t.item.messageId??t.item.id)===e.throughEntryId);if(r<0||r>=n)return t;let i=e.items.slice(r,n).filter(e=>isThreadHistoryUserTurn(e.item)).length;return{...Ri,maxUserTurns:i+ +!isThreadHistoryUserTurn(e.items[r].item)}}const Wi={...Y,maxUserTurns:20,maxItems:Y.maxTurnItems,trimUnmatchedTurn:!1};function selectHistoryPageFromCursor(e){let t=decodeThreadHistoryCursor(e.cursor);return selectOlderTimelinePage({items:e.items,exclusiveEndIndex:e.exclusiveEndIndex??findCursorEndIndex(e.items,t),snapshotSequence:e.snapshotSequence,...e.rowEncodedBytes===void 0?{}:{rowEncodedBytes:e.rowEncodedBytes},policy:olderHistoryPagePolicy(e),prefix:e.prefix})}function missingInterruptRequests(e,t){let n=/* @__PURE__ */ new Set;for(let e of t)e.item.type===`run_interrupt_result`&&e.item.runId!=null&&n.add(e.item.runId);for(let e of t)e.item.type===`run_interrupt_request`&&e.item.runId!=null&&n.delete(e.item.runId);return n.size===0?[]:e.filter(e=>e.item.type===`run_interrupt_request`&&e.item.runId!=null&&n.has(e.item.runId))}function isLocalProjectedRow(e,t){return t.visibility===`local`||String(t.sourceThreadId)===String(e.thread.id)}function pendingRequestIdsOf(e){return new Set(e.runtimeRequests.filter(e=>e.status===`pending`).map(e=>String(e.id)))}function isRetainedDependency(e,t){return e.type===`run_interrupt_request`||(e.type===`user_input_request`||e.type===`approval_request`)&&t.has(String(e.requestId))}function retainedInterruptRequestTurnItems(e,t){let n=/* @__PURE__ */ new Set;for(let r of t)isLocalProjectedRow(e,r)&&n.add(String(r.sourceItemId));let r=pendingRequestIdsOf(e),i=[];for(let t of e.turnItems)isRetainedDependency(t,r)&&(n.has(String(t.id))||i.push(t));return i}function localTurnItemsForVisibleWindow(e,t){return t.filter(t=>isLocalProjectedRow(e,t)).map(e=>e.item)}function compareMessageTimeAndId(e,t,n,r){let i=L(e)-L(n);return i===0?t<r?-1:+(t>r):i}function messagesForBoundedProjection(e,t,n){let r=/* @__PURE__ */ new Set,i=/* @__PURE__ */ new Set;for(let e of t)`messageId`in e&&r.add(String(e.messageId)),e.runId!==null&&i.add(String(e.runId));let a=e.runs.reduce((e,t)=>e===null||t.ordinal>e.ordinal?t:e,null),o=/* @__PURE__ */ new Set;for(let t of e.runs){let e=t.status===`preparing`||t.status===`starting`||t.status===`running`||t.status===`waiting`||t.status===`queued`;(t.id===a?.id||e)&&(o.add(String(t.id)),r.add(String(t.userMessageId)))}if(!n)return e.messages.filter(e=>r.has(String(e.id))||e.runId!==null&&o.has(String(e.runId))||e.delegatedCompletion!==void 0||e.workflowScript===!0);let s=new Set(o);for(let t of e.providerThreads)for(let e of t.pendingBackgroundTasks??[])e.runId!==void 0&&s.add(String(e.runId));for(let t of e.checkpoints)t.runId!==null&&s.add(String(t.runId));for(let t of e.contextHandoffs)t.summaryMessageId!==null&&r.add(String(t.summaryMessageId));for(let t of e.runs){t.delegatedCompletion?.delivery?.messageId!==void 0&&r.add(String(t.delegatedCompletion.delivery.messageId));let e=String(t.id);(s.has(e)||i.has(e))&&r.add(String(t.userMessageId))}let c=/* @__PURE__ */ new Map,l,u,d=$t(e.thread);for(let t of e.messages)if(t.role===`user`&&((l===void 0||compareMessageTimeAndId(t.updatedAt,String(t.id),l.updatedAt,String(l.id))>0)&&(l=t),d&&(u===void 0||compareMessageTimeAndId(t.createdAt,String(t.id),u.createdAt,String(u.id))<0)&&(u=t)),t.role===`assistant`&&!t.streaming&&t.runId!==null&&s.has(String(t.runId))){let e=String(t.runId),n=c.get(e);(n===void 0||compareMessageTimeAndId(t.createdAt,String(t.id),n.createdAt,String(n.id))>0)&&c.set(e,t)}l!==void 0&&r.add(String(l.id)),u!==void 0&&r.add(String(u.id));for(let e of c.values())r.add(String(e.id));return e.messages.filter(e=>r.has(String(e.id))||e.streaming||e.role===`user`&&e.runId!==null&&s.has(String(e.runId))||e.workflowScript===!0)}function computeLatestLocalTurnOrdinal(e){let t=null;for(let n of e)(t===null||n.ordinal>t)&&(t=n.ordinal);return t}function buildBoundedThreadProjection(e){let t=e.policy??Y,n=e.projection.thread.id,r=new Map(e.projection.runs.map(e=>[e.id,e.ordinal])),i,a=-1;for(let t of e.projection.plans){let e=t.runId===null?void 0:r.get(t.runId);t.kind===`todo_list`&&t.status!==`superseded`&&e!==void 0&&e>=a&&(i=t,a=e)}let o={...e.projection,plans:e.projection.plans.filter(e=>e.status===`active`||e.id===i?.id),contextHandoffs:e.projection.contextHandoffs.filter(e=>e.status===`pending`||e.status===`ready`)},s=computeLatestLocalTurnOrdinal(e.projection.turnItems),c=(()=>{let e=0,t=pendingRequestIdsOf(o);for(let n of o.turnItems)isRetainedDependency(n,t)&&(e+=bytesOfJson(n));return e})(),l=bytesOfJson({...o,messages:[],turnItems:[],visibleTurnItems:[]}),u=Math.max(Math.max(t.maxEncodedBytes/2-c,0),t.maxEncodedBytes-c-l-1024),d=e.detachedPrompt===void 0?void 0:detachedPromptRow(e.detachedPrompt,n),f=d===void 0?0:projectedRowBoundedSnapshotEncodedBytes(d,n),p={...t,maxEncodedBytes:Math.max(u-f,0)},rowEncodedBytes=e=>projectedRowBoundedSnapshotEncodedBytes(e,n),selectRecent=t=>selectRecentTimelineWindow({items:o.visibleTurnItems,snapshotSequence:e.snapshotSequence,policy:{...p,maxEncodedBytes:t},rowEncodedBytes}),m=selectRecent(p.maxEncodedBytes),h=d!==void 0&&m.items.reduce((e,t)=>e+rowEncodedBytes(t),0)+f<=u,g=withDetachedPrompt(h||d===void 0?m:selectRecent(u),h?e.detachedPrompt:void 0,d,n,e.snapshotSequence),_=renumberPositions(g.items),v=localTurnItemsForVisibleWindow(o,_),y=retainedInterruptRequestTurnItems(o,_),b=/* @__PURE__ */ new Map;for(let e of v)b.set(String(e.id),e);for(let e of y)b.set(String(e.id),e);let x=[...b.values()],S=new Set(x.flatMap(e=>e.type===`proposed_plan`||e.type===`todo_list`?[String(e.planId)]:[])),C=new Set(x.flatMap(e=>e.type===`handoff`?[String(e.contextHandoffId)]:[])),ee=e.projection.plans.filter(e=>e.status===`active`||e.id===i?.id||S.has(String(e.id))).map(e=>e.status===`active`||e.id===i?.id?e:e.kind===`proposed_plan`?{...e,markdown:``,detailInTurnItem:!0}:{...e,explanation:void 0,detailInTurnItem:!0}),te=e.projection.contextHandoffs.filter(e=>e.status===`pending`||e.status===`ready`||C.has(String(e.id))).map(e=>e.status===`pending`||e.status===`ready`?e:{...e,summaryText:``,detailInTurnItem:!0});return{projection:{...o,plans:ee,contextHandoffs:te,messages:messagesForBoundedProjection(o,x,e.pruneOffWindowMessages===!0),turnItems:x,visibleTurnItems:_},historyCursor:g.nextCursor,hasMoreHistory:g.hasMoreHistory,latestLocalTurnOrdinal:s,...g.gapCursor===void 0?{}:{historyGapCursor:g.gapCursor}}}function detachedPromptRow(e,t){return{position:0,visibility:`local`,sourceThreadId:t,sourceItemId:e.item.id,item:e.item}}function withDetachedPrompt(e,t,n,r,i){let a=e.items[0],o=e.items.find(e=>e.item.runId!==null)?.item.runId;if(t===void 0||n===void 0||a===void 0||a.visibility!==`local`||t.item.ordinal>=a.item.ordinal||o!==t.item.runId||e.items.some(e=>isThreadHistoryUserTurn(e.item)))return e;let cursorAt=(e,t)=>encodeThreadHistoryCursor({snapshotSequence:i,sourceThreadId:r,sourceItemId:e,position:0,ordinal:t});return{items:[n,...e.items],nextCursor:t.hasEarlier?cursorAt(t.item.id,t.item.ordinal):null,hasMoreHistory:t.hasEarlier,gapCursor:e.nextCursor??cursorAt(a.sourceItemId,a.item.ordinal)}}var ProjectionStoreApplyEventError=class extends e()(`ProjectionStoreApplyEventError`,{eventType:V,cause:h(Fe())}){get message(){return`Failed to apply orchestration projection event ${this.eventType}.`}},ProjectionStoreSetupError=class extends e()(`ProjectionStoreSetupError`,{cause:h(Fe())}){get message(){return`Failed to initialize orchestration projection store.`}},ProjectionStoreThreadNotFoundError=class extends e()(`ProjectionStoreThreadNotFoundError`,{threadId:G}){get message(){return`No orchestration projection exists for thread ${this.threadId}.`}},ProjectionStoreReadError=class extends e()(`ProjectionStoreReadError`,{threadId:G,cause:h(Fe())}){get message(){return`Failed to read orchestration projection for thread ${this.threadId}.`}};Ae([ProjectionStoreSetupError,ProjectionStoreApplyEventError,ProjectionStoreThreadNotFoundError,ProjectionStoreReadError]);const epochMillis=e=>e==null?null:L(e);function isSnoozed(e,t){let n=epochMillis(e.snoozedUntil);if(n===null||n<=t||(e.pendingGuestMessageCount??0)>0)return!1;let r=epochMillis(e.snoozedAt);if(e.pendingRuntimeRequest!==null&&(e.pendingRuntimeRequest.kind!==`user_input`||r===null||L(e.pendingRuntimeRequest.createdAt)>r))return!1;let i=epochMillis(e.latestRunCompletedAt);return!(e.status===`failed`&&(r===null||i!==null&&i>r))}const Gi=P({runs:z(kn.mapFields(({id:e,ordinal:t,status:n})=>({id:e,ordinal:t,status:n}))),checkpointScopes:z(dn.mapFields(({id:e,runId:t,kind:n,cwd:r})=>({id:e,runId:t,kind:n,cwd:r,label:fe(l(V)),repositoryPath:fe(l(V))}))),checkpoints:z(Pn.mapFields(({scopeId:e,runId:t,ordinalWithinScope:n,appRunOrdinal:r,status:i,ref:a})=>({scopeId:e,runId:t,ordinalWithinScope:n,appRunOrdinal:r,status:i,ref:a})))}),Ki=i(Gi),qi=P({id:vn,cwd:V,matched:l(g)}),Ji=i(z(qi)),Yi=xn.mapFields(({childThreadId:e,providerThreadId:t})=>({childThreadId:e,providerThreadId:t})),Xi=i(z(Yi)),Zi=`(${[`user_message`,`assistant_message`,`command_execution`,`error`,`run_interrupt_result`,`file_change`,`proposed_plan`].map(e=>`'${e}'`).join(`,`)})`,Qi=z(gn.mapFields(({id:e,providerTurnId:t})=>({id:e,providerTurnId:t}))),$i=i(Qi),ea=[`runIds`,`runForMessageId`,`scheduledRunMessageId`,`runStatuses`,`latestRunLimit`,`turnItemRunId`,`turnItemRunIds`,`turnItemNodeIds`,`turnItemRequestIds`,`turnItemStatuses`,`firstUserMessageItemForMessageId`],inheritsForkConversation=({thread:e,contextTransfers:t,contextHandoffs:n})=>{if(e.forkedFrom?.type!==`run`)return!1;let r=t.find(t=>t.type===`fork`&&t.targetThreadId===e.id)?.resolution;return r?.strategy!==`portable_context`||n.some(e=>e.id===r.contextHandoffId&&(e.history?.messages.length??0)>0)};var ProjectionStoreV2=class extends ve()(`t3/orchestration-v2/ProjectionStore/ProjectionStoreV2`){},ProviderBatchProjectionState=class extends _e(`t3/orchestration-v2/ProjectionStore/ProviderBatchProjectionState`,{defaultValue:()=>void 0}){};const threadTouch=(e,t,n)=>e`
  UPDATE orchestration_v2_projection_threads
  SET
    updated_at = ${n},
    payload_json = json_set(payload_json, '$.updatedAt', ${n})
  WHERE thread_id = ${t}
`,ta=H(function*(e,t){let n=M(yield*Ve);return e`
    INSERT INTO orchestration_v2_projection_metadata (
      projection_name,
      schema_version,
      last_sequence,
      updated_at
    )
    SELECT 'thread-projections', ${2},
      ${t??e`sequence`}, ${n}
    ${t===void 0?e`
      FROM orchestration_events
      WHERE sequence = (SELECT MAX(sequence) FROM orchestration_events) AND aggregate_kind = 'thread'
    `:e``}
    ON CONFLICT(projection_name)
    DO UPDATE SET
      schema_version = excluded.schema_version,
      last_sequence = excluded.last_sequence,
      updated_at = excluded.updated_at
    ${t===void 0?e`WHERE excluded.last_sequence > last_sequence`:e``}
  `}),finishProgress=e=>ta(e),na=H(function*(e,t){let n=Array.from(t.threadTouches,([t,n])=>threadTouch(e,t,n));t.projectedSequence!==void 0&&n.push(yield*ta(e,t.projectedSequence)),yield*e.batch(n)});function upsertById(e,t){let n=e.findIndex(e=>e.id===t.id);if(n===-1)return[...e,t];let r=[...e];return r[n]=t,r}const pendingBackgroundTasksNeedStamps=e=>e.some(e=>e.runId===void 0||e.needsUserAction===!0&&e.needsUserActionAt===void 0);function attributePendingBackgroundTasks(e,t,n){let r=e.pendingBackgroundTasks??[];if(!pendingBackgroundTasksNeedStamps(r))return e;let i=new Map((t?.pendingBackgroundTasks??[]).map(e=>[e.taskId,e]));return{...e,pendingBackgroundTasks:r.map(e=>{let t=i.get(e.taskId),r=e.runId??(t===void 0?n.runId:t.runId),a=e.needsUserAction===!0?e.needsUserActionAt??(t?.needsUserAction===!0?t.needsUserActionAt:void 0)??M(n.occurredAt):void 0;return{...e,...r===void 0?{}:{runId:r},...a===void 0?{}:{needsUserActionAt:a}}})}}function preserveRunRecordedFields(e,t){return e===void 0?t:{...t,...t.delegatedCompletion===void 0&&e.delegatedCompletion!==void 0?{delegatedCompletion:e.delegatedCompletion}:{},...t.restartCancelledBackgroundWork===void 0&&e.restartCancelledBackgroundWork!==void 0?{restartCancelledBackgroundWork:e.restartCancelledBackgroundWork}:{},...t.explicitQueue===void 0&&e.explicitQueue!==void 0?{explicitQueue:e.explicitQueue}:{},...e.output===void 0?{}:{output:e.output}}}function preserveCompletionDelivery(e,t){return t.completionDelivery!==void 0||e?.completionDelivery===void 0?t:{...t,completionDelivery:e.completionDelivery}}function emptyProjection(e){return{thread:e.payload,runs:[],attempts:[],nodes:[],subagents:[],providerSessions:[],providerThreads:[],providerTurns:[],runtimeRequests:[],messages:[],plans:[],turnItems:[],checkpointScopes:[],checkpoints:[],contextHandoffs:[],contextTransfers:[],visibleTurnItems:[],updatedAt:e.occurredAt}}function applyToProjection(e,t){let n=t.cleanup===!0?e:{...e,thread:{...e.thread,updatedAt:t.occurredAt},updatedAt:t.occurredAt};switch(t.type){case`thread.pull-request-link-updated`:return{...e,thread:gi(e.thread,t.payload)};case`thread.created`:case`thread.archived`:case`thread.unarchived`:case`thread.deleted`:case`thread.settled`:case`thread.unsettled`:case`thread.snoozed`:case`thread.unsnoozed`:case`thread.auto-settle-set`:case`thread.pinned`:case`thread.unpinned`:case`thread.pin-reordered`:case`thread.metadata-updated`:case`thread.runtime-mode-updated`:case`thread.interaction-mode-updated`:case`thread.model-selection-updated`:case`thread.provider-switched`:case`thread.guest-share-updated`:return{...n,thread:t.payload};case`thread.active-reordered`:case`thread.tags-updated`:case`thread.tool-overrides-updated`:case`thread.pull-request-synced`:case`thread.issue-synced`:return{...n,thread:t.payload,updatedAt:t.payload.updatedAt};case`thread.visited`:case`thread.marked-unread`:return{...e,thread:t.payload};case`thread.visit-recorded`:return{...e,thread:nn(e.thread,t.payload)};case`run.created`:case`run.updated`:return withLocalVisibleTurnItems({...n,runs:upsertById(n.runs,preserveRunRecordedFields(n.runs.find(e=>e.id===t.payload.id),t.payload))});case`run.background-work-cancelled`:return{...n,runs:n.runs.map(e=>e.id===t.payload.runId?{...e,restartCancelledBackgroundWork:t.payload.restartCancelledBackgroundWork}:e)};case`run.output-submitted`:return{...n,runs:n.runs.map(e=>e.id===t.payload.runId?{...e,output:t.payload.output}:e)};case`run-attempt.created`:case`run-attempt.updated`:return withLocalVisibleTurnItems({...n,attempts:upsertById(n.attempts,t.payload)});case`node.updated`:return{...n,nodes:upsertById(n.nodes,t.payload)};case`subagent.updated`:return{...n,subagents:upsertById(n.subagents,preserveCompletionDelivery(n.subagents.find(e=>e.id===t.payload.id),t.payload))};case`provider-session.attached`:case`provider-session.updated`:return{...e,providerSessions:upsertById(e.providerSessions,t.payload)};case`provider-session.detached`:return{...e,providerSessions:e.providerSessions.filter(e=>e.id!==t.payload.providerSessionId)};case`provider-thread.updated`:return{...n,thread:t.payload.appThreadId===n.thread.id&&!An(t.payload)?{...n.thread,activeProviderThreadId:t.payload.id}:n.thread,providerThreads:upsertById(n.providerThreads,attributePendingBackgroundTasks(t.payload,n.providerThreads.find(e=>e.id===t.payload.id),t))};case`provider-turn.updated`:return{...n,providerTurns:upsertById(n.providerTurns,Er(n.providerTurns,t.payload))};case`runtime-request.updated`:return{...n,runtimeRequests:upsertById(n.runtimeRequests,t.payload)};case`message.updated`:return{...n,messages:upsertById(n.messages,t.payload)};case`turn-item.updated`:return withLocalVisibleTurnItems({...n,turnItems:upsertById(n.turnItems,t.payload)});case`plan.updated`:return{...n,plans:upsertById(n.plans,t.payload)};case`checkpoint-scope.created`:return{...n,checkpointScopes:upsertById(n.checkpointScopes,t.payload)};case`checkpoint.captured`:return{...n,checkpoints:upsertById(n.checkpoints,t.payload)};case`checkpoint.rollback-requested`:return n;case`context-handoff.updated`:return{...n,contextHandoffs:upsertById(n.contextHandoffs,t.payload)};case`context-transfer.created`:case`context-transfer.updated`:return{...n,contextTransfers:upsertById(n.contextTransfers,t.payload)}}}const ra=x(j(z(P({threadId:V,id:l(V)})))),ia=P({ordinal:g,turn_item_id:V}),aa=x(j(z(P({from:h(ia),to:ia})))),shellIndexLineage=e=>({parentThreadId:e.parent_thread_id===null?null:G.make(e.parent_thread_id),relationshipToParent:e.relationship_to_parent===`fork`||e.relationship_to_parent===`subagent`?e.relationship_to_parent:null,rootThreadId:G.make(e.root_thread_id),...e.side_chat===null?{}:{sideChat:e.side_chat===1}}),X=E(j(z(V))),matchesNothing=(...e)=>e.some(e=>e?.length===0),oa=x(j(ln)),sa=x(ln.fields.updatedAt),ca=x(j(kn)),la=x(j(kn.fields.restartCancelledBackgroundWork)),ua=x(j(kn.fields.output)),da=x(j(gn)),fa=x(j(Rn)),pa=x(j(xn)),ma=x(j(bn)),ha=x(j(On)),ga=x(j(Sn)),_a=x(j(Tn)),va=x(j(tn)),ya=x(j(Qt)),ba=x(j(Gt)),xa=x(Re),Sa=x(j(dn)),Ca=x(j(Pn)),wa=x(j(rn)),Ta=x(j(Bt)),Ea=ln.mapFields(({id:e,projectId:t,lineage:n,createdAt:r,updatedAt:i,branch:a,worktreePath:o,archivedAt:s,settledOverride:c,settledAt:l,linkedPullRequest:u,branchPullRequest:d,pullRequests:f})=>({id:e,projectId:t,lineage:n,createdAt:r,updatedAt:i,branch:a,worktreePath:o,archivedAt:s,settledOverride:c,settledAt:l,linkedPullRequest:u,branchPullRequest:d,pullRequests:f})),Da=i(j(Ea)),Oa=j(z(K)),ka=i(Oa),Aa=x(Oa),ja=i(j(ln)),Z=i(j(kn)),Ma=i(j(gn)),Na=i(j(Rn)),Pa=i(j(xn)),Fa=i(j(bn)),Ia=i(j(On)),La=i(j(Sn)),Ra=i(j(Tn)),za=i(j(tn)),Ba=i(j(Qt)),Q=i(j(Gt)),Va=se(j(Gt)),Ha=i(j(dn)),Ua=i(j(Pn)),Wa=i(j(rn)),Ga=i(j(Bt)),$=p(ProjectionStoreThreadNotFoundError),Ka=p(ProjectionStoreReadError);function parseEncodedPayload(e){return JSON.parse(e)}function stringField(e,t){let n=e[t];return typeof n==`string`?n:String(n)}function nullableStringField(e,t){let n=e[t];return n==null?null:typeof n==`string`?n:String(n)}function booleanInt(e){return+!!e}const decodeRows=(e,t)=>n=>xe(n,t=>e(t.payload_json)).pipe(C(e=>new ProjectionStoreReadError({threadId:t,cause:e})));function messageIdForTurnItem(e){switch(e.type){case`user_message`:case`assistant_message`:return e.messageId;default:return null}}function sortMessagesByTurnItemOrder(e,t,n=/* @__PURE__ */ new Map){for(let e of t){let t=messageIdForTurnItem(e);if(t===null)continue;let r=n.get(t);(r===void 0||e.ordinal<r)&&n.set(t,e.ordinal)}return e.toSorted((e,t)=>{let r=n.get(e.id)??2**53-1,i=n.get(t.id)??2**53-1;if(r!==i)return r-i;let a=L(e.createdAt),o=L(t.createdAt);return a===o?e.id.localeCompare(t.id):a-o})}function activeLocalTurnItems(e){let t=Dr({runs:e.runs,attempts:e.attempts,items:e.turnItems});return e.turnItems.filter(t).map((e,t)=>({position:t,visibility:`local`,sourceThreadId:e.threadId,sourceItemId:e.id,item:e}))}function localVisibleTurnItems(e){return activeLocalTurnItems(e)}function inheritedVisibleTurnItemsFromLocalItems(e){return e.map(e=>({visibility:`inherited`,sourceThreadId:e.threadId,sourceItemId:e.id,item:e}))}function withLocalVisibleTurnItems(e){return{...e,visibleTurnItems:localVisibleTurnItems(e)}}function renumberVisibleTurnItems(e,t=0){return e.map((e,n)=>({...e,position:n+t}))}function makeForkMarkerTurnItem(e){let t=e.targetProjection.thread.createdAt;return{id:W.make(`turn-item:fork:${e.targetProjection.thread.id}`),threadId:e.targetProjection.thread.id,runId:null,nodeId:null,providerTurnId:null,nativeItemRef:null,parentItemId:null,ordinal:0,status:`completed`,title:`Forked from conversation`,startedAt:null,completedAt:t,updatedAt:t,type:`fork`,source:{type:`run`,threadId:e.sourceThreadId,runId:e.sourceRunId},targetThreadId:e.targetProjection.thread.id}}function isTurnItemAtOrBeforeRun(e){if(e.itemRunId===null)return e.historyOrigin===`v1_import`;let t=e.runOrdinalById.get(e.itemRunId);return t!==void 0&&t<=e.sourceRunOrdinal}function createInheritedTurnItemVisibility(e){let t=new Set(e.attempts.filter(e=>e.status===`cancelled`).map(e=>e.runId));return Dr({...e,runs:e.runs.flatMap(e=>e.status===`rolled_back`?t.has(e.id)?[{...e,status:`cancelled`}]:[]:[e])})}function runRolledBackAt(e){return e.status===`rolled_back`?e.completedAt:null}function isRolledBackBeforeFork(e,t){return e!==null&&S(e,t)}function forkInheritedRunOrdinals(e,t){return new Map(e.filter(e=>!isRolledBackBeforeFork(runRolledBackAt(e),t)).map(e=>[e.id,e.ordinal]))}function forkMemberRunOrdinals(e,t){let n=new Set(t);return new Map(e.filter(e=>n.has(e.id)).map(e=>[e.id,e.ordinal]))}function visibleTurnItemsThroughRun(e){let t=e.sourceProjection.runs.find(t=>t.id===e.sourceRunId);if(t===void 0)return[];let n=forkMemberRunOrdinals(e.sourceProjection.runs,e.inheritedRunIds),r=createInheritedTurnItemVisibility({runs:e.sourceProjection.runs,attempts:e.sourceProjection.attempts,items:e.sourceProjection.turnItems}),i=e.sourceProjection.visibleTurnItems.filter(t=>t.item.threadId!==e.sourceProjection.thread.id||t.item.type===`fork`).map(e=>({visibility:`inherited`,sourceThreadId:e.sourceThreadId,sourceItemId:e.sourceItemId,item:e.item})),a=inheritedVisibleTurnItemsFromLocalItems(e.sourceProjection.turnItems.filter(i=>r(i)&&isTurnItemAtOrBeforeRun({historyOrigin:e.sourceProjection.thread.historyOrigin,itemRunId:i.runId,runOrdinalById:n,sourceRunOrdinal:t.ordinal})));return[...i,...a]}function inheritedRunFork(e){return e.forkedFrom?.type===`run`&&e.lineage.sideChat!==!0?e.forkedFrom:null}function buildVisibleTurnItems(e){let t=inheritedRunFork(e.projection.thread);if(t===null||e.sourceProjection===null&&e.inheritedRowCount===void 0)return localVisibleTurnItems(e.projection);let n=e.sourceProjection===null?[]:visibleTurnItemsThroughRun({sourceProjection:e.sourceProjection,sourceRunId:t.runId,inheritedRunIds:e.inheritedRunIds??[]}),r=makeForkMarkerTurnItem({targetProjection:e.projection,sourceThreadId:t.threadId,sourceRunId:t.runId}),i=activeLocalTurnItems(e.projection).map(e=>({visibility:`local`,sourceThreadId:e.sourceThreadId,sourceItemId:e.sourceItemId,item:e.item}));return renumberVisibleTurnItems([...n,{visibility:`synthetic`,sourceThreadId:t.threadId,sourceItemId:r.id,item:r},...i],e.inheritedRowCount??0)}function pendingRuntimeRequestSummary(e){return e===null?null:{id:e.id,kind:e.kind,createdAt:e.createdAt,blocking:e.responseCapability.type!==`message`}}function secretRequestAsPendingInput(e){return e?.type!==`secret_request`&&e?.type!==`link_request`||e.nodeId===null?null:{id:Ln.make(e.id),kind:`user_input`,createdAt:e.startedAt??e.updatedAt,blocking:!0,userOnly:!0}}const waitsOnUser=(e,t,n,r)=>e.type===`link_request`&&linkCardStillAsks(e,n)&&linkCardStillAsks(e,r)||e.type===`secret_request`&&e.runId!==null&&t.has(e.runId),linkCardStillAsks=(e,t)=>t===null||!te(t,e.startedAt??e.updatedAt),runlessWorkActivityStatus=e=>e===`pending`?`starting`:e===`running`||e===`waiting`?e:null;function threadShellFromProjection(e){let t=e.providerSessions.filter(t=>t.providerInstanceId===e.thread.providerInstanceId).toSorted((e,t)=>L(t.updatedAt)-L(e.updatedAt))[0]??null,n=e.runs.filter(t=>!isSilentRunForShell(t,e)),r=fr(n,e.turnItems,t?.lastError??null)??hr(n),i=n.filter(isInterruptibleRunForShell).toSorted((e,t)=>t.ordinal-e.ordinal)[0]??null,a=n.filter(isActivityRunForShell).toSorted((e,t)=>t.ordinal-e.ordinal)[0]??null,o=new Set(n.filter(isActivityRunForShell).map(e=>e.id)),s=a===null&&$t(e.thread)?e.nodes.findLast(e=>e.kind===`root_turn`&&e.runId===null)??null:null,c=runlessWorkActivityStatus(s?.status??null),l=pendingRuntimeRequestSummary(e.runtimeRequests.filter(e=>e.status===`pending`).toSorted((e,t)=>Number(e.kind===`user_input`)-Number(t.kind===`user_input`)||L(t.createdAt)-L(e.createdAt))[0]??null),u=e.messages.filter(e=>e.role===`user`&&qt(e)===void 0).toSorted((e,t)=>L(t.updatedAt)-L(e.updatedAt)),d=u.find(e=>e.createdBy===`user`&&e.scheduledTaskId===void 0)?.updatedAt??null,f=n.filter(e=>e.status===`completed`).toSorted((e,t)=>L(t.requestedAt)-L(e.requestedAt))[0]?.requestedAt??null;if(l===null||l.kind===`user_input`){let t=secretRequestAsPendingInput(e.turnItems.filter(e=>e.status===`waiting`&&waitsOnUser(e,o,d,f)).toSorted((e,t)=>L(t.updatedAt)-L(e.updatedAt))[0]??null);t!==null&&(l===null||L(t.createdAt)>=L(l.createdAt))&&(l=t)}let p=u[0]??null,m=vr({latestRun:r,providerThreads:e.providerThreads,turnItems:e.turnItems,activeProviderThreadId:e.thread.activeProviderThreadId,runs:n,pullRequests:e.thread.pullRequests}),h=gr({latestRun:r,providerThreads:e.providerThreads,turnItems:e.turnItems,activeProviderThreadId:e.thread.activeProviderThreadId,runs:n});return{createdBy:e.thread.createdBy,creationSource:e.thread.creationSource,id:e.thread.id,projectId:e.thread.projectId,title:e.thread.title,providerInstanceId:e.thread.providerInstanceId,modelSelection:e.thread.modelSelection,runtimeMode:e.thread.runtimeMode,interactionMode:e.thread.interactionMode,branch:e.thread.branch,worktreePath:e.thread.worktreePath,pullRequests:hi(e.thread),...e.thread.linkedPullRequest===void 0?{}:{linkedPullRequest:e.thread.linkedPullRequest},...e.thread.branchPullRequest===void 0?{}:{branchPullRequest:e.thread.branchPullRequest},...e.thread.issues===void 0?{}:{issues:e.thread.issues},...e.thread.activeOrderKey===void 0?{}:{activeOrderKey:e.thread.activeOrderKey},...e.thread.activeOrderKey==null?{}:{activeOrderAt:e.thread.activeOrderAt??null},lineage:e.thread.lineage,forkedFrom:e.thread.forkedFrom,activeProviderThreadId:e.thread.activeProviderThreadId,...e.thread.historyOrigin===void 0?{}:{historyOrigin:e.thread.historyOrigin},...e.thread.linkOrigin===void 0?{}:{linkOrigin:e.thread.linkOrigin},...e.thread.delegatedFrom===void 0?{}:{delegatedFrom:e.thread.delegatedFrom},...e.thread.workflowRun===void 0?{}:{workflowRun:e.thread.workflowRun},...e.thread.handoff===void 0?{}:{handoff:e.thread.handoff},latestRunId:r?.id??null,latestRunRequestedAt:r?.requestedAt??null,latestRunStartedAt:r?.startedAt??null,latestRunCompletedAt:r?.completedAt??null,latestRunStopRequested:r!=null&&e.turnItems.some(e=>e.runId===r.id&&e.type===`run_interrupt_request`&&e.status!==`cancelled`),latestRunBackgroundWake:r!=null&&isBackgroundWakeRunForShell(r,e),latestRunQuiet:r!=null&&isQuietRunForShell(r,e),activeRunId:i?.id??null,blockedOnThreadWait:br({activeRun:i,turnItems:e.turnItems}),activityRunStatus:a?.status??c,activityRunStartedAt:a===null?c===null?null:s?.startedAt??null:on(a),status:r?.status??`idle`,...mr(pr(r,e.turnItems),t?.lastError??null),pendingRuntimeRequest:l,pendingGuestMessageCount:Xt(e.thread.guestShare),latestVisibleMessage:null,latestUserMessageAt:p?.updatedAt??null,latestUserAuthoredMessageAt:d,hasActionableProposedPlan:e.plans.some(e=>e.kind===`proposed_plan`&&e.status===`active`),pendingBackgroundTasks:[...m],...h>0||m.some(e=>e.kind===`subagent`)?{runningSubagentCount:h}:{},providerInstanceHistory:providerInstanceHistoryForShell({threadId:e.thread.id,providerThreads:e.providerThreads}),goal:activeProviderGoalForShell(e.providerThreads,e.thread.activeProviderThreadId),itemCount:activeLocalTurnItems(e).length,visibleItemCount:e.visibleTurnItems.length,createdAt:e.thread.createdAt,updatedAt:e.thread.updatedAt,archivedAt:e.thread.archivedAt,settledOverride:e.thread.settledOverride,settledAt:e.thread.settledAt,unsettledAt:e.thread.unsettledAt??null,snoozedUntil:e.thread.snoozedUntil??null,snoozedAt:e.thread.snoozedAt??null,pinnedAt:e.thread.pinnedAt??null,autoSettleDisabledAt:e.thread.autoSettleDisabledAt??null,pinOrderKey:e.thread.pinOrderKey??null,...e.thread.group?{group:e.thread.group}:{},...e.thread.tags?.length?{tags:e.thread.tags}:{},...e.thread.toolOverrides===void 0?{}:{toolOverrides:e.thread.toolOverrides},lastVisitedAt:e.thread.lastVisitedAt,opens:e.thread.opens??null,titleRegeneration:e.thread.titleRegeneration??null,lastTitleRegeneration:e.thread.lastTitleRegeneration??null,limitRecovery:e.thread.limitRecovery??null,deletedAt:e.thread.deletedAt}}function providerInstanceHistoryForShell(e){let t=[];for(let n of e.providerThreads.filter(t=>t.appThreadId===e.threadId&&t.ownerNodeId===null).toSorted((e,t)=>L(e.createdAt)-L(t.createdAt)||e.id.localeCompare(t.id)))t.includes(n.providerInstanceId)||t.push(n.providerInstanceId);return t}function activeProviderGoalForShell(e,t){return e.find(e=>e.id===t)?.goal??null}function isSilentRunForShell(e,t){return e.status!==`failed`&&t.messages.some(t=>t.id===e.userMessageId&&qt(t)!==void 0)&&!t.turnItems.some(t=>t.runId===e.id&&t.type===`compaction`&&t.status===`failed`)}const qa=/* @__PURE__ */ new Set([`background_task`,`command`,`monitor`]);function isBackgroundWakeRunForShell(e,t){let n=t.messages.find(t=>t.id===e.userMessageId);return n?.delegatedCompletion===void 0&&n?.notification?.outcome===`updated`&&qa.has(n.notification.source.kind)&&!t.messages.some(t=>t.runId===e.id&&t.createdBy===`user`)}function isQuietRunForShell(e,t){return e.status===`completed`&&e.output===void 0&&t.messages.some(t=>t.id===e.userMessageId&&t.scheduledTaskId!==void 0)&&!t.messages.some(t=>t.runId===e.id&&t.id!==e.userMessageId&&(t.text.trim()!==``||t.attachments.length>0))&&!t.turnItems.some(t=>t.runId===e.id&&t.type===`dynamic_tool`&&t.status===`completed`&&isToolReply(t))}function isToolReply(e){return er(e)!==void 0||Yn(e)!==void 0}const Ja=de(j(z(P({toolName:l(V),output:Be})))),quietRunFromToolsJson=e=>e===null?U(!1):e===`[]`?U(!0):Ja(e).pipe(N(e=>!e.some(isToolReply)),we(()=>!1));function isInterruptibleRunForShell(e){return e.status===`preparing`||e.status===`starting`||e.status===`running`}function isActivityRunForShell(e){return isInterruptibleRunForShell(e)||e.status===`waiting`}function shellStatusFromStoredRunStatus(e){switch(e){case null:return`idle`;case`preparing`:case`queued`:case`starting`:case`running`:case`waiting`:case`completed`:case`interrupted`:case`failed`:case`cancelled`:case`rolled_back`:return e;default:return`failed`}}function shellFromState(e){return{createdBy:e.state.thread.createdBy,creationSource:e.state.thread.creationSource,id:e.state.thread.id,projectId:e.state.thread.projectId,title:e.state.thread.title,providerInstanceId:e.state.thread.providerInstanceId,modelSelection:e.state.thread.modelSelection,runtimeMode:e.state.thread.runtimeMode,interactionMode:e.state.thread.interactionMode,branch:e.state.thread.branch,worktreePath:e.state.thread.worktreePath,pullRequests:hi(e.state.thread),...e.state.thread.linkedPullRequest===void 0?{}:{linkedPullRequest:e.state.thread.linkedPullRequest},...e.state.thread.branchPullRequest===void 0?{}:{branchPullRequest:e.state.thread.branchPullRequest},...e.state.thread.issues===void 0?{}:{issues:e.state.thread.issues},...e.state.thread.activeOrderKey===void 0?{}:{activeOrderKey:e.state.thread.activeOrderKey},...e.state.thread.activeOrderKey==null?{}:{activeOrderAt:e.state.thread.activeOrderAt??null},lineage:e.state.thread.lineage,forkedFrom:e.state.thread.forkedFrom,activeProviderThreadId:e.state.thread.activeProviderThreadId,...e.state.thread.historyOrigin===void 0?{}:{historyOrigin:e.state.thread.historyOrigin},...e.state.thread.linkOrigin===void 0?{}:{linkOrigin:e.state.thread.linkOrigin},...e.state.thread.delegatedFrom===void 0?{}:{delegatedFrom:e.state.thread.delegatedFrom},...e.state.thread.workflowRun===void 0?{}:{workflowRun:e.state.thread.workflowRun},...e.state.thread.handoff===void 0?{}:{handoff:e.state.thread.handoff},latestRunId:e.state.latestRunId,latestRunRequestedAt:e.state.latestRunRequestedAt,latestRunStartedAt:e.state.latestRunStartedAt,latestRunCompletedAt:e.state.latestRunCompletedAt,latestRunStopRequested:e.state.latestRunStopRequested,latestRunBackgroundWake:e.state.latestRunBackgroundWake,latestRunQuiet:e.state.latestRunQuiet,activeRunId:e.state.activeRunId,blockedOnThreadWait:e.state.blockedOnThreadWait,activityRunStatus:e.state.activityRunStatus,activityRunStartedAt:e.state.activityRunStartedAt,status:e.state.latestRunStatus,lastError:e.state.lastError,lastErrorClass:e.state.lastErrorClass,lastErrorCode:e.state.lastErrorCode,usageLimitResetAt:e.state.usageLimitResetAt,pendingRuntimeRequest:e.state.pendingRuntimeRequest,pendingGuestMessageCount:Xt(e.state.thread.guestShare),latestVisibleMessage:null,latestUserMessageAt:e.state.latestUserMessageAt,latestUserAuthoredMessageAt:e.state.latestUserAuthoredMessageAt,hasActionableProposedPlan:e.state.hasActionableProposedPlan,pendingBackgroundTasks:e.state.pendingBackgroundTasks,...e.state.runningSubagentCount>0||(e.state.pendingBackgroundTasks?.some(e=>e.kind===`subagent`)??!1)?{runningSubagentCount:e.state.runningSubagentCount}:{},providerInstanceHistory:e.state.providerInstanceHistory,goal:e.state.goal,itemCount:e.state.itemCount,visibleItemCount:e.visibleItemCount,createdAt:e.state.thread.createdAt,updatedAt:e.state.updatedAt,archivedAt:e.state.thread.archivedAt,settledOverride:e.state.thread.settledOverride,settledAt:e.state.thread.settledAt,unsettledAt:e.state.thread.unsettledAt??null,snoozedUntil:e.state.thread.snoozedUntil??null,snoozedAt:e.state.thread.snoozedAt??null,pinnedAt:e.state.thread.pinnedAt??null,autoSettleDisabledAt:e.state.thread.autoSettleDisabledAt??null,pinOrderKey:e.state.thread.pinOrderKey??null,...e.state.thread.group?{group:e.state.thread.group}:{},...e.state.thread.tags?.length?{tags:e.state.thread.tags}:{},...e.state.thread.toolOverrides===void 0?{}:{toolOverrides:e.state.thread.toolOverrides},lastVisitedAt:e.state.thread.lastVisitedAt,opens:e.state.thread.opens??null,titleRegeneration:e.state.thread.titleRegeneration??null,lastTitleRegeneration:e.state.thread.lastTitleRegeneration??null,limitRecovery:e.state.thread.limitRecovery??null,deletedAt:e.state.thread.deletedAt}}const Ya=RegExp(`htmlRender|${Jn}|"viewedImagePath"|sentMessage`,`i`),Xa=/"toolName":"/i,Za=/(?:delegate.task|send.to.user|t3.widget.set)"/is,isInlineWorkOutput=e=>{if(Ya.test(e))return!0;let t=Xa.exec(e);return t!==null&&Za.test(e.slice(t.index+t[0].length))},Qa=v(ProjectionStoreV2,R(function*(){let e=yield*Hn,t=yield*he,n=e.literal(`(${Ui.map(e=>`'${e}'`).join(`, `)})`),r=e.literal(`INDEXED BY orchestration_v2_projection_nodes_live_idx`),settledSubagent=t=>e`(
      ${t}.status IN ('completed', 'failed', 'cancelled', 'interrupted')
      AND COALESCE(${t}.completion_delivery_state, '') IN ('acknowledged', 'delivered', 'disposed')
      AND NOT EXISTS (
        SELECT 1 FROM orchestration_v2_projection_runs AS run
          INDEXED BY orchestration_v2_projection_runs_run_status_idx
        WHERE run.run_id = ${t}.run_id
          AND run.status IN ('preparing', 'queued', 'starting', 'running', 'waiting')
      )
    )`,unsettledSubagentRowids=t=>e`
      SELECT candidate.rowid
      FROM orchestration_v2_projection_subagents AS candidate
        INDEXED BY orchestration_v2_projection_subagents_settled_idx
      WHERE candidate.thread_id = ${t}
        AND NOT ${settledSubagent(e`candidate`)}
    `,todoListOfSettledRun=t=>e`(
      ${t}.kind = 'todo_list' AND ${t}.run_id IS NOT NULL AND NOT EXISTS (
        SELECT 1 FROM orchestration_v2_projection_runs AS todo_run
          INDEXED BY orchestration_v2_projection_runs_run_status_idx
        WHERE todo_run.run_id = ${t}.run_id
          AND todo_run.status IN ('queued','preparing','starting','running','waiting')
      ))`,i=e`CASE WHEN json_valid(payload_json)
      THEN json_array_length(payload_json, '$.pendingBackgroundTasks') > 0
      ELSE 0 END`,nodesOwningProviderThreads=t=>e`
      SELECT owner.node_id
      FROM orchestration_v2_projection_provider_threads AS owned
        INDEXED BY orchestration_v2_projection_provider_threads_owner_idx
      CROSS JOIN orchestration_v2_projection_nodes AS owner
        ON owner.node_id = owned.owner_node_id
      WHERE owned.owner_node_id IS NOT NULL AND owner.thread_id = ${t}
    `,keepRecordedRunField=(t,n)=>e`
      CASE
        WHEN json_type(excluded.payload_json, ${n}) IS NULL
          AND json_type(orchestration_v2_projection_runs.payload_json, ${n}) IS NOT NULL
        THEN json_set(
          ${t},
          ${n},
          orchestration_v2_projection_runs.payload_json -> ${n}
        )
        ELSE ${t}
      END
    `,keepRecordedRunOutput=t=>e`
      CASE
        WHEN json_type(orchestration_v2_projection_runs.payload_json, '$.output') IS NOT NULL
        THEN json_set(
          ${t},
          '$.output',
          json_extract(orchestration_v2_projection_runs.payload_json, '$.output')
        )
        ELSE ${t}
      END
    `,assistantHasAttachmentsSql=t=>e`
      CASE WHEN ${t}.type = 'assistant_message' AND (
        (json_type(${t}.payload_json, '$.attachments') = 'array'
          AND json_array_length(${t}.payload_json, '$.attachments') > 0)
        OR EXISTS (
          SELECT 1 FROM orchestration_v2_projection_messages AS msg
          WHERE msg.message_id = json_extract(${t}.payload_json, '$.messageId')
            AND msg.thread_id = ${t}.thread_id
            AND json_type(msg.payload_json, '$.attachments') = 'array'
            AND json_array_length(msg.payload_json, '$.attachments') > 0
        )
      ) THEN 1 ELSE 0 END
    `,isWorkflowSubagentSql=t=>e`
      CASE WHEN ${t}.type = 'subagent' AND EXISTS (
        SELECT 1 FROM orchestration_v2_projection_subagents AS sub
        WHERE sub.subagent_id = json_extract(${t}.payload_json, '$.subagentId')
          AND sub.thread_id = ${t}.thread_id
          AND json_extract(sub.payload_json, '$.workflow') IS NOT NULL
      ) THEN 1 ELSE 0 END
    `,readLatestStartedRunId=t=>e`
        SELECT run_id FROM orchestration_v2_projection_runs
        WHERE thread_id = ${t}
          AND status <> 'rolled_back'
          AND json_extract(payload_json, '$.startedAt') IS NOT NULL
        ORDER BY ordinal DESC LIMIT 1
      `.pipe(N(e=>e[0]?.run_id??null)),a=`x`.repeat(400),boundAssistantFoldTextSql=t=>e`
      CASE
        WHEN ${t} IS NULL THEN NULL
        WHEN ${t} = '' THEN ''
        WHEN length(${t}) <= ${400} THEN ${t}
        WHEN trim(${t}, ${Sr}) = '' THEN ' '
        WHEN length(trim(${t}, ${Sr})) <= ${400}
          THEN trim(${t}, ${Sr})
        ELSE ${a}
      END
    `,assistantPhase=e=>e===`commentary`||e===`partial_answer`||e===`final_answer`?e:void 0,o=/* @__PURE__ */ new Map,s=H(function*(t,n){if(t.length===0)return yield*n;let r=yield*e.batch([...t.splice(0),n]);return r[r.length-1]}),c=e`(SELECT payload_json FROM orchestration_events WHERE sequence = last_insert_rowid())`,canRepeatPayload=e=>typeof e!=`string`||e.length<=32768,l=H(function*(t,n,r,i){let a=n??[];for(let[e,n]of o)n.index.threadIds.includes(t.threadId)&&o.delete(e);let u=yield*ProviderBatchProjectionState,d=t.type.startsWith(`thread.`)?t.threadId:t.type===`provider-thread.updated`?t.payload.appThreadId:null,f=d===null?void 0:u?.threadTouches.get(d);switch(u!==void 0&&d!==null&&f!==void 0&&(u.threadTouches.delete(d),a.push(threadTouch(e,d,f))),t.type){case`thread.pull-request-link-updated`:{a.length>0&&(yield*e.batch(a.splice(0)));let n=yield*E(t.threadId);yield*l({...t,type:`thread.pull-request-synced`,payload:gi(n,t.payload)},a);break}case`thread.visit-recorded`:{a.length>0&&(yield*e.batch(a.splice(0)));let n=yield*E(t.threadId);yield*l({...t,type:`thread.visited`,payload:nn(n,t.payload)},a);break}case`thread.created`:case`thread.archived`:case`thread.unarchived`:case`thread.deleted`:case`thread.settled`:case`thread.unsettled`:case`thread.snoozed`:case`thread.unsnoozed`:case`thread.auto-settle-set`:case`thread.pinned`:case`thread.unpinned`:case`thread.pin-reordered`:case`thread.active-reordered`:case`thread.tags-updated`:case`thread.tool-overrides-updated`:case`thread.visited`:case`thread.marked-unread`:case`thread.metadata-updated`:case`thread.pull-request-synced`:case`thread.issue-synced`:case`thread.runtime-mode-updated`:case`thread.interaction-mode-updated`:case`thread.model-selection-updated`:case`thread.provider-switched`:case`thread.guest-share-updated`:{let n=yield*oa(t.payload),r=parseEncodedPayload(n),i=nullableStringField(r,`settledAt`);if(t.type===`thread.settled`&&t.payload.settledOverride===`settled`&&t.payload.worktreePath!==null&&i!==null&&a.push(e`
                  INSERT INTO pending_settle_scripts (thread_id, settled_at)
                  SELECT ${t.threadId}, ${i}
                  WHERE NOT EXISTS (
                    SELECT 1 FROM orchestration_v2_projection_threads
                    WHERE thread_id = ${t.threadId}
                      AND json_extract(payload_json, '$.settledAt') = ${i}
                  )
                  ON CONFLICT (thread_id) DO UPDATE SET settled_at = excluded.settled_at
                `),t.type===`thread.metadata-updated`&&a.push(e`
                  DELETE FROM pending_settle_scripts
                  WHERE thread_id = ${t.threadId}
                    AND EXISTS (
                      SELECT 1 FROM orchestration_v2_projection_threads
                      WHERE thread_id = ${t.threadId}
                        AND json_extract(payload_json, '$.worktreePath') IS NOT ${t.payload.worktreePath}
                    )
                `),a.push(e`
              INSERT INTO orchestration_v2_projection_threads (
                thread_id,
                project_id,
                title,
                default_provider,
                provider_instance_id,
                runtime_mode,
                interaction_mode,
                active_provider_thread_id,
                created_at,
                updated_at,
                archived_at,
                deleted_at,
                payload_json
              )
              VALUES (
                ${t.payload.id},
                ${t.payload.projectId},
                ${t.payload.title},
                ${t.payload.providerInstanceId},
                ${t.payload.providerInstanceId},
                ${t.payload.runtimeMode},
                ${t.payload.interactionMode},
                ${t.payload.activeProviderThreadId},
                ${stringField(r,`createdAt`)},
                ${stringField(r,`updatedAt`)},
                ${nullableStringField(r,`archivedAt`)},
                ${nullableStringField(r,`deletedAt`)},
                ${n}
              )
              ON CONFLICT(thread_id)
              DO UPDATE SET
                project_id = excluded.project_id,
                title = excluded.title,
                default_provider = excluded.default_provider,
                provider_instance_id = excluded.provider_instance_id,
                runtime_mode = excluded.runtime_mode,
                interaction_mode = excluded.interaction_mode,
                active_provider_thread_id = excluded.active_provider_thread_id,
                created_at = excluded.created_at,
                updated_at = excluded.updated_at,
                archived_at = excluded.archived_at,
                deleted_at = excluded.deleted_at,
                payload_json = excluded.payload_json
            `),t.type===`thread.created`&&t.payload.forkedFrom?.type===`run`){let n=t.payload.forkedFrom;a.push(e`
                  UPDATE orchestration_v2_projection_threads
                  SET fork_run_ids_json = (
                    SELECT json_group_array(run_id)
                    FROM orchestration_v2_projection_runs
                    WHERE thread_id = ${n.threadId}
                      AND ordinal <= (
                        SELECT ordinal FROM orchestration_v2_projection_runs
                        WHERE thread_id = ${n.threadId} AND run_id = ${n.runId}
                      )
                      AND status <> 'rolled_back'
                  )
                  WHERE thread_id = ${t.threadId} AND fork_run_ids_json IS NULL
                `)}break}case`run.created`:case`run.updated`:{let n=yield*ca(t.payload),r=parseEncodedPayload(n);a.push(e`
              INSERT INTO orchestration_v2_projection_runs (
                run_id,
                thread_id,
                ordinal,
                provider,
                provider_instance_id,
                provider_thread_id,
                status,
                requested_at,
                completed_at,
                payload_json
              )
              VALUES (
                ${t.payload.id},
                ${t.payload.threadId},
                ${t.payload.ordinal},
                ${t.payload.providerInstanceId},
                ${t.payload.providerInstanceId},
                ${t.payload.providerThreadId},
                ${t.payload.status},
                ${stringField(r,`requestedAt`)},
                ${nullableStringField(r,`completedAt`)},
                ${n}
              )
              ON CONFLICT(run_id)
              DO UPDATE SET
                thread_id = excluded.thread_id,
                ordinal = excluded.ordinal,
                provider = excluded.provider,
                provider_instance_id = excluded.provider_instance_id,
                provider_thread_id = excluded.provider_thread_id,
                status = excluded.status,
                requested_at = excluded.requested_at,
                completed_at = excluded.completed_at,
                payload_json = ${keepRecordedRunOutput(keepRecordedRunField(keepRecordedRunField(keepRecordedRunField(e`excluded.payload_json`,`$.delegatedCompletion`),`$.restartCancelledBackgroundWork`),`$.explicitQueue`))}
            `);break}case`run.background-work-cancelled`:{let n=yield*la(t.payload.restartCancelledBackgroundWork);a.push(e`
              UPDATE orchestration_v2_projection_runs
              SET payload_json = json_set(
                payload_json,
                '$.restartCancelledBackgroundWork',
                json(${n})
              )
              WHERE run_id = ${t.payload.runId} AND thread_id = ${t.threadId}
            `);break}case`run.output-submitted`:{let n=yield*ua(t.payload.output);a.push(e`
              UPDATE orchestration_v2_projection_runs
              SET payload_json = json_set(payload_json, '$.output', json(${n}))
              WHERE run_id = ${t.payload.runId} AND thread_id = ${t.threadId}
            `);break}case`run-attempt.created`:case`run-attempt.updated`:{let n=yield*da(t.payload);a.push(e`
              INSERT INTO orchestration_v2_projection_run_attempts (
                attempt_id,
                thread_id,
                run_id,
                attempt_ordinal,
                root_node_id,
                provider,
                provider_instance_id,
                provider_thread_id,
                provider_turn_id,
                status,
                payload_json
              )
              VALUES (
                ${t.payload.id},
                ${t.threadId},
                ${t.payload.runId},
                ${t.payload.attemptOrdinal},
                ${t.payload.rootNodeId},
                ${t.payload.providerInstanceId},
                ${t.payload.providerInstanceId},
                ${t.payload.providerThreadId},
                ${t.payload.providerTurnId},
                ${t.payload.status},
                ${n}
              )
              ON CONFLICT(attempt_id)
              DO UPDATE SET
                thread_id = excluded.thread_id,
                run_id = excluded.run_id,
                attempt_ordinal = excluded.attempt_ordinal,
                root_node_id = excluded.root_node_id,
                provider = excluded.provider,
                provider_instance_id = excluded.provider_instance_id,
                provider_thread_id = excluded.provider_thread_id,
                provider_turn_id = excluded.provider_turn_id,
                status = excluded.status,
                payload_json = excluded.payload_json
            `);break}case`node.updated`:{let n=i??(yield*fa(t.payload)),r=parseEncodedPayload(n);a.push(e`
              INSERT INTO orchestration_v2_projection_nodes (
                node_id,
                thread_id,
                run_id,
                parent_node_id,
                root_node_id,
                kind,
                status,
                started_at,
                completed_at,
                payload_json
              )
              SELECT
                ${t.payload.id},
                ${t.payload.threadId},
                ${t.payload.runId},
                ${t.payload.parentNodeId},
                ${t.payload.rootNodeId},
                ${t.payload.kind},
                ${t.payload.status},
                ${nullableStringField(r,`startedAt`)},
                ${nullableStringField(r,`completedAt`)},
                ${i===void 0?n:c}
              ${i===void 0?e``:e`WHERE changes() > 0`}
              ON CONFLICT(node_id)
              DO UPDATE SET
                thread_id = excluded.thread_id,
                run_id = excluded.run_id,
                parent_node_id = excluded.parent_node_id,
                root_node_id = excluded.root_node_id,
                kind = excluded.kind,
                status = excluded.status,
                provider_thread_id = NULL,
                provider_turn_id = NULL,
                started_at = excluded.started_at,
                completed_at = excluded.completed_at,
                payload_json = excluded.payload_json
            `),u?.nodeReads.set(t.payload.id,n);break}case`subagent.updated`:{let n=yield*pa(t.payload),r=parseEncodedPayload(n);a.push(e`
              INSERT INTO orchestration_v2_projection_subagents (
                subagent_id,
                thread_id,
                run_id,
                parent_node_id,
                provider,
                driver,
                provider_instance_id,
                provider_thread_id,
                child_thread_id,
                origin,
                status,
                started_at,
                completed_at,
                updated_at,
                completion_delivery_state,
                payload_json
              )
              VALUES (
                ${t.payload.id},
                ${t.payload.threadId},
                ${t.payload.runId},
                ${t.payload.parentNodeId},
                ${t.payload.providerInstanceId},
                ${t.payload.driver},
                ${t.payload.providerInstanceId},
                ${t.payload.providerThreadId},
                ${t.payload.childThreadId},
                ${t.payload.origin},
                ${t.payload.status},
                ${nullableStringField(r,`startedAt`)},
                ${nullableStringField(r,`completedAt`)},
                ${stringField(r,`updatedAt`)},
                ${t.payload.completionDelivery?.state??null},
                ${n}
              )
              ON CONFLICT(subagent_id)
              DO UPDATE SET
                thread_id = excluded.thread_id,
                run_id = excluded.run_id,
                parent_node_id = excluded.parent_node_id,
                provider = excluded.provider,
                driver = excluded.driver,
                provider_instance_id = excluded.provider_instance_id,
                provider_thread_id = excluded.provider_thread_id,
                child_thread_id = excluded.child_thread_id,
                origin = excluded.origin,
                status = excluded.status,
                started_at = excluded.started_at,
                completed_at = excluded.completed_at,
                updated_at = excluded.updated_at,
                completion_delivery_state = COALESCE(
                  excluded.completion_delivery_state,
                  orchestration_v2_projection_subagents.completion_delivery_state
                ),
                payload_json = CASE
                  WHEN json_type(excluded.payload_json, '$.completionDelivery') IS NULL
                    AND json_type(orchestration_v2_projection_subagents.payload_json, '$.completionDelivery') IS NOT NULL
                  THEN json_set(
                    excluded.payload_json,
                    '$.completionDelivery',
                    json_extract(
                      orchestration_v2_projection_subagents.payload_json,
                      '$.completionDelivery'
                    )
                  )
                  ELSE excluded.payload_json
                END
            `);break}case`provider-session.attached`:case`provider-session.updated`:{let n=yield*ma(t.payload),r=parseEncodedPayload(n);a.push(e`
              INSERT INTO orchestration_v2_projection_provider_sessions (
                provider_session_id,
                thread_id,
                provider,
                driver,
                provider_instance_id,
                status,
                updated_at,
                payload_json
              )
              VALUES (
                ${t.payload.id},
                ${t.threadId},
                ${t.payload.providerInstanceId},
                ${t.payload.driver},
                ${t.payload.providerInstanceId},
                ${t.payload.status},
                ${stringField(r,`updatedAt`)},
                ${n}
              )
              ON CONFLICT(provider_session_id)
              DO UPDATE SET
                thread_id = excluded.thread_id,
                provider = excluded.provider,
                driver = excluded.driver,
                provider_instance_id = excluded.provider_instance_id,
                status = excluded.status,
                updated_at = excluded.updated_at,
                payload_json = excluded.payload_json
            `),t.type===`provider-session.attached`&&a.push(e`
                INSERT OR IGNORE INTO orchestration_v2_projection_provider_session_bindings (
                  provider_session_id,
                  thread_id
                )
                VALUES (${t.payload.id}, ${t.threadId})
              `);break}case`provider-session.detached`:a.push(e`
              DELETE FROM orchestration_v2_projection_provider_session_bindings
              WHERE provider_session_id = ${t.payload.providerSessionId}
                AND thread_id = ${t.threadId}
            `);break;case`provider-thread.updated`:{let n=(pendingBackgroundTasksNeedStamps(t.payload.pendingBackgroundTasks??[])?yield*s(a,e`
                    SELECT payload_json
                    FROM orchestration_v2_projection_provider_threads
                    WHERE provider_thread_id = ${t.payload.id}
                    LIMIT 1
                  `):[])[0],r=yield*ha(attributePendingBackgroundTasks(t.payload,n===void 0?void 0:yield*Ia(n.payload_json),t)),i=parseEncodedPayload(r);if(a.push(e`
              INSERT INTO orchestration_v2_projection_provider_threads (
                provider_thread_id,
                thread_id,
                owner_node_id,
                provider,
                driver,
                provider_instance_id,
                provider_session_id,
                status,
                first_run_ordinal,
                last_run_ordinal,
                updated_at,
                payload_json
              )
              VALUES (
                ${t.payload.id},
                ${t.payload.appThreadId},
                ${t.payload.ownerNodeId},
                ${t.payload.providerInstanceId},
                ${t.payload.driver},
                ${t.payload.providerInstanceId},
                ${t.payload.providerSessionId},
                ${t.payload.status},
                ${t.payload.firstRunOrdinal},
                ${t.payload.lastRunOrdinal},
                ${stringField(i,`updatedAt`)},
                ${r}
              )
              ON CONFLICT(provider_thread_id)
              DO UPDATE SET
                thread_id = excluded.thread_id,
                owner_node_id = excluded.owner_node_id,
                provider = excluded.provider,
                driver = excluded.driver,
                provider_instance_id = excluded.provider_instance_id,
                provider_session_id = excluded.provider_session_id,
                status = excluded.status,
                first_run_ordinal = excluded.first_run_ordinal,
                last_run_ordinal = excluded.last_run_ordinal,
                updated_at = excluded.updated_at,
                payload_json = excluded.payload_json
            `),t.payload.appThreadId!==null&&!An(t.payload)){let n=(yield*s(a,e`
                SELECT payload_json
                FROM orchestration_v2_projection_threads
                WHERE thread_id = ${t.payload.appThreadId}
                LIMIT 1
              `))[0];if(n!==void 0){let r=yield*ja(n.payload_json),i={...r,activeProviderThreadId:t.payload.id,updatedAt:t.cleanup===!0?r.updatedAt:t.payload.updatedAt},o=yield*oa(i);a.push(e`
                  UPDATE orchestration_v2_projection_threads
                  SET
                    active_provider_thread_id = ${t.payload.id},
                    updated_at = ${stringField(parseEncodedPayload(o),`updatedAt`)},
                    payload_json = ${o}
                  WHERE thread_id = ${t.payload.appThreadId}
                `)}}break}case`provider-turn.updated`:{let n=(t.payload.tokenUsage===void 0?yield*s(a,e`
                    SELECT payload_json
                    FROM orchestration_v2_projection_provider_turns
                    WHERE provider_turn_id = ${t.payload.id}
                    LIMIT 1
                  `):[])[0],r=n===void 0?t.payload:Er([yield*La(n.payload_json)],t.payload),o=i??(yield*ga(r)),l=parseEncodedPayload(o);a.push(e`
              INSERT INTO orchestration_v2_projection_provider_turns (
                provider_turn_id,
                thread_id,
                provider_thread_id,
                node_id,
                run_attempt_id,
                ordinal,
                status,
                started_at,
                completed_at,
                payload_json
              )
              VALUES (
                ${t.payload.id},
                ${t.threadId},
                ${r.providerThreadId},
                ${r.nodeId},
                ${r.runAttemptId},
                ${r.ordinal},
                ${r.status},
                ${nullableStringField(l,`startedAt`)},
                ${nullableStringField(l,`completedAt`)},
                ${i===void 0?o:c}
              )
              ON CONFLICT(provider_turn_id)
              DO UPDATE SET
                thread_id = excluded.thread_id,
                provider_thread_id = excluded.provider_thread_id,
                node_id = excluded.node_id,
                run_attempt_id = excluded.run_attempt_id,
                ordinal = excluded.ordinal,
                status = excluded.status,
                started_at = excluded.started_at,
                completed_at = excluded.completed_at,
                payload_json = excluded.payload_json
            `);break}case`runtime-request.updated`:{let n=yield*_a(t.payload),r=parseEncodedPayload(n);a.push(e`
              INSERT INTO orchestration_v2_projection_runtime_requests (
                runtime_request_id,
                thread_id,
                node_id,
                provider_turn_id,
                kind,
                status,
                created_at,
                resolved_at,
                payload_json
              )
              VALUES (
                ${t.payload.id},
                ${t.threadId},
                ${t.payload.nodeId},
                ${t.payload.providerTurnId},
                ${t.payload.kind},
                ${t.payload.status},
                ${stringField(r,`createdAt`)},
                ${nullableStringField(r,`resolvedAt`)},
                ${n}
              )
              ON CONFLICT(runtime_request_id)
              DO UPDATE SET
                thread_id = excluded.thread_id,
                node_id = excluded.node_id,
                provider_turn_id = excluded.provider_turn_id,
                kind = excluded.kind,
                status = excluded.status,
                created_at = excluded.created_at,
                resolved_at = excluded.resolved_at,
                payload_json = excluded.payload_json
            `);break}case`message.updated`:{let n=i??(yield*va(t.payload)),r=yield*xa(t.payload.createdAt),o=yield*xa(t.payload.updatedAt),s=i===void 0?n:c,l=e`
              INSERT INTO orchestration_v2_projection_messages (
                message_id,
                thread_id,
                run_id,
                node_id,
                role,
                streaming,
                created_at,
                updated_at,
                payload_json,
                search_text
              )
            `,u=e`
                ${t.payload.id},
                ${t.payload.threadId},
                ${t.payload.runId},
                ${t.payload.nodeId},
                ${t.payload.role},
                ${booleanInt(t.payload.streaming)},
                ${r},
                ${o},
                ${s},
                ${t.payload.streaming?null:kr(t.payload.text)}
            `,d=e`
              ON CONFLICT(message_id)
              DO UPDATE SET
                thread_id = excluded.thread_id,
                run_id = excluded.run_id,
                node_id = excluded.node_id,
                role = excluded.role,
                streaming = excluded.streaming,
                created_at = excluded.created_at,
                updated_at = excluded.updated_at,
                payload_json = excluded.payload_json,
                search_text = excluded.search_text
            `;t.payload.streaming&&canRepeatPayload(s)?a.push(e`${l} VALUES (${u})
                  ON CONFLICT(message_id) DO UPDATE SET
                    updated_at = excluded.updated_at,
                    payload_json = excluded.payload_json
                  WHERE thread_id IS excluded.thread_id
                    AND run_id IS excluded.run_id
                    AND node_id IS excluded.node_id
                    AND role IS excluded.role
                    AND streaming IS excluded.streaming
                    AND created_at IS excluded.created_at
                    AND search_text IS excluded.search_text
                  `,e`${l} SELECT ${u} WHERE changes() = 0 ${d}`):a.push(e`${l} VALUES (${u}) ${d}`);break}case`plan.updated`:{let n=i??(yield*ya(t.payload));a.push(e`
              INSERT INTO orchestration_v2_projection_plans (
                plan_id,
                thread_id,
                run_id,
                node_id,
                kind,
                status,
                payload_json
              )
              VALUES (
                ${t.payload.id},
                ${t.payload.threadId},
                ${t.payload.runId},
                ${t.payload.nodeId},
                ${t.payload.kind},
                ${t.payload.status},
                ${i===void 0?n:c}
              )
              ON CONFLICT(plan_id)
              DO UPDATE SET
                thread_id = excluded.thread_id,
                run_id = excluded.run_id,
                node_id = excluded.node_id,
                kind = excluded.kind,
                status = excluded.status,
                payload_json = excluded.payload_json
            `);break}case`turn-item.updated`:{let n=i??(yield*ba(t.payload)),o=yield*xa(t.payload.updatedAt),s=i===void 0?n:c,l=e`
              INSERT INTO orchestration_v2_projection_turn_items (
                turn_item_id,
                thread_id,
                run_id,
                node_id,
                provider_thread_id,
                provider_turn_id,
                parent_item_id,
                ordinal,
                type,
                status,
                updated_at,
                payload_json,
                inline_work_output
              )
            `,u=e`
                ${t.payload.id},
                ${t.payload.threadId},
                ${t.payload.runId},
                ${t.payload.nodeId},
                ${t.payload.providerThreadId},
                ${t.payload.providerTurnId},
                ${t.payload.parentItemId},
                ${r??t.payload.ordinal},
                ${t.payload.type},
                ${t.payload.status},
                ${o},
                ${s},
                ${t.payload.type===`dynamic_tool`&&(isInlineWorkOutput(n)||tr(t.payload)!==void 0)?1:0}
            `,d=e`
              ON CONFLICT(turn_item_id)
              DO UPDATE SET
                thread_id = excluded.thread_id,
                run_id = excluded.run_id,
                node_id = excluded.node_id,
                provider_thread_id = excluded.provider_thread_id,
                provider_turn_id = excluded.provider_turn_id,
                parent_item_id = excluded.parent_item_id,
                ordinal = excluded.ordinal,
                type = excluded.type,
                status = excluded.status,
                updated_at = excluded.updated_at,
                payload_json = excluded.payload_json,
                inline_work_output = excluded.inline_work_output
            `;Jt(t.payload.status)&&canRepeatPayload(s)?a.push(e`${l} VALUES (${u})
                  ON CONFLICT(turn_item_id) DO UPDATE SET
                    updated_at = excluded.updated_at,
                    payload_json = excluded.payload_json
                  WHERE thread_id IS excluded.thread_id
                    AND run_id IS excluded.run_id
                    AND node_id IS excluded.node_id
                    AND provider_thread_id IS excluded.provider_thread_id
                    AND provider_turn_id IS excluded.provider_turn_id
                    AND parent_item_id IS excluded.parent_item_id
                    AND ordinal IS excluded.ordinal
                    AND type IS excluded.type
                    AND status IS excluded.status
                    AND inline_work_output IS excluded.inline_work_output
                  `,e`${l} SELECT ${u} WHERE changes() = 0 ${d}`):a.push(e`${l} VALUES (${u}) ${d}`);break}case`checkpoint-scope.created`:{let n=yield*Sa(t.payload),r=parseEncodedPayload(n);a.push(e`
              INSERT INTO orchestration_v2_projection_checkpoint_scopes (
                scope_id,
                thread_id,
                run_id,
                node_id,
                provider_thread_id,
                kind,
                ordinal_within_parent,
                advances_app_run_count,
                created_at,
                payload_json
              )
              VALUES (
                ${t.payload.id},
                ${t.payload.threadId},
                ${t.payload.runId},
                ${t.payload.nodeId},
                ${t.payload.providerThreadId},
                ${t.payload.kind},
                ${t.payload.ordinalWithinParent},
                ${booleanInt(t.payload.advancesAppRunCount)},
                ${stringField(r,`createdAt`)},
                ${n}
              )
              ON CONFLICT(scope_id)
              DO UPDATE SET
                thread_id = excluded.thread_id,
                run_id = excluded.run_id,
                node_id = excluded.node_id,
                provider_thread_id = excluded.provider_thread_id,
                kind = excluded.kind,
                ordinal_within_parent = excluded.ordinal_within_parent,
                advances_app_run_count = excluded.advances_app_run_count,
                created_at = excluded.created_at,
                payload_json = excluded.payload_json
            `);break}case`checkpoint.captured`:{let n=yield*Ca(t.payload),r=parseEncodedPayload(n);a.push(e`
              INSERT INTO orchestration_v2_projection_checkpoints (
                checkpoint_id,
                thread_id,
                scope_id,
                run_id,
                node_id,
                ordinal_within_scope,
                app_run_ordinal,
                status,
                captured_at,
                payload_json
              )
              VALUES (
                ${t.payload.id},
                ${t.payload.threadId},
                ${t.payload.scopeId},
                ${t.payload.runId},
                ${t.payload.nodeId},
                ${t.payload.ordinalWithinScope},
                ${t.payload.appRunOrdinal},
                ${t.payload.status},
                ${stringField(r,`capturedAt`)},
                ${n}
              )
              ON CONFLICT(checkpoint_id)
              DO UPDATE SET
                thread_id = excluded.thread_id,
                scope_id = excluded.scope_id,
                run_id = excluded.run_id,
                node_id = excluded.node_id,
                ordinal_within_scope = excluded.ordinal_within_scope,
                app_run_ordinal = excluded.app_run_ordinal,
                status = excluded.status,
                captured_at = excluded.captured_at,
                payload_json = excluded.payload_json
            `);break}case`checkpoint.rollback-requested`:break;case`context-handoff.updated`:{let n=yield*wa(t.payload),r=parseEncodedPayload(n);a.push(e`
              INSERT INTO orchestration_v2_projection_context_handoffs (
                context_handoff_id,
                thread_id,
                target_run_id,
                to_provider_thread_id,
                strategy,
                status,
                updated_at,
                payload_json
              )
              VALUES (
                ${t.payload.id},
                ${t.payload.threadId},
                ${t.payload.targetRunId},
                ${t.payload.toProviderThreadId},
                ${t.payload.strategy},
                ${t.payload.status},
                ${stringField(r,`updatedAt`)},
                ${n}
              )
              ON CONFLICT(context_handoff_id)
              DO UPDATE SET
                thread_id = excluded.thread_id,
                target_run_id = excluded.target_run_id,
                to_provider_thread_id = excluded.to_provider_thread_id,
                strategy = excluded.strategy,
                status = excluded.status,
                updated_at = excluded.updated_at,
                payload_json = excluded.payload_json
            `);break}case`context-transfer.created`:case`context-transfer.updated`:{let n=yield*Ta(t.payload),r=parseEncodedPayload(n);a.push(e`
              INSERT INTO orchestration_v2_projection_context_transfers (
                context_transfer_id,
                source_thread_id,
                target_thread_id,
                target_run_id,
                type,
                status,
                updated_at,
                payload_json
              )
              VALUES (
                ${t.payload.id},
                ${t.payload.sourceThreadId},
                ${t.payload.targetThreadId},
                ${t.payload.targetRunId},
                ${t.payload.type},
                ${t.payload.status},
                ${stringField(r,`updatedAt`)},
                ${n}
              )
              ON CONFLICT(context_transfer_id)
              DO UPDATE SET
                source_thread_id = excluded.source_thread_id,
                target_thread_id = excluded.target_thread_id,
                target_run_id = excluded.target_run_id,
                type = excluded.type,
                status = excluded.status,
                updated_at = excluded.updated_at,
                payload_json = excluded.payload_json
            `);break}}if(t.cleanup!==!0&&t.type!==`thread.created`&&t.type!==`thread.archived`&&t.type!==`thread.unarchived`&&t.type!==`thread.deleted`&&t.type!==`thread.settled`&&t.type!==`thread.unsettled`&&t.type!==`thread.snoozed`&&t.type!==`thread.unsnoozed`&&t.type!==`thread.auto-settle-set`&&t.type!==`thread.pinned`&&t.type!==`thread.unpinned`&&t.type!==`thread.pin-reordered`&&t.type!==`thread.active-reordered`&&t.type!==`thread.tags-updated`&&t.type!==`thread.tool-overrides-updated`&&t.type!==`thread.visited`&&t.type!==`thread.visit-recorded`&&t.type!==`thread.marked-unread`&&t.type!==`thread.metadata-updated`&&t.type!==`thread.pull-request-synced`&&t.type!==`thread.issue-synced`&&t.type!==`thread.pull-request-link-updated`&&t.type!==`thread.runtime-mode-updated`&&t.type!==`thread.interaction-mode-updated`&&t.type!==`thread.model-selection-updated`&&t.type!==`thread.provider-switched`&&t.type!==`thread.guest-share-updated`&&t.type!==`provider-session.attached`&&t.type!==`provider-session.updated`&&t.type!==`provider-session.detached`){let n=yield*sa(t.occurredAt);if(u!==void 0)u.threadTouches.set(t.threadId,n);else{let r=threadTouch(e,t.threadId,n);a.push(i!==void 0&&t.type===`node.updated`?e`${r} AND changes() > 0`:r)}}(n===void 0||a.length>=64)&&(yield*e.batch(a.splice(0)))},(e,t)=>e.pipe(C(e=>new ProjectionStoreApplyEventError({eventType:t.type,cause:e})))),u=H(function*(t){let n=t.at(-1);if(!n)return;let r=[];for(let e of t)yield*l(e.event,r);let i=yield*ProviderBatchProjectionState;i===void 0?r.push(yield*ta(e,n.sequence)):i.projectedSequence=n.sequence,yield*e.batch(r).pipe(C(e=>new ProjectionStoreApplyEventError({eventType:t.map(({event:e})=>e.type).join(`, `),cause:e})))}),d=I(`ProjectionStore.retainedWindowRows`)(function*(t,r){let i=normalizeDeferredWorkMode(r.deferWork),a=i!==void 0,o=i===`turn`,runCanFold=t=>e`(
        EXISTS (
          SELECT 1 FROM orchestration_v2_projection_runs
          WHERE run_id = ${t} AND status = 'completed'
        ) OR EXISTS (
          SELECT 1 FROM orchestration_v2_projection_run_attempts
          WHERE run_id = ${t} AND status = 'superseded'
        )
      )`,shortRun=n=>e`EXISTS (
        SELECT 1 FROM orchestration_v2_projection_turn_item_counts AS counts
        WHERE counts.thread_id = ${t} AND counts.run_key = ${n}
          AND counts.item_count <= ${150}
      )`,eligibleItems=(n=e``,i=e`1`)=>e`
                  SELECT item.rowid AS item_rowid, item.payload_json, item.ordinal, item.turn_item_id,
                    item.run_id, item.node_id, item.type, item.status, item.inline_work_output,
                    run.status AS run_status,
                    attempt.attempt_id, attempt.status AS attempt_status
                  FROM orchestration_v2_projection_turn_items AS item ${n}
                  LEFT JOIN orchestration_v2_projection_runs AS run
                    ON run.run_id = item.run_id
                  LEFT JOIN orchestration_v2_projection_nodes AS node
                    ON ${+!!a} = 1 AND node.node_id = item.node_id
                  LEFT JOIN orchestration_v2_projection_run_attempts AS attempt
                    ON ${+!!a} = 1 AND attempt.attempt_id = (
                      SELECT attempt_id FROM orchestration_v2_projection_run_attempts
                      WHERE run_id = item.run_id AND root_node_id = COALESCE(node.root_node_id, item.node_id)
                      ORDER BY attempt_ordinal DESC LIMIT 1
                    )
                  WHERE item.thread_id = ${t}
                    AND ${i}
                    AND item.ordinal <= COALESCE(
                      (
                        SELECT ordinal
                        FROM orchestration_v2_projection_turn_items
                        WHERE thread_id = ${t}
                          AND turn_item_id = ${r.anchorItemId??null}
                        LIMIT 1
                      ),
                      9223372036854775807
                    )
                    -- The fork cutoff below filters rewound runs; undelivered queued input stays hidden.
                    AND (
                      ${r.requiredRunId??null} IS NOT NULL
                      OR run.status IS NULL
                      OR run.status <> 'rolled_back'
                    )
                    AND NOT (
                      item.type = 'user_message'
                      AND (
                        COALESCE(run.status IN ('queued', 'cancelled'), 0)
                        OR (
                          run.status = 'rolled_back'
                          AND EXISTS (
                            SELECT 1
                            FROM orchestration_v2_projection_run_attempts AS attempt
                            WHERE attempt.run_id = run.run_id
                              AND attempt.status = 'cancelled'
                          )
                        )
                      )
                      -- Read the intent through a second cursor. Naming item.payload_json in this
                      -- filter stops the window index of migration 139 from covering a scan.
                      AND (
                        SELECT json_extract(input.payload_json, '$.inputIntent')
                        FROM orchestration_v2_projection_turn_items AS input
                        WHERE input.rowid = item.rowid
                      ) = 'queued_turn'
                      AND (run.status = 'queued' OR json_extract(run.payload_json, '$.startedAt') IS NULL)
                    )
                    AND (
                      ${r.requiredRunId??null} IS NULL
                      OR (
                        item.run_id IS NULL
                        AND EXISTS (
                          SELECT 1
                          FROM orchestration_v2_projection_threads AS source_thread
                          WHERE source_thread.thread_id = item.thread_id
                            AND json_extract(source_thread.payload_json, '$.historyOrigin') = 'v1_import'
                        )
                      )
                      OR (
                        run.ordinal <= (
                          SELECT required_run.ordinal
                          FROM orchestration_v2_projection_runs AS required_run
                          WHERE required_run.thread_id = item.thread_id
                            AND required_run.run_id = ${r.requiredRunId??null}
                          LIMIT 1
                        )
                        AND run.run_id IN (SELECT value FROM json_each(${r.forkRunIdsJson??`[]`}))
                      )
                    )
                    AND NOT (
                      item.type = 'run_interrupt_result'
                      AND EXISTS (
                        SELECT 1
                        FROM orchestration_v2_projection_run_attempts AS attempt
                        WHERE attempt.run_id = item.run_id
                          AND attempt.root_node_id = item.node_id
                          AND attempt.status = 'superseded'
                      )
                      AND NOT EXISTS (
                        SELECT 1
                        FROM orchestration_v2_projection_turn_items AS request
                        WHERE request.thread_id = item.thread_id
                          AND request.run_id = item.run_id
                          AND request.type = 'run_interrupt_request' AND request.status <> 'cancelled'
                      )
                    )`,s=e`WITH eligible AS NOT MATERIALIZED (${eligibleItems()}),
        eligible_scan AS NOT MATERIALIZED (${eligibleItems(e`INDEXED BY orchestration_v2_projection_turn_items_window_ordinal_idx`,e`item.inline_work_output >= 0`)})`,c=(yield*e`
                ${s}, run_starts AS (
                  -- A wake (PR watch, task completion) starts its run with a
                  -- notification instead of a user message. Read the first
                  -- input of each run, newest run first, and add the
                  -- notifications to the user-message turn starts. A run
                  -- without an eligible first input (queued, rolled back) is
                  -- skipped, so it cannot hide older turns. CROSS JOIN keeps
                  -- the runs as the outer loop, and each probe reads only the
                  -- first rows of a run.
                  SELECT start.ordinal, start.type
                  FROM orchestration_v2_projection_runs AS recent_run
                  CROSS JOIN eligible AS start ON start.item_rowid = (
                    SELECT first_input.rowid
                    FROM orchestration_v2_projection_turn_items AS first_input
                    WHERE first_input.run_id = recent_run.run_id
                      AND first_input.type IN ('user_message', 'notification')
                    ORDER BY first_input.ordinal
                    LIMIT 1
                  )
                  WHERE recent_run.thread_id = ${t}
                    AND recent_run.ordinal <= COALESCE(
                      (
                        SELECT anchor_run.ordinal
                        FROM orchestration_v2_projection_turn_items AS anchor_item
                        JOIN orchestration_v2_projection_runs AS anchor_run
                          ON anchor_run.run_id = anchor_item.run_id
                        WHERE anchor_item.thread_id = ${t}
                          AND anchor_item.turn_item_id = ${r.anchorItemId??null}
                        LIMIT 1
                      ),
                      9223372036854775807
                    )
                    AND ${r.userTurnLimit??null} IS NOT NULL
                  ORDER BY recent_run.ordinal DESC
                  LIMIT ${152}
                ), turn_anchors AS (
                  SELECT ordinal, payload_json
                  FROM (
                    SELECT ordinal, payload_json
                    FROM eligible
                    WHERE type = 'user_message'
                      AND json_extract(payload_json, '$.inputIntent') IN ('turn_start', 'queued_turn')
                      AND ${r.userTurnLimit??null} IS NOT NULL
                    ORDER BY ordinal DESC
                    LIMIT ${152}
                  )
                  UNION ALL
                  SELECT ordinal, NULL FROM run_starts WHERE type = 'notification'
                  ORDER BY ordinal DESC
                  LIMIT ${152}
                ), user_anchors AS (
                  SELECT ordinal
                  FROM turn_anchors
                  WHERE json_extract(payload_json, '$.createdBy') = 'user'
                  ORDER BY ordinal DESC
                  LIMIT ${(r.userTurnLimit??0)+2}
                ), boundary AS (
                  SELECT CASE
                    WHEN COUNT(*) >= ${(r.userTurnLimit??0)+2} THEN MIN(ordinal)
                    WHEN (SELECT COUNT(*) FROM turn_anchors) >= ${152}
                      THEN (SELECT MIN(ordinal) FROM turn_anchors)
                    ELSE 0
                  END AS ordinal
                  FROM user_anchors
                ), run_sizes AS (
                  SELECT run_key, item_count FROM orchestration_v2_projection_turn_item_counts
                  WHERE thread_id = ${t} AND EXISTS (SELECT 1 FROM user_anchors)
                  LIMIT ${a?Y.maxTurnItems+1:0}
                ), totals AS (
                  SELECT COUNT(*) AS run_count, COALESCE(SUM(item_count), 0) AS item_count FROM run_sizes
                )
                SELECT ordinal, (SELECT MAX(ordinal) FROM user_anchors) AS latest, run_count, item_count,
                  -- Each fold fits in one run. If we hit the count limit, a large run may be unseen.
                  CASE WHEN run_count > ${Y.maxTurnItems} THEN 1 ELSE EXISTS (
                    SELECT 1 FROM run_sizes WHERE run_key <> ''
                      AND item_count > ${150}
                      AND ${runCanFold(e`run_sizes.run_key`)}
                  ) END AS can_fold
                FROM boundary CROSS JOIN totals
              `)[0],l=c.can_fold===1,u=l&&c.run_count<=Y.maxTurnItems,d=eligibleItems(e`INDEXED BY orchestration_v2_projection_turn_items_run_ordinal_idx`),runHasItemsSince=t=>e`EXISTS (
        SELECT 1 FROM (${d}) AS item
        WHERE item.run_id = counts.run_key AND item.ordinal >= ${t}
      )`,runsSince=t=>e`
        -- Unary plus keeps DISTINCT off the (thread_id, run_id) index.
        SELECT DISTINCT +run_id AS run_id FROM eligible_scan
        WHERE ordinal >= ${t} AND +run_id IS NOT NULL
      `,f=Math.max(r.rowLimit,Bi),p=e`
                ${s}, live_run AS (
                  -- The oldest live run is the one at work; queued runs follow it.
                  SELECT live.run_id FROM orchestration_v2_projection_runs AS live
                  WHERE live.thread_id = ${t}
                    AND live.status IN ('queued','preparing','starting','running','waiting')
                    AND ${r.requiredRunId??null} IS NULL
                    AND NOT EXISTS (
                      SELECT 1 FROM orchestration_v2_projection_run_attempts
                      WHERE run_id = live.run_id AND status = 'superseded'
                    )
                  ORDER BY +live.ordinal ASC LIMIT 1
                ), visible_tail AS (
                  SELECT ordinal FROM (
                    SELECT ordinal FROM eligible
                    WHERE ordinal >= ${c.ordinal}
                      AND type NOT IN ${n}
                      ${o?e`AND NOT (
                            run_id IS NOT NULL
                            AND run_status = 'completed'
                            AND COALESCE(attempt_status, '') <> 'superseded'
                            AND type IN ('assistant_message', 'subagent', 'checkpoint')
                            AND EXISTS (
                              SELECT 1 FROM orchestration_v2_projection_turn_items AS work_anchor
                                -- A thread-wide lookup would rescan older runs for each row.
                                INDEXED BY orchestration_v2_projection_turn_items_run_ordinal_idx
                              WHERE work_anchor.thread_id = ${t}
                                AND work_anchor.run_id = eligible.run_id
                                AND work_anchor.status = 'completed'
                                AND work_anchor.inline_work_output = 0
                                AND work_anchor.type IN ${e.in(Ui)}
                                AND work_anchor.ordinal < eligible.ordinal
                            )
                          )`:e``}
                    ORDER BY ordinal DESC
                    LIMIT ${f}
                  )
                  UNION
                  SELECT ordinal FROM (
                    SELECT live_item.ordinal
                    FROM orchestration_v2_projection_turn_items AS live_item
                    -- The unary plus keeps this on the run index, whose ordinal order ends
                    -- the walk at the limit.
                    WHERE live_item.run_id = (SELECT run_id FROM live_run)
                      AND +live_item.thread_id = ${t}
                      AND live_item.ordinal >= ${c.ordinal}
                      AND live_item.ordinal <= COALESCE(
                        (
                          SELECT ordinal FROM orchestration_v2_projection_turn_items
                          WHERE thread_id = ${t}
                            AND turn_item_id = ${r.anchorItemId??null}
                          LIMIT 1
                        ),
                        9223372036854775807
                      )
                    ORDER BY live_item.ordinal DESC
                    LIMIT ${f}
                  )
                  ORDER BY ordinal DESC
                  LIMIT ${f}
                ), turn AS (
                  SELECT (
                    SELECT COUNT(*) FROM visible_tail WHERE ordinal >= ${c.latest}
                  ) > ${Y.maxTurnItems} AS long_turn
                ), conversation_tail AS (
                  SELECT visible_tail.ordinal FROM visible_tail
                  ORDER BY visible_tail.ordinal DESC
                  LIMIT 1 OFFSET (
                    SELECT MAX(CASE WHEN long_turn THEN ${r.rowLimit} ELSE ${f} END, 1) - 1
                    FROM turn
                  )
                ), nonfolding_tail AS (
                  -- A large folded run can hide a page of short runs behind thousands of work
                  -- items. Stop at the first full page or the bound we already have.
                  SELECT ordinal FROM eligible_scan
                  WHERE ordinal >= COALESCE((SELECT ordinal FROM conversation_tail), ${c.ordinal})
                    AND (run_id IS NULL OR ${u?e`run_id NOT IN (
                            SELECT run_key FROM orchestration_v2_projection_turn_item_counts AS counts
                            WHERE counts.thread_id = ${t} AND counts.run_key <> ''
                              AND counts.item_count > ${150}
                              AND ${runCanFold(e`counts.run_key`)}
                          )`:e`${shortRun(e`eligible_scan.run_id`)}
                            OR NOT ${runCanFold(e`eligible_scan.run_id`)}`})
                  ORDER BY ordinal DESC
                  LIMIT CASE WHEN (SELECT long_turn FROM turn) THEN 0 ELSE ${l&&c.run_count>1?1:0} END
                  OFFSET ${f-1}
                ), tail AS (
                  SELECT MAX(ordinal) AS ordinal FROM (
                    SELECT ordinal FROM conversation_tail
                    UNION ALL
                    SELECT ordinal FROM nonfolding_tail
                  )
                ), tail_runs AS (
                  ${u?e`SELECT counts.run_key AS run_id
                          FROM orchestration_v2_projection_turn_item_counts AS counts
                          WHERE counts.thread_id = ${t} AND counts.run_key <> ''
                            AND ${runHasItemsSince(e`(SELECT ordinal FROM tail)`)}`:runsSince(e`(SELECT ordinal FROM tail)`)}
                )
                SELECT MIN(MIN(CASE
                  -- A late reply in a short run cannot extend a page already filled by nonfolding rows.
                  WHEN tail.ordinal = (SELECT ordinal FROM nonfolding_tail)
                    AND ${shortRun(e`tail_runs.run_id`)} THEN tail.ordinal
                  WHEN NOT ${runCanFold(e`tail_runs.run_id`)} THEN tail.ordinal
                  ELSE COALESCE(
                    (
                      SELECT start.ordinal FROM eligible AS start
                      WHERE start.run_id = tail_runs.run_id AND start.type = 'user_message'
                        AND start.ordinal <= tail.ordinal
                      ORDER BY start.ordinal DESC LIMIT 1
                    ),
                    (
                      SELECT MIN(first.ordinal) FROM orchestration_v2_projection_turn_items AS first
                      WHERE first.thread_id = ${t} AND first.run_id = tail_runs.run_id
                    ),
                    tail.ordinal
                  )
                END, tail.ordinal)) AS ordinal, (SELECT long_turn FROM turn) AS long_turn
                FROM tail LEFT JOIN tail_runs
              `,m=c.item_count>Y.maxTurnItems&&Number.isSafeInteger(r.rowLimit)&&r.rowLimit>=0?(yield*p)[0]:void 0,h=m?.long_turn===1,g=Math.max(c.ordinal,m?.ordinal??0),_=[],v=/* @__PURE__ */ new Map,y=o&&l&&!h&&r.rowLimit!==0,b=l;if(y){let n=yield*e`
          ${s}, candidate_runs AS (
            SELECT counts.run_key AS run_id
            FROM orchestration_v2_projection_turn_item_counts AS counts
            WHERE counts.thread_id = ${t} AND counts.run_key <> ''
              AND counts.item_count > ${150}
              AND ${u?runHasItemsSince(e`${g}`):e`counts.run_key IN (${runsSince(e`${g}`)})`}
          )
          SELECT candidate.run_id, run.status IS 'completed' AS completed
          FROM candidate_runs AS candidate
          LEFT JOIN orchestration_v2_projection_runs AS run ON run.run_id = candidate.run_id
          WHERE (run.status = 'completed' OR EXISTS (
              SELECT 1 FROM orchestration_v2_projection_run_attempts
              WHERE run_id = candidate.run_id AND status = 'superseded'
            ))
            AND EXISTS (
              SELECT 1 FROM orchestration_v2_projection_turn_items AS anchor
                -- The type index scans other runs again for each candidate.
                INDEXED BY orchestration_v2_projection_turn_items_thread_run_idx
              WHERE anchor.thread_id = ${t}
                AND anchor.run_id = candidate.run_id
                AND anchor.status = 'completed'
                AND anchor.inline_work_output = 0
                AND anchor.type IN ${e.in(Ui)}
            )
        `,i=n.filter(e=>e.completed===1).map(e=>e.run_id);if(b=i.length!==n.length,i.length>0){let[n,a,o]=yield*D([readLatestStartedRunId(t),r.anchorItemId===void 0?U([]):e`
                  SELECT ordinal FROM orchestration_v2_projection_turn_items
                  WHERE thread_id = ${t}
                    AND turn_item_id = ${r.anchorItemId}
                  LIMIT 1
                `,e`
              SELECT
                base.turn_item_id, base.run_id, base.parent_item_id, base.type, base.status,
                base.ordinal, base.persistent_output, base.attempt_id, base.attempt_status,
                base.input_intent,
                ${boundAssistantFoldTextSql(e`base.assistant_raw_text`)} AS assistant_text,
                base.assistant_phase, base.assistant_delivery, base.assistant_streaming,
                base.assistant_has_attachments, base.is_workflow_subagent,
                base.has_question_answer
              FROM (
                SELECT item.turn_item_id, item.run_id, item.parent_item_id, item.type, item.status,
                  item.ordinal, item.inline_work_output AS persistent_output,
                  attempt.attempt_id, attempt.status AS attempt_status,
                  CASE WHEN item.type = 'user_message' THEN json_extract(item.payload_json, '$.inputIntent') END AS input_intent,
                  CASE WHEN item.type = 'assistant_message' THEN json_extract(item.payload_json, '$.text') END AS assistant_raw_text,
                  CASE WHEN item.type = 'assistant_message' THEN json_extract(item.payload_json, '$.phase') END AS assistant_phase,
                  CASE WHEN item.type = 'assistant_message' THEN json_extract(item.payload_json, '$.delivery') END AS assistant_delivery,
                  CASE WHEN item.type = 'assistant_message' THEN json_extract(item.payload_json, '$.streaming') END AS assistant_streaming,
                  ${assistantHasAttachmentsSql(e`item`)} AS assistant_has_attachments,
                  ${isWorkflowSubagentSql(e`item`)} AS is_workflow_subagent,
                  -- Work rows come from the fold index alone, so their tool output stays on disk.
                  -- Planning reads tool details only for the few rows it asks for below.
                  CASE WHEN item.type = 'user_input_request' AND json_type(item.payload_json, '$.questionAnswer') IS NOT NULL THEN 1 ELSE 0 END AS has_question_answer
                FROM json_each(${X(i)}) AS wanted
                CROSS JOIN orchestration_v2_projection_turn_items AS item
                  INDEXED BY orchestration_v2_projection_turn_items_fold_run_idx
                  ON item.run_id = wanted.value AND +item.thread_id = ${t}
                    AND item.inline_work_output >= 0
                LEFT JOIN orchestration_v2_projection_nodes AS node
                  -- Through the primary key, each item would read its node's row for one column.
                  INDEXED BY orchestration_v2_projection_nodes_root_idx
                  ON node.node_id = item.node_id AND node.root_node_id IS NOT NULL
                LEFT JOIN orchestration_v2_projection_run_attempts AS attempt ON attempt.attempt_id = (
                  SELECT attempt_id FROM orchestration_v2_projection_run_attempts
                  WHERE run_id = item.run_id AND root_node_id = COALESCE(node.root_node_id, item.node_id)
                  ORDER BY attempt_ordinal DESC LIMIT 1
                )
                WHERE NOT (
                  item.type = 'run_interrupt_result'
                  AND attempt.status = 'superseded'
                  AND NOT EXISTS (
                    SELECT 1 FROM orchestration_v2_projection_turn_items AS request
                    WHERE request.thread_id = item.thread_id
                      AND request.run_id = item.run_id
                      AND request.type = 'run_interrupt_request'
                      AND request.status <> 'cancelled'
                  )
                )
              ) AS base
              ORDER BY base.ordinal ASC, base.turn_item_id ASC
            `]),s=a[0]?.ordinal,c=/* @__PURE__ */ new Map;for(let e of o){let t=c.get(e.run_id);t?t.push(e):c.set(e.run_id,[e])}let l=/* @__PURE__ */ new Map,workDetails=e=>{if(e.type!==`dynamic_tool`&&e.type!==`command_execution`)return{};let t=l.get(e.turn_item_id);return t===void 0?{workDetailsUnread:!0}:{...t.toolName===null?{}:{toolName:t.toolName},...t.isWorkspacePreparation?{isWorkspacePreparation:!0}:{}}},toPlanRows=(e,n)=>n.map((n,r)=>{let i=assistantPhase(n.assistant_phase);return{position:r,visibility:`local`,sourceThreadId:t,sourceItemId:W.make(n.turn_item_id),item:{id:n.turn_item_id,type:n.type,runId:e,status:n.status,parentItemId:n.parent_item_id,ordinal:n.ordinal,runStatus:`completed`,attemptId:n.attempt_id,attemptStatus:n.attempt_status,persistentOutput:n.persistent_output===1,...n.input_intent===null?{}:{inputIntent:n.input_intent},...n.assistant_text===null?{}:{text:n.assistant_text},...i===void 0?{}:{phase:i},...n.assistant_delivery===`async`?{delivery:`async`}:{},...n.assistant_streaming===null?{}:{streaming:n.assistant_streaming===1},...n.assistant_has_attachments===1?{hasAttachments:!0}:{},...n.is_workflow_subagent===1?{isWorkflowSubagent:!0}:{},...n.has_question_answer===1?{hasQuestionAnswer:!0}:{},...workDetails(n)}}}),u=/* @__PURE__ */ new Map,d=[...c.keys()];for(;d.length>0;){let r=/* @__PURE__ */ new Set,i=/* @__PURE__ */ new Set;for(let e of d)u.set(e,planDeferredWorkGroups(toPlanRows(e,c.get(e)),{mode:`turn`,latestStartedRunId:n,onUnreadWorkRow:t=>{r.add(t.sourceItemId),i.add(e)}}));if(r.size>0){let n=yield*e`
                SELECT item.turn_item_id,
                  CASE WHEN item.type = 'dynamic_tool' AND json_valid(item.payload_json) THEN json_extract(item.payload_json, '$.toolName') END AS tool_name,
                  CASE WHEN item.type = 'command_execution' AND json_valid(item.payload_json) THEN json_extract(item.payload_json, '$.input') = 'Preparing workspace' END AS is_workspace_preparation
                FROM json_each(${X([...r])}) AS wanted
                -- By key only: through a thread index this reads every payload of the thread.
                CROSS JOIN orchestration_v2_projection_turn_items AS item
                  ON item.turn_item_id = wanted.value AND +item.thread_id = ${t}
              `;for(let e of r)l.set(e,{toolName:null,isWorkspacePreparation:!1});for(let e of n)l.set(e.turn_item_id,{toolName:e.tool_name,isWorkspacePreparation:e.is_workspace_preparation===1})}d=[...i]}for(let e of u.values())for(let n of e){let e=s===void 0?n.rows:n.rows.filter(e=>e.item.ordinal<=s);if(e.length<=150||e[0]!==n.anchor)continue;let r=e[0],i=e.at(-1);for(let t of e.slice(1))_.push(t.sourceItemId);let a=e.some(e=>e.item.type===`assistant_message`||e.item.type===`subagent`||e.item.type===`checkpoint`),o=e.slice(1).some(e=>e.item.type===`subagent`),c=e.slice(1).some(e=>e.item.type===`assistant_message`||e.item.type===`subagent`);v.set(String(r.sourceItemId),{cursor:encodeThreadHistoryCursor({snapshotSequence:0,sourceThreadId:t,sourceItemId:i.sourceItemId,position:i.item.ordinal,inclusive:!0,...a?{deferredTurn:!0,deferredSubagents:o}:{}}),itemCount:e.length,lastOrdinal:i.item.ordinal,...c?{deferredTurn:!0}:{}})}}}let x=y?e`(run_status IS NOT 'completed' AND attempt_status = 'superseded')`:e`(run_status = 'completed' OR attempt_status = 'superseded')`,S=_.length===0?e`1`:e`turn_item_id NOT IN (SELECT value FROM json_each(${X(_)}))`,C=b?e`
                ${s}, blocked_runs AS MATERIALIZED (
                  SELECT DISTINCT run_id FROM orchestration_v2_projection_turn_items
                  WHERE thread_id = ${t} AND run_id IS NOT NULL
                    -- Only a run that can fold asks whether it is blocked. A live run cannot,
                    -- and this check would read every row it ever wrote.
                    AND run_id IN (
                      SELECT run_id FROM eligible_scan
                      WHERE ordinal >= ${g} AND run_id IS NOT NULL
                        AND ${x}
                    )
                    AND ((type IN ('run_interrupt_request', 'run_interrupt_result') AND status <> 'cancelled')
                      OR (type = 'error' AND status = 'failed' AND parent_item_id IS NULL))
                ), work_segments AS (
                  SELECT item_rowid, ordinal, turn_item_id, run_id, type, attempt_id,
                    MAX(CASE WHEN type = 'user_message' THEN ordinal ELSE 0 END)
                      OVER (PARTITION BY run_id ORDER BY ordinal) AS segment,
                    CASE WHEN status = 'completed' AND ${x}
                      AND type IN ${e.in(Ui)}
                      AND inline_work_output = 0
                      AND run_id NOT IN (SELECT run_id FROM blocked_runs)
                      THEN 1 ELSE 0 END AS can_defer
                  FROM eligible_scan AS item
                  WHERE ordinal >= ${g} AND ${S}
                ), deferred_work AS (
                  SELECT run_id, segment, attempt_id, MIN(ordinal) AS first_ordinal,
                    MAX(ordinal) AS last_ordinal, COUNT(*) AS item_count
                  FROM work_segments WHERE can_defer = 1
                  GROUP BY run_id, segment, attempt_id HAVING COUNT(*) > ${150}
                ), window_items AS NOT MATERIALIZED (
                  SELECT item.item_rowid, item.ordinal, item.turn_item_id, item.run_id, item.type
                  FROM work_segments item LEFT JOIN deferred_work deferred
                    ON deferred.run_id = item.run_id AND deferred.segment = item.segment
                    AND deferred.attempt_id IS item.attempt_id
                  WHERE (item.can_defer = 0 OR deferred.run_id IS NULL OR item.ordinal = deferred.first_ordinal)
                )`:e`
                ${s}, deferred_work(run_id, first_ordinal, last_ordinal, item_count) AS (
                  SELECT NULL, NULL, NULL, NULL WHERE 0
                ), window_items AS NOT MATERIALIZED (
                  SELECT item_rowid, ordinal, turn_item_id, run_id, type
                  FROM eligible_scan
                  WHERE ${S}
                )`;return{query:e`
                ${C}, latest_user_turn AS (
                  -- Mirrors selectOlderTimelinePage: whole turns while the
                  -- newest user turn fits the turn row budget, otherwise the
                  -- window pages from inside that turn with the row limit.
                  SELECT COUNT(*) AS row_count
                  FROM (
                    SELECT 1
                    FROM window_items
                    WHERE ordinal >= ${c.latest}
                    LIMIT ${Y.maxTurnItems+1}
                  )
                ), selected AS (
                  -- Choose and sort rows by ID, then fetch payloads in that
                  -- order. A turn window can hold megabytes of tool output, and
                  -- carrying it through the union and sort cost about a second.
                  SELECT item_rowid, ordinal, turn_item_id, run_id, type
                  FROM window_items
                  WHERE ordinal >= ${g}
                  ORDER BY ordinal DESC, turn_item_id DESC
                  -- Every LIMIT here and in latest_user_turn must stay <= tailRows, or rows below workStart go missing.
                  LIMIT CASE
                    WHEN ${r.rowLimit} = 0 THEN 0
                    WHEN ${+!!h} = 1 THEN ${r.rowLimit}
                    WHEN (SELECT row_count FROM latest_user_turn)
                      BETWEEN 1 AND ${Y.maxTurnItems}
                      THEN ${Bi}
                    ELSE ${r.rowLimit}
                  END
                ), retained AS MATERIALIZED (
                  SELECT item_rowid, ordinal, turn_item_id FROM selected
                  UNION
                  SELECT request.rowid AS item_rowid, request.ordinal, request.turn_item_id
                  FROM orchestration_v2_projection_turn_items AS request
                  WHERE request.run_id IN (
                      SELECT run_id FROM selected
                      WHERE type = 'run_interrupt_result' AND run_id IS NOT NULL
                    )
                    AND request.type = 'run_interrupt_request' AND request.status <> 'cancelled'
                  UNION
                  SELECT latest.item_rowid, latest.ordinal, latest.turn_item_id
                  FROM (
                    SELECT rowid AS item_rowid, ordinal, turn_item_id
                    FROM orchestration_v2_projection_turn_items
                    WHERE thread_id = ${t}
                      AND ${r.anchorItemId??null} IS NULL
                      AND ${r.requiredRunId??null} IS NULL
                    ORDER BY ordinal DESC, turn_item_id DESC
                    LIMIT 1
                  ) AS latest
                  ORDER BY ordinal ASC, turn_item_id ASC
                )
              `,turnDeferredWorkByAnchorId:v}}),turnItemPredicates=(t,n)=>e`
        ${n?.archiveWorkOnly?e`AND (type <> 'command_execution' OR run_id IN (
                SELECT run_id FROM orchestration_v2_projection_runs
                WHERE thread_id = ${t} AND status = 'preparing'
              ))`:e``}
        ${n?.turnItemRequestIds===void 0?e``:e`AND json_extract(payload_json, '$.requestId') IN (SELECT value FROM json_each(${X(n.turnItemRequestIds)}))`}
        ${n?.turnItemTypes===void 0?e``:e`AND type IN (SELECT value FROM json_each(${X(n.turnItemTypes)}))`}
        ${n?.turnItemStatuses===void 0?e``:e`AND status IN (SELECT value FROM json_each(${X(n.turnItemStatuses)}))`}
        ${n?.turnItemRunId===void 0?e``:e`AND run_id = ${n.turnItemRunId}`}
        ${n?.turnItemNodeIds===void 0?e``:e`AND node_id IN (SELECT value FROM json_each(${X(n.turnItemNodeIds)}))`}
        ${n?.turnItemRunIds===void 0?e``:turnItemRunIdsMatch(t,n.turnItemRunIds)}
      `,turnItemMatch=(t,n)=>e`
      ${threadColumn(n?.turnItemNodeIds)} = ${t}
        ${turnItemPredicates(t,n)}
    `,turnItemRunIdsMatch=(t,n)=>{let r=n.filter(e=>e!==null),i=e`run_id IN (SELECT value FROM json_each(${X(r)}))`;return n.includes(null)?r.length===0?e`AND run_id IS NULL`:e`AND rowid IN (
        SELECT rowid FROM orchestration_v2_projection_turn_items
        WHERE thread_id = ${t} AND ${i}
        UNION ALL
        SELECT rowid FROM orchestration_v2_projection_turn_items
        WHERE thread_id = ${t} AND run_id IS NULL
      )`:e`AND ${i}`},threadColumn=(t,n=`thread_id`)=>e.literal(t===void 0?n:`+${n}`),runIdsMatch=(t,n,r)=>{let i=e`SELECT value FROM json_each(${X(n)})`;return r===!0?e`AND run_id IN (
        WITH RECURSIVE run_chain(run_id) AS (
          SELECT run_id FROM orchestration_v2_projection_runs
          WHERE +thread_id = ${t} AND run_id IN (${i})
          UNION
          SELECT (
            SELECT continuation.run_id
            FROM orchestration_v2_projection_runs AS continuation
              INDEXED BY orchestration_v2_projection_runs_restart_continuation_idx
            WHERE continuation.thread_id = ${t} AND json_valid(continuation.payload_json)
              AND json_extract(continuation.payload_json, '$.restartContinuationOfRunId') = +run_chain.run_id
            ORDER BY continuation.ordinal ASC LIMIT 1
          ) FROM run_chain WHERE run_chain.run_id IS NOT NULL
        )
        SELECT run_id FROM run_chain WHERE run_id IS NOT NULL
      )`:e`AND run_id IN (${i})`},f=I(`ProjectionStore.recentCommandRunIds`)(function*(t,n,r=!1){let i=yield*e`
        SELECT run_id
        FROM orchestration_v2_projection_runs
          INDEXED BY orchestration_v2_projection_runs_recovery_idx
        WHERE thread_id = ${t}
          AND status IN ('queued', 'preparing', 'starting', 'running', 'waiting')
        UNION
        SELECT run_id
        FROM orchestration_v2_projection_runs
          INDEXED BY orchestration_v2_projection_runs_last_executed_idx
        WHERE thread_id = ${t}
          AND (completed_at IS NULL) = 1
          AND status <> 'queued'
          AND NOT (status = 'cancelled' AND json_extract(payload_json, '$.startedAt') IS NULL)
        UNION
        SELECT run_id FROM (
          SELECT run_id
          FROM orchestration_v2_projection_runs
          WHERE thread_id = ${t} ${r?e`AND status <> 'queued'`:e``}
          ORDER BY ordinal DESC
          LIMIT 1
        )
        UNION
        SELECT run_id FROM (
          SELECT run_id
          FROM orchestration_v2_projection_runs
          WHERE thread_id = ${t}
            AND status <> 'queued'
            AND NOT (status = 'cancelled' AND json_extract(payload_json, '$.startedAt') IS NULL)
          ORDER BY completed_at IS NULL DESC, completed_at DESC, ordinal DESC, run_id DESC
          LIMIT 1
        )
        ${n.keepMessageId===void 0?e``:e`
        UNION
        SELECT message.run_id
        FROM orchestration_v2_projection_messages AS message
        WHERE message.message_id = ${n.keepMessageId}
          AND message.thread_id = ${t} AND message.run_id IS NOT NULL`}
        ${r?e`
        UNION
        SELECT run_id
        FROM orchestration_v2_projection_runs
        WHERE thread_id = ${t}
          AND CASE WHEN json_valid(payload_json)
            THEN json_type(payload_json, '$.delegatedCompletion.delivery') = 'object'
            ELSE 0 END
        UNION
        SELECT substr(effect_id, length('effect:restart-continuation:') + 1)
        FROM orchestration_v2_effect_outbox
        WHERE thread_id = ${t}
          AND status IN ('pending', 'running')
          AND effect_type = 'provider-runtime.continue'
          AND effect_id GLOB 'effect:restart-continuation:*'`:e``}
      `;return[.../* @__PURE__ */ new Set([...i.map(e=>e.run_id),...n.keepRunIds])]}),readCommandPrompts=(t,n)=>e`
        SELECT payload_json
        FROM orchestration_v2_projection_turn_items
          INDEXED BY orchestration_v2_projection_turn_items_fold_run_idx
        WHERE thread_id = ${t} AND type = 'user_message' AND inline_work_output >= 0
          AND run_id IN (SELECT value FROM json_each(${X(n)}))
      `.pipe(B(decodeRows(Q,t))),p=I(`ProjectionStore.completedCommandRunFloor`)(function*(t){let[n]=yield*e`
          WITH latest AS (
            SELECT run_id, ordinal, completed_at, provider_instance_id,
              json_extract(payload_json, '$.userMessageId') AS user_message_id,
              json_extract(payload_json, '$.startedAt') AS started_at
            FROM orchestration_v2_projection_runs
              INDEXED BY orchestration_v2_projection_runs_thread_ordinal_idx
            WHERE thread_id = ${t} AND status = 'completed'
            ORDER BY ordinal DESC
            LIMIT 1
          )
          -- A queued run needs every later run to detect whether it was overtaken.
          SELECT run_id, user_message_id, completed_at, started_at,
            MIN(ordinal, COALESCE((
              SELECT MIN(ordinal) FROM orchestration_v2_projection_runs
              WHERE thread_id = ${t} AND status = 'queued'
            ), ordinal)) AS keep_from_ordinal
          FROM latest
          WHERE completed_at IS NOT NULL AND started_at IS NOT NULL
            AND provider_instance_id = (
              SELECT json_extract(payload_json, '$.modelSelection.instanceId')
              FROM orchestration_v2_projection_threads
              WHERE thread_id = ${t}
            )
            -- A send can resolve to a steer or restart when there is an active run.
            AND NOT EXISTS (
              SELECT 1 FROM orchestration_v2_projection_runs
              WHERE thread_id = ${t} AND status IN ('preparing', 'starting', 'running', 'waiting')
            )
            AND NOT EXISTS (
              SELECT 1 FROM orchestration_v2_projection_runs AS run
              WHERE run.thread_id = ${t}
                AND run.provider_instance_id IS NOT latest.provider_instance_id
            )
            AND NOT EXISTS (
              SELECT 1 FROM orchestration_v2_projection_provider_threads AS provider_thread
              WHERE provider_thread.thread_id = ${t}
                AND provider_thread.owner_node_id IS NULL
                AND provider_thread.provider_instance_id IS NOT latest.provider_instance_id
            )
            AND NOT EXISTS (
              SELECT 1 FROM orchestration_v2_projection_runs AS queued
              LEFT JOIN orchestration_v2_projection_messages AS message
                ON message.message_id = json_extract(queued.payload_json, '$.userMessageId')
              WHERE queued.thread_id = ${t} AND queued.status = 'queued'
                AND (
                  json_extract(queued.payload_json, '$.modelSelection.instanceId') IS NOT latest.provider_instance_id OR
                  json_extract(message.payload_json, '$.delegatedCompletion') IS NOT NULL OR
                  json_extract(message.payload_json, '$.notification') IS NOT NULL
                )
            )
        `;if(n!==void 0)return(yield*readCommandPrompts(t,[n.run_id])).some(e=>e.type===`user_message`&&e.messageId===n.user_message_id&&isShownUserMessageItem(e))?n:void 0}),h=I(`ProjectionStore.commandTurnItems`)(function*(t,n,r){let i=yield*e`
        SELECT payload_json
        FROM orchestration_v2_projection_turn_items
          INDEXED BY orchestration_v2_projection_turn_items_failed_error_idx
        WHERE thread_id = ${t} AND type = 'error' AND status = 'failed'
      `.pipe(B(decodeRows(Q,t))),a=new Set(r);for(let e of n)(e.freshContext===!0||e.ordinal===1)&&a.add(e.id);let o=yield*readCommandPrompts(t,[...a]),s=/* @__PURE__ */ new Set,showPrompts=e=>{for(let t of e)t.type===`user_message`&&isShownUserMessageItem(t)&&s.add(t.messageId)};showPrompts(o);let c=n.filter(isModelSwitchCandidate).toSorted((e,t)=>dr(e,t)?-1:1);for(let e=0,n=1;e<c.length;e+=n,n*=2){let r=c.slice(e,e+n),i=r.filter(e=>!a.has(e.id));if(i.length>0){for(let e of i)a.add(e.id);let e=yield*readCommandPrompts(t,i.map(e=>e.id));showPrompts(e),o.push(...e)}if(r.some(e=>anchorsModelSwitch(e,s)))break}return[...i,...o].toSorted((e,t)=>e.ordinal-t.ordinal||(e.id<t.id?-1:+(e.id>t.id)))}),g=I(`ProjectionStore.readCanonicalProjection`)(function*(t,n,a,o){let s=(yield*e`
          SELECT payload_json
          FROM orchestration_v2_projection_threads
          WHERE thread_id = ${t}
          LIMIT 1
        `)[0];if(!s)return yield*new ProjectionStoreThreadNotFoundError({threadId:t});let c=n===void 0&&o?.recentCommandRuns!==void 0?yield*f(t,o.recentCommandRuns):null,l=c===null?null:X(c),u=n===void 0&&o?.stopRunIds!==void 0?yield*f(t,{keepRunIds:o.stopRunIds},!0):o?.runIds,m=(a===void 0||a.includes(`runs`))&&ea.every(e=>o?.[e]===void 0)?c:null,g=m!==null&&o?.recentCommandRuns?.omitOlderCompletedRuns===!0?yield*p(t):void 0,inRecentRuns=t=>l===null?e``:e`AND ${e.literal(t)} IN (SELECT value FROM json_each(${l}))`,recentRunIndex=t=>l===null?e``:e`INDEXED BY ${e.literal(`orchestration_v2_projection_${t}`)}`,_=n===void 0||a!==void 0&&!a.includes(`turnItems`)||m!==null?void 0:yield*d(t,n),v=a!==void 0&&!a.includes(`turnItems`)||m!==null||n===void 0&&matchesNothing(o?.turnItemRequestIds,o?.turnItemTypes,o?.turnItemStatuses,o?.turnItemRunIds,o?.turnItemNodeIds)?[]:n===void 0?o?.firstUserMessageItemForMessageId===void 0?yield*e`
                SELECT payload_json
                FROM orchestration_v2_projection_turn_items
                ${o?.turnItemTypes===void 0&&o?.turnItemStatuses===void 0&&o?.turnItemRunId===void 0&&o?.turnItemRunIds===void 0?e`WHERE ${turnItemMatch(t,o)}`:e`WHERE rowid IN (
                    SELECT rowid FROM orchestration_v2_projection_turn_items
                    WHERE ${turnItemMatch(t,o)}
                  )`}
                ORDER BY ordinal ASC, turn_item_id ASC
              `:yield*e`
                SELECT payload_json
                FROM orchestration_v2_projection_turn_items
                  INDEXED BY orchestration_v2_projection_turn_items_message_ordinal_idx
                WHERE thread_id = ${t}
                  AND type IN ('user_message', 'assistant_message')
                  AND json_valid(payload_json)
                  AND json_extract(payload_json, '$.messageId') = ${o.firstUserMessageItemForMessageId}
                  AND type = 'user_message'
                  ${turnItemPredicates(t,o)}
                ORDER BY ordinal ASC, turn_item_id ASC
                LIMIT 1
              `:yield*e`
                ${_.query}
                -- CROSS JOIN keeps the sorted IDs as the outer loop, so SQLite
                -- skips sorting again once the payloads are attached. Carry the
                -- rowid through selection to avoid a second string-key index lookup.
                SELECT item.payload_json, tail.turn_item_id AS work_last_id,
                  deferred.last_ordinal AS work_last_ordinal, deferred.item_count AS work_item_count
                FROM retained
                CROSS JOIN orchestration_v2_projection_turn_items AS item
                  ON item.rowid = retained.item_rowid
                LEFT JOIN deferred_work deferred ON deferred.run_id = item.run_id
                  AND deferred.first_ordinal = item.ordinal
                LEFT JOIN orchestration_v2_projection_turn_items tail
                  ON tail.turn_item_id = (
                    SELECT turn_item_id FROM orchestration_v2_projection_turn_items
                    WHERE thread_id = item.thread_id AND ordinal = deferred.last_ordinal
                    ORDER BY turn_item_id DESC LIMIT 1
                  )
                ORDER BY retained.ordinal ASC, retained.turn_item_id ASC
              `,y=(yield*decodeRows(Q,t)(v)).map((e,n)=>{let r=_?.turnDeferredWorkByAnchorId.get(String(e.id));if(r!==void 0)return{...e,deferredWork:r};let i=v[n];return i.work_last_id==null||i.work_item_count==null||i.work_last_ordinal==null?e:{...e,deferredWork:{cursor:encodeThreadHistoryCursor({snapshotSequence:0,sourceThreadId:t,sourceItemId:W.make(i.work_last_id),position:i.work_last_ordinal,inclusive:!0}),itemCount:i.work_item_count,lastOrdinal:i.work_last_ordinal}}}),cohortJson=e=>{if(n===void 0)return`[]`;let t=/* @__PURE__ */ new Set;for(let n of y){let r=nullableStringField(n,e);r!==null&&t.add(r)}return JSON.stringify([...t])},b=cohortJson(`runId`),x=n===void 0||a!==void 0&&a.every(e=>e===`runs`||e===`attempts`||e===`turnItems`)?cohortJson(`nodeId`):X((yield*e`
            WITH RECURSIVE retained(node_id) AS (
              SELECT value FROM json_each(${cohortJson(`nodeId`)})
              UNION
              SELECT node_id FROM orchestration_v2_projection_nodes AS live
                ${r}
              WHERE thread_id = ${t} AND status IN ('pending','starting','running','waiting')
                AND NOT ${todoListOfSettledRun(e`live`)}
              UNION
              SELECT root_node_id FROM orchestration_v2_projection_run_attempts
              WHERE thread_id = ${t} AND (
                status IN ('pending','starting','running','waiting')
                OR run_id IN (SELECT value FROM json_each(${b}))
                OR run_id = ${n.requiredRunId??null})
              UNION
              SELECT json_extract(payload_json, '$.rootNodeId') FROM orchestration_v2_projection_runs
                INDEXED BY orchestration_v2_projection_runs_thread_status_idx
              WHERE thread_id = ${t}
                AND status IN ('queued','preparing','starting','running','waiting')
              UNION
              SELECT json_extract(payload_json, '$.rootNodeId') FROM orchestration_v2_projection_runs
              WHERE run_id IN (SELECT value FROM json_each(${b}))
                AND +thread_id = ${t}
              ${n.requiredRunId===void 0?e``:e`UNION
              SELECT json_extract(payload_json, '$.rootNodeId') FROM orchestration_v2_projection_runs
              WHERE run_id = ${n.requiredRunId} AND +thread_id = ${t}`}
              UNION
              SELECT node_id FROM orchestration_v2_projection_runtime_requests
              WHERE thread_id = ${t} AND status IN ('pending','waiting')
              UNION
              SELECT parent_node_id FROM orchestration_v2_projection_subagents
              WHERE thread_id = ${t} AND status IN ('pending','starting','running','waiting')
              UNION
              SELECT node_id FROM orchestration_v2_projection_provider_turns
              WHERE thread_id = ${t} AND status IN ('starting','running','waiting')
              UNION
              SELECT parent.parent_node_id FROM orchestration_v2_projection_nodes AS parent
              INNER JOIN retained ON parent.node_id = retained.node_id
              WHERE parent.thread_id = ${t} AND parent.parent_node_id IS NOT NULL
            )
            -- Sort IDs before fetching bodies, so large payloads never enter
            -- SQLite's temporary sort. The node read restores this order by key.
            SELECT retained.node_id
            FROM retained
            LEFT JOIN orchestration_v2_projection_nodes AS node
              ON node.node_id = retained.node_id AND node.thread_id = ${t}
            WHERE retained.node_id IS NOT NULL
            ORDER BY COALESCE(node.started_at, ''), retained.node_id ASC
          `).map(e=>e.node_id)),S=cohortJson(`providerThreadId`),C=cohortJson(`providerTurnId`),ee=cohortJson(`messageId`),te=cohortJson(`planId`),ne=cohortJson(`checkpointId`),re=cohortJson(`contextHandoffId`),ie=e`status IN ('pending','running','waiting')
          ${re===`[]`?e``:e`OR json_extract(payload_json, '$.contextHandoffId') IN
                  (SELECT value FROM json_each(${re}))`}`,[w]=n===void 0||a!==void 0&&!a.some(e=>e===`plans`||e===`runs`||e===`providerThreads`)?[]:yield*e`
                WITH latest_owner AS MATERIALIZED (
                  SELECT plan.plan_id, owner.run_id, owner.provider_thread_id
                  FROM orchestration_v2_projection_plans AS plan
                  INNER JOIN orchestration_v2_projection_runs AS owner
                    ON owner.thread_id = plan.thread_id AND owner.run_id = plan.run_id
                  WHERE plan.thread_id = ${t}
                    AND plan.kind = 'todo_list' AND plan.status <> 'superseded'
                  ORDER BY owner.ordinal DESC, plan.plan_id DESC
                  LIMIT 1
                )
                SELECT COALESCE(CASE WHEN EXISTS (
                  SELECT 1 FROM orchestration_v2_projection_plans
                  WHERE thread_id = ${t} AND run_id = owner.run_id
                    AND kind = 'todo_list' AND status <> 'superseded'
                    AND plan_id <> owner.plan_id
                ) THEN (
                  -- Plan UUIDs cannot order replacements within a run.
                  SELECT plan.plan_id
                  FROM orchestration_v2_projection_turn_items AS item
                  CROSS JOIN orchestration_v2_projection_plans AS plan
                    ON plan.plan_id = json_extract(item.payload_json, '$.planId')
                  WHERE item.run_id = owner.run_id AND item.thread_id = ${t}
                    AND item.type = 'todo_list'
                    AND plan.run_id = owner.run_id AND plan.thread_id = ${t}
                    AND plan.kind = 'todo_list' AND plan.status <> 'superseded'
                  ORDER BY item.ordinal DESC
                  LIMIT 1
                ) END, owner.plan_id) AS plan_id, owner.run_id, owner.provider_thread_id,
                (
                  SELECT MAX(plan_id) FROM orchestration_v2_projection_plans
                  WHERE thread_id = ${t} AND run_id = owner.run_id
                ) AS last_plan_id
                FROM latest_owner AS owner
              `,ae=yield*ja(s.payload_json),T=n?.pruneOffWindowMessages===!0&&(a===void 0||a.includes(`messages`)),[oe,se,ce,E,le,ue,O,de,k,fe,A,j,pe,M]=yield*D([a!==void 0&&!a.includes(`runs`)||n===void 0&&(matchesNothing(u)||matchesNothing(o?.runStatuses)&&o?.includeLatestRun!==!0&&o?.includeLatestExecutedRun!==!0&&o?.latestRunLimit===void 0)?U([]):n===void 0?e`
            SELECT payload_json
            FROM orchestration_v2_projection_runs
            WHERE ${threadColumn(o?.latestRunLimit===void 0&&o?.includeLatestExecutedRun!==!0&&(o?.runStatuses===void 0||o.includeLatestRun!==!0)?u??(o?.runForMessageId===void 0?void 0:[]):[])} = ${t}
              ${g===void 0?e``:e`AND (
                    status <> 'completed' OR ordinal >= ${g.keep_from_ordinal}
                    OR completed_at IS NULL OR completed_at > ${g.completed_at}
                    OR json_extract(payload_json, '$.startedAt') > ${g.started_at}
                    OR json_extract(payload_json, '$.freshContext') IS 1 OR ordinal = 1
                    OR run_id IN (SELECT value FROM json_each(${l}))
                  )`}
              ${u===void 0?e``:runIdsMatch(t,u,o?.includeRestartContinuations)}
              ${o?.runForMessageId===void 0?e``:e`AND run_id = (
                      SELECT run_id FROM orchestration_v2_projection_messages
                      WHERE +thread_id = ${t} AND message_id = ${o.runForMessageId}
                      LIMIT 1
                    )`}
              ${o?.scheduledRunMessageId===void 0?e``:e`AND json_valid(payload_json)
                    AND json_extract(payload_json, '$.userMessageId') GLOB 'scheduled-task-message:*'
                    AND json_extract(payload_json, '$.userMessageId') = ${o.scheduledRunMessageId}`}
              ${o?.latestRunLimit===void 0?o?.runStatuses===void 0?e`ORDER BY ordinal ASC`:o.includeLatestRun!==!0&&o.includeLatestExecutedRun!==!0?e`AND status IN (SELECT value FROM json_each(${X(o.runStatuses)}))
                    ORDER BY +ordinal ASC`:o.includeLatestExecutedRun===!0?e`AND run_id IN (
                      SELECT run_id FROM orchestration_v2_projection_runs
                      WHERE thread_id = ${t}
                        AND status IN (SELECT value FROM json_each(${X(o.runStatuses)}))
                      UNION
                      SELECT run_id FROM (
                        SELECT run_id FROM orchestration_v2_projection_runs
                        WHERE thread_id = ${t}
                          AND status <> 'queued'
                          AND NOT (
                            status = 'cancelled'
                            AND json_extract(payload_json, '$.startedAt') IS NULL
                          )
                        -- latestExecutedRun: the run that ended last (runRanAfter).
                        ORDER BY completed_at IS NULL DESC, completed_at DESC, ordinal DESC,
                          run_id DESC
                        LIMIT 1
                      )
                    )
                    ORDER BY ordinal ASC`:e`AND run_id IN (
                      SELECT run_id FROM orchestration_v2_projection_runs
                      WHERE thread_id = ${t}
                        AND status IN (SELECT value FROM json_each(${X(o.runStatuses)}))
                      UNION
                      SELECT run_id FROM (
                        SELECT run_id FROM orchestration_v2_projection_runs
                        WHERE thread_id = ${t}
                          AND (status <> 'cancelled' OR json_extract(payload_json, '$.startedAt') IS NOT NULL)
                        ORDER BY ordinal DESC
                        LIMIT 1
                      )
                    )
                    ORDER BY ordinal ASC`:e`AND run_id IN (
                      SELECT run_id FROM (
                        SELECT run_id FROM orchestration_v2_projection_runs
                        WHERE thread_id = ${t}
                        ORDER BY ordinal DESC
                        LIMIT ${o.latestRunLimit}
                      )
                      ${o.runStatuses===void 0?e``:e`UNION
                      SELECT run_id FROM orchestration_v2_projection_runs
                      WHERE thread_id = ${t}
                        AND status IN (SELECT value FROM json_each(${X(o.runStatuses)}))`}
                    )
                    ORDER BY ordinal ASC`}
              ${o?.scheduledRunMessageId===void 0?e``:e`LIMIT 1`}
          `:e`
            SELECT payload_json FROM orchestration_v2_projection_runs
            WHERE rowid IN (
              SELECT rowid FROM orchestration_v2_projection_runs
                INDEXED BY orchestration_v2_projection_runs_thread_status_idx
              WHERE thread_id = ${t}
                AND status IN ('queued','preparing','starting','running','waiting')
              UNION ALL
              SELECT rowid FROM orchestration_v2_projection_runs
              WHERE run_id IN (SELECT value FROM json_each(${b}))
                AND +thread_id = ${t}
              ${n.requiredRunId===void 0?e``:e`UNION ALL
              SELECT rowid FROM orchestration_v2_projection_runs
              WHERE run_id = ${n.requiredRunId} AND +thread_id = ${t}`}
              ${n.anchorItemId===void 0&&n.requiredRunId===void 0?e`UNION ALL
              SELECT rowid FROM orchestration_v2_projection_runs
              WHERE run_id = ${presentedShellRunId(e`${t}`)} AND +thread_id = ${t}`:e``}
              ${w?.run_id===void 0?e``:e`UNION ALL
              SELECT rowid FROM orchestration_v2_projection_runs
              WHERE run_id = ${w.run_id} AND +thread_id = ${t}`}
              ${w?.plan_id===void 0?e``:e`UNION ALL
              SELECT rowid FROM (
                SELECT rowid FROM orchestration_v2_projection_runs
                WHERE thread_id = ${t}
                  AND provider_thread_id IS NOT NULL
                  AND json_extract(payload_json, '$.startedAt') IS NOT NULL
                ORDER BY ordinal DESC
                LIMIT 1
              )`}
            )
            ORDER BY ordinal ASC
          `,a!==void 0&&!a.includes(`attempts`)||n===void 0&&matchesNothing(o?.attemptIds)?U([]):n===void 0?e`
            SELECT payload_json
            FROM orchestration_v2_projection_run_attempts
            WHERE ${threadColumn(o?.attemptIds)} = ${t}
              ${o?.attemptIds===void 0?e``:e`AND attempt_id IN (SELECT value FROM json_each(${X(o.attemptIds)}))`}
              ${o?.archiveWorkOnly?e`AND run_id IN (
                      SELECT run_id FROM orchestration_v2_projection_runs
                      WHERE thread_id = ${t} AND status IN ('queued', 'preparing')
                    ) AND status IN ('pending', 'running')`:e``}
              ${o?.stopRunIds===void 0||u===void 0?e``:e`AND run_id IN (SELECT value FROM json_each(${X(u)}))`}
              ${inRecentRuns(`run_id`)}
            ORDER BY run_id ASC, attempt_ordinal ASC
          `:e`
            SELECT payload_json FROM orchestration_v2_projection_run_attempts
            WHERE thread_id = ${t}
              AND (status IN ('pending','starting','running','waiting')
                OR run_id IN (SELECT value FROM json_each(${b})))
            ORDER BY run_id ASC, attempt_ordinal ASC
          `,a!==void 0&&!a.includes(`nodes`)||n===void 0&&matchesNothing(o?.nodeIds)?U([]):n===void 0?e`
            SELECT payload_json
            FROM orchestration_v2_projection_nodes AS node
              ${o?.archiveWorkOnly?r:e``}
            WHERE ${o?.omitSettledLeafNodes===!0?e`node.rowid IN (
                    SELECT rowid FROM orchestration_v2_projection_nodes
                      ${recentRunIndex(`nodes_thread_run_idx`)}
                    WHERE thread_id = ${t}
                      ${o.nodeRunId===void 0?e``:e`AND run_id = ${o.nodeRunId}`}
                      AND (kind IN ('tool_call', 'assistant_message', 'reasoning')
                        AND status IN ('completed', 'interrupted', 'failed', 'cancelled', 'rolled_back')
                        AND run_id IS NOT NULL) = 0
                      ${inRecentRuns(`run_id`)}
                    ${o.omitSettledSubagentRecords===!0?e`EXCEPT
                    SELECT settled_node.rowid
                    FROM orchestration_v2_projection_subagents AS settled
                      INDEXED BY orchestration_v2_projection_subagents_thread_idx
                    CROSS JOIN orchestration_v2_projection_nodes AS settled_node
                      ON settled_node.node_id = settled.subagent_id
                    WHERE settled.thread_id = ${t}
                      AND settled.rowid NOT IN (${unsettledSubagentRowids(t)})`:e``}
                    UNION ALL
                    SELECT rowid FROM orchestration_v2_projection_nodes
                    WHERE thread_id = ${t}
                      ${o.nodeRunId===void 0?e``:e`AND run_id = ${o.nodeRunId}`}
                      AND run_id IN (
                        SELECT run_id FROM orchestration_v2_projection_runs
                        WHERE thread_id = ${t}
                          AND status IN ('preparing', 'queued', 'starting', 'running', 'waiting')
                      )
                      AND kind IN ('tool_call', 'assistant_message', 'reasoning')
                      AND status IN ('completed', 'interrupted', 'failed', 'cancelled', 'rolled_back')
                  )`:e`${threadColumn(o?.nodeIds,`node.thread_id`)} = ${t}
                    ${inRecentRuns(`node.run_id`)}`}
              ${o?.nodeIds===void 0?e``:e`AND node.node_id IN (SELECT value FROM json_each(${X(o.nodeIds)}))`}
              ${o?.archiveWorkOnly?e`AND node.status IN ('pending', 'starting', 'running', 'waiting')`:e``}
              ${o?.nodeRunId===void 0||o.omitSettledLeafNodes===!0?e``:e`AND node.run_id = ${o.nodeRunId}`}
            ORDER BY COALESCE(node.started_at, ''), node.node_id ASC
              `:e`
            -- Keep retained IDs outermost so SQLite looks up each node by its
            -- primary key instead of scanning every historical node in the thread.
            SELECT node.payload_json, retained.key AS position
            FROM json_each(${x}) AS retained
            CROSS JOIN orchestration_v2_projection_nodes AS node
              ON node.node_id = retained.value
            WHERE node.thread_id = ${t}
          `.pipe(N(e=>e.toSorted((e,t)=>e.position-t.position))),a!==void 0&&!a.includes(`subagents`)||n===void 0&&matchesNothing(o?.subagentIds,o?.subagentRunIds,o?.subagentStatuses,o?.subagentChildThreadIds)?U([]):n===void 0?e`
            SELECT payload_json
            FROM orchestration_v2_projection_subagents AS subagent
            WHERE ${threadColumn(o?.subagentIds??o?.subagentChildThreadIds)} = ${t}
              ${o?.subagentStatuses===void 0?e``:e`AND status IN (SELECT value FROM json_each(${X(o.subagentStatuses)}))`}
              ${o?.subagentIds===void 0?e``:e`AND subagent_id IN (SELECT value FROM json_each(${X(o.subagentIds)}))`}
              ${o?.subagentChildThreadIds===void 0?e``:e`AND child_thread_id IN (SELECT value FROM json_each(${X(o.subagentChildThreadIds)}))`}
              ${o?.subagentRunIds===void 0?e``:e`AND run_id IN (SELECT value FROM json_each(${X(o.subagentRunIds)}))`}
              ${o?.omitSettledSubagents===!0?e`AND subagent.rowid IN (${unsettledSubagentRowids(t)})`:o?.omitSettledSubagents===void 0?e``:e`AND (
                      subagent_id IN (SELECT value FROM json_each(${X(o.omitSettledSubagents.except)}))
                      OR NOT ${settledSubagent(e`subagent`)}
                    )`}
              ${o?.archiveWorkOnly?e`AND origin = 'app_owned'`:e``}
            ORDER BY COALESCE(started_at, ''), subagent_id ASC
          `:e`
            SELECT payload_json FROM orchestration_v2_projection_subagents
            -- Skip the parent node probes entirely on threads without tasks.
            WHERE EXISTS (
              SELECT 1 FROM orchestration_v2_projection_subagents WHERE thread_id = ${t}
            ) AND rowid IN (
              -- Covering indexes let us skip the prompts of unrelated tasks.
              SELECT rowid FROM orchestration_v2_projection_subagents
              WHERE thread_id = ${t}
                AND status IN ('pending','starting','running','waiting','idle')
              UNION ALL
              SELECT rowid FROM orchestration_v2_projection_subagents
              WHERE thread_id = ${t}
                AND run_id IN (SELECT value FROM json_each(${b}))
              UNION ALL
              SELECT rowid FROM orchestration_v2_projection_subagents
              WHERE parent_node_id IN (SELECT value FROM json_each(${x}))
            )
              -- Unary + keeps the thread check on the selected rows instead of the whole thread.
              AND +thread_id = ${t}
            ORDER BY COALESCE(started_at, ''), subagent_id ASC
          `,a!==void 0&&!a.includes(`providerSessions`)?U([]):e`
            SELECT sessions.payload_json
            FROM orchestration_v2_projection_provider_sessions AS sessions
            INNER JOIN orchestration_v2_projection_provider_session_bindings AS bindings
              ON bindings.provider_session_id = sessions.provider_session_id
            WHERE bindings.thread_id = ${t}
            ${n===void 0?e``:e`AND (
                  sessions.status IN ('starting','running','waiting')
                  OR sessions.provider_session_id IN (
                    SELECT threads.provider_session_id
                    FROM json_each(${S}) AS wanted
                    CROSS JOIN orchestration_v2_projection_provider_threads AS threads
                      ON threads.provider_thread_id = wanted.value
                  )
                )`}
            ORDER BY sessions.updated_at ASC, sessions.provider_session_id ASC
          `,a!==void 0&&!a.includes(`providerThreads`)||n===void 0&&matchesNothing(o?.providerThreadIds)?U([]):n===void 0?o?.providerThreadsWithPendingBackgroundTasksOnly===!0?e`
            SELECT pt.payload_json
            FROM (
              SELECT rowid FROM orchestration_v2_projection_provider_threads
                INDEXED BY orchestration_v2_projection_provider_threads_pending_tasks_idx
              WHERE thread_id = ${t}
                AND ${i}
              UNION
              SELECT rowid FROM orchestration_v2_projection_provider_threads
                INDEXED BY orchestration_v2_projection_provider_threads_owner_idx
              WHERE owner_node_id IN (${nodesOwningProviderThreads(t)})
                AND ${i}
              UNION
              SELECT rowid FROM orchestration_v2_projection_provider_threads
              WHERE provider_thread_id IN (
                SELECT provider_thread_id
                FROM orchestration_v2_projection_subagents
                WHERE ${o.omitSettledSubagentRecords===!0?e`rowid IN (${unsettledSubagentRowids(t)})`:e`thread_id = ${t}`}
                  AND provider_thread_id IS NOT NULL
              )
                AND ${i}
              ${o.omitSettledSubagentRecords===!0?e`UNION
              SELECT rowid FROM orchestration_v2_projection_provider_threads AS shared
                INDEXED BY orchestration_v2_projection_provider_threads_session_idx
              WHERE provider_session_id IN (
                  SELECT provider_session_id
                  FROM orchestration_v2_projection_provider_session_bindings
                  WHERE thread_id = ${t}
                )
                AND EXISTS (
                  SELECT 1 FROM orchestration_v2_projection_subagents AS owner
                  WHERE owner.provider_thread_id = shared.provider_thread_id
                    AND owner.thread_id = ${t}
                )
                AND CASE WHEN json_valid(shared.payload_json)
                  THEN json_array_length(shared.payload_json, '$.pendingBackgroundTasks') > 0
                  ELSE 0 END`:e``}
            ) AS matched
            CROSS JOIN orchestration_v2_projection_provider_threads AS pt
              ON pt.rowid = matched.rowid
            ${o.providerThreadIds===void 0?e``:e`WHERE pt.provider_thread_id IN (SELECT value FROM json_each(${X(o.providerThreadIds)}))`}
            ORDER BY COALESCE(pt.first_run_ordinal, 0), pt.provider_thread_id ASC
          `:e`
            SELECT payload_json
            FROM orchestration_v2_projection_provider_threads
            WHERE ${o?.omitSettledSubagentRecords===!0?e`rowid IN (
              SELECT rowid FROM orchestration_v2_projection_provider_threads
              WHERE thread_id = ${t}
              UNION
              SELECT rowid FROM orchestration_v2_projection_provider_threads
                INDEXED BY orchestration_v2_projection_provider_threads_owner_idx
              WHERE owner_node_id IN (${nodesOwningProviderThreads(t)})
              UNION
              SELECT rowid FROM orchestration_v2_projection_provider_threads
              WHERE provider_thread_id IN (
                SELECT provider_thread_id
                FROM orchestration_v2_projection_subagents
                WHERE rowid IN (${unsettledSubagentRowids(t)})
                  AND provider_thread_id IS NOT NULL
              )
              UNION
              SELECT rowid FROM orchestration_v2_projection_provider_threads AS shared
                INDEXED BY orchestration_v2_projection_provider_threads_session_idx
              WHERE provider_session_id IN (
                  SELECT provider_session_id
                  FROM orchestration_v2_projection_provider_session_bindings
                  WHERE thread_id = ${t}
                )
                AND EXISTS (
                  SELECT 1 FROM orchestration_v2_projection_subagents AS owner
                  WHERE owner.provider_thread_id = shared.provider_thread_id
                    AND owner.thread_id = ${t}
                )
            )`:e`(thread_id = ${t}
               OR owner_node_id IN (${nodesOwningProviderThreads(t)})
               OR provider_thread_id IN (
                 SELECT provider_thread_id
                 FROM orchestration_v2_projection_subagents
                 WHERE thread_id = ${t}
                   AND provider_thread_id IS NOT NULL
               ))`}
              ${o?.providerThreadIds===void 0?e``:e`AND provider_thread_id IN (SELECT value FROM json_each(${X(o.providerThreadIds)}))`}
            ORDER BY COALESCE(first_run_ordinal, 0), provider_thread_id ASC
          `:e`
            SELECT payload_json FROM orchestration_v2_projection_provider_threads
            WHERE (thread_id = ${t} AND status = 'active')
              OR provider_thread_id IN (SELECT value FROM json_each(${S}))
              -- A mostly NULL owner index can make SQLite scan all provider threads for this OR.
              OR rowid IN (
                SELECT rowid FROM orchestration_v2_projection_provider_threads
                WHERE owner_node_id IN (SELECT value FROM json_each(${x}))
              )
              OR (thread_id = ${t}
                AND provider_thread_id = ${w?.provider_thread_id??null})
            ORDER BY COALESCE(first_run_ordinal, 0), provider_thread_id ASC
          `,a!==void 0&&!a.includes(`providerTurns`)||n===void 0&&matchesNothing(o?.providerTurnIds,o?.providerTurnAttemptIds,o?.providerTurnThreadIds)?U([]):n===void 0?e`
            SELECT payload_json
            FROM orchestration_v2_projection_provider_turns
            WHERE ${threadColumn(o?.providerTurnIds??o?.providerTurnAttemptIds??(l===null&&o?.providerTurnAttemptId===void 0?void 0:[]))} = ${t}
              ${o?.providerTurnIds===void 0?e``:e`AND provider_turn_id IN (SELECT value FROM json_each(${X(o.providerTurnIds)}))`}
              ${l===null?e``:e`AND run_attempt_id IN (
                      SELECT attempt_id FROM orchestration_v2_projection_run_attempts
                      WHERE thread_id = ${t} ${inRecentRuns(`run_id`)})`}
              ${o?.providerTurnAttemptIds===void 0?e``:e`AND run_attempt_id IN (SELECT value FROM json_each(${X(o.providerTurnAttemptIds)}))`}
              ${o?.providerTurnAttemptId===void 0?e``:e`AND run_attempt_id IS ${o.providerTurnAttemptId}`}
              ${o?.providerTurnThreadIds===void 0?e``:e`AND provider_thread_id IN (SELECT value FROM json_each(${X(o.providerTurnThreadIds)}))`}
              ${o?.runningProviderTurnsOnly===!0?e`AND status = 'running'`:e``}
              ${o?.latestProviderTurnUsageOnly===!0?e`AND json_extract(payload_json, '$.tokenUsage') IS NOT NULL
            ORDER BY julianday(json_extract(payload_json, '$.tokenUsage.updatedAt')) DESC,
              provider_thread_id ASC, ordinal ASC
            LIMIT 1`:o?.latestProviderTurnOnly===!0?e`ORDER BY ordinal DESC LIMIT 1`:e`ORDER BY provider_thread_id ASC, ordinal ASC`}
          `:e`
            SELECT payload_json FROM orchestration_v2_projection_provider_turns
            WHERE thread_id = ${t}
              AND (status IN ('starting','running','waiting')
                OR provider_turn_id IN (SELECT value FROM json_each(${C}))
                OR node_id IN (SELECT value FROM json_each(${x})))
            ORDER BY provider_thread_id ASC, ordinal ASC
          `,a!==void 0&&!a.includes(`runtimeRequests`)||n===void 0&&matchesNothing(o?.runtimeRequestStatuses)?U([]):n===void 0?e`
            SELECT payload_json
            FROM orchestration_v2_projection_runtime_requests
            WHERE thread_id = ${t}
              ${o?.runtimeRequestStatuses===void 0?e``:e`AND status IN (SELECT value FROM json_each(${X(o.runtimeRequestStatuses)}))`}
            ORDER BY created_at ASC, runtime_request_id ASC
          `:e`
            SELECT payload_json FROM orchestration_v2_projection_runtime_requests
            WHERE thread_id = ${t}
              AND (status IN ('pending','waiting')
                OR node_id IN (SELECT value FROM json_each(${x}))
                OR provider_turn_id IN (SELECT value FROM json_each(${C})))
            ORDER BY created_at ASC, runtime_request_id ASC
          `,a!==void 0&&!a.includes(`messages`)||T||n===void 0&&matchesNothing(o?.messageIds,o?.messageRoles,o?.messageRunIds)?U([]):n===void 0?e`
                SELECT payload_json FROM orchestration_v2_projection_messages
                ${o?.messageRunIds===void 0?recentRunIndex(`messages_run_idx`):e`INDEXED BY orchestration_v2_projection_messages_run_idx`}
                WHERE ${l===null?threadColumn(o?.messageIds):e.literal(`thread_id`)} = ${t}
                  ${inRecentRuns(`run_id`)}
                  ${o?.messageIds===void 0?e``:e`AND message_id IN (SELECT value FROM json_each(${X(o.messageIds)}))`}
                  ${o?.messageRoles===void 0?e``:e`AND role IN (SELECT value FROM json_each(${X(o.messageRoles)}))`}
                  ${o?.monitorNotificationsOnly===!0?e`AND json_extract(payload_json, '$.notification.source.kind') = 'monitor'`:e``}
                  ${o?.delegatedTaskMessagesOnly===!0?e`AND ${e.literal(Or)}`:e``}
                  ${o?.messageRunIds===void 0?e``:e`AND run_id IN (SELECT value FROM json_each(${X(o.messageRunIds)}))`}
                ${o?.recentMessageLimit===void 0?e`ORDER BY created_at ASC, message_id ASC`:e`ORDER BY created_at DESC, message_id DESC LIMIT ${o.recentMessageLimit}`}
              `.pipe(N(e=>o?.recentMessageLimit===void 0?e:e.toReversed())):e`
                -- Look the window's messages up by key and the live runs' by run. One filter
                -- over the thread reads every message the thread ever had.
                SELECT payload_json FROM (
                  SELECT message.payload_json, message.created_at, message.message_id
                  FROM json_each(${ee}) AS wanted
                  CROSS JOIN orchestration_v2_projection_messages AS message
                    ON message.message_id = wanted.value
                  WHERE message.thread_id = ${t}
                  UNION
                  SELECT message.payload_json, message.created_at, message.message_id
                  FROM orchestration_v2_projection_runs AS run
                  CROSS JOIN orchestration_v2_projection_messages AS message
                    ON message.run_id = run.run_id
                  WHERE run.thread_id = ${t}
                    AND run.status IN ('queued', 'preparing', 'starting', 'running', 'waiting')
                    AND message.thread_id = ${t}
                )
                ORDER BY created_at ASC, message_id ASC
              `,a!==void 0&&!a.includes(`plans`)?U([]):n===void 0?e`
                SELECT payload_json FROM orchestration_v2_projection_plans
                WHERE thread_id = ${t} ORDER BY plan_id ASC
              `:e`
                SELECT payload_json FROM orchestration_v2_projection_plans AS plan
                WHERE plan.thread_id = ${t}
                  AND (
                    (plan.status = 'active' AND NOT ${todoListOfSettledRun(e`plan`)})
                    OR plan.plan_id = ${w?.plan_id??null}
                    OR plan.plan_id IN (
                      SELECT value FROM json_each(${te})
                    )
                  )
                -- Keep the selected artifact last within its run for equal-run consumers.
                ORDER BY CASE WHEN plan_id = ${w?.plan_id??null}
                  THEN ${w?.last_plan_id??null} ELSE plan_id END ASC,
                  plan_id = ${w?.plan_id??null} ASC
              `,a!==void 0&&!a.includes(`checkpointScopes`)?U([]):n===void 0?e`
            SELECT payload_json
            FROM orchestration_v2_projection_checkpoint_scopes
            WHERE thread_id = ${t}
            ORDER BY ordinal_within_parent ASC, scope_id ASC
          `:e`
            SELECT payload_json FROM orchestration_v2_projection_checkpoint_scopes
            WHERE thread_id = ${t}
              AND (run_id IN (SELECT value FROM json_each(${b}))
                OR node_id IN (SELECT value FROM json_each(${x}))
                -- A repository scope names the run that first used it; every later run's
                -- checkpoints still need its label.
                OR kind = 'manual')
            ORDER BY ordinal_within_parent ASC, scope_id ASC
          `,a!==void 0&&!a.includes(`checkpoints`)||n===void 0&&matchesNothing(o?.checkpointIds)?U([]):n===void 0?e`
            SELECT payload_json
            FROM orchestration_v2_projection_checkpoints
            WHERE ${threadColumn(o?.checkpointIds)} = ${t}
              ${o?.checkpointIds===void 0?e``:e`AND checkpoint_id IN (SELECT value FROM json_each(${X(o.checkpointIds)}))`}
            ORDER BY scope_id ASC, ordinal_within_scope ASC
          `:e`
            SELECT payload_json FROM orchestration_v2_projection_checkpoints
            WHERE thread_id = ${t}
              AND (status IN ('pending','capturing')
                OR (run_id IS NULL AND ordinal_within_scope = 0 AND status = 'ready')
                -- The diff of the last finished turn stays in reach while a long run is at work.
                OR checkpoint_id = (
                  SELECT checkpoint_id FROM orchestration_v2_projection_checkpoints
                  WHERE thread_id = ${t} AND status = 'ready'
                    AND app_run_ordinal IS NOT NULL
                  ORDER BY app_run_ordinal DESC LIMIT 1
                )
                OR checkpoint_id IN (SELECT value FROM json_each(${ne}))
                OR run_id IN (SELECT value FROM json_each(${b}))
                OR node_id IN (SELECT value FROM json_each(${x})))
            ORDER BY scope_id ASC, ordinal_within_scope ASC
          `,a!==void 0&&!a.includes(`contextHandoffs`)?U([]):n===void 0?e`
                SELECT payload_json FROM orchestration_v2_projection_context_handoffs
                WHERE thread_id = ${t} ORDER BY rowid ASC
              `:e`
                -- Megabytes on a long thread, and projectContextHandoffForWire drops them.
                SELECT json_replace(
                  json_remove(payload_json, '$.history', '$.delivery.omittedItemIds', '$.delivery.runId'),
                  '$.delivery.itemIds', json('[]')
                ) AS payload_json
                FROM orchestration_v2_projection_context_handoffs AS handoff
                WHERE handoff.thread_id = ${t}
                  AND (
                    handoff.status IN ('pending', 'ready')
                    OR handoff.context_handoff_id IN (
                      SELECT value FROM json_each(${re})
                    )
                  )
                ORDER BY rowid ASC
              `,a!==void 0&&!a.includes(`contextTransfers`)||n===void 0&&matchesNothing(o?.contextTransferStatuses)?U([]):n===void 0?e`
            SELECT payload_json
            FROM orchestration_v2_projection_context_transfers
            WHERE ${o?.contextTransferStatuses===void 0?e`(source_thread_id = ${t} OR target_thread_id = ${t})`:e`rowid IN (
                    SELECT rowid FROM orchestration_v2_projection_context_transfers
                    WHERE source_thread_id = ${t}
                      AND status IN (SELECT value FROM json_each(${X(o.contextTransferStatuses)}))
                    UNION
                    SELECT rowid FROM orchestration_v2_projection_context_transfers
                    WHERE target_thread_id = ${t}
                      AND status IN (SELECT value FROM json_each(${X(o.contextTransferStatuses)}))
                  )`}
            ORDER BY rowid ASC
          `:e`
            SELECT payload_json FROM orchestration_v2_projection_context_transfers
            WHERE rowid IN (
              SELECT rowid FROM orchestration_v2_projection_context_transfers
              WHERE source_thread_id = ${t} AND (${ie})
              UNION ALL
              SELECT rowid FROM orchestration_v2_projection_context_transfers
              WHERE target_thread_id = ${t} AND (${ie})
              UNION ALL
              SELECT rowid FROM orchestration_v2_projection_context_transfers
              WHERE target_run_id IN (SELECT value FROM json_each(${b}))
            )
              -- Check the endpoints after the run lookup so it uses the target run index.
              AND ${t} IN (source_thread_id, target_thread_id)
            ORDER BY rowid ASC
          `]),[me,he,ge,_e,P,F,ve,I,ye,be,xe,Se,Ce,we]=yield*D([decodeRows(Z,t)(oe),decodeRows(Ma,t)(se),decodeRows(Na,t)(ce),decodeRows(Pa,t)(E),decodeRows(Fa,t)(le),decodeRows(Ia,t)(ue),decodeRows(La,t)(O),decodeRows(Ra,t)(de),decodeRows(za,t)(k),decodeRows(Ba,t)(fe),decodeRows(Ha,t)(A),decodeRows(Ua,t)(j),decodeRows(Wa,t)(pe),decodeRows(Ga,t)(M)]),Te=ye;if(T){let n=/* @__PURE__ */ new Set;for(let e of y)`messageId`in e&&n.add(e.messageId);let r=/* @__PURE__ */ new Set,i=[],a=/* @__PURE__ */ new Set,o;for(let e of me)r.add(e.id),n.add(e.userMessageId),e.delegatedCompletion?.delivery?.messageId!==void 0&&n.add(e.delegatedCompletion.delivery.messageId),(o===void 0||e.ordinal>o.ordinal)&&(o=e),(e.status===`queued`||e.status===`preparing`||e.status===`starting`||e.status===`running`||e.status===`waiting`)&&(i.push(e.id),a.add(e.id));o!==void 0&&a.add(o.id);let s=/* @__PURE__ */ new Set;for(let e of F)for(let t of e.pendingBackgroundTasks??[])t.runId!==void 0&&(a.add(t.runId),r.has(t.runId)||s.add(t.runId));for(let e of Se)e.runId!==null&&(a.add(e.runId),r.has(e.runId)||s.add(e.runId));for(let e of Ce)e.summaryMessageId!==null&&n.add(e.summaryMessageId);let c=[];n.size>0&&c.push(e`
                  SELECT message.payload_json, message.created_at, message.message_id
                  FROM json_each(${X([...n])}) AS wanted
                  CROSS JOIN orchestration_v2_projection_messages AS message
                    ON message.message_id = wanted.value
                  WHERE message.thread_id = ${t}
                `),s.size>0&&c.push(e`
                  SELECT message.payload_json, message.created_at, message.message_id
                  FROM json_each(${X([...s])}) AS extra_run
                  CROSS JOIN orchestration_v2_projection_runs AS run
                    ON run.run_id = extra_run.value
                  CROSS JOIN orchestration_v2_projection_messages AS message
                    ON message.message_id = json_extract(run.payload_json, '$.userMessageId')
                  WHERE run.thread_id = ${t}
                    AND message.thread_id = ${t}
                `),i.length>0&&c.push(e`
                  SELECT message.payload_json, message.created_at, message.message_id
                  FROM json_each(${X(i)}) AS active_run
                  CROSS JOIN orchestration_v2_projection_messages AS message
                    INDEXED BY orchestration_v2_projection_messages_run_idx
                    ON message.run_id = active_run.value
                  WHERE message.thread_id = ${t}
                    AND (message.role = 'user' OR message.streaming = 1)
                `),c.push(e`
                SELECT payload_json, created_at, message_id FROM (
                  SELECT message.payload_json, message.created_at, message.message_id
                  FROM orchestration_v2_projection_messages AS message
                    INDEXED BY orchestration_v2_projection_messages_latest_user_idx
                  WHERE message.thread_id = ${t}
                    AND message.role = 'user'
                  ORDER BY message.updated_at DESC, message.message_id DESC
                  LIMIT 1
                )
              `),$t(ae)&&c.push(e`
                  SELECT payload_json, created_at, message_id FROM (
                    SELECT message.payload_json, message.created_at, message.message_id
                    FROM orchestration_v2_projection_messages AS message
                      INDEXED BY orchestration_v2_projection_messages_thread_created_idx
                    WHERE message.thread_id = ${t}
                      AND message.role = 'user'
                    ORDER BY message.created_at ASC, message.message_id ASC
                    LIMIT 1
                  )
                `),a.size>0&&c.push(e`
                  SELECT message.payload_json, message.created_at, message.message_id
                  FROM json_each(${X([...a])}) AS target_run
                  CROSS JOIN orchestration_v2_projection_messages AS message
                    ON message.message_id = (
                      SELECT candidate.message_id
                      FROM orchestration_v2_projection_messages AS candidate
                        INDEXED BY orchestration_v2_projection_messages_run_idx
                      WHERE candidate.run_id = target_run.value
                        AND candidate.thread_id = ${t}
                        AND candidate.role = 'assistant'
                        AND candidate.streaming = 0
                      ORDER BY candidate.created_at DESC, candidate.message_id DESC
                      LIMIT 1
                    )
                  WHERE message.thread_id = ${t}
                `);let l=c.reduce((t,n)=>e`${t} UNION ${n}`),u=yield*e`
                SELECT payload_json FROM (${l})
                ORDER BY created_at ASC, message_id ASC
              `;Te=yield*decodeRows(za,t)(u)}let L=m===null||a!==void 0&&!a.includes(`turnItems`)?y:yield*h(t,me,m),Ee=/* @__PURE__ */ new Map,De=Te.every(e=>e.role===`user`),loadsEveryItemOf=e=>n===void 0&&m===null&&(a===void 0||a.includes(`turnItems`))&&o?.turnItemRequestIds===void 0&&o?.turnItemStatuses===void 0&&o?.turnItemRunId===void 0&&o?.turnItemRunIds===void 0&&o?.turnItemNodeIds===void 0&&o?.firstUserMessageItemForMessageId===void 0&&(o?.turnItemTypes===void 0||o.turnItemTypes.includes(e));if(a!==void 0&&a.includes(`messages`)&&Te.length>1&&!(loadsEveryItemOf(`user_message`)&&(De||loadsEveryItemOf(`assistant_message`)))){let n=o?.messageIds===void 0&&o?.messageRunIds===void 0&&(o?.messageRoles===void 0||o.messageRoles.includes(`user`)&&o.messageRoles.includes(`assistant`))?void 0:Te.map(e=>e.id),r=yield*e`
            SELECT json_extract(payload_json, '$.messageId') AS message_id, MIN(ordinal) AS ordinal
            FROM orchestration_v2_projection_turn_items
            WHERE thread_id = ${t} AND type IN ('user_message', 'assistant_message')
              AND json_valid(payload_json)
              ${n===void 0?e``:e`AND json_extract(payload_json, '$.messageId') IN (SELECT value FROM json_each(${X(n)}))`}
            GROUP BY json_extract(payload_json, '$.messageId')
          `;for(let e of r)Ee.set(e.message_id,e.ordinal)}return{thread:ae,runs:me,attempts:he,nodes:ge,subagents:_e,providerSessions:P,providerThreads:F,providerTurns:ve,runtimeRequests:I,messages:sortMessagesByTurnItemOrder(Te,L,Ee),plans:be,turnItems:L,checkpointScopes:xe,checkpoints:Se,contextHandoffs:Ce,contextTransfers:we,visibleTurnItems:[],updatedAt:ae.updatedAt}},(e,t,n,r,i)=>e.pipe(C(e=>$(e)?e:new ProjectionStoreReadError({threadId:t,cause:e})))),_=I(`ProjectionStore.readProjection`)(function*(t,n,r){let i=r?.suppressLocal===!0||r?.historyAnchor!==void 0&&r.historyAnchor.threadId!==t?{...r,rowLimit:0,anchorItemId:void 0}:r,a=yield*g(t,i,r!==void 0&&n.size>0?[`runs`,`attempts`,`turnItems`]:void 0),o=inheritedRunFork(a.thread);if(o===null||n.has(o.threadId)||r?.userTurnLimit!==void 0&&i!==void 0&&i.rowLimit>0&&a.turnItems.length>=i.rowLimit&&!a.turnItems.some(isThreadHistoryUserTurn))return withLocalVisibleTurnItems(a);let s=activeLocalTurnItems(a),c=s.filter(e=>isThreadHistoryUserTurn(e.item)).length;if(r?.userTurnLimit!==void 0&&r.historyAnchor===void 0&&n.size===0&&c>0&&s.length>Y.maxTurnItems)return{...a,visibleTurnItems:s};let l=yield*ye(t),u;if(r!==void 0){let n=r.historyAnchor,i=n?.threadId===o.threadId,a=(yield*e`
                  WITH fork_run AS (
                    SELECT ordinal
                    FROM orchestration_v2_projection_runs
                    WHERE thread_id = ${o.threadId}
                      AND run_id = ${o.runId}
                    LIMIT 1
                  ), fork_boundary AS (
                    SELECT (
                      SELECT item.ordinal
                      FROM orchestration_v2_projection_turn_items AS item
                      WHERE item.run_id = run.run_id
                      ORDER BY item.ordinal DESC
                      LIMIT 1
                    ) AS ordinal
                    FROM orchestration_v2_projection_runs AS run
                    WHERE run.thread_id = ${o.threadId}
                      AND run.ordinal <= (SELECT ordinal FROM fork_run)
                      AND EXISTS (
                        SELECT 1
                        FROM orchestration_v2_projection_turn_items AS item
                        WHERE item.run_id = run.run_id
                        LIMIT 1
                      )
                    ORDER BY run.ordinal DESC
                    LIMIT 1
                  ), effective_boundary AS (
                    SELECT COALESCE(
                      (SELECT ordinal FROM fork_boundary),
                      (
                        SELECT ordinal
                        FROM orchestration_v2_projection_turn_items
                        WHERE thread_id = ${o.threadId}
                          AND run_id IS NULL
                          AND json_extract(payload_json, '$.historyOrigin') = 'v1_import'
                        ORDER BY ordinal DESC, turn_item_id DESC
                        LIMIT 1
                      ),
                      -1
                    ) AS ordinal
                  )
                  SELECT turn_item_id
                  FROM orchestration_v2_projection_turn_items
                  WHERE thread_id = ${o.threadId}
                    AND ordinal <= COALESCE(
                      (SELECT ordinal FROM effective_boundary),
                      -1
                    )
                    AND (
                      ${+!!i} = 0
                      OR ordinal <= COALESCE(
                        (SELECT ordinal FROM orchestration_v2_projection_turn_items
                         WHERE thread_id = ${o.threadId}
                           AND turn_item_id = ${n?.itemId??null}
                         LIMIT 1),
                        (SELECT ordinal FROM effective_boundary),
                        -1
                      )
                    )
                  ORDER BY ordinal DESC, turn_item_id DESC
                  LIMIT 1
                `)[0]?.turn_item_id,s=n!==void 0&&n.threadId!==t&&n.threadId!==o.threadId;u={rowLimit:r.rowLimit,userTurnLimit:r.userTurnLimit,deferWork:r.deferWork,requiredRunId:o.runId,forkRunIdsJson:yield*Aa(l),suppressLocal:a===void 0||s,...a===void 0||s?{}:{anchorItemId:W.make(a)},...n===void 0||n.threadId===t?{}:{historyAnchor:n}}}if(r?.userTurnLimit!==void 0&&r.historyAnchor===void 0&&n.size===0&&u!==void 0&&c>=Math.max(r.userTurnLimit,Y.maxUserTurns)){let t=yield*d(o.threadId,{...u,rowLimit:u.suppressLocal?0:u.rowLimit}),n=(yield*e`
            ${t.query}
            SELECT CASE
              WHEN json_extract(source.payload_json, '$.forkedFrom.type') = 'run' THEN NULL
              WHEN NOT EXISTS (
                SELECT 1 FROM orchestration_v2_projection_runs
                WHERE thread_id = source.thread_id AND run_id = ${o.runId}
              ) THEN 0
              ELSE (SELECT COUNT(*) FROM retained)
            END AS inherited_rows
            FROM orchestration_v2_projection_threads AS source
            WHERE source.thread_id = ${o.threadId}
          `)[0]?.inherited_rows??null;if(n!==null)return{...a,visibleTurnItems:buildVisibleTurnItems({projection:a,sourceProjection:null,inheritedRowCount:n})}}let f=yield*_(o.threadId,/* @__PURE__ */ new Set([...n,t]),u!==void 0&&u.userTurnLimit!==void 0&&u.rowLimit>0&&c>0?{...u,rowLimit:Math.max(u.rowLimit,Bi-s.length)}:u);return{...a,visibleTurnItems:buildVisibleTurnItems({projection:a,sourceProjection:f,inheritedRunIds:l})}},(e,t,n,r)=>e.pipe(C(e=>$(e)||Ka(e)?e:new ProjectionStoreReadError({threadId:t,cause:e})))),v=I(`ProjectionStore.getLimitRecoveryCandidates`)(function*(t){let n=yield*e`
          SELECT t.payload_json, r.run_id, r.completed_at,
            json_extract(r.payload_json, '$.modelSelection.model') AS run_model,
            item.payload_json AS failure_payload_json,
            (
              SELECT json_extract(session.payload_json, '$.lastError')
              -- Keep bindings outermost: one provider instance can hold every session.
              FROM orchestration_v2_projection_provider_session_bindings binding
              CROSS JOIN orchestration_v2_projection_provider_sessions session
                ON session.provider_session_id = binding.provider_session_id
              WHERE binding.thread_id = t.thread_id
                AND session.provider_instance_id = t.provider_instance_id
              ORDER BY session.updated_at DESC, session.provider_session_id DESC
              LIMIT 1
            ) AS last_error
          FROM orchestration_v2_projection_threads t
          INNER JOIN orchestration_v2_projection_runs r ON r.run_id = (
            SELECT latest.run_id FROM orchestration_v2_projection_runs latest
            WHERE latest.thread_id = t.thread_id
              AND latest.status <> 'queued'
              AND NOT (
                latest.status = 'cancelled'
                AND json_extract(latest.payload_json, '$.startedAt') IS NULL
              )
            -- latestExecutedRun: the run that ended last (runRanAfter).
            ORDER BY latest.completed_at IS NULL DESC, latest.completed_at DESC,
              latest.ordinal DESC, latest.run_id DESC
            LIMIT 1
          ) AND r.status = 'failed'
          INNER JOIN orchestration_v2_projection_turn_items item ON item.turn_item_id = (
            SELECT error.turn_item_id FROM orchestration_v2_projection_turn_items error
            WHERE error.thread_id = t.thread_id AND error.run_id = r.run_id
              AND error.type = 'error' AND error.status = 'failed'
              AND error.node_id IS json_extract(r.payload_json, '$.rootNodeId')
            ORDER BY error.updated_at DESC, error.ordinal DESC, error.turn_item_id DESC
            LIMIT 1
          )
          WHERE t.deleted_at IS NULL
            AND ${t.threadId===void 0?e`1`:e`t.thread_id = ${t.threadId}`}
            AND t.provider_instance_id = r.provider_instance_id
            -- The sweep runs every scheduler tick. Without this list the latest-run
            -- lookup above sorts every run of every thread, tens of milliseconds
            -- for one long thread; only threads with a usage-limit failure qualify.
            AND t.thread_id IN (
              SELECT failure.thread_id FROM orchestration_v2_projection_turn_items failure
              -- Spelled as in 099_BackgroundRecoveryIndexes so the partial index serves it.
              WHERE failure.type = 'error' AND failure.status = 'failed'
                AND ${t.threadId===void 0?e`1`:e`failure.thread_id = ${t.threadId}`}
                AND CASE WHEN json_valid(failure.payload_json) THEN
                  json_extract(failure.payload_json, '$.failure.class') = 'usage_limit'
                  ELSE 0 END
            )
            AND json_valid(item.payload_json)
            AND json_extract(item.payload_json, '$.failure.class') = 'usage_limit'
            AND ${t.activeLimitsOnly?e`(julianday(json_extract(item.payload_json, '$.failure.resetAt')) > julianday(${M(t.now)})
                  OR (json_extract(item.payload_json, '$.failure.resetAt') IS NULL
                      AND julianday(r.completed_at) > julianday(${M(t.now)}, '-7 days')))`:e`julianday(json_extract(item.payload_json, '$.failure.resetAt')) > julianday(COALESCE(r.completed_at, json_extract(t.payload_json, '$.updatedAt')))
            AND t.archived_at IS NULL
            AND json_extract(t.payload_json, '$.settledOverride') IS NOT 'settled'
            AND (
              (
                json_extract(t.payload_json, '$.limitRecovery.runId') IS r.run_id
                AND json_extract(t.payload_json, '$.limitRecovery.resetAt') IS json_extract(item.payload_json, '$.failure.resetAt')
                AND json_extract(t.payload_json, '$.limitRecovery.autoResume') = 1
                AND (
                  ${booleanInt(t.includePendingResumes===!0)}
                  OR (
                    julianday(json_extract(item.payload_json, '$.failure.resetAt')) <= julianday(${M(t.now)})
                    AND (
                      json_extract(t.payload_json, '$.snoozedUntil') IS NULL
                      OR julianday(json_extract(t.payload_json, '$.snoozedUntil')) <= julianday(${M(t.now)})
                    )
                  )
                )
              )
              OR (
                (
                  json_extract(t.payload_json, '$.limitRecovery.runId') IS NOT r.run_id
                  OR json_extract(t.payload_json, '$.limitRecovery.resetAt') IS NOT json_extract(item.payload_json, '$.failure.resetAt')
                )
                AND (
                  ${booleanInt(t.autoResume)}
                  OR (${booleanInt(t.snooze)} AND julianday(json_extract(item.payload_json, '$.failure.resetAt')) > julianday(${M(t.now)}))
                )
                -- A subagent of a settled, archived or deleted parent is abandoned work.
                AND NOT EXISTS (
                  SELECT 1 FROM orchestration_v2_projection_threads parent
                  WHERE json_extract(t.payload_json, '$.lineage.relationshipToParent') = 'subagent'
                    AND parent.thread_id = json_extract(t.payload_json, '$.lineage.parentThreadId')
                    AND (
                      json_extract(parent.payload_json, '$.settledOverride') = 'settled'
                      OR json_extract(parent.payload_json, '$.archivedAt') IS NOT NULL
                      OR parent.deleted_at IS NOT NULL
                    )
                )
              )
            )
            AND NOT EXISTS (
              SELECT 1 FROM orchestration_v2_projection_runtime_requests request
              WHERE request.thread_id = t.thread_id AND request.status = 'pending'
            )`}
          ORDER BY t.thread_id
        `,r=[];for(let e of n){let t=yield*ja(e.payload_json),n=yield*Q(e.failure_payload_json),i=mr(n.type===`error`?n.failure:null,e.last_error);i.lastErrorClass===`usage_limit`&&r.push({id:t.id,providerInstanceId:t.providerInstanceId,status:`failed`,lastErrorClass:i.lastErrorClass,usageLimitResetAt:i.usageLimitResetAt,latestRunId:K.make(e.run_id),latestRunModel:e.run_model,latestRunCompletedAt:e.completed_at===null?null:F(e.completed_at),updatedAt:t.updatedAt,archivedAt:t.archivedAt,settledOverride:t.settledOverride,pendingRuntimeRequest:null,limitRecovery:t.limitRecovery??null,snoozedUntil:t.snoozedUntil??null})}return r},C(e=>new ProjectionStoreSetupError({cause:e}))),y=I(`ProjectionStore.getLimitRecoveryWakeAt`)(function*(t){let n=M(t),r=yield*e`
          SELECT
            MIN(CASE WHEN julianday(reset_at) > julianday(${n})
              THEN (julianday(reset_at) - 2440587.5) * 86400000 END) AS reset_ms,
            MIN(CASE WHEN julianday(snoozed_until) > julianday(${n})
              THEN (julianday(snoozed_until) - 2440587.5) * 86400000 END) AS snooze_ms
          FROM (
            SELECT
              CASE WHEN json_valid(payload_json) THEN json_extract(payload_json, '$.limitRecovery.resetAt') END AS reset_at,
              CASE WHEN json_valid(payload_json) THEN json_extract(payload_json, '$.snoozedUntil') END AS snoozed_until
            FROM orchestration_v2_projection_threads
            WHERE deleted_at IS NULL
              AND CASE WHEN json_valid(payload_json) THEN json_extract(payload_json, '$.limitRecovery.autoResume') END = 1
          )
        `,i=[r[0]?.reset_ms,r[0]?.snooze_ms].filter(e=>e!=null);return i.length===0?null:Math.round(Math.min(...i))},C(e=>new ProjectionStoreSetupError({cause:e}))),b=e`
      SELECT thread_id, status, payload_json FROM orchestration_v2_projection_runs
        INDEXED BY orchestration_v2_projection_runs_recovery_idx
      WHERE status IN ('queued', 'preparing', 'starting', 'running', 'waiting')
    `,x=e`
      SELECT provider_thread_id, thread_id, owner_node_id
      FROM orchestration_v2_projection_provider_threads
      WHERE rowid IN (
        SELECT rowid FROM orchestration_v2_projection_provider_threads
          INDEXED BY orchestration_v2_projection_provider_threads_instance_status_idx
        WHERE status = 'active'
        UNION ALL
        SELECT rowid FROM orchestration_v2_projection_provider_threads
          INDEXED BY orchestration_v2_projection_provider_threads_pending_tasks_idx
        WHERE ${i}
      )
    `,S=I(`ProjectionStore.getRecoveryThreadIds`)(function*(t,n){let i=(()=>{switch(t){case`queued-runs`:return e`
                SELECT thread_id FROM (${b}) AS queued
                WHERE status = 'queued'
                  AND NOT EXISTS (
                    SELECT 1 FROM orchestration_v2_projection_runs AS active
                    WHERE active.thread_id = queued.thread_id
                      AND active.status IN ('preparing', 'starting', 'running', 'waiting')
                  )
              `;case`unread-steers`:return e`
                SELECT item.thread_id
                FROM orchestration_v2_projection_turn_items AS item
                  INDEXED BY orchestration_v2_projection_turn_items_thread_type_idx
                JOIN orchestration_v2_projection_runs AS run ON run.run_id = item.run_id
                WHERE item.thread_id IN (
                  -- Probe once per thread. A todo list can stay running after its run ends.
                  SELECT DISTINCT thread_id FROM orchestration_v2_projection_turn_items
                    INDEXED BY orchestration_v2_projection_turn_items_active_run_idx
                  WHERE status IN ('pending', 'running', 'waiting')
                )
                  AND item.type = 'user_message' AND item.status = 'pending'
                  AND run.status IN ('completed', 'interrupted', 'failed', 'cancelled')
                  AND CASE WHEN json_valid(item.payload_json)
                    THEN json_extract(item.payload_json, '$.inputIntent') IN ('steer', 'promoted_queued_to_steer')
                    ELSE 0 END
              `;case`delegated-completions`:return e`
                SELECT thread_id FROM orchestration_v2_projection_runs
                WHERE CASE WHEN json_valid(payload_json)
                  THEN json_type(payload_json, '$.delegatedCompletion.delivery') = 'object'
                  ELSE 0 END
              `;case`subagent-results`:return e`
                SELECT child.thread_id FROM orchestration_v2_projection_threads AS child
                  INDEXED BY orchestration_v2_projection_threads_subagent_result_idx
                WHERE CASE WHEN json_valid(child.payload_json) THEN
                  json_extract(child.payload_json, '$.lineage.relationshipToParent') = 'subagent'
                  AND json_extract(child.payload_json, '$.lineage.parentThreadId') IS NOT NULL
                  AND json_extract(child.payload_json, '$.forkedFrom.type') = 'node'
                  ELSE 0 END
                  -- A follow-up can still need a result after the original transfer.
                  AND (EXISTS (
                    SELECT 1 FROM orchestration_v2_projection_runs AS requested
                      INDEXED BY orchestration_v2_projection_runs_delegated_task_idx
                    JOIN orchestration_v2_projection_subagents AS task
                      ON task.subagent_id = json_extract(requested.payload_json, '$.delegatedTaskId')
                    WHERE requested.thread_id = child.thread_id
                      AND json_valid(requested.payload_json)
                      AND json_extract(requested.payload_json, '$.delegatedTaskId') IS NOT NULL
                      AND requested.status IN ('completed', 'interrupted', 'failed', 'cancelled', 'rolled_back')
                      AND task.child_thread_id = child.thread_id
                      AND json_extract(task.payload_json, '$.origin') = 'app_owned'
                      AND json_extract(task.payload_json, '$.result') IS NULL
                  ) OR (
                    -- Check the transfer first so delivered tasks need no latest-run lookup.
                    NOT EXISTS (
                      SELECT 1 FROM orchestration_v2_projection_context_transfers
                      WHERE source_thread_id = child.thread_id
                        AND target_thread_id = json_extract(child.payload_json, '$.lineage.parentThreadId')
                        AND type = 'subagent_result'
                    )
                    AND (SELECT status FROM orchestration_v2_projection_runs
                         WHERE thread_id = child.thread_id
                           AND NOT (status = 'queued' AND json_extract(payload_json, '$.queueHeld') IS 1)
                         ORDER BY ordinal DESC LIMIT 1
                    ) IN ('completed', 'interrupted', 'failed', 'cancelled', 'rolled_back')
                  ))
              `;case`restart-continuations`:return e`
                -- Both bound and detached sessions need the same list of open work.
                WITH pending_work AS MATERIALIZED (
                  SELECT thread_id FROM (${x})
                  UNION ALL
                  SELECT thread_id FROM orchestration_v2_projection_turn_items
                    INDEXED BY orchestration_v2_projection_turn_items_recovery_idx
                  WHERE type IN ('command_execution', 'dynamic_tool', 'subagent')
                    AND status IN ('pending', 'running', 'waiting')
                )
                SELECT thread_id FROM (
                  SELECT bindings.thread_id
                  FROM orchestration_v2_projection_provider_sessions AS sessions
                  JOIN orchestration_v2_projection_provider_session_bindings AS bindings
                    ON bindings.provider_session_id = sessions.provider_session_id
                  WHERE sessions.status NOT IN ('stopped', 'error')
                  UNION ALL
                  SELECT thread_id FROM orchestration_v2_projection_provider_sessions AS sessions
                  WHERE status NOT IN ('stopped', 'error') AND thread_id IS NOT NULL
                    AND NOT EXISTS (
                      SELECT 1 FROM orchestration_v2_projection_provider_session_bindings AS bindings
                      WHERE bindings.provider_session_id = sessions.provider_session_id
                    )
                )
                WHERE thread_id IN (SELECT thread_id FROM pending_work)
                UNION ALL
                SELECT thread_id FROM (${b})
                WHERE status = 'starting'
                  AND CASE WHEN json_valid(payload_json)
                    THEN json_extract(payload_json, '$.restartContinuationOfRunId') IS NOT NULL
                    ELSE 0 END
              `;case`runtime`:return e`
                WITH pending_provider_threads AS MATERIALIZED (${x}),
                pending_sessions AS MATERIALIZED (
                  SELECT provider_session_id, thread_id, status
                  FROM orchestration_v2_projection_provider_sessions
                  WHERE rowid IN (
                    SELECT rowid FROM orchestration_v2_projection_provider_sessions
                      INDEXED BY orchestration_v2_projection_provider_sessions_instance_status_idx
                    WHERE status <> 'stopped'
                  )
                    AND (status <> 'error' OR CASE WHEN json_valid(payload_json)
                      THEN json_array_length(payload_json, '$.extensionStatuses') > 0
                      ELSE 0 END)
                )
                SELECT thread_id FROM (${b})
                -- A held queue already went through recovery.
                WHERE status <> 'queued' OR CASE WHEN json_valid(payload_json)
                  THEN json_extract(payload_json, '$.queueHeld') IS NOT 1
                  ELSE 1 END
                UNION ALL
                SELECT thread_id FROM orchestration_v2_projection_runtime_requests
                WHERE status = 'pending'
                UNION ALL
                -- One bound thread stops the session. The other queries pick up
                -- bound threads with work and leave idle siblings alone.
                SELECT (
                  SELECT bindings.thread_id
                  FROM orchestration_v2_projection_provider_session_bindings AS bindings
                  JOIN orchestration_v2_projection_threads AS threads
                    ON threads.thread_id = bindings.thread_id
                  WHERE bindings.provider_session_id = sessions.provider_session_id
                    AND threads.deleted_at IS NULL
                  ORDER BY bindings.thread_id LIMIT 1
                )
                FROM pending_sessions AS sessions
                UNION ALL
                -- A detach drops the binding but keeps the session's status.
                SELECT sessions.thread_id
                FROM pending_sessions AS sessions
                WHERE sessions.status <> 'error'
                  AND sessions.thread_id IS NOT NULL
                  AND NOT EXISTS (
                    SELECT 1 FROM orchestration_v2_projection_provider_session_bindings AS bindings
                    WHERE bindings.provider_session_id = sessions.provider_session_id
                  )
                UNION ALL
                SELECT thread_id FROM pending_provider_threads
                UNION ALL
                SELECT nodes.thread_id FROM pending_provider_threads
                CROSS JOIN orchestration_v2_projection_nodes AS nodes
                  ON nodes.node_id = pending_provider_threads.owner_node_id
                UNION ALL
                SELECT subagents.thread_id FROM pending_provider_threads
                CROSS JOIN orchestration_v2_projection_subagents AS subagents
                  INDEXED BY orchestration_v2_projection_subagents_provider_thread_idx
                  ON subagents.provider_thread_id = pending_provider_threads.provider_thread_id
                -- A delegated task's provider thread belongs to its child thread.
                WHERE subagents.origin = 'provider_native'
                UNION ALL
                -- Check child membership once per live thread before reading its root nodes.
                SELECT live.thread_id FROM (
                  SELECT DISTINCT thread_id FROM orchestration_v2_projection_nodes
                    ${r}
                  WHERE status IN ('pending', 'starting', 'running', 'waiting')
                ) AS live
                WHERE EXISTS (
                  SELECT 1 FROM orchestration_v2_projection_subagents AS task
                  WHERE task.child_thread_id = live.thread_id
                )
                  AND EXISTS (
                    SELECT 1 FROM orchestration_v2_projection_nodes AS node
                      ${r}
                    WHERE node.thread_id = live.thread_id
                      AND node.status IN ('pending', 'starting', 'running', 'waiting')
                      AND node.run_id IS NULL
                      AND node.kind = 'root_turn'
                  )
                UNION ALL
                -- No native subagent outlives the provider process that ran it.
                SELECT thread_id FROM orchestration_v2_projection_subagents
                  INDEXED BY orchestration_v2_projection_subagents_settled_idx
                WHERE origin = 'provider_native'
                  AND status IN ('pending', 'running', 'waiting')
                UNION ALL
                SELECT item.thread_id FROM orchestration_v2_projection_turn_items AS item
                WHERE NOT EXISTS (
                    SELECT 1 FROM orchestration_v2_projection_runs AS run
                    WHERE run.run_id = item.run_id AND run.status = 'rolled_back'
                  )
                  AND type IN ('command_execution', 'dynamic_tool', 'subagent')
                  AND status IN ('pending', 'running', 'waiting')
                UNION ALL
                SELECT thread_id FROM orchestration_v2_effect_outbox
                WHERE status IN ('pending', 'running')
              `}})();return(yield*e`
          SELECT thread_id FROM orchestration_v2_projection_threads
          WHERE deleted_at IS NULL
            AND thread_id IN (${i})
            ${n?.include===void 0?e``:e`AND project_id IN (SELECT value FROM json_each(${X(n.include)}))`}
            ${n?.exclude===void 0?e``:e`AND project_id NOT IN (SELECT value FROM json_each(${X(n.exclude)}))`}
            ${t===`queued-runs`?e`AND archived_at IS NULL`:e``}
          ORDER BY updated_at ASC, thread_id ASC
        `).map(e=>G.make(e.thread_id))},C(e=>new ProjectionStoreSetupError({cause:e}))),te=I(`ProjectionStore.getUnreadableThreadIds`)(function*(){let t=/* @__PURE__ */ new Set,n=/* @__PURE__ */ new Set,r=/* @__PURE__ */ new Map,i=[{name:`threads`,id:`thread_id`,decode:(e,t)=>ja(e).pipe(me(e=>k(()=>{if(e.forkedFrom?.type!==`run`)return;let n=e.forkedFrom.threadId,i=r.get(n)??[];i.push(G.make(t)),r.set(n,i)})))},{name:`runs`,id:`run_id`,decode:e=>Z(e)},{name:`run_attempts`,id:`attempt_id`,decode:e=>Ma(e)},{name:`nodes`,id:`node_id`,decode:e=>Na(e)},{name:`subagents`,id:`subagent_id`,decode:e=>Pa(e)},{name:`provider_sessions`,id:`provider_session_id`,decode:e=>Fa(e)},{name:`provider_threads`,id:`provider_thread_id`,decode:e=>Ia(e)},{name:`provider_turns`,id:`provider_turn_id`,decode:e=>La(e)},{name:`runtime_requests`,id:`runtime_request_id`,decode:e=>Ra(e)},{name:`messages`,id:`message_id`,decode:e=>za(e)},{name:`plans`,id:`plan_id`,decode:e=>Ba(e)},{name:`turn_items`,id:`turn_item_id`,decode:e=>Q(e)},{name:`checkpoint_scopes`,id:`scope_id`,decode:e=>Ha(e)},{name:`checkpoints`,id:`checkpoint_id`,decode:e=>Ua(e)},{name:`context_handoffs`,id:`context_handoff_id`,decode:e=>Wa(e)},{name:`context_transfers`,id:`context_transfer_id`,decode:e=>Ga(e)}];for(let r of i){let i=0;for(;;){let a=yield*e`
              SELECT rowid AS row_id, ${e(r.id)} AS entity_id,
                ${e(r.name===`context_transfers`?`source_thread_id`:`thread_id`)} AS thread_id,
                ${r.name===`context_transfers`?e`target_thread_id`:e`NULL`} AS target_thread_id,
                payload_json
              FROM ${e(`orchestration_v2_projection_${r.name}`)}
              WHERE rowid > ${i}
              ORDER BY rowid ASC LIMIT ${500}
            `;for(let i of a)if(r.name===`threads`&&t.add(G.make(i.entity_id)),(yield*Ee(m(()=>r.decode(i.payload_json,i.entity_id))))._tag!==`Success`){if(r.name===`provider_sessions`){let t=yield*e`
                  SELECT thread_id FROM orchestration_v2_projection_provider_session_bindings
                  WHERE provider_session_id = ${i.entity_id}
                `;for(let e of t)n.add(G.make(e.thread_id))}else i.thread_id!==null&&n.add(G.make(i.thread_id)),i.target_thread_id!==null&&n.add(G.make(i.target_thread_id));if(r.name===`provider_threads`){let t=yield*e`
                  SELECT thread_id FROM orchestration_v2_projection_nodes
                  WHERE node_id = (
                    SELECT owner_node_id FROM orchestration_v2_projection_provider_threads
                    WHERE provider_thread_id = ${i.entity_id}
                  )
                  UNION
                  SELECT thread_id FROM orchestration_v2_projection_subagents
                  WHERE provider_thread_id = ${i.entity_id}
                `;for(let e of t)n.add(G.make(e.thread_id))}}if(a.length<500)break;i=a[a.length-1].row_id,yield*Se}}let a=[...n,...[...r.keys()].filter(e=>!t.has(e))];for(let e=0;e<a.length;e+=1)for(let t of r.get(a[e])??[])n.has(t)||(n.add(t),a.push(t));return[...n].filter(e=>t.has(e)).sort()},C(e=>new ProjectionStoreSetupError({cause:e}))),reuseTurnStartRows=e=>{let t=/* @__PURE__ */ new Map,read=n=>{let r=t.get(n);return r===void 0?e(n):U(r)};return e=>n=>N(decodeRows(read,e)(n),e=>{t=/* @__PURE__ */ new Map;for(let[r,i]of n.slice(0,1024).entries())i.payload_json.length<=2048&&t.set(i.payload_json,e[r]);return e})},ne=reuseTurnStartRows(Z),re=reuseTurnStartRows(Ma),ie=reuseTurnStartRows(La),getTurnStartContext=(t,n)=>e.withTransaction(R(function*(){let r=yield*E(t),i=yield*e`
              SELECT payload_json FROM orchestration_v2_projection_runs
              WHERE thread_id = ${t} ORDER BY ordinal ASC
            `.pipe(B(ne(t))),a=yield*e`
              SELECT payload_json FROM orchestration_v2_projection_run_attempts
              WHERE thread_id = ${t} ORDER BY run_id ASC, attempt_ordinal ASC
            `.pipe(B(re(t))),o=yield*e`
              SELECT payload_json FROM orchestration_v2_projection_nodes
              -- Look up the root node by key, not every node in the thread.
              INDEXED BY sqlite_autoindex_orchestration_v2_projection_nodes_1
              WHERE thread_id = ${t} AND node_id IN (SELECT json_extract(payload_json, '$.rootNodeId') FROM orchestration_v2_projection_runs WHERE thread_id = ${t} AND run_id = ${n}) ORDER BY node_id ASC
            `.pipe(B(decodeRows(Na,t))),s=yield*e`
              SELECT child_thread_id AS "childThreadId", provider_thread_id AS "providerThreadId"
              FROM orchestration_v2_projection_subagents
              WHERE thread_id = ${t} AND origin = 'provider_native' AND status = 'completed'
              ORDER BY subagent_id ASC
            `.pipe(B(Xi)),c=yield*e`
              SELECT payload_json FROM orchestration_v2_projection_provider_threads
              WHERE thread_id = ${t} ORDER BY COALESCE(first_run_ordinal, 0), provider_thread_id ASC
            `.pipe(B(decodeRows(Ia,t))),l=yield*e`
              SELECT payload_json FROM orchestration_v2_projection_provider_turns
              WHERE thread_id = ${t} ORDER BY provider_thread_id ASC, ordinal ASC
            `.pipe(B(ie(t))),u=yield*e`
              SELECT payload_json FROM orchestration_v2_projection_checkpoint_scopes
              WHERE thread_id = ${t} AND scope_id IN ${e.in(o.flatMap(e=>e.checkpointScopeId===null?[]:[e.checkpointScopeId]))} ORDER BY ordinal_within_parent ASC, scope_id ASC
            `.pipe(B(decodeRows(Ha,t))),d=yield*e`
              SELECT payload_json FROM orchestration_v2_projection_context_handoffs
              WHERE thread_id = ${t} ORDER BY rowid ASC
            `.pipe(B(decodeRows(Wa,t))),f=yield*e`
              SELECT payload_json FROM orchestration_v2_projection_context_transfers
              WHERE (target_thread_id = ${t} AND type = 'fork')
                OR context_transfer_id IN (
                  SELECT json_extract(payload_json, '$.transferId')
                  FROM orchestration_v2_projection_context_handoffs WHERE thread_id = ${t}
                )
              ORDER BY rowid ASC
            `.pipe(B(decodeRows(Ga,t))),p=yield*e`
              SELECT payload_json FROM orchestration_v2_projection_turn_items
              -- Look up one run's items by key, not by walking the thread's whole history in ordinal order.
              INDEXED BY orchestration_v2_projection_turn_items_run_ordinal_idx
              WHERE thread_id = ${t} AND run_id = ${n} ORDER BY ordinal ASC, turn_item_id ASC
            `.pipe(B(decodeRows(Q,t))),m=i.filter(e=>e.freshContext===!0&&e.id!==n).map(e=>e.id),h=m.length===0?[]:yield*readCommandPrompts(t,m),g=h.length===0?p:[...p,...h].toSorted((e,t)=>e.ordinal-t.ordinal||(e.id<t.id?-1:+(e.id>t.id))),_=yield*e`
              SELECT sessions.payload_json FROM orchestration_v2_projection_provider_sessions AS sessions
              INNER JOIN orchestration_v2_projection_provider_session_bindings AS bindings
                ON bindings.provider_session_id = sessions.provider_session_id
              WHERE bindings.thread_id = ${t}
              ORDER BY sessions.updated_at ASC, sessions.provider_session_id ASC
            `.pipe(B(decodeRows(Fa,t))),v=i.find(e=>e.id===n),y=[v,unsentManualContinuationSource(v,{runs:i,attempts:a,providerTurns:l})].flatMap(e=>e===void 0?[]:[e.userMessageId]),b=yield*e`
              SELECT payload_json FROM (
                SELECT payload_json, created_at, message_id FROM orchestration_v2_projection_messages
                WHERE thread_id = ${t} AND message_id IN ${e.in(y)}
                UNION
                SELECT payload_json, created_at, message_id FROM orchestration_v2_projection_messages
                WHERE thread_id = ${t} AND ${e.literal(Cr)}
              ) ORDER BY created_at ASC, message_id ASC
            `.pipe(B(decodeRows(za,t)));return{hasConversation:(yield*e`
              SELECT EXISTS(
                SELECT 1 FROM orchestration_v2_projection_messages
                WHERE thread_id = ${t} AND role = 'user'
                    AND (lower(trim(json_extract(payload_json, '$.text'), ${` 	
\r\v\f\u00A0\u1680\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF`})) <> '/compact'
                      OR json_array_length(payload_json, '$.attachments') > 0)
              ) AS present
            `)[0]?.present===1||inheritsForkConversation({thread:r,contextTransfers:f,contextHandoffs:d}),thread:r,runs:i,attempts:a,nodes:o,routableSubagents:s,providerSessions:_,providerThreads:c,providerTurns:l,messages:b,checkpointScopes:u,contextHandoffs:d,contextTransfers:f,turnItems:g}})).pipe(C(e=>$(e)?e:new ProjectionStoreReadError({threadId:t,cause:e}))),w=I(`ProjectionStore.getTurnStartHistory`)(function*(t,n){if(n!==void 0&&n.length===0)return[];let r=n===void 0?yield*e`
                SELECT payload_json FROM orchestration_v2_projection_turn_items
                WHERE thread_id = ${t}
                  AND type IN ${e.literal(Zi)}
                ORDER BY ordinal ASC, turn_item_id ASC
              `:yield*e`
                SELECT payload_json FROM orchestration_v2_projection_turn_items
                  INDEXED BY orchestration_v2_projection_turn_items_thread_run_idx
                WHERE thread_id = ${t}
                  AND type IN ${e.literal(Zi)}
                  AND run_id IN (SELECT value FROM json_each(${X(n)}))
                ORDER BY ordinal ASC, turn_item_id ASC
              `;return yield*decodeRows(Q,t)(r)},(e,t,n)=>e.pipe(C(e=>new ProjectionStoreReadError({threadId:t,cause:e})))),ae=I(`ProjectionStore.getNodeErrorItems`)(function*(t,n,r){let i=yield*e`
          SELECT payload_json FROM orchestration_v2_projection_turn_items
          WHERE thread_id = ${t} AND type = 'error'
            AND run_id = ${n} AND node_id IS ${r}
          ORDER BY ordinal ASC, turn_item_id ASC
        `;return(yield*decodeRows(Q,t)(i)).filter(e=>e.type===`error`)},(e,t,n,r)=>e.pipe(C(e=>new ProjectionStoreReadError({threadId:t,cause:e})))),T=I(`ProjectionStore.getProviderSwitchHistory`)(function*(t,n){return yield*e.withTransaction(R(function*(){if((yield*e`
              SELECT thread_id FROM orchestration_v2_projection_threads
              WHERE thread_id = ${t} LIMIT 1
            `).length===0)return yield*new ProjectionStoreThreadNotFoundError({threadId:t});if(n!==void 0&&n.length===0)return[];let r=n===void 0?yield*e`
                    SELECT turn_item_id,
                      CASE WHEN type IN ${e.literal(Zi)} THEN payload_json END AS payload_json
                    FROM orchestration_v2_projection_turn_items
                    WHERE thread_id = ${t}
                    ORDER BY ordinal ASC, turn_item_id ASC
                  `:yield*e`
                    SELECT turn_item_id,
                      CASE WHEN type IN ${e.literal(Zi)} THEN payload_json END AS payload_json
                    FROM orchestration_v2_projection_turn_items
                    WHERE thread_id = ${t}
                      AND run_id IN (SELECT value FROM json_each(${X(n)}))
                    ORDER BY +ordinal ASC, turn_item_id ASC
                  `,i=[];for(let e of r)e.payload_json===null?i.push({id:W.make(e.turn_item_id),skipped:!0}):i.push(yield*Q(e.payload_json));return i}))},(e,t,n)=>e.pipe(C(e=>$(e)?e:new ProjectionStoreReadError({threadId:t,cause:e})))),oe=I(`ProjectionStore.getTurnItemTail`)(function*(t,n){let r=n.runIds.filter(e=>e!==null);if(n.runIds.length===0||n.types.length===0)return[];let i=e`run_id IN (SELECT value FROM json_each(${X(r)}))`,a=yield*e`
          SELECT payload_json FROM orchestration_v2_projection_turn_items
            INDEXED BY orchestration_v2_projection_turn_items_thread_ordinal_idx
          WHERE thread_id = ${t}
            AND type IN (SELECT value FROM json_each(${X(n.types)}))
            AND ${r.length<n.runIds.length?e`(run_id IS NULL OR ${i})`:i}
            ${n.before===void 0?e``:e`AND (ordinal, turn_item_id) < (${n.before.ordinal}, ${n.before.id})`}
            ${r.length<n.runIds.length?e``:e`AND ordinal >= (
                    SELECT MIN((
                      SELECT MIN(ordinal) FROM orchestration_v2_projection_turn_items
                      WHERE run_id = wanted.value
                    ))
                    FROM json_each(${X(r)}) AS wanted
                  )`}
          ORDER BY ordinal DESC, turn_item_id DESC
          LIMIT ${n.limit}
        `;return yield*decodeRows(Q,t)(a)},(e,t,n)=>e.pipe(C(e=>new ProjectionStoreReadError({threadId:t,cause:e})))),se=I(`ProjectionStore.getInheritedBackgroundTurnItems`)(function*(t){return yield*e.withTransaction(R(function*(){return(yield*e`
                SELECT thread_id FROM orchestration_v2_projection_threads
                WHERE thread_id = ${t.threadId} LIMIT 1
              `).length===0?yield*new ProjectionStoreThreadNotFoundError({threadId:t.threadId}):(yield*e`
                SELECT item.turn_item_id, item.run_id
                FROM orchestration_v2_projection_turn_items AS item
                  INDEXED BY orchestration_v2_projection_turn_items_active_ordinal_idx
                INNER JOIN orchestration_v2_projection_runs AS run
                  ON run.thread_id = item.thread_id
                  AND run.run_id = item.run_id
                WHERE item.thread_id = ${t.threadId}
                  AND item.provider_thread_id = ${t.currentProviderThreadId}
                  AND item.type IN ('command_execution', 'dynamic_tool', 'subagent')
                  AND item.status IN ('pending', 'running', 'waiting')
                  AND item.run_id IS NOT NULL
                  AND run.ordinal < ${t.currentRunOrdinal}
                  AND run.status IN ('interrupted', 'failed', 'cancelled')
                ORDER BY item.ordinal ASC, item.turn_item_id ASC
              `).map(e=>({id:W.make(e.turn_item_id),runId:K.make(e.run_id)}))}))},(e,t)=>e.pipe(C(e=>$(e)?e:new ProjectionStoreReadError({threadId:t.threadId,cause:e})))),getThreadProjection=t=>e.withTransaction(_(t,/* @__PURE__ */ new Set)).pipe(C(e=>$(e)||Ka(e)?e:new ProjectionStoreReadError({threadId:t,cause:e}))),ce=I(`ProjectionStore.getRuntimeRecoveryProjection`)(function*(t){let n=yield*e`
            SELECT payload_json FROM orchestration_v2_projection_threads
            WHERE thread_id = ${t}
          `;if(n[0]===void 0)return yield*new ProjectionStoreThreadNotFoundError({threadId:t});let i=yield*ja(n[0].payload_json),a={runs:e`
              SELECT payload_json FROM orchestration_v2_projection_runs AS run
              WHERE run.rowid IN (
                SELECT rowid FROM orchestration_v2_projection_runs
                  INDEXED BY orchestration_v2_projection_runs_recovery_idx
                WHERE thread_id = ${t}
                  AND status IN ('queued', 'preparing', 'starting', 'running', 'waiting')
                UNION
                SELECT rowid FROM (
                  SELECT latest.rowid FROM orchestration_v2_projection_runs AS latest
                  WHERE latest.thread_id = ${t}
                  ORDER BY latest.ordinal DESC LIMIT 1
                )
                UNION
                -- Retain the latest ended run for each provider thread with lost
                -- background work, including owners used before a handoff. An
                -- unfinished run is read above and may prove never started.
                SELECT (
                  SELECT ended.rowid FROM orchestration_v2_projection_runs AS ended
                  WHERE ended.thread_id = ${t}
                    AND ended.provider_thread_id = roster.provider_thread_id
                    AND ended.status NOT IN (
                      'queued', 'preparing', 'starting', 'running', 'waiting', 'rolled_back'
                    )
                    -- A run that never started (see neverStarted) owns no work.
                    AND NOT (
                      json_type(ended.payload_json, '$.startedAt') = 'null'
                      AND json_type(ended.payload_json, '$.restartContinuationOfRunId') IS NULL
                    )
                  ORDER BY ended.completed_at IS NULL DESC, ended.completed_at DESC,
                    ended.ordinal DESC
                  LIMIT 1
                )
                FROM orchestration_v2_projection_provider_threads AS roster
                WHERE roster.thread_id = ${t}
                  AND CASE WHEN json_valid(roster.payload_json)
                    THEN json_array_length(roster.payload_json, '$.pendingBackgroundTasks') > 0
                    ELSE 0 END
                UNION
                SELECT matched.rowid
                FROM orchestration_v2_projection_turn_items AS item
                  INDEXED BY orchestration_v2_projection_turn_items_recovery_idx
                CROSS JOIN orchestration_v2_projection_runs AS matched
                  ON matched.run_id = item.run_id
                WHERE item.thread_id = ${t}
                  AND item.type IN ('command_execution', 'dynamic_tool', 'subagent')
                  AND item.status IN ('pending', 'running', 'waiting')
                  AND item.run_id IS NOT NULL
                  AND matched.thread_id = ${t}
              )
              ORDER BY run.ordinal ASC
            `,attempts:e`
              SELECT attempt.payload_json
              FROM orchestration_v2_projection_run_attempts AS attempt
              WHERE attempt.thread_id = ${t}
                AND attempt.run_id IN (
                  SELECT run_id FROM orchestration_v2_projection_runs
                  WHERE thread_id = ${t}
                    AND status IN ('queued', 'preparing', 'starting', 'running', 'waiting')
                )
              ORDER BY attempt.run_id ASC, attempt.attempt_ordinal ASC
            `,nodes:e`
              SELECT node.payload_json FROM orchestration_v2_projection_nodes AS node
                ${r}
              WHERE node.thread_id = ${t}
                AND node.status IN ('pending', 'starting', 'running', 'waiting')
                AND (
                  (node.run_id IS NULL AND node.kind = 'root_turn')
                  OR node.node_id IN (
                    SELECT node_id FROM orchestration_v2_projection_runtime_requests
                    WHERE thread_id = ${t} AND status = 'pending' AND kind = 'user_input'
                  )
                  OR node.run_id IN (
                    SELECT run_id FROM orchestration_v2_projection_runs
                    WHERE thread_id = ${t}
                      AND status IN ('queued', 'preparing', 'starting', 'running', 'waiting')
                  )
                  OR node.node_id IN (
                    SELECT item.node_id FROM orchestration_v2_projection_turn_items AS item
                    WHERE item.thread_id = ${t}
                      AND item.type IN ('command_execution', 'dynamic_tool', 'subagent')
                      AND item.status IN ('pending', 'running', 'waiting')
                  )
                  OR node.node_id IN (
                    SELECT json_extract(item.payload_json, '$.subagentId')
                    FROM orchestration_v2_projection_turn_items AS item
                    WHERE item.thread_id = ${t} AND item.type = 'subagent'
                      AND item.status IN ('pending', 'running', 'waiting')
                  )
                  OR node.node_id IN (
                    SELECT subagent_id FROM orchestration_v2_projection_subagents
                    WHERE thread_id = ${t} AND origin = 'provider_native'
                      AND status IN ('pending', 'running', 'waiting')
                  )
                )
              ORDER BY COALESCE(node.started_at, ''), node.node_id ASC
            `,subagents:e`
              SELECT subagent.payload_json FROM orchestration_v2_projection_subagents AS subagent
              WHERE subagent.rowid IN (
                SELECT rowid FROM orchestration_v2_projection_subagents
                  INDEXED BY orchestration_v2_projection_subagents_settled_idx
                WHERE thread_id = ${t}
                  AND status IN ('pending', 'starting', 'running', 'waiting')
                UNION ALL
                SELECT rowid FROM orchestration_v2_projection_subagents
                  INDEXED BY orchestration_v2_projection_subagents_settled_idx
                WHERE thread_id = ${t}
                  AND status = 'idle'
                  AND json_extract(payload_json, '$.parked') = 1
              )
                AND (
                  subagent.origin = 'provider_native'
                  OR subagent.run_id IN (
                    SELECT run_id FROM orchestration_v2_projection_runs
                    WHERE thread_id = ${t}
                      AND status IN ('queued', 'preparing', 'starting', 'running', 'waiting')
                  )
                  OR subagent.subagent_id IN (
                    SELECT json_extract(item.payload_json, '$.subagentId')
                    FROM orchestration_v2_projection_turn_items AS item
                    WHERE item.thread_id = ${t} AND item.type = 'subagent'
                      AND item.status IN ('pending', 'running', 'waiting')
                  )
                )
              ORDER BY COALESCE(subagent.started_at, ''), subagent.subagent_id ASC
            `,providerSessions:e`
              SELECT session.payload_json
              FROM orchestration_v2_projection_provider_sessions AS session
              WHERE (
                  session.provider_session_id IN (
                    SELECT binding.provider_session_id
                    FROM orchestration_v2_projection_provider_session_bindings AS binding
                    WHERE binding.thread_id = ${t}
                  )
                  AND (
                    session.status NOT IN ('stopped', 'error')
                    OR (session.status = 'error' AND CASE WHEN json_valid(session.payload_json)
                      THEN json_array_length(session.payload_json, '$.extensionStatuses') > 0
                      ELSE 0 END)
                    OR session.provider_session_id IN (
                      SELECT provider_thread.provider_session_id
                      FROM orchestration_v2_projection_provider_threads AS provider_thread
                      WHERE provider_thread.provider_thread_id IN (
                        SELECT run.provider_thread_id
                        FROM orchestration_v2_projection_runs AS run
                        WHERE run.thread_id = ${t}
                          AND run.status IN ('queued', 'preparing', 'starting', 'running', 'waiting')
                      )
                    )
                  )
                )
                -- This thread detached it, which keeps its status. Its process
                -- did not outlive the server either, so recovery stops it.
                OR (
                  session.thread_id = ${t}
                  AND session.status NOT IN ('stopped', 'error')
                  AND NOT EXISTS (
                    SELECT 1 FROM orchestration_v2_projection_provider_session_bindings AS binding
                    WHERE binding.provider_session_id = session.provider_session_id
                  )
                )
              ORDER BY session.updated_at ASC, session.provider_session_id ASC
            `,providerThreads:e`
              SELECT provider_thread.payload_json
              FROM orchestration_v2_projection_provider_threads AS provider_thread
              WHERE provider_thread.provider_thread_id IN (
                  SELECT provider_thread_id FROM orchestration_v2_projection_provider_threads
                  WHERE thread_id = ${t}
                  UNION
                  -- Start with non-null owners; a thread can have a large settled node history.
                  SELECT owned.provider_thread_id
                  FROM orchestration_v2_projection_provider_threads AS owned
                    INDEXED BY orchestration_v2_projection_provider_threads_owner_idx
                  CROSS JOIN orchestration_v2_projection_nodes AS owner
                    ON owner.node_id = owned.owner_node_id
                  WHERE owned.owner_node_id IS NOT NULL AND owner.thread_id = ${t}
                  UNION
                  SELECT provider_thread_id FROM orchestration_v2_projection_subagents
                  WHERE thread_id = ${t} AND provider_thread_id IS NOT NULL
                    AND origin = 'provider_native'
                )
                AND (
                  provider_thread.status = 'active'
                  OR CASE WHEN json_valid(provider_thread.payload_json)
                    THEN json_array_length(provider_thread.payload_json, '$.pendingBackgroundTasks') > 0
                    ELSE 0 END
                  OR provider_thread.provider_thread_id IN (
                    SELECT run.provider_thread_id FROM orchestration_v2_projection_runs AS run
                    WHERE run.thread_id = ${t}
                      AND run.status IN ('queued', 'preparing', 'starting', 'running', 'waiting')
                  )
                  OR provider_thread.provider_thread_id IN (
                    SELECT item.provider_thread_id
                    FROM orchestration_v2_projection_turn_items AS item
                    WHERE item.thread_id = ${t}
                      AND item.status IN ('pending', 'running', 'waiting')
                  )
                  -- A native subagent's item names its own provider thread; the
                  -- run that waits on it (see awaitingProviderThreadId) is woken.
                  OR provider_thread.provider_thread_id IN (
                    SELECT run.provider_thread_id
                    FROM orchestration_v2_projection_turn_items AS item
                    JOIN orchestration_v2_projection_runs AS run ON run.run_id = item.run_id
                    WHERE item.thread_id = ${t}
                      AND item.status IN ('pending', 'running', 'waiting')
                  )
                )
              ORDER BY COALESCE(provider_thread.first_run_ordinal, 0), provider_thread.provider_thread_id ASC
            `,providerTurns:e`
              SELECT provider_turn.payload_json
              FROM orchestration_v2_projection_provider_turns AS provider_turn
              WHERE provider_turn.thread_id = ${t}
                AND provider_turn.status IN ('pending', 'starting', 'running', 'waiting')
                AND (
                  provider_turn.run_attempt_id IN (
                    SELECT attempt_id FROM orchestration_v2_projection_run_attempts
                    WHERE thread_id = ${t}
                      AND run_id IN (
                        SELECT run_id FROM orchestration_v2_projection_runs
                        WHERE thread_id = ${t}
                          AND status IN ('queued', 'preparing', 'starting', 'running', 'waiting')
                      )
                  )
                  OR (
                    provider_turn.run_attempt_id IS NULL
                    AND provider_turn.node_id IN (
                      SELECT node_id FROM orchestration_v2_projection_nodes
                      WHERE thread_id = ${t}
                        AND run_id IS NULL
                        AND kind = 'root_turn'
                        AND status IN ('pending', 'running', 'waiting')
                    )
                  )
                )
              ORDER BY provider_turn.provider_thread_id ASC, provider_turn.ordinal ASC
            `,runtimeRequests:e`
              SELECT payload_json FROM orchestration_v2_projection_runtime_requests
              WHERE thread_id = ${t} AND status = 'pending'
              ORDER BY created_at ASC, runtime_request_id ASC
            `,messages:e`
              SELECT message.payload_json FROM orchestration_v2_projection_runs AS message_run
              CROSS JOIN orchestration_v2_projection_messages AS message
                INDEXED BY orchestration_v2_projection_messages_run_idx ON message.run_id = message_run.run_id
              WHERE message_run.thread_id = ${t}
                AND message_run.status IN ('queued', 'preparing', 'starting', 'running', 'waiting')
                AND message.thread_id = ${t} AND message.streaming = 1
              ORDER BY message.created_at ASC, message.message_id ASC
            `,turnItems:e`
              SELECT item.payload_json FROM orchestration_v2_projection_turn_items AS item
              WHERE item.thread_id = ${t}
                AND item.status IN ('pending', 'running', 'waiting')
                AND (
                  item.run_id IN (
                    SELECT run_id FROM orchestration_v2_projection_runs
                    WHERE thread_id = ${t}
                      AND status IN ('queued', 'preparing', 'starting', 'running', 'waiting')
                  )
                  OR item.type IN ('command_execution', 'dynamic_tool', 'subagent')
                  OR (
                    item.type = 'user_input_request'
                    AND json_extract(item.payload_json, '$.requestId') IN (
                      SELECT runtime_request_id FROM orchestration_v2_projection_runtime_requests
                      WHERE thread_id = ${t} AND status = 'pending' AND kind = 'user_input'
                    )
                  )
                  OR (
                    item.run_id IS NULL
                    AND item.node_id IN (
                      SELECT node_id FROM orchestration_v2_projection_nodes
                      WHERE thread_id = ${t}
                        AND run_id IS NULL
                        AND kind = 'root_turn'
                        AND status IN ('pending', 'running', 'waiting')
                    )
                  )
                )
              ORDER BY item.ordinal ASC, item.turn_item_id ASC
            `},o=Object.entries(a).map(([t,n])=>e`
              SELECT ${t} AS section, payload_json, row_number() OVER () AS position
              FROM (${n})
            `),s=yield*e`
            ${e.join(` UNION ALL `,!1)(o)}
            ORDER BY section, position
          `,c=Map.groupBy(s,e=>e.section),readRows=e=>c.get(e)??[],[l,u,d,f,p,m,h,g,_,v]=yield*D([decodeRows(Z,t)(readRows(`runs`)),decodeRows(Ma,t)(readRows(`attempts`)),decodeRows(Na,t)(readRows(`nodes`)),decodeRows(Pa,t)(readRows(`subagents`)),decodeRows(Fa,t)(readRows(`providerSessions`)),decodeRows(Ia,t)(readRows(`providerThreads`)),decodeRows(La,t)(readRows(`providerTurns`)),decodeRows(Ra,t)(readRows(`runtimeRequests`)),decodeRows(za,t)(readRows(`messages`)),decodeRows(Q,t)(readRows(`turnItems`))]);return{thread:i,runs:l,attempts:u,nodes:d,subagents:f,providerSessions:p,providerThreads:m,providerTurns:h,runtimeRequests:g,messages:_,turnItems:v}},(e,t)=>e.pipe(C(e=>$(e)?e:new ProjectionStoreReadError({threadId:t,cause:e})))),selectThread=t=>e`
        SELECT payload_json FROM orchestration_v2_projection_threads
        WHERE thread_id = ${t}
      `.pipe(B(e=>e[0]===void 0?U(null):ja(e[0].payload_json)),C(e=>new ProjectionStoreReadError({threadId:t,cause:e}))),E=I(`ProjectionStore.getThread`)(function*(e){let t=yield*selectThread(e);return t===null?yield*new ProjectionStoreThreadNotFoundError({threadId:e}):t}),le=I(`ProjectionStore.findThread`)(selectThread),ue=I(`ProjectionStore.hasProviderThread`)((t,n)=>e`
        SELECT 1 FROM orchestration_v2_projection_provider_threads
        WHERE provider_thread_id = ${n}
      `.pipe(N(e=>e.length>0),C(e=>new ProjectionStoreReadError({threadId:t,cause:e})))),O=I(`ProjectionStore.requireThread`)(function*(t){if((yield*e`
        SELECT thread_id FROM orchestration_v2_projection_threads WHERE thread_id = ${t} LIMIT 1
      `).length===0)return yield*new ProjectionStoreThreadNotFoundError({threadId:t})}),controlReadError=e=>t=>$(t)?t:new ProjectionStoreReadError({threadId:e,cause:t}),getPendingNativeRequests=(t,n,r)=>e.withTransaction(R(function*(){let i=yield*e`
              SELECT request.payload_json FROM orchestration_v2_projection_runtime_requests request
              WHERE request.thread_id = ${t} AND request.provider_turn_id = ${n}
                AND request.status = 'pending'
                AND ${e.in(`kind`,[`user_input`,...Wt.literals])}
                -- A nested approval points to the top-level child even if that child has
                -- finished. Only the provider knows whether the descendant is still waiting.
                AND NOT EXISTS (
                  SELECT 1 FROM orchestration_v2_projection_nodes node
                  JOIN orchestration_v2_projection_subagents child ON child.subagent_id = node.parent_node_id
                  WHERE node.node_id = request.node_id AND node.thread_id = request.thread_id
                    AND node.kind = 'approval_request' AND child.thread_id = request.thread_id
                )
            `,a=new Set(r),o=(yield*decodeRows(Ra,t)(i)).filter(e=>e.responseCapability.type!==`message`&&!a.has(e.id));if(o.length===0)return{runtimeRequests:o,nodes:[],turnItems:[]};let s=o.map(e=>e.nodeId),c=yield*e`
              SELECT payload_json FROM orchestration_v2_projection_nodes
              WHERE thread_id = ${t} AND ${e.in(`node_id`,s)}
                AND kind IN ('approval_request', 'user_input_request')
            `,l=yield*e`
              SELECT payload_json FROM orchestration_v2_projection_turn_items
              WHERE thread_id = ${t} AND provider_turn_id = ${n}
                AND type IN ('approval_request', 'user_input_request')
                AND status IN ('pending', 'running', 'waiting')
            `,u=new Set(o.map(e=>e.id));return{runtimeRequests:o,nodes:yield*decodeRows(Na,t)(c),turnItems:(yield*decodeRows(Q,t)(l)).filter(e=>(e.type===`user_input_request`||e.type===`approval_request`)&&u.has(e.requestId))}})).pipe(C(controlReadError(t))),getPlan=(t,n)=>e.withTransaction(R(function*(){yield*O(t);let r=yield*e`SELECT payload_json FROM orchestration_v2_projection_plans
          WHERE thread_id = ${t} AND plan_id = ${n}`;return r[0]===void 0?void 0:yield*Ba(r[0].payload_json)})).pipe(C(controlReadError(t))),de=I(`ProjectionStore.hasUnpairedRunInterruptRequest`)(function*(t,n,r){return(yield*e`
        SELECT EXISTS (
          SELECT 1 FROM orchestration_v2_projection_turn_items
          WHERE thread_id = ${t} AND turn_item_id = ${n} AND status <> 'cancelled'
        ) AND NOT EXISTS (
          SELECT 1 FROM orchestration_v2_projection_turn_items
          WHERE thread_id = ${t} AND turn_item_id = ${r} AND status <> 'cancelled'
        ) AS pending
      `)[0]?.pending===1},(e,t,n,r)=>e.pipe(C(controlReadError(t)))),fe=I(`ProjectionStore.hasRunInterruptRequest`)(function*(t,n){return yield*O(t),(yield*e`
          SELECT 1 AS found FROM orchestration_v2_projection_turn_items
            INDEXED BY orchestration_v2_projection_turn_items_stop_request_idx
          WHERE thread_id = ${t} AND run_id = ${n} AND type = 'run_interrupt_request' AND status <> 'cancelled'
          LIMIT 1`).length>0},(t,n,r)=>e.withTransaction(t).pipe(C(controlReadError(n)))),A=I(`ProjectionStore.isNodeStored`,{attributes:Wn})(function*(t){let n=yield*fa(t),r=(yield*ProviderBatchProjectionState)?.nodeReads;if(r?.has(t.id))return r.get(t.id)===n;let i=yield*e`
          SELECT payload_json FROM orchestration_v2_projection_nodes WHERE node_id = ${t.id}
        `;return r?.set(t.id,i[0]?.payload_json),i[0]?.payload_json===n},(e,t)=>e.pipe(C(controlReadError(t.threadId)))),getRuntimeRequest=(t,n)=>e.withTransaction(R(function*(){yield*O(t);let r=yield*e`
          SELECT payload_json FROM orchestration_v2_projection_runtime_requests
          WHERE thread_id = ${t} AND runtime_request_id = ${n}
        `;return r[0]===void 0?void 0:yield*Ra(r[0].payload_json)})).pipe(C(controlReadError(t))),getProviderControlContext=(t,n)=>e.withTransaction(R(function*(){yield*O(t);let[r,i,a,o]=yield*D([e`SELECT payload_json FROM orchestration_v2_projection_provider_threads
            WHERE provider_thread_id = ${n.providerThreadId} AND (
              thread_id = ${t}
              OR owner_node_id IN (${nodesOwningProviderThreads(t)})
              OR provider_thread_id IN (SELECT provider_thread_id FROM orchestration_v2_projection_subagents WHERE thread_id = ${t})
            )`,e`SELECT payload_json FROM orchestration_v2_projection_provider_turns
            WHERE thread_id = ${t} AND provider_turn_id = ${n.providerTurnId}`,n.attemptId===void 0?U([]):e`SELECT payload_json FROM orchestration_v2_projection_run_attempts
              WHERE thread_id = ${t} AND attempt_id = ${n.attemptId}`,n.messageId===void 0?U([]):e`SELECT payload_json FROM orchestration_v2_projection_messages
              WHERE thread_id = ${t} AND message_id = ${n.messageId}`]),s=r[0]===void 0?void 0:yield*Ia(r[0].payload_json),c=i[0]===void 0?void 0:yield*La(i[0].payload_json),l=a[0]===void 0?void 0:yield*Ma(a[0].payload_json),u=o[0]===void 0?void 0:yield*za(o[0].payload_json),d;if(n.messageId!==void 0&&c!==void 0){let n=yield*e`SELECT payload_json FROM orchestration_v2_projection_runs
            WHERE thread_id = ${t} AND json_extract(payload_json, '$.activeAttemptId') IS ${c.runAttemptId}
            ORDER BY ordinal ASC LIMIT 1`;n[0]!==void 0&&(d=yield*Z(n[0].payload_json))}return{providerThread:s,providerTurn:c,attempt:l,message:u,run:d}})).pipe(C(controlReadError(t))),getRunningTurnContext=t=>e.withTransaction(R(function*(){yield*O(t);let n=yield*e`SELECT payload_json FROM orchestration_v2_projection_runs
          INDEXED BY orchestration_v2_projection_runs_thread_status_idx
          WHERE thread_id = ${t} AND status = 'running' ORDER BY ordinal ASC LIMIT 1`,r=n[0]===void 0?void 0:yield*Z(n[0].payload_json);if(r===void 0)return{run:r,providerThread:void 0,providerTurn:void 0};let i=yield*e`SELECT payload_json FROM orchestration_v2_projection_provider_threads WHERE provider_thread_id = ${r.providerThreadId}`,a=yield*e`SELECT payload_json FROM orchestration_v2_projection_provider_turns
          WHERE provider_thread_id = ${r.providerThreadId}
            AND run_attempt_id = ${r.activeAttemptId}
            AND node_id = ${r.rootNodeId}
            AND status = 'running'`;return{run:r,providerThread:i[0]===void 0?void 0:yield*Ia(i[0].payload_json),providerTurn:a[0]===void 0?void 0:yield*La(a[0].payload_json)}})).pipe(C(controlReadError(t))),getThreadProviderContext=(t,n)=>e.withTransaction(R(function*(){let r=yield*E(t),i=yield*e`
          SELECT session.payload_json FROM orchestration_v2_projection_provider_sessions AS session
          JOIN orchestration_v2_projection_provider_session_bindings AS binding
            ON binding.provider_session_id = session.provider_session_id
          WHERE binding.thread_id = ${t}
          ORDER BY session.updated_at ASC, session.provider_session_id ASC
        `,a=n===void 0?[]:yield*e`
          SELECT payload_json FROM orchestration_v2_projection_provider_threads
          WHERE provider_thread_id = ${r.activeProviderThreadId}
             OR provider_thread_id = (
               SELECT provider_thread_id FROM orchestration_v2_projection_provider_threads
               WHERE thread_id = ${t} AND owner_node_id IS NULL
                 AND provider_instance_id = ${n}
               ORDER BY updated_at DESC, provider_thread_id ASC LIMIT 1
             )
          ORDER BY updated_at ASC, provider_thread_id ASC
        `;return{thread:r,providerSessions:yield*decodeRows(Fa,t)(i),providerThreads:yield*decodeRows(Ia,t)(a)}})).pipe(C(controlReadError(t))),getRuntimeResponseContext=(t,n)=>e.withTransaction(R(function*(){yield*O(t);let r=yield*getRuntimeRequest(t,n);if(r===void 0)return{request:r,node:void 0,item:void 0,session:void 0};let i=yield*e`SELECT payload_json FROM orchestration_v2_projection_nodes
          WHERE thread_id = ${t} AND node_id = ${r.nodeId}`,a=yield*e`SELECT payload_json FROM orchestration_v2_projection_turn_items
          WHERE thread_id = ${t} AND node_id = ${r.nodeId} AND type IN ('approval_request', 'user_input_request')
            AND json_extract(payload_json, '$.requestId') = ${n}
          ORDER BY ordinal ASC LIMIT 1`,o=r.responseCapability.type===`live`?yield*e`
          SELECT session.payload_json FROM orchestration_v2_projection_provider_sessions AS session
          JOIN orchestration_v2_projection_provider_session_bindings AS binding
            ON binding.provider_session_id = session.provider_session_id
          WHERE binding.thread_id = ${t} AND session.provider_session_id = ${r.responseCapability.providerSessionId}`:[];return{request:r,node:i[0]===void 0?void 0:yield*Na(i[0].payload_json),item:a[0]===void 0?void 0:yield*Q(a[0].payload_json),session:o[0]===void 0?void 0:yield*Fa(o[0].payload_json)}})).pipe(C(controlReadError(t))),getCheckpointContext=t=>e.withTransaction(R(function*(){if((yield*e`
            SELECT thread_id FROM orchestration_v2_projection_threads
            WHERE thread_id = ${t} LIMIT 1
          `).length===0)return yield*new ProjectionStoreThreadNotFoundError({threadId:t});let[n,r,i]=yield*D([e`
              SELECT run_id AS id, ordinal, status
              FROM orchestration_v2_projection_runs
              WHERE thread_id = ${t}
              ORDER BY ordinal ASC
            `,e`
              SELECT scope_id AS id, run_id AS "runId", kind,
                json_extract(payload_json, '$.cwd') AS cwd,
                json_extract(payload_json, '$.label') AS label,
                json_extract(payload_json, '$.repositoryPath') AS "repositoryPath"
              FROM orchestration_v2_projection_checkpoint_scopes
              WHERE thread_id = ${t}
              ORDER BY ordinal_within_parent ASC, scope_id ASC
            `,e`
              SELECT scope_id AS "scopeId", run_id AS "runId",
                ordinal_within_scope AS "ordinalWithinScope",
                app_run_ordinal AS "appRunOrdinal", status,
                json_extract(payload_json, '$.ref') AS ref
              FROM orchestration_v2_projection_checkpoints
              WHERE thread_id = ${t}
              ORDER BY scope_id ASC, ordinal_within_scope ASC
            `]);return yield*Ki({runs:n,checkpointScopes:r,checkpoints:i})})).pipe(C(e=>$(e)?e:new ProjectionStoreReadError({threadId:t,cause:e}))),j=I(`ProjectionStore.getCheckpointRefresh`)(function*(t,n){return yield*e.withTransaction(R(function*(){let r=(yield*e`
              SELECT t.thread_id, r.ordinal AS run_ordinal
              FROM orchestration_v2_projection_threads t
              LEFT JOIN orchestration_v2_projection_runs r
                ON r.run_id = ${n} AND r.thread_id = t.thread_id
              WHERE t.thread_id = ${t}
              LIMIT 1
            `)[0];if(r===void 0)return yield*new ProjectionStoreThreadNotFoundError({threadId:t});let i=r.run_ordinal,a=yield*e`
              SELECT s.scope_id AS id,
                json_extract(s.payload_json, '$.cwd') AS cwd,
                ${i===null?e`NULL`:e`CASE WHEN json_type(s.payload_json, '$.repositoryPath') = 'text'
                THEN (
                  SELECT 1 FROM orchestration_v2_projection_checkpoints c
                  WHERE c.scope_id = s.scope_id
                    AND c.ordinal_within_scope = ${i}
                    AND +c.thread_id = s.thread_id
                    AND c.run_id = ${n}
                  LIMIT 1
                ) END`} AS matched
              FROM orchestration_v2_projection_checkpoint_scopes s
              WHERE s.thread_id = ${t}
              ORDER BY s.ordinal_within_parent ASC, s.scope_id ASC
            `;return{scopes:(yield*Ji(a)).map(e=>({id:e.id,cwd:e.cwd,hasCheckpointForRun:e.matched!==null}))}}))},(e,t,n)=>e.pipe(C(e=>$(e)?e:new ProjectionStoreReadError({threadId:t,cause:e})))),getCheckpointCaptureContext=(t,n,r)=>e.withTransaction(R(function*(){let i=yield*e`
          SELECT json_extract(payload_json, '$.lineage.sideChat') AS side_chat,
            json_extract(payload_json, '$.projectId') AS project_id,
            json_extract(payload_json, '$.worktreePath') AS worktree_path
          FROM orchestration_v2_projection_threads WHERE thread_id = ${t} LIMIT 1`;if(i[0]===void 0)return yield*new ProjectionStoreThreadNotFoundError({threadId:t});let a=yield*e`
          SELECT payload_json FROM orchestration_v2_projection_runs
          WHERE thread_id = ${t} AND run_id = ${n.runId}`,o=a[0]===void 0?void 0:yield*Z(a[0].payload_json),s=e`(status = 'ready' OR (status IN ('missing', 'error') AND run_id IS NOT NULL))`,[c,l,u,d,f,p]=yield*D([e`SELECT payload_json FROM orchestration_v2_projection_nodes
            WHERE thread_id = ${t} AND node_id = ${o?.rootNodeId??null}`,e`SELECT payload_json FROM orchestration_v2_projection_checkpoint_scopes
            WHERE thread_id = ${t} AND scope_id = ${n.scopeId}`,e`SELECT payload_json FROM orchestration_v2_projection_provider_threads
            WHERE provider_thread_id = ${o?.providerThreadId??null}
              AND (thread_id = ${t}
                OR owner_node_id IN (${nodesOwningProviderThreads(t)})
                OR provider_thread_id IN (SELECT provider_thread_id FROM orchestration_v2_projection_subagents WHERE thread_id = ${t}))`,e`SELECT ordinal_within_scope AS ordinal
            FROM orchestration_v2_projection_checkpoints
            WHERE thread_id = ${t} AND scope_id = ${n.scopeId}
              AND ${s}
              ${r?.preservedCheckpoints===`baselines`?e`AND ordinal_within_scope IN (0, ${o===void 0?null:Math.max(0,o.ordinal-1)})`:e``}`,e`SELECT payload_json FROM orchestration_v2_projection_checkpoint_scopes
            WHERE thread_id = ${t} AND kind = 'manual' ORDER BY scope_id ASC`,e`SELECT scope_id
            FROM orchestration_v2_projection_checkpoints
            WHERE +thread_id = ${t}
              AND ordinal_within_scope = ${Math.max(0,(o?.ordinal??0)-1)}
              AND scope_id IN (SELECT scope_id FROM orchestration_v2_projection_checkpoint_scopes
                WHERE thread_id = ${t} AND kind = 'manual')
              AND ${s}`]);return{run:o,rootNode:c[0]===void 0?void 0:yield*Na(c[0].payload_json),scope:l[0]===void 0?void 0:yield*Ha(l[0].payload_json),providerThread:u[0]===void 0?void 0:yield*Ia(u[0].payload_json),preservedCheckpointOrdinals:d.map(({ordinal:e})=>e),sideChat:i[0].side_chat===1,thread:{projectId:i[0].project_id,worktreePath:i[0].worktree_path},repositoryScopes:yield*decodeRows(Ha,t)(f),repositoryScopesWithBaseline:p.map(e=>e.scope_id)}})).pipe(C(controlReadError(t))),getCheckpointRollbackContext=(t,n)=>e.withTransaction(R(function*(){let r=yield*E(t),[i,a,o]=yield*D([e`SELECT payload_json FROM orchestration_v2_projection_provider_threads
            WHERE provider_thread_id = ${n.providerThreadId}
              AND (thread_id = ${t}
                OR owner_node_id IN (${nodesOwningProviderThreads(t)})
                OR provider_thread_id IN (SELECT provider_thread_id FROM orchestration_v2_projection_subagents WHERE thread_id = ${t}))`,e`SELECT payload_json FROM orchestration_v2_projection_checkpoints
            WHERE thread_id = ${t} AND checkpoint_id = ${n.checkpointId}`,e`SELECT payload_json FROM orchestration_v2_projection_checkpoint_scopes
            WHERE thread_id = ${t} AND scope_id = ${n.scopeId}`]),s=i[0]===void 0?void 0:yield*Ia(i[0].payload_json),c=a[0]===void 0?void 0:yield*Ua(a[0].payload_json),l=o[0]===void 0?void 0:yield*Ha(o[0].payload_json),u={thread:r,providerThread:s,checkpoint:c,scope:l,discardedInlineHandoffs:[],providerSession:void 0,targetAttempt:void 0,providerTurns:[],rolledBackAttemptIds:[],runsToRollback:[],rootNodes:[],staleCheckpoints:[]};if(s===void 0||s.providerSessionId===null||c===void 0||l===void 0||c.scopeId!==l.id||c.status===`stale`||s.id!==r.activeProviderThreadId||s.providerInstanceId!==r.modelSelection.instanceId)return u;let d=c.appRunOrdinal??c.ordinalWithinScope,f;if(l.kind===`root_run`&&In(c)){let n=yield*e`
                SELECT source.payload_json AS source, handoff.payload_json AS handoff
                FROM orchestration_v2_projection_runs AS source
                JOIN orchestration_v2_projection_runs AS destination
                  ON destination.thread_id = source.thread_id AND destination.ordinal = source.ordinal + 1
                JOIN orchestration_v2_projection_context_handoffs AS handoff
                  ON handoff.context_handoff_id = json_extract(destination.payload_json, '$.contextHandoffId')
                WHERE source.thread_id = ${t} AND source.ordinal = ${d}
                  AND source.status = 'failed' AND handoff.thread_id = source.thread_id
                  AND json_extract(destination.payload_json, '$.rootNodeId') = ${c.nodeId}
              `;n[0]!==void 0&&(f=an(s,yield*Z(n[0].source),[yield*Wa(n[0].handoff)]))}let[p,m,h,g,_,v]=yield*D([e`SELECT attempt.attempt_id AS id, attempt.provider_turn_id AS "providerTurnId"
            FROM orchestration_v2_projection_run_attempts AS attempt
            JOIN orchestration_v2_projection_runs AS run
              ON attempt.attempt_id = json_extract(run.payload_json, '$.activeAttemptId')
            WHERE run.thread_id = ${t} AND run.ordinal = ${d}
              AND run.status != 'rolled_back' AND attempt.thread_id = ${t}`,e`SELECT payload_json FROM orchestration_v2_projection_runs
            WHERE thread_id = ${t} AND ordinal > ${d}
              AND status IN ('completed', 'interrupted', 'failed', 'cancelled')
            ORDER BY ordinal ASC`,e`SELECT EXISTS (
            SELECT 1 FROM orchestration_v2_projection_runs
            WHERE thread_id = ${t}
              AND status IN ('running', 'waiting')
          ) AS active`,e`SELECT session.payload_json
            FROM orchestration_v2_projection_provider_sessions AS session
            JOIN orchestration_v2_projection_provider_session_bindings AS binding
              ON binding.provider_session_id = session.provider_session_id
            WHERE binding.thread_id = ${t}
              AND session.provider_session_id = ${s.providerSessionId}`,e`SELECT attempt.attempt_id AS id
            FROM orchestration_v2_projection_runs AS run
              INDEXED BY orchestration_v2_projection_runs_thread_status_idx
            CROSS JOIN orchestration_v2_projection_run_attempts AS attempt
              ON attempt.run_id = run.run_id
            WHERE run.thread_id = ${t} AND run.status = 'rolled_back'
              AND attempt.thread_id = ${t}`,e`SELECT payload_json FROM orchestration_v2_projection_checkpoints
            WHERE thread_id = ${t} AND status <> 'stale'
              -- Baselines carry no app run ordinal; theirs is the run's ordinal.
              AND ((scope_id = ${l.id}
                  AND COALESCE(app_run_ordinal, ordinal_within_scope) > ${d})
                -- Repository checkpoints carry no app run ordinal; theirs is the run's ordinal.
                OR (ordinal_within_scope > ${d} AND scope_id IN (
                  SELECT scope_id FROM orchestration_v2_projection_checkpoint_scopes
                  WHERE thread_id = ${t} AND kind = 'manual')))
            ORDER BY scope_id = ${l.id} DESC, scope_id ASC, ordinal_within_scope ASC`]),y=(yield*$i(p))[0],b=yield*decodeRows(Z,t)(m),x=b.map(e=>e.id),[S,C,ee,te]=yield*D([e`SELECT payload_json FROM orchestration_v2_projection_nodes
            WHERE thread_id = ${t} AND ${e.in(`node_id`,b.map(e=>e.rootNodeId))}
            ORDER BY node_id ASC`,e`SELECT payload_json FROM orchestration_v2_projection_provider_turns
            WHERE thread_id = ${t} AND (
              provider_thread_id = ${s.id}
              OR provider_turn_id = ${y?.providerTurnId??null}
              OR run_attempt_id = ${y?.id??null})
            ORDER BY provider_thread_id ASC, ordinal ASC`,x.length===0?U([]):e`SELECT payload_json FROM orchestration_v2_projection_context_handoffs
            WHERE thread_id = ${t}
              AND to_provider_thread_id = ${s.id}
              AND json_extract(payload_json, '$.delivery.status') = 'inline'
              AND (
                json_extract(payload_json, '$.delivery.runId') IN ${e.in(x)}
                OR (
                  json_extract(payload_json, '$.delivery.runId') IS NULL
                  AND target_run_id IN ${e.in(x)}
                )
              )
            ORDER BY rowid ASC`,x.length===0?U([]):e`SELECT payload_json FROM orchestration_v2_projection_plans
            WHERE thread_id = ${t} AND status <> 'superseded'
              AND run_id IN ${e.in(x)}
            ORDER BY plan_id ASC`]);return{...u,rewindHandoff:f,discardedPlans:yield*decodeRows(Ba,t)(te),discardedInlineHandoffs:yield*decodeRows(Wa,t)(ee),targetAttempt:y,runsToRollback:b,hasActiveRun:h[0]?.active===1,providerSession:g[0]===void 0?void 0:yield*Fa(g[0].payload_json),rolledBackAttemptIds:_.map(({id:e})=>e),rootNodes:yield*decodeRows(Na,t)(S),providerTurns:yield*decodeRows(La,t)(C),staleCheckpoints:yield*decodeRows(Ua,t)(v)}})).pipe(C(controlReadError(t))),getRunMessage=(t,n)=>e.withTransaction(R(function*(){yield*O(t);let r=yield*e`
          SELECT message.payload_json FROM orchestration_v2_projection_messages AS message
          JOIN orchestration_v2_projection_runs AS run
            ON message.message_id = json_extract(run.payload_json, '$.userMessageId')
          WHERE run.thread_id = ${t} AND run.run_id = ${n}
            AND message.thread_id = ${t}`;return r[0]===void 0?void 0:yield*za(r[0].payload_json)})).pipe(C(controlReadError(t))),getDelegatedChildControls=(t,{taskIds:n,windowSize:r})=>e.withTransaction(R(function*(){let i=yield*getThreadRecords(t,[`messages`,`subagents`,`providerThreads`,`turnItems`],{messageRoles:[`user`],delegatedTaskMessagesOnly:!0,turnItemTypes:[`user_message`],turnItemStatuses:[`pending`]}),a=yield*e`
              SELECT payload_json, completed_at FROM orchestration_v2_projection_runs
              WHERE thread_id = ${t}
                AND status <> 'queued'
                AND NOT (status = 'cancelled' AND json_extract(payload_json, '$.startedAt') IS NULL)
              ORDER BY (completed_at IS NULL) DESC, completed_at DESC, ordinal DESC, run_id DESC
              LIMIT ${r}
            `,o=yield*decodeRows(Z,t)(a),s=o.length<r?void 0:o.at(-1),c=a.at(-1)?.completed_at??null,l=c===null?void 0:s,u=yield*(s!==void 0&&l===void 0?e`
              SELECT payload_json FROM orchestration_v2_projection_runs
              WHERE thread_id = ${t}`:e`
              SELECT payload_json FROM orchestration_v2_projection_runs
              WHERE thread_id = ${t}
                AND status IN ('preparing', 'queued', 'starting', 'running', 'waiting')
              UNION
              SELECT payload_json FROM orchestration_v2_projection_runs
              WHERE thread_id = ${t} AND json_valid(payload_json)
                AND json_extract(payload_json, '$.delegatedTaskId') IS NOT NULL
                AND json_extract(payload_json, '$.delegatedTaskId')
                  IN (SELECT value FROM json_each(${X(n)}))
              UNION
              -- Unstarted cancelled runs are outside the window's index.
              SELECT payload_json FROM orchestration_v2_projection_runs
              WHERE thread_id = ${t} AND status = 'cancelled'
                ${l===void 0?e``:e`AND (completed_at IS NULL OR completed_at >= ${c})`}`).pipe(B(decodeRows(Z,t))),d=new Map([...o,...u].map(e=>[e.id,e])),f=/* @__PURE__ */ new Set;for(;;){let e=[...new Set(i.messages.flatMap(e=>e.runId!==null&&e.delegatedCompletion!==void 0&&d.has(e.delegatedCompletion.parentRunId)&&!d.has(e.runId)&&!f.has(e.runId)?[e.runId]:[]))];if(e.length===0)break;for(let t of e)f.add(t);let n=yield*getThreadRecords(t,[`runs`],{runIds:e});for(let e of n.runs)d.set(e.id,e)}return{...i,runs:[...d.values()].toSorted((e,t)=>e.ordinal-t.ordinal),runsFloor:l}})).pipe(C(controlReadError(t))),getRun=(t,n)=>e.withTransaction(R(function*(){yield*O(t);let r=yield*e`
          SELECT payload_json FROM orchestration_v2_projection_runs
          WHERE run_id = ${n} AND thread_id = ${t}`;return r[0]===void 0?void 0:yield*Z(r[0].payload_json)})).pipe(C(controlReadError(t))),canStartQueuedRun=t=>e.withTransaction(R(function*(){return yield*O(t),(yield*e`
          SELECT 1 AS ready FROM orchestration_v2_projection_threads AS thread
          WHERE thread.thread_id = ${t} AND thread.archived_at IS NULL AND thread.deleted_at IS NULL
            AND EXISTS (SELECT 1 FROM orchestration_v2_projection_runs
              WHERE thread_id = ${t} AND status = 'queued'
                AND json_extract(payload_json, '$.queueHeld') IS NOT 1)
            AND NOT EXISTS (SELECT 1 FROM orchestration_v2_projection_runs
              WHERE thread_id = ${t}
                AND status IN ('preparing', 'starting', 'running', 'waiting'))`).length>0})).pipe(C(controlReadError(t))),getHeldQueuedRuns=t=>e`
        SELECT payload_json FROM orchestration_v2_projection_runs
          INDEXED BY orchestration_v2_projection_runs_thread_status_idx
        WHERE thread_id = ${t} AND status = 'queued'
          AND json_extract(payload_json, '$.queueHeld') IS 1
        ORDER BY ordinal ASC
      `.pipe(B(decodeRows(Z,t)),C(controlReadError(t))),getMessageCount=t=>e`SELECT COUNT(*) AS count FROM orchestration_v2_projection_messages WHERE thread_id = ${t}`.pipe(N(e=>e[0]?.count??0),C(controlReadError(t))),getTranscriptByteFloor=(t,n)=>e`
        WITH tool_rows AS (
          SELECT payload_json FROM orchestration_v2_projection_turn_items
          WHERE thread_id = ${t}
            AND (
              type = 'dynamic_tool'
              OR (type = 'command_execution' AND status NOT IN ('pending', 'running', 'waiting'))
            )
            AND (run_id IS NULL OR run_id NOT IN (
              SELECT run_id FROM orchestration_v2_projection_runs
              WHERE thread_id = ${t} AND status = 'rolled_back'
            ))
        )
        SELECT CASE
          WHEN (SELECT COALESCE(SUM(octet_length(payload_json)), 0) FROM tool_rows) <= ${n}
            THEN 0
          ELSE (
            -- json_valid is false past SQLite's nesting limit, where json_tree would fail.
            SELECT COALESCE(SUM(CASE WHEN json_valid(payload_json) THEN (
              SELECT COALESCE(SUM(octet_length(leaf.value)), 0)
              FROM json_tree(tool_rows.payload_json, '$.output') AS leaf
              WHERE leaf.type = 'text'
            ) ELSE 0 END), 0)
            FROM tool_rows
          )
        END AS bytes
      `.pipe(N(e=>e[0]?.bytes??0),C(controlReadError(t))),getRunCount=t=>e`SELECT COUNT(*) AS count FROM orchestration_v2_projection_runs WHERE thread_id = ${t}`.pipe(N(e=>e[0]?.count??0),C(controlReadError(t))),getSubagentCount=t=>e`SELECT COUNT(*) AS count FROM orchestration_v2_projection_subagents WHERE thread_id = ${t}`.pipe(N(e=>e[0]?.count??0),C(controlReadError(t))),listAppOwnedChildThreadIds=t=>e`SELECT child_thread_id
        FROM orchestration_v2_projection_subagents
        WHERE thread_id = ${t} AND origin = 'app_owned' AND child_thread_id IS NOT NULL
        ORDER BY COALESCE(started_at, ''), subagent_id ASC`.pipe(N(e=>[...new Set(e.map(e=>G.make(e.child_thread_id)))]),C(controlReadError(t))),listLiveNestedThreads=t=>e`SELECT
          t.thread_id,
          json_extract(t.payload_json, '$.lineage.parentThreadId') AS parent_thread_id
        FROM orchestration_v2_projection_threads t
        WHERE CASE WHEN json_valid(t.payload_json)
            THEN json_extract(t.payload_json, '$.lineage.rootThreadId') END = (
            SELECT json_extract(member.payload_json, '$.lineage.rootThreadId')
            FROM orchestration_v2_projection_threads member
            WHERE member.thread_id = ${t}
          )
          AND t.deleted_at IS NULL
          AND json_extract(t.payload_json, '$.lineage.parentThreadId') IS NOT NULL
          AND (json_extract(t.payload_json, '$.lineage.relationshipToParent') = 'subagent'
            OR json_extract(t.payload_json, '$.lineage.sideChat') = 1)
        ORDER BY t.thread_id`.pipe(N(e=>e.map(e=>({threadId:G.make(e.thread_id),parentThreadId:G.make(e.parent_thread_id)}))),C(controlReadError(t))),pe=I(`ProjectionStore.hasPendingDelegatedCompletion`)(t=>e`SELECT 1 FROM orchestration_v2_projection_subagents AS task
        LEFT JOIN orchestration_v2_projection_runs AS owner ON owner.run_id = task.run_id
        WHERE task.child_thread_id = ${t} AND task.origin = 'app_owned'
          AND (json_extract(task.payload_json, '$.result') IS NULL
            OR (task.completion_delivery_state = 'claimed'
              AND json_extract(owner.payload_json, '$.delegatedCompletion.disposition') = 'open'
              AND json_type(owner.payload_json, '$.delegatedCompletion.delivery') = 'object'))
        LIMIT 1`.pipe(N(e=>e.length>0),C(controlReadError(t)))),getNextTurnItemOrdinal=t=>e`SELECT MAX(ordinal) AS ordinal
        FROM orchestration_v2_projection_turn_items WHERE thread_id = ${t}`.pipe(N(e=>(e[0]?.ordinal??0)+1),C(controlReadError(t))),getTurnItem=({threadId:t,itemId:n})=>e`SELECT payload_json
        FROM orchestration_v2_projection_turn_items
        WHERE turn_item_id = ${n} AND thread_id = ${t}`.pipe(B(e=>e[0]===void 0?U(null):Q(e[0].payload_json)),B(n=>{if(n?.type!==`notification`||n.detail?.trim()||n.runId===null)return U(n);let r=wr(n);return r===void 0?U(n):e`
            SELECT DISTINCT trim(json_extract(payload_json, '$.input'), ${Sr}) AS command
            FROM orchestration_v2_projection_turn_items
            WHERE thread_id = ${t} AND run_id = ${n.runId}
              AND ordinal < ${n.ordinal} AND type = 'command_execution'
              AND provider_thread_id IS ${n.providerThreadId}
              AND substr(ltrim(json_extract(payload_json, '$.input'), ${Sr}), 1, length(${r})) = ${r}
            LIMIT 2
          `.pipe(N(e=>e.length===1?{...n,detail:e[0].command}:n))}),C(controlReadError(t))),lastRunsShownByLiveForks=(t,n)=>e`
        WITH RECURSIVE showing(thread_id, deleted_at, through) AS (
          SELECT fork.thread_id, fork.deleted_at, fork_run.ordinal
          FROM orchestration_v2_projection_context_transfers AS transfer
          JOIN orchestration_v2_projection_threads AS fork
            ON fork.thread_id = transfer.target_thread_id
          JOIN orchestration_v2_projection_runs AS fork_run
            ON fork_run.run_id = json_extract(fork.payload_json, '$.forkedFrom.runId')
          WHERE transfer.source_thread_id = ${t}
            AND transfer.type = 'fork'
            AND fork_run.thread_id = ${t}
            AND json_extract(fork.payload_json, '$.forkedFrom.type') = 'run'
            AND json_extract(fork.payload_json, '$.forkedFrom.threadId') = ${t}
            AND json_extract(fork.payload_json, '$.lineage.sideChat') IS NOT 1
          UNION
          SELECT child.thread_id, child.deleted_at, showing.through
          FROM showing
          JOIN orchestration_v2_projection_context_transfers AS transfer
            ON transfer.source_thread_id = showing.thread_id AND transfer.type = 'fork'
          JOIN orchestration_v2_projection_threads AS child
            ON child.thread_id = transfer.target_thread_id
          WHERE json_extract(child.payload_json, '$.forkedFrom.type') = 'run'
            AND json_extract(child.payload_json, '$.forkedFrom.threadId') = showing.thread_id
            AND json_extract(child.payload_json, '$.lineage.sideChat') IS NOT 1
        )
        SELECT
          MAX(through) AS with_fork,
          MAX(CASE WHEN thread_id <> ${n} THEN through END) AS without_fork
        FROM showing
        WHERE deleted_at IS NULL
      `.pipe(N(e=>e[0]??{with_fork:null,without_fork:null})),runOrdinalBetween=(t,n,r)=>e`
      COALESCE((
        SELECT run.ordinal FROM orchestration_v2_projection_runs AS run
        WHERE run.run_id = ${e.literal(t)}
      ), -1) BETWEEN ${n} AND ${r}
    `,ge=I(`ProjectionStore.runAttachmentIds`)(function*(t,n,r){let[i,a,o]=yield*D([e`
      SELECT DISTINCT json_extract(attachment.value, '$.id') AS id
      FROM orchestration_v2_projection_messages AS message,
        json_each(message.payload_json, '$.attachments') AS attachment
      WHERE message.thread_id = ${t}
        AND ${runOrdinalBetween(`message.run_id`,n,r)}
    `,e`
      SELECT item.payload_json
      FROM orchestration_v2_projection_turn_items AS item
      WHERE item.thread_id = ${t}
        AND item.type = 'dynamic_tool'
        AND (item.payload_json LIKE '%htmlRender%'
          OR item.payload_json LIKE ${`%${Jn}%`}
          OR item.payload_json LIKE '%preview_recording_stop%')
        AND ${runOrdinalBetween(`item.run_id`,n,r)}
    `,e`
      SELECT DISTINCT json_extract(attachment.value, '$.id') AS id
      FROM orchestration_v2_projection_turn_items AS item,
        json_each(item.payload_json, '$.questionAnswer.attachmentsByQuestionId') AS question,
        json_each(question.value) AS attachment
      WHERE item.thread_id = ${t}
        AND item.type = 'user_input_request'
        AND ${runOrdinalBetween(`item.run_id`,n,r)}
    `]);return[...i.map(e=>e.id),...o.map(e=>e.id),...Un(t,a.map(e=>{let t=parseEncodedPayload(e.payload_json);return{toolName:typeof t.toolName==`string`?t.toolName:null,output:t.output}}))]}),_e=I(`ProjectionStore.unshownRunAttachmentIds`)(function*(e,t,n){let r=yield*ge(e,t,n);if(t<=-1||r.length===0)return r;let i=new Set(yield*ge(e,-1,t-1));return r.filter(e=>!i.has(e))}),P=I(`ProjectionStore.getThreadAttachmentIds`)(function*(t,n){let r=yield*e`
          WITH RECURSIVE source(thread_id) AS (
            SELECT json_extract(thread.payload_json, '$.forkedFrom.threadId')
            FROM orchestration_v2_projection_threads AS thread
            WHERE thread.thread_id = ${t}
              AND json_extract(thread.payload_json, '$.forkedFrom.type') = 'run'
              AND json_extract(thread.payload_json, '$.lineage.sideChat') IS NOT 1
            UNION
            SELECT json_extract(thread.payload_json, '$.forkedFrom.threadId')
            FROM orchestration_v2_projection_threads AS thread
            JOIN source USING (thread_id)
            WHERE thread.deleted_at IS NOT NULL
              AND json_extract(thread.payload_json, '$.forkedFrom.type') = 'run'
              AND json_extract(thread.payload_json, '$.lineage.sideChat') IS NOT 1
          )
          SELECT thread.thread_id
          FROM source
          JOIN orchestration_v2_projection_threads AS thread USING (thread_id)
          WHERE thread.deleted_at IS NOT NULL
        `,afterRun=e=>e===null?-1:e+1,i=yield*lastRunsShownByLiveForks(t,t),a=yield*xe(n?.includeShownByLiveFork?[]:r,({thread_id:e})=>lastRunsShownByLiveForks(e,t).pipe(B(t=>t.with_fork===null?U([]):_e(e,afterRun(t.without_fork),t.with_fork)))),o=yield*e`
          SELECT DISTINCT json_extract(attachment.value, '$.id') AS id
          FROM orchestration_v2_projection_threads AS thread,
            json_each(thread.payload_json, '$.guestShare.messages') AS message,
            json_each(message.value, '$.attachments') AS attachment
          WHERE thread.thread_id = ${t}
            AND json_extract(message.value, '$.status') = 'pending'
        `;return[.../* @__PURE__ */ new Set([...yield*_e(t,n?.includeShownByLiveFork?-1:afterRun(i.with_fork),2**53-1),...o.map(e=>e.id),...a.flat()])]},(e,t)=>e.pipe(C(e=>new ProjectionStoreReadError({threadId:t,cause:e})))),ve=I(`ProjectionStore.getMessagesById`)(function*(t,n){if(n.length===0)return/* @__PURE__ */ new Map;let r=yield*e`
          SELECT message.payload_json
          FROM json_each(${X([...new Set(n)])}) AS requested
          CROSS JOIN orchestration_v2_projection_messages AS message
            ON message.message_id = requested.value
          WHERE message.thread_id = ${t}
        `,i=yield*decodeRows(za,t)(r);return new Map(i.map(e=>[e.id,e]))},(e,t)=>e.pipe(C(controlReadError(t)))),ye=I(`ProjectionStore.getForkSourceRunIds`)(function*(t){let n=yield*e`
          SELECT COALESCE(fork.fork_run_ids_json, (
            SELECT json_group_array(run.run_id)
            FROM orchestration_v2_projection_runs AS run
            WHERE run.thread_id = json_extract(fork.payload_json, '$.forkedFrom.threadId')
              AND run.ordinal <= (
                SELECT ordinal FROM orchestration_v2_projection_runs
                WHERE run_id = json_extract(fork.payload_json, '$.forkedFrom.runId')
              )
              AND NOT COALESCE(
                run.status = 'rolled_back' AND julianday(run.completed_at) < julianday(fork.created_at), 0
              )
          )) AS run_ids
          FROM orchestration_v2_projection_threads AS fork WHERE fork.thread_id = ${t}
        `;return yield*ka(n[0]?.run_ids??`[]`)},(e,t)=>e.pipe(C(controlReadError(t)))),getThreadRecords=(t,n,r)=>e.withTransaction(g(t,void 0,n,r)).pipe(N(e=>Object.fromEntries([[`thread`,e.thread],...n.map(t=>[t,e[t]])])),C(controlReadError(t))),be=I(`ProjectionStore.getRunProviderRecords`)(function*(e,t,n){let r=yield*getThreadRecords(e,[`runs`,`nodes`],{runIds:[t],nodeIds:[n]}),i=r.runs[0],a=i?.activeAttemptId==null?[]:[i.activeAttemptId],o=yield*getThreadRecords(e,[`providerThreads`,`providerTurns`,`attempts`],{providerThreadIds:i?.providerThreadId==null?[]:[i.providerThreadId],providerTurnAttemptIds:a,attemptIds:a}),s=o.attempts[0]?.providerTurnId;if(o.providerTurns.length>0||s==null)return{...r,...o};let{providerTurns:c}=yield*getThreadRecords(e,[`providerTurns`],{providerTurnIds:[s]});return{...r,...o,providerTurns:c}},(t,n,r,i)=>e.withTransaction(t).pipe(C(controlReadError(n)))),De=I(`ProjectionStore.getRunCardRecords`)(function*(e,t,n,r){let i=yield*be(e,t,n),{turnItems:a}=yield*getThreadRecords(e,[`turnItems`],{turnItemTypes:[r]});return{...i,turnItems:a}},(t,n)=>e.withTransaction(t).pipe(C(controlReadError(n)))),getThreadSnapshot=t=>e.withTransaction(R(function*(){let n=yield*getThreadProjection(t);return n.thread.deletedAt===null?{schemaVersion:2,snapshotSequence:(yield*e`
            SELECT MAX(sequence) AS snapshot_sequence
            FROM orchestration_events
            WHERE application_event_version = 2
              AND aggregate_kind = 'thread'
              AND stream_id = ${t}
          `)[0]?.snapshot_sequence??0,projection:n}:yield*new ProjectionStoreThreadNotFoundError({threadId:t})})).pipe(C(e=>$(e)||Ka(e)?e:new ProjectionStoreReadError({threadId:t,cause:e}))),timelineIndexCacheKey=(e,t)=>`${t?`work`:`plain`}:${e}`,ke=I(`ProjectionStore.readTimelineIndex`)(function*(t,n,r=!1){let i=yield*getThreadRecords(t,[`runs`,`attempts`]),a=yield*e`SELECT item.turn_item_id, item.run_id, item.node_id, item.parent_item_id, item.type, item.status, item.ordinal,
          ${r?e`item.inline_work_output`:e`0`} AS persistent_output,
          ${r?e`attempt.attempt_id`:e`NULL`} AS attempt_id,
          ${r?e`attempt.status`:e`NULL`} AS attempt_status,
          CASE WHEN item.type = 'user_message' THEN json_extract(item.payload_json, '$.inputIntent') END AS input_intent,
          CASE WHEN item.type = 'user_message' THEN json_extract(item.payload_json, '$.createdBy') END AS created_by,
          CASE WHEN item.type IN ('user_message', 'assistant_message') THEN json_extract(item.payload_json, '$.messageId') END AS message_id
        FROM orchestration_v2_projection_turn_items AS item
        ${r?e`LEFT JOIN orchestration_v2_projection_nodes AS node ON node.node_id = item.node_id
        LEFT JOIN orchestration_v2_projection_run_attempts AS attempt ON attempt.attempt_id = (
          SELECT attempt_id FROM orchestration_v2_projection_run_attempts
          WHERE run_id = item.run_id AND root_node_id = COALESCE(node.root_node_id, item.node_id)
          ORDER BY attempt_ordinal DESC LIMIT 1
        )`:e``}
        WHERE item.thread_id = ${t}
        ORDER BY item.ordinal ASC, item.turn_item_id ASC`,o=new Map(i.runs.map(e=>[String(e.id),e.status])),s=a.map(e=>({id:W.make(e.turn_item_id),threadId:t,runId:e.run_id===null?null:K.make(e.run_id),nodeId:e.node_id===null?null:Kt.make(e.node_id),parentItemId:e.parent_item_id===null?null:W.make(e.parent_item_id),type:e.type,status:e.status,ordinal:e.ordinal,runStatus:e.run_id===null?void 0:o.get(e.run_id),attemptId:e.attempt_id,attemptStatus:e.attempt_status,persistentOutput:e.persistent_output===1,...e.input_intent===null?{}:{inputIntent:e.input_intent},...e.created_by===null?{}:{createdBy:e.created_by},...e.message_id===null?{}:{messageId:un.make(e.message_id)}})),c=s.map(e=>({sourceThreadId:t,sourceItemId:e.id,visibility:`local`,item:e})),l=Dr({runs:i.runs,attempts:i.attempts,items:s}),u=c.filter(e=>l(e.item)),d=inheritedRunFork(i.thread);if(d===null||n.has(d.threadId))return{records:i,threadIds:[t],local:c,visible:u};let f=yield*ke(d.threadId,/* @__PURE__ */ new Set([...n,t]),r),p=f.records.runs.find(e=>e.id===d.runId),m=[];if(p!==void 0){let e=forkMemberRunOrdinals(f.records.runs,yield*ye(t)),n=createInheritedTurnItemVisibility({runs:f.records.runs,attempts:f.records.attempts,items:f.local.map(e=>e.item)});m=[...f.visible.filter(e=>e.item.threadId!==d.threadId||e.item.type===`fork`),...f.local.filter(t=>n(t.item)&&isTurnItemAtOrBeforeRun({historyOrigin:f.records.thread.historyOrigin,itemRunId:t.item.runId,runOrdinalById:e,sourceRunOrdinal:p.ordinal}))].map(e=>({...e,visibility:`inherited`}))}let h=makeForkMarkerTurnItem({targetProjection:i,sourceThreadId:d.threadId,sourceRunId:d.runId});return{records:i,threadIds:[t,...f.threadIds],local:c,visible:[...m,{sourceThreadId:d.threadId,sourceItemId:h.id,visibility:`synthetic`,item:h,synthetic:h},...u]}},(e,t,n)=>e.pipe(C(e=>$(e)||Ka(e)?e:new ProjectionStoreReadError({threadId:t,cause:e})))),latestThreadEventSequence=(t,n)=>e`SELECT COALESCE(MAX(sequence), 0) AS sequence
        FROM orchestration_events INDEXED BY idx_orchestration_events_agent_stream_sequence
        WHERE application_event_version = 2
        AND aggregate_kind = 'thread' AND stream_id IN ${e.in(n)}`.pipe(N(e=>e[0]?.sequence??0),C(e=>new ProjectionStoreReadError({threadId:t,cause:e}))),Ae=I(`ProjectionStore.readSnapshotTimelineIndex`)(function*(e,t){let n=timelineIndexCacheKey(e,t),r=o.get(n),i=r!==void 0&&(yield*latestThreadEventSequence(e,r.index.threadIds))===r.sequence?r.index:yield*ke(e,/* @__PURE__ */ new Set,t),a=i===r?.index?r.sequence:yield*latestThreadEventSequence(e,i.threadIds);o.delete(n),o.set(n,{sequence:a,index:i});let s=o.keys().next();return o.size>8&&s.done!==!0&&o.delete(s.value),i}),{searchThread:je,searchThreadStream:Me}=yield*ki(e=>ke(e,/* @__PURE__ */ new Set).pipe(N(e=>e.visible))),Ne=I(`ProjectionStore.readTurnFoldItemMeta`)(function*(t,n){if(n.length===0)return/* @__PURE__ */ new Map;let r=yield*ra(n.map(e=>({threadId:String(e.sourceThreadId),id:e.runId}))),i=yield*e`
        SELECT
          base.thread_id,
          base.run_id,
          base.turn_item_id,
          ${boundAssistantFoldTextSql(e`base.assistant_raw_text`)} AS assistant_text,
          base.assistant_phase,
          base.assistant_delivery,
          base.assistant_streaming,
          base.assistant_has_attachments,
          base.is_workflow_subagent,
          base.tool_name,
          base.has_question_answer,
          base.is_workspace_preparation
        FROM (
          SELECT
            item.thread_id,
            item.run_id,
            item.turn_item_id,
            CASE WHEN item.type = 'assistant_message' THEN json_extract(item.payload_json, '$.text') END AS assistant_raw_text,
            CASE WHEN item.type = 'assistant_message' THEN json_extract(item.payload_json, '$.phase') END AS assistant_phase,
            CASE WHEN item.type = 'assistant_message' THEN json_extract(item.payload_json, '$.delivery') END AS assistant_delivery,
            CASE WHEN item.type = 'assistant_message' THEN json_extract(item.payload_json, '$.streaming') END AS assistant_streaming,
            ${assistantHasAttachmentsSql(e`item`)} AS assistant_has_attachments,
            ${isWorkflowSubagentSql(e`item`)} AS is_workflow_subagent,
            CASE WHEN item.type = 'dynamic_tool' THEN json_extract(item.payload_json, '$.toolName') END AS tool_name,
            CASE WHEN item.type = 'user_input_request' AND json_type(item.payload_json, '$.questionAnswer') IS NOT NULL THEN 1 ELSE 0 END AS has_question_answer,
            CASE WHEN item.type = 'command_execution' AND json_extract(item.payload_json, '$.input') = 'Preparing workspace' THEN 1 ELSE 0 END AS is_workspace_preparation
          FROM json_each(${r}) AS wanted
          CROSS JOIN orchestration_v2_projection_turn_items AS item
            INDEXED BY orchestration_v2_projection_turn_items_thread_run_idx
            ON item.thread_id = json_extract(wanted.value, '$.threadId')
              AND item.run_id = json_extract(wanted.value, '$.id')
          WHERE item.type IN ('assistant_message', 'subagent', 'dynamic_tool', 'user_input_request')
            OR (item.type = 'command_execution' AND json_extract(item.payload_json, '$.input') = 'Preparing workspace')
        ) AS base
      `,a=/* @__PURE__ */ new Map;for(let e of n)a.set(e.key,/* @__PURE__ */ new Map);for(let e of i){let t=a.get(`${e.thread_id}:${e.run_id}`);if(t===void 0)continue;let n=assistantPhase(e.assistant_phase);t.set(`${e.thread_id}:${e.turn_item_id}`,{...e.assistant_text===null?{}:{text:e.assistant_text},...n===void 0?{}:{phase:n},...e.assistant_delivery===`async`?{delivery:`async`}:{},...e.assistant_streaming===null?{}:{streaming:e.assistant_streaming===1},...e.assistant_has_attachments===1?{hasAttachments:!0}:{},...e.is_workflow_subagent===1?{isWorkflowSubagent:!0}:{},...e.tool_name===null?{}:{toolName:e.tool_name},...e.has_question_answer===1?{hasQuestionAnswer:!0}:{},...e.is_workspace_preparation===1?{isWorkspacePreparation:!0}:{}})}return a},(e,t)=>e.pipe(C(e=>new ProjectionStoreReadError({threadId:t,cause:e})))),Pe=I(`ProjectionStore.readTimelineWindow`)(function*(t,n,r,i=e``,a=`ASC`){let o=yield*e`SELECT item.turn_item_id, item.run_id, item.node_id, item.parent_item_id, item.type, item.status, item.ordinal,
          run.status AS run_status,
          ${n?e`attempt.attempt_id`:e`NULL`} AS attempt_id,
          ${n?e`attempt.status`:e`NULL`} AS attempt_status,
          ${n?e`item.inline_work_output`:e`0`} AS persistent_output,
          CASE WHEN item.type = 'user_message' THEN json_extract(item.payload_json, '$.inputIntent') END AS input_intent,
          CASE WHEN item.type = 'user_message' THEN json_extract(item.payload_json, '$.createdBy') END AS created_by,
          CASE WHEN item.type IN ('user_message', 'assistant_message') THEN json_extract(item.payload_json, '$.messageId') END AS message_id
        FROM orchestration_v2_projection_turn_items AS item
        LEFT JOIN orchestration_v2_projection_runs AS run ON run.run_id = item.run_id
        ${n?e`LEFT JOIN orchestration_v2_projection_nodes AS node ON node.node_id = item.node_id
        LEFT JOIN orchestration_v2_projection_run_attempts AS attempt ON attempt.attempt_id = (
          SELECT attempt_id FROM orchestration_v2_projection_run_attempts
          WHERE run_id = item.run_id AND root_node_id = COALESCE(node.root_node_id, item.node_id)
          ORDER BY attempt_ordinal DESC LIMIT 1
        )`:e``}
        WHERE item.thread_id = ${t} ${r}
        ORDER BY item.ordinal ${e.literal(a)}, item.turn_item_id ${e.literal(a)} ${i}`;return(a===`DESC`?o.toReversed():o).map(e=>({id:W.make(e.turn_item_id),threadId:t,runId:e.run_id===null?null:K.make(e.run_id),nodeId:e.node_id===null?null:Kt.make(e.node_id),parentItemId:e.parent_item_id===null?null:W.make(e.parent_item_id),type:e.type,status:e.status,ordinal:e.ordinal,runStatus:e.run_status??void 0,attemptId:e.attempt_id,attemptStatus:e.attempt_status,persistentOutput:e.persistent_output===1,...e.input_intent===null?{}:{inputIntent:e.input_intent},...e.created_by===null?{}:{createdBy:e.created_by},...e.message_id===null?{}:{messageId:un.make(e.message_id)}}))}),localTimelineRow=e=>({sourceThreadId:e.threadId,sourceItemId:e.id,visibility:`local`,item:e}),Fe=I(`ProjectionStore.openLocalTimeline`)(function*(t,n=!1,r=!1){let i=o.get(timelineIndexCacheKey(t,n));if(i!==void 0&&(yield*latestThreadEventSequence(t,i.index.threadIds))===i.sequence||!r&&(yield*e`
          SELECT 1 FROM orchestration_v2_projection_threads
          WHERE thread_id = ${t}
            AND NOT (json_extract(payload_json, '$.forkedFrom.type') IS 'run'
              AND json_extract(payload_json, '$.lineage.sideChat') IS NOT 1)`).length===0)return null;let a=yield*getThreadRecords(t,[]),s=inheritedRunFork(a.thread)!==null;if(s&&!r)return null;let[c,l]=yield*D([e`
          SELECT run_id AS id, status FROM orchestration_v2_projection_runs
            INDEXED BY orchestration_v2_projection_runs_hidden_items_idx
          WHERE thread_id = ${t} AND status IN ('rolled_back', 'queued', 'cancelled')
            AND (status <> 'cancelled' OR json_extract(payload_json, '$.startedAt') IS NULL)`,e`
          SELECT run_id AS runId, root_node_id AS rootNodeId, status
          FROM orchestration_v2_projection_run_attempts
          WHERE thread_id = ${t} AND status = 'superseded'`]),u=l.length===0?[]:yield*e`
              SELECT DISTINCT run_id FROM orchestration_v2_projection_turn_items
              WHERE thread_id = ${t} AND type = 'run_interrupt_request' AND status <> 'cancelled'`,d=Dr({runs:c,attempts:l,items:u.map(e=>({type:`run_interrupt_request`,runId:e.run_id===null?null:K.make(e.run_id),nodeId:null}))}),f=new Set(u.map(e=>e.run_id)),runsWithStatus=(...e)=>c.flatMap(t=>e.includes(t.status)?[String(t.id)]:[]),p=runsWithStatus(`rolled_back`),m=runsWithStatus(`queued`,`cancelled`),h=[...new Set(l.map(e=>String(e.runId)))].filter(e=>!f.has(e)&&!p.includes(e)),g=e`item.turn_item_id, item.run_id, item.node_id, item.type,
        item.ordinal, CASE WHEN item.type = 'user_message'
          THEN json_extract(item.payload_json, '$.inputIntent') END AS input_intent`,[_,v]=yield*D([p.length===0?U([]):e`
              SELECT ${g}
              FROM json_each(${X(p)}) AS wanted
              CROSS JOIN orchestration_v2_projection_turn_items AS item
                INDEXED BY orchestration_v2_projection_turn_items_thread_run_idx
                ON item.thread_id = ${t} AND item.run_id = wanted.value`,m.length+h.length===0?U([]):e`
              SELECT ${g}
              FROM orchestration_v2_projection_turn_items AS item
                INDEXED BY orchestration_v2_projection_turn_items_queued_input_idx
              WHERE item.thread_id = ${t}
                AND item.type = 'user_message' AND json_valid(item.payload_json)
                AND json_extract(item.payload_json, '$.inputIntent') = 'queued_turn'
                AND item.run_id IN (SELECT value FROM json_each(${X(m)}))
              UNION ALL
              SELECT ${g}
              FROM orchestration_v2_projection_turn_items AS item
                INDEXED BY orchestration_v2_projection_turn_items_thread_type_idx
              WHERE item.thread_id = ${t} AND item.type = 'run_interrupt_result'
                AND item.run_id IN (SELECT value FROM json_each(${X(h)}))`]),y=[..._,...v].filter(e=>!d({type:e.type,runId:K.make(e.run_id),nodeId:e.node_id===null?null:Kt.make(e.node_id),...e.input_intent===null?{}:{inputIntent:e.input_intent}}));return{records:a,inheritsHistory:s,isVisible:d,hidden:y,visibleBefore:I(`ProjectionStore.countVisibleTimelineRows`)(function*(n,r=``){let i=yield*e`
          SELECT COUNT(*) AS count FROM orchestration_v2_projection_turn_items
          WHERE thread_id = ${t} AND (ordinal, turn_item_id) < (${n}, ${r})`,a=y.filter(e=>e.ordinal<n||e.ordinal===n&&Buffer.compare(Buffer.from(e.turn_item_id),Buffer.from(r))<0);return(i[0]?.count??0)-a.length}),read:(e,r,i)=>Pe(t,n,e,r,i)}}),olderUserMessage=(t,n,r)=>e`
        SELECT item.run_id, item.node_id,
          json_extract(item.payload_json, '$.inputIntent') AS input_intent
        FROM orchestration_v2_projection_turn_items AS item
          INDEXED BY orchestration_v2_projection_turn_items_user_message_idx
        WHERE item.thread_id = ${t.records.thread.id} AND item.type = 'user_message'
          AND item.ordinal < ${n}
          ${r?e`AND json_extract(item.payload_json, '$.inputIntent') IN ('turn_start', 'queued_turn')`:e``}
          AND json_extract(item.payload_json, '$.createdBy') = 'user'
        ORDER BY item.ordinal DESC, item.turn_item_id DESC
        LIMIT ${t.hidden.length+1}`.pipe(N(e=>e.some(e=>t.isVisible({type:`user_message`,runId:e.run_id===null?null:K.make(e.run_id),nodeId:e.node_id===null?null:Kt.make(e.node_id),inputIntent:e.input_intent})))),olderUserTurn=(e,t)=>olderUserMessage(e,t,!0),z=I(`ProjectionStore.runsStartedBefore`)(function*(t,r,i){let a=/* @__PURE__ */ new Set,o=/* @__PURE__ */ new Set;for(let{item:e}of i)e.runId!==null&&(e.type===`user_message`||e.type===`notification`)&&(e.type===`notification`&&!a.has(e.runId)&&o.add(e.runId),a.add(e.runId));if(o.size===0)return/* @__PURE__ */ new Set;let s=yield*e`
        SELECT wanted.value AS run_id, (
          SELECT COUNT(*) FROM orchestration_v2_projection_turn_items AS input
            INDEXED BY orchestration_v2_projection_turn_items_conversation_idx
          WHERE input.thread_id = ${t.records.thread.id}
            AND input.ordinal >= (
              SELECT MIN(ordinal) FROM orchestration_v2_projection_turn_items
              WHERE run_id = wanted.value
            )
            AND input.ordinal < ${r}
            AND input.type NOT IN ${n}
            AND input.type IN ('user_message', 'notification')
            AND input.run_id = wanted.value
        ) AS inputs
        FROM json_each(${X([...o])}) AS wanted`,isHiddenInput=(e,t)=>e.run_id===t&&e.ordinal<r&&(e.type===`user_message`||e.type===`notification`);return new Set(s.flatMap(e=>e.inputs>t.hidden.filter(t=>isHiddenInput(t,e.run_id)).length?[e.run_id]:[]))}),Le=I(`ProjectionStore.selectHistoryPageInWindow`)(function*(t,n,r){let i=t.records.thread.id,a=Te(()=>decodeThreadHistoryCursor(n.cursor));if(Ie(a)||a.success.st!==i)return null;let o=a.success,s=(yield*e`
          SELECT turn_item_id, thread_id, ordinal FROM orchestration_v2_projection_turn_items
          WHERE turn_item_id IN (${o.si}, ${n.throughEntryId??o.si})`).filter(e=>e.thread_id===i),c=s.find(e=>e.turn_item_id===o.si)?.ordinal;if(c===void 0)return null;let l=H(function*(e,n){let r=n===null?0:yield*t.visibleBefore(n);return e.filter(t.isVisible).map((e,t)=>({...localTimelineRow(e),position:r+t,canonicalPosition:r+t}))}),isCursorRow=e=>e.sourceItemId===o.si,u=H(function*(e){return!t.inheritsHistory||n.conversationOnly!==!0?olderUserTurn(t,e):(yield*olderUserTurn(t,e))?U(!0):null}),d=t.read(e`AND item.type = 'run_interrupt_request' AND item.ordinal IN (
              SELECT ordinal FROM orchestration_v2_projection_turn_items
                INDEXED BY orchestration_v2_projection_turn_items_stop_request_idx
              WHERE thread_id = ${i} AND type = 'run_interrupt_request' AND status <> 'cancelled')`).pipe(B(e=>l(e,null)));if(n.workMode===`work`){let a=n.throughEntryId;if(a===void 0)return null;let f=s.find(e=>e.turn_item_id===a)?.ordinal;if(f===void 0)return null;if(o.dt===!0){let n=f,o=c,[s]=yield*e`
              SELECT run_id FROM orchestration_v2_projection_turn_items
              WHERE turn_item_id = ${a} AND thread_id = ${i}
              LIMIT 1`;if(s?.run_id!=null){let[t]=yield*e`
                SELECT
                  (SELECT MIN(ordinal) FROM orchestration_v2_projection_turn_items
                    WHERE run_id = ${s.run_id}) AS lower,
                  (SELECT MAX(ordinal) FROM orchestration_v2_projection_turn_items
                    WHERE run_id = ${s.run_id}) AS higher`;t?.lower!=null&&t.lower<n&&(n=t.lower),t?.higher!=null&&t.higher>o&&(o=t.higher)}let p=yield*l(yield*t.read(e`AND item.ordinal >= ${n} AND item.ordinal <= ${o}`),n);if(!p.some(isCursorRow)||!p.some(e=>e.sourceItemId===a))return null;let m=yield*u(n);return m===null?null:{indexed:p,selection:yield*r(p),prefix:void 0,olderUserTurn:m,interruptRequests:d}}let p=Li.maxItems+2,m=[],h=!1,g;for(;;){let n=m.length===0?yield*t.read(e`AND (item.ordinal, item.turn_item_id) >= (${f}, ${a})
                      AND (item.ordinal, item.turn_item_id) <= (${c}, ${o.si})`,e`LIMIT ${p}`,`DESC`):yield*t.read(e`AND (item.ordinal, item.turn_item_id) >= (${f}, ${a})
                      AND (item.ordinal, item.turn_item_id) < (${m[0].ordinal}, ${m[0].id})`,e`LIMIT ${p}`,`DESC`);n.length<p&&(h=!0),n.length>0&&(m=n.concat(m),m[0].ordinal===f&&m[0].id===a&&(h=!0));let i=m[0],s=i===void 0?0:yield*t.visibleBefore(i.ordinal,i.id),l=m.filter(t.isVisible).map((e,t)=>({...localTimelineRow(e),position:s+t,canonicalPosition:s+t}));if(!l.some(isCursorRow))return null;let _=l.some(e=>e.sourceItemId===a);if(!_){if(h)return null;if(g===void 0){let[n]=yield*t.read(e`AND item.ordinal = ${f} AND item.turn_item_id = ${a}`,e`LIMIT 1`);if(n===void 0||!t.isVisible(n))return null;g=localTimelineRow(n)}}let v=yield*r(l,void 0,_?void 0:g);if(h||v.page.hasMoreHistory){let e=yield*u(i===void 0?f:i.ordinal);return e===null?null:{indexed:l,selection:v,prefix:void 0,olderUserTurn:e,interruptRequests:d}}p*=2}}let rowsBelow=(t,n)=>e`
            SELECT ordinal FROM orchestration_v2_projection_turn_items
            WHERE thread_id = ${i} AND ordinal < ${t}
            ORDER BY ordinal DESC LIMIT 1 OFFSET ${n-1}`.pipe(N(e=>e[0]?.ordinal??null)),f=Bi,p=yield*rowsBelow(c,f),m=p,h=c,g=yield*t.read(m===null?e`AND item.ordinal <= ${c}`:e`AND item.ordinal >= ${m} AND item.ordinal <= ${c}`),_=/* @__PURE__ */ new Set;for(;;){if(n.workMode===`deferred`){let r=/* @__PURE__ */ new Set,a=/* @__PURE__ */ new Set;for(let e of g)e.runId===null||_.has(e.runId)||e.ordinal>c||p!==null&&e.ordinal<p||t.isVisible(e)&&(isFoldableWorkItem(e)?(r.add(e.runId),a.delete(e.runId)):n.deferWorkMode===`turn`&&!r.has(e.runId)&&isFoldableTurnItemCandidate(e)&&a.add(e.runId));if(a.size>0){let t=yield*e`
                SELECT wanted.value AS run_id
                FROM json_each(${X([...a])}) AS wanted
                WHERE EXISTS (
                  SELECT 1 FROM orchestration_v2_projection_turn_items AS anchor
                  WHERE anchor.thread_id = ${i}
                    AND anchor.run_id = wanted.value
                    AND anchor.status = 'completed'
                    AND anchor.inline_work_output = 0
                    AND anchor.type IN ${e.in(Ui)}
                )
                AND (
                  SELECT 1 FROM orchestration_v2_projection_turn_items
                  WHERE run_id = wanted.value
                  LIMIT 1 OFFSET ${n.inlineLimit}
                ) IS NOT NULL`;for(let e of t)r.add(e.run_id);for(let e of a)_.add(e)}if(r.size>0){let n=X([...r]),[i]=yield*e`
                SELECT MIN(run.lower) AS lower, MAX(run.higher) AS higher FROM (
                  SELECT
                    (SELECT MIN(ordinal) FROM orchestration_v2_projection_turn_items
                      WHERE run_id = wanted.value) AS lower,
                    (SELECT MAX(ordinal) FROM orchestration_v2_projection_turn_items
                      WHERE run_id = wanted.value) AS higher
                  FROM json_each(${n}) AS wanted
                ) AS run`;if(i?.lower!=null&&m!==null&&i.lower<m&&(g=(yield*t.read(e`AND item.ordinal >= ${i.lower} AND item.ordinal < ${m}`)).concat(g),m=i.lower),i?.higher!=null&&i.higher>h){let n=yield*t.read(e`AND item.ordinal > ${h} AND item.ordinal <= ${i.higher}`);g=g.concat(n),h=i.higher}for(let e of r)_.add(e)}}let a=yield*l(g,m),o=a.findIndex(isCursorRow);if(o<0)return null;let s=m===null?U(!1):olderUserTurn(t,m),u=a.slice(0,o),v=u.some(e=>isThreadHistoryUserTurn(e.item)),y=m===null||v?!1:yield*s;if(t.inheritsHistory&&!v&&!y)return null;let b=v||u.some(e=>isThreadHistoryHumanUserMessage(e.item)),x=m===null||y||b?!1:yield*olderUserMessage(t,m,!1),S=m===null?void 0:{hasUserTurn:y,hasHumanUserMessage:x,startedRuns:yield*z(t,m,a)},C=yield*r(a,S);if(!C.historyItems.some(isCursorRow)||m===null&&t.inheritsHistory&&!C.page.hasMoreHistory)return null;let ee=C.page.oldestScanned;if(m===null||p!==null&&ee!==void 0&&ee!==C.historyItems[0]&&ee.item.ordinal>=p)return{indexed:a,selection:C,prefix:S,olderUserTurn:s,interruptRequests:d};f*=2,p=p===null?null:yield*rowsBelow(p,f),(p===null||p<m)&&(g=(yield*t.read(p===null?e`AND item.ordinal < ${m}`:e`AND item.ordinal >= ${p} AND item.ordinal < ${m}`)).concat(g),m=p)}}),readThreadHistoryPage=(t,n,r,i,a,o,s=r)=>e.withTransaction(R(function*(){let c=a===`detached`||a===`detached-turns`,l=i!==!0&&(a===`deferred-turns`||a===`detached-turns`)?`turn`:`work`,u=a===`work`?`work`:a===void 0?void 0:`deferred`,d=Te(()=>decodeThreadHistoryCursor(n)),f=u===`work`&&Ce(d)&&d.success.dt===!0,p=f?d.success.ds!==!1:void 0,m=u!==void 0,h=u===`deferred`&&l===`turn`||f,g=u===`work`==(r!==void 0)?yield*Fe(t,m,!0):null,_=g===null?yield*Ae(t,m):null;if((g??_)?.records.thread.deletedAt!==null)return yield*new ProjectionStoreThreadNotFoundError({threadId:t});let v=(yield*e`SELECT COALESCE(MAX(sequence), 0) AS sequence
          FROM orchestration_events WHERE application_event_version = 2
          AND aggregate_kind = 'thread' AND stream_id = ${t}`)[0]?.sequence??0,y=u===`deferred`&&l===`turn`?yield*readLatestStartedRunId(t):null,b=r===void 0||c?150:1,x=/* @__PURE__ */ new Map,S=I(`ProjectionStore.hydrateTurnFoldRuns`)(function*(e,n){if(n.length===0)return e;let r=n.filter(e=>!x.has(e.key));if(r.length>0){let e=yield*Ne(t,r);for(let[t,n]of e)x.set(t,n)}let i=new Set(n.map(e=>e.key));return e.map(e=>{if(e.item.runId===null)return e;let t=`${e.sourceThreadId}:${e.item.runId}`;if(!i.has(t))return e;let n=x.get(t)?.get(`${e.sourceThreadId}:${e.sourceItemId}`);return n===void 0?e:{...e,item:{...e.item,...n}}})}),restoreInheritedTurnFoldRun=e=>{let t=e.find(e=>e.sourceItemId===r),n=t?.item.runId;return t?.visibility!==`inherited`||n==null||t.item.runStatus!==`rolled_back`?e:e.map(e=>e.visibility===`inherited`&&e.sourceThreadId===t.sourceThreadId&&e.item.runId===n?{...e,item:{...e.item,runStatus:`completed`}}:e)},C=I(`ProjectionStore.selectHistoryPageRows`)(function*(e,i,a){let c=f?restoreInheritedTurnFoldRun(e):e,d=u===`work`?Li:yield*Oe({try:()=>o??olderHistoryPagePolicy({items:c,cursor:n,throughEntryId:r}),catch:e=>new ProjectionStoreReadError({threadId:t,cause:e})}),p=h?f?(()=>{let e=c.find(e=>e.sourceItemId===r)??a;return e!==void 0&&e.item.runId!==null&&e.item.runStatus===`completed`?[{key:`${e.sourceThreadId}:${e.item.runId}`,sourceThreadId:e.sourceThreadId,runId:e.item.runId}]:[]})():yield*Oe({try:()=>selectTurnFoldCandidateRuns({items:c,cursor:n,policy:d,inlineLimit:b,retainEntryId:s,prefix:i}),catch:e=>new ProjectionStoreReadError({threadId:t,cause:e})}):[],m=yield*S(c,p),g=u===`deferred`&&l===`turn`?new Set(p.map(e=>e.key)):void 0;return yield*Oe({try:()=>{let e=u===`deferred`?deferWorkHistoryRows(m,b,s,l,y,g):m,t=m[findCursorEndIndex(m,decodeThreadHistoryCursor(n))],o=t===void 0?-1:e.findIndex(e=>e.canonicalPosition>=t.canonicalPosition),c=u===`work`?selectDeferredWorkPage({items:m,cursor:n,throughEntryId:r,anchor:a,snapshotSequence:v,rowEncodedBytes:()=>0}):selectHistoryPageFromCursor({items:e,cursor:n,exclusiveEndIndex:o===-1?e.length:o,snapshotSequence:v,rowEncodedBytes:()=>0,policy:d,prefix:i});return{policy:d,page:c,historyItems:e}},catch:e=>new ProjectionStoreReadError({threadId:t,cause:e})})}),ee=g===null?null:yield*Le(g,{cursor:n,throughEntryId:r,workMode:u,deferWorkMode:l,inlineLimit:b,conversationOnly:i},C),te=R(function*(){let e=(_??(yield*Ae(t,m))).visible.map((e,t)=>({...e,position:t,canonicalPosition:t}));return{indexed:e,selection:yield*C(e),prefix:void 0,olderUserTurn:U(!1),interruptRequests:U(e)}}),{indexed:ne,selection:re,prefix:ie,olderUserTurn:w,interruptRequests:ae}=ee??(yield*te),{page:T}=re,oe=u===`work`?Li:re.policy,se=(T.items.at(-1)?.canonicalPosition??-1)+1,ce=i===!0&&(ne.some(e=>e.canonicalPosition<se&&isThreadHistoryUserTurn(e.item))||(yield*w)),encodeSources=e=>ra(e.flatMap(e=>e.synthetic?[]:[{threadId:e.sourceThreadId,id:e.sourceItemId}])),E=I(`ProjectionStore.materializeHistoryRows`)(function*(n){if(n.length===0)return[];let r=yield*encodeSources(n),i=yield*e`
          SELECT item.thread_id, item.turn_item_id, item.payload_json
          FROM orchestration_v2_projection_turn_items item JOIN json_each(${r}) wanted
          ON item.thread_id = json_extract(wanted.value, '$.threadId')
            AND item.turn_item_id = json_extract(wanted.value, '$.id')`,a=new Map(i.map(e=>[`${e.thread_id}:${e.turn_item_id}`,e.payload_json]));return yield*Oe({try:()=>n.map(e=>{let n=a.get(`${e.sourceThreadId}:${e.sourceItemId}`);if(e.synthetic===void 0&&n===void 0)throw new ProjectionStoreReadError({threadId:t});let r=e.synthetic??Va(n);return{position:e.canonicalPosition,visibility:e.visibility,sourceThreadId:e.sourceThreadId,sourceItemId:e.sourceItemId,item:projectTurnItemForWire(e.item.deferredWork===void 0?r:{...r,deferredWork:e.item.deferredWork})}}),catch:e=>Ka(e)?e:new ProjectionStoreReadError({threadId:t,cause:e})})}),le=ce?T.items.filter(e=>isConversationHistoryItem(e.item)):T.items,ue=/* @__PURE__ */ new WeakMap,O=yield*R(function*(){if(le.length===0)return[];let n=yield*encodeSources(le),r=f?[...new Set(le.flatMap(e=>e.item.type===`assistant_message`&&e.sourceThreadId===t&&e.item.messageId!==void 0?[String(e.item.messageId)]:[]))]:[],[i,a]=yield*D([e`
                  SELECT
                    item.thread_id,
                    item.turn_item_id,
                    octet_length(item.payload_json) AS bytes,
                    CASE
                      WHEN item.type = 'subagent' AND item.thread_id = ${t}
                        THEN json_extract(item.payload_json, '$.subagentId')
                    END AS subagent_id,
                    CASE
                      WHEN item.type = 'subagent' AND item.thread_id = ${t}
                        THEN COALESCE((
                          SELECT octet_length(sub.payload_json)
                          FROM orchestration_v2_projection_subagents AS sub
                          WHERE sub.thread_id = ${t}
                            AND sub.subagent_id = json_extract(item.payload_json, '$.subagentId')
                        ), 0)
                      ELSE 0
                    END AS subagent_bytes
                  FROM json_each(${n}) AS wanted
                  CROSS JOIN orchestration_v2_projection_turn_items AS item
                    ON item.turn_item_id = json_extract(wanted.value, '$.id')
                    AND item.thread_id = json_extract(wanted.value, '$.threadId')`,r.length===0?U([]):e`
                      SELECT message.message_id, octet_length(message.payload_json) AS bytes
                      FROM json_each(${X(r)}) AS wanted
                      CROSS JOIN orchestration_v2_projection_messages AS message
                        ON message.message_id = wanted.value
                      WHERE message.thread_id = ${t}`]),o=/* @__PURE__ */ new Map,s=/* @__PURE__ */ new Map,c=/* @__PURE__ */ new Map;for(let e of i){let t=`${e.thread_id}:${e.turn_item_id}`;o.set(t,e.bytes),e.subagent_id!==null&&(s.set(t,e.subagent_id),c.set(e.subagent_id,e.subagent_bytes))}let l=new Map(a.map(e=>[e.message_id,e.bytes])),u=[],d=/* @__PURE__ */ new Set,p=/* @__PURE__ */ new Set,m=/* @__PURE__ */ new Set,h=/* @__PURE__ */ new Set,g=0,_=!1,v=le.length;for(;v>0&&!_;){let e=oe.maxEncodedBytes-g,n=v,r=0;for(;n>0;){let i=le[n-1],a=`${i.sourceThreadId}:${i.sourceItemId}`,u=f&&i.item.type===`assistant_message`&&i.sourceThreadId===t&&i.item.messageId!==void 0?String(i.item.messageId):null,p=u!==null&&!d.has(u)?l.get(u)??0:0,h=s.get(a)??null,g=h!==null&&!m.has(h)?c.get(h)??0:0,_=(o.get(a)??0)+p+g;if(n<v&&r+_>e)break;r+=_,u!==null&&d.add(u),h!==null&&m.add(h),--n}let i=yield*E(le.slice(n,v));for(let e of i.reverse()){let n=f&&e.item.type===`assistant_message`&&e.sourceThreadId===t?String(e.item.messageId):null,r=n!==null&&!p.has(n)?l.get(n)??0:0;n!==null&&p.add(n);let i=e.item.type===`subagent`&&e.sourceThreadId===t?String(e.item.subagentId):null,a=i!==null&&!h.has(i)?c.get(i)??0:0;i!==null&&h.add(i);let o=projectedRowEncodedBytes({...e,position:u.length})+r+a;if(ue.set(e,o),g+=o,_=u.length>0&&g>oe.maxEncodedBytes,u.push(e),_)break}v=n}return u.reverse()}),de=O[0]?.position??T.items[0]?.canonicalPosition,k=de===void 0?[]:ne.filter(e=>e.canonicalPosition<de),fe=new Set(ie?.startedRuns);for(let e of k)e.item.runId!=null&&(e.item.type===`user_message`||e.item.type===`notification`)&&fe.add(e.item.runId);let A=selectRecentTimelineWindow({items:O,snapshotSequence:v,policy:oe,prefix:u===`work`?void 0:{hasUserTurn:ie?.hasUserTurn===!0||k.some(e=>isThreadHistoryUserTurn(e.item)),hasHumanUserMessage:ie?.hasHumanUserMessage===!0||k.some(e=>isThreadHistoryHumanUserMessage(e.item)),startedRuns:fe},rowEncodedBytes:e=>ue.get(e)??projectedRowEncodedBytes(e),...f?{deferredTurn:!0,deferredSubagents:p}:{}}),j=[...u===`work`?[]:yield*E(missingInterruptRequests(A.items.some(e=>e.item.type===`run_interrupt_result`)?yield*ae:[],A.items)),...A.items].map((e,t)=>({...e,position:t})),pe=i?j.filter(e=>isConversationHistoryItem(e.item)):j,M=pe.flatMap(({sourceThreadId:e,item:n})=>n.type===`subagent`&&e===t?[n.subagentId]:[]),N=M.length===0?[]:yield*e`
            SELECT payload_json FROM orchestration_v2_projection_subagents
            WHERE thread_id = ${t}
              AND subagent_id IN (SELECT value FROM json_each(${X(M)}))
            ORDER BY COALESCE(started_at, ''), subagent_id ASC
          `.pipe(B(decodeRows(Pa,t))),me=A.hasMoreHistory||T.hasMoreHistory,he=u===`work`||!me?void 0:A.hasMoreHistory?A.hasEarlierUserMessage:T.hasEarlierUserMessage,ge=f?pe.flatMap(({sourceThreadId:e,item:n})=>n.type===`assistant_message`&&e===t?[n.messageId]:[]):[],_e=ge.length===0?[]:yield*e`
            SELECT message.payload_json
            FROM json_each(${X([...new Set(ge)])}) AS wanted
            CROSS JOIN orchestration_v2_projection_messages AS message
              ON message.message_id = wanted.value
            WHERE message.thread_id = ${t}
            ORDER BY message.created_at ASC, message.message_id ASC
          `.pipe(B(decodeRows(za,t)));return{snapshotSequence:v,items:pe,nextCursor:A.hasMoreHistory?A.nextCursor:T.nextCursor,hasMoreHistory:me,...he===!0?{hasEarlierUserMessage:!0}:{},...f?{deferredTurn:!0}:{},...N.length===0?{}:{subagents:N},..._e.length===0?{}:{messages:_e}}})).pipe(C(controlReadError(t))),Re=I(`ProjectionStore.readDetachedHistoryPage`)(function*(t,n,r,i,a=`work`){let o=Te(()=>decodeThreadHistoryCursor(n));if(Ie(o)||o.success.st!==t||(yield*e`
          SELECT 1 FROM orchestration_v2_projection_threads
          WHERE thread_id = ${t} AND json_extract(payload_json, '$.forkedFrom.type') IS 'run'`).length>0)return null;let ordinalOf=e=>e[0]?.ordinal,s=ordinalOf(yield*e`
            SELECT ordinal FROM orchestration_v2_projection_turn_items
            WHERE turn_item_id = ${o.success.si} AND thread_id = ${t}`)??o.success.o,c=ordinalOf(yield*e`
              SELECT ordinal FROM orchestration_v2_projection_turn_items
                INDEXED BY orchestration_v2_projection_turn_items_message_ordinal_idx
              WHERE thread_id = ${t}
                AND json_extract(payload_json, '$.messageId') = ${r}
                AND type IN ('user_message', 'assistant_message') AND json_valid(payload_json)
              ORDER BY ordinal LIMIT 1`)??ordinalOf(yield*e`
              SELECT ordinal FROM orchestration_v2_projection_turn_items
              WHERE turn_item_id = ${r} AND thread_id = ${t}`);if(s===void 0||c===void 0||c>=s)return null;let[l]=yield*e`
          SELECT COUNT(*) AS rows FROM (
            SELECT 1 FROM orchestration_v2_projection_turn_items
            WHERE thread_id = ${t} AND ordinal > ${c} AND ordinal < ${s}
            LIMIT ${1001}
          )`;if((l?.rows??0)<=1e3)return null;let rowPast=n=>e`
            SELECT turn_item_id AS id, ordinal FROM orchestration_v2_projection_turn_items
            WHERE thread_id = ${t} AND ordinal > ${c} AND ordinal < ${s}
            ORDER BY ordinal LIMIT 1 OFFSET ${n}`.pipe(N(e=>e[0])),u=yield*rowPast(350),d=yield*rowPast(30),f=u===void 0?[]:yield*e`
                SELECT turn_item_id AS id, ordinal FROM orchestration_v2_projection_turn_items
                  INDEXED BY orchestration_v2_projection_turn_items_user_message_idx
                WHERE thread_id = ${t} AND type = 'user_message'
                  AND ordinal > ${c} AND ordinal <= ${u.ordinal}
                  AND json_extract(payload_json, '$.createdBy') = 'user'
                  AND json_extract(payload_json, '$.inputIntent') IN ('turn_start', 'queued_turn')
                ORDER BY ordinal LIMIT ${17}`,p=f.at(-1),[m]=p===void 0||f.length===17?[]:yield*e`
                SELECT COUNT(*) AS rows FROM orchestration_v2_projection_turn_items
                WHERE thread_id = ${t} AND ordinal > ${c} AND ordinal < ${p.ordinal}`,h=p!==void 0&&(m===void 0||m.rows*2>=350)?p:u;for(let e of[h,d?.id===h?.id?void 0:d]){if(e===void 0)continue;let n=yield*readThreadHistoryPage(t,encodeThreadHistoryCursor({snapshotSequence:0,sourceThreadId:t,sourceItemId:W.make(e.id),position:0,ordinal:e.ordinal}),void 0,i,a===`turn`?`deferred-turns`:`deferred`,Wi,r);if(n.items.some(({item:e})=>e.id===r||`messageId`in e&&e.messageId===r)){let{hasEarlierUserMessage:e,...t}=n;return{...t,detached:!0}}}return null},(e,t)=>e.pipe(C(controlReadError(t)))),getThreadHistoryPage=(e,t,n,r,i)=>(i===`detached`||i===`detached-turns`)&&n!==void 0?R(function*(){return(yield*Re(e,t,n,r,r!==!0&&i===`detached-turns`?`turn`:`work`))??(yield*readThreadHistoryPage(e,t,n,r,i))}):readThreadHistoryPage(e,t,n,r,i),ze=I(`ProjectionStore.readLocalTimelinePage`)(function*(t,r){let i=t.records.thread.id,[a]=yield*e`
        SELECT SUM(item_count) AS count FROM orchestration_v2_projection_turn_item_counts
        WHERE thread_id = ${i}`,o=(a?.count??0)-t.hidden.length,s={page:[],totalItems:o,hasMore:!1,hasEarlier:!1};if(o===0)return s;let c=r.afterPosition??-1;if(r.itemId!==void 0){let[n]=yield*t.read(e`AND item.turn_item_id = ${r.itemId}`);if(n===void 0||!t.isVisible(n))return s;let i=yield*t.visibleBefore(n.ordinal,n.id);return{page:r.limit===0?[]:[{...localTimelineRow(n),position:i}],totalItems:o,hasMore:r.beforePosition===void 0?r.limit===0:i>=r.beforePosition,hasEarlier:r.limit===0&&i<=c}}let l=t.hidden.map(e=>e.turn_item_id),u=l.length===0?e``:e`AND turn_item_id NOT IN (SELECT value FROM json_each(${X(l)}))`,d=e`FROM orchestration_v2_projection_turn_items
        WHERE thread_id = ${i} ${u}`,f=r.view===`activity`,p=f?d:e`FROM orchestration_v2_projection_turn_items
            INDEXED BY orchestration_v2_projection_turn_items_conversation_idx
            WHERE thread_id = ${i} ${u}
              AND type NOT IN ${n}
              AND type IN ('user_message', 'assistant_message', 'proposed_plan')`,m=r.beforePosition!==void 0,h=m?Math.min(r.beforePosition,o):Math.min(c,o-1),g=h>=o/2,_=e.literal(g?`DESC`:`ASC`),v=h<0||h>=o?void 0:(yield*e`
              SELECT ordinal, turn_item_id ${d}
              ORDER BY ordinal ${_}, turn_item_id ${_}
              LIMIT 1 OFFSET ${g?o-1-h:h}`)[0],y=e.literal(m?`DESC`:`ASC`),b=e.literal(m?`<`:`>`),x=e.literal(m?`>=`:`<=`),S=v&&e`(${v.ordinal}, ${v.turn_item_id})`,C=yield*e`
        SELECT ordinal, turn_item_id ${p}
        ${S?e`AND (ordinal, turn_item_id) ${b} ${S}`:e``}
        ORDER BY ordinal ${y}, turn_item_id ${y}
        LIMIT ${Math.min(o,r.limit)+1}`,ee=S!==void 0&&(f||(yield*e`
            SELECT 1 ${p}
            AND (ordinal, turn_item_id) ${x} ${S} LIMIT 1`).length>0),te=C.slice(0,r.limit),ne=f?[]:te.map((e,t)=>({from:te[t-1]??v,to:e})),re=ne.length===0?[]:yield*e`
              SELECT (
                SELECT COUNT(*) ${d}
                  AND (ordinal, turn_item_id) ${b} (
                    COALESCE(json_extract(gap.value, '$.from.ordinal'), ${m?1/0:-1}),
                    json_extract(gap.value, '$.from.turn_item_id'))
                  AND (ordinal, turn_item_id) ${x} (
                    json_extract(gap.value, '$.to.ordinal'), json_extract(gap.value, '$.to.turn_item_id'))
              ) AS distance
              FROM json_each(${yield*aa(ne)}) AS gap
              ORDER BY gap.key`,ie=h,w=[];for(let[e,t]of te.entries()){if(ie+=(m?-1:1)*(re[e]?.distance??1),ie<=c)break;w.push({sourceThreadId:i,sourceItemId:W.make(t.turn_item_id),position:ie,visibility:`local`})}return m&&w.reverse(),{page:w,totalItems:o,hasEarlier:m?C.length>w.length:ee,hasMore:m?ee:C.length>w.length}}),getTimelinePage=(t,n)=>e.withTransaction(R(function*(){let{afterPosition:r=-1,beforePosition:i}=n,a=n.attachmentId===void 0&&Number.isSafeInteger(n.limit)&&n.limit>=0&&Number.isSafeInteger(r)&&r>=-1&&(i===void 0||n.limit>0&&i>r&&(i===1/0||Number.isSafeInteger(i)))?yield*Fe(t):null,o=R(function*(){let r=yield*Ae(t,!1),i=n.attachmentId===void 0?void 0:new Set((yield*e`
          SELECT item.thread_id, item.turn_item_id
          FROM orchestration_v2_projection_turn_items AS item,
            json_each(item.payload_json, '$.attachments') AS attachment
          WHERE item.thread_id IN ${e.in([...new Set(r.visible.map(e=>e.sourceThreadId))])}
            AND item.type = 'user_message'
            AND json_extract(attachment.value, '$.id') = ${n.attachmentId}`).map(e=>`${e.thread_id}:${e.turn_item_id}`)),a=r.visible.map((e,t)=>({...e,position:t})).filter(e=>n.itemId===void 0?n.view===`activity`||[`user_message`,`assistant_message`,`proposed_plan`].includes(e.item.type):e.sourceItemId===n.itemId).filter(e=>i?.has(`${e.sourceThreadId}:${e.sourceItemId}`)??!0),o=n.beforePosition??1/0,s=n.itemId===void 0?a.filter(e=>e.position>(n.afterPosition??-1)&&e.position<o):a,c=n.beforePosition===void 0?s.slice(0,n.limit):s.slice(Math.max(0,s.length-n.limit)),l=c[0]?.position??(n.afterPosition??-1)+1;return{page:c,totalItems:r.visible.length,hasMore:n.beforePosition===void 0?s.length>c.length:(a.at(-1)?.position??-1)>=o,hasEarlier:(a[0]?.position??1/0)<l}}),{page:s,totalItems:c,hasMore:l,hasEarlier:u}=a===null?yield*o:yield*ze(a,n),d=yield*ra(s.filter(e=>e.synthetic===void 0).map(e=>({threadId:e.sourceThreadId,id:e.sourceItemId}))),f=yield*e`
          SELECT item.thread_id, item.turn_item_id, item.payload_json
          FROM orchestration_v2_projection_turn_items item JOIN json_each(${d}) wanted
          ON item.thread_id = json_extract(wanted.value, '$.threadId')
            AND item.turn_item_id = json_extract(wanted.value, '$.id')`,p=new Map(f.map(e=>[`${e.thread_id}:${e.turn_item_id}`,e.payload_json]));return{items:yield*xe(s,e=>R(function*(){if(e.synthetic!==void 0)return{position:e.position,sourceThreadId:e.sourceThreadId,sourceItemId:e.sourceItemId,visibility:e.visibility,item:e.synthetic};let n=p.get(`${e.sourceThreadId}:${e.sourceItemId}`);if(n===void 0)return yield*new ProjectionStoreReadError({threadId:t,cause:`Timeline item disappeared during snapshot`});let r=yield*Q(n).pipe(C(t=>new ProjectionStoreReadError({threadId:e.sourceThreadId,cause:t})));return{position:e.position,sourceThreadId:e.sourceThreadId,sourceItemId:e.sourceItemId,visibility:e.visibility,item:r}})),totalItems:c,hasMore:l,hasEarlier:u}})).pipe(C(e=>$(e)||Ka(e)?e:new ProjectionStoreReadError({threadId:t,cause:e}))),Be=I(`ProjectionStore.readDetachedPrompt`)(function*(t,n,r){let i=n.visibleTurnItems,a=i[0];if(r.detachPrompt!==!0||r.anchorItemId!==void 0||r.requiredRunId!==void 0||a===void 0||inheritedRunFork(n.thread)!==null||i.some(e=>e.visibility!==`local`||isThreadHistoryUserTurn(e.item)))return;let visibleRow=(t,n)=>e`
        (${n}.status IS NULL OR ${n}.status <> 'rolled_back')
        AND NOT (
          ${t}.type = 'user_message'
          AND COALESCE(${n}.status IN ('queued', 'cancelled'), 0)
          AND json_extract(${t}.payload_json, '$.inputIntent') = 'queued_turn'
          AND (${n}.status = 'queued' OR json_extract(${n}.payload_json, '$.startedAt') IS NULL)
        )`,o=(yield*e`
        SELECT CASE
            WHEN length(CAST(item.payload_json AS BLOB)) <= ${Ii}
            THEN item.payload_json
          END AS payload_json,
          length(CAST(item.payload_json AS BLOB)) AS payload_length, EXISTS (
          SELECT 1 FROM orchestration_v2_projection_turn_items AS earlier
          LEFT JOIN orchestration_v2_projection_runs AS earlier_run
            ON earlier_run.run_id = earlier.run_id
          WHERE earlier.thread_id = ${t} AND earlier.ordinal < item.ordinal
            AND ${visibleRow(e`earlier`,e`earlier_run`)}
        ) AS has_earlier, (
          EXISTS (
            -- A notification starts a turn only as its run's first input; a stop hook's
            -- feedback mid-run continues the same turn.
            SELECT 1 FROM orchestration_v2_projection_turn_items AS boundary
              INDEXED BY orchestration_v2_projection_turn_items_thread_type_idx
            JOIN orchestration_v2_projection_runs AS boundary_run
              ON boundary_run.run_id = boundary.run_id
            WHERE boundary.thread_id = ${t} AND boundary.type = 'notification'
              AND boundary.ordinal > item.ordinal AND boundary.ordinal <= ${a.item.ordinal}
              AND boundary_run.status NOT IN ('rolled_back', 'queued')
              AND NOT EXISTS (
                SELECT 1 FROM orchestration_v2_projection_turn_items AS prior_input
                WHERE prior_input.run_id = boundary.run_id
                  AND prior_input.type IN ('user_message', 'notification')
                  AND prior_input.ordinal < boundary.ordinal
              )
          ) OR EXISTS (
            SELECT 1 FROM orchestration_v2_projection_turn_items AS boundary
              INDEXED BY orchestration_v2_projection_turn_items_user_message_idx
            LEFT JOIN orchestration_v2_projection_runs AS boundary_run
              ON boundary_run.run_id = boundary.run_id
            WHERE boundary.thread_id = ${t} AND boundary.type = 'user_message'
              AND boundary.ordinal > item.ordinal AND boundary.ordinal <= ${a.item.ordinal}
              AND json_extract(boundary.payload_json, '$.inputIntent')
                IN ('turn_start', 'queued_turn')
              AND ${visibleRow(e`boundary`,e`boundary_run`)}
          )
        ) AS crosses_turn
        FROM orchestration_v2_projection_turn_items AS item
          INDEXED BY orchestration_v2_projection_turn_items_user_message_idx
        LEFT JOIN orchestration_v2_projection_runs AS run ON run.run_id = item.run_id
        WHERE item.thread_id = ${t} AND item.type = 'user_message'
          AND item.ordinal < ${a.item.ordinal}
          AND json_extract(item.payload_json, '$.createdBy') = 'user'
          AND json_extract(item.payload_json, '$.inputIntent') IN ('turn_start', 'queued_turn')
          AND ${visibleRow(e`item`,e`run`)}
        ORDER BY item.ordinal DESC
        LIMIT 1
      `)[0];if(o===void 0||o.crosses_turn===1||o.payload_length>Ii||o.payload_json===null)return;let[s]=yield*decodeRows(Q,t)([{payload_json:o.payload_json}]);return s===void 0?void 0:{item:s,hasEarlier:o.has_earlier===1}}),getThreadSnapshotWindow=(t,n)=>e.withTransaction(R(function*(){let r=n.anchorItemId===void 0?void 0:{itemId:n.anchorItemId,threadId:n.anchorThreadId??(yield*e`
                        SELECT thread_id
                        FROM orchestration_v2_projection_turn_items
                        WHERE turn_item_id = ${n.anchorItemId}
                        LIMIT 1
                      `).map(e=>G.make(e.thread_id))[0]??t},i=yield*_(t,/* @__PURE__ */ new Set,{rowLimit:n.rowLimit,userTurnLimit:n.userTurnLimit,deferWork:n.deferWork,pruneOffWindowMessages:n.pruneOffWindowMessages,...r?.threadId===t?{anchorItemId:r.itemId}:{},...r===void 0?{}:{historyAnchor:r}});if(i.thread.deletedAt!==null)return yield*new ProjectionStoreThreadNotFoundError({threadId:t});let a=yield*Be(t,i,n),o=new Set(i.turnItems.map(e=>e.id)),s=(yield*decodeRows(Q,t)(yield*e`
                SELECT item.payload_json
                FROM orchestration_v2_projection_runtime_requests AS request
                CROSS JOIN orchestration_v2_projection_turn_items AS item
                  ON item.node_id = request.node_id
                  AND item.type IN ('approval_request', 'user_input_request')
                  AND json_extract(item.payload_json, '$.requestId') = request.runtime_request_id
                WHERE request.thread_id = ${t} AND request.status = 'pending'
                  AND item.thread_id = ${t}
              `)).filter(e=>!o.has(e.id)),c=s.length===0?i:{...i,turnItems:[...i.turnItems,...s].toSorted((e,t)=>e.ordinal-t.ordinal||e.id.localeCompare(t.id))};return{schemaVersion:2,snapshotSequence:(yield*e`
              SELECT MAX(sequence) AS snapshot_sequence
              FROM orchestration_events
              WHERE application_event_version = 2
                AND aggregate_kind = 'thread'
                AND stream_id = ${t}
            `)[0]?.snapshot_sequence??0,projection:c,...a===void 0?{}:{detachedPrompt:a}}})).pipe(C(e=>$(e)||Ka(e)?e:new ProjectionStoreReadError({threadId:t,cause:e}))),trimmedMessageText=t=>e`trim(json_extract(${e.literal(`${t}.payload_json`)}, '$.text'),
        char(9, 10, 11, 12, 13, 32, 160, 5760, 8192, 8193, 8194, 8195,
          8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288, 65279)
      )`,isIdleCompactionMessage=t=>{let n=e.literal(`${t}.payload_json`);return e`(
        ${e.literal(`${t}.role`)} = 'user'
        AND lower(${trimmedMessageText(t)}) = ${hn}
        AND coalesce(json_array_length(${n}, '$.attachments'), 0) = 0
        AND (
          json_extract(${n}, '$.idleCompaction') IS NOT NULL
          OR (
            json_extract(${n}, '$.createdBy') = 'agent'
            AND json_extract(${n}, '$.creationSource') = 'server'
          )
        )
      )`},isSilentShellRun=t=>{let n=e.literal(t);return e`(
        ${n}.status <> 'failed'
        AND EXISTS (
          SELECT 1 FROM orchestration_v2_projection_messages prompt
          WHERE prompt.message_id = json_extract(${n}.payload_json, '$.userMessageId')
            AND ${isIdleCompactionMessage(`prompt`)}
        ) AND NOT EXISTS (
          SELECT 1 FROM orchestration_v2_projection_turn_items compaction
          WHERE compaction.thread_id = ${n}.thread_id AND compaction.run_id = ${n}.run_id
            AND compaction.type = 'compaction'
            AND compaction.status = 'failed'
        )
      )`},presentedShellRunId=t=>e`(
      SELECT candidate.run_id
      FROM orchestration_v2_projection_runs candidate
      WHERE candidate.thread_id = ${t}
        AND NOT (
          candidate.status = 'queued'
          AND json_extract(candidate.payload_json, '$.queueHeld') IS 1
        )
        AND NOT (
          candidate.status = 'cancelled'
          AND json_extract(candidate.payload_json, '$.startedAt') IS NULL
          AND candidate.completed_at IS NOT NULL
          AND EXISTS (
            SELECT 1 FROM orchestration_v2_projection_runs earlier
            WHERE earlier.thread_id = candidate.thread_id
              AND earlier.ordinal < candidate.ordinal
              AND earlier.status <> 'queued'
              AND NOT ${isSilentShellRun(`earlier`)}
              AND (
                earlier.completed_at IS NULL
                OR julianday(earlier.completed_at) >= julianday(candidate.completed_at)
              )
          )
        )
        AND NOT ${isSilentShellRun(`candidate`)}
      ORDER BY candidate.ordinal DESC, candidate.run_id DESC
      LIMIT 1
    )`,isBackgroundWakeShellRun=t=>{let n=e.literal(t);return e`EXISTS (
        SELECT 1 FROM orchestration_v2_projection_messages wake
        WHERE wake.message_id = json_extract(${n}.payload_json, '$.userMessageId')
          AND json_extract(wake.payload_json, '$.notification.source.kind')
            IN ('background_task', 'background_command', 'command', 'monitor')
          AND json_extract(wake.payload_json, '$.notification.source.work') IS NULL
          AND json_extract(wake.payload_json, '$.notification.outcome') = 'updated'
          AND json_extract(wake.payload_json, '$.delegatedCompletion') IS NULL
      ) AND NOT EXISTS (
        SELECT 1 FROM orchestration_v2_projection_messages steer
        WHERE steer.run_id = ${n}.run_id
          AND json_extract(steer.payload_json, '$.createdBy') = 'user'
      )`},quietShellRunTools=t=>{let n=e.literal(t);return e`CASE
        WHEN NOT (
          ${n}.status = 'completed'
          AND json_extract(${n}.payload_json, '$.output') IS NULL
          AND EXISTS (
            SELECT 1 FROM orchestration_v2_projection_messages prompt
            WHERE prompt.message_id = json_extract(${n}.payload_json, '$.userMessageId')
              AND json_extract(prompt.payload_json, '$.scheduledTaskId') IS NOT NULL
          )
        ) THEN NULL
        WHEN EXISTS (
          SELECT 1 FROM orchestration_v2_projection_messages said
          WHERE said.run_id = ${n}.run_id
            AND said.message_id <> json_extract(${n}.payload_json, '$.userMessageId')
            AND (
              ${trimmedMessageText(`said`)} <> ''
              OR coalesce(json_array_length(said.payload_json, '$.attachments'), 0) > 0
            )
        ) THEN NULL
        ELSE (
          SELECT json_group_array(json_object(
            'toolName', json_extract(shown.payload_json, '$.toolName'),
            'output', json(shown.payload_json -> '$.output')
          ))
          FROM orchestration_v2_projection_turn_items shown
          WHERE shown.run_id = ${n}.run_id
            AND shown.inline_work_output = 1
            AND shown.type = 'dynamic_tool'
            AND shown.status = 'completed'
            AND (shown.payload_json LIKE '%sentMessage%' OR shown.payload_json LIKE '%htmlRender%')
        )
      END`},indexedField=(t,n=`json_extract`)=>e.literal(`CASE WHEN json_valid(t.payload_json) THEN ${n}(t.payload_json, '${t}') END`),runlessWorkShellColumn=t=>{let n=e.literal(`n.${t}`);return e`CASE
        WHEN json_extract(t.payload_json, '$.creationSource') = 'provider'
          AND ${indexedField(`$.lineage.relationshipToParent`)} = 'subagent'
        THEN (
          SELECT ${n}
          FROM orchestration_v2_projection_nodes n
            INDEXED BY orchestration_v2_projection_nodes_live_idx
          WHERE n.thread_id = t.thread_id
            AND n.status IN ('pending', 'starting', 'running', 'waiting')
            AND n.kind = 'root_turn' AND n.run_id IS NULL
          ORDER BY n.started_at DESC, n.node_id DESC
          LIMIT 1
        )
      END`},V=e`json_extract(t.payload_json, '$.forkedFrom.type') IS 'run'
      AND ${indexedField(`$.lineage.sideChat`)} IS NOT 1`,Ve=e`
      SELECT r.thread_id FROM orchestration_v2_projection_runs r
      WHERE r.status IN ('queued', 'preparing', 'starting', 'running', 'waiting')
    `,He=e`
      SELECT n.thread_id FROM orchestration_v2_projection_nodes n
        INDEXED BY orchestration_v2_projection_nodes_live_idx
      WHERE n.status IN ('pending', 'starting', 'running', 'waiting')
        AND n.kind = 'root_turn' AND n.run_id IS NULL
    `,latestUserMessage=t=>e`(
      SELECT message.updated_at
      FROM orchestration_v2_projection_messages message
      WHERE message.thread_id = t.thread_id
        AND message.role = 'user'
        ${t?e`AND json_extract(message.payload_json, '$.createdBy') = 'user'
                  AND json_extract(message.payload_json, '$.scheduledTaskId') IS NULL`:e``}
        AND NOT ${isIdleCompactionMessage(`message`)}
      ORDER BY message.updated_at DESC, message.message_id DESC
      LIMIT 1
    )`,Ue=latestUserMessage(!1),We=latestUserMessage(!0),Ge=e`CASE WHEN EXISTS (
      SELECT 1 FROM orchestration_v2_projection_turn_items link
        INDEXED BY orchestration_v2_projection_turn_items_waiting_link_idx
      WHERE link.thread_id = t.thread_id
        AND link.type = 'link_request' AND link.status = 'waiting'
    ) THEN ${We} END`,selectShellThreadRows=(t,{location:n,projectId:r,unsettledOnly:i=!1,activityCandidatesOnly:a=!1,familyOf:o,worktreePath:s,threadIds:c,groupId:l,listedOnly:u=!1,awarenessOnly:d=!1}={})=>e`
            SELECT
              t.thread_id,
              t.payload_json,
              ${V} AS inherits_history,
              json_extract(t.payload_json, '$.worktreePath') AS worktree_path,
              presented.run_id AS latest_run_id,
              presented.status AS latest_run_status,
              presented.requested_at AS latest_run_requested_at,
              json_extract(presented.payload_json, '$.startedAt') AS latest_run_started_at,
              presented.completed_at AS latest_run_completed_at,
              EXISTS (
                SELECT 1 FROM orchestration_v2_projection_turn_items stop_request
                  INDEXED BY orchestration_v2_projection_turn_items_stop_request_idx
                WHERE stop_request.thread_id = t.thread_id AND stop_request.run_id = presented.run_id
                  AND stop_request.type = 'run_interrupt_request' AND stop_request.status <> 'cancelled'
              ) AS latest_run_stop_requested,
              ${isBackgroundWakeShellRun(`presented`)} AS latest_run_background_wake,
              ${quietShellRunTools(`presented`)} AS latest_run_quiet_tools_json,
              active.run_id AS active_run_id,
              active.status AS active_run_status,
              activity.status AS activity_run_status,
              -- Mirrors orchestrationV2RunWorkStartedAt.
              COALESCE(
                json_extract(activity.payload_json, '$.workStartedAt'),
                json_extract(activity.payload_json, '$.startedAt'),
                activity.requested_at
              ) AS activity_run_started_at,
              ${runlessWorkShellColumn(`status`)} AS runless_work_status,
              ${runlessWorkShellColumn(`started_at`)} AS runless_work_started_at,
              (
                SELECT json_extract(session.payload_json, '$.lastError')
                -- Keep bindings outermost: one provider instance can hold every session.
                FROM orchestration_v2_projection_provider_session_bindings binding
                CROSS JOIN orchestration_v2_projection_provider_sessions session
                  ON session.provider_session_id = binding.provider_session_id
                WHERE binding.thread_id = t.thread_id
                  AND session.provider_instance_id = t.provider_instance_id
                ORDER BY session.updated_at DESC, session.provider_session_id DESC
                LIMIT 1
              ) AS last_error,
              (
                SELECT item.payload_json
                FROM orchestration_v2_projection_turn_items item
                WHERE presented.status = 'failed'
                  AND item.thread_id = t.thread_id
                  AND item.run_id = presented.run_id
                  AND item.type = 'error' AND item.status = 'failed'
                  AND item.node_id IS json_extract(presented.payload_json, '$.rootNodeId')
                ORDER BY item.updated_at DESC, item.ordinal DESC, item.turn_item_id DESC
                LIMIT 1
              ) AS terminal_failure_payload_json,
              blocked.run_id AS blocking_run_id,
              blocked.requested_at AS blocking_run_requested_at,
              json_extract(blocked.payload_json, '$.startedAt') AS blocking_run_started_at,
              blocked.completed_at AS blocking_run_completed_at,
              EXISTS (
                SELECT 1 FROM orchestration_v2_projection_turn_items stop_request
                  INDEXED BY orchestration_v2_projection_turn_items_stop_request_idx
                WHERE stop_request.thread_id = t.thread_id AND stop_request.run_id = blocked.run_id
                  AND stop_request.type = 'run_interrupt_request' AND stop_request.status <> 'cancelled'
              ) AS blocking_run_stop_requested,
              ${isBackgroundWakeShellRun(`blocked`)} AS blocking_run_background_wake,
              (
                SELECT item.payload_json
                FROM orchestration_v2_projection_turn_items item
                WHERE item.thread_id = t.thread_id
                  AND item.run_id = blocked.run_id
                  AND item.type = 'error' AND item.status = 'failed'
                  AND item.node_id IS json_extract(blocked.payload_json, '$.rootNodeId')
                ORDER BY item.updated_at DESC, item.ordinal DESC, item.turn_item_id DESC
                LIMIT 1
              ) AS blocking_failure_payload_json,
              (
                SELECT request.payload_json
                FROM orchestration_v2_projection_runtime_requests request
                WHERE request.thread_id = t.thread_id
                  AND request.status = 'pending'
                ORDER BY (request.kind = 'user_input') ASC,
                  request.created_at DESC, request.runtime_request_id DESC
                LIMIT 1
              ) AS pending_request_payload_json,
              (
                SELECT secret.payload_json
                -- Keep runs outermost and read only live items, so a running run's settled
                -- history is never fetched. The status IN term must match active_run_idx exactly.
                FROM orchestration_v2_projection_runs r
                  INDEXED BY orchestration_v2_projection_runs_thread_status_idx
                CROSS JOIN orchestration_v2_projection_turn_items secret
                  INDEXED BY orchestration_v2_projection_turn_items_active_run_idx
                WHERE r.thread_id = t.thread_id
                  AND r.status IN ('preparing', 'starting', 'running', 'waiting')
                  AND secret.thread_id = t.thread_id AND secret.run_id = r.run_id
                  AND secret.status IN ('pending', 'running', 'waiting')
                  AND secret.type = 'secret_request' AND secret.status = 'waiting'
                ORDER BY secret.updated_at DESC, secret.turn_item_id DESC
                LIMIT 1
              ) AS pending_secret_request_payload_json,
              (
                SELECT link.payload_json
                FROM orchestration_v2_projection_turn_items link
                  INDEXED BY orchestration_v2_projection_turn_items_waiting_link_idx
                WHERE link.thread_id = t.thread_id
                  AND link.type = 'link_request' AND link.status = 'waiting'
                  -- linkCardStillAsks: a later completed run has moved past the card.
                  AND NOT EXISTS (
                    SELECT 1 FROM orchestration_v2_projection_runs later
                    WHERE later.thread_id = t.thread_id AND later.status = 'completed'
                      AND later.requested_at > COALESCE(
                        json_extract(link.payload_json, '$.startedAt'), link.updated_at
                      )
                      AND NOT ${isSilentShellRun(`later`)}
                  )
                ORDER BY link.updated_at DESC, link.turn_item_id DESC
                LIMIT 1
              ) AS pending_link_request_payload_json,
              ${d?e`NULL`:Ue} AS latest_user_message_at,
              ${d?Ge:We} AS latest_user_authored_message_at,
              EXISTS (
                SELECT 1
                FROM orchestration_v2_projection_plans plan
                WHERE plan.thread_id = t.thread_id
                  AND plan.kind = 'proposed_plan'
                  AND plan.status = 'active'
              ) AS has_actionable_proposed_plan
            FROM orchestration_v2_projection_threads t
            LEFT JOIN orchestration_v2_projection_runs active ON active.run_id = (
              SELECT r.run_id
              FROM orchestration_v2_projection_runs r
                INDEXED BY orchestration_v2_projection_runs_thread_status_idx
              WHERE r.thread_id = t.thread_id
                AND r.status IN ('preparing', 'starting', 'running')
                AND NOT ${isSilentShellRun(`r`)}
              ORDER BY r.ordinal DESC, r.run_id DESC
              LIMIT 1
            )
            LEFT JOIN orchestration_v2_projection_runs activity ON activity.rowid = (
              SELECT r.rowid
              FROM orchestration_v2_projection_runs r
                INDEXED BY orchestration_v2_projection_runs_thread_status_idx
              WHERE r.thread_id = t.thread_id
                AND r.status IN ('preparing', 'starting', 'running', 'waiting')
                AND NOT ${isSilentShellRun(`r`)}
              ORDER BY r.ordinal DESC, r.run_id DESC
              LIMIT 1
            )
            LEFT JOIN orchestration_v2_projection_runs presented
              ON presented.run_id = ${presentedShellRunId(e.literal(`t.thread_id`))}
            LEFT JOIN orchestration_v2_projection_runs blocked ON blocked.run_id = (
              SELECT candidate.run_id
              FROM orchestration_v2_projection_runs candidate
              WHERE candidate.thread_id = t.thread_id
                AND candidate.status <> 'queued'
                AND NOT (
                  candidate.status = 'cancelled'
                  AND json_extract(candidate.payload_json, '$.startedAt') IS NULL
                )
              -- latestExecutedRun: the run that ended last (runRanAfter).
              ORDER BY candidate.completed_at IS NULL DESC, candidate.completed_at DESC,
                candidate.ordinal DESC, candidate.run_id DESC
              LIMIT 1
            ) AND blocked.status = 'failed'
            WHERE t.deleted_at IS NULL${u?e` AND ${indexedField(`$.lineage.relationshipToParent`)} IS NOT 'subagent'
                    AND ${indexedField(`$.lineage.sideChat`)} IS NOT 1`:e``}${t===void 0?e``:e` AND t.thread_id = ${t}`}${r===void 0?e``:e` AND t.project_id = ${r}`}${a?e` AND t.thread_id IN (${Ve} UNION ALL ${He})`:e``}${n===`active`?e` AND t.archived_at IS NULL`:n===`archive`?e` AND t.archived_at IS NOT NULL`:e``}${i?e` AND ${indexedField(`$.settledAt`)} IS NULL AND ${indexedField(`$.settledOverride`)} IS NOT 'settled'`:e``}${o===void 0?e``:e` AND CASE WHEN json_valid(t.payload_json)
                    THEN json_extract(t.payload_json, '$.lineage.rootThreadId') END = (
                    SELECT json_extract(member.payload_json, '$.lineage.rootThreadId')
                    FROM orchestration_v2_projection_threads member
                    WHERE member.thread_id = ${o}
                  )`}${s===void 0?e``:e` AND CASE WHEN json_valid(t.payload_json)
                    THEN lower(rtrim(replace(trim(json_extract(t.payload_json, '$.worktreePath')), '\\', '/'), '/'))
                  END = lower(rtrim(replace(trim(${s}), '\\', '/'), '/'))`}${c===void 0?e``:e` AND t.thread_id IN (SELECT value FROM json_each(${X(c)}))`}${l===void 0?e``:e` AND ${indexedField(`$.group.id`)} = ${l}`}
            ORDER BY t.updated_at ASC, t.thread_id ASC
          `,selectShellForkRows=t=>e`
        WITH RECURSIVE ancestry(thread_id) AS (
          SELECT value FROM json_each(${X(t)})
          UNION
          SELECT json_extract(t.payload_json, '$.forkedFrom.threadId')
          FROM ancestry
          CROSS JOIN orchestration_v2_projection_threads t ON t.thread_id = ancestry.thread_id
          WHERE ${V}
        )
        SELECT t.thread_id, t.fork_run_ids_json,
          json_extract(t.payload_json, '$.createdAt') AS created_at,
          source.thread_id AS source_thread_id, cut.ordinal AS source_ordinal,
          CASE WHEN json_extract(source.payload_json, '$.historyOrigin') = 'v1_import'
            THEN COALESCE((
              SELECT item_count FROM orchestration_v2_projection_turn_item_counts
              WHERE thread_id = source.thread_id AND run_key = ''
            ), 0) ELSE 0 END AS runless_item_count
        FROM ancestry
        CROSS JOIN orchestration_v2_projection_threads t ON t.thread_id = ancestry.thread_id
        CROSS JOIN orchestration_v2_projection_threads source
          ON source.thread_id = json_extract(t.payload_json, '$.forkedFrom.threadId')
        LEFT JOIN orchestration_v2_projection_runs cut
          ON cut.thread_id = source.thread_id
          AND cut.run_id = json_extract(t.payload_json, '$.forkedFrom.runId')
        WHERE ${V}
      `,qe=e`(
      SELECT COUNT(*)
      FROM orchestration_v2_projection_turn_items held
        INDEXED BY orchestration_v2_projection_turn_items_queued_input_idx
      WHERE held.run_id = counts.run_key
        AND held.type = 'user_message'
        AND json_valid(held.payload_json)
        AND json_extract(held.payload_json, '$.inputIntent') = 'queued_turn'
        AND NOT EXISTS (
          SELECT 1 FROM orchestration_v2_projection_runs AS started
          WHERE started.run_id = held.run_id
            AND started.status <> 'queued'
            AND json_extract(started.payload_json, '$.startedAt') IS NOT NULL
        )
    )`,selectShellForkRuns=t=>{let n=/* @__PURE__ */ new Map;for(let{source_thread_id:e,source_ordinal:r}of t)r!==null&&n.set(e,Math.max(n.get(e)??0,r));return e`
        SELECT r.thread_id, r.run_id, r.ordinal,
          CASE WHEN r.status = 'rolled_back' THEN r.completed_at END AS rolled_back_at,
          counts.item_count - CASE
            -- A cancelled run can still hold queued input after rollback.
            WHEN r.status IN ('queued', 'cancelled') OR (
              r.status = 'rolled_back' AND EXISTS (
                SELECT 1 FROM orchestration_v2_projection_run_attempts attempt
                WHERE attempt.run_id = r.run_id AND attempt.status = 'cancelled'
              )
            ) THEN ${qe} ELSE 0 END AS item_count
        FROM json_each(${JSON.stringify(Object.fromEntries(n))}) AS limits
        CROSS JOIN orchestration_v2_projection_runs r
          INDEXED BY orchestration_v2_projection_runs_thread_ordinal_idx
          ON r.thread_id = limits.key AND r.ordinal <= limits.value
        CROSS JOIN orchestration_v2_projection_turn_item_counts counts
          ON counts.thread_id = r.thread_id AND counts.run_key = r.run_id AND counts.run_key <> ''
      `},selectShellItemCounts=t=>e`
        -- Only the thread's hidden runs are visited, so settled history costs nothing here.
        SELECT totals.thread_id,
          totals.item_count - COALESCE((
            SELECT SUM(CASE WHEN r.status = 'rolled_back' THEN counts.item_count
              ELSE ${qe} END)
            FROM orchestration_v2_projection_runs r
              INDEXED BY orchestration_v2_projection_runs_hidden_items_idx
            JOIN orchestration_v2_projection_turn_item_counts counts
              ON counts.thread_id = r.thread_id AND counts.run_key = r.run_id
            WHERE r.thread_id = totals.thread_id
              AND r.status IN ('rolled_back', 'queued', 'cancelled')
          ), 0) AS item_count
        FROM orchestration_v2_projection_thread_item_counts totals
        WHERE totals.thread_id IN (SELECT value FROM json_each(${X(t)}))
      `,selectShellProviderThreadRows=t=>t===void 0?e`
            SELECT thread_id, payload_json
            FROM orchestration_v2_projection_provider_threads
            WHERE thread_id IS NOT NULL
          `:e`
            SELECT thread_id, payload_json
            FROM orchestration_v2_projection_provider_threads
            WHERE thread_id IN (SELECT value FROM json_each(${X(t)}))
          `,selectShellPendingTurnItemRows=(t,n=[])=>e`
      SELECT i.thread_id, i.payload_json, p.provider_instance_id AS owning_provider_instance_id,
        0 AS owed_delivery
      FROM orchestration_v2_projection_turn_items i
        INDEXED BY orchestration_v2_projection_turn_items_shell_pending_idx
      LEFT JOIN orchestration_v2_projection_provider_threads p
        ON p.provider_thread_id = i.provider_thread_id
      LEFT JOIN orchestration_v2_projection_runs r
        ON r.run_id = i.run_id
      WHERE i.type IN ('command_execution', 'dynamic_tool', 'subagent')
        AND i.status NOT IN ('completed', 'interrupted', 'failed', 'cancelled')
        AND (i.run_id IS NULL OR r.status <> 'rolled_back')
        ${t===void 0?e``:e`AND i.thread_id IN (SELECT value FROM json_each(${X(t)}))`}
      -- A finished delegate's result commits before its wake run exists, and a delivery run ends
      -- before the next delivery is claimed, so an owed task holds the parent while its open
      -- cohort has a delivery reserved. Without an owning instance it holds completion, not
      -- caller access.
      UNION ALL
      SELECT i.thread_id, json_set(i.payload_json, '$.status', 'waiting') AS payload_json,
        NULL AS owning_provider_instance_id,
        1 AS owed_delivery
      -- Pinned: without stats the planner walks every turn item of the thread instead.
      FROM orchestration_v2_projection_subagents task
        INDEXED BY orchestration_v2_projection_subagents_settled_idx
      CROSS JOIN orchestration_v2_projection_runs r ON r.run_id = task.run_id
      CROSS JOIN orchestration_v2_projection_turn_items i
        INDEXED BY orchestration_v2_projection_turn_items_node_ordinal_idx
        ON i.node_id = task.subagent_id AND i.thread_id = task.thread_id AND i.type = 'subagent'
      WHERE task.status IN ('completed', 'interrupted', 'failed', 'cancelled')
        AND r.status <> 'rolled_back'
        AND task.completion_delivery_state IN ('claimed', 'pending')
        AND task.origin = 'app_owned'
        ${t===void 0?e``:e`AND task.thread_id IN (SELECT value FROM json_each(${X(t)}))`}
        AND i.status IN ('completed', 'interrupted', 'failed', 'cancelled')
        AND json_extract(r.payload_json, '$.delegatedCompletion.disposition') = 'open'
        AND json_extract(r.payload_json, '$.delegatedCompletion.delivery.messageId') IS NOT NULL
      ${n.length===0?e``:e`
        -- Preserve the pending-item partial index; read other work only from running runs.
        -- The run lookup supplies thread_id so live items seek active_run_idx instead of
        -- walking every settled item of the run. Its status IN term must match the index exactly.
        UNION ALL
        SELECT i.thread_id, i.payload_json, NULL AS owning_provider_instance_id,
          0 AS owed_delivery
        FROM (SELECT DISTINCT value FROM json_each(${X(n)})) active
        CROSS JOIN orchestration_v2_projection_runs active_run ON active_run.run_id = active.value
        CROSS JOIN orchestration_v2_projection_turn_items i
          INDEXED BY orchestration_v2_projection_turn_items_active_run_idx
          ON i.thread_id = active_run.thread_id AND i.run_id = active_run.run_id
        WHERE i.status IN ('pending', 'running', 'waiting')
          AND i.type IN ('file_change', 'file_search', 'web_search', 'compaction')
          AND i.status IN ('running', 'waiting')
      `}
    `,Je=I(`ProjectionStore.shellForkCounts`)(function*(e,t){let n=Map.groupBy(t,e=>e.thread_id);for(let e of n.values())e.sort((e,t)=>e.ordinal-t.ordinal);let r=/* @__PURE__ */ new Map;for(let t of e){let e=1;if(t.source_ordinal!==null){e+=t.runless_item_count;let r=F(t.created_at),i=t.fork_run_ids_json===null?null:new Set(yield*ka(t.fork_run_ids_json));for(let a of n.get(t.source_thread_id)??[]){if(a.ordinal>t.source_ordinal)break;(i?.has(a.run_id)??(a.rolled_back_at===null||!isRolledBackBeforeFork(F(a.rolled_back_at),r)))&&(e+=a.item_count)}}r.set(t.thread_id,{sourceId:t.source_thread_id,count:e})}return r}),Ye=I(`ProjectionStore.pendingBackgroundDataByThreadId`)(function*(e){let t=/* @__PURE__ */ new Map;for(let n of e.providerThreadRows){let e=yield*Ia(n.payload_json),r=n.thread_id.length>0?G.make(n.thread_id):e.appThreadId;if(r===null)continue;let i=t.get(r)??[];i.push(e),t.set(r,i)}let n=/* @__PURE__ */ new Map;for(let t of e.pendingTurnItemRows){let e={...yield*Q(t.payload_json),...t.owning_provider_instance_id===null?{}:{owningProviderInstanceId:_n.make(t.owning_provider_instance_id)},...t.owed_delivery===1?{owedDelivery:!0}:{}},r=G.make(t.thread_id),i=n.get(r)??[];i.push(e),n.set(r,i)}return{providerThreadsByThreadId:t,pendingTurnItemsByThreadId:n}}),getSettlementCandidates=t=>e.withTransaction(R(function*(){let n=yield*e`
            SELECT t.thread_id, t.payload_json,
              r.run_id AS latest_run_id,
              r.status AS latest_run_status,
              r.requested_at AS latest_run_requested_at,
              json_extract(r.payload_json, '$.startedAt') AS latest_run_started_at,
              r.completed_at AS latest_run_completed_at,
              ${quietShellRunTools(`r`)} AS latest_run_quiet_tools_json,
              (
                SELECT message.updated_at
                FROM orchestration_v2_projection_messages message
                WHERE message.thread_id = t.thread_id AND message.role = 'user'
                  AND NOT ${isIdleCompactionMessage(`message`)}
                ORDER BY message.updated_at DESC, message.message_id DESC
                LIMIT 1
              ) AS latest_user_message_at,
              (
                SELECT message.updated_at
                FROM orchestration_v2_projection_messages message
                WHERE message.thread_id = t.thread_id AND message.role = 'user'
                  AND NOT ${isIdleCompactionMessage(`message`)}
                  AND (
                    json_extract(message.payload_json, '$.createdBy') = 'user'
                    OR (
                      json_extract(message.payload_json, '$.createdBy') = 'agent'
                      AND json_extract(message.payload_json, '$.creationSource') = 'mcp'
                    )
                  )
                ORDER BY message.updated_at DESC, message.message_id DESC
                LIMIT 1
              ) AS latest_resuming_message_at
            FROM orchestration_v2_projection_threads t
            LEFT JOIN orchestration_v2_projection_runs r ON r.run_id = (
              SELECT latest.run_id FROM orchestration_v2_projection_runs latest
              WHERE latest.thread_id = t.thread_id
                AND NOT ${isSilentShellRun(`latest`)}
              ORDER BY latest.ordinal DESC, latest.run_id DESC
              LIMIT 1
            )
            WHERE t.deleted_at IS NULL${t===void 0?e``:e` AND t.thread_id = ${t}`}
              AND t.archived_at IS NULL
              AND ${indexedField(`$.settledOverride`)} IS NULL
              AND ${indexedField(`$.pinnedAt`)} IS NULL
              AND json_extract(t.payload_json, '$.autoSettleDisabledAt') IS NULL
              AND (
                ${indexedField(`$.lineage.relationshipToParent`)} IS NOT 'subagent'
                OR NOT EXISTS (
                  SELECT 1 FROM orchestration_v2_projection_threads parent
                  WHERE parent.thread_id = ${indexedField(`$.lineage.parentThreadId`)}
                    AND parent.deleted_at IS NULL
                    AND parent.archived_at IS NULL
                    AND json_extract(parent.payload_json, '$.settledOverride') IS NOT 'settled'
                )
                -- A pinned or long-lived parent may never settle, so a child also settles once
                -- its own run has ended and its parent holds every result it produced. A
                -- provider-native child has no run of its own; its task record carries its state.
                OR (
                  (
                    r.status IN ('completed', 'interrupted', 'failed', 'cancelled', 'rolled_back')
                    OR (
                      r.run_id IS NULL
                      AND EXISTS (
                        SELECT 1 FROM orchestration_v2_projection_subagents task
                        WHERE task.child_thread_id = t.thread_id
                      )
                    )
                  )
                  AND NOT EXISTS (
                    SELECT 1 FROM orchestration_v2_projection_subagents task
                    WHERE task.child_thread_id = t.thread_id
                      AND (
                        task.status NOT IN ('completed', 'failed', 'cancelled', 'interrupted')
                        OR task.completion_delivery_state IN ('pending', 'claimed')
                      )
                  )
                )
              )
              AND NOT EXISTS (
                SELECT 1 FROM orchestration_v2_projection_runs active
                WHERE active.thread_id = t.thread_id
                  AND active.status IN ('preparing', 'starting', 'running', 'waiting')
              )
              AND NOT EXISTS (
                SELECT 1 FROM orchestration_v2_projection_runtime_requests request
                WHERE request.thread_id = t.thread_id AND request.status = 'pending'
              )
              AND NOT EXISTS (
                SELECT 1 FROM orchestration_v2_projection_turn_items link
                  INDEXED BY orchestration_v2_projection_turn_items_waiting_link_idx
                WHERE link.thread_id = t.thread_id
                  AND link.type = 'link_request' AND link.status = 'waiting'
                  -- linkCardStillAsks: once the user writes or a later run completes after the
                  -- card, it stops asking.
                  AND NOT EXISTS (
                    SELECT 1 FROM orchestration_v2_projection_runs later
                    WHERE later.thread_id = t.thread_id AND later.status = 'completed'
                      AND later.requested_at > COALESCE(
                        json_extract(link.payload_json, '$.startedAt'), link.updated_at
                      )
                      AND NOT ${isSilentShellRun(`later`)}
                  )
                  AND NOT EXISTS (
                    SELECT 1 FROM orchestration_v2_projection_messages message
                    WHERE message.thread_id = t.thread_id AND message.role = 'user'
                      AND json_extract(message.payload_json, '$.createdBy') = 'user'
                      AND json_extract(message.payload_json, '$.scheduledTaskId') IS NULL
                      AND NOT ${isIdleCompactionMessage(`message`)}
                      AND message.updated_at > COALESCE(
                        json_extract(link.payload_json, '$.startedAt'), link.updated_at
                      )
                  )
              )
            ORDER BY t.updated_at ASC, t.thread_id ASC
          `;if(n.length===0)return[];let r=n.map(e=>G.make(e.thread_id)),{providerThreadsByThreadId:i,pendingTurnItemsByThreadId:a}=yield*Ye({providerThreadRows:yield*selectShellProviderThreadRows(r),pendingTurnItemRows:yield*selectShellPendingTurnItemRows(r)});return yield*xe(n,e=>R(function*(){let t=yield*ja(e.payload_json),n=shellStatusFromStoredRunStatus(e.latest_run_status),r=e.latest_run_id===null?null:K.make(e.latest_run_id);return{...t,pinnedAt:t.pinnedAt??null,autoSettleDisabledAt:t.autoSettleDisabledAt??null,snoozedUntil:t.snoozedUntil??null,snoozedAt:t.snoozedAt??null,status:n,latestRunId:r,latestRunRequestedAt:e.latest_run_requested_at===null?null:F(e.latest_run_requested_at),latestRunStartedAt:e.latest_run_started_at===null?null:F(e.latest_run_started_at),latestRunCompletedAt:e.latest_run_completed_at===null?null:F(e.latest_run_completed_at),latestRunQuiet:yield*quietRunFromToolsJson(e.latest_run_quiet_tools_json),latestUserMessageAt:e.latest_user_message_at===null?null:F(e.latest_user_message_at),latestResumingMessageAt:e.latest_resuming_message_at===null?null:F(e.latest_resuming_message_at),activityRunStatus:null,activityRunStartedAt:null,pendingRuntimeRequest:null,pendingGuestMessageCount:Xt(t.guestShare),pendingBackgroundTasks:vr({latestRun:r===null||n===`idle`?null:{id:r,ordinal:0,status:n},providerThreads:i.get(t.id)??[],turnItems:a.get(t.id)??[],activeProviderThreadId:t.activeProviderThreadId,hasActiveRun:!1,pullRequests:t.pullRequests})}}))})).pipe(C(e=>new ProjectionStoreSetupError({cause:e}))),Xe=e`
      SELECT thread_id, subagent_id FROM orchestration_v2_projection_subagents
      WHERE origin = 'app_owned'
        AND child_thread_id IS NULL
        AND json_type(payload_json, '$.remoteChild') = 'object'
        AND (
          json_type(payload_json, '$.result') = 'null'
          OR (
            json_extract(payload_json, '$.status') IN ('cancelled', 'interrupted')
            AND json_type(payload_json, '$.remoteChild.stoppedThere') IS NOT 'true'
          )
          OR json_type(payload_json, '$.remoteChild.stoppedThere') = 'false'
        )
    `.pipe(N(e=>e.map(e=>({parentThreadId:G.make(e.thread_id),taskId:Kt.make(e.subagent_id)}))),C(e=>new ProjectionStoreSetupError({cause:e}))),Ze=new TextEncoder,Qe=/* @__PURE__ */ new Map,$e={active:/* @__PURE__ */ new Set,includeArchived:/* @__PURE__ */ new Set},et=I(`ProjectionStore.getThreadsWithPullRequests`)(function*(n,r){let i=yield*e`
          SELECT thread_id, payload_json
          FROM orchestration_v2_projection_threads
          WHERE deleted_at IS NULL${n===void 0?e``:e` AND thread_id = ${n}`}
            ${r?.includeArchived===!0?e``:e`AND archived_at IS NULL`}
            AND (CASE WHEN json_valid(payload_json) THEN json_type(payload_json, '$.pullRequests[0]') END) IS NOT NULL
          ORDER BY updated_at ASC, thread_id ASC
        `,a=0,o=yield*xe(i,e=>R(function*(){let n=yield*t.digestHex(ee,Ze.encode(e.payload_json)),r=Qe.get(e.thread_id);return r?.digest===n?(a++,r.thread):yield*ja(e.payload_json).pipe(N(e=>({id:e.id,projectId:e.projectId,lineage:e.lineage,settledOverride:e.settledOverride,settledAt:e.settledAt,...e.handoff===void 0?{}:{handoff:e.handoff},pullRequests:e.pullRequests??[]})),me(t=>k(()=>Qe.set(e.thread_id,{digest:n,thread:t}))))}));if(yield*Ke({"orchestration_v2.projection_row_count":i.length,"orchestration_v2.decode_cache_hit_count":a,"orchestration_v2.decode_cache_miss_count":i.length-a}),n===void 0){$e[r?.includeArchived===!0?`includeArchived`:`active`]=new Set(i.map(e=>e.thread_id));for(let e of Qe.keys())!$e.active.has(e)&&!$e.includeArchived.has(e)&&Qe.delete(e)}return o},C(e=>new ProjectionStoreSetupError({cause:e}))),getThreadWorktreePaths=t=>e`
        SELECT thread_id,
          CASE WHEN json_valid(payload_json) THEN json_extract(payload_json, '$.worktreePath') END AS worktree_path
        FROM orchestration_v2_projection_threads
        WHERE deleted_at IS NULL
          ${t?.includeArchived===!0?e``:e`AND archived_at IS NULL`}
          AND CASE WHEN json_valid(payload_json) THEN json_extract(payload_json, '$.worktreePath') END IS NOT NULL
      `.pipe(N(e=>e.map(e=>({threadId:G.make(e.thread_id),worktreePath:e.worktree_path}))),C(e=>new ProjectionStoreSetupError({cause:e}))),tt=H(function*(e){let{row:t,itemCount:n,providerThreadsByThreadId:r,pendingTurnItemsByThreadId:i}=e,a=yield*ja(t.payload_json),o=t.latest_user_authored_message_at===null?null:F(t.latest_user_authored_message_at),s=[t.pending_secret_request_payload_json===null?null:yield*Q(t.pending_secret_request_payload_json),t.pending_link_request_payload_json===null?null:yield*Q(t.pending_link_request_payload_json)].filter(e=>e!==null).filter(e=>e.type!==`link_request`||linkCardStillAsks(e,o)),c=t.pending_request_payload_json===null?null:pendingRuntimeRequestSummary(yield*Ra(t.pending_request_payload_json));if((c===null||c.kind===`user_input`)&&s.length>0){let e=secretRequestAsPendingInput(s.toSorted((e,t)=>L(t.updatedAt)-L(e.updatedAt))[0]??null);e!==null&&(c===null||L(e.createdAt)>=L(c.createdAt))&&(c=e)}let l=t.terminal_failure_payload_json===null?null:yield*Q(t.terminal_failure_payload_json),u=t.latest_run_id===null?null:K.make(t.latest_run_id),d=shellStatusFromStoredRunStatus(t.latest_run_status),f=t.latest_run_requested_at===null?null:F(t.latest_run_requested_at),p=t.latest_run_started_at===null?null:F(t.latest_run_started_at),m=t.latest_run_completed_at===null?null:F(t.latest_run_completed_at),h=t.latest_run_stop_requested===1,g=t.latest_run_background_wake===1,_=yield*quietRunFromToolsJson(t.latest_run_quiet_tools_json);if(t.blocking_run_id!==null&&t.blocking_failure_payload_json!==null){let e=yield*Q(t.blocking_failure_payload_json).pipe(we(()=>null));mr(e?.type===`error`?e.failure:null,t.last_error).lastErrorClass===`usage_limit`&&e!==null&&(l=e,u=K.make(t.blocking_run_id),h=t.blocking_run_stop_requested===1,g=t.blocking_run_background_wake===1,_=!1,d=`failed`,f=t.blocking_run_requested_at===null?null:F(t.blocking_run_requested_at),p=t.blocking_run_started_at===null?null:F(t.blocking_run_started_at),m=t.blocking_run_completed_at===null?null:F(t.blocking_run_completed_at))}let v=r.get(a.id)??[],y=i.get(a.id)??[],b=u===null||d===`idle`?null:{id:u,ordinal:0,status:d},x=[...vr({latestRun:b,providerThreads:v,turnItems:y,activeProviderThreadId:a.activeProviderThreadId,hasActiveRun:t.active_run_id!==null,pullRequests:a.pullRequests})],S=gr({latestRun:b,providerThreads:v,turnItems:y.filter(e=>e.owedDelivery!==!0),activeProviderThreadId:a.activeProviderThreadId});return{thread:a,latestRunId:u,latestRunStatus:d,latestRunRequestedAt:f,latestRunStartedAt:p,latestRunCompletedAt:m,latestRunStopRequested:h,latestRunBackgroundWake:g,latestRunQuiet:_,activeRunId:t.active_run_id===null?null:K.make(t.active_run_id),blockedOnThreadWait:br({activeRun:t.active_run_id===null||t.active_run_status!==`running`?null:{id:K.make(t.active_run_id),status:`running`},turnItems:i.get(a.id)??[]}),...shellActivity(t),...mr(l?.type===`error`?l.failure:null,t.last_error),pendingRuntimeRequest:c,latestUserMessageAt:t.latest_user_message_at===null?null:F(t.latest_user_message_at),latestUserAuthoredMessageAt:o,hasActionableProposedPlan:t.has_actionable_proposed_plan===1,pendingBackgroundTasks:x,runningSubagentCount:S,providerInstanceHistory:providerInstanceHistoryForShell({threadId:a.id,providerThreads:r.get(a.id)??[]}),goal:activeProviderGoalForShell(r.get(a.id)??[],a.activeProviderThreadId),itemCount:n,updatedAt:a.updatedAt}}),shellActivity=e=>{let t=e.activity_run_status===`preparing`||e.activity_run_status===`starting`||e.activity_run_status===`running`||e.activity_run_status===`waiting`?e.activity_run_status:null,n=t===null?runlessWorkActivityStatus(e.runless_work_status):null,r=n===null?e.activity_run_started_at:e.runless_work_started_at;return{activityRunStatus:t??n,activityRunStartedAt:r===null?null:F(r)}},shellSnapshotReadError=e=>new ProjectionStoreReadError({threadId:G.make(`thread:shell`),cause:e}),getLiveSessionCwds=()=>e`
        SELECT binding.thread_id, json_extract(session.payload_json, '$.cwd') AS cwd
        FROM orchestration_v2_projection_provider_sessions AS session
        JOIN orchestration_v2_projection_provider_session_bindings AS binding
          ON binding.provider_session_id = session.provider_session_id
        WHERE session.status <> 'stopped' AND json_extract(session.payload_json,
          '$.capabilities.sessions.supportsMultipleProviderThreadsPerSession') = 0
      `.pipe(N(e=>Map.groupBy(e,e=>e.thread_id)),C(shellSnapshotReadError)),nt=I(`ProjectionStore.readShellRows`)(function*(e){if(e.length===0)return null;let t=[],n=[],r=[];for(let i of e){let e=G.make(i.thread_id);t.push(e),i.inherits_history===1&&n.push(e),i.active_run_id!==null&&i.active_run_status===`running`&&r.push(i.active_run_id)}let i=n.length===0?[]:yield*selectShellForkRows(n);return{threadRows:e,forkRows:i,runRows:i.length===0?[]:yield*selectShellForkRuns(i),shellItemCountRows:yield*selectShellItemCounts(t),providerThreadRows:yield*selectShellProviderThreadRows(t),pendingTurnItemRows:yield*selectShellPendingTurnItemRows(t,r)}}),rt=I(`ProjectionStore.decodeShells`)(function*(e){if(e===null)return[];let t=yield*Je(e.forkRows,e.runRows),n=new Map(e.shellItemCountRows.map(e=>[e.thread_id,e.item_count])),r=yield*Ye(e),i=[];for(let a of e.threadRows){let e=yield*tt({row:a,itemCount:n.get(a.thread_id)??0,...r}),o=e.itemCount;if(a.inherits_history===1){let e=/* @__PURE__ */ new Set,n=a.thread_id;for(;!e.has(n);){let r=t.get(n);if(r===void 0)break;e.add(n),o+=r.count,n=r.sourceId}}i.push(shellFromState({state:e,visibleItemCount:o}))}return i}),it=I(`ProjectionStore.readShellSnapshotRows`)(function*(t){let n=t?.worktreePath,r=n===void 0?void 0:nr(n),i=(yield*selectShellThreadRows(void 0,t)).filter(e=>n===void 0||e.worktree_path!==null&&nr(e.worktree_path)===r);return{rows:yield*nt(i),snapshotSequence:(yield*e`
        SELECT MAX(sequence) AS snapshot_sequence
        FROM orchestration_events
        WHERE application_event_version = 2
          AND aggregate_kind = 'thread'
      `)[0]?.snapshot_sequence??0}}),at=I(`ProjectionStore.decodeShellSnapshot`)(function*({rows:e,snapshotSequence:t}){let n=yield*rt(e);return{schemaVersion:2,snapshotSequence:t,threads:n.filter(e=>e.archivedAt===null),archivedThreads:n.filter(e=>e.archivedAt!==null)}},C(shellSnapshotReadError)),readShellSnapshot=e=>it(e).pipe(C(shellSnapshotReadError),N(at)),ot=I(`ProjectionStore.getPullRequestSnapshot`)(function*({threadId:t,settled:n,excludeSubagents:r=!1}){let i=e`t.deleted_at IS NULL AND ${t===void 0?e`t.archived_at IS NULL`:e`t.thread_id = ${t}`}${t===void 0&&r?e` AND ${indexedField(`$.lineage.relationshipToParent`)} IS NOT 'subagent'`:e``}`,a=e`(${indexedField(`$.settledAt`)} IS NULL
        AND ${indexedField(`$.settledOverride`)} IS NOT 'settled')`,o=n===void 0||n===`none`?e``:`recent`in n?e` OR t.thread_id IN (
            SELECT t.thread_id FROM orchestration_v2_projection_threads t
            WHERE ${i} AND NOT ${a}
              AND json_extract(t.payload_json, '$.branch') IS NOT NULL
              AND json_extract(t.payload_json, '$.branchPullRequest') IS NULL
            ORDER BY t.updated_at DESC, t.thread_id ASC LIMIT ${n.recent}
          )`:e` OR t.thread_id IN (SELECT value FROM json_each(${X(n.threadIds)}))`,{rows:s,sequenceRows:c}=yield*e.withTransaction(R(function*(){return{rows:yield*e`
          SELECT t.payload_json FROM orchestration_v2_projection_threads t
          WHERE ${i}${n===void 0?e``:e` AND (${a}${o})`}
          ORDER BY t.updated_at ASC, t.thread_id ASC
        `,sequenceRows:yield*e`
          SELECT MAX(sequence) AS snapshot_sequence FROM orchestration_events
          WHERE application_event_version = 2 AND aggregate_kind = 'thread'
        `}})),l=yield*xe(s,e=>Da(e.payload_json).pipe(N(e=>({...e,pullRequests:hi(e)}))));return{snapshotSequence:c[0]?.snapshot_sequence??0,threads:l}},C(shellSnapshotReadError)),st=e.literal(`INDEXED BY orchestration_v2_projection_turn_items_shell_pending_idx`),ct=e`
      CASE WHEN json_valid(provider_thread.payload_json)
        THEN json_array_length(provider_thread.payload_json, '$.pendingBackgroundTasks') > 0
        ELSE 0 END
    `,lt=e`
      t.thread_id IN (${Ve})
      -- Matches migration 079's partial index: an open delegated completion delivery can hold a
      -- completed parent in running until its wake run starts.
      OR t.thread_id IN (
        SELECT r.thread_id FROM orchestration_v2_projection_runs r
        WHERE CASE WHEN json_valid(r.payload_json)
          THEN json_type(r.payload_json, '$.delegatedCompletion.delivery') = 'object'
          ELSE 0 END
      )
      OR t.thread_id IN (
        SELECT request.thread_id FROM orchestration_v2_projection_runtime_requests request
        WHERE request.status = 'pending'
      )
      -- Same predicates as the shell's pending item and link reads, for their partial indexes.
      OR t.thread_id IN (
        SELECT item.thread_id
        FROM orchestration_v2_projection_turn_items item ${st}
        WHERE item.type IN ('command_execution', 'dynamic_tool', 'subagent')
          AND item.status NOT IN ('completed', 'interrupted', 'failed', 'cancelled')
      )
      OR t.thread_id IN (
        SELECT link_request.thread_id FROM orchestration_v2_projection_turn_items link_request
        WHERE link_request.type = 'link_request' AND link_request.status = 'waiting'
      )
      OR t.thread_id IN (${He})
      OR t.thread_id IN (
        SELECT provider_thread.thread_id
        FROM orchestration_v2_projection_provider_threads provider_thread
        WHERE ${ct}
      )
      -- Only a thread with a pull request link reads its payload. CASE, not AND: SQLite
      -- 3.50 evaluates both AND operands here.
      OR CASE WHEN ${indexedField(`$.pullRequests[0]`,`json_type`)} IS NOT NULL
        THEN EXISTS (
          SELECT 1 FROM json_each(t.payload_json, '$.pullRequests') link
          WHERE json_type(link.value, '$.watch') IS NOT NULL
        )
        ELSE 0 END
    `,ut=e`
      t.deleted_at IS NULL
      AND t.archived_at IS NULL
      AND ${indexedField(`$.lineage.relationshipToParent`)} IS NOT 'subagent'
      AND ${indexedField(`$.lineage.sideChat`)} IS NOT 1
    `,dt=I(`ProjectionStore.getAgentAwarenessSnapshot`)(function*(t,n){let{threadRows:r,providerThreadRows:i,pendingTurnItemRows:a}=yield*e.withTransaction(R(function*(){let r;if(t===void 0&&n?.completedAfter!==void 0){let t=n.completedAfter,i=yield*e`
                SELECT t.thread_id, 0 AS is_child
                FROM orchestration_v2_projection_threads t
                WHERE ${ut}
                  AND (
                    ${lt}
                    OR EXISTS (
                      SELECT 1 FROM orchestration_v2_projection_runs r
                      WHERE r.thread_id = t.thread_id
                        AND r.status <> 'queued'
                        AND NOT (
                          r.status = 'cancelled'
                          AND json_extract(r.payload_json, '$.startedAt') IS NULL
                        )
                        AND (r.completed_at IS NULL) = 0
                        AND r.completed_at > ${t}
                    )
                  )
                UNION ALL
                SELECT t.thread_id, 1 AS is_child
                FROM orchestration_v2_projection_threads t
                WHERE t.deleted_at IS NULL
                  AND t.archived_at IS NULL
                  AND ${indexedField(`$.lineage.relationshipToParent`)} = 'subagent'
                  AND (${lt})
                UNION ALL
                -- A side chat reaches its parent only through a wait that needs the user.
                SELECT t.thread_id, 1 AS is_child
                FROM orchestration_v2_projection_threads t
                WHERE t.deleted_at IS NULL
                  AND t.archived_at IS NULL
                  AND ${indexedField(`$.lineage.relationshipToParent`)} IS NOT 'subagent'
                  AND ${indexedField(`$.lineage.sideChat`)} = 1
                  AND t.thread_id IN (
                    SELECT provider_thread.thread_id
                    FROM orchestration_v2_projection_provider_threads provider_thread,
                      json_each(CASE WHEN json_valid(provider_thread.payload_json)
                        THEN provider_thread.payload_json ELSE '{}' END,
                        '$.pendingBackgroundTasks') task
                    WHERE ${ct}
                      AND json_extract(task.value, '$.needsUserAction') = 1
                  )
              `;if(i.length===0)return{threadRows:[],providerThreadRows:[],pendingTurnItemRows:[]};let a=i.map(e=>G.make(e.thread_id)),o=new Set(i.flatMap(e=>e.is_child===1?[e.thread_id]:[])),s=yield*selectShellThreadRows(void 0,{location:`active`,threadIds:a,awarenessOnly:!0});r=o.size===0?s:[...s.filter(e=>!o.has(e.thread_id)),...s.filter(e=>o.has(e.thread_id))]}else r=yield*selectShellThreadRows(t,t===void 0?{location:`active`,listedOnly:!0,awarenessOnly:!0}:{awarenessOnly:!0});let i=r.map(e=>G.make(e.thread_id)),a=i.length===0?[]:yield*selectShellProviderThreadRows(i),o=i.length===0?[]:yield*selectShellPendingTurnItemRows(i,r.flatMap(e=>e.active_run_id!==null&&e.active_run_status===`running`?[e.active_run_id]:[]));return{threadRows:r,providerThreadRows:a,pendingTurnItemRows:o}})),{providerThreadsByThreadId:o,pendingTurnItemsByThreadId:s}=yield*Ye({providerThreadRows:i,pendingTurnItemRows:a});return{threads:yield*xe(r,e=>tt({row:e,itemCount:0,providerThreadsByThreadId:o,pendingTurnItemsByThreadId:s}).pipe(N(e=>({id:e.thread.id,projectId:e.thread.projectId,creationSource:e.thread.creationSource,archivedAt:e.thread.archivedAt,snoozedUntil:e.thread.snoozedUntil??null,snoozedAt:e.thread.snoozedAt??null,pendingGuestMessageCount:Xt(e.thread.guestShare),activeRunId:e.activeRunId,latestRunId:e.latestRunId,hasActionableProposedPlan:e.hasActionableProposedPlan,title:e.thread.title,lineage:e.thread.lineage,...e.thread.delegatedFrom==null?{}:{delegatedFrom:e.thread.delegatedFrom},modelSelection:e.thread.modelSelection,settledOverride:e.thread.settledOverride,updatedAt:e.updatedAt,status:e.latestRunStatus,activityRunStatus:e.activityRunStatus,latestRunCompletedAt:e.latestRunCompletedAt,latestRunStopRequested:e.latestRunStopRequested,latestRunBackgroundWake:e.latestRunBackgroundWake,latestRunQuiet:e.latestRunQuiet,pendingRuntimeRequest:e.pendingRuntimeRequest,pendingBackgroundTasks:e.pendingBackgroundTasks}))))}},C(shellSnapshotReadError)),getShellSnapshot=t=>e.withTransaction(it(t)).pipe(C(shellSnapshotReadError),B(at)),ft=I(`ProjectionStore.getPendingHandoffSnapshot`)(function*(){let t=yield*e`
          SELECT t.thread_id FROM orchestration_v2_projection_threads t
            INDEXED BY orchestration_v2_projection_threads_pending_handoff_idx
          WHERE t.deleted_at IS NULL AND t.archived_at IS NULL
            AND ${indexedField(`$.handoff.state`)} IN ('pending', 'departing')
          ORDER BY t.updated_at, t.thread_id
        `,[n]=yield*e`
          SELECT MAX(sequence) AS sequence FROM orchestration_events
            INDEXED BY idx_orchestration_events_application_sequence
          WHERE application_event_version = 2 AND aggregate_kind = 'thread'
        `;return{threadIds:t.map(e=>G.make(e.thread_id)),snapshotSequence:n?.sequence??0}},e.withTransaction,C(shellSnapshotReadError)),pt=I(`ProjectionStore.listActiveSubagentThreadIds`)(function*(){return(yield*e`
        SELECT thread_id
        FROM orchestration_v2_projection_threads t
        WHERE deleted_at IS NULL
          AND archived_at IS NULL
          AND ${indexedField(`$.lineage.relationshipToParent`)} = 'subagent'
        -- This order lets SQLite read the relationship from the active shell index without parsing each payload.
        ORDER BY updated_at
      `).map(e=>G.make(e.thread_id))},C(shellSnapshotReadError)),findAppOwnedTaskThreadId=t=>e`SELECT thread_id
        FROM orchestration_v2_projection_subagents
        WHERE subagent_id = ${t} AND origin = 'app_owned'`.pipe(N(e=>e[0]===void 0?null:G.make(e[0].thread_id)),C(shellSnapshotReadError)),mt=I(`ProjectionStore.countThreads`)(function*(){return(yield*e`
        SELECT COUNT(*) AS count FROM orchestration_v2_projection_threads WHERE deleted_at IS NULL
      `)[0]?.count??0},C(shellSnapshotReadError)),ht=I(`ProjectionStore.findWelcomeThreadId`)(function*(t){let n=yield*e`
        SELECT t.thread_id
        FROM orchestration_v2_projection_threads t
          INDEXED BY orchestration_v2_projection_threads_active_shell_idx
        WHERE t.project_id = ${t} AND ${ut}
          -- Seek past unrelated history, or skip the active index entirely for an empty project.
          AND t.updated_at >= (
            SELECT MIN(updated_at) FROM orchestration_v2_projection_threads
            WHERE project_id = ${t}
          )
        ORDER BY t.updated_at ASC, t.thread_id ASC
        LIMIT 1
      `;return n[0]===void 0?null:G.make(n[0].thread_id)},C(shellSnapshotReadError)),gt=I(`ProjectionStore.listActiveShellIndex`)(function*(){return(yield*e`
        SELECT
          t.thread_id,
          t.project_id,
          ${indexedField(`$.lineage.relationshipToParent`)} AS relationship_to_parent,
          ${indexedField(`$.lineage.parentThreadId`)} AS parent_thread_id,
          ${indexedField(`$.lineage.rootThreadId`)} AS root_thread_id,
          ${indexedField(`$.lineage.sideChat`)} AS side_chat,
          ${indexedField(`$.delegatedFrom.environmentId`)} AS delegated_from_environment_id,
          ${indexedField(`$.delegatedFrom.threadId`)} AS delegated_from_thread_id,
          ${indexedField(`$.delegatedFrom.title`)} AS delegated_from_title,
          ${indexedField(`$.settledOverride`)} AS settled_override,
          ${indexedField(`$.settledAt`)} AS settled_at,
          ${indexedField(`$.pinnedAt`)} AS pinned_at,
          ${indexedField(`$.pinOrderKey`)} AS pin_order_key,
          ${indexedField(`$.snoozedUntil`)} AS snoozed_until,
          -- A superset of isLiveSubagentShell: the sources of its run status, pending request,
          -- and pending background work. Each source is one list for the whole read, found
          -- through its partial index, so finished threads cost no lookups.
          (${lt}) AS may_be_live,
          -- One list for the whole read, found through the child_thread_id index. A lookup per
          -- thread would parse the payload of every subagent row.
          t.thread_id IN (
            SELECT subagent.thread_id FROM orchestration_v2_projection_subagents subagent
            WHERE subagent.origin = 'app_owned'
              AND subagent.child_thread_id IS NULL
              AND json_type(subagent.payload_json, '$.remoteChild') = 'object'
          ) AS has_remote_tasks
        FROM orchestration_v2_projection_threads t
        WHERE t.deleted_at IS NULL
          AND t.archived_at IS NULL
        ORDER BY t.updated_at ASC, t.thread_id ASC
      `).map(e=>({id:G.make(e.thread_id),projectId:wn.make(e.project_id),lineage:shellIndexLineage(e),...e.delegated_from_environment_id===null||e.delegated_from_thread_id===null?{}:{delegatedFrom:{environmentId:Mn.make(e.delegated_from_environment_id),threadId:G.make(e.delegated_from_thread_id),title:e.delegated_from_title??``}},settledOverride:e.settled_override===`settled`||e.settled_override===`active`?e.settled_override:null,settledAt:e.settled_at===null?null:F(e.settled_at),pinnedAt:e.pinned_at===null?null:F(e.pinned_at),pinOrderKey:e.pin_order_key,snoozedUntil:e.snoozed_until===null?null:F(e.snoozed_until),mayBeLive:e.may_be_live===1,hasRemoteTasks:e.has_remote_tasks===1}))},C(shellSnapshotReadError)),_t=I(`ProjectionStore.listActiveThreads`)(function*(t,n){let r=n?e`INDEXED BY orchestration_v2_projection_threads_active_shell_idx`:e``;return(yield*e`
        SELECT
          t.thread_id,
          t.project_id,
          t.title,
          t.updated_at,
          json_extract(t.payload_json, '$.lineage.relationshipToParent') AS relationship_to_parent,
          json_extract(t.payload_json, '$.lineage.parentThreadId') AS parent_thread_id,
          json_extract(t.payload_json, '$.lineage.rootThreadId') AS root_thread_id,
          json_extract(t.payload_json, '$.lineage.sideChat') AS side_chat,
          json_extract(t.payload_json, '$.lineage.workflowStep') AS workflow_step,
          json_extract(t.payload_json, '$.delegatedFrom.environmentId') AS delegated_from_environment_id,
          json_extract(t.payload_json, '$.delegatedFrom.threadId') AS delegated_from_thread_id,
          json_extract(t.payload_json, '$.delegatedFrom.title') AS delegated_from_title,
          json_extract(t.payload_json, '$.settledOverride') AS settled_override,
          json_extract(t.payload_json, '$.settledAt') AS settled_at,
          json_extract(t.payload_json, '$.snoozedUntil') AS snoozed_until
        FROM orchestration_v2_projection_threads t ${r}
        WHERE t.deleted_at IS NULL
          AND t.archived_at IS NULL
          ${t===void 0?e``:e`AND t.project_id = ${t}`}
          ${n?e`AND (${lt})`:e``}
      `).map(e=>({id:G.make(e.thread_id),projectId:wn.make(e.project_id),title:e.title,lineage:{...shellIndexLineage(e),...e.workflow_step===1?{workflowStep:!0}:{}},...e.delegated_from_environment_id===null||e.delegated_from_thread_id===null?{}:{delegatedFrom:{environmentId:Mn.make(e.delegated_from_environment_id),threadId:G.make(e.delegated_from_thread_id),title:e.delegated_from_title??``}},settledOverride:e.settled_override===`settled`||e.settled_override===`active`?e.settled_override:null,settledAt:e.settled_at===null?null:F(e.settled_at),snoozedUntil:e.snoozed_until===null?null:F(e.snoozed_until),updatedAt:F(e.updated_at)}))},C(shellSnapshotReadError)),vt=I(`ProjectionStore.getThreadLinkMetadata`)(function*(t){if(t.length===0)return{};let n=yield*e`
        SELECT thread_id, title, project_id
        FROM orchestration_v2_projection_threads
        WHERE deleted_at IS NULL AND thread_id IN ${e.in(t)}
      `;return Object.fromEntries(n.map(e=>[e.thread_id,{title:e.title,projectId:e.project_id}]))},C(shellSnapshotReadError)),yt=I(`ProjectionStore.getThreadTitles`)(function*(t){if(t.length===0)return{};let n=yield*e`
        SELECT thread_id, title
        FROM orchestration_v2_projection_threads
        WHERE deleted_at IS NULL AND thread_id IN ${e.in(t)}
      `;return Object.fromEntries(n.map(e=>[e.thread_id,e.title]))},C(shellSnapshotReadError)),bt=I(`ProjectionStore.findGuestShareThreadId`)(function*(t){let n=yield*e`
        SELECT thread_id
        FROM orchestration_v2_projection_threads
        WHERE json_extract(payload_json, '$.guestShare.id') = ${t}
        LIMIT 1
      `;return n[0]===void 0?null:G.make(n[0].thread_id)},C(shellSnapshotReadError)),xt=I(`ProjectionStore.listOlderSettledThreads`)(function*({before:t,projectIds:n,limit:r}){let i=n===void 0?e`INDEXED BY orchestration_v2_projection_threads_active_shell_idx`:e``,field=t=>{let r=e.literal(`json_extract(t.payload_json, '${t}')`);return n===void 0?e`CASE WHEN ${indexedField(`$.lineage.rootThreadId`)} IS NULL
          THEN ${r} ELSE ${indexedField(t)} END`:r},a=e`
        SELECT t.thread_id, t.project_id,
          ${field(`$.settledAt`)} AS settled_at,
          ${field(`$.delegatedFrom.environmentId`)} AS delegated_from_environment_id,
          ${field(`$.delegatedFrom.threadId`)} AS delegated_from_thread_id
        FROM orchestration_v2_projection_threads t ${i}
        WHERE t.deleted_at IS NULL
          AND t.archived_at IS NULL
          AND ${field(`$.lineage.relationshipToParent`)} IS NOT 'subagent'
          AND ${field(`$.lineage.sideChat`)} IS NOT 1
          AND ${field(`$.settledOverride`)} = 'settled'
          ${n===void 0?e``:e`AND t.project_id IN ${e.in(n)}`}
      `,o=t.threadId===void 0?e`older.settled_at < ${t.settledAt}`:e`(older.settled_at < ${t.settledAt}
              OR (older.settled_at = ${t.settledAt} AND older.thread_id > ${t.threadId}))`,s=e`${o}
        AND (older.delegated_from_environment_id IS NULL OR older.delegated_from_thread_id IS NULL)`,c=r===0?[]:yield*e`
              WITH older AS (${a})
              SELECT older.thread_id FROM older
              WHERE ${s}
              ORDER BY older.settled_at DESC, older.thread_id ASC
              LIMIT ${r}
            `,l=r===0?yield*e`
              WITH older AS (${a})
              SELECT older.project_id, COUNT(*) AS count FROM older
              WHERE ${s}
              GROUP BY older.project_id
            `:[];return{threadIds:c.map(e=>G.make(e.thread_id)),counts:l.map(e=>({projectId:wn.make(e.project_id),count:e.count}))}},C(shellSnapshotReadError)),getThreadShell=t=>e.withTransaction(selectShellThreadRows(t).pipe(B(nt))).pipe(B(rt),N(e=>e[0]??null),C(e=>new ProjectionStoreReadError({threadId:t,cause:e}))),getCheckpointScopeCwds=()=>e`
        SELECT thread_id, json_extract(payload_json, '$.cwd') AS cwd
        FROM orchestration_v2_projection_checkpoint_scopes
        ORDER BY thread_id, ordinal_within_parent ASC, scope_id ASC
      `.pipe(N(e=>Map.groupBy(e,e=>e.thread_id)),C(shellSnapshotReadError)),readOnReader=e=>(...t)=>e(...t).pipe(q);return{apply:e=>l(e),prepareProgress:H(function*(e,t,n){let r=[];return yield*l(e,r,n,t),r}),applyStoredEvents:u,getAgentAwarenessSnapshot:readOnReader(dt),getShellSnapshot:readOnReader(getShellSnapshot),getLiveSessionCwds:readOnReader(getLiveSessionCwds),getPullRequestSnapshot:readOnReader(ot),getPendingHandoffSnapshot:readOnReader(ft),listActiveSubagentThreadIds:readOnReader(pt),countThreads:readOnReader(mt),findWelcomeThreadId:readOnReader(ht),listActiveShellIndex:readOnReader(gt),listActiveThreads:readOnReader(_t),readShellSnapshot:readOnReader(readShellSnapshot),listOlderSettledThreads:readOnReader(xt),getThreadShell:readOnReader(getThreadShell),hasProviderThread:readOnReader(ue),findGuestShareThreadId:readOnReader(bt),getThread:readOnReader(E),findThread:readOnReader(le),getSettlementCandidates:readOnReader(getSettlementCandidates),getThreadsWithPullRequests:readOnReader(et),getThreadTitles:readOnReader(yt),getThreadLinkMetadata:readOnReader(vt),getThreadWorktreePaths:readOnReader(getThreadWorktreePaths),getOpenRemoteDelegatedTasks:Xe.pipe(q),getThreadProjection:readOnReader(getThreadProjection),getTurnStartContext:readOnReader(getTurnStartContext),getTurnStartHistory:readOnReader(w),getNodeErrorItems:readOnReader(ae),getProviderSwitchHistory:readOnReader(T),getTurnItemTail:readOnReader(oe),getInheritedBackgroundTurnItems:readOnReader(se),getRuntimeRecoveryProjection:readOnReader(ce),getRunningTurnContext:readOnReader(getRunningTurnContext),getThreadProviderContext:readOnReader(getThreadProviderContext),getRuntimeResponseContext:readOnReader(getRuntimeResponseContext),getCheckpointContext:readOnReader(getCheckpointContext),getCheckpointScopeCwds:readOnReader(getCheckpointScopeCwds),getCheckpointRefresh:readOnReader(j),getCheckpointCaptureContext:readOnReader(getCheckpointCaptureContext),getCheckpointRollbackContext:readOnReader(getCheckpointRollbackContext),getRunMessage:readOnReader(getRunMessage),getDelegatedChildControls:readOnReader(getDelegatedChildControls),getRun:readOnReader(getRun),canStartQueuedRun:readOnReader(canStartQueuedRun),getHeldQueuedRuns:readOnReader(getHeldQueuedRuns),getPendingNativeRequests:readOnReader(getPendingNativeRequests),hasUnpairedRunInterruptRequest:readOnReader(de),hasRunInterruptRequest:readOnReader(fe),getRunProviderRecords:readOnReader(be),getRunCardRecords:readOnReader(De),isNodeStored:readOnReader(A),getMessageCount:readOnReader(getMessageCount),getTranscriptByteFloor:readOnReader(getTranscriptByteFloor),getSubagentCount:readOnReader(getSubagentCount),getRunCount:readOnReader(getRunCount),listAppOwnedChildThreadIds:readOnReader(listAppOwnedChildThreadIds),findAppOwnedTaskThreadId:readOnReader(findAppOwnedTaskThreadId),listLiveNestedThreads:readOnReader(listLiveNestedThreads),hasPendingDelegatedCompletion:readOnReader(pe),getNextTurnItemOrdinal:readOnReader(getNextTurnItemOrdinal),getTurnItem:readOnReader(getTurnItem),getMessagesById:readOnReader(ve),getForkSourceRunIds:readOnReader(ye),getThreadRecords:(e,t,n)=>getThreadRecords(e,t,n).pipe(q),getRuntimeRequest:readOnReader(getRuntimeRequest),getPlan:readOnReader(getPlan),getProviderControlContext:readOnReader(getProviderControlContext),getLimitRecoveryCandidates:readOnReader(v),getLimitRecoveryWakeAt:readOnReader(y),getRecoveryThreadIds:readOnReader(S),getUnreadableThreadIds:readOnReader(te),getThreadSnapshot:readOnReader(getThreadSnapshot),getThreadSnapshotWindow:readOnReader(getThreadSnapshotWindow),getTimelinePage:readOnReader(getTimelinePage),getThreadHistoryPage:readOnReader(getThreadHistoryPage),searchThread:readOnReader(je),searchThreadStream:Me,getThreadAttachmentIds:readOnReader(P)}}));export{coalesceShellApplicationEvents as $,projectDomainEventForWire as A,pi as B,boundFileChangeForStorage as C,compactThreadStreamItemForWire as D,compactProjectionItemBodiesForWire as E,dedupeHistoryPageBodies as F,visibleThreadPullRequests as G,hi as H,dedupeSnapshotBodies as I,OrchestrationEventStore as J,Wr as K,di as L,projectThreadProjectionForWire as M,projectTurnItemForDetail as N,makeLiveBodyDeduper as O,threadStreamEventItem as P,bufferShellLiveStream as Q,ui as R,unsentManualContinuationSource as S,replayAndBufferProjectedLiveEvents as St,compactHistoryPageForWire as T,threadPullRequestUpdatedAtMs as U,fi as V,threadSearchPullRequests as W,shellReplayFromChanges as X,li as Y,applyShellStreamWireOptions as Z,zi as _,projectThreadAwarenessV2 as _t,emptyProjection as a,Lr as at,projectedRowEncodedBytes as b,estimateSerializedBytes as bt,ba as c,projectIdentitiesDigest as ct,forkInheritedRunOrdinals as d,shellStreamItemFromThreadShell as dt,composeShellStreamWithEnrichment as et,isSnoozed as f,shellStreamItemsFromInitialSnapshot as ft,Y as g,toShellApplicationEvent as gt,InvalidThreadHistoryCursorError as h,skipUnchangedThreadShells as ht,applyToProjection as i,zr as it,projectStoredEventForWire as j,omitProjectionCheckpointFilesForWire as k,finishProgress as l,resumeIdentityRoots as lt,threadShellFromProjection as m,shouldPublishShellApplicationEvent as mt,ProjectionStoreV2 as n,guardShellChains as nt,ha as o,Rr as ot,Qa as p,shellStreamItemsFromResumeSnapshot as pt,Gr as q,ProviderBatchProjectionState as r,Br as rt,pa as s,Ir as st,ProjectionStoreThreadNotFoundError as t,dedupeShellEnrichment as tt,na as u,shellStreamItemFromEnrichmentRefresh as ut,buildBoundedThreadProjection as v,subagentUserWait as vt,capProjectionCheckpointFilesForWire as w,modelSwitchSince as x,Nr as xt,decodeThreadHistoryCursor as y,turnItemCanChangeUserWait as yt,mi as z};
//# sourceMappingURL=ProjectionStore-BH-F-6la.mjs.map