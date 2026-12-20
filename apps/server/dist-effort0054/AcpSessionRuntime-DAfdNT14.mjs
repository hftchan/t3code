#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import*as e from"node:fs";import*as t from"node:path";import*as n from"node:crypto";import{Ac as r,As as i,At as a,Bl as o,Bs as s,Cc as c,Cp as l,Cs as u,D as d,Dc as f,Dd as ee,Dn as p,Ef as te,Eh as ne,F as m,F_ as h,Fl as re,Fs as ie,Gf as ae,Gt as oe,Hh as se,Hl as g,Hn as _,I as v,I_ as ce,Id as le,If as ue,Is as de,Jc as fe,Jf as pe,Jl as me,Jn as he,Kf as ge,Kl as _e,Lc as ve,Mt as ye,N as be,Nf as xe,Nl as Se,O as Ce,Os as we,P as y,P_ as Te,Qc as Ee,Ql as De,Qs as Oe,R_ as ke,Rc as Ae,Rl as je,Sn as Me,Sp as Ne,Ss as Pe,Sv as Fe,T as b,Tc as Ie,Td as Le,Tf as Re,Ts as ze,Ul as x,Un as S,Us as Be,Ut as Ve,V as C,Vc as He,Vt as Ue,Wc as w,Wl as We,Ws as Ge,X as T,Xc as Ke,Xh as qe,Xl as Je,Y as E,Zh as Ye,Zl as Xe,_c as D,_l as Ze,a as Qe,al as O,an as k,b_ as $e,bc as et,bs as tt,d_ as nt,dl as rt,ec as it,el as at,en as ot,et as st,eu as ct,ft as A,hc as lt,if as ut,iu as dt,j_ as ft,jc as pt,jd as mt,js as ht,k_ as gt,kc as j,ln as M,lu as N,m as _t,mn as P,n as F,nc as vt,nf as yt,nl as bt,o_ as xt,of as St,pc as I,pl as Ct,pt as wt,q as L,ql as Tt,qn as R,rl as Et,sl as Dt,ss as Ot,tc as kt,tf as At,uc as jt,v as Mt,vc as Nt,vp as Pt,w_ as Ft,wc as It,xc as Lt,xf as Rt,xp as zt,xs as Bt,zf as Vt,zl as Ht,zp as Ut}from"./Schema-CJjxrQG8.mjs";import{Dt as Wt,F as Gt,H as Kt,Kn as qt,On as Jt,St as Yt,U as Xt,Wn as Zt,Z as Qt,Zn as $t,_ as en,_n as tn,b as nn,ct as rn,fn as an,h as on,k as sn,p as cn,pn as ln}from"./Stream-Bn2Ft5-H.mjs";import{C as un,E as dn,T as fn,_ as pn,a as mn,m as z,s as hn,x as gn}from"./Queue-D-CLVDGw.mjs";import{a as B,c as V,l as _n,n as vn,s as yn,t as H}from"./Ref-CCeVWfq4.mjs";import{n as bn,o as xn,r as Sn,t as Cn}from"./SubscriptionRef-CBuHEtal.mjs";import{r as wn}from"./ChildProcess-DkEEIXuV.mjs";import{t as Tn}from"./ChildProcessSpawner-CCewrKIR.mjs";import{s as U,t as En,ut as Dn}from"./RpcGroup-DUobvwLO.mjs";import{a as On,n as kn,t as An}from"./RpcClient-BA-YnP58.mjs";import{n as jn,s as Mn,t as Nn,u as Pn}from"./RpcServer-Bpsad7-P.mjs";import{a as W,i as Fn,n as In,o as Ln,r as Rn,s as G,t as zn}from"./errors-D52RFYEO.mjs";import{q as Bn}from"./HttpClientResponse-B8sOCgOM.mjs";import{i as Vn}from"./Socket-BtXprXJZ.mjs";import{$ as Hn,B as Un,Dt as Wn,Et as Gn,F as Kn,G as qn,H as Jn,I as Yn,J as Xn,K as Zn,L as Qn,N as $n,Ot as er,P as tr,Q as nr,R as rr,St as ir,Tt as ar,U as or,V as sr,W as cr,X as lr,Y as ur,Z as dr,_ as fr,_t as pr,a as mr,at as hr,bt as gr,c as _r,ct as vr,d as yr,dt as br,et as xr,ft as Sr,g as Cr,gt as wr,h as Tr,ht as Er,i as Dr,it as Or,lt as kr,mt as Ar,nt as jr,ot as Mr,p as Nr,pt as Pr,q as Fr,rt as Ir,st as Lr,tt as Rr,u as zr,ut as Br,v as Vr,vt as Hr,wt as Ur,x as Wr,xt as Gr,yt as Kr,z as qr}from"./runtimeModel-BMNfVvX-.mjs";import{n as Jr}from"./Stdio-DrTPNwUv.mjs";import{b as Yr}from"./shell-Bjot04lO.mjs";import{n as Xr,o as Zr,r as Qr,t as $r}from"./AgentScope-B6qV2fBA.mjs";import{h as ei,i as ti,s as ni}from"./HostProcess-DU2-q7al.mjs";import{n as ri}from"./windowsSystem-DzOvuL6L.mjs";import{t as ii}from"./processGroup-BeyNAIEL.mjs";import{n as ai,r as oi,t as si}from"./posixProcessTree-DJGUzg21.mjs";import{c as ci}from"./sessionConfig-BhwTwf6U.mjs";var WorkerSpawnError=class extends (/*#__PURE__*/ Mt(`effect/workers/WorkerError/WorkerSpawnError`)({_tag:/*#__PURE__*/ he(`WorkerSpawnError`),message:L,cause:/*#__PURE__*/ _(/*#__PURE__*/ _t())})){},WorkerSendError=class extends (/*#__PURE__*/ Mt(`effect/workers/WorkerError/WorkerSendError`)({_tag:/*#__PURE__*/ he(`WorkerSendError`),message:L,cause:/*#__PURE__*/ _(/*#__PURE__*/ _t())})){},WorkerReceiveError=class extends (/*#__PURE__*/ Mt(`effect/workers/WorkerError/WorkerReceiveError`)({_tag:/*#__PURE__*/ he(`WorkerReceiveError`),message:L,cause:/*#__PURE__*/ _(/*#__PURE__*/ _t())})){},WorkerUnknownError=class extends (/*#__PURE__*/ Mt(`effect/workers/WorkerError/WorkerUnknownError`)({_tag:/*#__PURE__*/ he(`WorkerUnknownError`),message:L,cause:/*#__PURE__*/ _(/*#__PURE__*/ _t())})){};const li=/*#__PURE__*/ A([WorkerSpawnError,WorkerSendError,WorkerReceiveError,WorkerUnknownError]),ui=`~effect/rpc/RpcClientError`;var RpcClientDefect=class extends (/*#__PURE__*/ Mt(`effect/rpc/RpcClientError/RpcClientDefect`)({_tag:/*#__PURE__*/ he(`RpcClientDefect`),message:L,cause:/*#__PURE__*/ _t()})){},RpcClientError=class extends (/*#__PURE__*/ Mt(ui)({_tag:/*#__PURE__*/ he(`RpcClientError`),reason:/*#__PURE__*/ A([li,Vn,Bn,RpcClientDefect])})){[ui]=ui;get message(){return`${this.reason._tag}: ${this.reason.message}`}};const K=R(()=>L.annotate({description:`An absolute filesystem path used by the protocol.`,identifier:`AbsolutePath`})),q=R(()=>L.annotate({description:`A unique identifier for a conversation session between a client and agent.

Sessions maintain their own context, conversation history, and state,
allowing multiple independent interactions with the same agent.

See protocol docs: [Session ID](https://agentclientprotocol.com/protocol/v2/draft/session-setup#session-id)`,identifier:`SessionId`})),di=R(()=>L.annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Unique identifier for an NES suggestion.`,identifier:`NesSuggestionId`})),fi=R(()=>E({sessionId:R(()=>q).annotate({description:`The session ID for this notification.`}),suggestionId:R(()=>di).annotate({description:`The ID of the accepted suggestion.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Notification sent when a suggestion is accepted.`,identifier:`AcceptNesNotification`})),pi=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"Authentication-related extension capabilities supported by the agent.\n\nThis object does not advertise support for `auth/login` or `auth/logout`.\nThose methods are advertised by a non-empty `authMethods` list in the\n`initialize` response.",identifier:`AgentAuthCapabilities`})),mi=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Capabilities for image content in prompt requests.

Supplying \`{}\` means the agent supports image content in prompts.`,identifier:`PromptImageCapabilities`})),hi=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Capabilities for audio content in prompt requests.

Supplying \`{}\` means the agent supports audio content in prompts.`,identifier:`PromptAudioCapabilities`})),gi=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Capabilities for embedded context in prompt requests.

Supplying \`{}\` means the agent supports embedded context in prompts.`,identifier:`PromptEmbeddedContextCapabilities`})),_i=R(()=>E({image:S(A([mi,y]).annotate({description:"Agent supports [`ContentBlock::Image`].\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports image content in prompts."})),audio:S(A([hi,y]).annotate({description:"Agent supports [`ContentBlock::Audio`].\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports audio content in prompts."})),embeddedContext:S(A([gi,y]).annotate({description:"Agent supports embedded context in `session/prompt` requests.\n\nWhen enabled, the Client is allowed to include [`ContentBlock::Resource`]\nin prompt requests for pieces of context that are referenced in the message.\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports embedded context in prompts."})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Prompt capabilities supported by the agent in \`session/prompt\` requests.

Baseline agent functionality requires support for [\`ContentBlock::Text\`]
and [\`ContentBlock::ResourceLink\`] in prompt requests.

Other variants must be explicitly opted in to.
Capabilities for different types of content in prompt requests.

Indicates which content types beyond the baseline (text and resource links)
the agent can process.

See protocol docs: [Prompt Capabilities](https://agentclientprotocol.com/protocol/v2/draft/initialization#prompt-capabilities)`,identifier:`PromptCapabilities`})),vi=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Capabilities for stdio MCP server transports.

Supplying \`{}\` means the agent supports stdio MCP server transports.`,identifier:`McpStdioCapabilities`})),yi=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Capabilities for HTTP MCP server transports.

Supplying \`{}\` means the agent supports HTTP MCP server transports.`,identifier:`McpHttpCapabilities`})),bi=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Capabilities for ACP MCP server transports.

Supplying \`{}\` means the agent supports ACP MCP server transports.`,identifier:`McpAcpCapabilities`})),xi=R(()=>E({stdio:S(A([vi,y]).annotate({description:"Agent supports [`McpServer::Stdio`].\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports stdio MCP server transports."})),http:S(A([yi,y]).annotate({description:"Agent supports [`McpServer::Http`].\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports HTTP MCP server transports."})),acp:S(A([bi,y]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Agent supports [\`McpServer::Acp\`].

Optional. Omitted or \`null\` both mean the agent does not advertise support.
Supplying \`{}\` means the agent supports ACP MCP server transports.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`MCP capabilities supported by the agent for session lifecycle requests.`,identifier:`McpCapabilities`})),Si=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"Capabilities for the `session/delete` method.\n\nSupplying `{}` means the agent supports deleting sessions from `session/list`.",identifier:`SessionDeleteCapabilities`})),Ci=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"Capabilities for additional session directories support.\n\nSupplying `{}` means the agent supports the `additionalDirectories` field on\nsupported session lifecycle requests. Agents that also support\n`session/list` may return `SessionInfo.additionalDirectories` to report the\ncomplete ordered additional-root list associated with a listed session.",identifier:`SessionAdditionalDirectoriesCapabilities`})),wi=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Capabilities for the \`session/fork\` method.

Supplying \`{}\` means the agent supports forking sessions.`,identifier:`SessionForkCapabilities`})),Ti=R(()=>E({prompt:S(A([_i,y]).annotate({description:"Prompt capabilities supported by the agent in `session/prompt` requests.\n\nOptional. Omitted or `null` both mean the agent does not advertise any\nprompt extensions beyond the baseline text and resource-link content\nrequired by `session/prompt`."})),mcp:S(A([xi,y]).annotate({description:`MCP capabilities supported by the agent for session lifecycle requests.

Optional. Omitted or \`null\` both mean the agent does not advertise MCP
server transport support for sessions.`})),delete:S(A([Si,y]).annotate({description:"Whether the agent supports `session/delete`.\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports deleting sessions from `session/list`."})),additionalDirectories:S(A([Ci,y]).annotate({description:"Whether the agent supports `additionalDirectories` on supported session lifecycle requests.\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports `additionalDirectories` on\nsupported session lifecycle requests.\n\nAgents may return `SessionInfo.additionalDirectories` to report the\ncomplete ordered additional-root list associated with a listed session."})),fork:S(A([wi,y]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Whether the agent supports \`session/fork\`.

Optional. Omitted or \`null\` both mean the agent does not advertise support.
Supplying \`{}\` means the agent supports forking sessions.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"Session capabilities supported by the agent.\n\nSupplying `{}` means the agent supports the baseline session methods:\n`session/new`, `session/list`, `session/resume`, `session/close`,\n`session/prompt`, `session/cancel`, and `session/update`.\n\nAgents that support sessions **MAY** support additional session methods,\nprompt content types, and MCP transports by specifying additional\ncapabilities.\n\nSee protocol docs: [Session Capabilities](https://agentclientprotocol.com/protocol/v2/draft/initialization#session-capabilities)",identifier:`SessionCapabilities`})),Ei=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Provider configuration capabilities supported by the agent.

Supplying \`{}\` means the agent supports provider configuration methods.`,identifier:`ProvidersCapabilities`})),Di=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"Marker for `document/didOpen` capability support.",identifier:`NesDocumentDidOpenCapabilities`})),Oi=R(()=>A([d(`full`).annotate({description:`Client sends the entire file content on each change.`}),d(`incremental`).annotate({description:`Client sends only the changed ranges.`})]).annotate({description:`How the agent wants document changes delivered.`,identifier:`TextDocumentSyncKind`})),ki=R(()=>E({syncKind:R(()=>Oi).annotate({description:'The sync kind the agent wants: `"full"` or `"incremental"`.'}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"Capabilities for `document/didChange` events.",identifier:`NesDocumentDidChangeCapabilities`})),Ai=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"Marker for `document/didClose` capability support.",identifier:`NesDocumentDidCloseCapabilities`})),ji=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"Marker for `document/didSave` capability support.",identifier:`NesDocumentDidSaveCapabilities`})),Mi=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"Marker for `document/didFocus` capability support.",identifier:`NesDocumentDidFocusCapabilities`})),Ni=R(()=>E({didOpen:S(A([Di,y]).annotate({description:"Whether the agent wants `document/didOpen` events."})),didChange:S(A([ki,y]).annotate({description:"Whether the agent wants `document/didChange` events, and the sync kind."})),didClose:S(A([Ai,y]).annotate({description:"Whether the agent wants `document/didClose` events."})),didSave:S(A([ji,y]).annotate({description:"Whether the agent wants `document/didSave` events."})),didFocus:S(A([Mi,y]).annotate({description:"Whether the agent wants `document/didFocus` events."})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Document event capabilities the agent wants to receive.`,identifier:`NesDocumentEventCapabilities`})),Pi=R(()=>E({document:S(A([Ni,y]).annotate({description:`Document event capabilities.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Event capabilities the agent can consume.`,identifier:`NesEventCapabilities`})),Fi=R(()=>E({maxCount:S(A([v.annotate({description:`Maximum number of recent files the agent can use.`,format:`uint32`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Capabilities for recent files context.`,identifier:`NesRecentFilesCapabilities`})),Ii=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Capabilities for related snippets context.`,identifier:`NesRelatedSnippetsCapabilities`})),Li=R(()=>E({maxCount:S(A([v.annotate({description:`Maximum number of edit history entries the agent can use.`,format:`uint32`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Capabilities for edit history context.`,identifier:`NesEditHistoryCapabilities`})),Ri=R(()=>E({maxCount:S(A([v.annotate({description:`Maximum number of user actions the agent can use.`,format:`uint32`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Capabilities for user actions context.`,identifier:`NesUserActionsCapabilities`})),zi=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Capabilities for open files context.`,identifier:`NesOpenFilesCapabilities`})),Bi=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Capabilities for diagnostics context.`,identifier:`NesDiagnosticsCapabilities`})),Vi=R(()=>E({recentFiles:S(A([Fi,y]).annotate({description:`Whether the agent wants recent files context.`})),relatedSnippets:S(A([Ii,y]).annotate({description:`Whether the agent wants related snippets context.`})),editHistory:S(A([Li,y]).annotate({description:`Whether the agent wants edit history context.`})),userActions:S(A([Ri,y]).annotate({description:`Whether the agent wants user actions context.`})),openFiles:S(A([zi,y]).annotate({description:`Whether the agent wants open files context.`})),diagnostics:S(A([Bi,y]).annotate({description:`Whether the agent wants diagnostics context.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Context capabilities the agent wants attached to each suggestion request.`,identifier:`NesContextCapabilities`})),Hi=R(()=>E({events:S(A([Pi,y]).annotate({description:`Events the agent wants to receive.`})),context:S(A([Vi,y]).annotate({description:`Context the agent wants attached to each suggestion request.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"NES capabilities advertised by the agent during initialization.\n\nSupplying `{}` means the agent supports the NES method surface. Omitted or\n`null` both mean the agent does not advertise support for `nes/*` methods.",identifier:`NesCapabilities`})),Ui=R(()=>A([d(`utf-16`).annotate({description:`Character offsets count UTF-16 code units. This is the default.`}),d(`utf-32`).annotate({description:`Character offsets count Unicode code points.`}),d(`utf-8`).annotate({description:`Character offsets count UTF-8 code units (bytes).`})]).annotate({description:`The encoding used for character offsets in positions.

Follows the same conventions as LSP 3.17. The default is UTF-16.`,identifier:`PositionEncodingKind`})),Wi=R(()=>E({session:S(A([Ti,y]).annotate({description:"Session capabilities supported by the agent.\n\nOptional. Omitted or `null` both mean the agent does not support the\n`session/*` method surface. Supplying `{}` means the agent supports the\nbaseline session methods: `session/new`, `session/prompt`,\n`session/cancel`, and `session/update`."})),auth:S(A([pi,y]).annotate({description:"Authentication-related extension capabilities supported by the agent.\n\nOptional. Omitted or `null` both mean the agent does not advertise any\nauthentication-related extensions. This field does not advertise support\nfor `auth/login` or `auth/logout`; those methods are advertised by a\nnon-empty `authMethods` list in the `initialize` response."})),providers:S(A([Ei,y]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Provider configuration capabilities supported by the agent.

Optional. Omitted or \`null\` both mean the agent does not advertise support.
Supplying \`{}\` means the agent supports provider configuration methods.`})),nes:S(A([Hi,y]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

NES (Next Edit Suggestions) capabilities supported by the agent.

Optional. Omitted or \`null\` both mean the agent does not advertise support
for NES methods.`})),positionEncoding:S(A([Ui,y]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

The position encoding selected by the agent from the client's supported encodings.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Capabilities supported by the agent.

Advertised during initialization to inform the client about
available features and content types.

See protocol docs: [Agent Capabilities](https://agentclientprotocol.com/protocol/v2/draft/initialization#agent-capabilities)`,identifier:`AgentCapabilities`})),Gi=R(()=>L.annotate({description:`Unique identifier for a message within a session.`,identifier:`MessageId`})),Ki=R(()=>A([d(`assistant`).annotate({description:`The assistant side of a conversation.`}),d(`user`).annotate({description:`The user side of a conversation.`}),L.annotate({title:`other`,description:`Custom or future role.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]).annotate({description:`The sender or recipient of messages and data in a conversation.`,identifier:`Role`})),qi=R(()=>E({audience:S(A([F(Ki).annotate({description:`Intended recipients for this content, such as the user or assistant.`}),y])),lastModified:S(A([L.annotate({description:`Timestamp indicating when the underlying resource was last modified.

Must be an RFC 3339 formatted string (e.g., "2025-01-12T15:00:58Z").`,format:`date-time`}),y])),priority:S(A([v.annotate({description:`Relative importance of this content when clients choose what to surface.`,format:`double`}).check(ot().annotate({expected:`a finite number`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})).check(P(1).annotate({expected:`a value less than or equal to 1`})),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Optional annotations for the client. The client can use annotations to inform how objects are used or displayed`,identifier:`Annotations`})),Ji=R(()=>L.annotate({description:`An Internet media type identifying the format of protocol content.`,identifier:`MediaType`})),Yi=R(()=>A([d(`light`).annotate({description:`Icon designed for light backgrounds.`}),d(`dark`).annotate({description:`Icon designed for dark backgrounds.`}),L.annotate({title:`other`,description:`Custom or future icon theme.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]).annotate({description:`Theme an icon is designed for.`,identifier:`IconTheme`})),Xi=R(()=>E({src:L.annotate({description:`A standard URI pointing to an icon resource.`,format:`uri`}),mimeType:S(A([Ji,y]).annotate({description:`Optional MIME type override if the source MIME type is missing or generic.`})),sizes:S(A([F(L).annotate({description:'Optional array of strings that specify sizes at which the icon can be used.\nEach string should be in `WxH` format (e.g., `"48x48"`, `"96x96"`) or\n`"any"` for scalable formats like SVG.\n\nIf not provided, the client should assume that the icon can be used at any size.'}),y])),theme:S(A([Yi,y]).annotate({description:`Optional theme this icon is designed for.`}))}).annotate({description:`An optionally-sized icon that can be displayed in a user interface.`,identifier:`Icon`})),Zi=R(()=>E({text:L.annotate({description:`Text payload carried by this content block.`}),uri:L.annotate({description:`URI associated with this resource or media payload.`,format:`uri`}),mimeType:S(A([Ji,y]).annotate({description:`MIME type describing the encoded media payload.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Text-based resource contents.`,identifier:`TextResourceContents`})),Qi=R(()=>E({blob:L.annotate({description:`Base64-encoded bytes for a binary resource payload.`,contentEncoding:`base64`}),uri:L.annotate({description:`URI associated with this resource or media payload.`,format:`uri`}),mimeType:S(A([Ji,y]).annotate({description:`MIME type describing the encoded media payload.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Binary resource contents.`,identifier:`BlobResourceContents`})),$i=R(()=>A([R(()=>Zi).annotate({title:`TextResourceContents`,description:`Text resource contents embedded directly in the message.`}),R(()=>Qi).annotate({title:`BlobResourceContents`,description:`Binary resource contents embedded directly in the message.`})]).annotate({description:`Resource content that can be embedded in a message.`,identifier:`EmbeddedResourceResource`})),J=R(()=>A([E({type:d(`text`),text:L.annotate({description:`Text payload carried by this content block.`}),annotations:S(A([qi,y]).annotate({description:`Optional annotations that help clients decide how to display or route this content.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Text provided to or from an LLM.`}),E({type:d(`image`),data:L.annotate({description:`Base64-encoded media payload.`,contentEncoding:`base64`}),mimeType:R(()=>Ji).annotate({description:`MIME type describing the encoded media payload.`}),uri:S(A([L.annotate({description:`URI associated with this resource or media payload.`,format:`uri`}),y])),annotations:S(A([qi,y]).annotate({description:`Optional annotations that help clients decide how to display or route this content.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`An image provided to or from an LLM.`}),E({type:d(`audio`),data:L.annotate({description:`Base64-encoded media payload.`,contentEncoding:`base64`}),mimeType:R(()=>Ji).annotate({description:`MIME type describing the encoded media payload.`}),annotations:S(A([qi,y]).annotate({description:`Optional annotations that help clients decide how to display or route this content.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Audio provided to or from an LLM.`}),E({type:d(`resource_link`),name:L.annotate({description:`Human-readable name shown for this protocol object.`}),uri:L.annotate({description:`URI associated with this resource or media payload.`,format:`uri`}),title:S(A([L.annotate({description:`Optional display title for end-user UI.`}),y])),description:S(A([L.annotate({description:`Optional human-readable details shown with this protocol object.`}),y])),icons:S(A([F(Xi).annotate({description:`Optional set of sized icons that the client can display in a user interface.`}),y])),mimeType:S(A([Ji,y]).annotate({description:`MIME type describing the encoded media payload.`})),size:S(A([v.annotate({description:`Optional size of the linked resource in bytes, if known.`,format:`int64`}).check(M().annotate({expected:`an integer`})),y])),annotations:S(A([qi,y]).annotate({description:`Optional annotations that help clients decide how to display or route this content.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A resource that the server is capable of reading, included in a prompt or tool call result.`}),E({type:d(`resource`),resource:R(()=>$i).annotate({description:`Embedded resource payload, either text or binary data.`}),annotations:S(A([qi,y]).annotate({description:`Optional annotations that help clients decide how to display or route this content.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`The contents of a resource, embedded into a prompt or tool call result.`}),T(E({type:L.annotate({description:`Custom or future content block type.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(p(new globalThis.RegExp(`^(?!(?:\\x74ext|\\x69mage|\\x61udio|\\x72esource_link|\\x72esource)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x74ext|\\x69mage|\\x61udio|\\x72esource_link|\\x72esource)$)[\\s\\S]*$`}))}),[C(L,b.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future content block.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

Receivers that do not understand this content block type should preserve
the raw payload when storing, replaying, proxying, or forwarding content,
and otherwise ignore it or display it generically.`})]).annotate({description:`Content blocks represent displayable information in the Agent Client Protocol.

They provide a structured way to handle various types of user-facing content\u2014whether
it's text from language models, images for analysis, or embedded resources for context.

Content blocks appear in:
- User prompts sent via \`session/prompt\`
- Language model output reported through \`session/update\` notifications as
  message updates or streamed chunks
- Progress updates and results from tool calls

This structure is compatible with the Model Context Protocol (MCP), enabling
agents to seamlessly forward content from MCP tool outputs without transformation.

See protocol docs: [Content](https://agentclientprotocol.com/protocol/v2/draft/content)`,identifier:`ContentBlock`}));R(()=>E({messageId:R(()=>Gi).annotate({description:`A unique identifier for the message.`}),content:S(A([F(J).annotate({description:`Complete replacement content for this message.`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. Omitted means no metadata update; \`null\` is an explicit clear signal.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"An agent message upsert.\n\nOnly [`AgentMessage::message_id`] is required. `content` has patch semantics:\nan omitted field leaves existing message content unchanged, `null` clears the\nvalue, and a concrete array replaces the previous value. For a new\n`messageId`, omitted fields use client defaults. `content` is replaced as a\nwhole array; send `[]` or `null` to clear it.\n\nMessage updates and chunks are applied in the order they are received. When\nan `agent_message` update includes `content`, that array replaces any\ncontent previously accumulated for the message, including content from\nearlier chunks. Later chunks with the same `messageId` append to the current\ncontent.",identifier:`AgentMessage`}));const ea=R(()=>A([d(`end_turn`).annotate({description:`The active work ended successfully.`}),d(`max_tokens`).annotate({description:`The active work ended because the agent reached the maximum number of tokens.`}),d(`max_turn_requests`).annotate({description:`The active work ended because the agent reached the maximum number of
allowed agent requests before returning idle.`}),d(`refusal`).annotate({description:`The active work ended because the agent refused to continue. The user
prompt and everything that comes after it won't be included in the next
prompt, so this should be reflected in the UI.`}),d(`cancelled`).annotate({description:`Active session work was cancelled by the client via \`session/cancel\`.

Agents should report this stop reason on an idle \`state_update\` session update
when cancellation succeeds, even if cancellation causes exceptions in
underlying operations.`}),L.annotate({title:`other`,description:`Custom or future stop reason.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]).annotate({description:`Reasons why an agent stops active session work.

See protocol docs: [Stop Reasons](https://agentclientprotocol.com/protocol/v2/draft/prompt-lifecycle#stop-reasons)`,identifier:`StopReason`})),ta=R(()=>E({totalTokens:v.annotate({description:`Sum of all token types across session.`,format:`uint64`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),inputTokens:v.annotate({description:`Total input tokens.`,format:`uint64`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),outputTokens:v.annotate({description:`Total output tokens.`,format:`uint64`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),thoughtTokens:S(A([v.annotate({description:`Total thought/reasoning tokens`,format:`uint64`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),y])),cachedReadTokens:S(A([v.annotate({description:`Total cache read tokens.`,format:`uint64`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),y])),cachedWriteTokens:S(A([v.annotate({description:`Total cache write tokens.`,format:`uint64`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Token usage information for completed session work.`,identifier:`Usage`})),na=R(()=>L.annotate({description:`Unique identifier for a tool call within a session.`,identifier:`ToolCallId`})),ra=R(()=>A([d(`text`).annotate({description:`Text content.`}),d(`binary`).annotate({description:`Binary or otherwise non-text content.`}),d(`directory`).annotate({description:`Directory entry.`}),d(`symlink`).annotate({description:`Symbolic link.`}),L.annotate({title:`other`,description:`Custom or future file type.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]).annotate({description:`Kind of file content represented by a diff change.`,identifier:`DiffFileType`})),ia=R(()=>A([E({fileType:S(A([ra,y]).annotate({description:`File content kind.

Omitted or \`null\` means the content kind is unknown.`})),mimeType:S(A([Ji,y]).annotate({description:`MIME type of the file contents.

Omitted or \`null\` means the MIME type is unknown.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),operation:d(`add`),path:R(()=>K).annotate({description:`Absolute path for the operation.`})}).annotate({description:`Operation metadata for add, delete, and modify changes.`}),E({fileType:S(A([ra,y]).annotate({description:`File content kind.

Omitted or \`null\` means the content kind is unknown.`})),mimeType:S(A([Ji,y]).annotate({description:`MIME type of the file contents.

Omitted or \`null\` means the MIME type is unknown.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),operation:d(`delete`),path:R(()=>K).annotate({description:`Absolute path for the operation.`})}).annotate({description:`Operation metadata for add, delete, and modify changes.`}),E({fileType:S(A([ra,y]).annotate({description:`File content kind.

Omitted or \`null\` means the content kind is unknown.`})),mimeType:S(A([Ji,y]).annotate({description:`MIME type of the file contents.

Omitted or \`null\` means the MIME type is unknown.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),operation:d(`modify`),path:R(()=>K).annotate({description:`Absolute path for the operation.`})}).annotate({description:`Operation metadata for add, delete, and modify changes.`}),E({fileType:S(A([ra,y]).annotate({description:`File content kind.

Omitted or \`null\` means the content kind is unknown.`})),mimeType:S(A([Ji,y]).annotate({description:`MIME type of the file contents.

Omitted or \`null\` means the MIME type is unknown.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),operation:d(`move`),oldPath:R(()=>K).annotate({description:`Absolute path before the operation.`}),path:R(()=>K).annotate({description:`Absolute path after the operation.`})}).annotate({description:`Operation metadata for move and copy changes.`}),E({fileType:S(A([ra,y]).annotate({description:`File content kind.

Omitted or \`null\` means the content kind is unknown.`})),mimeType:S(A([Ji,y]).annotate({description:`MIME type of the file contents.

Omitted or \`null\` means the MIME type is unknown.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),operation:d(`copy`),oldPath:R(()=>K).annotate({description:`Absolute path before the operation.`}),path:R(()=>K).annotate({description:`Absolute path after the operation.`})}).annotate({description:`Operation metadata for move and copy changes.`}),T(E({fileType:S(A([ra,y]).annotate({description:`File content kind.

Omitted or \`null\` means the content kind is unknown.`})),mimeType:S(A([Ji,y]).annotate({description:`MIME type of the file contents.

Omitted or \`null\` means the MIME type is unknown.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),operation:L.annotate({description:`Custom or future file operation.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(p(new globalThis.RegExp(`^(?!(?:\\x61dd|\\x64elete|\\x6dodify|\\x6dove|\\x63opy)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x61dd|\\x64elete|\\x6dodify|\\x6dove|\\x63opy)$)[\\s\\S]*$`}))}),[C(L,b.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future file operation.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]).annotate({identifier:`DiffChange`})),aa=R(()=>A([d(`git_patch`).annotate({description:"One or more `diff --git` sections in Git's `--patch` (`-p`) text format.\n\nPaths MUST be absolute. Surrounding commit metadata and email envelopes\nMUST NOT be included."}),L.annotate({title:`other`,description:`Custom or future patch format.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]).annotate({description:"Text patch format used by [`DiffPatch`].",identifier:`DiffPatchFormat`})),oa=R(()=>E({format:R(()=>aa).annotate({description:"Patch format. The only ACP-defined value is `git_patch`."}),text:L.annotate({description:"Patch text in the format named by `format`."})}).annotate({description:`Renderable patch text and its format.`,identifier:`DiffPatch`})),sa=R(()=>L.annotate({description:`Unique identifier for an agent-owned terminal within a session.`,identifier:`TerminalId`})),ca=R(()=>A([E({type:d(`content`),content:R(()=>J).annotate({description:`The actual content block.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Standard content block (text, images, resources).`}),E({type:d(`diff`),changes:F(ia).annotate({description:`Structured file changes described by this diff.

Clients can use this field without parsing patch text to determine affected paths.`}),patch:S(A([oa,y]).annotate({description:`Renderable patch text for some or all of the structured changes.

Agents SHOULD provide patch text whenever feasible. Omitted or \`null\`
means no renderable patch text was provided.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"File changes produced by a tool call.\n\n`changes` is authoritative for affected absolute paths and operations.\n`patch` optionally carries renderable text for some or all of those changes\nand MUST be consistent with `changes`. Agents SHOULD provide `patch` whenever\nfeasible. Clients MUST handle diffs where `patch` is omitted or `null`.\n\nSee protocol docs: [Content](https://agentclientprotocol.com/protocol/v2/draft/tool-calls#content)"}),E({type:d(`terminal`),terminalId:R(()=>sa).annotate({description:`The ID of the terminal to display.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. This metadata is scoped to the content reference. Omitted
and \`null\` are equivalent and mean no item metadata was provided.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"A display-only reference to an agent-owned terminal.\n\nTerminal state and output are delivered separately through\n[`TerminalUpdate`] and [`TerminalOutputChunk`]."}),T(E({type:L.annotate({description:`Custom or future tool call content type.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(p(new globalThis.RegExp(`^(?!(?:\\x63ontent|\\x64iff|\\x74erminal)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x63ontent|\\x64iff|\\x74erminal)$)[\\s\\S]*$`}))}),[C(L,b.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future tool call content.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

Receivers that do not understand this content type should preserve the
raw payload when storing, replaying, proxying, or forwarding tool call
output, and otherwise ignore it or display it generically.`})]).annotate({description:`Content produced by a tool call.

Tool calls can produce different types of content including standard
content blocks (text, images), file diffs, or display-only terminals.

See protocol docs: [Content](https://agentclientprotocol.com/protocol/v2/draft/tool-calls#content)`,identifier:`ToolCallContent`})),la=R(()=>A([d(`read`).annotate({description:`Reading files or data.`}),d(`edit`).annotate({description:`Modifying files or content.`}),d(`delete`).annotate({description:`Removing files or data.`}),d(`move`).annotate({description:`Moving or renaming files.`}),d(`search`).annotate({description:`Searching for information.`}),d(`execute`).annotate({description:`Running commands or code.`}),d(`think`).annotate({description:`Internal reasoning or planning.`}),d(`fetch`).annotate({description:`Retrieving external data.`}),d(`switch_mode`).annotate({description:`Switching the current session mode.`}),d(`other`).annotate({description:`Other tool types (default).`}),L.annotate({title:`unknown`,description:`Custom or future tool kind.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]).annotate({description:`Categories of tools that can be invoked.

Tool kinds help clients choose appropriate icons and optimize how they
display tool execution progress.

See protocol docs: [Creating](https://agentclientprotocol.com/protocol/v2/draft/tool-calls#creating)`,identifier:`ToolKind`})),ua=R(()=>A([d(`pending`).annotate({description:`The tool call hasn't started running yet because the input is either
streaming or we're awaiting approval.`}),d(`in_progress`).annotate({description:`The tool call is currently running.`}),d(`completed`).annotate({description:`The tool call completed successfully.`}),d(`failed`).annotate({description:`The tool call failed with an error.`}),d(`cancelled`).annotate({description:`The tool call was cancelled before it completed.`}),L.annotate({title:`other`,description:`Custom or future tool call status.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]).annotate({description:`Execution status of a tool call.

Tool calls progress through different statuses during their lifecycle.

See protocol docs: [Status](https://agentclientprotocol.com/protocol/v2/draft/tool-calls#status)`,identifier:`ToolCallStatus`})),da=R(()=>E({path:R(()=>K).annotate({description:`The absolute file path being accessed or modified.`}),line:S(A([v.annotate({description:`Optional line number within the file.`,format:`uint32`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A file location being accessed or modified by a tool.

Enables clients to implement "follow-along" features that track
which files the agent is working with in real-time.

See protocol docs: [Following the Agent](https://agentclientprotocol.com/protocol/v2/draft/tool-calls#following-the-agent)`,identifier:`ToolCallLocation`})),fa=R(()=>E({data:L.annotate({description:`Base64-encoded replacement terminal output bytes.`,contentEncoding:`base64`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. This metadata is scoped to the replacement snapshot. Omitted
and \`null\` are equivalent and mean no snapshot metadata was provided.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`An authoritative replacement snapshot of terminal output bytes.`,identifier:`TerminalOutput`})),pa=R(()=>E({exitCode:S(A([v.annotate({description:"Process exit code, when known. Omitted and `null` are equivalent.",format:`uint32`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),y])),signal:S(A([L.annotate({description:"Signal that terminated the process, when known.\n\nAgents should use the conventional platform signal name. POSIX examples\ninclude `SIGTERM`, `SIGKILL`, and `SIGINT`. Other platforms may use a\nplatform-specific name. Omitted and `null` are equivalent."}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. This metadata is scoped to the exit information. Omitted
and \`null\` are equivalent and mean no exit metadata was provided.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Exit information for an agent-owned terminal.

The presence of this object marks the terminal as exited, even when neither
an exit code nor a signal is known.`,identifier:`TerminalExitStatus`})),ma=R(()=>L.annotate({description:`Unique identifier for a plan within a session.`,identifier:`PlanId`})),ha=R(()=>A([d(`high`).annotate({description:`High priority task - critical to the overall goal.`}),d(`medium`).annotate({description:`Medium priority task - important but not critical.`}),d(`low`).annotate({description:`Low priority task - nice to have but not essential.`}),L.annotate({title:`other`,description:`Custom or future plan entry priority.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]).annotate({description:`Priority levels for plan entries.

Used to indicate the relative importance or urgency of different
tasks in the execution plan.
See protocol docs: [Plan Entries](https://agentclientprotocol.com/protocol/v2/draft/agent-plan#plan-entries)`,identifier:`PlanEntryPriority`})),ga=R(()=>A([d(`pending`).annotate({description:`The task has not started yet.`}),d(`in_progress`).annotate({description:`The task is currently being worked on.`}),d(`completed`).annotate({description:`The task has been successfully completed.`}),d(`cancelled`).annotate({description:`The task was cancelled before it completed.`}),L.annotate({title:`other`,description:`Custom or future plan entry status.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]).annotate({description:`Status of a plan entry in the execution flow.

Tracks the lifecycle of each task from planning through completion.
See protocol docs: [Plan Entries](https://agentclientprotocol.com/protocol/v2/draft/agent-plan#plan-entries)`,identifier:`PlanEntryStatus`})),_a=R(()=>E({content:L.annotate({description:`Human-readable description of what this task aims to accomplish.`}),priority:R(()=>ha).annotate({description:`The relative importance of this task.
Used to indicate which tasks are most critical to the overall goal.`}),status:R(()=>ga).annotate({description:`Current execution status of this task.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A single entry in the execution plan.

Represents a task or goal that the assistant intends to accomplish
as part of fulfilling the user's request.
See protocol docs: [Plan Entries](https://agentclientprotocol.com/protocol/v2/draft/agent-plan#plan-entries)`,identifier:`PlanEntry`})),va=R(()=>A([E({type:d(`items`),planId:R(()=>ma).annotate({description:`The plan ID to update.`}),entries:F(_a).annotate({description:`The list of tasks to be accomplished.

When updating an item-based plan, the agent must send a complete list of all entries
with their current status. The client replaces that plan with each update.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A plan represented as structured entries.`}),E({type:d(`file`),planId:R(()=>ma).annotate({description:`The plan ID to update.`}),uri:L.annotate({description:`The URI of the file containing the plan.`,format:`uri`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A plan represented by a file URI.`}),E({type:d(`markdown`),planId:R(()=>ma).annotate({description:`The plan ID to update.`}),content:L.annotate({description:`Markdown content for the plan.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A plan represented as raw markdown content.`}),T(E({type:L.annotate({description:`Custom or future plan update content type.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(p(new globalThis.RegExp(`^(?!(?:\\x69tems|\\x66ile|\\x6darkdown)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x69tems|\\x66ile|\\x6darkdown)$)[\\s\\S]*$`})),planId:R(()=>ma).annotate({description:`The plan ID to update.`})}),[C(L,b.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future plan update content.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

Receivers that do not understand this content type should preserve the
raw payload when storing, replaying, proxying, or forwarding plans, and
otherwise ignore it or display it generically.`})]).annotate({description:`Updated content for a plan.`,identifier:`PlanUpdateContent`})),ya=R(()=>A([E({type:d(`text`),hint:L.annotate({description:`A hint to display when the input hasn't been provided yet`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`All text that was typed after the command name is provided as input.`}),T(E({type:L.annotate({description:`Custom or future command input type.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(p(new globalThis.RegExp(`^(?!(?:\\x74ext)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x74ext)$)[\\s\\S]*$`}))}),[C(L,b.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future command input specification.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

Clients that do not understand this input type should preserve the raw
payload when storing, replaying, proxying, or forwarding command
metadata, and otherwise ignore the input specification or display the
command without structured input.`})]).annotate({description:`The input specification for a command.`,identifier:`AvailableCommandInput`})),ba=R(()=>E({name:L.annotate({description:"Command name (e.g., `create_plan`, `research_codebase`)."}),description:L.annotate({description:`Human-readable description of what the command does.`}),input:S(A([ya,y]).annotate({description:`Input for the command if required`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Information about a command.`,identifier:`AvailableCommand`})),xa=R(()=>L.annotate({description:`Unique identifier for a session configuration option.`,identifier:`SessionConfigId`})),Sa=R(()=>A([d(`mode`).annotate({description:`Session mode selector.`}),d(`model`).annotate({description:`Model selector.`}),d(`model_config`).annotate({description:`Model-related configuration parameter.`}),d(`thought_level`).annotate({description:`Thought/reasoning level selector.`}),L.annotate({title:`other`,description:`Custom or future category.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]).annotate({description:`Semantic category for a session configuration option.

This is intended to help Clients distinguish broadly common selectors (e.g. model selector vs
session mode selector vs thought/reasoning level) for UX purposes (keyboard shortcuts, icons,
placement). It MUST NOT be required for correctness. Clients MUST handle missing or unknown
categories gracefully.

Category names beginning with \`_\` are free for custom use, like other ACP extension methods.
Category names that do not begin with \`_\` are reserved for the ACP spec.`,identifier:`SessionConfigOptionCategory`})),Ca=R(()=>L.annotate({description:`Unique identifier for a session configuration option value.`,identifier:`SessionConfigValueId`})),wa=R(()=>E({value:R(()=>Ca).annotate({description:`Unique identifier for this option value.`}),name:L.annotate({description:`Human-readable label for this option value.`}),description:S(A([L.annotate({description:`Optional description for this option value.`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A possible value for a session configuration option.`,identifier:`SessionConfigSelectOption`})),Ta=R(()=>L.annotate({description:`Unique identifier for a session configuration option value group.`,identifier:`SessionConfigGroupId`})),Ea=R(()=>E({groupId:R(()=>Ta).annotate({description:`Unique identifier for this group.`}),name:L.annotate({description:`Human-readable label for this group.`}),options:F(wa).annotate({description:`The set of option values in this group.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A group of possible values for a session configuration option.`,identifier:`SessionConfigSelectGroup`})),Da=R(()=>A([F(wa).annotate({title:`Ungrouped`,description:`A flat list of options with no grouping.`}),F(Ea).annotate({title:`Grouped`,description:`A list of options grouped under headers.`})]).annotate({description:`Possible values for a session configuration option.`,identifier:`SessionConfigSelectOptions`})),Oa=R(()=>A([E({configId:R(()=>xa).annotate({description:`Unique identifier for the configuration option.`}),name:L.annotate({description:`Human-readable label for the option.`}),description:S(A([L.annotate({description:`Optional description for the Client to display to the user.`}),y])),category:S(A([Sa,y]).annotate({description:`Optional semantic category for this option (UX only).`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),type:d(`select`),currentValue:R(()=>Ca).annotate({description:`The currently selected value.`}),options:R(()=>Da).annotate({description:`The set of selectable options.`})}).annotate({description:`A single-value selector (dropdown) session configuration option payload.`}),E({configId:R(()=>xa).annotate({description:`Unique identifier for the configuration option.`}),name:L.annotate({description:`Human-readable label for the option.`}),description:S(A([L.annotate({description:`Optional description for the Client to display to the user.`}),y])),category:S(A([Sa,y]).annotate({description:`Optional semantic category for this option (UX only).`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),type:d(`boolean`),currentValue:Qe.annotate({description:`The current value of the boolean option.`})}).annotate({description:`A boolean on/off toggle session configuration option payload.`}),T(E({configId:R(()=>xa).annotate({description:`Unique identifier for the configuration option.`}),name:L.annotate({description:`Human-readable label for the option.`}),description:S(A([L.annotate({description:`Optional description for the Client to display to the user.`}),y])),category:S(A([Sa,y]).annotate({description:`Optional semantic category for this option (UX only).`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),type:L.annotate({description:`Custom or future session configuration option type.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(p(new globalThis.RegExp(`^(?!(?:\\x73elect|\\x62oolean)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x73elect|\\x62oolean)$)[\\s\\S]*$`}))}),[C(L,b.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future session configuration option payload.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

Clients that do not understand this option type should preserve the raw
payload when storing, replaying, proxying, or forwarding configuration
data, and otherwise ignore the option or display it generically.`})]).annotate({identifier:`SessionConfigOption`})),ka=R(()=>E({amount:v.annotate({description:`Total cumulative cost for session.`,format:`double`}).check(ot().annotate({expected:`a finite number`})),currency:L.annotate({description:`ISO 4217 currency code (e.g., "USD", "EUR").`}).check(p(new globalThis.RegExp(`^[A-Z]{3}$`,`u`)).annotate({expected:`a string matching the RegExp ^[A-Z]{3}$`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Cost information for a session.`,identifier:`Cost`})),Aa=R(()=>L.annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Unique identifier for a context compaction within a session.`,identifier:`CompactionId`})),ja=R(()=>A([d(`in_progress`).annotate({description:`Compaction has started and has not finished.`}),d(`completed`).annotate({description:`Compaction finished successfully.`}),d(`failed`).annotate({description:`Compaction finished unsuccessfully.`}),d(`cancelled`).annotate({description:`Compaction was cancelled before it finished.`}),L.annotate({title:`other`,description:`Custom or future compaction status.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Other unknown values are reserved for future ACP statuses.`})]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Lifecycle state of a context compaction.`,identifier:`CompactionStatus`})),Ma=R(()=>A([E({sessionUpdate:d(`user_message_chunk`),messageId:R(()=>Gi).annotate({description:"A unique identifier for the message this chunk belongs to.\n\nAll chunks belonging to the same message share the same `messageId`.\nA change in `messageId` indicates a new message has started."}),content:R(()=>J).annotate({description:`A single item of content`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. This field is chunk-scoped.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A streamed item of message content.`}),E({sessionUpdate:d(`user_message`),messageId:R(()=>Gi).annotate({description:`A unique identifier for the message.`}),content:S(A([F(J).annotate({description:`Complete replacement content for this message.`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. Omitted means no metadata update; \`null\` is an explicit clear signal.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"A user message upsert.\n\nOnly [`UserMessage::message_id`] is required. `content` has patch semantics:\nan omitted field leaves existing message content unchanged, `null` clears the\nvalue, and a concrete array replaces the previous value. For a new\n`messageId`, omitted fields use client defaults. `content` is replaced as a\nwhole array; send `[]` or `null` to clear it.\n\nMessage updates and chunks are applied in the order they are received. When\na `user_message` update includes `content`, that array replaces any content\npreviously accumulated for the message, including content from earlier\nchunks. Later chunks with the same `messageId` append to the current\ncontent."}),E({sessionUpdate:d(`agent_message_chunk`),messageId:R(()=>Gi).annotate({description:"A unique identifier for the message this chunk belongs to.\n\nAll chunks belonging to the same message share the same `messageId`.\nA change in `messageId` indicates a new message has started."}),content:R(()=>J).annotate({description:`A single item of content`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. This field is chunk-scoped.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A streamed item of message content.`}),E({sessionUpdate:d(`agent_message`),messageId:R(()=>Gi).annotate({description:`A unique identifier for the message.`}),content:S(A([F(J).annotate({description:`Complete replacement content for this message.`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. Omitted means no metadata update; \`null\` is an explicit clear signal.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"An agent message upsert.\n\nOnly [`AgentMessage::message_id`] is required. `content` has patch semantics:\nan omitted field leaves existing message content unchanged, `null` clears the\nvalue, and a concrete array replaces the previous value. For a new\n`messageId`, omitted fields use client defaults. `content` is replaced as a\nwhole array; send `[]` or `null` to clear it.\n\nMessage updates and chunks are applied in the order they are received. When\nan `agent_message` update includes `content`, that array replaces any\ncontent previously accumulated for the message, including content from\nearlier chunks. Later chunks with the same `messageId` append to the current\ncontent."}),E({sessionUpdate:d(`agent_thought_chunk`),messageId:R(()=>Gi).annotate({description:"A unique identifier for the message this chunk belongs to.\n\nAll chunks belonging to the same message share the same `messageId`.\nA change in `messageId` indicates a new message has started."}),content:R(()=>J).annotate({description:`A single item of content`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. This field is chunk-scoped.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A streamed item of message content.`}),E({sessionUpdate:d(`agent_thought`),messageId:R(()=>Gi).annotate({description:`A unique identifier for the thought message.`}),content:S(A([F(J).annotate({description:`Complete replacement content for this thought message.`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. Omitted means no metadata update; \`null\` is an explicit clear signal.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"An agent thought or reasoning message upsert.\n\nOnly [`AgentThought::message_id`] is required. `content` has patch semantics:\nan omitted field leaves existing thought content unchanged, `null` clears the\nvalue, and a concrete array replaces the previous value. For a new\n`messageId`, omitted fields use client defaults. `content` is replaced as a\nwhole array; send `[]` or `null` to clear it.\n\nMessage updates and chunks are applied in the order they are received. When\nan `agent_thought` update includes `content`, that array replaces any\ncontent previously accumulated for the thought, including content from\nearlier chunks. Later chunks with the same `messageId` append to the current\ncontent."}),A([E({sessionUpdate:d(`state_update`),state:d(`running`),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Foreground work is in progress.`}),E({sessionUpdate:d(`state_update`),state:d(`idle`),stopReason:S(A([ea,y]).annotate({description:`Indicates why foreground work stopped.

Optional. Omitted or \`null\` both mean the agent is not reporting a stop reason.
Agents SHOULD include this when the idle transition ends foreground work.`})),usage:S(A([ta,y]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Token usage for completed foreground work.

Optional. Omitted or \`null\` both mean the agent is not reporting token
usage for this state update.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`The agent is ready to process a new prompt.`}),E({sessionUpdate:d(`state_update`),state:d(`requires_action`),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Foreground work is blocked on user action.`}),T(E({sessionUpdate:d(`state_update`),state:L.annotate({description:`Custom or future session state.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(p(new globalThis.RegExp(`^(?!(?:\\x72unning|\\x69dle|\\x72equires_action)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x72unning|\\x69dle|\\x72equires_action)$)[\\s\\S]*$`}))}),[C(L,b.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future session state.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]),E({sessionUpdate:d(`tool_call_content_chunk`),toolCallId:R(()=>na).annotate({description:`The ID of the tool call this content belongs to.`}),content:R(()=>ca).annotate({description:`A single item of content produced by the tool call.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. This field is chunk-scoped.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"A streamed item of tool-call content.\n\nTool-call content chunks append one [`ToolCallContent`] item to the current\ncontent for the matching [`ToolCallId`]. Agents can use\n[`ToolCallUpdate::content`] when they need to replace the whole content\ncollection instead."}),E({sessionUpdate:d(`tool_call_update`),toolCallId:R(()=>na).annotate({description:`Unique identifier for this tool call within the session.`}),name:S(A([L.annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Programmatic name of the tool being invoked.

This field is optional and has patch semantics. Omission means no
change, \`null\` clears the name, and a string replaces it. For a tool
call ID the client has not seen before, omission or \`null\` means that no
tool name is available.`}),y])),title:S(A([L.annotate({description:`Human-readable title describing what the tool is doing.`}),y])),kind:S(A([la,y]).annotate({description:`The category of tool being invoked.
Helps clients choose appropriate icons and UI treatment.`})),status:S(A([ua,y]).annotate({description:`Current execution status of the tool call.`})),content:S(A([F(ca).annotate({description:`Content produced by the tool call.`}),y])),locations:S(A([F(da).annotate({description:`File locations affected by this tool call.
Enables "follow-along" features in clients.`}),y])),rawInput:S(b.annotate({expected:`JSON value`,description:`Raw input parameters sent to the tool.`})),rawOutput:S(b.annotate({expected:`JSON value`,description:`Raw output returned by the tool.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted means no metadata update; \`null\` is an
explicit clear signal. Implementations MUST NOT make assumptions about values at these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Represents an upsert for a tool call that the language model has requested.

Tool calls are actions that the agent executes on behalf of the language model,
such as reading files, executing code, or fetching data from external sources.

Only [\`ToolCallUpdate::tool_call_id\`] is required. Other fields have patch semantics:
omitted fields leave the existing tool call value unchanged, \`null\` clears or
unsets the value, and concrete values replace the previous value. For
collection fields, concrete arrays replace the previous collection, and both
\`null\` and \`[]\` clear the collection. When a client receives a tool call ID it
has not seen before, omitted fields use client defaults.

See protocol docs: [Tool Calls](https://agentclientprotocol.com/protocol/v2/draft/tool-calls)`}),E({sessionUpdate:d(`terminal_update`),terminalId:R(()=>sa).annotate({description:`Unique identifier for this terminal within the session.`}),command:S(A([L.annotate({description:`The command being run.`}),y])),cwd:S(A([K,y]).annotate({description:`The absolute working directory of the command.`})),output:S(A([fa,y]).annotate({description:`An authoritative replacement snapshot of terminal output bytes.`})),exitStatus:S(A([pa,y]).annotate({description:`Exit information. A concrete object marks the terminal as exited.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted means no metadata update; \`null\` is an
explicit clear signal. Implementations MUST NOT make assumptions about values at these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`An upsert for the stored state of an agent-owned terminal.

Only [\`TerminalUpdate::terminal_id\`] is required. Other fields have patch
semantics: omitted fields leave the stored value unchanged, \`null\` clears
it, and concrete values replace it. When the terminal ID is new, omitted
fields start unknown.`}),E({sessionUpdate:d(`terminal_output_chunk`),terminalId:R(()=>sa).annotate({description:`The terminal receiving these bytes.`}),data:L.annotate({description:`Independently base64-encoded terminal output bytes.`,contentEncoding:`base64`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. This field is chunk-scoped. Omitted and \`null\` are
equivalent and mean no chunk metadata was provided.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A chunk of bytes appended to an agent-owned terminal's output.`}),E({sessionUpdate:d(`plan_update`),plan:R(()=>va).annotate({description:`The updated plan content.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A content update for a plan identified by ID.`}),E({sessionUpdate:d(`plan_removed`),planId:R(()=>ma).annotate({description:`The plan ID to remove.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Removal notice for a plan identified by ID.`}),E({sessionUpdate:d(`available_commands_update`),availableCommands:F(ba).annotate({description:`Commands the agent can execute.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Available commands are ready or have changed`}),E({sessionUpdate:d(`config_option_update`),configOptions:F(Oa).annotate({description:`The full set of configuration options and their current values.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Session configuration options have been updated.`}),E({sessionUpdate:d(`session_info_update`),title:S(A([L.annotate({description:`Human-readable title for the session. Set to null to clear.`}),y])),updatedAt:S(A([L.annotate({description:`RFC 3339 timestamp of last activity. Set to null to clear.`,format:`date-time`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted means no metadata update; \`null\` is an
explicit clear signal. Implementations MUST NOT make assumptions about values at these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Update to session metadata. All fields are optional to support partial updates.

Agents send this notification to update session information like title or custom metadata.
This allows clients to display dynamic session names and track session state changes.

Omitted fields leave the existing session info unchanged. \`null\` clears the
corresponding value.`}),E({sessionUpdate:d(`usage_update`),used:v.annotate({description:`Tokens currently in context.`,format:`uint64`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),size:v.annotate({description:`Total context window size in tokens.`,format:`uint64`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),cost:S(A([ka,y]).annotate({description:`Cumulative session cost (optional).`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Context window and cost update for a session.`}),E({sessionUpdate:d(`compaction_update`),compactionId:R(()=>Aa).annotate({description:`The Agent-owned ID of this compaction, unique within the session.`}),status:R(()=>ja).annotate({description:`Current lifecycle status.`}),summary:S(A([F(J).annotate({description:`Complete replacement user-displayable summary retained by the compaction.`}),y])),error:S(A([L.annotate({description:`Human-readable description of why the compaction failed.`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`Extensible metadata patch for this compaction.`}),y]))}).annotate({description:"**UNSTABLE**\n\nThis capability is not part of the spec yet, and may be removed or changed at any point.\n\nA context compaction upsert. The first update fixes the compaction's\ntimeline position. Later updates with the same ID patch that entity in place.\n\n`summary`, `error`, and `_meta` have patch semantics: omission leaves the\nstored value unchanged, `null` clears it, and a concrete value replaces it.\n`summary: []` also clears the retained summary. A non-empty summary is only\nvalid with `completed`; `error` is only valid with `failed`."}),E({sessionUpdate:d(`compaction_summary_chunk`),compactionId:R(()=>Aa).annotate({description:`ID of the compaction whose summary receives this content.`}),content:R(()=>J).annotate({description:`One content block to append.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:"Metadata scoped to this chunk. Omission and `null` both mean absent."}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A content block appended to the retained summary of an in-progress
compaction. Agents send chunks only after an \`in_progress\` update and before
the terminal update for the same ID.`}),T(E({sessionUpdate:L.annotate({description:`Custom or future session update type.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(p(new globalThis.RegExp(`^(?!(?:\\x75ser_message_chunk|\\x75ser_message|\\x61gent_message_chunk|\\x61gent_message|\\x61gent_thought_chunk|\\x61gent_thought|\\x73tate_update|\\x74ool_call_content_chunk|\\x74ool_call_update|\\x74erminal_update|\\x74erminal_output_chunk|\\x70lan_update|\\x61vailable_commands_update|\\x63onfig_option_update|\\x73ession_info_update|\\x70lan_removed|\\x75sage_update|\\x63ompaction_update|\\x63ompaction_summary_chunk)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x75ser_message_chunk|\\x75ser_message|\\x61gent_message_chunk|\\x61gent_message|\\x61gent_thought_chunk|\\x61gent_thought|\\x73tate_update|\\x74ool_call_content_chunk|\\x74ool_call_update|\\x74erminal_update|\\x74erminal_output_chunk|\\x70lan_update|\\x61vailable_commands_update|\\x63onfig_option_update|\\x73ession_info_update|\\x70lan_removed|\\x75sage_update|\\x63ompaction_update|\\x63ompaction_summary_chunk)$)[\\s\\S]*$`}))}),[C(L,b.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future session update.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

Receivers that do not understand this update type should preserve the
raw payload when storing, replaying, proxying, or forwarding session
history, and otherwise ignore it or display it generically.`})]).annotate({description:`Different types of updates that can be sent while a session exists.

These updates report messages, progress, and other session activity.

See protocol docs: [Agent Reports Output](https://agentclientprotocol.com/protocol/v2/draft/prompt-lifecycle#3-agent-reports-output)`,identifier:`SessionUpdate`})),Na=E({sessionId:R(()=>q).annotate({description:`The ID of the session this update pertains to.`}),update:R(()=>Ma).annotate({description:`The actual update content.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Notification containing a session update from the agent.

Agents can send session updates at any point while the session exists.

See protocol docs: [Agent Reports Output](https://agentclientprotocol.com/protocol/v2/draft/prompt-lifecycle#3-agent-reports-output)`,identifier:`UpdateSessionNotification`}),Pa=R(()=>L.annotate({description:`Unique identifier for an elicitation.`,identifier:`ElicitationId`})),Fa=R(()=>E({elicitationId:R(()=>Pa).annotate({description:`The ID of the elicitation that completed.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Notification sent by the agent when a URL-based elicitation is complete.`,identifier:`CompleteElicitationNotification`})),Ia=R(()=>L.annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A unique identifier for an active MCP-over-ACP connection.`,identifier:`McpConnectionId`})),La=R(()=>E({connectionId:R(()=>Ia).annotate({description:`The MCP-over-ACP connection this message is sent on.`}),method:L.annotate({description:`The inner MCP method name.`}),params:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`Optional inner MCP params.

If omitted or set to \`null\`, the inner MCP message has no params.`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Notification parameters for \`mcp/message\`.

This is used when the wrapped MCP message is a notification and the outer JSON-RPC
envelope has no \`id\`.`,identifier:`MessageMcpNotification`})),Ra=R(()=>b.annotate({expected:`JSON value`,description:`Allows the Agent to send an arbitrary notification that is not part of the ACP spec.
Extension notifications provide a way to send one-way messages for custom functionality
while maintaining protocol compatibility.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`,identifier:`ExtNotification`}));R(()=>E({method:L.annotate({description:`The notification method name.`}),params:S(A([A([R(()=>Na).annotate({title:`UpdateSessionNotification`,description:`Handles session update notifications from the agent.

This is a notification endpoint (no response expected) that receives
updates about session activity, including message updates, message chunks,
tool calls, and execution plans.

Note: Clients SHOULD continue accepting tool call updates even after
sending a \`session/cancel\` notification, as the agent may send final
updates before reporting an idle \`state_update\` with the cancelled
stop reason.

See protocol docs: [Agent Reports Output](https://agentclientprotocol.com/protocol/v2/draft/prompt-lifecycle#3-agent-reports-output)`}),R(()=>Fa).annotate({title:`CompleteElicitationNotification`,description:`Notification that a URL-based elicitation has completed.

See protocol docs: [Elicitation](https://agentclientprotocol.com/protocol/v2/draft/elicitation#url-completion)`}),R(()=>La).annotate({title:`MessageMcpNotification`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Receives an MCP-over-ACP notification.`}),R(()=>Ra).annotate({title:`ExtNotification`,description:`Handles extension notifications from the agent.

Allows the Agent to send an arbitrary notification that is not part of the ACP spec.
Extension notifications provide a way to send one-way messages for custom functionality
while maintaining protocol compatibility.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`})]).annotate({description:`All possible notifications that an agent can send to a client.

This enum is used internally for routing RPC notifications. You typically won't need
to use this directly.

Notifications do not expect a response.`}),y]).annotate({description:`Method-specific notification parameters.`}))}).annotate({description:`A JSON-RPC notification object.`,identifier:`AgentNotification`}));const za=R(()=>A([y.annotate({title:`Null`,description:"The JSON-RPC `null` request id."}),v.annotate({title:`Number`,description:`A numeric JSON-RPC request id.`,format:`int64`}).check(M().annotate({expected:`an integer`})),L.annotate({title:`Str`,description:`A string JSON-RPC request id.`})]).annotate({description:`JSON RPC Request Id

An identifier established by the Client that MUST contain a String, Number, or NULL value if included. If it is not included it is assumed to be a notification. The value SHOULD normally not be Null \\[1\\] and Numbers SHOULD NOT contain fractional parts \\[2\\]

The Server MUST reply with the same value in the Response object if included. This member is used to correlate the context between the two objects.

\\[1\\] The use of Null as a value for the id member in a Request object is discouraged, because this specification uses a value of Null for Responses with an unknown id. Also, because JSON-RPC 1.0 uses an id value of Null for Notifications this could cause confusion in handling.

\\[2\\] Fractional parts may be problematic, since many decimal fractions cannot be represented exactly as binary fractions.`,identifier:`RequestId`})),Ba=E({toolCallId:R(()=>na).annotate({description:`Unique identifier for this tool call within the session.`}),name:S(A([L.annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Programmatic name of the tool being invoked.

This field is optional and has patch semantics. Omission means no
change, \`null\` clears the name, and a string replaces it. For a tool
call ID the client has not seen before, omission or \`null\` means that no
tool name is available.`}),y])),title:S(A([L.annotate({description:`Human-readable title describing what the tool is doing.`}),y])),kind:S(A([la,y]).annotate({description:`The category of tool being invoked.
Helps clients choose appropriate icons and UI treatment.`})),status:S(A([ua,y]).annotate({description:`Current execution status of the tool call.`})),content:S(A([F(ca).annotate({description:`Content produced by the tool call.`}),y])),locations:S(A([F(da).annotate({description:`File locations affected by this tool call.
Enables "follow-along" features in clients.`}),y])),rawInput:S(b.annotate({expected:`JSON value`,description:`Raw input parameters sent to the tool.`})),rawOutput:S(b.annotate({expected:`JSON value`,description:`Raw output returned by the tool.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted means no metadata update; \`null\` is an
explicit clear signal. Implementations MUST NOT make assumptions about values at these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Represents an upsert for a tool call that the language model has requested.

Tool calls are actions that the agent executes on behalf of the language model,
such as reading files, executing code, or fetching data from external sources.

Only [\`ToolCallUpdate::tool_call_id\`] is required. Other fields have patch semantics:
omitted fields leave the existing tool call value unchanged, \`null\` clears or
unsets the value, and concrete values replace the previous value. For
collection fields, concrete arrays replace the previous collection, and both
\`null\` and \`[]\` clear the collection. When a client receives a tool call ID it
has not seen before, omitted fields use client defaults.

See protocol docs: [Tool Calls](https://agentclientprotocol.com/protocol/v2/draft/tool-calls)`,identifier:`ToolCallUpdate`}),Va=R(()=>A([E({type:d(`tool_call`),toolCall:R(()=>Ba).annotate({description:`Details about the tool call requiring permission.`})}).annotate({description:`Permission request details for a tool call.`}),E({type:d(`command`),command:L.annotate({description:`The command that would be run if permission is granted.`}),cwd:R(()=>K).annotate({description:`The absolute working directory for the command.`}),toolCallId:S(A([na,y]).annotate({description:"The associated tool call, when known. Omitted and `null` are equivalent."})),terminalId:S(A([sa,y]).annotate({description:"The associated terminal, when already known. Omitted and `null` are equivalent."})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. Omitted and \`null\` are equivalent and mean no subject metadata was provided.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Permission request details for a command.`}),T(E({type:L.annotate({description:`Custom or future permission subject type.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(p(new globalThis.RegExp(`^(?!(?:\\x74ool_call|\\x63ommand)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x74ool_call|\\x63ommand)$)[\\s\\S]*$`}))}),[C(L,b.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future permission subject.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

Clients that do not understand this subject type should preserve the raw
payload when storing, replaying, proxying, or forwarding permission
requests, and otherwise display a generic permission prompt or decline it
according to policy.`})]).annotate({description:`The operation requiring permission.`,identifier:`RequestPermissionSubject`})),Ha=R(()=>L.annotate({description:`Unique identifier for a permission option.`,identifier:`PermissionOptionId`})),Ua=R(()=>A([d(`allow_once`).annotate({description:`Allow this operation only this time.`}),d(`allow_always`).annotate({description:`Allow this operation and remember the choice.`}),d(`reject_once`).annotate({description:`Reject this operation only this time.`}),d(`reject_always`).annotate({description:`Reject this operation and remember the choice.`}),L.annotate({title:`other`,description:`Custom or future permission option kind.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]).annotate({description:`The type of permission option being presented to the user.

Helps clients choose appropriate icons and UI treatment.`,identifier:`PermissionOptionKind`})),Wa=R(()=>E({optionId:R(()=>Ha).annotate({description:`Unique identifier for this permission option.`}),name:L.annotate({description:`Human-readable label to display to the user.`}),kind:R(()=>Ua).annotate({description:`Hint about the nature of this permission option.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`An option presented to the user when requesting permission.`,identifier:`PermissionOption`})),Ga=R(()=>E({sessionId:R(()=>q).annotate({description:`The session ID for this request.`}),title:L.annotate({description:`Human-readable title for the permission prompt.

This title is specific to the permission prompt and does not update any
subject's displayed title.`}),description:S(A([L.annotate({description:`Optional human-readable explanation of why permission is needed.

This text is specific to the permission prompt and does not update any
subject's displayed content. Omitted or \`null\` both mean no separate
permission description was provided.`}),y])),subject:S(A([Va,y]).annotate({description:`Optional structured context about the operation requiring permission.

Omitted or \`null\` both mean no structured subject was provided.`})),options:F(Wa).annotate({description:`Available permission options for the user to choose from.
Must contain at least one option.`}).check(Me(1).annotate({expected:`a value with a length of at least 1`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Request for user permission to proceed with an operation.

Sent when the agent needs authorization before performing a sensitive operation.

See protocol docs: [Requesting Permission](https://agentclientprotocol.com/protocol/v2/draft/tool-calls#requesting-permission)`,identifier:`RequestPermissionRequest`})),Ka=R(()=>A([d(`object`).annotate({description:`Object schema type.`})]).annotate({description:`Type discriminator for elicitation schemas.`,identifier:`ElicitationSchemaType`})),qa=R(()=>A([d(`email`).annotate({description:`Email address format.`}),d(`uri`).annotate({description:`URI format.`}),d(`date`).annotate({description:`Date format (YYYY-MM-DD).`}),d(`date-time`).annotate({description:`Date-time format (RFC 3339).`}),L.annotate({title:`other`,description:`Custom or future string format.

Unknown formats are preserved. Implementations that do not understand a
format should treat it as an annotation rather than rejecting the schema.`})]).annotate({description:`String format types for string properties in elicitation schemas.`,identifier:`StringFormat`})),Ja=R(()=>E({const:L.annotate({description:`The constant value for this option.`}),title:L.annotate({description:`Human-readable title for this option.`}),description:S(A([L.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A titled enum option with a const value, human-readable title, and optional description.`,identifier:`EnumOption`})),Ya=R(()=>E({anyOf:F(Ja).annotate({description:`Titled enum options. Must contain at least one option.`}).check(Me(1).annotate({expected:`a value with a length of at least 1`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Items definition for titled multi-select enum properties.`,identifier:`TitledMultiSelectItems`})),Xa=R(()=>A([E({type:d(`string`),enum:F(L).annotate({description:`Allowed enum values. Must contain at least one value.`}).check(Me(1).annotate({expected:`a value with a length of at least 1`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`String item schema for multi-select enum properties.`}),T(E({type:L.annotate({description:`Custom or future multi-select item type.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(p(new globalThis.RegExp(`^(?!(?:\\x73tring)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x73tring)$)[\\s\\S]*$`}))}),[C(L,b.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future typed multi-select items.`}),R(()=>Ya).annotate({title:`titled`,description:`Titled multi-select items with human-readable labels.`})]).annotate({description:`Items for a multi-select (array) property schema.`,identifier:`MultiSelectItems`})),Za=R(()=>A([E({type:d(`string`),title:S(A([L.annotate({description:`Optional title for the property.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),y])),description:S(A([L.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),y])),minLength:S(A([v.annotate({description:`Minimum string length.

Optional. Omitted and \`null\` are equivalent and mean there is no minimum length constraint.`,format:`uint32`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),y])),maxLength:S(A([v.annotate({description:`Maximum string length.

Optional. Omitted and \`null\` are equivalent and mean there is no maximum length constraint.`,format:`uint32`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),y])),pattern:S(A([L.annotate({description:`Pattern the string must match.

Optional. Omitted and \`null\` are equivalent and mean there is no pattern constraint.`,format:`regex`}),y])),format:S(A([qa,y]).annotate({description:`String format.

Optional. Omitted and \`null\` are equivalent and mean there is no format constraint.`})),default:S(A([L.annotate({description:`Default value.

Optional. Omitted and \`null\` are equivalent and mean no default value is provided.`}),y])),enum:S(A([F(L).annotate({description:"Enum values for untitled single-select enums.\nMust contain at least one value when present.\nOptional. Omitted and `null` are equivalent and mean no untitled single-select choices are\ndeclared by `enum`."}).check(Me(1).annotate({expected:`a value with a length of at least 1`})),y])),oneOf:S(A([F(Ja).annotate({description:"Titled enum options for titled single-select enums.\nMust contain at least one option when present.\nOptional. Omitted and `null` are equivalent and mean no titled single-select choices are\ndeclared by `oneOf`."}).check(Me(1).annotate({expected:`a value with a length of at least 1`})),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:'Schema for string properties in an elicitation form.\n\nWhen `enum` or `oneOf` is set, this represents a single-select enum\nwith `"type": "string"`.'}),E({type:d(`number`),title:S(A([L.annotate({description:`Optional title for the property.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),y])),description:S(A([L.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),y])),minimum:S(A([v.annotate({description:`Minimum value (inclusive).

Optional. Omitted and \`null\` are equivalent and mean there is no inclusive lower bound.`,format:`double`}).check(ot().annotate({expected:`a finite number`})),y])),maximum:S(A([v.annotate({description:`Maximum value (inclusive).

Optional. Omitted and \`null\` are equivalent and mean there is no inclusive upper bound.`,format:`double`}).check(ot().annotate({expected:`a finite number`})),y])),default:S(A([v.annotate({description:`Default value.

Optional. Omitted and \`null\` are equivalent and mean no default value is provided.`,format:`double`}).check(ot().annotate({expected:`a finite number`})),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Schema for number (floating-point) properties in an elicitation form.`}),E({type:d(`integer`),title:S(A([L.annotate({description:`Optional title for the property.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),y])),description:S(A([L.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),y])),minimum:S(A([v.annotate({description:`Minimum value (inclusive).

Optional. Omitted and \`null\` are equivalent and mean there is no inclusive lower bound.`,format:`int64`}).check(M().annotate({expected:`an integer`})),y])),maximum:S(A([v.annotate({description:`Maximum value (inclusive).

Optional. Omitted and \`null\` are equivalent and mean there is no inclusive upper bound.`,format:`int64`}).check(M().annotate({expected:`an integer`})),y])),default:S(A([v.annotate({description:`Default value.

Optional. Omitted and \`null\` are equivalent and mean no default value is provided.`,format:`int64`}).check(M().annotate({expected:`an integer`})),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Schema for integer properties in an elicitation form.`}),E({type:d(`boolean`),title:S(A([L.annotate({description:`Optional title for the property.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),y])),description:S(A([L.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),y])),default:S(A([Qe.annotate({description:`Default value.

Optional. Omitted and \`null\` are equivalent and mean no default value is provided.`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Schema for boolean properties in an elicitation form.`}),E({type:d(`array`),title:S(A([L.annotate({description:`Optional title for the property.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),y])),description:S(A([L.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),y])),minItems:S(A([v.annotate({description:`Minimum number of items to select.

Optional. Omitted and \`null\` are equivalent and mean there is no minimum selection count.`,format:`uint64`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),y])),maxItems:S(A([v.annotate({description:`Maximum number of items to select.

Optional. Omitted and \`null\` are equivalent and mean there is no maximum selection count.`,format:`uint64`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),y])),items:R(()=>Xa).annotate({description:`The items definition describing allowed values.`}),default:S(A([F(L).annotate({description:`Default selected values.

Optional. Omitted and \`null\` are equivalent and mean no default selections are provided.`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Schema for multi-select (array) properties in an elicitation form.`}),T(E({type:L.annotate({description:`Custom or future elicitation property schema type.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(p(new globalThis.RegExp(`^(?!(?:\\x73tring|\\x6eumber|\\x69nteger|\\x62oolean|\\x61rray)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x73tring|\\x6eumber|\\x69nteger|\\x62oolean|\\x61rray)$)[\\s\\S]*$`}))}),[C(L,b.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future elicitation property schema.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

Clients that do not understand this property schema type should preserve
the raw schema when storing, replaying, proxying, or forwarding
elicitation requests. They MUST NOT render it as a known input control.`})]).annotate({description:'Property schema for elicitation form fields.\n\nEach variant corresponds to a JSON Schema `"type"` value.\nSingle-select enums use the `String` variant with `enum` or `oneOf` set.\nMulti-select enums use the `Array` variant.',identifier:`ElicitationPropertySchema`})),Qa=R(()=>E({type:S(R(()=>Ka).annotate({description:'Type discriminator. Always `"object"`.',default:`object`})),title:S(A([L.annotate({description:`Optional title for the schema.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),y])),properties:S(C(L,Za).annotate({description:`Property definitions (must be primitive types).`,default:{}})),required:S(A([F(L).annotate({description:`List of required property names.

Optional. Omitted and \`null\` are equivalent and mean no property names are required.`}),y])),description:S(A([L.annotate({description:`Optional description of what this schema represents.

Optional. Omitted and \`null\` are equivalent and mean no schema description is provided.`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Type-safe elicitation schema for requesting structured user input.

This represents a JSON Schema object with primitive-typed properties,
as required by the elicitation specification.`,identifier:`ElicitationSchema`})),$a=R(()=>A([A([E({message:L.annotate({description:`A human-readable message describing what input is needed.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),mode:d(`form`),requestedSchema:R(()=>Qa).annotate({description:`A JSON Schema describing the form fields to present to the user.`}),sessionId:R(()=>q).annotate({description:`The session this elicitation is tied to.`}),toolCallId:S(A([na,y]).annotate({description:`Optional tool call within the session.

Optional. Omitted and \`null\` are equivalent and mean the elicitation is scoped to the
session without a specific tool call.`}))}).annotate({description:`Session-scoped elicitation, optionally tied to a specific tool call.

When \`tool_call_id\` is set, the elicitation is tied to a specific tool call.
This is useful when an agent receives an elicitation from an MCP server
during a tool call and needs to redirect it to the user.`}),E({message:L.annotate({description:`A human-readable message describing what input is needed.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),mode:d(`form`),requestedSchema:R(()=>Qa).annotate({description:`A JSON Schema describing the form fields to present to the user.`}),requestId:R(()=>za).annotate({description:`The request this elicitation is tied to.`})}).annotate({description:`Request-scoped elicitation, tied to a specific JSON-RPC request outside of a session
(e.g., during auth/configuration phases before any session is started).`})]),A([E({message:L.annotate({description:`A human-readable message describing what input is needed.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),mode:d(`url`),elicitationId:R(()=>Pa).annotate({description:`The unique identifier for this elicitation.`}),url:L.annotate({description:`The URL to direct the user to.`,format:`uri`}),sessionId:R(()=>q).annotate({description:`The session this elicitation is tied to.`}),toolCallId:S(A([na,y]).annotate({description:`Optional tool call within the session.

Optional. Omitted and \`null\` are equivalent and mean the elicitation is scoped to the
session without a specific tool call.`}))}).annotate({description:`Session-scoped elicitation, optionally tied to a specific tool call.

When \`tool_call_id\` is set, the elicitation is tied to a specific tool call.
This is useful when an agent receives an elicitation from an MCP server
during a tool call and needs to redirect it to the user.`}),E({message:L.annotate({description:`A human-readable message describing what input is needed.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),mode:d(`url`),elicitationId:R(()=>Pa).annotate({description:`The unique identifier for this elicitation.`}),url:L.annotate({description:`The URL to direct the user to.`,format:`uri`}),requestId:R(()=>za).annotate({description:`The request this elicitation is tied to.`})}).annotate({description:`Request-scoped elicitation, tied to a specific JSON-RPC request outside of a session
(e.g., during auth/configuration phases before any session is started).`})]),A([T(E({message:L.annotate({description:`A human-readable message describing what input is needed.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),mode:L.annotate({description:`Custom or future elicitation mode.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(p(new globalThis.RegExp(`^(?!(?:\\x66orm|\\x75rl)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x66orm|\\x75rl)$)[\\s\\S]*$`})),sessionId:R(()=>q).annotate({description:`The session this elicitation is tied to.`}),toolCallId:S(A([na,y]).annotate({description:`Optional tool call within the session.

Optional. Omitted and \`null\` are equivalent and mean the elicitation is scoped to the
session without a specific tool call.`}))}),[C(L,b.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Session-scoped elicitation, optionally tied to a specific tool call.

When \`tool_call_id\` is set, the elicitation is tied to a specific tool call.
This is useful when an agent receives an elicitation from an MCP server
during a tool call and needs to redirect it to the user.`}),T(E({message:L.annotate({description:`A human-readable message describing what input is needed.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),mode:L.annotate({description:`Custom or future elicitation mode.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(p(new globalThis.RegExp(`^(?!(?:\\x66orm|\\x75rl)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x66orm|\\x75rl)$)[\\s\\S]*$`})),requestId:R(()=>za).annotate({description:`The request this elicitation is tied to.`})}),[C(L,b.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Request-scoped elicitation, tied to a specific JSON-RPC request outside of a session
(e.g., during auth/configuration phases before any session is started).`})])]).annotate({identifier:`CreateElicitationRequest`})),eo=R(()=>L.annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Unique identifier for an MCP server using the ACP transport.

The value is opaque and generated by the ACP component providing the MCP server. It is
used by \`mcp/connect\` to route connection requests back to the component that declared the
server.`,identifier:`McpServerAcpId`})),to=R(()=>E({serverId:R(()=>eo).annotate({description:`The ACP MCP server ID that was provided by the component declaring the MCP server.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Request parameters for \`mcp/connect\`.`,identifier:`ConnectMcpRequest`})),no=R(()=>E({connectionId:R(()=>Ia).annotate({description:`The MCP-over-ACP connection this message is sent on.`}),method:L.annotate({description:`The inner MCP method name.`}),params:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`Optional inner MCP params.

If omitted or set to \`null\`, the inner MCP message has no params.`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Request parameters for \`mcp/message\`.`,identifier:`MessageMcpRequest`})),ro=R(()=>E({connectionId:R(()=>Ia).annotate({description:`The MCP-over-ACP connection to close.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Request parameters for \`mcp/disconnect\`.`,identifier:`DisconnectMcpRequest`})),io=R(()=>b.annotate({expected:`JSON value`,description:`Allows for sending an arbitrary request that is not part of the ACP spec.
Extension methods provide a way to add custom functionality while maintaining
protocol compatibility.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`,identifier:`ExtRequest`}));R(()=>E({id:R(()=>za).annotate({description:`The request id used to correlate the matching response.`}),method:L.annotate({description:`The method name to invoke.`}),params:S(A([A([R(()=>Ga).annotate({title:`RequestPermissionRequest`,description:`Requests permission from the user for an operation.

Called by the agent when it needs user authorization before executing
a potentially sensitive operation. The client should present the options
to the user and return their decision.

If the client cancels active session work via \`session/cancel\`, it MUST
respond to this request with \`RequestPermissionOutcome::Cancelled\`.

See protocol docs: [Requesting Permission](https://agentclientprotocol.com/protocol/v2/draft/tool-calls#requesting-permission)`}),R(()=>$a).annotate({title:`CreateElicitationRequest`,description:`Requests structured user input via a form or URL.

See protocol docs: [Elicitation](https://agentclientprotocol.com/protocol/v2/draft/elicitation)`}),R(()=>to).annotate({title:`ConnectMcpRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Opens an MCP-over-ACP connection.`}),R(()=>no).annotate({title:`MessageMcpRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Exchanges an MCP-over-ACP message.`}),R(()=>ro).annotate({title:`DisconnectMcpRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Closes an MCP-over-ACP connection.`}),R(()=>io).annotate({title:`ExtMethodRequest`,description:`Handles extension method requests from the agent.

Allows the Agent to send an arbitrary request that is not part of the ACP spec.
Extension methods provide a way to add custom functionality while maintaining
protocol compatibility.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`})]).annotate({description:`All possible requests that an agent can send to a client.

This enum is used internally for routing RPC requests. You typically won't need
to use this directly.

This enum encompasses all method calls from agent to client.`}),y]).annotate({description:`Method-specific request parameters.`}))}).annotate({description:`A JSON-RPC request object.`,identifier:`AgentRequest`}));const ao=R(()=>v.annotate({description:`Protocol version identifier.

This version is only bumped for breaking changes.
Non-breaking changes should be introduced via capabilities.`,format:`uint16`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})).check(P(65535).annotate({expected:`a value less than or equal to 65535`,identifier:`ProtocolVersion`}))),oo=R(()=>E({name:L.annotate({description:`Intended for programmatic or logical use, but can be used as a display
name fallback if title isn\u2019t present.`}),title:S(A([L.annotate({description:`Intended for UI and end-user contexts \u2014 optimized to be human-readable
and easily understood.

If not provided, the name should be used for display.`}),y])),version:L.annotate({description:`Version of the implementation. Can be displayed to the user or used
for debugging or metrics purposes. (e.g. "1.0.0").`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Metadata about the implementation of the client or agent.
Describes the name and version of an ACP implementation, with an optional
title for UI representation.`,identifier:`Implementation`})),so=R(()=>L.annotate({description:`Typed identifier used for auth method values on the wire.`,identifier:`AuthMethodId`})),co=R(()=>E({name:L.annotate({description:`The name of the environment variable.`}),value:L.annotate({description:`The value to set for the environment variable.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`An environment variable to set when launching a process.`,identifier:`EnvVariable`})),lo=R(()=>A([E({type:d(`terminal`),methodId:R(()=>so).annotate({description:`Unique identifier for this authentication method.`}),name:L.annotate({description:`Human-readable name of the authentication method.`}),description:S(A([L.annotate({description:`Optional description providing more details about this authentication method.`}),y])),args:S(F(L).annotate({description:`Additional arguments to append to the configured agent invocation for terminal auth.`})),env:S(F(co).annotate({description:`Additional environment variables to set on the configured agent invocation for terminal auth.
Names MUST be unique. These values override same-named variables in the
base launch configuration.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Terminal-based authentication method.

The client runs the configured agent program as a separate interactive
process for the user to authenticate via a TUI. Agents MUST advertise this
method only when the client enabled its terminal authentication capability.
A zero exit status signals success; any other termination signals failure.
The client MUST NOT pass this method to \`auth/login\`.`}),E({type:d(`agent`),methodId:R(()=>so).annotate({description:`Unique identifier for this authentication method.`}),name:L.annotate({description:`Human-readable name of the authentication method.`}),description:S(A([L.annotate({description:`Optional description providing more details about this authentication method.`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"Agent handles authentication itself through `auth/login`.\n\nThe `type` discriminator value is `agent`."}),T(E({type:L.annotate({description:`Custom or future authentication method type.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(p(new globalThis.RegExp(`^(?!(?:\\x61gent|\\x74erminal)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x61gent|\\x74erminal)$)[\\s\\S]*$`})),methodId:R(()=>so).annotate({description:`Unique identifier for this authentication method.`}),name:L.annotate({description:`Human-readable name of the authentication method.`}),description:S(A([L.annotate({description:`Optional description providing more details about this authentication method.`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}),[C(L,b.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future authentication method.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

Clients that do not understand this method type should preserve the raw
payload when storing, replaying, proxying, or forwarding initialization
data, and otherwise ignore the method or display it generically.`})]).annotate({description:`Describes an available authentication method.

The \`type\` field acts as the discriminator in the serialized JSON form.`,identifier:`AuthMethod`})),uo=R(()=>E({protocolVersion:R(()=>ao).annotate({description:`The protocol version the client specified if supported by the agent,
or the latest protocol version supported by the agent.

The client should disconnect, if it doesn't support this version.`}),info:R(()=>oo).annotate({description:`Information about the implementation sending this initialize response.`}),capabilities:S(R(()=>Wi).annotate({description:`Capabilities supported by the agent.`,default:{}})),authMethods:S(F(lo).annotate({description:`Authentication methods supported by the agent.

Optional. Omitted or empty means the agent does not advertise the
authentication method surface. Supplying one or more valid methods means
the agent MUST support both \`auth/login\` and \`auth/logout\`.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Response to the \`initialize\` method.

Contains the negotiated protocol version and agent capabilities.

See protocol docs: [Initialization](https://agentclientprotocol.com/protocol/v2/draft/initialization)`,identifier:`InitializeResponse`})),fo=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"Response to the `auth/login` method.",identifier:`LoginAuthResponse`})),po=R(()=>L.annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Unique identifier for a configurable LLM provider.`,identifier:`ProviderId`})),mo=R(()=>A([d(`anthropic`).annotate({description:`Anthropic API protocol.`}),d(`openai`).annotate({description:`OpenAI API protocol.`}),d(`azure`).annotate({description:`Azure OpenAI API protocol.`}),d(`vertex`).annotate({description:`Google Vertex AI API protocol.`}),d(`bedrock`).annotate({description:`AWS Bedrock API protocol.`}),L.annotate({title:`other`,description:`Custom or future protocol.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Well-known API protocol identifiers for LLM providers.

Agents and clients MUST handle unknown protocol identifiers gracefully.

Protocol names beginning with \`_\` are free for custom use, like other ACP extension methods.
Protocol names that do not begin with \`_\` are reserved for the ACP spec.`,identifier:`LlmProtocol`})),ho=R(()=>E({apiType:R(()=>mo).annotate({description:`Protocol currently used by this provider.`}),baseUrl:L.annotate({description:`Base URL currently used by this provider.`,format:`uri`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Current effective non-secret routing configuration for a provider.`,identifier:`ProviderCurrentConfig`})),go=R(()=>E({providerId:R(()=>po).annotate({description:`Provider identifier, for example "main" or "openai".`}),supported:F(mo).annotate({description:`Supported protocol types for this provider.`}),required:Qe.annotate({description:"Whether this provider is mandatory and cannot be disabled via `providers/disable`.\nIf true, clients must not call `providers/disable` for this provider ID."}),current:S(A([ho,y]).annotate({description:`Current effective non-secret routing config.
Null or omitted means provider is disabled.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Information about a configurable LLM provider.`,identifier:`ProviderInfo`})),_o=R(()=>E({providers:F(go).annotate({description:`Configurable providers with current routing info suitable for UI display.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Response to \`providers/list\`.`,identifier:`ListProvidersResponse`})),vo=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Response to \`providers/set\`.`,identifier:`SetProviderResponse`})),yo=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Response to \`providers/disable\`.`,identifier:`DisableProviderResponse`})),bo=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"Response to the `auth/logout` method.",identifier:`LogoutAuthResponse`})),xo=E({sessionId:R(()=>q).annotate({description:`Unique identifier for the created session.

Used in all subsequent requests for this conversation.`}),configOptions:S(F(Oa).annotate({description:`Initial session configuration options.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Response from creating a new session.

See protocol docs: [Creating a Session](https://agentclientprotocol.com/protocol/v2/draft/session-setup#creating-a-session)`,identifier:`NewSessionResponse`}),So=R(()=>E({sessionId:R(()=>q).annotate({description:`Unique identifier for the session`}),cwd:R(()=>K).annotate({description:`The working directory for this session. Must be an absolute path.`}),additionalDirectories:S(F(K).annotate({description:`Additional workspace roots reported for this session. Each path must be absolute.

When present, this is the complete ordered additional-root list reported
by the Agent. Omitted and empty values are equivalent: the response
reports no additional roots.`})),title:S(A([L.annotate({description:`Human-readable title for the session`}),y])),updatedAt:S(A([L.annotate({description:`RFC 3339 timestamp of last activity.`,format:`date-time`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Information about a session returned by session/list`,identifier:`SessionInfo`})),Co=R(()=>L.annotate({description:"An opaque cursor used to paginate `session/list` results.",identifier:`SessionListCursor`})),wo=R(()=>E({sessions:F(So).annotate({description:`Array of session information objects.`}),nextCursor:S(A([Co,y]).annotate({description:`Opaque cursor token. If present, pass this in the next request's cursor parameter
to fetch the next page. If absent, there are no more results.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Response from listing sessions.`,identifier:`ListSessionsResponse`})),To=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Response from deleting a session.`,identifier:`DeleteSessionResponse`})),Eo=E({sessionId:R(()=>q).annotate({description:`Unique identifier for the newly created forked session.`}),configOptions:S(F(Oa).annotate({description:`Initial session configuration options.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Response from forking an existing session.`,identifier:`ForkSessionResponse`}),Do=E({configOptions:S(F(Oa).annotate({description:`Initial session configuration options.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Response from resuming an existing session.`,identifier:`ResumeSessionResponse`}),Oo=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Response from closing a session.`,identifier:`CloseSessionResponse`})),ko=R(()=>E({configOptions:F(Oa).annotate({description:`The full set of configuration options and their current values.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"Response to `session/set_config_option` method.",identifier:`SetSessionConfigOptionResponse`})),Ao=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Response acknowledging that a user prompt was accepted.

This response does not indicate that the agent has finished processing.
Processing and completion are reported through \`state_update\` session updates.

See protocol docs: [Prompt Accepted](https://agentclientprotocol.com/protocol/v2/draft/prompt-lifecycle#2-prompt-accepted)`,identifier:`PromptResponse`})),jo=R(()=>E({sessionId:R(()=>q).annotate({description:`The session ID for the newly started NES session.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"Response to `nes/start`.",identifier:`StartNesResponse`})),Mo=R(()=>E({line:v.annotate({description:`Zero-based line number.`,format:`uint32`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),character:v.annotate({description:`Zero-based character offset (encoding-dependent).`,format:`uint32`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A zero-based position in a text document.

The meaning of \`character\` depends on the negotiated position encoding.`,identifier:`Position`})),No=R(()=>E({start:R(()=>Mo).annotate({description:`The start position (inclusive).`}),end:R(()=>Mo).annotate({description:`The end position (exclusive).`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A range in a text document, expressed as start and end positions.`,identifier:`Range`})),Po=R(()=>E({range:R(()=>No).annotate({description:`The range to replace.`}),newText:L.annotate({description:`The replacement text.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A text edit within a suggestion.`,identifier:`NesTextEdit`})),Fo=R(()=>A([E({kind:d(`edit`),suggestionId:R(()=>di).annotate({description:`Unique identifier for accept/reject tracking.`}),uri:L.annotate({description:`The URI of the file to edit.`,format:`uri`}),edits:F(Po).annotate({description:`The text edits to apply. Must contain at least one edit.`}).check(Me(1).annotate({expected:`a value with a length of at least 1`})),cursorPosition:S(A([Mo,y]).annotate({description:`Optional suggested cursor position after applying edits.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A text edit suggestion.`}),E({kind:d(`jump`),suggestionId:R(()=>di).annotate({description:`Unique identifier for accept/reject tracking.`}),uri:L.annotate({description:`The file to navigate to.`,format:`uri`}),position:R(()=>Mo).annotate({description:`The target position within the file.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A jump-to-location suggestion.`}),E({kind:d(`rename`),suggestionId:R(()=>di).annotate({description:`Unique identifier for accept/reject tracking.`}),uri:L.annotate({description:`The file URI containing the symbol.`,format:`uri`}),position:R(()=>Mo).annotate({description:`The position of the symbol to rename.`}),newName:L.annotate({description:`The new name for the symbol.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A rename symbol suggestion.`}),E({kind:d(`searchAndReplace`),suggestionId:R(()=>di).annotate({description:`Unique identifier for accept/reject tracking.`}),uri:L.annotate({description:`The file URI to search within.`,format:`uri`}),search:L.annotate({description:`The text or pattern to find.`}),replace:L.annotate({description:`The replacement text.`}),isRegex:S(A([Qe.annotate({description:"Whether `search` is a regular expression. Defaults to `false`."}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A search-and-replace suggestion.`}),T(E({kind:L.annotate({description:`Custom or future NES suggestion kind.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(p(new globalThis.RegExp(`^(?!(?:\\x65dit|\\x6aump|\\x72ename|\\x73earchAndReplace)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x65dit|\\x6aump|\\x72ename|\\x73earchAndReplace)$)[\\s\\S]*$`})),suggestionId:R(()=>di).annotate({description:`Unique identifier for accept/reject tracking.`})}),[C(L,b.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future NES suggestion.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

Receivers that do not understand this suggestion kind should preserve
the raw payload when storing, replaying, proxying, or forwarding
suggestions, and otherwise ignore it or display it generically.`})]).annotate({description:`A suggestion returned by the agent.`,identifier:`NesSuggestion`})),Io=R(()=>E({suggestions:F(Fo).annotate({description:`The list of suggestions.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"Response to `nes/suggest`.",identifier:`SuggestNesResponse`})),Lo=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Response from closing an NES session.`,identifier:`CloseNesResponse`})),Ro=R(()=>b.annotate({expected:`JSON value`,description:`Allows for sending an arbitrary response to an [\`ExtRequest\`] that is not part of the ACP spec.
Extension methods provide a way to add custom functionality while maintaining
protocol compatibility.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`,identifier:`ExtResponse`})),zo=R(()=>b.annotate({expected:`JSON value`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Response to \`mcp/message\`.

This is the inner MCP response result payload. Any JSON value is valid.`,identifier:`MessageMcpResponse`})),Bo=R(()=>A([d(-32700).annotate({title:`Parse error`,description:`**Parse error**: Invalid JSON was received by the server.
An error occurred on the server while parsing the JSON text.`,format:`int32`}),d(-32600).annotate({title:`Invalid request`,description:`**Invalid request**: The JSON sent is not a valid Request object.`,format:`int32`}),d(-32601).annotate({title:`Method not found`,description:`**Method not found**: The method does not exist or is not available.`,format:`int32`}),d(-32602).annotate({title:`Invalid params`,description:`**Invalid params**: Invalid method parameter(s).`,format:`int32`}),d(-32603).annotate({title:`Internal error`,description:`**Internal error**: Internal JSON-RPC error.
Reserved for implementation-defined server errors.`,format:`int32`}),d(-32800).annotate({title:`Request cancelled`,description:`**Request cancelled**: Execution of the method was aborted either due to a cancellation request from the caller or
because of resource constraints or shutdown.`,format:`int32`}),d(-32e3).annotate({title:`Authentication required`,description:`**Authentication required**: Authentication is required before this operation can be performed.`,format:`int32`}),d(-32002).annotate({title:`Resource not found`,description:`**Resource not found**: A given resource, such as a file, was not found.`,format:`int32`}),v.annotate({title:`Other`,description:`Other undefined error code.`,format:`int32`}).check(M().annotate({expected:`an integer`}))]).annotate({description:`Predefined error codes for common JSON-RPC and ACP-specific errors.

These codes follow the JSON-RPC 2.0 specification for standard errors
and use the reserved range (-32000 to -32099) for protocol-specific errors.`,identifier:`ErrorCode`})),Y=R(()=>E({code:R(()=>Bo).annotate({description:`A number indicating the error type that occurred.
This must be an integer as defined in the JSON-RPC specification.`}),message:L.annotate({description:`A string providing a short description of the error.
The message should be limited to a concise single sentence.`}),data:S(b.annotate({expected:`JSON value`,description:`Optional primitive or structured value that contains additional information about the error.
This may include debugging information or context-specific details.`}))}).annotate({description:`JSON-RPC error object.

Represents an error that occurred during method execution, following the
JSON-RPC 2.0 error object specification with optional additional data.

See protocol docs: [JSON-RPC Error Object](https://www.jsonrpc.org/specification#error_object)`,identifier:`Error`}));R(()=>A([E({id:R(()=>za).annotate({description:`The id of the request this response answers.`}),result:A([R(()=>uo).annotate({title:`InitializeResponse`,description:"Successful result returned for a `initialize` request."}),R(()=>fo).annotate({title:`LoginAuthResponse`,description:"Successful result returned for an `auth/login` request."}),R(()=>_o).annotate({title:`ListProvidersResponse`,description:"Successful result returned for a `providers/list` request."}),R(()=>vo).annotate({title:`SetProviderResponse`,description:"Successful result returned for a `providers/set` request."}),R(()=>yo).annotate({title:`DisableProviderResponse`,description:"Successful result returned for a `providers/disable` request."}),R(()=>bo).annotate({title:`LogoutAuthResponse`,description:"Successful result returned for an `auth/logout` request."}),R(()=>xo).annotate({title:`NewSessionResponse`,description:"Successful result returned for a `session/new` request."}),R(()=>wo).annotate({title:`ListSessionsResponse`,description:"Successful result returned for a `session/list` request."}),R(()=>To).annotate({title:`DeleteSessionResponse`,description:"Successful result returned for a `session/delete` request."}),R(()=>Eo).annotate({title:`ForkSessionResponse`,description:"Successful result returned for a `session/fork` request."}),R(()=>Do).annotate({title:`ResumeSessionResponse`,description:"Successful result returned for a `session/resume` request."}),R(()=>Oo).annotate({title:`CloseSessionResponse`,description:"Successful result returned for a `session/close` request."}),R(()=>ko).annotate({title:`SetSessionConfigOptionResponse`,description:"Successful result returned for a `session/set_config_option` request."}),R(()=>Ao).annotate({title:`PromptResponse`,description:"Successful result returned for a `session/prompt` request."}),R(()=>jo).annotate({title:`StartNesResponse`,description:"Successful result returned for a `nes/start` request."}),R(()=>Io).annotate({title:`SuggestNesResponse`,description:"Successful result returned for a `nes/suggest` request."}),R(()=>Lo).annotate({title:`CloseNesResponse`,description:"Successful result returned for a `nes/close` request."}),R(()=>Ro).annotate({title:`ExtMethodResponse`,description:`Successful result returned by an extension method outside the core ACP method set.`}),R(()=>zo).annotate({title:`MessageMcpResponse`,description:"Successful result returned by an MCP-over-ACP `mcp/message` request."})]).annotate({description:`Method-specific response data.`})}).annotate({title:`Result`,description:`A successful JSON-RPC response.`}),E({id:R(()=>za).annotate({description:`The id of the request this response answers.`}),error:R(()=>Y).annotate({description:`Method-specific error data.`})}).annotate({title:`Error`,description:`A failed JSON-RPC response.`})]).annotate({description:`A JSON-RPC response object.`,identifier:`AgentResponse`})),R(()=>E({messageId:R(()=>Gi).annotate({description:`A unique identifier for the thought message.`}),content:S(A([F(J).annotate({description:`Complete replacement content for this thought message.`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. Omitted means no metadata update; \`null\` is an explicit clear signal.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"An agent thought or reasoning message upsert.\n\nOnly [`AgentThought::message_id`] is required. `content` has patch semantics:\nan omitted field leaves existing thought content unchanged, `null` clears the\nvalue, and a concrete array replaces the previous value. For a new\n`messageId`, omitted fields use client defaults. `content` is replaced as a\nwhole array; send `[]` or `null` to clear it.\n\nMessage updates and chunks are applied in the order they are received. When\nan `agent_thought` update includes `content`, that array replaces any\ncontent previously accumulated for the thought, including content from\nearlier chunks. Later chunks with the same `messageId` append to the current\ncontent.",identifier:`AgentThought`})),R(()=>E({data:L.annotate({description:`Base64-encoded media payload.`,contentEncoding:`base64`}),mimeType:R(()=>Ji).annotate({description:`MIME type describing the encoded media payload.`}),annotations:S(A([qi,y]).annotate({description:`Optional annotations that help clients decide how to display or route this content.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Audio provided to or from an LLM.`,identifier:`AudioContent`}));const Vo=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Capabilities for terminal authentication methods.

Supplying \`{}\` means the client can reproduce the configured agent
invocation in an interactive terminal and supports terminal authentication
methods.`,identifier:`TerminalAuthCapabilities`})),Ho=R(()=>E({terminal:S(A([Vo,y]).annotate({description:"Whether the client supports `terminal` authentication methods.\n\nOptional. Omitted or `null` both mean the client does not advertise support.\nThe client should supply `{}` only when it can reproduce the configured\nagent invocation in an interactive terminal. Supplying `{}` means the\nagent may include `terminal` entries in its authentication methods."})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Authentication capabilities supported by the client.

Advertised during initialization to inform the agent which authentication
method types the client can handle. This governs opt-in types that require
additional client-side support.`,identifier:`AuthCapabilities`}));R(()=>E({methodId:R(()=>so).annotate({description:`Unique identifier for this authentication method.`}),name:L.annotate({description:`Human-readable name of the authentication method.`}),description:S(A([L.annotate({description:`Optional description providing more details about this authentication method.`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"Agent handles authentication itself through `auth/login`.\n\nThe `type` discriminator value is `agent`.",identifier:`AuthMethodAgent`})),R(()=>E({methodId:R(()=>so).annotate({description:`Unique identifier for this authentication method.`}),name:L.annotate({description:`Human-readable name of the authentication method.`}),description:S(A([L.annotate({description:`Optional description providing more details about this authentication method.`}),y])),args:S(F(L).annotate({description:`Additional arguments to append to the configured agent invocation for terminal auth.`})),env:S(F(co).annotate({description:`Additional environment variables to set on the configured agent invocation for terminal auth.
Names MUST be unique. These values override same-named variables in the
base launch configuration.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Terminal-based authentication method.

The client runs the configured agent program as a separate interactive
process for the user to authenticate via a TUI. Agents MUST advertise this
method only when the client enabled its terminal authentication capability.
A zero exit status signals success; any other termination signals failure.
The client MUST NOT pass this method to \`auth/login\`.`,identifier:`AuthMethodTerminal`})),R(()=>E({availableCommands:F(ba).annotate({description:`Commands the agent can execute.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Available commands are ready or have changed`,identifier:`AvailableCommandsUpdate`})),R(()=>E({title:S(A([L.annotate({description:`Optional title for the property.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),y])),description:S(A([L.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),y])),default:S(A([Qe.annotate({description:`Default value.

Optional. Omitted and \`null\` are equivalent and mean no default value is provided.`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Schema for boolean properties in an elicitation form.`,identifier:`BooleanPropertySchema`}));const Uo=R(()=>E({requestId:R(()=>za).annotate({description:`The ID of the request to cancel.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Notification to cancel an ongoing request.

See protocol docs: [Cancellation](https://agentclientprotocol.com/protocol/v2/draft/cancellation)`,identifier:`CancelRequestNotification`})),Wo=R(()=>E({sessionId:R(()=>q).annotate({description:`The ID of the session to cancel operations for.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Notification to cancel ongoing operations for a session.

See protocol docs: [Cancellation](https://agentclientprotocol.com/protocol/v2/draft/prompt-lifecycle#cancellation)`,identifier:`CancelSessionNotification`})),Go=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Form-based elicitation capabilities.

Supplying \`{}\` means the client supports form-based elicitation.`,identifier:`ElicitationFormCapabilities`})),Ko=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`URL-based elicitation capabilities.

Supplying \`{}\` means the client supports URL-based elicitation.`,identifier:`ElicitationUrlCapabilities`})),qo=R(()=>E({form:S(A([Go,y]).annotate({description:"Whether the client supports form-based elicitation.\n\nOptional. Omitted and `null` are equivalent and mean form support is not advertised.\nSupplying `{}` explicitly advertises form support."})),url:S(A([Ko,y]).annotate({description:"Whether the client supports URL-based elicitation.\n\nOptional. Omitted or `null` both mean the client does not advertise support.\nSupplying `{}` means the client supports URL-based elicitation."})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Elicitation capabilities supported by the client.`,identifier:`ElicitationCapabilities`})),Jo=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Marker for jump suggestion support.`,identifier:`NesJumpCapabilities`})),Yo=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Marker for rename suggestion support.`,identifier:`NesRenameCapabilities`})),Xo=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Marker for search and replace suggestion support.`,identifier:`NesSearchAndReplaceCapabilities`})),Zo=R(()=>E({jump:S(A([Jo,y]).annotate({description:"Whether the client supports the `jump` suggestion kind."})),rename:S(A([Yo,y]).annotate({description:"Whether the client supports the `rename` suggestion kind."})),searchAndReplace:S(A([Xo,y]).annotate({description:"Whether the client supports the `searchAndReplace` suggestion kind."})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`NES capabilities advertised by the client during initialization.`,identifier:`ClientNesCapabilities`})),Qo=R(()=>E({auth:S(A([Ho,y]).annotate({description:`Authentication capabilities supported by the client.
Determines which authentication method types the agent may include
in its \`InitializeResponse\`.

Optional. Omitted or \`null\` both mean the client does not advertise any
authentication-method extensions.`})),elicitation:S(A([qo,y]).annotate({description:`Elicitation capabilities supported by the client.
Determines which elicitation modes the agent may use.

Optional. Omitted or \`null\` both mean the client does not advertise
elicitation support.`})),nes:S(A([Zo,y]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

NES (Next Edit Suggestions) capabilities supported by the client.

Optional. Omitted or \`null\` both mean the client does not advertise any
NES suggestion-kind extensions.`})),positionEncodings:S(F(Ui).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

The position encodings supported by the client, in order of preference.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Capabilities supported by the client.

Advertised during initialization to inform the agent about
available features and methods.

See protocol docs: [Client Capabilities](https://agentclientprotocol.com/protocol/v2/draft/initialization#client-capabilities)`,identifier:`ClientCapabilities`})),$o=R(()=>E({sessionId:R(()=>q).annotate({description:`The session ID for this notification.`}),uri:L.annotate({description:`The URI of the opened document.`,format:`uri`}),languageId:L.annotate({description:`The language identifier of the document (e.g., "rust", "python").`}),version:v.annotate({description:`The version number of the document.`,format:`int64`}).check(M().annotate({expected:`an integer`})),text:L.annotate({description:`The full text content of the document.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Notification sent when a file is opened in the editor.`,identifier:`DidOpenDocumentNotification`})),es=R(()=>E({range:S(A([No,y]).annotate({description:"The range of the document that changed. If `None`, the entire content is replaced."})),text:L.annotate({description:"The new text for the range, or the full document content if `range` is `None`."}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"A content change event for a document.\n\nWhen `range` is `None`, `text` is the full content of the document.\nWhen `range` is `Some`, `text` replaces the given range.",identifier:`TextDocumentContentChangeEvent`})),ts=R(()=>E({sessionId:R(()=>q).annotate({description:`The session ID for this notification.`}),uri:L.annotate({description:`The URI of the changed document.`,format:`uri`}),version:v.annotate({description:`The new version number of the document.`,format:`int64`}).check(M().annotate({expected:`an integer`})),contentChanges:F(es).annotate({description:`The content changes.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Notification sent when a file is edited.`,identifier:`DidChangeDocumentNotification`})),ns=R(()=>E({sessionId:R(()=>q).annotate({description:`The session ID for this notification.`}),uri:L.annotate({description:`The URI of the closed document.`,format:`uri`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Notification sent when a file is closed.`,identifier:`DidCloseDocumentNotification`})),rs=R(()=>E({sessionId:R(()=>q).annotate({description:`The session ID for this notification.`}),uri:L.annotate({description:`The URI of the saved document.`,format:`uri`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Notification sent when a file is saved.`,identifier:`DidSaveDocumentNotification`})),is=R(()=>E({sessionId:R(()=>q).annotate({description:`The session ID for this notification.`}),uri:L.annotate({description:`The URI of the focused document.`,format:`uri`}),version:v.annotate({description:`The version number of the document.`,format:`int64`}).check(M().annotate({expected:`an integer`})),position:R(()=>Mo).annotate({description:`The current cursor position.`}),visibleRange:R(()=>No).annotate({description:`The portion of the file currently visible in the editor viewport.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Notification sent when a file becomes the active editor tab.`,identifier:`DidFocusDocumentNotification`})),as=R(()=>A([d(`rejected`).annotate({description:`The user explicitly dismissed the suggestion.`}),d(`ignored`).annotate({description:`The suggestion was shown but the user continued editing without interacting.`}),d(`replaced`).annotate({description:`The suggestion was superseded by a newer suggestion.`}),d(`cancelled`).annotate({description:`The request was cancelled before the agent returned a response.`}),L.annotate({title:`Other`,description:`Custom or future rejection reason.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]).annotate({description:`The reason a suggestion was rejected.`,identifier:`NesRejectReason`})),os=R(()=>E({sessionId:R(()=>q).annotate({description:`The session ID for this notification.`}),suggestionId:R(()=>di).annotate({description:`The ID of the rejected suggestion.`}),reason:S(A([as,y]).annotate({description:`The reason for rejection.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Notification sent when a suggestion is rejected.`,identifier:`RejectNesNotification`}));R(()=>E({method:L.annotate({description:`The notification method name.`}),params:S(A([A([R(()=>Wo).annotate({title:`CancelSessionNotification`,description:`Cancels ongoing operations for a session.

This is a notification sent by the client to cancel active work in a
session.

Upon receiving this notification, the Agent SHOULD:
- Stop all language model requests as soon as possible
- Abort all tool call invocations in progress
- Send any pending \`session/update\` notifications
- Report an idle \`state_update\` with \`StopReason::Cancelled\` after
  cancellation succeeds

See protocol docs: [Cancellation](https://agentclientprotocol.com/protocol/v2/draft/prompt-lifecycle#cancellation)`}),R(()=>$o).annotate({title:`DidOpenDocumentNotification`,description:`**UNSTABLE**

Notification sent when a file is opened in the editor.`}),R(()=>ts).annotate({title:`DidChangeDocumentNotification`,description:`**UNSTABLE**

Notification sent when a file is edited.`}),R(()=>ns).annotate({title:`DidCloseDocumentNotification`,description:`**UNSTABLE**

Notification sent when a file is closed.`}),R(()=>rs).annotate({title:`DidSaveDocumentNotification`,description:`**UNSTABLE**

Notification sent when a file is saved.`}),R(()=>is).annotate({title:`DidFocusDocumentNotification`,description:`**UNSTABLE**

Notification sent when a file becomes the active editor tab.`}),R(()=>fi).annotate({title:`AcceptNesNotification`,description:`**UNSTABLE**

Notification sent when a suggestion is accepted.`}),R(()=>os).annotate({title:`RejectNesNotification`,description:`**UNSTABLE**

Notification sent when a suggestion is rejected.`}),R(()=>La).annotate({title:`MessageMcpNotification`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Sends an MCP-over-ACP notification.`}),R(()=>Ra).annotate({title:`ExtNotification`,description:`Handles extension notifications from the client.

Extension notifications provide a way to send one-way messages for custom functionality
while maintaining protocol compatibility.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`})]).annotate({description:`All possible notifications that a client can send to an agent.

This enum is used internally for routing RPC notifications. You typically won't need
to use this directly.

Notifications do not expect a response.`}),y]).annotate({description:`Method-specific notification parameters.`}))}).annotate({description:`A JSON-RPC notification object.`,identifier:`ClientNotification`}));const ss=R(()=>E({protocolVersion:R(()=>ao).annotate({description:`The latest protocol version supported by the client.`}),info:R(()=>oo).annotate({description:`Information about the implementation sending this initialize request.`}),capabilities:S(R(()=>Qo).annotate({description:`Capabilities supported by the client.`,default:{}})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Request parameters for the initialize method.

Sent by the client to establish connection and negotiate capabilities.

See protocol docs: [Initialization](https://agentclientprotocol.com/protocol/v2/draft/initialization)`,identifier:`InitializeRequest`})),cs=R(()=>E({methodId:R(()=>so).annotate({description:`The ID of the authentication method to use.
Must be one of the methods advertised in the initialize response.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Request parameters for the \`auth/login\` method.

Specifies which authentication method to use.

Agents MUST support this method when their \`initialize\` response advertised
at least one valid authentication method. Clients MUST NOT call this method
when \`authMethods\` was omitted or empty.`,identifier:`LoginAuthRequest`})),ls=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Request parameters for \`providers/list\`.`,identifier:`ListProvidersRequest`})),us=R(()=>E({providerId:R(()=>po).annotate({description:`Provider ID to configure.`}),apiType:R(()=>mo).annotate({description:`Protocol type for this provider.`}),baseUrl:L.annotate({description:`Base URL for requests sent through this provider.`,format:`uri`}),headers:S(C(L,L).annotate({description:`Full headers map for this provider.
May include authorization, routing, or other integration-specific headers.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Request parameters for \`providers/set\`.

Replaces the full configuration for one provider ID.`,identifier:`SetProviderRequest`})),ds=R(()=>E({providerId:R(()=>po).annotate({description:`Provider ID to disable.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Request parameters for \`providers/disable\`.`,identifier:`DisableProviderRequest`})),fs=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Request parameters for the \`auth/logout\` method.

Terminates the current authenticated session.

Agents MUST support this method when their \`initialize\` response advertised
at least one valid authentication method. Clients MUST NOT call this method
when \`authMethods\` was omitted or empty.`,identifier:`LogoutAuthRequest`})),ps=R(()=>E({name:L.annotate({description:`The name of the HTTP header.`}),value:L.annotate({description:`The value to set for the HTTP header.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`An HTTP header to set when making requests to the MCP server.`,identifier:`HttpHeader`})),ms=R(()=>A([E({type:d(`http`),name:L.annotate({description:`Human-readable name identifying this MCP server.`}),url:L.annotate({description:`URL to the MCP server.`,format:`uri`}),headers:S(F(ps).annotate({description:`HTTP headers to set when making requests to the MCP server.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`HTTP transport configuration for MCP.`}),E({type:d(`acp`),name:L.annotate({description:`Human-readable name identifying this MCP server.`}),serverId:R(()=>eo).annotate({description:`Unique identifier for this MCP server, generated by the component providing it.

Providers MUST NOT reuse an ID for multiple ACP-transport MCP servers that are visible
on the same ACP connection.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

ACP transport configuration for MCP.

The MCP server is provided by an ACP component and communicates over the ACP channel
using \`mcp/connect\`, \`mcp/message\`, and \`mcp/disconnect\`.`}),E({type:d(`stdio`),name:L.annotate({description:`Human-readable name identifying this MCP server.`}),command:R(()=>K).annotate({description:`Absolute path to the MCP server executable.`}),args:S(F(L).annotate({description:`Command-line arguments to pass to the MCP server.`})),env:S(F(co).annotate({description:`Environment variables to set when launching the MCP server.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Stdio transport configuration for MCP.`}),T(E({type:L.annotate({description:`Custom or future MCP server transport type.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(p(new globalThis.RegExp(`^(?!(?:\\x68ttp|\\x73tdio|\\x61cp)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x68ttp|\\x73tdio|\\x61cp)$)[\\s\\S]*$`}))}),[C(L,b.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future MCP server transport configuration.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

Receivers that do not understand this transport should preserve the raw
payload when storing, replaying, proxying, or forwarding session setup
data, and otherwise ignore it or reject the server configuration.`})]).annotate({description:`Configuration for connecting to an MCP (Model Context Protocol) server.

MCP servers provide tools and context that the agent can use when
processing prompts.

See protocol docs: [MCP Servers](https://agentclientprotocol.com/protocol/v2/draft/session-setup#mcp-servers)`,identifier:`McpServer`})),hs=R(()=>E({cwd:R(()=>K).annotate({description:`The working directory for this session. Must be an absolute path.`}),additionalDirectories:S(F(K).annotate({description:`Additional workspace roots for this session. Each path must be absolute.

These expand the session's workspace scope without changing \`cwd\`, which
remains the base for relative paths. When omitted or empty, no
additional roots are activated for the new session.`})),mcpServers:S(F(ms).annotate({description:`List of MCP (Model Context Protocol) servers the agent should connect to.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Request parameters for creating a new session.

See protocol docs: [Creating a Session](https://agentclientprotocol.com/protocol/v2/draft/session-setup#creating-a-session)`,identifier:`NewSessionRequest`})),gs=R(()=>E({cwd:S(A([K,y]).annotate({description:`Filter sessions by working directory. Must be an absolute path.`})),cursor:S(A([Co,y]).annotate({description:`Opaque cursor token from a previous response's nextCursor field for cursor-based pagination`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Request parameters for listing existing sessions.`,identifier:`ListSessionsRequest`})),_s=R(()=>E({sessionId:R(()=>q).annotate({description:`The ID of the session to delete.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"Request parameters for deleting an existing session from `session/list`.\n\nOnly available if the Agent supports the `session.delete` capability.",identifier:`DeleteSessionRequest`})),vs=R(()=>E({sessionId:R(()=>q).annotate({description:`The ID of the session to fork.`}),cwd:R(()=>K).annotate({description:`The working directory for this session. Must be an absolute path.`}),additionalDirectories:S(F(K).annotate({description:`Additional workspace roots to activate for this session. Each path must be absolute.

When omitted or empty, no additional roots are activated. When non-empty,
this is the complete resulting additional-root list for the forked
session.`})),mcpServers:S(F(ms).annotate({description:`List of MCP servers to connect to for this session.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Request parameters for forking an existing session.

Creates a new session based on the context of an existing one, allowing
operations like generating summaries without affecting the original session's history.

Only available if the Agent supports the \`session.fork\` capability.`,identifier:`ForkSessionRequest`})),ys=R(()=>A([E({type:d(`start`),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Inclusive replay cursor requesting replay from the start of the conversation.`}),T(E({type:L.annotate({description:`Custom or future replay cursor type.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(p(new globalThis.RegExp(`^(?!(?:\\x73tart)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x73tart)$)[\\s\\S]*$`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}),[C(L,b.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future replay cursor.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

Receivers that do not understand this cursor should preserve the raw
payload when storing, replaying, proxying, or forwarding requests, and
otherwise reject the request rather than guessing where to replay from.`})]).annotate({description:`Inclusive cursor describing where replayed session history should begin.

Replay includes the position identified by the cursor.`,identifier:`ReplayFrom`})),bs=R(()=>E({sessionId:R(()=>q).annotate({description:`The ID of the session to resume.`}),cwd:R(()=>K).annotate({description:`The working directory for this session. Must be an absolute path.`}),additionalDirectories:S(F(K).annotate({description:`Additional workspace roots to activate for this session. Each path must be absolute.

When omitted or empty, no additional roots are activated. When non-empty,
this is the complete resulting additional-root list for the resumed
session. It may differ from any previously used or reported list as long as
the request \`cwd\` matches the session's \`cwd\`.`})),mcpServers:S(F(ms).annotate({description:`List of MCP servers to connect to for this session.`})),replayFrom:S(A([ys,y]).annotate({description:`Inclusive cursor describing where conversation replay should begin.

Optional. Omitted or \`null\` both mean the Agent should resume without
replaying previous conversation history. Replay cursors are inclusive:
replay includes the position identified by the cursor. Supplying
\`{ "type": "start" }\` means the Agent should replay the whole
conversation before responding.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Request parameters for resuming an existing session.

Resumes an existing session and optionally replays prior conversation
history according to \`replayFrom\`.`,identifier:`ResumeSessionRequest`})),xs=R(()=>E({sessionId:R(()=>q).annotate({description:`The ID of the session to close.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Request parameters for closing an active session.

The agent **must** cancel any ongoing work related to the session (treat it
as if \`session/cancel\` was called) and then free up any resources associated
with the session.`,identifier:`CloseSessionRequest`})),Ss=R(()=>A([E({sessionId:R(()=>q).annotate({description:`The ID of the session to set the configuration option for.`}),configId:R(()=>xa).annotate({description:`The ID of the configuration option to set.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),value:R(()=>Ca).annotate({description:`The value ID.`}),type:d(`id`)}).annotate({description:'A [`SessionConfigValueId`] string value (`type: "id"`).'}),E({sessionId:R(()=>q).annotate({description:`The ID of the session to set the configuration option for.`}),configId:R(()=>xa).annotate({description:`The ID of the configuration option to set.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),value:Qe.annotate({description:`The boolean value.`}),type:d(`boolean`)}).annotate({description:'A boolean value (`type: "boolean"`).'}),T(E({sessionId:R(()=>q).annotate({description:`The ID of the session to set the configuration option for.`}),configId:R(()=>xa).annotate({description:`The ID of the configuration option to set.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),type:L.annotate({description:`Custom or future session configuration option value type.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(p(new globalThis.RegExp(`^(?!(?:\\x69d|\\x62oolean)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x69d|\\x62oolean)$)[\\s\\S]*$`})),value:b.annotate({expected:`JSON value`,description:`Raw value payload for the custom or future value type.`})}),[C(L,b.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future session configuration option value payload.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]).annotate({identifier:`SetSessionConfigOptionRequest`})),Cs=R(()=>E({sessionId:R(()=>q).annotate({description:`The ID of the session to send this user message to`}),prompt:F(J).annotate({description:"The blocks of content that compose the user's message.\n\nAs a baseline, the Agent MUST support [`ContentBlock::Text`] and [`ContentBlock::ResourceLink`],\nwhile other variants are optionally enabled via [`PromptCapabilities`].\n\nThe Client MUST adapt its interface according to [`PromptCapabilities`].\n\nThe client MAY include referenced pieces of context as either\n[`ContentBlock::Resource`] or [`ContentBlock::ResourceLink`].\n\nWhen available, [`ContentBlock::Resource`] is preferred\nas it avoids extra round-trips and allows the message to include\npieces of context from sources the agent may not have access to."}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Request parameters for sending a user prompt to the agent.

Contains the user's message and any additional context.

See protocol docs: [User Message](https://agentclientprotocol.com/protocol/v2/draft/prompt-lifecycle#1-user-message)`,identifier:`PromptRequest`})),ws=R(()=>E({uri:L.annotate({description:`The URI of the folder.`,format:`uri`}),name:L.annotate({description:`The display name of the folder.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A workspace folder.`,identifier:`WorkspaceFolder`})),Ts=R(()=>E({name:L.annotate({description:`The repository name.`}),owner:L.annotate({description:`The repository owner.`}),remoteUrl:L.annotate({description:`The remote URL of the repository.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Repository metadata for an NES session.`,identifier:`NesRepository`})),Es=R(()=>E({workspaceUri:S(A([L.annotate({description:`The root URI of the workspace.`,format:`uri`}),y])),workspaceFolders:S(A([F(ws).annotate({description:`The workspace folders.`}),y])),repository:S(A([Ts,y]).annotate({description:`Repository metadata, if the workspace is a git repository.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Request to start an NES session.`,identifier:`StartNesRequest`})),Ds=R(()=>A([d(`automatic`).annotate({description:`Triggered by user typing or cursor movement.`}),d(`diagnostic`).annotate({description:`Triggered by a diagnostic appearing at or near the cursor.`}),d(`manual`).annotate({description:`Triggered by an explicit user action (keyboard shortcut).`}),L.annotate({title:`Other`,description:`Custom or future suggestion trigger kind.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]).annotate({description:`What triggered the suggestion request.`,identifier:`NesTriggerKind`})),Os=R(()=>E({uri:L.annotate({description:`The URI of the file.`,format:`uri`}),languageId:L.annotate({description:`The language identifier.`}),text:L.annotate({description:`The full text content of the file.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A recently accessed file.`,identifier:`NesRecentFile`})),ks=R(()=>E({startLine:v.annotate({description:`The start line of the excerpt (zero-based).`,format:`uint32`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),endLine:v.annotate({description:`The end line of the excerpt (zero-based).`,format:`uint32`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),text:L.annotate({description:`The text content of the excerpt.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A code excerpt from a file.`,identifier:`NesExcerpt`})),As=R(()=>E({uri:L.annotate({description:`The URI of the file containing the snippets.`,format:`uri`}),excerpts:F(ks).annotate({description:`The code excerpts.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A related code snippet from a file.`,identifier:`NesRelatedSnippet`})),js=R(()=>E({uri:L.annotate({description:`The URI of the edited file.`,format:`uri`}),diff:L.annotate({description:`A diff representing the edit.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`An entry in the edit history.`,identifier:`NesEditHistoryEntry`})),Ms=R(()=>E({action:L.annotate({description:`The kind of action (e.g., "insertChar", "cursorMovement").`}),uri:L.annotate({description:`The URI of the file where the action occurred.`,format:`uri`}),position:R(()=>Mo).annotate({description:`The position where the action occurred.`}),timestampMs:v.annotate({description:`Timestamp in milliseconds since epoch.`,format:`uint64`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A user action (typing, cursor movement, etc.).`,identifier:`NesUserAction`})),Ns=R(()=>E({uri:L.annotate({description:`The URI of the file.`,format:`uri`}),languageId:L.annotate({description:`The language identifier.`}),visibleRange:S(A([No,y]).annotate({description:`The visible range in the editor, if any.`})),lastFocusedMs:S(A([v.annotate({description:`Timestamp in milliseconds since epoch of when the file was last focused.`,format:`uint64`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`An open file in the editor.`,identifier:`NesOpenFile`})),Ps=R(()=>A([d(`error`).annotate({description:`An error.`}),d(`warning`).annotate({description:`A warning.`}),d(`information`).annotate({description:`An informational message.`}),d(`hint`).annotate({description:`A hint.`}),L.annotate({title:`Other`,description:`Custom or future diagnostic severity.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]).annotate({description:`Severity of a diagnostic.`,identifier:`NesDiagnosticSeverity`})),Fs=R(()=>E({uri:L.annotate({description:`The URI of the file containing the diagnostic.`,format:`uri`}),range:R(()=>No).annotate({description:`The range of the diagnostic.`}),severity:R(()=>Ps).annotate({description:`The severity of the diagnostic.`}),message:L.annotate({description:`The diagnostic message.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A diagnostic (error, warning, etc.).`,identifier:`NesDiagnostic`})),Is=R(()=>E({recentFiles:S(A([F(Os).annotate({description:`Recently accessed files.`}),y])),relatedSnippets:S(A([F(As).annotate({description:`Related code snippets.`}),y])),editHistory:S(A([F(js).annotate({description:`Recent edit history.`}),y])),userActions:S(A([F(Ms).annotate({description:`Recent user actions (typing, navigation, etc.).`}),y])),openFiles:S(A([F(Ns).annotate({description:`Currently open files in the editor.`}),y])),diagnostics:S(A([F(Fs).annotate({description:`Current diagnostics (errors, warnings).`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Context attached to a suggestion request.`,identifier:`NesSuggestContext`})),Ls=R(()=>E({sessionId:R(()=>q).annotate({description:`The session ID for this request.`}),uri:L.annotate({description:`The URI of the document to suggest for.`,format:`uri`}),version:v.annotate({description:`The version number of the document.`,format:`int64`}).check(M().annotate({expected:`an integer`})),position:R(()=>Mo).annotate({description:`The current cursor position.`}),selection:S(A([No,y]).annotate({description:`The current text selection range, if any.`})),triggerKind:R(()=>Ds).annotate({description:`What triggered this suggestion request.`}),context:S(A([Is,y]).annotate({description:`Context for the suggestion, included based on agent capabilities.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Request for a code suggestion.`,identifier:`SuggestNesRequest`})),Rs=R(()=>E({sessionId:R(()=>q).annotate({description:`The ID of the NES session to close.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Request to close an NES session.

The agent **must** cancel any ongoing work related to the NES session
and then free up any resources associated with the session.`,identifier:`CloseNesRequest`}));R(()=>E({id:R(()=>za).annotate({description:`The request id used to correlate the matching response.`}),method:L.annotate({description:`The method name to invoke.`}),params:S(A([A([R(()=>ss).annotate({title:`InitializeRequest`,description:`Establishes the connection with a client and negotiates protocol capabilities.

This method is called once at the beginning of the connection to:
- Negotiate the protocol version to use
- Exchange capability information between client and agent
- Determine available authentication methods

The agent should respond with its supported protocol version and capabilities.

See protocol docs: [Initialization](https://agentclientprotocol.com/protocol/v2/draft/initialization)`}),R(()=>cs).annotate({title:`LoginAuthRequest`,description:`Authenticates the client using the specified authentication method.

Agents MUST support this method when their \`initialize\` response advertised
at least one valid authentication method. Clients MUST call this method only
with a method whose type defines a protocol-driven login flow, and MUST NOT
call it when \`authMethods\` was omitted or empty.

Called when the agent requires authentication before allowing session creation.
The client provides the authentication method ID that was advertised during initialization.

After successful authentication, the client can proceed to create sessions with
\`new_session\` without receiving an \`auth_required\` error.

See protocol docs: [Initialization](https://agentclientprotocol.com/protocol/v2/draft/initialization)`}),R(()=>ls).annotate({title:`ListProvidersRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Lists providers that can be configured by the client.`}),R(()=>us).annotate({title:`SetProviderRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Replaces the configuration for a provider.`}),R(()=>ds).annotate({title:`DisableProviderRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Disables a provider.`}),R(()=>fs).annotate({title:`LogoutAuthRequest`,description:`Logs out of the current authenticated state.

Agents MUST support this method when their \`initialize\` response advertised
at least one valid authentication method. Clients MUST NOT call this method
when \`authMethods\` was omitted or empty.

After a successful logout, authentication-gated requests require the
client to complete an advertised authentication flow again. There is no
guarantee about the behavior of already running sessions.`}),R(()=>hs).annotate({title:`NewSessionRequest`,description:`Creates a new conversation session with the agent.

Sessions represent independent conversation contexts with their own history and state.

The agent should:
- Create a new session context
- Connect to any specified MCP servers
- Return a unique session ID for future requests

May return an \`auth_required\` error if the agent requires authentication.

See protocol docs: [Session Setup](https://agentclientprotocol.com/protocol/v2/draft/session-setup)`}),R(()=>gs).annotate({title:`ListSessionsRequest`,description:`Lists existing sessions known to the agent.

The agent should return metadata about sessions with optional filtering and pagination support.`}),R(()=>_s).annotate({title:`DeleteSessionRequest`,description:"Deletes an existing session from `session/list`.\n\nThis method is only available if the agent advertises the `session.delete` capability."}),R(()=>vs).annotate({title:`ForkSessionRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Forks an existing session to create a new independent session.

This method is only available if the agent advertises the \`session.fork\` capability.

The agent should create a new session with the same conversation context as the
original, allowing operations like generating summaries without affecting the
original session's history.`}),R(()=>bs).annotate({title:`ResumeSessionRequest`,description:`Resumes an existing session.

The agent should resume the session context, allowing the conversation
to continue. If \`replayFrom\` is set, the agent should replay
conversation history before responding.`}),R(()=>xs).annotate({title:`CloseSessionRequest`,description:`Closes an active session and frees up any resources associated with it.

The agent must cancel any ongoing work (as if \`session/cancel\` was called)
and then free up any resources associated with the session.`}),R(()=>Ss).annotate({title:`SetSessionConfigOptionRequest`,description:`Sets the current value for a session configuration option.`}),R(()=>Cs).annotate({title:`PromptRequest`,description:`Processes a user prompt within a session.

This request accepts the prompt:
- Receives user messages with optional context (files, images, etc.)
- Returns once the prompt is accepted

After acceptance, the Agent reports the accepted user message,
processing state, output, tool calls, and completion through
\`session/update\` notifications.

See protocol docs: [Prompt Lifecycle](https://agentclientprotocol.com/protocol/v2/draft/prompt-lifecycle)`}),R(()=>Es).annotate({title:`StartNesRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Starts an NES session.`}),R(()=>Ls).annotate({title:`SuggestNesRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Requests a code suggestion.`}),R(()=>Rs).annotate({title:`CloseNesRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Closes an active NES session and frees up any resources associated with it.

The agent must cancel any ongoing work and then free up any resources
associated with the NES session.`}),R(()=>no).annotate({title:`MessageMcpRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Exchanges an MCP-over-ACP message.`}),R(()=>io).annotate({title:`ExtMethodRequest`,description:`Handles extension method requests from the client.

Extension methods provide a way to add custom functionality while maintaining
protocol compatibility.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`})]).annotate({description:`All possible requests that a client can send to an agent.

This enum is used internally for routing RPC requests. You typically won't need
to use this directly.

This enum encompasses all method calls from client to agent.`}),y]).annotate({description:`Method-specific request parameters.`}))}).annotate({description:`A JSON-RPC request object.`,identifier:`ClientRequest`}));const zs=R(()=>A([E({outcome:d(`cancelled`)}).annotate({description:`Active session work was cancelled before the user responded.

When a client sends a \`session/cancel\` notification to cancel active
session work, it MUST respond to all pending \`session/request_permission\`
requests with this \`Cancelled\` outcome.

See protocol docs: [Cancellation](https://agentclientprotocol.com/protocol/v2/draft/prompt-lifecycle#cancellation)`}),E({outcome:d(`selected`),optionId:R(()=>Ha).annotate({description:`The ID of the option the user selected.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`The user selected one of the provided options.`}),T(E({outcome:L.annotate({description:`Custom or future permission outcome.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(p(new globalThis.RegExp(`^(?!(?:\\x63ancelled|\\x73elected)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x63ancelled|\\x73elected)$)[\\s\\S]*$`}))}),[C(L,b.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future permission outcome.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

Agents that do not understand this outcome MUST NOT treat it as approval.
They should preserve the raw payload when storing, replaying, proxying, or
forwarding permission responses, and otherwise fail or decline the
permission request according to policy.`})]).annotate({description:`The outcome of a permission request.`,identifier:`RequestPermissionOutcome`})),Bs=R(()=>E({outcome:R(()=>zs).annotate({description:`The user's decision on the permission request.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Response to a permission request.`,identifier:`RequestPermissionResponse`})),Vs=R(()=>A([L.annotate({title:`String`,description:`String value accepted in elicitation response content.`}),v.annotate({title:`Integer`,description:`Integer value accepted in elicitation response content.`,format:`int64`}).check(M().annotate({expected:`an integer`})),v.annotate({title:`Number`,description:`Number value accepted in elicitation response content.`,format:`double`}).check(ot().annotate({expected:`a finite number`})),Qe.annotate({title:`Boolean`,description:`Boolean value accepted in elicitation response content.`}),F(L).annotate({title:`StringArray`,description:`String array value accepted in elicitation response content.`})]).annotate({description:"Allowed wire representations for [`ElicitationContentValue`].",identifier:`ElicitationContentValue`})),Hs=R(()=>A([E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),action:d(`accept`),content:S(A([C(L,Vs).annotate({description:`The user-provided content, if any, as an object matching the requested schema.`}),y]))}).annotate({description:`The user accepted the elicitation and provided content.`}),E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),action:d(`decline`)}).annotate({description:`The user declined the elicitation.`}),E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),action:d(`cancel`)}).annotate({description:`The elicitation was cancelled.`}),T(E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y])),action:L.annotate({description:`Custom or future elicitation action.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(p(new globalThis.RegExp(`^(?!(?:\\x61ccept|\\x64ecline|\\x63ancel)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x61ccept|\\x64ecline|\\x63ancel)$)[\\s\\S]*$`}))}),[C(L,b.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future elicitation action.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

Agents that do not understand this action should preserve the raw
payload when storing, replaying, proxying, or forwarding elicitation
responses. They MUST NOT treat it as a known elicitation action.`})]).annotate({identifier:`CreateElicitationResponse`})),Us=R(()=>E({connectionId:R(()=>Ia).annotate({description:`The unique identifier for this MCP-over-ACP connection.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Response to \`mcp/connect\`.`,identifier:`ConnectMcpResponse`})),Ws=R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Response to \`mcp/disconnect\`.`,identifier:`DisconnectMcpResponse`}));R(()=>A([E({id:R(()=>za).annotate({description:`The id of the request this response answers.`}),result:A([R(()=>Bs).annotate({title:`RequestPermissionResponse`,description:"Successful result returned for a `session/request_permission` request."}),R(()=>Hs).annotate({title:`CreateElicitationResponse`,description:"Successful result returned for a `elicitation/create` request."}),R(()=>Us).annotate({title:`ConnectMcpResponse`,description:"Successful result returned for a `mcp/connect` request."}),R(()=>Ws).annotate({title:`DisconnectMcpResponse`,description:"Successful result returned for a `mcp/disconnect` request."}),R(()=>zo).annotate({title:`MessageMcpResponse`,description:"Successful result returned by an MCP-over-ACP `mcp/message` request."}),R(()=>Ro).annotate({title:`ExtMethodResponse`,description:`Successful result returned by an extension method outside the core ACP method set.`})]).annotate({description:`Method-specific response data.`})}).annotate({title:`Result`,description:`A successful JSON-RPC response.`}),E({id:R(()=>za).annotate({description:`The id of the request this response answers.`}),error:R(()=>Y).annotate({description:`Method-specific error data.`})}).annotate({title:`Error`,description:`A failed JSON-RPC response.`})]).annotate({description:`A JSON-RPC response object.`,identifier:`ClientResponse`})),R(()=>E({command:L.annotate({description:`The command that would be run if permission is granted.`}),cwd:R(()=>K).annotate({description:`The absolute working directory for the command.`}),toolCallId:S(A([na,y]).annotate({description:"The associated tool call, when known. Omitted and `null` are equivalent."})),terminalId:S(A([sa,y]).annotate({description:"The associated terminal, when already known. Omitted and `null` are equivalent."})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. Omitted and \`null\` are equivalent and mean no subject metadata was provided.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Permission request details for a command.`,identifier:`CommandPermissionSubject`})),R(()=>E({compactionId:R(()=>Aa).annotate({description:`ID of the compaction whose summary receives this content.`}),content:R(()=>J).annotate({description:`One content block to append.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:"Metadata scoped to this chunk. Omission and `null` both mean absent."}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A content block appended to the retained summary of an in-progress
compaction. Agents send chunks only after an \`in_progress\` update and before
the terminal update for the same ID.`,identifier:`CompactionSummaryChunk`})),R(()=>E({compactionId:R(()=>Aa).annotate({description:`The Agent-owned ID of this compaction, unique within the session.`}),status:R(()=>ja).annotate({description:`Current lifecycle status.`}),summary:S(A([F(J).annotate({description:`Complete replacement user-displayable summary retained by the compaction.`}),y])),error:S(A([L.annotate({description:`Human-readable description of why the compaction failed.`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`Extensible metadata patch for this compaction.`}),y]))}).annotate({description:"**UNSTABLE**\n\nThis capability is not part of the spec yet, and may be removed or changed at any point.\n\nA context compaction upsert. The first update fixes the compaction's\ntimeline position. Later updates with the same ID patch that entity in place.\n\n`summary`, `error`, and `_meta` have patch semantics: omission leaves the\nstored value unchanged, `null` clears it, and a concrete value replaces it.\n`summary: []` also clears the retained summary. A non-empty summary is only\nvalid with `completed`; `error` is only valid with `failed`.",identifier:`CompactionUpdate`})),R(()=>E({configOptions:F(Oa).annotate({description:`The full set of configuration options and their current values.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Session configuration options have been updated.`,identifier:`ConfigOptionUpdate`})),R(()=>E({content:R(()=>J).annotate({description:`The actual content block.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Standard content block (text, images, resources).`,identifier:`Content`})),R(()=>E({messageId:R(()=>Gi).annotate({description:"A unique identifier for the message this chunk belongs to.\n\nAll chunks belonging to the same message share the same `messageId`.\nA change in `messageId` indicates a new message has started."}),content:R(()=>J).annotate({description:`A single item of content`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. This field is chunk-scoped.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A streamed item of message content.`,identifier:`ContentChunk`})),R(()=>E({changes:F(ia).annotate({description:`Structured file changes described by this diff.

Clients can use this field without parsing patch text to determine affected paths.`}),patch:S(A([oa,y]).annotate({description:`Renderable patch text for some or all of the structured changes.

Agents SHOULD provide patch text whenever feasible. Omitted or \`null\`
means no renderable patch text was provided.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"File changes produced by a tool call.\n\n`changes` is authoritative for affected absolute paths and operations.\n`patch` optionally carries renderable text for some or all of those changes\nand MUST be consistent with `changes`. Agents SHOULD provide `patch` whenever\nfeasible. Clients MUST handle diffs where `patch` is omitted or `null`.\n\nSee protocol docs: [Content](https://agentclientprotocol.com/protocol/v2/draft/tool-calls#content)",identifier:`Diff`})),R(()=>E({path:R(()=>K).annotate({description:`Absolute path for the operation.`})}).annotate({description:`Operation metadata for add, delete, and modify changes.`,identifier:`DiffPathChange`})),R(()=>E({oldPath:R(()=>K).annotate({description:`Absolute path before the operation.`}),path:R(()=>K).annotate({description:`Absolute path after the operation.`})}).annotate({description:`Operation metadata for move and copy changes.`,identifier:`DiffPathPairChange`})),R(()=>E({content:S(A([C(L,Vs).annotate({description:`The user-provided content, if any, as an object matching the requested schema.`}),y]))}).annotate({description:`The user accepted the elicitation and provided content.`,identifier:`ElicitationAcceptAction`})),R(()=>A([E({requestedSchema:R(()=>Qa).annotate({description:`A JSON Schema describing the form fields to present to the user.`}),sessionId:R(()=>q).annotate({description:`The session this elicitation is tied to.`}),toolCallId:S(A([na,y]).annotate({description:`Optional tool call within the session.

Optional. Omitted and \`null\` are equivalent and mean the elicitation is scoped to the
session without a specific tool call.`}))}).annotate({description:`Session-scoped elicitation, optionally tied to a specific tool call.

When \`tool_call_id\` is set, the elicitation is tied to a specific tool call.
This is useful when an agent receives an elicitation from an MCP server
during a tool call and needs to redirect it to the user.`}),E({requestedSchema:R(()=>Qa).annotate({description:`A JSON Schema describing the form fields to present to the user.`}),requestId:R(()=>za).annotate({description:`The request this elicitation is tied to.`})}).annotate({description:`Request-scoped elicitation, tied to a specific JSON-RPC request outside of a session
(e.g., during auth/configuration phases before any session is started).`})]).annotate({identifier:`ElicitationFormMode`})),R(()=>E({requestId:R(()=>za).annotate({description:`The request this elicitation is tied to.`})}).annotate({description:`Request-scoped elicitation, tied to a specific JSON-RPC request outside of a session
(e.g., during auth/configuration phases before any session is started).`,identifier:`ElicitationRequestScope`})),R(()=>E({sessionId:R(()=>q).annotate({description:`The session this elicitation is tied to.`}),toolCallId:S(A([na,y]).annotate({description:`Optional tool call within the session.

Optional. Omitted and \`null\` are equivalent and mean the elicitation is scoped to the
session without a specific tool call.`}))}).annotate({description:`Session-scoped elicitation, optionally tied to a specific tool call.

When \`tool_call_id\` is set, the elicitation is tied to a specific tool call.
This is useful when an agent receives an elicitation from an MCP server
during a tool call and needs to redirect it to the user.`,identifier:`ElicitationSessionScope`})),R(()=>A([E({elicitationId:R(()=>Pa).annotate({description:`The unique identifier for this elicitation.`}),url:L.annotate({description:`The URL to direct the user to.`,format:`uri`}),sessionId:R(()=>q).annotate({description:`The session this elicitation is tied to.`}),toolCallId:S(A([na,y]).annotate({description:`Optional tool call within the session.

Optional. Omitted and \`null\` are equivalent and mean the elicitation is scoped to the
session without a specific tool call.`}))}).annotate({description:`Session-scoped elicitation, optionally tied to a specific tool call.

When \`tool_call_id\` is set, the elicitation is tied to a specific tool call.
This is useful when an agent receives an elicitation from an MCP server
during a tool call and needs to redirect it to the user.`}),E({elicitationId:R(()=>Pa).annotate({description:`The unique identifier for this elicitation.`}),url:L.annotate({description:`The URL to direct the user to.`,format:`uri`}),requestId:R(()=>za).annotate({description:`The request this elicitation is tied to.`})}).annotate({description:`Request-scoped elicitation, tied to a specific JSON-RPC request outside of a session
(e.g., during auth/configuration phases before any session is started).`})]).annotate({identifier:`ElicitationUrlMode`})),R(()=>E({resource:R(()=>$i).annotate({description:`Embedded resource payload, either text or binary data.`}),annotations:S(A([qi,y]).annotate({description:`Optional annotations that help clients decide how to display or route this content.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`The contents of a resource, embedded into a prompt or tool call result.`,identifier:`EmbeddedResource`})),R(()=>E({stopReason:S(A([ea,y]).annotate({description:`Indicates why foreground work stopped.

Optional. Omitted or \`null\` both mean the agent is not reporting a stop reason.
Agents SHOULD include this when the idle transition ends foreground work.`})),usage:S(A([ta,y]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Token usage for completed foreground work.

Optional. Omitted or \`null\` both mean the agent is not reporting token
usage for this state update.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`The agent is ready to process a new prompt.`,identifier:`IdleStateUpdate`})),R(()=>E({data:L.annotate({description:`Base64-encoded media payload.`,contentEncoding:`base64`}),mimeType:R(()=>Ji).annotate({description:`MIME type describing the encoded media payload.`}),uri:S(A([L.annotate({description:`URI associated with this resource or media payload.`,format:`uri`}),y])),annotations:S(A([qi,y]).annotate({description:`Optional annotations that help clients decide how to display or route this content.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`An image provided to or from an LLM.`,identifier:`ImageContent`})),R(()=>E({title:S(A([L.annotate({description:`Optional title for the property.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),y])),description:S(A([L.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),y])),minimum:S(A([v.annotate({description:`Minimum value (inclusive).

Optional. Omitted and \`null\` are equivalent and mean there is no inclusive lower bound.`,format:`int64`}).check(M().annotate({expected:`an integer`})),y])),maximum:S(A([v.annotate({description:`Maximum value (inclusive).

Optional. Omitted and \`null\` are equivalent and mean there is no inclusive upper bound.`,format:`int64`}).check(M().annotate({expected:`an integer`})),y])),default:S(A([v.annotate({description:`Default value.

Optional. Omitted and \`null\` are equivalent and mean no default value is provided.`,format:`int64`}).check(M().annotate({expected:`an integer`})),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Schema for integer properties in an elicitation form.`,identifier:`IntegerPropertySchema`})),R(()=>E({name:L.annotate({description:`Human-readable name identifying this MCP server.`}),serverId:R(()=>eo).annotate({description:`Unique identifier for this MCP server, generated by the component providing it.

Providers MUST NOT reuse an ID for multiple ACP-transport MCP servers that are visible
on the same ACP connection.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

ACP transport configuration for MCP.

The MCP server is provided by an ACP component and communicates over the ACP channel
using \`mcp/connect\`, \`mcp/message\`, and \`mcp/disconnect\`.`,identifier:`McpServerAcp`})),R(()=>E({name:L.annotate({description:`Human-readable name identifying this MCP server.`}),url:L.annotate({description:`URL to the MCP server.`,format:`uri`}),headers:S(F(ps).annotate({description:`HTTP headers to set when making requests to the MCP server.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`HTTP transport configuration for MCP.`,identifier:`McpServerHttp`})),R(()=>E({name:L.annotate({description:`Human-readable name identifying this MCP server.`}),command:R(()=>K).annotate({description:`Absolute path to the MCP server executable.`}),args:S(F(L).annotate({description:`Command-line arguments to pass to the MCP server.`})),env:S(F(co).annotate({description:`Environment variables to set when launching the MCP server.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Stdio transport configuration for MCP.`,identifier:`McpServerStdio`})),R(()=>E({title:S(A([L.annotate({description:`Optional title for the property.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),y])),description:S(A([L.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),y])),minItems:S(A([v.annotate({description:`Minimum number of items to select.

Optional. Omitted and \`null\` are equivalent and mean there is no minimum selection count.`,format:`uint64`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),y])),maxItems:S(A([v.annotate({description:`Maximum number of items to select.

Optional. Omitted and \`null\` are equivalent and mean there is no maximum selection count.`,format:`uint64`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),y])),items:R(()=>Xa).annotate({description:`The items definition describing allowed values.`}),default:S(A([F(L).annotate({description:`Default selected values.

Optional. Omitted and \`null\` are equivalent and mean no default selections are provided.`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Schema for multi-select (array) properties in an elicitation form.`,identifier:`MultiSelectPropertySchema`})),R(()=>E({suggestionId:R(()=>di).annotate({description:`Unique identifier for accept/reject tracking.`}),uri:L.annotate({description:`The URI of the file to edit.`,format:`uri`}),edits:F(Po).annotate({description:`The text edits to apply. Must contain at least one edit.`}).check(Me(1).annotate({expected:`a value with a length of at least 1`})),cursorPosition:S(A([Mo,y]).annotate({description:`Optional suggested cursor position after applying edits.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A text edit suggestion.`,identifier:`NesEditSuggestion`})),R(()=>E({suggestionId:R(()=>di).annotate({description:`Unique identifier for accept/reject tracking.`}),uri:L.annotate({description:`The file to navigate to.`,format:`uri`}),position:R(()=>Mo).annotate({description:`The target position within the file.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A jump-to-location suggestion.`,identifier:`NesJumpSuggestion`})),R(()=>E({suggestionId:R(()=>di).annotate({description:`Unique identifier for accept/reject tracking.`}),uri:L.annotate({description:`The file URI containing the symbol.`,format:`uri`}),position:R(()=>Mo).annotate({description:`The position of the symbol to rename.`}),newName:L.annotate({description:`The new name for the symbol.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A rename symbol suggestion.`,identifier:`NesRenameSuggestion`})),R(()=>E({suggestionId:R(()=>di).annotate({description:`Unique identifier for accept/reject tracking.`}),uri:L.annotate({description:`The file URI to search within.`,format:`uri`}),search:L.annotate({description:`The text or pattern to find.`}),replace:L.annotate({description:`The replacement text.`}),isRegex:S(A([Qe.annotate({description:"Whether `search` is a regular expression. Defaults to `false`."}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A search-and-replace suggestion.`,identifier:`NesSearchAndReplaceSuggestion`})),R(()=>E({title:S(A([L.annotate({description:`Optional title for the property.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),y])),description:S(A([L.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),y])),minimum:S(A([v.annotate({description:`Minimum value (inclusive).

Optional. Omitted and \`null\` are equivalent and mean there is no inclusive lower bound.`,format:`double`}).check(ot().annotate({expected:`a finite number`})),y])),maximum:S(A([v.annotate({description:`Maximum value (inclusive).

Optional. Omitted and \`null\` are equivalent and mean there is no inclusive upper bound.`,format:`double`}).check(ot().annotate({expected:`a finite number`})),y])),default:S(A([v.annotate({description:`Default value.

Optional. Omitted and \`null\` are equivalent and mean no default value is provided.`,format:`double`}).check(ot().annotate({expected:`a finite number`})),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Schema for number (floating-point) properties in an elicitation form.`,identifier:`NumberPropertySchema`})),R(()=>E({planId:R(()=>ma).annotate({description:`The plan ID to update.`}),uri:L.annotate({description:`The URI of the file containing the plan.`,format:`uri`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A plan represented by a file URI.`,identifier:`PlanFile`})),R(()=>E({planId:R(()=>ma).annotate({description:`The plan ID to update.`}),entries:F(_a).annotate({description:`The list of tasks to be accomplished.

When updating an item-based plan, the agent must send a complete list of all entries
with their current status. The client replaces that plan with each update.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A plan represented as structured entries.`,identifier:`PlanItems`})),R(()=>E({planId:R(()=>ma).annotate({description:`The plan ID to update.`}),content:L.annotate({description:`Markdown content for the plan.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A plan represented as raw markdown content.`,identifier:`PlanMarkdown`})),R(()=>E({planId:R(()=>ma).annotate({description:`The plan ID to remove.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Removal notice for a plan identified by ID.`,identifier:`PlanRemoved`})),R(()=>E({plan:R(()=>va).annotate({description:`The updated plan content.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A content update for a plan identified by ID.`,identifier:`PlanUpdate`})),R(()=>E({method:L.annotate({description:`The notification method name.`}),params:S(A([A([R(()=>Uo).annotate({title:`CancelRequestNotification`,description:`Cancels an ongoing request.

This is a notification sent by the side that sent a request to cancel that request.

Upon receiving this notification, the receiver:

1. MAY cancel the corresponding request activity and all nested activities
2. MAY send any pending notifications.
3. MUST send one of these responses for the original request:
  - Valid response with appropriate data (partial results or cancellation marker)
  - Error response with code \`-32800\` (Cancelled)

See protocol docs: [Cancellation](https://agentclientprotocol.com/protocol/v2/draft/cancellation)`})]).annotate({description:`General protocol-level notifications that all sides are expected to
implement.

Notifications whose methods start with '$/' are messages which
are protocol implementation dependent and might not be implementable in all
clients or agents. For example if the implementation uses a single threaded
synchronous programming language then there is little it can do to react to
a \`$/cancel_request\` notification. If an agent or client receives
notifications starting with '$/' it is free to ignore the notification.

Notifications do not expect a response.`}),y]).annotate({description:`Method-specific notification parameters.`}))}).annotate({description:`A JSON-RPC notification object.`,identifier:`ProtocolLevelNotification`})),R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Inclusive replay cursor requesting replay from the start of the conversation.`,identifier:`ReplayFromStart`})),R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Foreground work is blocked on user action.`,identifier:`RequiresActionStateUpdate`})),R(()=>E({name:L.annotate({description:`Human-readable name shown for this protocol object.`}),uri:L.annotate({description:`URI associated with this resource or media payload.`,format:`uri`}),title:S(A([L.annotate({description:`Optional display title for end-user UI.`}),y])),description:S(A([L.annotate({description:`Optional human-readable details shown with this protocol object.`}),y])),icons:S(A([F(Xi).annotate({description:`Optional set of sized icons that the client can display in a user interface.`}),y])),mimeType:S(A([Ji,y]).annotate({description:`MIME type describing the encoded media payload.`})),size:S(A([v.annotate({description:`Optional size of the linked resource in bytes, if known.`,format:`int64`}).check(M().annotate({expected:`an integer`})),y])),annotations:S(A([qi,y]).annotate({description:`Optional annotations that help clients decide how to display or route this content.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A resource that the server is capable of reading, included in a prompt or tool call result.`,identifier:`ResourceLink`})),R(()=>E({_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Foreground work is in progress.`,identifier:`RunningStateUpdate`})),R(()=>E({optionId:R(()=>Ha).annotate({description:`The ID of the option the user selected.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`The user selected one of the provided options.`,identifier:`SelectedPermissionOutcome`})),R(()=>E({currentValue:Qe.annotate({description:`The current value of the boolean option.`})}).annotate({description:`A boolean on/off toggle session configuration option payload.`,identifier:`SessionConfigBoolean`})),R(()=>E({currentValue:R(()=>Ca).annotate({description:`The currently selected value.`}),options:R(()=>Da).annotate({description:`The set of selectable options.`})}).annotate({description:`A single-value selector (dropdown) session configuration option payload.`,identifier:`SessionConfigSelect`})),R(()=>E({title:S(A([L.annotate({description:`Human-readable title for the session. Set to null to clear.`}),y])),updatedAt:S(A([L.annotate({description:`RFC 3339 timestamp of last activity. Set to null to clear.`,format:`date-time`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted means no metadata update; \`null\` is an
explicit clear signal. Implementations MUST NOT make assumptions about values at these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Update to session metadata. All fields are optional to support partial updates.

Agents send this notification to update session information like title or custom metadata.
This allows clients to display dynamic session names and track session state changes.

Omitted fields leave the existing session info unchanged. \`null\` clears the
corresponding value.`,identifier:`SessionInfoUpdate`})),R(()=>A([E({state:d(`running`),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Foreground work is in progress.`}),E({state:d(`idle`),stopReason:S(A([ea,y]).annotate({description:`Indicates why foreground work stopped.

Optional. Omitted or \`null\` both mean the agent is not reporting a stop reason.
Agents SHOULD include this when the idle transition ends foreground work.`})),usage:S(A([ta,y]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Token usage for completed foreground work.

Optional. Omitted or \`null\` both mean the agent is not reporting token
usage for this state update.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`The agent is ready to process a new prompt.`}),E({state:d(`requires_action`),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Foreground work is blocked on user action.`}),T(E({state:L.annotate({description:`Custom or future session state.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(p(new globalThis.RegExp(`^(?!(?:\\x72unning|\\x69dle|\\x72equires_action)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x72unning|\\x69dle|\\x72equires_action)$)[\\s\\S]*$`}))}),[C(L,b.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future session state.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]).annotate({description:"The state of the agent's foreground work has changed.\n\nBackground activity can continue and emit other `session/update` notifications\nwhile `idle`. Those notifications do not change this state.",identifier:`StateUpdate`})),R(()=>E({enum:F(L).annotate({description:`Allowed enum values. Must contain at least one value.`}).check(Me(1).annotate({expected:`a value with a length of at least 1`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`String item schema for multi-select enum properties.`,identifier:`StringMultiSelectItems`})),R(()=>E({title:S(A([L.annotate({description:`Optional title for the property.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),y])),description:S(A([L.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),y])),minLength:S(A([v.annotate({description:`Minimum string length.

Optional. Omitted and \`null\` are equivalent and mean there is no minimum length constraint.`,format:`uint32`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),y])),maxLength:S(A([v.annotate({description:`Maximum string length.

Optional. Omitted and \`null\` are equivalent and mean there is no maximum length constraint.`,format:`uint32`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),y])),pattern:S(A([L.annotate({description:`Pattern the string must match.

Optional. Omitted and \`null\` are equivalent and mean there is no pattern constraint.`,format:`regex`}),y])),format:S(A([qa,y]).annotate({description:`String format.

Optional. Omitted and \`null\` are equivalent and mean there is no format constraint.`})),default:S(A([L.annotate({description:`Default value.

Optional. Omitted and \`null\` are equivalent and mean no default value is provided.`}),y])),enum:S(A([F(L).annotate({description:"Enum values for untitled single-select enums.\nMust contain at least one value when present.\nOptional. Omitted and `null` are equivalent and mean no untitled single-select choices are\ndeclared by `enum`."}).check(Me(1).annotate({expected:`a value with a length of at least 1`})),y])),oneOf:S(A([F(Ja).annotate({description:"Titled enum options for titled single-select enums.\nMust contain at least one option when present.\nOptional. Omitted and `null` are equivalent and mean no titled single-select choices are\ndeclared by `oneOf`."}).check(Me(1).annotate({expected:`a value with a length of at least 1`})),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:'Schema for string properties in an elicitation form.\n\nWhen `enum` or `oneOf` is set, this represents a single-select enum\nwith `"type": "string"`.',identifier:`StringPropertySchema`})),R(()=>E({terminalId:R(()=>sa).annotate({description:`The ID of the terminal to display.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. This metadata is scoped to the content reference. Omitted
and \`null\` are equivalent and mean no item metadata was provided.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"A display-only reference to an agent-owned terminal.\n\nTerminal state and output are delivered separately through\n[`TerminalUpdate`] and [`TerminalOutputChunk`].",identifier:`Terminal`})),R(()=>E({terminalId:R(()=>sa).annotate({description:`The terminal receiving these bytes.`}),data:L.annotate({description:`Independently base64-encoded terminal output bytes.`,contentEncoding:`base64`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. This field is chunk-scoped. Omitted and \`null\` are
equivalent and mean no chunk metadata was provided.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`A chunk of bytes appended to an agent-owned terminal's output.`,identifier:`TerminalOutputChunk`})),R(()=>E({terminalId:R(()=>sa).annotate({description:`Unique identifier for this terminal within the session.`}),command:S(A([L.annotate({description:`The command being run.`}),y])),cwd:S(A([K,y]).annotate({description:`The absolute working directory of the command.`})),output:S(A([fa,y]).annotate({description:`An authoritative replacement snapshot of terminal output bytes.`})),exitStatus:S(A([pa,y]).annotate({description:`Exit information. A concrete object marks the terminal as exited.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted means no metadata update; \`null\` is an
explicit clear signal. Implementations MUST NOT make assumptions about values at these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`An upsert for the stored state of an agent-owned terminal.

Only [\`TerminalUpdate::terminal_id\`] is required. Other fields have patch
semantics: omitted fields leave the stored value unchanged, \`null\` clears
it, and concrete values replace it. When the terminal ID is new, omitted
fields start unknown.`,identifier:`TerminalUpdate`})),R(()=>E({hint:L.annotate({description:`A hint to display when the input hasn't been provided yet`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`All text that was typed after the command name is provided as input.`,identifier:`TextCommandInput`})),R(()=>E({text:L.annotate({description:`Text payload carried by this content block.`}),annotations:S(A([qi,y]).annotate({description:`Optional annotations that help clients decide how to display or route this content.`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Text provided to or from an LLM.`,identifier:`TextContent`})),R(()=>E({toolCallId:R(()=>na).annotate({description:`The ID of the tool call this content belongs to.`}),content:R(()=>ca).annotate({description:`A single item of content produced by the tool call.`}),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. This field is chunk-scoped.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"A streamed item of tool-call content.\n\nTool-call content chunks append one [`ToolCallContent`] item to the current\ncontent for the matching [`ToolCallId`]. Agents can use\n[`ToolCallUpdate::content`] when they need to replace the whole content\ncollection instead.",identifier:`ToolCallContentChunk`})),R(()=>E({toolCall:R(()=>Ba).annotate({description:`Details about the tool call requiring permission.`})}).annotate({description:`Permission request details for a tool call.`,identifier:`ToolCallPermissionSubject`})),R(()=>E({used:v.annotate({description:`Tokens currently in context.`,format:`uint64`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),size:v.annotate({description:`Total context window size in tokens.`,format:`uint64`}).check(M().annotate({expected:`an integer`})).check(k(0).annotate({expected:`a value greater than or equal to 0`})),cost:S(A([ka,y]).annotate({description:`Cumulative session cost (optional).`})),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:`Context window and cost update for a session.`,identifier:`UsageUpdate`})),R(()=>E({messageId:R(()=>Gi).annotate({description:`A unique identifier for the message.`}),content:S(A([F(J).annotate({description:`Complete replacement content for this message.`}),y])),_meta:S(A([C(L,b.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. Omitted means no metadata update; \`null\` is an explicit clear signal.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`}),y]))}).annotate({description:"A user message upsert.\n\nOnly [`UserMessage::message_id`] is required. `content` has patch semantics:\nan omitted field leaves existing message content unchanged, `null` clears the\nvalue, and a concrete array replaces the previous value. For a new\n`messageId`, omitted fields use client defaults. `content` is replaced as a\nwhole array; send `[]` or `null` to clear it.\n\nMessage updates and chunks are applied in the order they are received. When\na `user_message` update includes `content`, that array replaces any content\npreviously accumulated for the message, including content from earlier\nchunks. Later chunks with the same `messageId` append to the current\ncontent.",identifier:`UserMessage`}));const X={initialize:`initialize`,auth_login:`auth/login`,providers_list:`providers/list`,providers_set:`providers/set`,providers_disable:`providers/disable`,session_new:`session/new`,session_set_config_option:`session/set_config_option`,session_prompt:`session/prompt`,session_cancel:`session/cancel`,mcp_message:`mcp/message`,session_list:`session/list`,session_delete:`session/delete`,session_fork:`session/fork`,session_resume:`session/resume`,session_close:`session/close`,auth_logout:`auth/logout`,nes_start:`nes/start`,nes_suggest:`nes/suggest`,nes_accept:`nes/accept`,nes_reject:`nes/reject`,nes_close:`nes/close`,document_did_open:`document/didOpen`,document_did_change:`document/didChange`,document_did_close:`document/didClose`,document_did_save:`document/didSave`,document_did_focus:`document/didFocus`},Z={session_request_permission:`session/request_permission`,session_update:`session/update`,mcp_connect:`mcp/connect`,mcp_message:`mcp/message`,mcp_disconnect:`mcp/disconnect`,elicitation_create:`elicitation/create`,elicitation_complete:`elicitation/complete`},Gs=oe(Y),Ks=oe(zn),callRpc=(e,t)=>t.pipe(s(Gs,t=>kt(W.fromProtocolError(t,{method:e}))),Be({RpcClientError:t=>kt(t.reason._tag===`RpcClientDefect`&&Ks(t.reason.cause)?t.reason.cause:new G({operation:`call-rpc`,method:e,cause:t}))})),isolateNotificationHandler=e=>e.pipe(ie(e=>zt(e)?Ae(`ACP notification handler failed`,e):N)),qs=Nt(function*(e,t,n,...r){return e?yield*e(t,...r).pipe(_e(e=>Ae(`ACP request handler failed for '${n}'`,e)),fe(e=>W.fromCoreHandlerError(e,n).toProtocolError())):yield*kt(W.methodNotFound(n).toProtocolError())});function decodeExtRequestRegistration(e,t,n){return(r,i)=>a(t)(r).pipe(fe(t=>W.invalidExtensionPayload(e,t)),I(e=>n(e,i)))}function decodeExtNotificationRegistration(e,t,n){return r=>a(t)(r).pipe(fe(t=>Fn.fromSchemaError(`decode-notification-payload`,e,t)),I(e=>n(e)))}new TextEncoder,A([v,L]),F(wt);const Js=oe(zn);function acpRequestIdentity(e){let t=`$t3:jsonrpc:`;return typeof e==`number`?`${t}number:${e}`:e.startsWith(t)?`${t}string:${e}`:e}const Ys=qe(`effect-acp/protocol/AcpOutgoingQueued`,{defaultValue:()=>void 0}),Xs=S(m(F(T(E({type:L}),[C(L,b)])))),Zs=a(A([E({...Na.fields,update:E({sessionUpdate:d(`state_update`),state:d(`idle`),stopReason:S(m(ea)),usage:S(m(ta)),error:S(m(Y)),background:Xs,_meta:Na.fields._meta})}),E({...Na.fields,update:E({sessionUpdate:d(`state_update`),state:Ce([`running`,`requires_action`]),background:Xs,_meta:Na.fields._meta})}),E({...Er.fields,update:E({...Ur.fields,sessionUpdate:Ce([`tool_call`,`tool_call_update`]),command_result:b})}),Na,Er])),Qs=a(Fa),$s=Pn(),makeStrictNdJsonRpcParser=()=>{let e=Mn().makeUnsafe(),t=new TextDecoder,n=``,decodeLine=t=>e.decode(t).map(e=>({message:normalizeAcpJsonRpcError(e),lineLength:t.length}));return{decode:e=>{let r=typeof e==`string`?e:t.decode(e,{stream:!0}),i=r.lastIndexOf(`
`);if(i===-1)return n+=r,[];let a=(n+r.slice(0,i)).split(`
`);return n=r.slice(i+1),a.flatMap(e=>e.trim()===``?[]:decodeLine(e))},end:()=>{let e=n+t.decode();n=``;try{return e.trim()===``?[]:decodeLine(e)}catch{return[]}},encode:t=>{let n=e.encode(t);if(n===void 0)return;let r=typeof n==`string`?n:new TextDecoder().decode(n);return r.includes(`"_tag":"Cause"`)?`${JSON.stringify(normalizeOutgoingFrame(JSON.parse(r)))}\n`:`${r}\n`}}},ec=oe(E({error:st(`Cause`,{data:F(wt)})})),tc=oe(st(`Fail`,{error:Y})),nc=oe(st(`Interrupt`,{}));function normalizeOutgoingFrame(e){if(Array.isArray(e))return e.map(normalizeOutgoingFrame);if(!ec(e))return e;let t=e.error.data.filter(e=>!nc(e)),[n]=t,r=t.length===1&&tc(n)?n.error:W.internalError().toProtocolError();return{...e,error:{code:r.code,message:r.message,...r.data===void 0?{}:{data:r.data}}}}const decodeFailureDiagnostics=e=>({operation:e.operation,...e.method===void 0?{}:{method:e.method},...e.requestId===void 0?{}:{requestId:e.requestId},...e.issueCount===void 0?{}:{issueCount:e.issueCount},...e.issueKinds===void 0?{}:{issueKinds:e.issueKinds},...e.maximumPathDepth===void 0?{}:{maximumPathDepth:e.maximumPathDepth},...e.issueSummary===void 0?{}:{issueSummary:e.issueSummary}}),rc=Ue(Ve(E({jsonrpc:d(`2.0`),method:L,params:wt}))),ic=2**30,isEffectRpcRequestId=e=>typeof e==`number`&&Number.isSafeInteger(e);function normalizeAcpJsonRpcError(e){if(e._tag!==`Exit`||e.exit._tag!==`Failure`)return e;let[t]=e.exit.cause;return e.exit.cause.length!==1||t?._tag!==`Die`||!oc(t.defect)?e:{...e,exit:{_tag:`Failure`,cause:[{_tag:`Fail`,error:t.defect}]}}}const ac=D(`makeAcpPatchedProtocol`)(function*(e){let t=makeStrictNdJsonRpcParser(),n=yield*dn(),r=yield*dn(),a=yield*dn(),s=0;yield*Bt(()=>mn(a));let c=yield*dn(),d=yield*dn(),f=yield*B({intentionalEnd:!1,outstandingAcknowledgements:/* @__PURE__ */ new Set}),ee=yield*B(1),p=/* @__PURE__ */ new Set,te=yield*B(!1),ne=yield*xe(),m=yield*B(/* @__PURE__ */ new Map),h=H(te).pipe(I(e=>e?Rt(ne):N)),logProtocol=t=>t.direction===`incoming`&&!e.logIncoming||t.direction===`outgoing`&&!e.logOutgoing?N:e.logger?.(t)??ve(`ACP protocol event`).pipe(ze({event:t})),re=D(`offerOutgoing`)(function*(n){if(n._tag===`Interrupt`)return;yield*h,yield*logProtocol({direction:`outgoing`,stage:`decoded`,payload:n});let r=n._tag===`Request`?n.tag:void 0,a=n._tag===`Request`?n.id:`requestId`in n?n.requestId:void 0,o=a===``?void 0:a,s=yield*ct({try:()=>t.encode(n),catch:e=>Fn.fromEncodingError(r,o,e)});if(s){yield*logProtocol({direction:`outgoing`,stage:`raw`,payload:typeof s==`string`?s:new TextDecoder().decode(s)}),yield*h;let t=n._tag===`Exit`?yield*xe():void 0,r=yield*yn(f,e=>e.terminalError===void 0?t===void 0?[void 0,e]:[void 0,{...e,outstandingAcknowledgements:new Set(e.outstandingAcknowledgements).add(t)}]:[e.terminalError,e]);if(r!==void 0)return yield*r;e.testHooks?.onOutgoingWriteAdmitted!==void 0&&(yield*e.testHooks.onOutgoingWriteAdmitted()),yield*z(d,{payload:s,...t===void 0?{}:{acknowledgement:t}}).pipe(fe(e=>new G({detail:`Failed to queue an outgoing ACP message`,cause:e})),jt(e=>e,()=>new G({detail:`The ACP output queue was closed before accepting a message`,cause:`Output queue closed`})),Tt(e=>t===void 0?N:_n(f,e=>{let n=new Set(e.outstandingAcknowledgements);return n.delete(t),{...e,outstandingAcknowledgements:n}}).pipe(u(Re(t,e)),i)));let a=yield*Ys;a!==void 0&&(yield*ue(a,void 0)),t!==void 0&&(yield*Rt(t)),n._tag===`Exit`&&e.onOutgoingResponse!==void 0&&(yield*e.onOutgoingResponse(acpRequestIdentity(n.requestId)))}}),resolveExtPending=(e,t)=>yn(m,n=>{let r=acpRequestIdentity(e),i=n.get(r);if(!i)return[N,n];let a=new Map(n);return a.delete(r),[t(i),a]}).pipe(lt),removeExtPending=e=>_n(m,t=>{let n=acpRequestIdentity(e);if(!t.has(n))return t;let r=new Map(t);return r.delete(n),r}),completeExtPendingFailure=(e,t)=>resolveExtPending(e,({deferred:e})=>Re(e,t)),completeExtPendingSuccess=(e,t)=>resolveExtPending(e,({deferred:e})=>ue(e,t)),failAllExtPending=e=>vn(m,/* @__PURE__ */ new Map).pipe(I(t=>et([...t.values()],({deferred:t})=>Re(t,e),{discard:!0}))),bufferRawNotification=(e,t)=>x(()=>{if(pn(a,{notification:e,lineLength:t}))for(s+=t;gn(a)>32||gn(a)>1&&s>16777216;){let e=fn(a);if(e===void 0||ae(e))break;s-=e.value.lineLength}}),dispatchNotification=(t,n)=>bufferRawNotification(t,n).pipe(u(e.onNotification?isolateNotificationHandler(e.onNotification(t)):N),i),emitClientProtocolError=e=>z(r,{_tag:`ClientProtocolError`,error:new RpcClientError({reason:new RpcClientDefect({message:`ACP protocol terminated.`,cause:e})})}).pipe(i),ie=D(`preferProcessExit`)(function*(t){return e.terminationError?yield*e.terminationError.pipe(Xe(`250 millis`),Ct(Le,Le.defaultValue()),w(Ft(()=>t))):t}),handleTermination=t=>yn(te,n=>n?[N,!0]:[j(function*(){yield*z(c,0),yield*mn(a);let n=yield*t;yield*Re(ne,n),yield*failAllExtPending(n),yield*emitClientProtocolError(n),e.onTermination&&(yield*e.onTermination(n))}),!0]).pipe(lt),respondWithSuccess=(e,t)=>re({_tag:`Exit`,requestId:e,exit:{_tag:`Success`,value:t}}),respondWithError=(e,t)=>re({_tag:`Exit`,requestId:e,exit:{_tag:`Failure`,cause:[{_tag:`Fail`,error:t.toProtocolError()}]}}),handleExtRequest=t=>e.onExtRequest?e.onExtRequest(t.tag,t.payload,{requestId:acpRequestIdentity(t.id),method:t.tag}).pipe(Ee({onFailure:e=>{let n=zt(e)?ce():Pt(e);return ft(n)?respondWithError(t.id,W.fromExtensionHandlerError(n.value,t.tag)):Ae(`ACP extension request handler failed for '${t.tag}'`,e).pipe(u(respondWithError(t.id,W.internalError(`ACP extension request handler failed for method '${t.tag}'`,void 0,{method:t.tag,operation:`handle-extension-request`,cause:Ut(e)}))))},onSuccess:e=>respondWithSuccess(t.id,e)})):respondWithError(t.id,W.methodNotFound(t.tag)),dropUndecodableNotification=(t,n)=>r=>{let i=Fn.fromSchemaError(`decode-notification-payload`,t,r),a=decodeFailureDiagnostics(i),o=`${t}\n${i.issueSummary}`,s=!p.has(o);return p.add(o),logProtocol({direction:`incoming`,stage:`decode_failed`,payload:a}).pipe(u(s?He(`Dropped an ACP notification that failed to decode`).pipe(ze(a)):N),u(e.onUndecodableNotification?isolateNotificationHandler(e.onUndecodableNotification(t,n)):N))},handleRequestEncoded=(t,r)=>{if(t.id===``){if(t.tag===Z.session_update)return Zs(t.payload).pipe(at({onFailure:dropUndecodableNotification(Z.session_update,t.payload),onSuccess:t=>dispatchNotification({_tag:`SessionUpdate`,method:Z.session_update,params:e.transformSessionUpdate?.(t)??t},r)}));if(t.tag===Z.elicitation_complete||t.tag===`session/elicitation/complete`){let e=t.tag;return Qs(t.payload).pipe(at({onFailure:dropUndecodableNotification(e,t.payload),onSuccess:t=>dispatchNotification({_tag:`ElicitationComplete`,method:e,params:t},r)}))}return dispatchNotification({_tag:`ExtNotification`,method:t.tag,params:t.payload},r)}let a=e.onIncomingRequest?.(acpRequestIdentity(t.id),t.tag,t.payload)??N;return e.serverRequestMethods.has(t.tag)?a.pipe(u(z(n,t)),i):a.pipe(u(handleExtRequest(t)),Be({AcpProtocolParseError:e=>He(e).pipe(ze({method:t.tag,requestId:t.id,operation:e.operation}),u(respondWithError(t.id,W.fromExtensionResponseEncodingError(t.tag,t.id,e))))}),i)},forwardToRpcClient=e=>isEffectRpcRequestId(e.requestId)?z(r,e).pipe(i):N,handleExitEncoded=e=>H(m).pipe(I(t=>{let n=t.get(acpRequestIdentity(e.requestId));if(!n)return forwardToRpcClient(e);if(e.exit._tag===`Success`)return completeExtPendingSuccess(e.requestId,e.exit.value);let r=e.exit.cause.find(e=>e._tag===`Fail`);return r&&oc(r.error)?completeExtPendingFailure(e.requestId,W.fromProtocolError(r.error,{method:n.method,requestId:e.requestId,cause:e.exit.cause})):completeExtPendingFailure(e.requestId,W.fromExtensionResponseFailure(n.method,e.requestId,e.exit.cause))})),routeDecodedMessage=({message:e,lineLength:t})=>{switch(e._tag){case`Request`:return handleRequestEncoded(e,t);case`Exit`:return handleExitEncoded(e);case`Chunk`:return H(m).pipe(I(t=>{let n=t.get(acpRequestIdentity(e.requestId));return n?completeExtPendingFailure(e.requestId,W.unsupportedStreamingResponse(n.method,e.requestId)):forwardToRpcClient(e)}));case`Defect`:case`ClientProtocolError`:case`Pong`:return z(r,e).pipe(i);case`Ack`:case`Interrupt`:case`Ping`:case`Eof`:return z(n,e).pipe(i)}};yield*e.stdio.stdin.pipe(Wt(n=>(e.logIncoming?logProtocol({direction:`incoming`,stage:`raw`,payload:typeof n==`string`?n:new TextDecoder().decode(n)}):N).pipe(I(()=>ct({try:()=>t.decode(n),catch:e=>new Fn({operation:`decode-wire-message`,cause:e})})),We(t=>e.logIncoming?logProtocol({direction:`incoming`,stage:`decoded`,payload:t.map(({message:e})=>e)}):N),me(`AcpProtocolParseError`,e=>logProtocol({direction:`incoming`,stage:`decode_failed`,payload:decodeFailureDiagnostics(e)})),I(e=>et(e,routeDecodedMessage,{discard:!0})))),u(g(()=>et(t.end(),routeDecodedMessage,{discard:!0}))),Ee({onFailure:e=>{let t=Pt(e),n=ft(t)?t.value:Ut(e),r=Js(n)?n:new G({operation:`read-input-stream`,cause:n});return handleTermination(ft(t)&&!Js(t.value)?ie(r):Ht(r))},onSuccess:()=>handleTermination(ie(new In({})))}),Ie);let failOutgoingWrites=e=>yn(f,t=>{let n=t.terminalError??e;return[[n,t.outstandingAcknowledgements],{...t,terminalError:n,outstandingAcknowledgements:/* @__PURE__ */ new Set}]}).pipe(I(e=>et(e[1],t=>Re(t,e[0]),{concurrency:`unbounded`,discard:!0})),u(hn(d,e)),i),completeOutgoingWrites=()=>yn(f,e=>[e.outstandingAcknowledgements,{...e,outstandingAcknowledgements:/* @__PURE__ */ new Set}]).pipe(I(e=>et(e,e=>ue(e,void 0),{concurrency:`unbounded`,discard:!0})),i),acknowledgeOutgoingWrite=e=>_n(f,t=>{let n=new Set(t.outstandingAcknowledgements);return n.delete(e),{...t,outstandingAcknowledgements:n}}).pipe(u(ue(e,void 0)),i);yield*Xt(d).pipe(sn(e=>{let t=e.acknowledgement,n=t===void 0?nn:Gt(acknowledgeOutgoingWrite(t)).pipe(en);return Qt(e.payload).pipe(cn(n))}),Yt(e.stdio.stdout()),Et(t=>pe(t,{onFailure:e=>{let t=new G({detail:l(e)?`The ACP output writer was interrupted while closing`:`Failed to write an outgoing ACP message`,cause:e});return failOutgoingWrites(t).pipe(u(l(e)?N:handleTermination(ie(t))))},onSuccess:()=>H(f).pipe(I(t=>(t.intentionalEnd?completeOutgoingWrites():(()=>{let e=new G({detail:`ACP output writer ended before the protocol closed`,cause:`Output writer ended`});return failOutgoingWrites(e).pipe(u(handleTermination(ie(e))))})()).pipe(u(e.testHooks?.onOutgoingWriterExit===void 0?N:e.testHooks.onOutgoingWriterExit({intentionalEnd:t.intentionalEnd})))))})),Ie);let oe=An.of({run:Nt(function*(e,t){return yield*Xt(r).pipe(Wt(e=>t(e)),Lt)}),send:Nt(function*(e,t){return yield*re(t).pipe(fe(e=>new RpcClientError({reason:new RpcClientDefect({message:`Failed to send ACP protocol message.`,cause:e})})))}),supportsAck:!0,supportsTransferables:!1,codecFor:$s.codecFor}),se=Nn.of({run:Nt(function*(e){return yield*Xt(n).pipe(Wt(t=>e(0,t)),Lt)}),disconnects:c,send:Nt(function*(t,n){return yield*re(n).pipe(Tt(t=>n._tag===`Exit`&&e.onOutgoingResponseFailure!==void 0?e.onOutgoingResponseFailure(acpRequestIdentity(n.requestId),t):N),Dt)}),end:D(`RpcServer.Protocol.end`)(function(e){return _n(f,e=>({...e,intentionalEnd:!0})).pipe(u(mn(d)))}),clientIds:Ht(/* @__PURE__ */ new Set([0])),initialMessage:o,supportsAck:!0,supportsTransferables:!1,codecFor:$s.codecFor,supportsSpanPropagation:!0,supportsNotifications:!0}),_=D(`sendNotification`)(function*(e,t){yield*h,yield*logProtocol({direction:`outgoing`,stage:`decoded`,payload:{_tag:`Notification`,tag:e,payload:t}});let n=rc({jsonrpc:`2.0`,method:e,params:t});if(ae(n))return yield*Fn.fromEncodingError(e,void 0,Ut(n.cause));let r=`${n.value}\n`;yield*logProtocol({direction:`outgoing`,stage:`raw`,payload:r}),yield*h,yield*z(d,{payload:r}).pipe(fe(e=>new G({detail:`Failed to queue an outgoing ACP notification`,cause:e})),jt(e=>e,()=>new G({detail:`The ACP output queue was closed before accepting a notification`,cause:`Output queue closed`})))});return{clientProtocol:oe,serverProtocol:se,get incoming(){return Kt(Ht(un(a).pipe(w(({notification:e,lineLength:t})=>(s-=t,[e])))))},request:D(`sendRequest`)(function*(e,t){yield*h;let n=yield*yn(ee,e=>[e,e+1]),r=yield*xe();return yield*_n(m,t=>new Map(t).set(acpRequestIdentity(n),{deferred:r,method:e})),yield*re({_tag:`Request`,id:n,tag:e,payload:t,headers:[]}).pipe(Tt(()=>removeExtPending(n))),yield*Rt(r).pipe(O(()=>removeExtPending(n)))}),notify:_}}),oc=oe(Y),Q={authenticate:`authenticate`,logout:`logout`,session_load:`session/load`,session_set_model:`session/set_model`,session_set_mode:`session/set_mode`},$={session_elicitation:`session/elicitation`,unstable_session_elicitation:`_session/elicitation`,session_elicitation_complete:`session/elicitation/complete`,fs_read_text_file:`fs/read_text_file`,fs_write_text_file:`fs/write_text_file`,terminal_create:`terminal/create`,terminal_output:`terminal/output`,terminal_release:`terminal/release`,terminal_wait_for_exit:`terminal/wait_for_exit`,terminal_kill:`terminal/kill`},sc=U(X.initialize,{payload:ss,success:uo,error:Y}),cc=U(X.auth_login,{payload:cs,success:fo,error:Y}),lc=U(X.auth_logout,{payload:fs,success:bo,error:Y}),uc=U(X.session_new,{payload:hs,success:xo,error:Y}),dc=U(X.session_list,{payload:gs,success:wo,error:Y}),fc=U(X.session_fork,{payload:vs,success:Eo,error:Y}),pc=U(X.session_resume,{payload:bs,success:Do,error:Y}),mc=U(X.session_close,{payload:xs,success:Oo,error:Y}),hc=U(X.session_delete,{payload:_s,success:To,error:Y}),gc=U(X.providers_list,{payload:ls,success:_o,error:Y}),_c=U(X.providers_set,{payload:us,success:vo,error:Y}),vc=U(X.providers_disable,{payload:ds,success:yo,error:Y}),yc=U(X.session_prompt,{payload:Cs,success:Ao,error:Y}),bc=U(X.session_set_config_option,{payload:Ss,success:ko,error:Y}),xc=U(Z.session_request_permission,{payload:Ga,success:Bs,error:Y}),Sc=U(Z.elicitation_create,{payload:$a,success:Hs,error:Y});En(sc,cc,lc,uc,dc,fc,pc,mc,hc,gc,_c,vc,yc,bc);const Cc=U(X.initialize,{payload:wt,success:A([uo,Fr]),error:Y}),wc=U(Q.authenticate,{payload:Yn,success:Qn,error:cr}),Tc=U(Q.logout,{payload:xr,success:Rr,error:cr}),Ec=U(X.session_new,{payload:A([hs,jr]),success:A([E({...Ir.fields,models:S(m($n))}),xo]),error:Y}),Dc=U(Q.session_load,{payload:nr,success:E({...Hn.fields,models:S(m($n))}),error:cr}),Oc=U(X.session_list,{payload:A([gs,lr]),success:A([dr,wo]),error:Y}),kc=U(X.session_fork,{payload:A([vs,qn]),success:A([E({...Zn.fields,models:S(m($n))}),Eo]),error:Y}),Ac=U(X.session_resume,{payload:A([bs,Pr]),success:A([E({...Ar.fields,models:S(m($n))}),Do]),error:Y}),jc=U(X.session_close,{payload:A([xs,rr]),success:A([Oo,qr]),error:Y}),Mc=U(X.session_delete,{payload:_s,success:To,error:Y}),Nc=U(X.providers_list,{payload:ls,success:_o,error:Y}),Pc=U(X.providers_set,{payload:us,success:vo,error:Y}),Fc=U(X.providers_disable,{payload:ds,success:yo,error:Y}),Ic=U(X.session_prompt,{payload:A([Cs,Or]),success:A([hr,E({stopReason:gr}),Ao]),error:Y}),Lc=U(X.session_set_config_option,{payload:A([Ss,wr]),success:A([pr,ko]),error:Y}),Rc=U(Q.session_set_model,{payload:tr,success:Kn,error:cr}),zc=U(Q.session_set_mode,{payload:Hr,success:Kr,error:cr}),Bc=En(Cc,Rc,zc,cc,wc,lc,Tc,Ec,Dc,Oc,kc,Ac,jc,Mc,Nc,Pc,Fc,Ic,Lc),Vc=U(Z.session_request_permission,{payload:A([Ga,br]),success:A([Bs,Sr]),error:Y}),Hc=U(Z.elicitation_create,{payload:wt,success:A([Hs,sr]),error:Y}),legacyElicitationRpc=e=>U(e,{payload:$a,success:E({action:Hs,_meta:S(m(C(L,b)))}),error:Y}),Uc=U(Z.mcp_connect,{payload:to,success:Us,error:Y}),Wc=U(Z.mcp_message,{payload:no,success:zo,error:Y}),Gc=U(Z.mcp_disconnect,{payload:ro,success:Ws,error:Y});En(xc,Sc,Uc,Wc,Gc);const Kc=U($.fs_read_text_file,{payload:Lr,success:vr,error:cr}),qc=U($.fs_write_text_file,{payload:Wn,success:er,error:cr}),Jc=U($.terminal_create,{payload:Jn,success:or,error:cr}),Yc=U($.terminal_output,{payload:Gr,success:ir,error:cr}),Xc=U($.terminal_release,{payload:kr,success:Br,error:cr}),Zc=U($.terminal_wait_for_exit,{payload:ar,success:Gn,error:cr}),Qc=U($.terminal_kill,{payload:Xn,success:ur,error:cr}),$c=En(Vc,Hc,legacyElicitationRpc($.session_elicitation),legacyElicitationRpc($.unstable_session_elicitation),Uc,Wc,Gc,Kc,qc,Jc,Yc,Xc,Zc,Qc),el=new TextEncoder,makeChildStdio=e=>Jr({args:Ht([]),stdin:e.stdout,stdout:()=>tn(e.stdin,e=>typeof e==`string`?el.encode(e):e),stderr:()=>an});D(`makeInMemoryStdio`)(function*(){let e=yield*dn(),t=yield*dn(),n=new TextDecoder;return{stdio:Jr({args:Ht([]),stdin:Xt(e),stdout:()=>ln(e=>z(t,typeof e==`string`?e:n.decode(e,{stream:!0}))),stderr:()=>an}),input:e,output:t}});const makeTerminationError=e=>Ke(e.exitCode,{onFailure:t=>{let n=t.reason.module===`ChildProcess`&&t.reason.method===`exitCode`&&t.reason.cause instanceof Error?/^Process interrupted due to receipt of signal: '(SIG[A-Z0-9]+)'$/.exec(t.reason.cause.message)?.[1]:void 0;return n===void 0?new G({operation:`read-process-exit-status`,pid:e.pid,cause:t}):new Rn({signal:n,pid:e.pid,cause:t})},onSuccess:t=>new Rn({code:t,pid:e.pid})}),tl=a(A([$a,Un])),nl=ye(E({sessionUpdate:d(`notice`),severity:L,title:be,description:S(m(L)),_meta:S(m(C(L,b)))}));var AcpClient=class extends Ye()(`effect-acp/client/AcpClient`){};const rl=oe(Mr);function normalizeContentBlock(e){switch(e.type){case`text`:case`image`:case`audio`:case`resource_link`:case`resource`:return e;default:return{type:`_t3_unknown`,originalType:e.type,raw:e}}}function normalizeToolCallContent(e){if(e.type===`content`){let t=e;return{...t,content:normalizeContentBlock(t.content)}}return e.type===`terminal`||e.type===`diff`?e:{type:`_t3_unknown`,originalType:e.type,raw:e}}function normalizeToolCallUpdate(e){return{toolCallId:e.toolCallId,...e.name===void 0?{}:{name:e.name},...e.title===void 0?{}:{title:e.title},...e.kind===void 0?{}:{kind:e.kind},...e.status===void 0?{}:{status:e.status},...e.content===void 0?{}:{content:e.content===null?null:e.content.map(normalizeToolCallContent)},...e.locations===void 0?{}:{locations:e.locations},...e.rawInput===void 0?{}:{rawInput:e.rawInput},...e.rawOutput===void 0?{}:{rawOutput:e.rawOutput},...e._meta===void 0?{}:{_meta:e._meta}}}function normalizeConfigOption(e){if(e.type===`boolean`){let t=e;return{type:`boolean`,id:t.configId,name:t.name,currentValue:t.currentValue,...t.description===void 0?{}:{description:t.description},...t.category===void 0?{}:{category:t.category},...t._meta===void 0?{}:{_meta:t._meta}}}if(e.type===`select`){let t=e;return{type:`select`,id:t.configId,name:t.name,currentValue:t.currentValue,options:t.options,...t.description===void 0?{}:{description:t.description},...t.category===void 0?{}:{category:t.category},...t._meta===void 0?{}:{_meta:t._meta}}}}function normalizeConfigOptions(e){return e?.flatMap(e=>{let t=normalizeConfigOption(e);return t===void 0?[]:[t]})}function normalizeSessionUpdate(e){let t=e.update,n={sessionId:e.sessionId,...e._meta===void 0?{}:{_meta:e._meta}};switch(t.sessionUpdate){case`user_message_chunk`:case`agent_message_chunk`:case`agent_thought_chunk`:{let e=t,r=normalizeContentBlock(e.content);return{...n,update:{...e,content:r}}}case`user_message`:case`agent_message`:case`agent_thought`:{let e=t,r=e.content;return{...n,update:{...e,...r===void 0?{}:{content:r===null?null:r.map(normalizeContentBlock)}}}}case`tool_call_update`:{let e=t;return{...n,update:{sessionUpdate:`tool_call_update`,...normalizeToolCallUpdate(e)}}}case`tool_call_content_chunk`:{let e=t;return{...n,update:{sessionUpdate:`tool_call_content_chunk`,toolCallId:e.toolCallId,content:normalizeToolCallContent(e.content),...e._meta===void 0?{}:{_meta:e._meta}}}}case`config_option_update`:{let e=t;return{...n,update:{sessionUpdate:`config_option_update`,configOptions:e.configOptions.flatMap(e=>{let t=normalizeConfigOption(e);return t===void 0?[]:[t]}),...e._meta===void 0?{}:{_meta:e._meta}}}}case`prompt_suggestions_update`:{if(!rl(t))return{...n,update:{sessionUpdate:`_t3_unknown`,originalSessionUpdate:t.sessionUpdate,raw:t}};let e=t;return{...n,update:{sessionUpdate:`prompt_suggestions_update`,suggestions:e.suggestions.map(e=>({prompt:e.prompt.map(e=>normalizeContentBlock(e))})),...e._meta==null?{}:{_meta:e._meta}}}}case`state_update`:case`terminal_update`:case`terminal_output_chunk`:case`plan_update`:case`plan_removed`:case`session_info_update`:case`usage_update`:case`compaction_update`:case`compaction_summary_chunk`:return{...n,update:t};case`available_commands_update`:{let e=t;return{...n,update:{...e,availableCommands:e.availableCommands.map(e=>({...e,...e.input?.type===`text`?{input:e.input}:{input:null}}))}}}default:{let e=nl(t);return ft(e)?{...n,update:e.value}:{...n,update:{sessionUpdate:`_t3_unknown`,originalSessionUpdate:t.sessionUpdate,raw:t}}}}}function normalizeV1SessionUpdate(e){if(e.update.sessionUpdate===`notice`){let t=nl(e.update);return{...e,update:ft(t)?t.value:{sessionUpdate:`_t3_unknown`,originalSessionUpdate:`notice`,raw:e.update}}}let t=e.update;if((t.sessionUpdate===`tool_call`||t.sessionUpdate===`tool_call_update`)&&t.name===null){let{name:n,...r}=t;return{...e,update:r}}return e.update.sessionUpdate===`available_commands_update`?{...e,update:{...e.update,availableCommands:e.update.availableCommands.map(e=>{let{input:t,...n}=e;return{...n,...t==null?{}:{input:{type:`text`,hint:t.hint}}}})}}:e}function toV2McpServer(e){return`type`in e?e:{type:`stdio`,name:e.name,command:e.command,...e.args===void 0?{}:{args:e.args},...e.env===void 0?{}:{env:e.env},...e._meta===void 0?{}:{_meta:e._meta}}}function toV2ResumeRequest(e,t){let{mcpServers:n,...r}=e;return{...r,...n===void 0?{}:{mcpServers:n.map(toV2McpServer)},...t===void 0?{}:{replayFrom:t}}}function toV2ForkRequest(e){let{mcpServers:t,...n}=e;return{...n,...t===void 0?{}:{mcpServers:t.map(toV2McpServer)}}}function normalizeInitializeResponse(e){let t=e.capabilities?.session,n=t?.prompt,r=t?.mcp;return{protocolVersion:e.protocolVersion,agentInfo:e.info,agentCapabilities:{loadSession:t!=null,promptCapabilities:{image:n?.image!=null,audio:n?.audio!=null,embeddedContext:n?.embeddedContext!=null},mcpCapabilities:{stdio:r?.stdio!=null,http:r?.http!=null,acp:r?.acp!=null},...t==null?{}:{sessionCapabilities:{list:{},resume:{},close:{},...t.delete==null?{}:{delete:{}},...t.fork==null?{}:{fork:{}},...t.additionalDirectories==null?{}:{additionalDirectories:{}}}},...e.capabilities?.providers==null?{}:{providers:{}},...e.authMethods===void 0||e.authMethods.length===0?{}:{auth:{logout:{}}}},...e.authMethods===void 0?{}:{authMethods:e.authMethods.map(e=>{let t=e,n={id:t.methodId,name:t.name,...t.description===void 0?{}:{description:t.description},...t._meta===void 0?{}:{_meta:t._meta}};if(t.type===`env_var`&&Array.isArray(t.vars)&&t.vars.every(e=>typeof e==`object`&&!!e&&typeof e.name==`string`))return{...n,type:`env_var`,vars:t.vars.map(e=>{let t=e;return{name:t.name,...typeof t.label==`string`?{label:t.label}:{}}}),...typeof t.link==`string`?{link:t.link}:{}};if(t.type===`agent`)return{...n,type:`agent`};if(t.type===`terminal`)return{...n,type:`terminal`,...Array.isArray(t.args)?{args:t.args.filter(e=>typeof e==`string`)}:{},...Array.isArray(t.env)?{env:Object.fromEntries(t.env.map(e=>[e.name,e.value]))}:{}}}).filter(Fe)},...e._meta===void 0?{}:{_meta:e._meta}}}function toV2InitializeRequest(e){let t=e.clientCapabilities,n=t?.session?.promptSuggestions==null?{}:{session:{promptSuggestions:{}}};return{protocolVersion:2,info:e.clientInfo??{name:`t3-code`,version:`unknown`},capabilities:{...n,...t?.auth?.terminal===!0?{auth:{terminal:{}}}:{},...t?.elicitation==null?{}:{elicitation:t.elicitation},...t?._meta===void 0?{}:{_meta:t._meta}},...e._meta===void 0?{}:{_meta:e._meta}}}function toNegotiatingInitializeRequest(e){return{...toV2InitializeRequest(e),clientCapabilities:e.clientCapabilities??{},...e.clientInfo===void 0?{}:{clientInfo:e.clientInfo}}}function isV2InitializeResponse(e){return`info`in e}function normalizeV2SessionSetupResponse(e){let t=normalizeConfigOptions(e.configOptions);return{...`sessionId`in e?{sessionId:e.sessionId}:{},...t===void 0?{}:{configOptions:t},...e._meta===void 0?{}:{_meta:e._meta}}}function normalizePermissionRequest(e,t){let n=e.subject,r=n?.type===`tool_call`&&`toolCall`in n?normalizeToolCallUpdate(n.toolCall):{toolCallId:n?.type===`command`&&`toolCallId`in n&&typeof n.toolCallId==`string`?n.toolCallId:t.requestId,title:e.title,kind:n?.type===`command`?`execute`:`other`};return{sessionId:e.sessionId,title:e.title,...e.description===void 0?{}:{description:e.description},...n===void 0?{}:{subject:n},toolCall:r,options:e.options,...e._meta===void 0?{}:{_meta:e._meta}}}const il=a(La),al=D(`effect-acp/AcpClient.make`)(function*(e,t={},n){let r={},a={sessionUpdate:{handlers:[],pending:[]},elicitationComplete:{handlers:[],pending:[]}},o=/* @__PURE__ */ new Map,s=/* @__PURE__ */ new Map,c=/* @__PURE__ */ new Map,l,d,f,ee=!1,p,runNotificationHandlers=(e,t)=>et(e.handlers,e=>isolateNotificationHandler(e(t)),{discard:!0}),flushBufferedNotifications=e=>g(()=>{if(e.handlers.length===0||e.pending.length===0)return N;let t=e.pending.splice(0,e.pending.length);return et(t,t=>runNotificationHandlers(e,t),{discard:!0})}),dispatchNotification=e=>{switch(e._tag){case`SessionUpdate`:{let t=e.params,n=t.update,r=n.sessionUpdate===`state_update`&&n.state===`idle`?g(()=>{let e=n,r=o.get(t.sessionId);return r===void 0?N:(o.delete(t.sessionId),ue(r,{stopReason:e.stopReason??`end_turn`,...e.usage===void 0?{}:{usage:e.usage},...e.error===void 0?{}:{error:e.error},...e._meta===void 0?{}:{_meta:e._meta}}).pipe(i))}):N;return a.sessionUpdate.handlers.length===0?(a.sessionUpdate.pending.push(t),r):Pe([r,runNotificationHandlers(a.sessionUpdate,t)],{discard:!0})}case`ElicitationComplete`:return a.elicitationComplete.handlers.length===0?(a.elicitationComplete.pending.push(e.params),N):runNotificationHandlers(a.elicitationComplete,e.params);case`ExtNotification`:{let t=c.get(e.method);return t?t(e.params):d?d(e.method,e.params):N}}},dispatchExtRequest=(e,t,n)=>{let r=s.get(e);return r?r(t,n):l?l(e,t,n):kt(W.methodNotFound(e))},te=yield*ac({stdio:e,...n?{terminationError:n}:{},serverRequestMethods:new Set($c.requests.keys()),...t.logIncoming===void 0?{}:{logIncoming:t.logIncoming},...t.logOutgoing===void 0?{}:{logOutgoing:t.logOutgoing},...t.logger?{logger:t.logger}:{},...t.onIncomingRequest?{onIncomingRequest:t.onIncomingRequest}:{},onTermination:e=>Pe([...Array.from(o.values(),t=>Re(t,e).pipe(i)),t.onTermination?.(e)??N],{discard:!0}).pipe(We(()=>x(()=>{o.clear()}))),...t.onOutgoingResponseFailure?{onOutgoingResponseFailure:t.onOutgoingResponseFailure}:{},...t.onOutgoingResponse?{onOutgoingResponse:t.onOutgoingResponse}:{},...t.onUndecodableNotification?{onUndecodableNotification:t.onUndecodableNotification}:{},transformSessionUpdate:e=>{let n=f===1?normalizeV1SessionUpdate(e):normalizeSessionUpdate(e);return t.transformSessionUpdate?.(n)??n},onNotification:dispatchNotification,onExtRequest:dispatchExtRequest}),requestContext=(e,t)=>({requestId:acpRequestIdentity(e),method:t}),ne=$c.toLayer($c.of({[Z.session_request_permission]:(e,{requestId:t})=>qs(r.requestPermission,`toolCall`in e?e:normalizePermissionRequest(e,requestContext(t,Z.session_request_permission)),Z.session_request_permission,requestContext(t,Z.session_request_permission)),[$.session_elicitation]:(e,{requestId:t})=>qs(r.elicitation,e,$.session_elicitation,requestContext(t,$.session_elicitation)).pipe(w(({_meta:e,...t})=>({action:t,...e===void 0?{}:{_meta:e}}))),[$.unstable_session_elicitation]:(e,{requestId:t})=>qs(r.elicitation,e,$.unstable_session_elicitation,requestContext(t,$.unstable_session_elicitation)).pipe(w(({_meta:e,...t})=>({action:t,...e===void 0?{}:{_meta:e}}))),[Z.elicitation_create]:(e,{requestId:t})=>tl(e).pipe(fe(e=>W.invalidExtensionPayload(Z.elicitation_create,e).toProtocolError()),jt(e=>p===void 0||e.mode!==`form`&&e.mode!==`url`||p.elicitation?.[e.mode]!=null,e=>W.invalidParams(`Elicitation mode '${e.mode}' was not advertised by the client.`).toProtocolError()),I(e=>qs(r.elicitation,e,Z.elicitation_create,requestContext(t,Z.elicitation_create)))),[Z.mcp_connect]:(e,{requestId:t})=>qs(r.mcpConnect,e,Z.mcp_connect,requestContext(t,Z.mcp_connect)),[Z.mcp_message]:(e,{requestId:t})=>qs(r.mcpMessage,e,Z.mcp_message,requestContext(t,Z.mcp_message)),[Z.mcp_disconnect]:(e,{requestId:t})=>qs(r.mcpDisconnect,e,Z.mcp_disconnect,requestContext(t,Z.mcp_disconnect)),[$.fs_read_text_file]:(e,{requestId:t})=>qs(r.readTextFile,e,$.fs_read_text_file,requestContext(t,$.fs_read_text_file)),[$.fs_write_text_file]:(e,{requestId:t})=>qs(r.writeTextFile,e,$.fs_write_text_file,requestContext(t,$.fs_write_text_file)).pipe(w(e=>e??{})),[$.terminal_create]:(e,{requestId:t})=>qs(r.createTerminal,e,$.terminal_create,requestContext(t,$.terminal_create)),[$.terminal_output]:(e,{requestId:t})=>qs(r.terminalOutput,e,$.terminal_output,requestContext(t,$.terminal_output)),[$.terminal_wait_for_exit]:(e,{requestId:t})=>qs(r.terminalWaitForExit,e,$.terminal_wait_for_exit,requestContext(t,$.terminal_wait_for_exit)),[$.terminal_kill]:(e,{requestId:t})=>qs(r.terminalKill,e,$.terminal_kill,requestContext(t,$.terminal_kill)).pipe(w(e=>e??{})),[$.terminal_release]:(e,{requestId:t})=>qs(r.terminalRelease,e,$.terminal_release,requestContext(t,$.terminal_release)).pipe(w(e=>e??{}))}));yield*jn($c,{disableFatalDefects:!0}).pipe(Ct(Dn,/* @__PURE__ */ new Set),Ct(Nn,te.serverProtocol),rt(ne),Ie);let m=ic,h=yield*kn(Bc,{generateRequestId:()=>On(m++)}).pipe(Ct(An,te.clientProtocol));return AcpClient.of({raw:{notifications:te.incoming,request:te.request,notify:te.notify},agent:{initialize:e=>g(()=>(p=e.clientCapabilities??{},callRpc(X.initialize,h[X.initialize](toNegotiatingInitializeRequest(e))).pipe(w(e=>{let t=isV2InitializeResponse(e);f=t?2:1;let n=t?normalizeInitializeResponse(e):e;return ee=n.agentCapabilities?.sessionCapabilities?.delete!=null,n})))),authenticate:e=>f===1?callRpc(Q.authenticate,h[Q.authenticate](e)):callRpc(X.auth_login,h[X.auth_login](e)),logout:e=>f===1?callRpc(Q.logout,h[Q.logout](e)):callRpc(X.auth_logout,h[X.auth_logout](e)),createSession:e=>f===1?callRpc(X.session_new,h[X.session_new](e)).pipe(w(e=>e)):callRpc(X.session_new,h[X.session_new]({...e,mcpServers:e.mcpServers.map(toV2McpServer)})).pipe(w(e=>normalizeV2SessionSetupResponse(e))),loadSession:e=>f===1?callRpc(Q.session_load,h[Q.session_load](e)).pipe(w(e=>e)):callRpc(X.session_resume,h[X.session_resume](toV2ResumeRequest(e,{type:`start`}))).pipe(w(e=>normalizeV2SessionSetupResponse(e))),listSessions:e=>callRpc(X.session_list,h[X.session_list](e)).pipe(w(e=>e)),forkSession:e=>f===1?callRpc(X.session_fork,h[X.session_fork](e)).pipe(w(e=>e)):callRpc(X.session_fork,h[X.session_fork](toV2ForkRequest(e))).pipe(w(e=>normalizeV2SessionSetupResponse(e))),resumeSession:e=>f===1?callRpc(X.session_resume,h[X.session_resume](e)).pipe(w(e=>e)):callRpc(X.session_resume,h[X.session_resume](toV2ResumeRequest(e,e.replayFrom??void 0))).pipe(w(e=>normalizeV2SessionSetupResponse(e))),closeSession:e=>callRpc(X.session_close,h[X.session_close](e)).pipe(w(e=>e)),deleteSession:e=>g(()=>ee?callRpc(X.session_delete,h[X.session_delete](e)):kt(W.methodNotFound(X.session_delete))),listProviders:e=>f===1?kt(W.methodNotFound(X.providers_list)):callRpc(X.providers_list,h[X.providers_list](e)),setProvider:e=>f===1?kt(W.methodNotFound(X.providers_set)):callRpc(X.providers_set,h[X.providers_set](e)),disableProvider:e=>f===1?kt(W.methodNotFound(X.providers_disable)):callRpc(X.providers_disable,h[X.providers_disable](e)),setSessionModel:e=>f===1?callRpc(Q.session_set_model,h[Q.session_set_model](e)):kt(W.methodNotFound(Q.session_set_model)),setSessionMode:e=>f===1?callRpc(Q.session_set_mode,h[Q.session_set_mode](e)):kt(W.methodNotFound(Q.session_set_mode)),setSessionConfigOption:e=>f===1?callRpc(X.session_set_config_option,h[X.session_set_config_option](e)).pipe(w(e=>e)):callRpc(X.session_set_config_option,h[X.session_set_config_option]({...e,type:`type`in e&&e.type===`boolean`?`boolean`:`id`})).pipe(w(e=>({configOptions:normalizeConfigOptions(e.configOptions)??[]}))),prompt:e=>f===1?callRpc(X.session_prompt,h[X.session_prompt](e)).pipe(w(e=>e)):j(function*(){if(o.get(e.sessionId)!==void 0)return yield*W.internalError(`ACP session '${e.sessionId}' already has an active prompt.`);let t=yield*xe();return o.set(e.sessionId,t),yield*callRpc(X.session_prompt,h[X.session_prompt](e)).pipe(u(Rt(t)),Oe(x(()=>{o.get(e.sessionId)===t&&o.delete(e.sessionId)})))}),cancel:e=>te.notify(X.session_cancel,e)},handleRequestPermission:D(`AcpClient.handleRequestPermission`)(function(e){return g(()=>(r.requestPermission=e,N))}),handleElicitation:D(`AcpClient.handleElicitation`)(function(e){return g(()=>(r.elicitation=e,N))}),handleMcpConnect:D(`AcpClient.handleMcpConnect`)(function(e){return x(()=>{r.mcpConnect=e})}),handleMcpMessage:D(`AcpClient.handleMcpMessage`)(function(e){return x(()=>{r.mcpMessage=e})}),handleMcpDisconnect:D(`AcpClient.handleMcpDisconnect`)(function(e){return x(()=>{r.mcpDisconnect=e})}),handleMcpNotification:D(`AcpClient.handleMcpNotification`)(function(e){return x(()=>{c.set(Z.mcp_message,t=>il(t).pipe(fe(()=>W.invalidParams()),I(e)))})}),handleReadTextFile:D(`AcpClient.handleReadTextFile`)(function(e){return x(()=>{r.readTextFile=e})}),handleWriteTextFile:D(`AcpClient.handleWriteTextFile`)(function(e){return x(()=>{r.writeTextFile=e})}),handleCreateTerminal:D(`AcpClient.handleCreateTerminal`)(function(e){return x(()=>{r.createTerminal=e})}),handleTerminalOutput:D(`AcpClient.handleTerminalOutput`)(function(e){return x(()=>{r.terminalOutput=e})}),handleTerminalWaitForExit:D(`AcpClient.handleTerminalWaitForExit`)(function(e){return x(()=>{r.terminalWaitForExit=e})}),handleTerminalKill:D(`AcpClient.handleTerminalKill`)(function(e){return x(()=>{r.terminalKill=e})}),handleTerminalRelease:D(`AcpClient.handleTerminalRelease`)(function(e){return x(()=>{r.terminalRelease=e})}),handleSessionUpdate:D(`AcpClient.handleSessionUpdate`)(function(e){return g(()=>(a.sessionUpdate.handlers.push(e),flushBufferedNotifications(a.sessionUpdate)))}),handleElicitationComplete:D(`AcpClient.handleElicitationComplete`)(function(e){return g(()=>(a.elicitationComplete.handlers.push(e),flushBufferedNotifications(a.elicitationComplete)))}),handleUnknownExtRequest:D(`AcpClient.handleUnknownExtRequest`)(function(e){return g(()=>(l=e,N))}),handleUnknownExtNotification:D(`AcpClient.handleUnknownExtNotification`)(function(e){return g(()=>(d=e,N))}),handleExtRequest:D(`AcpClient.handleExtRequest`)(function(e,t,n){return g(()=>(s.set(e,decodeExtRequestRegistration(e,t,n)),N))}),handleExtNotification:D(`AcpClient.handleExtNotification`)(function(e,t,n){return g(()=>(c.set(e,decodeExtNotificationRegistration(e,t,n)),N))})})}),layerChildProcess=(e,t={})=>{let n={...makeChildStdio(e),stdin:t.transformStdout?.(e.stdout)??e.stdout},r=makeTerminationError(e);return le(AcpClient,al(n,t,r))},ol=/https?:\/\/[^\s]*\/pair#[^\s]*/gi,sl=/https?:\/\/accounts\.google\.com[^\s]*/gi,cl=/\bBearer\s+[A-Za-z0-9._\-+=/]+/gi,ll=/\bAuthorization:\s*Basic\s+\S+/gi,ul=/\bx-api-key:\s*\S+/gi,dl=/\b(?:sk-[A-Za-z0-9][A-Za-z0-9_-]{7,}|ghp_[A-Za-z0-9]+|xox[a-zA-Z]-[A-Za-z0-9-]+)\b/g;function appendAcpStderrTail(e,t){let n=`${e}${t}`;return n.length<=4096?n:n.slice(-4096)}function sanitizeAcpStderrExcerpt(e,t,n=process.env){let r=e.replaceAll(`\0`,``),i=[n.HOME,n.USERPROFILE,t].filter(e=>typeof e==`string`&&e.length>1);for(let e of new Set(i))r=r.split(e).join(`~`);return r=r.replace(ol,`[pairing-url]`).replace(sl,`[sign-in-url]`).replace(cl,`Bearer [redacted]`).replace(ll,`Authorization: Basic [redacted]`).replace(ul,`x-api-key: [redacted]`).replace(dl,`[redacted]`),r.trim()}function formatConfigOptionValue(e){return JSON.stringify(e)}const fl=se(90),pl=se(90),ml=se(2),hl=se(15),spawnExtendsEnv=e=>e.extendEnv??e.env===void 0,gl=oe(si);function decodeMountInfoPath(e){return e.replace(/\\([0-7]{3})/g,(e,t)=>String.fromCharCode(Number.parseInt(t,8)))}function parseUnifiedCgroupPath(e){let t=[...e.matchAll(/^0::(\/.*)$/gm)];return t.length===1?t[0][1]:void 0}function isSafeCgroupPath(e){return e.startsWith(`/`)&&!e.includes(`(deleted)`)&&t.posix.normalize(e)===e}function parseCgroup2Mounts(e){let t=[];for(let n of e.split(`
`)){let[e,r]=n.split(` - `);if(e===void 0||r?.split(` `)[0]!==`cgroup2`)continue;let i=e.split(` `);i.length<5||t.push({mountPoint:decodeMountInfoPath(i[4]),root:decodeMountInfoPath(i[3])})}return t}function wrapCommandForLinuxCgroup(e,t,n){return{command:`/bin/sh`,args:[`-c`,[`lease_path=$1; expected=$2; shift 2`,Qr,`printf "%s\\n" "$$" > "$lease_path/cgroup.procs" || exit 125`,`actual=`,`while IFS= read -r line; do`,'  case "$line" in 0::*) [ -z "$actual" ] || exit 126; actual=${line#0::};; esac',`done < /proc/self/cgroup || exit 125`,`[ "$actual" = "$expected" ] || exit 126`,`unset ELECTRON_RUN_AS_NODE T3_ACP_CGROUP_WRAPPER`,`trap 'exit 125' 0`,`[ -f "$1" ] && [ -x "$1" ] || { printf "%s: %s: not an executable file\\n" "$0" "$1" >&2; exit 125; }`,`exec "$@"`].join(`
`),`t3-acp-cgroup-wrapper`,e.path,e.relativePath,t,...n]}}function resolveLinuxCgroupTargetCommand(n,r,i){let a=i.PATH===void 0?`/usr/bin:/bin`:i.PATH,o=n.includes(t.sep)?[t.resolve(r,n)]:a.split(t.delimiter).map(e=>t.join(e.length===0?r:t.isAbsolute(e)?e:t.resolve(r,e),n));for(let t of o)try{if(!e.statSync(t).isFile())continue;return e.accessSync(t,e.constants.X_OK),t}catch{}}const _l=/^t3-acp-(\d+)-/;function defaultCgroupOwnerIsAlive(e){try{return process.kill(e,0),!0}catch(e){return e?.code!==`ESRCH`}}function defaultReadCgroupPopulated(n){let r=/(?:^|\n)populated ([01])(?:\n|$)/.exec(e.readFileSync(t.join(n,`cgroup.events`),`utf8`))?.[1];return r===`0`||r===`1`?r:void 0}function sweepStaleLinuxCgroupSiblings(n,r={}){let i=r.currentPid??process.pid,a=r.isProcessAlive??defaultCgroupOwnerIsAlive,o=r.readPopulated??defaultReadCgroupPopulated,s=r.remove??(t=>e.rmdirSync(t));try{for(let r of e.readdirSync(n,{withFileTypes:!0}))try{if(!r.isDirectory())continue;let e=_l.exec(r.name);if(e===null)continue;let c=Number(e[1]);if(!Number.isSafeInteger(c)||c<=1||c===i||a(c))continue;let l=t.join(n,r.name);if(t.dirname(l)!==n||o(l)!==`0`)continue;s(l)}catch{}}catch{}}function tryCreateLinuxCgroupLease(r,i){if(!isSafeCgroupPath(i.root)||!isSafeCgroupPath(i.mountPoint)||!(i.root===`/`||r===i.root||r.startsWith(`${i.root}/`)))return;let a=i.root===`/`?r:r.slice(i.root.length),o=t.resolve(i.mountPoint,`.${a}`),s=t.resolve(i.mountPoint);if(o!==s&&!o.startsWith(`${s}${t.sep}`))return;sweepStaleLinuxCgroupSiblings(o);let c=`t3-acp-${process.pid}-${n.randomUUID().replaceAll(`-`,``)}`,l=t.join(o,c),u=t.posix.join(r,c);if(t.dirname(l)===o){try{if(e.mkdirSync(l,{mode:448}),e.accessSync(t.join(l,`cgroup.procs`),e.constants.W_OK),e.accessSync(t.join(l,`cgroup.kill`),e.constants.W_OK),e.accessSync(t.join(l,`cgroup.events`),e.constants.R_OK),e.readFileSync(t.join(l,`cgroup.type`),`utf8`).trim()!==`domain`)throw Error(`ACP cgroup is not a domain cgroup`);if(typeof process.execve!=`function`)throw Error(`process.execve is unavailable`)}catch{try{e.rmdirSync(l)}catch{}return}return{contains:t=>parseUnifiedCgroupPath(e.readFileSync(`/proc/${t}/cgroup`,`utf8`))===u,exists:()=>e.existsSync(l),path:l,relativePath:u,kill:()=>e.writeFileSync(t.join(l,`cgroup.kill`),`1
`),populated:()=>{let n=/(?:^|\n)populated ([01])(?:\n|$)/.exec(e.readFileSync(t.join(l,`cgroup.events`),`utf8`))?.[1];if(n===void 0)throw Error(`ACP cgroup.events has no populated state`);return n===`1`},remove:()=>{let directories=n=>e.readdirSync(n,{withFileTypes:!0}).flatMap(e=>e.isDirectory()?[...directories(t.join(n,e.name)),t.join(n,e.name)]:[]);for(let t of directories(l))e.rmdirSync(t);e.rmdirSync(l)}}}}function makeLinuxCgroupController(){return{create:()=>{let t,n=[];try{t=parseUnifiedCgroupPath(e.readFileSync(`/proc/self/cgroup`,`utf8`)),n=parseCgroup2Mounts(e.readFileSync(`/proc/self/mountinfo`,`utf8`))}catch{return}if(t!==void 0&&t.startsWith(`/`)&&n.length!==0&&isSafeCgroupPath(t))for(let e of n){let n=tryCreateLinuxCgroupLease(t,e);if(n!==void 0)return n}}}}const vl=Le.defaultValue(),withWallClock=e=>Ct(e,Le,vl);function terminateLinuxCgroupLease(e){let failure=(t,n)=>new si({cause:n,detail:`Failed to ${t} ACP cgroup ${e.path}`});return j(function*(){let t=null;for(let n=0;n<200;n+=1){if(!e.exists())return;let n=nt(()=>e.kill());if(xt(n)){let t=n.failure;if(t?.code!==`ENOENT`)return yield*failure(`kill`,t);if(!e.exists())return;yield*je(`10 millis`);continue}let r=nt(()=>e.populated());if(xt(r)){let t=r.failure,n=t?.code;if(n===`ENOENT`&&!e.exists())return;if(n===`ENOENT`){yield*je(`10 millis`);continue}return yield*failure(`read state for`,t)}if(r.success){t=null,yield*je(`10 millis`);continue}let i=nt(()=>e.remove());if(xt(i)){let n=i.failure,r=n?.code;if(r===`ENOENT`&&!e.exists())return;if(r!==`EBUSY`&&r!==`ENOTEMPTY`&&r!==`ENOENT`)return yield*failure(`remove`,n);t={cause:n}}else t=null;if(!e.exists())return;yield*je(`10 millis`)}return t===null?yield*new si({detail:`ACP cgroup ${e.path} remained present after cgroup cleanup`}):yield*failure(`remove`,t.cause)}).pipe(withWallClock)}function signalLinuxCgroupRootTerm(e){let t=e.root.value;if(t!==void 0)try{if(!samePosixProcessIdentity(t,e.controller.identity(t.pid))||!e.lease.contains(t.pid))return;e.controller.signalProcess(t.pid,`SIGTERM`)}catch{}}function observePosixOwnershipLedger(e){let t=e.root.value;if(t===void 0){if(e.root.captureAttempted===!0||(e.root.captureAttempted=!0,t=e.controller.identity(e.rootPid),t===void 0))throw new si({detail:`ACP process ${e.rootPid} exited before its ownership ledger was captured`});let n=e.controller.identity(t.ppid),r={...t,parentExecutable:n?.executable,parentStartTime:n?.startTime??``};e.ledger.set(processIdentityKey(t),r),e.frontier.set(t.pid,r),e.root.value=r}let n=Math.max(1,e.maxProcesses??1/0),r=[...e.frontier.entries()],i=/* @__PURE__ */ new Set;for(;r.length>0&&n>0;){let t=r.shift();if(t===void 0)continue;let[a,o]=t;if(e.frontier.delete(a),i.has(o.pid))continue;i.add(o.pid),--n;let s=e.controller.identity(o.pid);if(!samePosixProcessIdentity(o,s)){e.childQueues.delete(o.pid);continue}let c={...o,...s};e.ledger.set(processIdentityKey(c),c),e.frontier.set(c.pid,c);let l=e.childQueues.get(c.pid);if(l===void 0){if(n===0)continue;--n,l=[...e.controller.childPidsOf(c.pid)]}for(;l.length>0&&n>0;){let t=l.shift();if(t===void 0)continue;--n;let r=e.controller.identity(t);if(r===void 0||r.ppid!==o.pid)continue;let i=e.frontier.get(r.pid);if(i!==void 0&&!samePosixProcessIdentity(i,r)){e.frontier.delete(r.pid);for(let[t,n]of e.ledger.entries())n.pid===r.pid&&e.ledger.delete(t);i=void 0}let a=processIdentityKey(r),s=i===void 0?{...r,parentExecutable:c.executable,parentStartTime:c.startTime}:{...i,...r};e.ledger.set(a,s),e.frontier.set(r.pid,s)}l.length===0?e.childQueues.delete(c.pid):e.childQueues.set(c.pid,l)}}function observePosixOwnershipLedgerContinuously(e){return Lt(j(function*(){let t=yield*ee;yield*x(()=>observePosixOwnershipLedger({...e,maxProcesses:64})).pipe(it);let n=e.frontier.size<=32?25:e.frontier.size<=128?50:100,r=yield*ee;yield*je(`${Math.max(5,n-(r-t))} millis`)})).pipe(withWallClock)}function samePosixProcessIdentity(e,t){return t!==void 0&&t.pid===e.pid&&t.startTime===e.startTime}function processIdentityKey(e){return`${e.pid}:${e.startTime}`}function processDepth(e,t){let n=0,r=e,i=/* @__PURE__ */ new Set;for(;!i.has(r.pid);){i.add(r.pid);let e=t.get(r.ppid);if(e===void 0)break;n+=1,r=e}return n}function capturePosixOwnershipLedger(e){let t;if(e.table===void 0)try{t=e.controller.snapshot()}catch(t){throw new si({cause:t,detail:`Failed to snapshot ACP process tree ${e.rootPid}`})}else t=e.table;let n=new Map(t.map(e=>[e.pid,e])),r=e.root?.value??[...e.ledger.values()].find(t=>t.pid===e.rootPid);if(r===void 0){if(r=n.get(e.rootPid),r===void 0)throw new si({detail:`ACP process ${e.rootPid} exited before its ownership ledger was captured`});let t={...r,parentExecutable:n.get(r.ppid)?.executable,parentStartTime:n.get(r.ppid)?.startTime??``};e.ledger.set(processIdentityKey(r),t),e.root!==void 0&&(e.root.value=t)}for(let[t,r]of e.ledger.entries()){if(r.pid===e.rootPid)continue;let i=n.get(r.pid);i!==void 0&&samePosixProcessIdentity(r,i)||e.ledger.delete(t)}let i=/* @__PURE__ */ new Map,a=new Map([...e.ledger.values()].filter(e=>samePosixProcessIdentity(e,n.get(e.pid))).map(e=>[e.pid,e]));for(let e of t){let t=i.get(e.ppid)??[];t.push(e),i.set(e.ppid,t)}let o=[...e.ledger.values()].filter(e=>samePosixProcessIdentity(e,n.get(e.pid))),s=/* @__PURE__ */ new Set;for(;o.length>0;){let t=o.shift();if(t===void 0||s.has(t.pid))continue;s.add(t.pid);let r=n.get(t.pid);if(!samePosixProcessIdentity(t,r))continue;let c={...t,...r};e.ledger.set(processIdentityKey(t),c);for(let t of i.get(c.pid)??[]){let n=a.get(t.pid);if(n!==void 0&&!samePosixProcessIdentity(n,t))continue;let r=n===void 0?{...t,parentExecutable:c.executable,parentStartTime:c.startTime}:{...n,...t};e.ledger.set(processIdentityKey(t),r),a.set(t.pid,r),o.push(r)}}return t}function terminatePosixOwnedProcessTree(e){let t=e.ledger??/* @__PURE__ */ new Map,fail=(e,t)=>new si({detail:e,...t===void 0?{}:{cause:t}}),snapshot=()=>{try{return e.controller.snapshot()}catch(t){throw fail(`Failed to snapshot ACP process tree ${e.rootPid}`,t)}},discover=n=>capturePosixOwnershipLedger({controller:e.controller,ledger:t,...e.root===void 0?{}:{root:e.root},rootPid:e.rootPid,table:n}),signalPhase=(n,r)=>{let i=snapshot();discover(i);let a=new Map(i.map(e=>[e.pid,e])),o=e.controller.identity(process.pid);if(o===void 0)throw fail(`Cannot identify the current T3 process group`);let s=new Map([...t.values()].map(e=>[e.pid,e])),c=[...t.values()].filter(t=>(r||t.pid!==e.rootPid)&&samePosixProcessIdentity(t,a.get(t.pid))),l=new Map([...t.values()].filter(e=>samePosixProcessIdentity(e,a.get(e.pid))).map(e=>[e.pid,e])),u=/* @__PURE__ */ new Set;for(;c.length>0;){c.sort((e,t)=>processDepth(t,s)-processDepth(e,s));let i=c.shift();if(i===void 0||u.has(i.pid))continue;let a=e.controller.identity(i.pid);if(!(i.pid<=1||i.pid===process.pid||a===void 0||a.pgid===o.pgid||a.sid===o.sid||!samePosixProcessIdentity(i,a))){for(let n of e.controller.childrenOf(i.pid)){if(n.ppid!==i.pid)continue;let o=l.get(n.pid);if(o!==void 0&&!samePosixProcessIdentity(o,n))continue;let d=o===void 0?{...n,parentExecutable:a.executable,parentStartTime:a.startTime}:{...o,...n};t.set(processIdentityKey(n),d),s.set(n.pid,d),l.set(n.pid,d),(r||n.pid!==e.rootPid)&&!u.has(n.pid)&&samePosixProcessIdentity(d,e.controller.identity(n.pid))&&c.push(d)}try{e.controller.signalProcess(i.pid,n),u.add(i.pid)}catch(t){if(samePosixProcessIdentity(i,e.controller.identity(i.pid)))throw fail(`Failed to signal ACP process ${i.pid}`,t)}}}};return j(function*(){let n=Math.max(2,Math.min(e.discoveryPasses??4,8));for(let e=0;e<n;e+=1)yield*ct({try:()=>signalPhase(`SIGTERM`,!1),catch:e=>e}),yield*je(`10 millis`);yield*ct({try:()=>signalPhase(`SIGTERM`,!0),catch:e=>e});let r=e.grace??`1 second`;r!==0&&(yield*je(r));for(let e=0;e<n;e+=1)yield*ct({try:()=>signalPhase(`SIGKILL`,!0),catch:e=>e}),yield*je(`10 millis`);let i=snapshot();discover(i);let a=new Map(i.map(e=>[e.pid,e])),o=[...t.values()].filter(e=>{let t=a.get(e.pid);return!samePosixProcessIdentity(e,t)||t===void 0?!1:!oi(t)});if(o.length>0)return yield*fail(`ACP process tree ${e.rootPid} retained owned processes: ${o.map(e=>e.pid).join(`, `)}`)}).pipe(withWallClock)}function windowsTaskkillResultIsSuccess(e,t){return e===0}const terminateWindowsProcessTreeWithTaskkill=e=>Se(j(function*(){let t=yield*(yield*Tn).spawn(wn(ri(yield*ti,`taskkill.exe`),[`/PID`,String(e),`/T`,`/F`])),n=yield*on(t.all).pipe(rn,Ie),r=Number(yield*t.exitCode),i=yield*$t(n);if(windowsTaskkillResultIsSuccess(r,i))return;let a=i.trim();return yield*new si({detail:`taskkill exited ${r} for ACP process tree ${e}`,pid:e,exitCode:r,...a.length===0?{}:{cause:a.length>500?a.slice(0,500):a}})})).pipe(fe(t=>gl(t)?t:new si({cause:t,detail:`Failed to run taskkill for ACP process tree ${e}`,pid:e})));function selectAcpAgentAuthMethod(e,t){let n=t?.trim();return n?e?.find(e=>e.id===n):e?.find(e=>e.type===void 0||e.type===`agent`)}function isAcpAuthenticationRequired(e){return e._tag===`AcpRequestError`&&e.code===-32e3}const acceptsHttpMcpServers=(e,t)=>e.agentCapabilities?.mcpCapabilities?.http===!0||t===!0;var AcpSessionRuntime=class extends Ye()(`@t3tools/provider-acp/server/AcpSessionRuntime`){};const awaitPromptQueued=e=>Ze(Rt(e.queued),Zt(e.fiber).pipe(i)),yl=D(`AcpSessionRuntime.make`)(function*(e){let n=yield*Ot,a=yield*Tn,o=yield*ei,d=yield*St(yield*At),p=yield*dn(),m=yield*B(void 0),ie=yield*B(/* @__PURE__ */ new Map),oe=/* @__PURE__ */ new Set,se=yield*n.uuidV4().pipe(fe(e=>new G({detail:`Failed to generate an ACP assistant item runtime identifier.`,cause:e}))),g=yield*B({nextSegmentIndex:0}),_=yield*Sn(sessionConfigOptionsFromSetup(void 0)),v=yield*B({_tag:`NotStarted`}),le=yield*B({_tag:`NotStarted`}),pe=yield*B([]),me=yield*Jt(1),he=yield*B(ce()),_e=yield*B(!1),ve=yield*xe(),ye=yield*xe(),be=yield*B(``),Se=yield*ni,Ce=yield*xe(),y=yield*xe(),Ee=yield*Jt(1),Ae=yield*Jt(1),Me=yield*Jt(1),Pe=yield*B(ce()),Fe=yield*B(!0),b=yield*B(ce()),Ie=yield*B(ce()),Le=yield*B(0),ze=j(function*(){let e=yield*H(he);if(ft(e))return yield*e.value;if(yield*H(_e))return yield*new G({detail:`The ACP session runtime is closed.`,cause:void 0})}),enrichProcessExitWithStderr=e=>e._tag!==`AcpProcessExitedError`||(e.stderr?.trim().length??0)>0?Ht(e):Rt(Ce).pipe(Je(`250 millis`),r,u(H(be)),w(t=>{let n=sanitizeAcpStderrExcerpt(t,Se);return n.length===0?e:new Rn({...e.code===void 0?{}:{code:e.code},...e.signal===void 0?{}:{signal:e.signal},...e.pid===void 0?{}:{pid:e.pid},stderr:n,...e.cause===void 0?{}:{cause:e.cause}})})),S=D(`AcpSessionRuntime.recordTermination`)(function*(t){if(yield*H(_e))return;let n=yield*enrichProcessExitWithStderr(t);if(!(yield*yn(he,e=>ft(e)?[!1,e]:[!0,ke(n)])))return yield*Rt(ve);yield*j(function*(){yield*closeActiveAssistantSegment({queue:p,assistantSegmentRef:g}),yield*z(p,{_tag:`ConnectionTerminated`,error:n}),yield*e.onTermination?.(n)??N}).pipe(Oe(ue(ve,void 0)))}),logRequest=t=>e.requestLogger?e.requestLogger(t):N,runLoggedSessionWrite=(e,t,n)=>_n(Le,e=>e+1).pipe(u(runLoggedRequest(e,t,n))),withStartupTimeout=(e,t)=>t.pipe(De({duration:pl,orElse:()=>kt(new G({operation:`call-rpc`,method:e,detail:`${e} timed out waiting for RPC response`,cause:void 0}))})),runLoggedRequest=(t,n,r)=>logRequest({method:t,payload:n,status:`started`}).pipe(I(()=>(e.onStderr?Ze(r,Rt(ye)):r).pipe(de(l,e=>H(he).pipe(I(h({onNone:()=>vt(e),onSome:kt})))),Ge(e=>enrichProcessExitWithStderr(e).pipe(I(kt))),We(e=>logRequest({method:t,payload:n,status:`succeeded`,result:e})),bt(e=>logRequest({method:t,payload:n,status:`failed`,cause:e}))))),Be=e.spawn.shell===!1?{command:e.spawn.command,args:e.spawn.args,shell:!1}:yield*Yr(e.spawn.command,e.spawn.args,{...e.spawn.env?{env:e.spawn.env}:{},extendEnv:spawnExtendsEnv(e.spawn)}),Ve=spawnExtendsEnv(e.spawn)?{...process.env,...e.spawn.env}:e.spawn.env??{},C=e.ownDescendantProcessGroups===!0&&e.processGroupPlatform===`linux`?yield*x(()=>{try{return e.linuxCgroupController===null?void 0:(e.linuxCgroupController??makeLinuxCgroupController()).create()}catch{return}}):void 0;C!==void 0&&(yield*yt(d,dt(terminateLinuxCgroupLease(C)).pipe(pt({log:!0}))));let He=Be.command;if(C!==void 0&&!t.isAbsolute(Be.command)){let t=resolveLinuxCgroupTargetCommand(Be.command,e.spawn.cwd??e.cwd,Ve);if(t===void 0)return yield*new Ln({command:e.spawn.command,cause:/* @__PURE__ */ Error(`Contained ACP command was not found on PATH`)});He=t}let Ue=yield*$r,T=C===void 0?yield*Ue.wrap({command:Be.command,args:Be.args,name:`acp`,threadId:yield*Xr,env:Ve}):void 0,Ke=T===void 0||Be.shell?Be:{...T,shell:!1},qe=T?.unit,E=qe===void 0?N:yield*ht(Ue.stop(qe));yield*yt(d,E);let Ye=C===void 0?Ke:{...wrapCommandForLinuxCgroup(C,He,Be.args),shell:!1},Qe=C===void 0?e.spawn.env:{...e.spawn.env,ELECTRON_RUN_AS_NODE:`1`,T3_ACP_CGROUP_WRAPPER:`1`},O=yield*a.spawn(wn(Ye.command,Ye.args,{...e.spawn.cwd?{cwd:e.spawn.cwd}:{},...Qe?{env:Qe}:{},extendEnv:spawnExtendsEnv(e.spawn),...e.ownDetachedProcessGroup===void 0?{}:{detached:e.ownDetachedProcessGroup&&o!==`win32`},shell:Ye.shell,forceKillAfter:`5 seconds`})).pipe(Ct(At,d),fe(t=>new Ln({command:e.spawn.command,cause:t})));yield*Zr(Ue,d,O.pid,`acp`,yield*Xr),qe!==void 0&&(yield*Ue.hold(qe,O.pid),yield*O.exitCode.pipe(at({onFailure:()=>E,onSuccess:()=>E}),It(d)));let k=/* @__PURE__ */ new Map,et=/* @__PURE__ */ new Map,nt=/* @__PURE__ */ new Map,it={value:void 0},ot=e.ownDescendantProcessGroups===!0?yield*ct({try:()=>{if(e.posixProcessTreeController!==void 0)return e.posixProcessTreeController;if(e.processGroupPlatform===void 0)throw new si({detail:`POSIX ACP descendant ownership requires a supported host platform`});return ai(e.processGroupPlatform)},catch:t=>new Ln({command:e.spawn.command,cause:t})}):void 0;if(ot!==void 0){let observeOwnership=()=>observePosixOwnershipLedger({childQueues:nt,controller:ot,frontier:et,ledger:k,root:it,rootPid:Number(O.pid)});yield*ct({try:observeOwnership,catch:t=>new Ln({command:e.spawn.command,cause:t})}),C===void 0&&(yield*observePosixOwnershipLedgerContinuously({childQueues:nt,controller:ot,frontier:et,ledger:k,root:it,rootPid:Number(O.pid)}).pipe(It(d)))}let signalOwnedProcessGroup=e=>ct({try:()=>(ii(Number(O.pid),e),!0),catch:t=>new si({cause:t,detail:`Failed to signal ACP process group ${O.pid} with ${e}`})}).pipe(Ge(e=>e.cause?.code===`ESRCH`?Ht(!1):kt(e))),st=e.windowsProcessTreeTerminator??(e=>terminateWindowsProcessTreeWithTaskkill(e).pipe(Ct(Tn,a))),A=D(`AcpSessionRuntime.terminatePosixProcessTree`)(function*(t,n){let r=n??e.processGroupPlatform;if(r===void 0||r===`win32`)return yield*new si({detail:`POSIX ACP descendant ownership requires a supported host platform`});yield*terminatePosixOwnedProcessTree({controller:yield*ct({try:()=>ot??ai(r),catch:e=>gl(e)?e:new si({cause:e,detail:`Failed to initialize ACP descendant ownership on ${r}`})}),grace:t,ledger:k,root:it,rootPid:Number(O.pid)})}),lt=j(function*(){if(e.ownDetachedProcessGroup!==!0)return;if(e.processGroupPlatform===void 0)return yield*new si({detail:`Detached ACP process-group ownership requires a host platform`});if(e.processGroupPlatform===`win32`)return yield*st(Number(O.pid));if(C!==void 0){ot!==void 0&&(yield*x(()=>signalLinuxCgroupRootTerm({controller:ot,lease:C,root:it})));let t=e.processGroupTerminationGrace??`1 second`;return t!==0&&(yield*je(t)),yield*terminateLinuxCgroupLease(C)}if(e.ownDescendantProcessGroups===!0)return yield*A(e.processGroupTerminationGrace??`1 second`);if(!(yield*signalOwnedProcessGroup(`SIGTERM`)))return;let t=e.processGroupTerminationGrace??`1 second`;t!==0&&(yield*je(t)),yield*signalOwnedProcessGroup(`SIGKILL`)}).pipe(withWallClock),M=yield*ht(dt(lt));if(e.ownDetachedProcessGroup===!0){let t=o===`win32`?terminateWindowsProcessTreeWithTaskkill(Number(O.pid)).pipe(Ct(Tn,a)):C===void 0?e.ownDescendantProcessGroups===!0?A(0,o):signalOwnedProcessGroup(`SIGKILL`).pipe(i):terminateLinuxCgroupLease(C);yield*yt(d,dt(t).pipe(pt({log:!0})))}yield*O.stderr.pipe(on(),Wt(t=>_n(be,e=>appendAcpStderrTail(e,t)).pipe(u(e.onStderr?e.onStderr(t.slice(-32768)):N),Ge(e=>j(function*(){yield*S(e),yield*Re(ye,e),yield*O.kill({forceKillAfter:`1 second`}).pipe(r)})))),Oe(ue(Ce,void 0)),r,It(d));let _t=yield*mt(layerChildProcess(O,{...e.transformStdout?{transformStdout:e.transformStdout}:{},...e.transformSessionUpdate?{transformSessionUpdate:e.transformSessionUpdate}:{},...e.protocolLogging?.logIncoming===void 0?{}:{logIncoming:e.protocolLogging.logIncoming},...e.protocolLogging?.logOutgoing===void 0?{}:{logOutgoing:e.protocolLogging.logOutgoing},...e.protocolLogging?.logger?{logger:e.protocolLogging.logger}:{},...e.onIncomingRequest?{onIncomingRequest:e.onIncomingRequest}:{},onTermination:e=>S(e).pipe(Oe(ut(d,Vt(e)).pipe(c,i))),...e.onOutgoingResponseFailure?{onOutgoingResponseFailure:e.onOutgoingResponseFailure}:{},...e.onOutgoingResponse?{onOutgoingResponse:e.onOutgoingResponse}:{},...e.onUndecodableNotification?{onUndecodableNotification:e.onUndecodableNotification}:{}})).pipe(Ct(At,d)),P=yield*re(AcpClient).pipe(rt(_t)),F=yield*B(0),processSessionUpdate=e=>(e.update.sessionUpdate===`config_option_update`?_n(F,e=>e+1).pipe(u(_n(Le,e=>e+1))):e.update.sessionUpdate===`current_mode_update`?_n(Le,e=>e+1):N).pipe(u(bl({queue:p,modeStateRef:m,configOptionsRef:_,toolCallsRef:ie,shownToolCallIds:oe,assistantSegmentRef:g,assistantItemRuntimeId:se,params:e})));yield*P.handleSessionUpdate(e=>me.withPermit(j(function*(){if(ft(yield*H(he)))return;let t=yield*H(b),n=ft(t)&&t.value.active&&e.sessionId===t.value.sessionId;if(n&&Cr(e,t.value.sessionId)){let e=yield*ee;yield*V(b,ke({...t.value,lastActivityAtMillis:e}))}if(fr(e))return;let r=yield*H(le);if(r._tag===`Starting`)isStartupMetadataUpdate(e)&&(yield*_n(pe,t=>[...t.filter(t=>t.sessionId!==e.sessionId||t.update.sessionUpdate!==e.update.sessionUpdate),e].slice(-32)));else if(n){if(e.update.sessionUpdate===`config_option_update`){let t=e.update.configOptions;yield*_n(b,e=>ft(e)?ke({...e.value,candidateConfigOptions:t}):e)}}else r._tag===`Started`&&e.sessionId===r.result.sessionId&&((yield*H(Fe))||e.update.sessionUpdate!==`agent_message_chunk`&&e.update.sessionUpdate!==`agent_thought_chunk`)&&(yield*processSessionUpdate(e))}))),yield*yt(d,V(_e,!0).pipe(u(ue(y,void 0))));let xt={fs:{readTextFile:!1,writeTextFile:!1,...e.clientCapabilities?.fs},terminal:e.clientCapabilities?.terminal??!1,session:{...e.clientCapabilities?.session,notices:{},compaction:{}},...e.clientCapabilities?.plan?{plan:e.clientCapabilities.plan}:{},...e.clientCapabilities?.auth?{auth:e.clientCapabilities.auth}:{},...e.clientCapabilities?.elicitation?{elicitation:e.clientCapabilities.elicitation}:{},...e.clientCapabilities?._meta?{_meta:e.clientCapabilities._meta}:{}},wt=j(function*(){yield*ze;let e=yield*H(le);return e._tag===`Started`?e.result:yield*new G({detail:`ACP session runtime has not been started`,cause:`ACP session runtime has not been started`})}),L=D(`AcpSessionRuntime.validateConfigOptionValue`)(function*(t,n,r){let i=yield*bn(_),a=yr(i,t);if(!a)return;if(a.type===`boolean`)return typeof n==`boolean`?void 0:yield*new W({code:-32602,errorMessage:`Invalid value ${formatConfigOptionValue(n)} for session config option "${a.id}": expected boolean`,data:{configId:a.id,expectedType:`boolean`,receivedValue:n}});if(typeof n!=`string`)return yield*new W({code:-32602,errorMessage:`Invalid value ${formatConfigOptionValue(n)} for session config option "${a.id}": expected string`,data:{configId:a.id,expectedType:`string`,receivedValue:n}});let o=Dr(a);if(!(r||o.includes(n))&&!(a===zr(i)&&e.customModels?.includes(n)))return yield*new W({code:-32602,errorMessage:`Invalid value ${formatConfigOptionValue(n)} for session config option "${a.id}": expected one of ${o.join(`, `)}`,data:{configId:a.id,allowedValues:o,receivedValue:n}})}),Tt=D(`AcpSessionRuntime.updateConfigOptions`)(function*(e){let t=sessionConfigOptionsFromSetup(e);yield*xn(_,t),yield*z(p,{_tag:`ConfigOptionsUpdated`,configOptions:t,rawPayload:e})}),updateCurrentModeId=e=>_n(m,t=>t&&{...t,currentModeId:e}),R=D(`AcpSessionRuntime.adoptSession`)(function*(t,n){let r=yield*wt,i=n._meta,a=typeof i==`object`&&!!i&&!Array.isArray(i)&&i.t3SessionLoadReady===`replay_idle`,o=_r(n)??(a?r.modelConfigId:void 0),s=ci(n);s===void 0?a||(yield*V(m,void 0)):yield*V(m,s),n.configOptions!==void 0&&n.configOptions!==null?yield*xn(_,sessionConfigOptionsFromSetup(n)):a||(yield*xn(_,sessionConfigOptionsFromSetup(n)));let c={sessionId:t,initializeResult:r.initializeResult,sessionSetupResult:n,modelConfigId:o,acceptsHttpMcpServers:acceptsHttpMcpServers(r.initializeResult,e.acceptsUnadvertisedHttpMcp)};return yield*V(ie,/* @__PURE__ */ new Map),yield*V(g,{nextSegmentIndex:0}),yield*V(le,{_tag:`Started`,result:c}),c}),Dt=vn(Ie,ce()).pipe(I(h({onNone:()=>N,onSome:e=>qt(e.response)})),i),Mt=D(`AcpSessionRuntime.followLateSessionLoad`)(function*(e,t){let n=yield*H(Ie);if(gt(n)||n.value.provisional!==e.sessionSetupResult)return;let{payload:i,response:a}=n.value,o=yield*bn(_),s=yield*H(m),c=t??(yield*H(Le)),f=D(`AcpSessionRuntime.adoptLateSessionLoad`)(function*(t){let n=yield*H(Ie),r=yield*H(le);if(gt(n)||n.value.response!==a||r._tag!==`Started`||r.result!==e||(yield*H(_e))||(yield*bn(_))!==o||(yield*H(m))!==s||(yield*H(Le))!==c)return;yield*V(Ie,ce());let i={...e,sessionSetupResult:t,modelConfigId:_r(t)??e.modelConfigId};yield*V(le,{_tag:`Started`,result:i});let l=ci(t);l!==void 0&&(yield*V(m,l)),t.configOptions==null?l!==void 0&&(yield*processSessionUpdate({sessionId:e.sessionId,update:{sessionUpdate:`current_mode_update`,currentModeId:l.currentModeId}})):yield*processSessionUpdate({sessionId:e.sessionId,update:{sessionUpdate:`config_option_update`,configOptions:t.configOptions}}),yield*z(p,{_tag:`SessionSetupAdopted`,result:i})});yield*$t(a).pipe(I(h({onNone:()=>kt(new G({operation:`call-rpc`,method:`session/load`,detail:`session/load timed out after replay idle`,cause:void 0})),onSome:e=>me.withPermit(f(e)).pipe(u(logRequest({method:`session/load`,payload:i,status:`succeeded`,result:e})))})),bt(e=>l(e)?N:logRequest({method:`session/load`,payload:i,status:`failed`,cause:e})),r,It(d))}),runLoadSessionWithReplayIdle=(t,n)=>Ae.withPermits(1)(j(function*(){let i=ne(e.sessionLoadTimeout??fl),a=ne(e.sessionLoadReplayIdleGap??ml);return yield*V(b,ke({active:!0,sessionId:t.sessionId,lastActivityAtMillis:void 0,idleGap:a,initializeResult:n})),yield*Dt,yield*j(function*(){yield*logRequest({method:`session/load`,payload:t,status:`started`});let n=yield*P.agent.loadSession(t).pipe(Xe(i),It(d)),a=$t(n).pipe(w(Te(e=>({response:e,provisional:!1})))),o=yield*(e.sessionLoadReplayIdleReadiness===!0?j(function*(){let e=yield*Wr({gateRef:b}).pipe(It(d));return yield*Ze(a,$t(e).pipe(w(e=>ke({response:e,provisional:!0})))).pipe(Oe(qt(e).pipe(r)))}):a).pipe(Xe(i),I(e=>f($e(e),()=>new G({operation:`call-rpc`,method:`session/load`,detail:`session/load timed out waiting for RPC response or replay idle gap`,cause:void 0}))),Et(e=>ge(e)&&e.value.provisional?N:qt(n).pipe(r)),We(({response:e})=>logRequest({method:`session/load`,payload:t,status:`succeeded`,result:e})),bt(e=>logRequest({method:`session/load`,payload:t,status:`failed`,cause:e}))),s=yield*H(b),c=ft(s)?s.value.candidateConfigOptions:void 0,l=o.response.configOptions==null&&c!==void 0?{...o.response,configOptions:c}:o.response;return o.provisional&&(yield*V(Ie,ke({payload:t,provisional:l,response:n}))),l}).pipe(Oe(V(b,ce())))})),setConfigOption=(e,t,n)=>L(e,t,n?.allowUnlistedValue===!0).pipe(u(wt),I(r=>bn(_).pipe(I(i=>{let a=yr(i,e);if(a&&n?.resendCurrentValue!==!0&&configOptionCurrentValueMatches(a,t))return Ht({configOptions:i});let o=typeof t==`boolean`?{sessionId:r.sessionId,configId:e,type:`boolean`,value:t}:{sessionId:r.sessionId,configId:e,value:String(t)};return H(F).pipe(I(e=>runLoggedSessionWrite(`session/set_config_option`,o,P.agent.setSessionConfigOption(o)).pipe(We(t=>H(F).pipe(I(n=>n===e?Tt(t):N))))))})))),Nt=j(function*(){let t={protocolVersion:2,clientCapabilities:xt,clientInfo:e.clientInfo,...e.initializeMeta===void 0?{}:{_meta:e.initializeMeta}},n=yield*runLoggedRequest(`initialize`,t,withStartupTimeout(`initialize`,P.agent.initialize(t)));return yield*e.onInitialized?.(n)??N,n}),Pt=j(function*(){yield*ze;let e=yield*xe();return yield*yield*yn(v,t=>{switch(t._tag){case`Started`:return[Ht(t.result),t];case`Starting`:return[Rt(t.deferred),t];case`NotStarted`:return[Nt.pipe(We(t=>V(v,{_tag:`Started`,result:t}).pipe(u(ue(e,t)))),bt(t=>te(e,t).pipe(u(V(v,{_tag:`NotStarted`}))))),{_tag:`Starting`,deferred:e}]}})}),sessionMcpServers=(t,n)=>{let r=t.agentCapabilities?.mcpCapabilities,i=n?.acpMcpServers??e.acpMcpServers??[],a=n?.httpMcpServers??e.httpMcpServers??[],o=r?.acp===!0&&i.length>0?i:r?.http===!0&&a.length>0?a:n?.mcpServers??e.mcpServers??[];return acceptsHttpMcpServers(t,e.acceptsUnadvertisedHttpMcp)?o:o.filter(e=>!(`type`in e)||e.type!==`http`)},sessionSetupFields=t=>{let n=e.sessionMeta?.(t),r=[...e.additionalDirectories??[],...t.agentCapabilities?.sessionCapabilities?.additionalDirectories==null?[]:e.extraRoots??[]];return{...r.length>0?{additionalDirectories:r}:{},...n==null?{}:{_meta:n}}},Ft=j(function*(){let t=yield*Pt,n=D(`AcpSessionRuntime.authenticateAfterRequired`)(function*(n){let r=e.authMethodId?.trim(),i=selectAcpAgentAuthMethod(t.authMethods,r);if(r&&t.authMethods!==void 0&&i===void 0)return yield*new G({detail:`ACP agent did not advertise configured authentication method "${r}"`,cause:{configuredAuthMethodId:r,authMethods:t.authMethods}});if(i!==void 0&&i.type!==void 0&&i.type!==`agent`)return yield*new G({detail:`ACP authentication method "${i.id}" requires ${i.type} authentication, which cannot run inside a headless provider session`,cause:i});let a=i?.id??r;if(!a)return yield*n;let o={methodId:a};yield*runLoggedRequest(`authenticate`,o,P.agent.authenticate(o))}),r=j(function*(){let n,r,i=sessionSetupFields(t);if(e.resumeSessionId){if(n=e.resumeSessionId,t.agentCapabilities?.loadSession===!0&&e.resumeMethod!==`resume`){let a={sessionId:n,cwd:e.cwd,...i,mcpServers:sessionMcpServers(t)};r=yield*runLoadSessionWithReplayIdle(a,t)}else if(t.agentCapabilities?.sessionCapabilities?.resume!=null){let a={sessionId:n,cwd:e.cwd,...i,mcpServers:sessionMcpServers(t)};r=yield*runLoggedRequest(`session/resume`,a,withStartupTimeout(`session/resume`,P.agent.resumeSession(a)))}else return yield*new W({code:-32601,method:e.resumeMethod===`resume`?`session/resume`:`session/load`,errorMessage:`ACP agent does not advertise session/load or session/resume support`})}else{let a={cwd:e.cwd,mcpServers:sessionMcpServers(t),...i},o=yield*runLoggedRequest(`session/new`,a,withStartupTimeout(`session/new`,P.agent.createSession(a)));n=o.sessionId,r=o}return{sessionId:n,sessionSetupResult:r}});if(e.authenticateEagerly===!0){let t={methodId:e.authMethodId??``};yield*runLoggedRequest(`authenticate`,t,P.agent.authenticate(t))}let{sessionId:i,sessionSetupResult:a}=yield*r.pipe(s(t=>!(!isAcpAuthenticationRequired(t)||e.authenticateOnAuthRequired===!1),e=>n(e).pipe(u(r))));return yield*V(m,ci(a)),yield*xn(_,sessionConfigOptionsFromSetup(a)),{sessionId:i,initializeResult:t,sessionSetupResult:a,modelConfigId:_r(a),acceptsHttpMcpServers:acceptsHttpMcpServers(t,e.acceptsUnadvertisedHttpMcp)}}),Lt=j(function*(){yield*ze;let e=yield*xe();return yield*yield*yn(le,t=>{switch(t._tag){case`Started`:return[Ht(t.result),t];case`Starting`:return[Rt(t.deferred),t];case`NotStarted`:return[Ft.pipe(We(t=>me.withPermit(j(function*(){let n=yield*H(he);if(ft(n))return yield*n.value;yield*V(le,{_tag:`Started`,result:t});let r=yield*H(Le),i=yield*vn(pe,[]);for(let e of i)e.sessionId===t.sessionId&&(yield*processSessionUpdate(e));yield*Mt(t,r),yield*ue(e,t)}))),bt(t=>te(e,t).pipe(u(V(le,{_tag:`NotStarted`})),u(V(pe,[]))))),{_tag:`Starting`,deferred:e}]}})}),zt=j(function*(){if(yield*H(_e))return;let e=yield*xe();yield*me.withPermit(j(function*(){gt(yield*H(Pe))&&(yield*V(Fe,!1),yield*closeActiveAssistantSegment({queue:p,assistantSegmentRef:g})),yield*z(p,{_tag:`EventStreamBarrier`,acknowledge:e})})),yield*Ze(Rt(e),Rt(y))}),Bt=D(`AcpSessionRuntime.retireRuntime`)(function*(e){yield*S(e),yield*O.kill({forceKillAfter:`1 second`}).pipe(r)}),joinPrompt=t=>$t(t).pipe(de(t=>e.cancelBehavior!==`wait-for-prompt`&&l(t),e=>Ht({stopReason:`cancelled`}))),Ut=j(function*(){let t=yield*wt,n=yield*H(Pe),i={sessionId:t.sessionId,...e.cancelMeta===void 0?{}:{_meta:e.cancelMeta}},a=ft(n)?awaitPromptQueued(n.value).pipe(Xe(e.cancelTimeout??hl)):N;if(e.cancelBehavior!==`wait-for-prompt`){if(e.interruptPromptOnCancel===!1)return yield*a,yield*P.agent.cancel(i);ft(n)&&(yield*qt(n.value.fiber).pipe(r)),yield*P.agent.cancel(i).pipe(r);return}if(yield*a,yield*P.agent.cancel(i),gt(n))return;let o=yield*j(function*(){let e=yield*Zt(n.value.fiber);return yield*Rt(n.value.completed),gt(yield*H(he))&&(yield*zt),e}).pipe(Xe(e.cancelTimeout??hl));if(gt(o)){let e=new G({operation:`call-rpc`,method:`session/cancel`,detail:`The ACP agent did not finish cancellation. Its process was stopped.`,cause:void 0});return yield*Bt(e),yield*e}if(ae(o.value))return yield*vt(o.value.cause)});return{handleRequestPermission:P.handleRequestPermission,handleElicitation:P.handleElicitation,handleMcpConnect:P.handleMcpConnect,handleMcpMessage:P.handleMcpMessage,handleMcpDisconnect:P.handleMcpDisconnect,handleMcpNotification:P.handleMcpNotification,handleReadTextFile:P.handleReadTextFile,handleWriteTextFile:P.handleWriteTextFile,handleCreateTerminal:P.handleCreateTerminal,handleTerminalOutput:P.handleTerminalOutput,handleTerminalWaitForExit:P.handleTerminalWaitForExit,handleTerminalKill:P.handleTerminalKill,handleTerminalRelease:P.handleTerminalRelease,handleSessionUpdate:P.handleSessionUpdate,handleElicitationComplete:P.handleElicitationComplete,handleUnknownExtRequest:P.handleUnknownExtRequest,handleUnknownExtNotification:P.handleUnknownExtNotification,handleExtRequest:P.handleExtRequest,handleExtNotification:P.handleExtNotification,initialize:()=>Pt,authenticate:e=>Pt.pipe(u(runLoggedRequest(`authenticate`,{methodId:e},P.agent.authenticate({methodId:e}))),i),start:()=>Lt,getEvents:()=>Xt(p),drainEvents:zt,getModeState:H(m),getConfigOptions:bn(_),configOptionChanges:Cn(_),newSession:t=>Lt.pipe(We(()=>Dt),I(n=>{let r={cwd:e.cwd,...sessionSetupFields(n.initializeResult),mcpServers:sessionMcpServers(n.initializeResult,t)};return runLoggedRequest(`session/new`,r,P.agent.createSession(r))}),I(e=>R(e.sessionId,e))),loadSession:(t,n)=>Lt.pipe(I(r=>{let i={sessionId:t,cwd:e.cwd,...sessionSetupFields(r.initializeResult),mcpServers:sessionMcpServers(r.initializeResult,n)};return runLoadSessionWithReplayIdle(i,r.initializeResult)}),I(e=>R(t,e)),We(e=>Mt(e))),resumeSession:(t,n)=>Lt.pipe(We(()=>Dt),I(r=>{let i={sessionId:t,cwd:e.cwd,...sessionSetupFields(r.initializeResult),mcpServers:sessionMcpServers(r.initializeResult,n)};return runLoggedRequest(`session/resume`,i,P.agent.resumeSession(i))}),I(e=>R(t,e))),forkSession:(t,n,r)=>Lt.pipe(We(()=>Dt),I(i=>{let a={sessionId:t,cwd:e.cwd,...sessionSetupFields(i.initializeResult),mcpServers:sessionMcpServers(i.initializeResult,n),...r===void 0?{}:{_meta:r}};return runLoggedRequest(`session/fork`,a,P.agent.forkSession(a))}),I(e=>R(e.sessionId,e))),listSessions:t=>{let n={cwd:e.cwd,...t===void 0?{}:{cursor:t}};return Pt.pipe(jt(e=>e.agentCapabilities?.sessionCapabilities?.list!=null,()=>new W({code:-32601,errorMessage:`ACP agent does not advertise session/list support`})),u(runLoggedRequest(`session/list`,n,P.agent.listSessions(n))))},closeSession:e=>Lt.pipe(I(t=>{let n={sessionId:e??t.sessionId};return runLoggedRequest(`session/close`,n,P.agent.closeSession(n))})),deleteSession:e=>Pt.pipe(jt(e=>e.agentCapabilities?.sessionCapabilities?.delete!=null,()=>new W({code:-32601,errorMessage:`ACP agent does not advertise session/delete support`})),u(runLoggedRequest(`session/delete`,{sessionId:e},P.agent.deleteSession({sessionId:e})))),listProviders:Pt.pipe(jt(e=>e.agentCapabilities?.providers!=null,()=>new W({code:-32601,errorMessage:`ACP agent does not advertise provider configuration support`})),u(runLoggedRequest(`providers/list`,{},P.agent.listProviders({})))),setProvider:e=>Pt.pipe(jt(e=>e.agentCapabilities?.providers!=null,()=>new W({code:-32601,errorMessage:`ACP agent does not advertise provider configuration support`})),u(runLoggedRequest(`providers/set`,{...e,...e.headers===void 0?{}:{headers:Object.fromEntries(Object.keys(e.headers).map(e=>[e,`[redacted]`]))}},P.agent.setProvider(e)))),disableProvider:e=>{let t={providerId:e};return Pt.pipe(jt(e=>e.agentCapabilities?.providers!=null,()=>new W({code:-32601,errorMessage:`ACP agent does not advertise provider configuration support`})),u(runLoggedRequest(`providers/disable`,t,P.agent.disableProvider(t))))},logout:Pt.pipe(jt(e=>e.agentCapabilities?.auth?.logout!=null,()=>new W({code:-32601,errorMessage:`ACP agent does not advertise logout support`})),u(runLoggedRequest(`logout`,{},P.agent.logout({})))),prompt:(t,n)=>Ee.withPermit(tt(Me.withPermit(j(function*(){let e=yield*wt;yield*closeActiveAssistantSegment({queue:p,assistantSegmentRef:g}),yield*V(Fe,!0);let r={sessionId:e.sessionId,...t},i=yield*xe(),a=yield*xe(),o={fiber:yield*runLoggedRequest(`session/prompt`,r,P.agent.prompt(r).pipe(Ct(Ys,a),Oe(ue(a,void 0)))).pipe(It(d)),completed:i,queued:a};return yield*V(Pe,ke(o)),n?.dispatched&&(yield*ue(n.dispatched,void 0)),o}).pipe(me.withPermit)),e=>{let t=joinPrompt(e.fiber).pipe(We(()=>closeActiveAssistantSegment({queue:p,assistantSegmentRef:g})),w(e=>({_tag:`Settled`,response:e})));return n?.released===void 0?t:Ze(t,Rt(n.released).pipe(we({_tag:`Released`,fiber:e.fiber})))},(t,n)=>j(function*(){ge(n)&&n.value._tag===`Released`?(yield*V(Pe,ce()),yield*ue(t.completed,void 0)):(e.cancelBehavior===`wait-for-prompt`&&ae(n)&&Ne(n.cause)&&(yield*Bt(new G({method:`session/prompt`,detail:`The ACP prompt stopped before the agent confirmed completion.`,cause:void 0}))),yield*qt(t.fiber).pipe(r),yield*V(Pe,ce()),yield*ue(t.completed,void 0))}))).pipe(I(e=>e._tag===`Settled`?Ht(e.response):joinPrompt(e.fiber))),cancel:e.cancelBehavior===`wait-for-prompt`||e.interruptPromptOnCancel===!1?Me.withPermit(Ut):Ut,...e.ownDetachedProcessGroup===!0?{terminateProcessGroup:M}:{},setMode:D(`AcpSessionRuntime.setMode`)(function*(e){let t=yield*H(m);if(t?.currentModeId===e)return{};let n=(yield*bn(_))?.find(e=>e.category===`mode`&&e.type===`select`);if(n===void 0&&t!==void 0){let t={sessionId:(yield*wt).sessionId,modeId:e};return yield*runLoggedSessionWrite(`session/set_mode`,t,P.agent.setSessionMode(t)),yield*updateCurrentModeId(e),{}}let r=yield*setConfigOption(n?.id??`mode`,e),i=ci({configOptions:r.configOptions});return i===void 0?yield*updateCurrentModeId(e):yield*updateCurrentModeId(i.currentModeId),{}}),setSessionModel:(e,t)=>wt.pipe(I(n=>{let r={sessionId:n.sessionId,modelId:e,...t===void 0?{}:{_meta:t}};return runLoggedSessionWrite(`session/set_model`,r,P.agent.setSessionModel(r))})),setConfigOption,setModel:e=>wt.pipe(I(t=>setConfigOption(t.modelConfigId??`model`,e)),i),request:(e,t)=>ze.pipe(u(runLoggedRequest(e,t,P.raw.request(e,t)))),notify:(e,t)=>ze.pipe(u(P.raw.notify(e,t)))}}),layer=e=>le(AcpSessionRuntime,yl(e));function sessionConfigOptionsFromSetup(e){return e?.configOptions??[]}function configOptionCurrentValueMatches(e,t){let n=e.currentValue;return e.type===`boolean`?n===t:typeof n==`string`&&n.trim()===String(t).trim()}function isStartupMetadataUpdate(e){switch(e.update.sessionUpdate){case`current_mode_update`:case`config_option_update`:case`available_commands_update`:return!0;default:return!1}}const bl=Nt(function*({queue:e,modeStateRef:t,configOptionsRef:n,toolCallsRef:r,shownToolCallIds:i,assistantSegmentRef:a,assistantItemRuntimeId:o,params:s}){if(s.update.sessionUpdate===`config_option_update`){let e=s.update.configOptions;yield*xn(n,e),yield*_n(t,t=>ci({configOptions:e})??t)}let c=Tr(s),l=c.modeId;if(l!==void 0){yield*_n(t,e=>e===void 0?e:updateModeState(e,l));let e=yield*bn(n),isStaleMode=e=>e.category===`mode`&&e.type===`select`&&e.currentValue!==l&&(l!==``||Dr(e).includes(``));e.some(isStaleMode)&&(yield*xn(n,e.map(e=>e.type===`select`&&isStaleMode(e)?{...e,currentValue:l}:e)))}for(let t of c.events)if(t._tag===`ToolCallUpdated`){let{merged:n,decision:o,active:s}=yield*yn(r,e=>{let n=e.get(t.toolCall.toolCallId),r=n?.state,i=Nr(r,t.toolCall),a=mr({previous:r,next:i,lastEmittedDetailLength:n?.lastEmittedDetailLength,skippedSinceEmit:n?.skippedSinceEmit??0}),o=new Map(e);return i.status===`completed`||i.status===`failed`?o.delete(i.toolCallId):o.set(i.toolCallId,{state:i,lastEmittedDetailLength:a.emit?Vr(i):n?.lastEmittedDetailLength,skippedSinceEmit:a.skippedSinceEmit}),[{merged:i,decision:a,active:n!==void 0},o]});if(!o.emit)continue;i.has(n.toolCallId)||(i.add(n.toolCallId),i.size>256&&i.delete(i.values().next().value),s||(yield*closeActiveAssistantSegment({queue:e,assistantSegmentRef:a}))),yield*z(e,{_tag:`ToolCallUpdated`,toolCall:n,rawPayload:t.rawPayload})}else if(t._tag===`ContentDelta`){if(t.text.trim().length===0&&!(yield*H(a)).activeItemId)continue;let n=yield*ensureActiveAssistantSegment({queue:e,assistantSegmentRef:a,sessionId:s.sessionId,assistantItemRuntimeId:o});yield*z(e,{...t,itemId:n})}else yield*z(e,t)});function updateModeState(e,t){let n=t.trim();return n&&e.availableModes.some(e=>e.id===n)?{...e,currentModeId:n}:e}const assistantItemId=(e,t,n)=>`assistant:${e}:runtime:${t}:segment:${n}`,ensureActiveAssistantSegment=({queue:e,assistantSegmentRef:t,sessionId:n,assistantItemRuntimeId:r})=>yn(t,e=>{if(e.activeItemId)return[{itemId:e.activeItemId},e];let t=assistantItemId(n,r,e.nextSegmentIndex);return[{itemId:t,startedEvent:{_tag:`AssistantItemStarted`,itemId:t}},{nextSegmentIndex:e.nextSegmentIndex+1,activeItemId:t}]}).pipe(I(t=>t.startedEvent?z(e,t.startedEvent).pipe(we(t.itemId)):Ht(t.itemId))),closeActiveAssistantSegment=({queue:e,assistantSegmentRef:t})=>yn(t,e=>e.activeItemId?[{_tag:`AssistantItemCompleted`,itemId:e.activeItemId},{nextSegmentIndex:e.nextSegmentIndex}]:[void 0,e]).pipe(I(t=>t?z(e,t):N));export{parseUnifiedCgroupPath as a,terminatePosixOwnedProcessTree as c,yl as i,wrapCommandForLinuxCgroup as l,acceptsHttpMcpServers as n,selectAcpAgentAuthMethod as o,layer as r,signalLinuxCgroupRootTerm as s,AcpSessionRuntime as t};
//# sourceMappingURL=AcpSessionRuntime-DAfdNT14.mjs.map