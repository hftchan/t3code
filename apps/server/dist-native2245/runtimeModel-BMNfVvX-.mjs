#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import*as e from"node:fs";import*as t from"node:path";import{D as n,Dd as r,Dn as i,F as a,Gh as o,Gt as s,I as c,P as l,Rh as u,Rl as d,Sn as f,T as p,Un as m,V as h,X as g,Y as _,_c as ee,a as v,an as y,en as b,ft as x,j_ as te,ln as S,mn as ne,n as C,q as w,qn as T,x as re}from"./Schema-CJjxrQG8.mjs";import{t as ie}from"./Ref-CCeVWfq4.mjs";import{l as ae,r as oe}from"./toolActivity-DocAhTDG.mjs";import{t as E}from"./t3McpToolPresentation-BcNn22vB.mjs";import{c as se}from"./sessionConfig-BhwTwf6U.mjs";const ce=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Auth status capabilities supported by the agent.

Supplying \`{}\` means the agent supports the \`auth/status\` method.`,identifier:`AuthStatusCapabilities`})),le=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Logout capabilities supported by the agent.

Supplying \`{}\` means the agent supports the logout method.`,identifier:`LogoutCapabilities`})),ue=T(()=>_({status:m(x([ce,l]).annotate({description:"**UNSTABLE**\n\nThis capability is not part of the spec yet, and may be removed or changed at any point.\n\nWhether the agent supports the `auth/status` method.\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports the `auth/status` method."})),logout:m(x([le,l]).annotate({description:"Whether the agent supports the logout method.\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports the logout method."})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Authentication-related capabilities supported by the agent.`,identifier:`AgentAuthCapabilities`})),de=T(()=>_({image:m(v.annotate({description:"Agent supports `image` content blocks.",default:!1})),audio:m(v.annotate({description:"Agent supports `audio` content blocks.",default:!1})),embeddedContext:m(v.annotate({description:"Agent supports embedded context in `session/prompt` requests.\n\nWhen enabled, the Client is allowed to include `resource` content blocks\nin prompt requests for pieces of context that are referenced in the message.",default:!1})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Prompt capabilities supported by the agent in \`session/prompt\` requests.

Baseline agent functionality requires support for \`text\`
and \`resource_link\` content blocks in prompt requests.

Other variants must be explicitly opted in to.
Capabilities for different types of content in prompt requests.

Indicates which content types beyond the baseline (text and resource links)
the agent can process.

See protocol docs: [Prompt Capabilities](https://agentclientprotocol.com/protocol/v1/draft/initialization#prompt-capabilities)`,identifier:`PromptCapabilities`})),fe=T(()=>_({http:m(v.annotate({description:"Agent supports `http` MCP servers.",default:!1})),sse:m(v.annotate({description:"Agent supports `sse` MCP servers.",default:!1})),acp:m(v.annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Agent supports \`acp\` MCP servers.`,default:!1})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`MCP capabilities supported by the agent`,identifier:`McpCapabilities`})),pe=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:"Capabilities for the `session/list` method.\n\nSupplying `{}` means the agent supports listing sessions.",identifier:`SessionListCapabilities`})),me=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:"Capabilities for the `session/delete` method.\n\nSupplying `{}` means the agent supports deleting sessions from `session/list`.",identifier:`SessionDeleteCapabilities`})),he=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:"Capabilities for additional session directories support.\n\nSupplying `{}` means the agent supports the `additionalDirectories` field on\nsupported session lifecycle requests. Agents that also support\n`session/list` may return `SessionInfo.additionalDirectories` to report the\ncomplete ordered additional-root list associated with a listed session.",identifier:`SessionAdditionalDirectoriesCapabilities`})),ge=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:"Capabilities for the `override` system prompt mode.\n\nSupplying `{}` means the agent supports replacing its built-in default\ninstructions with the client-provided system prompt.",identifier:`SessionSystemPromptOverrideCapabilities`})),_e=T(()=>_({override:m(x([ge,l]).annotate({description:"Whether the agent supports `override` mode.\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports replacing its built-in default\ninstructions with the client-provided system prompt."})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:"System prompt delivery modes the agent supports in addition to `append`.\n\n`append` has no entry because every agent advertising\n`sessionCapabilities.systemPrompt` supports it.",identifier:`SessionSystemPromptModeCapabilities`})),ve=T(()=>_({mode:m(x([_e,l]).annotate({description:"Delivery modes the agent supports in addition to `append`.\n\nOptional. Omitted or `null` both mean the agent supports only `append`."})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:"Capabilities for client-provided system prompts.\n\nSupplying `{}` means the agent supports `systemPrompt` on session lifecycle\nrequests in `append` mode.",identifier:`SessionSystemPromptCapabilities`})),ye=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Capabilities for the \`session/fork\` method.

Supplying \`{}\` means the agent supports forking sessions.`,identifier:`SessionForkCapabilities`})),be=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:"**UNSTABLE**\n\nThis capability is not part of the spec yet, and may be removed or changed at any point.\n\nCapabilities for `session/archive` and `session/unarchive`.\n\nSupplying `{}` means the agent supports both methods, the `archived` filter on\n`session/list`, and `SessionInfo.archived`.",identifier:`SessionArchiveCapabilities`})),xe=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Capabilities for the \`session/status\` method.

Supplying \`{}\` means the agent supports checking session status.`,identifier:`SessionStatusCapabilities`})),Se=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Capabilities for the \`session/options\` method.

Supplying \`{}\` means the agent supports \`session/options\` and accepts initial config
option values on session setup requests.`,identifier:`SessionOptionsCapabilities`})),Ce=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:"**UNSTABLE**\n\nThis capability is not part of the spec yet, and may be removed or changed at any point.\n\nCapabilities for Client-set session titles.\n\nSupplying `{}` means the agent supports `session/set_title`. Agents report titles\nthrough `session/list` and `session_info_update` without this capability.",identifier:`SessionTitleCapabilities`})),we=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:"Capabilities for the `session/resume` method.\n\nSupplying `{}` means the agent supports resuming sessions.",identifier:`SessionResumeCapabilities`})),Te=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:"Capabilities for the `session/close` method.\n\nSupplying `{}` means the agent supports closing sessions.",identifier:`SessionCloseCapabilities`})),Ee=T(()=>_({list:m(x([pe,l]).annotate({description:"Whether the agent supports `session/list`.\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports listing sessions."})),delete:m(x([me,l]).annotate({description:"Whether the agent supports `session/delete`.\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports deleting sessions from `session/list`."})),additionalDirectories:m(x([he,l]).annotate({description:"Whether the agent supports `additionalDirectories` on supported session lifecycle requests.\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports `additionalDirectories` on\nsupported session lifecycle requests.\n\nAgents that also support `session/list` may return\n`SessionInfo.additionalDirectories` to report the complete ordered\nadditional-root list associated with a listed session."})),systemPrompt:m(x([ve,l]).annotate({description:"Whether the agent supports `systemPrompt` on session lifecycle requests.\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports `systemPrompt` in `append` mode."})),fork:m(x([ye,l]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Whether the agent supports \`session/fork\`.

Optional. Omitted or \`null\` both mean the agent does not advertise support.
Supplying \`{}\` means the agent supports forking sessions.`})),archive:m(x([be,l]).annotate({description:"**UNSTABLE**\n\nThis capability is not part of the spec yet, and may be removed or changed at any point.\n\nWhether the agent supports `session/archive` and `session/unarchive`.\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports both methods, the `archived` filter on\n`session/list`, and `SessionInfo.archived`. Agents that advertise it MUST also advertise `sessionCapabilities.list`."})),status:m(x([xe,l]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Whether the agent supports \`session/status\`.

Optional. Omitted or \`null\` both mean the agent does not advertise support.
Supplying \`{}\` means the agent supports checking session status.`})),options:m(x([Se,l]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Whether the agent supports \`session/options\`.

Optional. Omitted or \`null\` both mean the agent does not advertise support.
Supplying \`{}\` means the agent supports \`session/options\` and accepts initial
config option values on session setup requests.`})),title:m(x([Ce,l]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Whether the agent supports \`session/set_title\`.

Agents report titles through \`session/list\` and \`session_info_update\` without this
capability. It only advertises that Clients can set titles.

Optional. Omitted or \`null\` both mean the agent does not advertise support.
Supplying \`{}\` means the agent supports setting session titles.`})),resume:m(x([we,l]).annotate({description:"Whether the agent supports `session/resume`.\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports resuming sessions."})),close:m(x([Te,l]).annotate({description:"Whether the agent supports `session/close`.\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports closing sessions."})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:"Session capabilities supported by the agent.\n\nAs a baseline, all Agents **MUST** support `session/new`, `session/prompt`, `session/cancel`, and `session/update`.\n\nOptionally, they **MAY** support other session methods and notifications by specifying additional capabilities.\n\nNote: `session/load` is still handled by the top-level `loadSession` capability. This will be unified in future versions of the protocol.\n\nSee protocol docs: [Session Capabilities](https://agentclientprotocol.com/protocol/v1/draft/initialization#session-capabilities)",identifier:`SessionCapabilities`})),De=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Provider configuration capabilities supported by the agent.

Supplying \`{}\` means the agent supports provider configuration methods.`,identifier:`ProvidersCapabilities`})),Oe=T(()=>_({loadSession:m(v.annotate({description:"Whether the agent supports `session/load`.",default:!1})),promptCapabilities:m(T(()=>de).annotate({description:`Prompt capabilities supported by the agent.`,default:{image:!1,audio:!1,embeddedContext:!1}})),mcpCapabilities:m(T(()=>fe).annotate({description:`MCP capabilities supported by the agent.`,default:{http:!1,sse:!1,acp:!1}})),sessionCapabilities:m(T(()=>Ee).annotate({description:`Session lifecycle and prompt capabilities advertised by the agent.`,default:{}})),auth:m(T(()=>ue).annotate({description:`Authentication-related capabilities supported by the agent.`,default:{}})),providers:m(x([De,l]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Provider configuration capabilities supported by the agent.

Optional. Omitted or \`null\` both mean the agent does not advertise support.
Supplying \`{}\` means the agent supports provider configuration methods.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Capabilities supported by the agent.

Advertised during initialization to inform the client about
available features and content types.

See protocol docs: [Agent Capabilities](https://agentclientprotocol.com/protocol/v1/draft/initialization#agent-capabilities)`,identifier:`AgentCapabilities`})),D=T(()=>w.annotate({description:`A unique identifier for a conversation session between a client and agent.

Each session has its own context, conversation history, and state, so one
agent can run several independent sessions.

See protocol docs: [Session ID](https://agentclientprotocol.com/protocol/v1/draft/session-setup#session-id)`,identifier:`SessionId`})),ke=T(()=>x([n(`assistant`).annotate({description:`The assistant side of a conversation.`}),n(`user`).annotate({description:`The user side of a conversation.`})]).annotate({description:`The sender or recipient of messages and data in a conversation.`,identifier:`Role`})),O=T(()=>_({audience:m(x([C(ke).annotate({description:`Intended recipients for this content, such as the user or assistant.`}),l])),lastModified:m(x([w.annotate({description:`Timestamp indicating when the underlying resource was last modified.`}),l])),priority:m(x([c.annotate({description:`Relative importance of this content when clients choose what to surface.`,format:`double`}).check(b().annotate({expected:`a finite number`})),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Optional annotations for the client. The client can use annotations to inform how objects are used or displayed`,identifier:`Annotations`})),Ae=T(()=>_({mimeType:m(x([w.annotate({description:`MIME type describing the encoded media payload.`}),l])),text:w.annotate({description:`Text payload carried by this content block.`}),uri:w.annotate({description:`URI associated with this resource or media payload.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Text-based resource contents.`,identifier:`TextResourceContents`})),je=T(()=>_({blob:w.annotate({description:`Base64-encoded bytes for a binary resource payload.`}),mimeType:m(x([w.annotate({description:`MIME type describing the encoded media payload.`}),l])),uri:w.annotate({description:`URI associated with this resource or media payload.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Binary resource contents.`,identifier:`BlobResourceContents`})),Me=T(()=>x([T(()=>Ae).annotate({title:`TextResourceContents`,description:`Text resource contents embedded directly in the message.`}),T(()=>je).annotate({title:`BlobResourceContents`,description:`Binary resource contents embedded directly in the message.`})]).annotate({description:`Resource content that can be embedded in a message.`,identifier:`EmbeddedResourceResource`})),k=T(()=>x([_({type:n(`text`),annotations:m(x([O,l]).annotate({description:`Optional annotations that help clients decide how to display or route this content.`})),text:w.annotate({description:`Text payload carried by this content block.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Text provided to or from an LLM.`}),_({type:n(`image`),annotations:m(x([O,l]).annotate({description:`Optional annotations that help clients decide how to display or route this content.`})),data:w.annotate({description:`Base64-encoded media payload.`}),mimeType:w.annotate({description:`MIME type describing the encoded media payload.`}),uri:m(x([w.annotate({description:`URI associated with this resource or media payload.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`An image provided to or from an LLM.`}),_({type:n(`audio`),annotations:m(x([O,l]).annotate({description:`Optional annotations that help clients decide how to display or route this content.`})),data:w.annotate({description:`Base64-encoded media payload.`}),mimeType:w.annotate({description:`MIME type describing the encoded media payload.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Audio provided to or from an LLM.`}),_({type:n(`resource_link`),annotations:m(x([O,l]).annotate({description:`Optional annotations that help clients decide how to display or route this content.`})),description:m(x([w.annotate({description:`Optional human-readable details shown with this protocol object.`}),l])),mimeType:m(x([w.annotate({description:`MIME type describing the encoded media payload.`}),l])),name:w.annotate({description:`Human-readable name shown for this protocol object.`}),size:m(x([c.annotate({description:`Optional size of the linked resource in bytes, if known.`,format:`int64`}).check(S().annotate({expected:`an integer`})),l])),title:m(x([w.annotate({description:`Optional display title for end-user UI.`}),l])),uri:w.annotate({description:`URI associated with this resource or media payload.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A resource that the server is capable of reading, included in a prompt or tool call result.`}),_({type:n(`resource`),annotations:m(x([O,l]).annotate({description:`Optional annotations that help clients decide how to display or route this content.`})),resource:T(()=>Me).annotate({description:`Embedded resource payload, either text or binary data.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`The contents of a resource, embedded into a prompt or tool call result.`})]).annotate({description:`Content blocks represent displayable information in the Agent Client Protocol.

Content blocks appear in:
- User prompts sent via \`session/prompt\`
- Language model output streamed through \`session/update\` notifications
- Progress updates and results from tool calls

This structure is compatible with the Model Context Protocol (MCP), so agents can
forward content from MCP tool outputs without transformation.

See protocol docs: [Content](https://agentclientprotocol.com/protocol/v1/draft/content)`,identifier:`ContentBlock`})),A=T(()=>w.annotate({description:`Unique identifier for a message within a session.`,identifier:`MessageId`})),j=T(()=>w.annotate({description:`Unique identifier for a tool call within a session.`,identifier:`ToolCallId`})),Ne=T(()=>x([n(`read`).annotate({description:`Reading files or data.`}),n(`edit`).annotate({description:`Modifying files or content.`}),n(`delete`).annotate({description:`Removing files or data.`}),n(`move`).annotate({description:`Moving or renaming files.`}),n(`search`).annotate({description:`Searching for information.`}),n(`execute`).annotate({description:`Running commands or code.`}),n(`think`).annotate({description:`Internal reasoning or planning.`}),n(`fetch`).annotate({description:`Retrieving external data.`}),n(`switch_mode`).annotate({description:`Switching the current session mode.`}),n(`other`).annotate({description:`Other tool types (default).`})]).annotate({description:`Categories of tools that can be invoked.

Tool kinds help clients choose appropriate icons and optimize how they
display tool execution progress.

See protocol docs: [Creating](https://agentclientprotocol.com/protocol/v1/draft/tool-calls#creating)`,identifier:`ToolKind`})),Pe=T(()=>x([n(`pending`).annotate({description:`The tool call hasn't started running yet because the input is either
streaming or we're awaiting approval.`}),n(`in_progress`).annotate({description:`The tool call is currently running.`}),n(`completed`).annotate({description:`The tool call completed successfully.`}),n(`failed`).annotate({description:`The tool call failed with an error.`})]).annotate({description:`Execution status of a tool call.

Tool calls progress through different statuses during their lifecycle.

See protocol docs: [Status](https://agentclientprotocol.com/protocol/v1/draft/tool-calls#status)`,identifier:`ToolCallStatus`})),M=T(()=>w.annotate({description:`Typed identifier used for terminal values on the wire.`,identifier:`TerminalId`})),N=T(()=>x([_({type:n(`content`),content:T(()=>k).annotate({description:`The actual content block.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Standard content block (text, images, resources).`}),_({type:n(`diff`),path:w.annotate({description:`The absolute file path being modified.`}),oldText:m(x([w.annotate({description:"The original content (omitted or `null` for new files)."}),l])),newText:w.annotate({description:`The new content after modification.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A diff representing file modifications.

Shows changes to files in a format suitable for display in the client UI.

See protocol docs: [Content](https://agentclientprotocol.com/protocol/v1/draft/tool-calls#content)`}),_({type:n(`terminal`),terminalId:T(()=>M).annotate({description:`Identifier of the terminal instance to embed in the content stream.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Embed a terminal created with \`terminal/create\` by its id.

The terminal MUST be added before calling \`terminal/release\`.

See protocol docs: [Terminal](https://agentclientprotocol.com/protocol/v1/draft/terminals)`}),_({type:n(`session`),sessionId:T(()=>D).annotate({description:`The referenced session.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A display-only reference to another session that this tool call operates on,
such as a subagent it created, delegated to, or is waiting on.

The referenced session must already be known to the Client through ordinary
session setup or a \`subagent_update\` announcement. The reference does not
establish ownership, grant any Client-initiated controls, or report that the
referenced session received or finished any work.`})]).annotate({description:`Content produced by a tool call.

Tool calls can produce different types of content including
standard content blocks (text, images) or file diffs.

See protocol docs: [Content](https://agentclientprotocol.com/protocol/v1/draft/tool-calls#content)`,identifier:`ToolCallContent`})),P=T(()=>_({path:w.annotate({description:`The absolute file path being accessed or modified.`}),line:m(x([c.annotate({description:`Optional 1-based line number within the file.`,format:`uint32`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A file location being accessed or modified by a tool.

Enables clients to implement "follow-along" features that track
which files the agent is working with in real-time.

See protocol docs: [Following the Agent](https://agentclientprotocol.com/protocol/v1/draft/tool-calls#following-the-agent)`,identifier:`ToolCallLocation`})),Fe=T(()=>x([n(`high`).annotate({description:`High priority task - critical to the overall goal.`}),n(`medium`).annotate({description:`Medium priority task - important but not critical.`}),n(`low`).annotate({description:`Low priority task - nice to have but not essential.`})]).annotate({description:`Priority levels for plan entries.

Used to indicate the relative importance or urgency of different
tasks in the execution plan.
See protocol docs: [Plan Entries](https://agentclientprotocol.com/protocol/v1/draft/agent-plan#plan-entries)`,identifier:`PlanEntryPriority`})),Ie=T(()=>x([n(`pending`).annotate({description:`The task has not started yet.`}),n(`in_progress`).annotate({description:`The task is currently being worked on.`}),n(`completed`).annotate({description:`The task has been successfully completed.`})]).annotate({description:`Status of a plan entry in the execution flow.

Tracks the lifecycle of each task from planning through completion.
See protocol docs: [Plan Entries](https://agentclientprotocol.com/protocol/v1/draft/agent-plan#plan-entries)`,identifier:`PlanEntryStatus`})),F=T(()=>_({content:w.annotate({description:`Human-readable description of what this task aims to accomplish.`}),priority:T(()=>Fe).annotate({description:`The relative importance of this task.
Used to indicate which tasks are most critical to the overall goal.`}),status:T(()=>Ie).annotate({description:`Current execution status of this task.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A single entry in the execution plan.

Represents a task or goal that the assistant intends to accomplish
as part of fulfilling the user's request.
See protocol docs: [Plan Entries](https://agentclientprotocol.com/protocol/v1/draft/agent-plan#plan-entries)`,identifier:`PlanEntry`})),I=T(()=>w.annotate({description:`Unique identifier for a plan within a session.`,identifier:`PlanId`})),Le=T(()=>x([_({type:n(`items`),planId:T(()=>I).annotate({description:`The plan ID to update.`}),entries:C(F).annotate({description:`The list of tasks to be accomplished.

The Agent MUST send all entries with their current status.
The Client MUST replace the checklist with this \`planId\` on each update.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A plan represented as structured entries.`}),_({type:n(`markdown`),planId:T(()=>I).annotate({description:`The plan ID to update.`}),content:w.annotate({description:`The complete plan as Markdown, not just the text that changed.`}),path:m(x([w.annotate({description:"The absolute path of the file that holds this plan.\n\nOmitted and `null` both mean the plan has no file. A supplied path MUST\nbe absolute. `content` is the plan to display whether or not `path` is set.\nClients can use `path` to open the file."}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A plan represented as Markdown.`})]).annotate({description:`Updated content for a plan.`,identifier:`PlanUpdateContent`})),Re=T(()=>_({hint:w.annotate({description:`A hint to display when the input hasn't been provided yet`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`All text that was typed after the command name is provided as input.`,identifier:`UnstructuredCommandInput`})),ze=T(()=>x([T(()=>Re).annotate({title:`unstructured`,description:`All text that was typed after the command name is provided as input.`})]).annotate({description:`The input specification for a command.`,identifier:`AvailableCommandInput`})),Be=T(()=>_({name:w.annotate({description:"Command name (e.g., `create_plan`, `research_codebase`)."}),description:w.annotate({description:`Human-readable description of what the command does.`}),input:m(x([ze,l]).annotate({description:`Input for the command if required`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Information about a command.`,identifier:`AvailableCommand`})),L=T(()=>w.annotate({description:`Unique identifier for a Session Mode.`,identifier:`SessionModeId`})),R=T(()=>w.annotate({description:`Unique identifier for a session configuration option.`,identifier:`SessionConfigId`})),Ve=T(()=>x([n(`mode`).annotate({description:`Session mode selector.`}),n(`model`).annotate({description:`Model selector.`}),n(`model_config`).annotate({description:`Model-related configuration parameter.`}),n(`speed`).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Response speed selector, such as a fast mode toggle.`}),n(`thought_level`).annotate({description:`Thought/reasoning level selector.`}),w.annotate({title:`other`,description:`Unknown / uncategorized selector.`})]).annotate({description:`Semantic category for a session configuration option.

This is intended to help Clients distinguish broadly common selectors (e.g. model selector vs
session mode selector vs thought/reasoning level) for UX purposes (keyboard shortcuts, icons,
placement). It MUST NOT be required for correctness. Clients MUST handle missing or unknown
categories gracefully.

Category names beginning with \`_\` are free for custom use, like other ACP extension methods.
Category names that do not begin with \`_\` are reserved for the ACP spec.`,identifier:`SessionConfigOptionCategory`})),z=T(()=>w.annotate({description:`Unique identifier for a session configuration option value.`,identifier:`SessionConfigValueId`})),He=T(()=>_({value:T(()=>z).annotate({description:`Unique identifier for this option value.`}),name:w.annotate({description:`Human-readable label for this option value.`}),description:m(x([w.annotate({description:`Optional description for this option value.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A possible value for a session configuration option.`,identifier:`SessionConfigSelectOption`})),Ue=T(()=>w.annotate({description:`Unique identifier for a session configuration option value group.`,identifier:`SessionConfigGroupId`})),We=T(()=>_({group:T(()=>Ue).annotate({description:`Unique identifier for this group.`}),name:w.annotate({description:`Human-readable label for this group.`}),options:C(He).annotate({description:`The set of option values in this group.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A group of possible values for a session configuration option.`,identifier:`SessionConfigSelectGroup`})),Ge=T(()=>x([C(He).annotate({title:`Ungrouped`,description:`A flat list of options with no grouping.`}),C(We).annotate({title:`Grouped`,description:`A list of options grouped under headers.`})]).annotate({description:`Possible values for a session configuration option.`,identifier:`SessionConfigSelectOptions`})),B=T(()=>x([_({id:T(()=>R).annotate({description:`Unique identifier for the configuration option.`}),name:w.annotate({description:`Human-readable label for the option.`}),description:m(x([w.annotate({description:`Optional description for the Client to display to the user.`}),l])),category:m(x([Ve,l]).annotate({description:`Optional semantic category for this option (UX only).`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l])),type:n(`select`),currentValue:T(()=>z).annotate({description:`The currently selected value.`}),options:T(()=>Ge).annotate({description:`The set of selectable options.`})}).annotate({description:`A single-value selector (dropdown) session configuration option payload.`}),_({id:T(()=>R).annotate({description:`Unique identifier for the configuration option.`}),name:w.annotate({description:`Human-readable label for the option.`}),description:m(x([w.annotate({description:`Optional description for the Client to display to the user.`}),l])),category:m(x([Ve,l]).annotate({description:`Optional semantic category for this option (UX only).`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l])),type:n(`boolean`),currentValue:v.annotate({description:`The current value of the boolean option.`})}).annotate({description:`A boolean on/off toggle session configuration option payload.`})]).annotate({identifier:`SessionConfigOption`})),Ke=T(()=>_({amount:c.annotate({description:`Total cumulative cost for session.`,format:`double`}).check(b().annotate({expected:`a finite number`})),currency:w.annotate({description:'Unit of `amount`: an ISO 4217 currency code (e.g., "USD", "EUR") for money, or another\nunit such as "credits".'}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Cost information for a session.`,identifier:`Cost`})),qe=T(()=>x([n(`info`).annotate({description:`Informational notice.`}),n(`warning`).annotate({description:`Warning notice.`}),n(`error`).annotate({description:`Error notice.`}),w.annotate({title:`other`,description:`Custom or future notice severity.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Other unknown values are reserved for future ACP severities.`})]).annotate({description:`Severity hint for a session notice.`,identifier:`NoticeSeverity`})),V=T(()=>w.annotate({description:`Unique identifier for a context compaction within a session.`,identifier:`CompactionId`})),Je=T(()=>x([n(`in_progress`).annotate({description:`Compaction has started and has not finished.`}),n(`completed`).annotate({description:`Compaction finished successfully.`}),n(`failed`).annotate({description:`Compaction finished unsuccessfully.`}),n(`cancelled`).annotate({description:`Compaction was cancelled before it finished.`}),w.annotate({title:`other`,description:`Custom or future compaction status.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Other unknown values are reserved for future ACP statuses.`})]).annotate({description:`Lifecycle state of a context compaction.`,identifier:`CompactionStatus`})),Ye=T(()=>_({prompt:C(k).annotate({description:`The content of the suggested prompt.

Required and non-null. Must contain at least one content block. This is
the same type as the \`prompt\` field of \`session/prompt\`, and the Client
can send it in that field unchanged.

Agents MUST only use \`text\` and \`resource_link\` content blocks, and
other content block types that both the Agent's prompt capabilities
and the Client's \`session.promptSuggestions\` capability advertise.
Agents MUST NOT send a prompt whose only content is empty or
whitespace-only text.`}).check(f(1).annotate({expected:`a value with a length of at least 1`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A prompt the Agent predicts the user will send next.`,identifier:`PromptSuggestion`})),Xe=T(()=>w.annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Unique identifier for a session cursor within a session.

The Agent generates it, and it is never reused for another position in the
session. Clients MUST NOT parse, change, or construct it.

See the [Session Cursors RFD](https://agentclientprotocol.com/rfds/session-cursors).`,identifier:`CursorId`})),Ze=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted and \`null\` are equivalent and mean no metadata.
Implementations MUST NOT assign meaning to keys they do not recognize.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:"**UNSTABLE**\n\nThis capability is not part of the spec yet, and may be removed or changed at any point.\n\nCapability to fork the session at a cursor with `session/fork`.\n\nSupplying `{}` advertises support. An omitted or `null` `fork` does not.",identifier:`CursorForkCapabilities`})),Qe=T(()=>_({fork:m(x([Ze,l]).annotate({description:"Permits the Client to fork the session at this cursor with `session/fork`.\n\nOmitted and `null` are equivalent and mean unsupported. An object (including `{}`)\nmeans supported."})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted and \`null\` are equivalent and mean no metadata.
Implementations MUST NOT assign meaning to keys they do not recognize.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

The methods that currently accept a session cursor.

See the [Session Cursors RFD](https://agentclientprotocol.com/rfds/session-cursors).`,identifier:`CursorCapabilities`})),H=T(()=>x([n(`before`).annotate({description:`The cursor is immediately before the entity. The history before the
cursor does not include the entity.`}),n(`after`).annotate({description:`The cursor is immediately after the entity. The history before the
cursor includes the entity and nothing that follows it in the timeline.`}),w.annotate({title:`other`,description:`Custom or future position.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Other unknown values are reserved for future ACP positions.
A Client that does not recognize the value cannot place the cursor.`})]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

On which side of the anchored entity a session cursor is.`,identifier:`CursorAnchorPosition`})),$e=T(()=>x([_({type:n(`user_message`),messageId:T(()=>A).annotate({description:`The ID of the anchored message.`}),position:T(()=>H).annotate({description:`On which side of the message the cursor is.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted and \`null\` are equivalent and mean no metadata.
Implementations MUST NOT assign meaning to keys they do not recognize.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A session cursor anchor to a message. The anchor's \`type\` names the kind of message.`}),_({type:n(`agent_message`),messageId:T(()=>A).annotate({description:`The ID of the anchored message.`}),position:T(()=>H).annotate({description:`On which side of the message the cursor is.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted and \`null\` are equivalent and mean no metadata.
Implementations MUST NOT assign meaning to keys they do not recognize.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A session cursor anchor to a message. The anchor's \`type\` names the kind of message.`}),_({type:n(`agent_thought`),messageId:T(()=>A).annotate({description:`The ID of the anchored message.`}),position:T(()=>H).annotate({description:`On which side of the message the cursor is.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted and \`null\` are equivalent and mean no metadata.
Implementations MUST NOT assign meaning to keys they do not recognize.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A session cursor anchor to a message. The anchor's \`type\` names the kind of message.`}),_({type:n(`session_message`),messageId:T(()=>A).annotate({description:`The ID of the anchored message.`}),position:T(()=>H).annotate({description:`On which side of the message the cursor is.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted and \`null\` are equivalent and mean no metadata.
Implementations MUST NOT assign meaning to keys they do not recognize.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A session cursor anchor to a message. The anchor's \`type\` names the kind of message.`}),_({type:n(`tool_call`),toolCallId:T(()=>j).annotate({description:`The ID of the anchored tool call.`}),position:T(()=>H).annotate({description:`On which side of the tool call the cursor is.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted and \`null\` are equivalent and mean no metadata.
Implementations MUST NOT assign meaning to keys they do not recognize.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A session cursor anchor to a tool call.`}),_({type:n(`compaction`),compactionId:T(()=>V).annotate({description:`The ID of the anchored compaction.`}),position:T(()=>H).annotate({description:`On which side of the compaction the cursor is.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted and \`null\` are equivalent and mean no metadata.
Implementations MUST NOT assign meaning to keys they do not recognize.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A session cursor anchor to a compaction.`}),g(_({type:w.annotate({description:`Custom or future anchor type.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(i(new globalThis.RegExp(`^(?!(?:\\x75ser_message|\\x61gent_message|\\x61gent_thought|\\x73ession_message|\\x74ool_call|\\x63ompaction)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x75ser_message|\\x61gent_message|\\x61gent_thought|\\x73ession_message|\\x74ool_call|\\x63ompaction)$)[\\s\\S]*$`}))}),[h(w,p.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future anchor type.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

A Client that does not recognize the type cannot place the cursor and
MUST NOT guess a place for it.`})]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Where a session cursor is, relative to an entity the Client holds.

The anchor names the entity by its type and ID, and \`position\` says on which
side of that entity the cursor is. A known \`type\` with a malformed payload is
an error. It does not fall back to the unknown-type variant.

See the [Session Cursors RFD](https://agentclientprotocol.com/rfds/session-cursors).`,identifier:`CursorAnchor`})),et=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:"Capability to cancel work in a subagent session without ending that session.\n\nSupplying `{}` advertises support. An omitted or `null` `cancel` does not.",identifier:`SessionCancelCapabilities`})),tt=T(()=>_({cancel:m(x([et,l]).annotate({description:"Permits the client to cancel this child's current work without ending\nthe session. Omitted or `null` means unsupported. An object (including\n`{}`) means supported."})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.`}),l]))}).annotate({description:`Client-initiated session mutations permitted for a specific subagent session.

A mutation requires an explicit per-child capability. Support for the method
on ordinary sessions does not grant support on a child.`,identifier:`SubagentSessionCapabilities`})),U=T(()=>_({totalTokens:c.annotate({description:`Sum of all token types across session.`,format:`uint64`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),inputTokens:c.annotate({description:`Total input tokens across all turns.`,format:`uint64`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),outputTokens:c.annotate({description:`Total output tokens across all turns.`,format:`uint64`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),thoughtTokens:m(x([c.annotate({description:`Total thought/reasoning tokens`,format:`uint64`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),l])),cachedReadTokens:m(x([c.annotate({description:`Total cache read tokens.`,format:`uint64`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),l])),cachedWriteTokens:m(x([c.annotate({description:`Total cache write tokens.`,format:`uint64`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Token usage information for a prompt turn.`,identifier:`Usage`})),nt=T(()=>x([n(-32700).annotate({title:`Parse error`,description:`**Parse error**: Invalid JSON was received by the server.
An error occurred on the server while parsing the JSON text.`,format:`int32`}),n(-32600).annotate({title:`Invalid request`,description:`**Invalid request**: The JSON sent is not a valid Request object.`,format:`int32`}),n(-32601).annotate({title:`Method not found`,description:`**Method not found**: The method does not exist or is not available.`,format:`int32`}),n(-32602).annotate({title:`Invalid params`,description:`**Invalid params**: Invalid method parameter(s).`,format:`int32`}),n(-32603).annotate({title:`Internal error`,description:`**Internal error**: Internal JSON-RPC error.`,format:`int32`}),n(-32800).annotate({title:`Request cancelled`,description:`**Request cancelled**: Execution of the method was aborted either due to a cancellation request from the caller or
because of resource constraints or shutdown.`,format:`int32`}),n(-32e3).annotate({title:`Authentication required`,description:`**Authentication required**: Authentication is required before this operation can be performed.`,format:`int32`}),n(-32002).annotate({title:`Resource not found`,description:`**Resource not found**: A given resource, such as a session or file, was not found.`,format:`int32`}),c.annotate({title:`Other`,description:`Other undefined error code.`,format:`int32`}).check(S().annotate({expected:`an integer`}))]).annotate({description:`Predefined error codes for common JSON-RPC and ACP-specific errors.

Standard errors use the JSON-RPC 2.0 codes. ACP-specific errors use the JSON-RPC
server-error range (-32000 to -32099), and request cancellation uses -32800 from the
range LSP reserves (-32899 to -32800).`,identifier:`ErrorCode`})),W=T(()=>_({code:T(()=>nt).annotate({description:`A number indicating the error type that occurred.
This MUST be an integer as defined in the JSON-RPC specification.`}),message:w.annotate({description:`A string providing a short description of the error.
The message SHOULD be limited to a concise single sentence.`}),data:m(p.annotate({expected:`JSON value`,description:`Optional primitive or structured value that contains additional information about the error.
This may include debugging information or context-specific details.`}))}).annotate({description:`JSON-RPC error object.

Represents an error that occurred during method execution, following the
JSON-RPC 2.0 error object specification with optional additional data.

See protocol docs: [JSON-RPC Error Object](https://www.jsonrpc.org/specification#error_object)`,identifier:`Error`})),rt=T(()=>x([_({state:n(`running`),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l]))}).annotate({description:`Foreground work is in progress.`}),x([_({state:n(`idle`),usage:m(x([U,l]).annotate({description:`**UNSTABLE** Token usage for completed foreground work.

Optional. Omitted or \`null\` means not reported.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l])),stopReason:n(`end_turn`)}).annotate({description:`The work ended successfully.`}),_({state:n(`idle`),usage:m(x([U,l]).annotate({description:`**UNSTABLE** Token usage for completed foreground work.

Optional. Omitted or \`null\` means not reported.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l])),stopReason:n(`max_tokens`)}).annotate({description:`The work ended because the agent reached the maximum number of tokens.`}),_({state:n(`idle`),usage:m(x([U,l]).annotate({description:`**UNSTABLE** Token usage for completed foreground work.

Optional. Omitted or \`null\` means not reported.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l])),stopReason:n(`max_turn_requests`)}).annotate({description:`The work ended because the agent reached the maximum number of allowed
agent requests.`}),_({state:n(`idle`),usage:m(x([U,l]).annotate({description:`**UNSTABLE** Token usage for completed foreground work.

Optional. Omitted or \`null\` means not reported.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l])),stopReason:n(`refusal`)}).annotate({description:`The work ended because the agent refused to continue.`}),_({state:n(`idle`),usage:m(x([U,l]).annotate({description:`**UNSTABLE** Token usage for completed foreground work.

Optional. Omitted or \`null\` means not reported.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l])),stopReason:n(`cancelled`)}).annotate({description:`The work was cancelled.`}),_({state:n(`idle`),usage:m(x([U,l]).annotate({description:`**UNSTABLE** Token usage for completed foreground work.

Optional. Omitted or \`null\` means not reported.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l])),stopReason:n(`error`),error:m(x([W,l]).annotate({description:`The failure, as a JSON-RPC error object.

Optional. Omitted or \`null\` both mean the agent is not reporting failure details.
Agents SHOULD include it.`}))}).annotate({description:`Details of a failure that ended a child's foreground work.`}),g(_({state:n(`idle`),usage:m(x([U,l]).annotate({description:`**UNSTABLE** Token usage for completed foreground work.

Optional. Omitted or \`null\` means not reported.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l])),stopReason:w.annotate({description:`Unrecognized stop reason.`}).check(i(new globalThis.RegExp(`^(?!(?:\\x65nd_turn|\\x6dax_tokens|\\x6dax_turn_requests|\\x72efusal|\\x63ancelled|\\x65rror)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x65nd_turn|\\x6dax_tokens|\\x6dax_turn_requests|\\x72efusal|\\x63ancelled|\\x65rror)$)[\\s\\S]*$`}))}),[h(w,p.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future stop reason.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Other unknown values are reserved for future ACP variants.`}),_({state:n(`idle`),usage:m(x([U,l]).annotate({description:`**UNSTABLE** Token usage for completed foreground work.

Optional. Omitted or \`null\` means not reported.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l])),stopReason:m(l)}).annotate({title:`none`,description:"No stop reason: `stopReason` is omitted or `null`."})]),_({state:n(`requires_action`),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l]))}).annotate({description:`Foreground work is blocked on user action.`}),_({state:n(`unknown`),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l]))}).annotate({description:`The Agent cannot currently determine foreground activity.

Report this when activity becomes unobservable, not merely because the child
has been quiet. The Client MUST stop presenting the previous state as confirmed
current activity, but may retain it as last known. A later state replaces this
snapshot normally.

This is not a task outcome or session closure. It does not cancel work, resolve
pending requests, or revoke capabilities. If a control is no longer available,
the Agent updates the capabilities explicitly. Unfinished tool calls and
terminals stay as last reported. The Agent does not invent a final status
for them, and Clients do not present them as confirmed live activity.`}),g(_({state:w.annotate({description:`Unrecognized state discriminator.`}).check(i(new globalThis.RegExp(`^(?!(?:\\x72unning|\\x69dle|\\x72equires_action|\\x75nknown)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x72unning|\\x69dle|\\x72equires_action|\\x75nknown)$)[\\s\\S]*$`}))}),[h(w,p.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future state.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Other unknown values are reserved for future ACP variants.`})]).annotate({description:`Current foreground-work state of a reusable child session.

Each update is a whole-object snapshot. Idle does not terminate the child.
The parent can message it again, transitioning it back to running.
Background activity may still emit other session updates while idle.`,identifier:`StateUpdate`})),it=T(()=>x([_({sessionUpdate:n(`user_message_chunk`),content:T(()=>k).annotate({description:`A single item of content`}),messageId:m(x([A,l]).annotate({description:"A unique identifier for the message this chunk belongs to.\n\nAll chunks belonging to the same message share the same `messageId`.\nA change in `messageId` indicates a new message has started."})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A streamed item of content`}),_({sessionUpdate:n(`agent_message_chunk`),content:T(()=>k).annotate({description:`A single item of content`}),messageId:m(x([A,l]).annotate({description:"A unique identifier for the message this chunk belongs to.\n\nAll chunks belonging to the same message share the same `messageId`.\nA change in `messageId` indicates a new message has started."})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A streamed item of content`}),_({sessionUpdate:n(`agent_thought_chunk`),content:T(()=>k).annotate({description:`A single item of content`}),messageId:m(x([A,l]).annotate({description:"A unique identifier for the message this chunk belongs to.\n\nAll chunks belonging to the same message share the same `messageId`.\nA change in `messageId` indicates a new message has started."})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A streamed item of content`}),_({sessionUpdate:n(`tool_call`),toolCallId:T(()=>j).annotate({description:`Unique identifier for this tool call within the session.`}),title:w.annotate({description:`Human-readable title describing what the tool is doing.`}),name:m(x([w.annotate({description:`Programmatic name of the tool being invoked.

This field is optional. Omitting it or sending \`null\` both mean that no
tool name is available.`}),l])),kind:m(T(()=>Ne).annotate({description:`The category of tool being invoked.
Helps clients choose appropriate icons and UI treatment.`})),status:m(T(()=>Pe).annotate({description:`Current execution status of the tool call.`})),content:m(C(N).annotate({description:`Content produced by the tool call.`})),locations:m(C(P).annotate({description:`File locations affected by this tool call.
Enables "follow-along" features in clients.`})),rawInput:m(p.annotate({expected:`JSON value`,description:`Raw input parameters sent to the tool.`})),rawOutput:m(p.annotate({expected:`JSON value`,description:`Raw output returned by the tool.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Represents a tool call that the language model has requested.

Tool calls are actions that the agent executes on behalf of the language model,
such as reading files, executing code, or fetching data from external sources.

See protocol docs: [Tool Calls](https://agentclientprotocol.com/protocol/v1/draft/tool-calls)`}),_({sessionUpdate:n(`tool_call_update`),toolCallId:T(()=>j).annotate({description:`The ID of the tool call being updated.`}),kind:m(x([Ne,l]).annotate({description:`Update the tool kind.`})),status:m(x([Pe,l]).annotate({description:`Update the execution status.`})),title:m(x([w.annotate({description:`Update the human-readable title.`}),l])),name:m(x([w.annotate({description:`Update the programmatic name of the tool being invoked.

This field is optional. Omitting it or sending \`null\` both mean that
the existing name is left unchanged.`}),l])),content:m(x([C(N).annotate({description:`Replace the content collection.`}),l])),locations:m(x([C(P).annotate({description:`Replace the locations collection.`}),l])),rawInput:m(p.annotate({expected:`JSON value`,description:`Update the raw input.`})),rawOutput:m(p.annotate({expected:`JSON value`,description:`Update the raw output.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`An update to an existing tool call.

Used to report progress and results as tools execute. All fields except
the tool call ID are optional - only changed fields need to be included.

See protocol docs: [Updating](https://agentclientprotocol.com/protocol/v1/draft/tool-calls#updating)`}),_({sessionUpdate:n(`plan`),entries:C(F).annotate({description:`The list of tasks to be accomplished.

The Agent MUST send all entries with their current status.
The Client MUST replace the entire checklist with each update.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A checklist sent with the \`plan\` session update.

See protocol docs: [Agent Plan](https://agentclientprotocol.com/protocol/v1/draft/agent-plan)`}),_({sessionUpdate:n(`plan_update`),plan:T(()=>Le).annotate({description:"Replaces the whole plan with this `planId`, even if its `type` changes."}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A content update for a plan identified by ID.`}),_({sessionUpdate:n(`plan_removed`),planId:T(()=>I).annotate({description:`The plan ID to remove. Clients MUST ignore a removal for an unknown ID.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Removal notice for a plan identified by ID.`}),_({sessionUpdate:n(`available_commands_update`),availableCommands:C(Be).annotate({description:`Commands the agent can execute`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Available commands are ready or have changed`}),_({sessionUpdate:n(`current_mode_update`),currentModeId:T(()=>L).annotate({description:`The ID of the current mode`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`The current mode of the session has changed

See protocol docs: [Session Modes](https://agentclientprotocol.com/protocol/v1/draft/session-modes)`}),_({sessionUpdate:n(`config_option_update`),configOptions:C(B).annotate({description:`The full set of configuration options and their current values.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Session configuration options have been updated.`}),_({sessionUpdate:n(`session_info_update`),title:m(x([w.annotate({description:`Human-readable title for the session. Set to null to clear.`}),l])),updatedAt:m(x([w.annotate({description:`ISO 8601 timestamp of last activity. Set to null to clear.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Update to session metadata. All fields are optional to support partial updates.

Agents send this notification to update session information like title or custom metadata.
Clients can use it to keep session titles and state current.`}),_({sessionUpdate:n(`usage_update`),used:c.annotate({description:`Tokens currently in context.`,format:`uint64`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),size:c.annotate({description:`Total context window size in tokens.`,format:`uint64`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),cost:m(x([Ke,l]).annotate({description:`Cumulative session cost (optional).`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Context window and cost update for a session.`}),_({sessionUpdate:n(`notice`),severity:T(()=>qe).annotate({description:`Presentation severity hint.`}),title:w.annotate({description:`Required non-empty plain-text title that can stand alone.`}).check(f(1).annotate({expected:`a value with a length of at least 1`})),description:m(x([w.annotate({description:`Optional plain-text detail or guidance.

Omitted and \`null\` are equivalent and mean no description was supplied.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`Metadata scoped to this notice.

Omitted and \`null\` are equivalent and mean no metadata was supplied.`}),l]))}).annotate({description:`Fire-and-forget information for the user.

Notices are live events rather than session history. Agents must not rely on
a notice being received, displayed, or seen by the user.
Agents MUST only send notices when the Client advertised
the \`session.notices\` Client capability. Otherwise, Agents may use an agent
message when the information should still be surfaced to the user.

See RFD: [Session Notices](https://agentclientprotocol.com/rfds/session-notices)`}),_({sessionUpdate:n(`compaction_update`),compactionId:T(()=>V).annotate({description:`The Agent-owned ID of this compaction, unique within the session.`}),status:T(()=>Je).annotate({description:`Current lifecycle status.`}),summary:m(x([C(k).annotate({description:`Complete replacement user-displayable summary content for the compaction.`}),l])),error:m(x([w.annotate({description:`Human-readable error details for the compaction.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`Extensible metadata patch for this compaction.`}),l]))}).annotate({description:"A context compaction upsert. The first notification fixes the compaction's\ntimeline position. Later updates with the same ID patch that entity in place.\nAgents MUST only send this update when the Client advertised\nthe `session.compaction` Client capability.\n\n`summary`, `error`, and `_meta` have patch semantics: omission leaves the\nstored value unchanged, `null` clears it, and a concrete value replaces it.\n`summary: []` also clears the summary."}),_({sessionUpdate:n(`compaction_summary_chunk`),compactionId:T(()=>V).annotate({description:`ID of the compaction whose summary receives this content.`}),content:T(()=>k).annotate({description:`One content block to append.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:"Metadata scoped to this chunk. Omission and `null` both mean absent."}),l]))}).annotate({description:`A content block appended to a compaction's summary. A first-seen ID creates
an in-progress compaction. Chunks append in receive order.
Agents MUST only send this update when the Client advertised
the \`session.compaction\` Client capability.`}),_({sessionUpdate:n(`prompt_suggestions_update`),suggestions:C(Ye).annotate({description:`The suggestions the Client can offer, ordered most likely first.

Required and non-null. An empty list withdraws the suggestions the
Client is offering.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Replaces the session's current list of prompt suggestions.

A prompt suggestion is a prompt the Agent predicts the user will send next.
The Client offers suggestions where the user writes the next prompt. The
list in the most recent update is the current list until the Agent sends
another update. A session starts with an empty list.

Suggestions are not part of session history. Agents SHOULD NOT include
this update when they replay a session.

Agents MUST only send this update when the Client advertised
the \`session.promptSuggestions\` Client capability.`}),_({sessionUpdate:n(`cursor_update`),cursorId:T(()=>Xe).annotate({description:`The Agent-owned ID of this cursor, unique within the session.`}),capabilities:m(x([Qe,l]).annotate({description:`The methods that currently accept this cursor.

Omission leaves the capabilities unchanged, \`null\` clears them, and an object replaces
the whole previous value. A new cursor starts with none.`})),anchor:m(x([$e,l]).annotate({description:`Where the cursor is, relative to an entity the Client holds.

Required on the first update for a cursor. The Agent MUST NOT change it afterwards.
A later update can omit it or repeat the same anchor. Omitted and \`null\` are
equivalent and leave the stored anchor unchanged.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`Extensible metadata patch for this cursor.`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A session cursor upsert. A cursor names one position in the session's timeline.

The first update for a \`cursorId\` MUST include \`anchor\`. The anchor is fixed
after that, and later updates change only \`capabilities\`.

Agents MUST only send this update when the Client advertised
the \`session.cursors\` Client capability.

\`capabilities\` and \`_meta\` have patch semantics: omission leaves the stored
value unchanged, \`null\` clears it, and a concrete value replaces it.

See the [Session Cursors RFD](https://agentclientprotocol.com/rfds/session-cursors).`}),_({sessionUpdate:n(`subagent_update`),sessionId:T(()=>D).annotate({description:`The opaque session ID identifying the child in all ACP messages.`}),title:m(x([w.annotate({description:`The parent's human-readable display title for this child. It need not be unique.

Omitted means unchanged. \`null\` clears it. If unset, the Client chooses
a fallback presentation.`}),l])),description:m(x([w.annotate({description:`The parent's human-readable description of the child's role or purpose.

Omitted means unchanged. \`null\` clears it. If unset, the Client chooses
a fallback presentation. This is current display metadata, not the
history of instructions sent to the child.`}),l])),capabilities:m(x([tt,l]).annotate({description:`Client-initiated session mutations permitted for this subagent session.

Omitted means unchanged. \`null\` clears the capability set and disables
child mutations. If never supplied, no session mutations are permitted.
Read-only operations retain their normal protocol semantics and capability
requirements. A concrete object replaces the whole capability set.`})),state:m(x([rt,l]).annotate({description:`Current state snapshot for the child session.

Omitted means unchanged. \`null\` clears the current activity without
asserting idle or sending an \`unknown\` snapshot. A concrete state
replaces the previous state object wholesale. If never supplied, the
current activity is unset/unconfirmed.`})),cwd:m(x([w.annotate({description:`The child's working directory. Must be an absolute path.

Optional and nullable. Omitted means unchanged. \`null\` clears the
reported value. While unset, the child inherits its immediate parent's
effective working directory. Clients use this value for the child's
root set and as the default terminal working directory.`}),l])),additionalDirectories:m(x([C(w).annotate({description:`Additional workspace roots for the child. Each path MUST be absolute.

Optional and nullable. Omitted means unchanged. \`null\` clears the
reported value. While unset, the child inherits its immediate parent's
effective additional directories, independently of \`cwd\`. A concrete
array replaces the whole list. \`[]\` reports no additional directories.
Clients use these values for the child's root set.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)
Omitted means unchanged. \`null\` removes the metadata.`}),l]))}).annotate({description:`Notification that the enclosing parent session created and owns a child session.

Later updates modify the existing association's metadata, not its ownership.

Sent on the immediate parent session. The first update for an unknown
\`sessionId\` announces the child and MUST be sent
before any live child traffic or live message naming the child as sender
or recipient. Parents may message and reuse an announced child across
multiple operations.
Child events are delivered automatically on the same connection. No child
load, resume, or subscription is needed.

Only the subagent session ID is required. Omitted patch fields keep their
previous values. \`null\` clears them. Clearing capabilities disables child
mutations. Clearing state leaves current activity unset/unconfirmed: it does
not imply idle, stop work, or create an \`unknown\` state snapshot. A concrete
state replaces the entire previous state object, not the session.
The title and description provide the parent's display metadata for the
child. They do not replace the content of individual messages or operations.
\`cwd\` and \`additionalDirectories\` report where the Agent placed the child.
While unset, each inherits the immediate parent's effective value.`}),_({sessionUpdate:n(`session_message`),messageId:T(()=>A).annotate({description:`Identifier of this message within the enclosing session's transcript.`}),senderSessionId:m(x([D,l]).annotate({description:`The sending session.

Omitted leaves the stored value unchanged. \`null\` clears it. A value replaces it.`})),recipientSessionId:m(x([D,l]).annotate({description:`The receiving session.

Omitted leaves the stored value unchanged. \`null\` clears it. A value replaces it.`})),senderMessageId:m(x([A,l]).annotate({description:`On an incoming view, the \`messageId\` of the same message's outgoing view in the
sender's transcript.

Omitted leaves the stored value unchanged. \`null\` clears it. A value replaces it. It can arrive
after the message starts streaming.`})),recipientMessageId:m(x([A,l]).annotate({description:`On an outgoing view, the \`messageId\` of the same message's incoming view in the
recipient's transcript.

Omitted leaves the stored value unchanged. \`null\` clears it. A value replaces it. It can arrive
after the message starts streaming.`})),content:m(x([C(k).annotate({description:"Omitted leaves content unchanged. `null` or `[]` clears it.\nA non-empty array replaces all content."}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:"Omitted leaves metadata unchanged. `null` removes it.\n\nImplementations MUST NOT make assumptions about values in `_meta`."}),l]))}).annotate({description:`An upsert for an inter-session message.`}),_({sessionUpdate:n(`session_message_chunk`),messageId:T(()=>A).annotate({description:`Identifier of this message within the enclosing session's transcript.`}),content:T(()=>k).annotate({description:`A single content block appended to the message.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:"Optional and nullable chunk-scoped metadata. Omitted or `null` means none.\n\nImplementations MUST NOT make assumptions about values in `_meta`."}),l]))}).annotate({description:`A streamed content block of an inter-session message.

A chunk carries only content. The message's participants and references come from
\`session_message\` upserts, which can arrive before, between, or after its chunks.`})]).annotate({description:`Different types of updates that can be sent during session processing.

These updates provide real-time feedback about the agent's progress.

See protocol docs: [Agent Reports Output](https://agentclientprotocol.com/protocol/v1/draft/prompt-turn#3-agent-reports-output)`,identifier:`SessionUpdate`})),at=_({sessionId:T(()=>D).annotate({description:`The ID of the session this update pertains to.`}),update:T(()=>it).annotate({description:`The actual update content.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Notification containing a session update from the agent.

Used to stream real-time progress and results during prompt processing.

See protocol docs: [Agent Reports Output](https://agentclientprotocol.com/protocol/v1/draft/prompt-turn#3-agent-reports-output)`,identifier:`SessionNotification`}),G=T(()=>w.annotate({description:`Unique identifier for an elicitation.`,identifier:`ElicitationId`})),ot=T(()=>_({elicitationId:T(()=>G).annotate({description:`The ID of the elicitation that completed.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Notification sent by the agent when a URL-based elicitation is complete.`,identifier:`CompleteElicitationNotification`})),st=T(()=>x([n(`authenticated`).annotate({description:`Credentials are configured. This does not guarantee that they are valid.`}),n(`unauthenticated`).annotate({description:`The user needs to sign in. This includes credentials that are missing,
expired, or known to be invalid.`}),n(`not_required`).annotate({description:`No authentication is needed, for example because the agent uses a local model.`}),n(`unknown`).annotate({description:`The agent cannot currently determine the state.`}),w.annotate({title:`other`,description:`Custom or future authentication state.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

The agent's overall authentication state.`,identifier:`AuthState`})),ct=T(()=>_({label:w.annotate({description:"Human-readable name for the account, suitable for display on its own,\nfor example `Claude Max`, `OpenAI API key`, or `Vertex AI`."}),description:m(x([w.annotate({description:"Short text shown with the label, such as the credential source, for example\n`API key helper`. MUST NOT contain credentials.\n\nOptional. Omitted and `null` are equivalent and mean no description is reported."}),l])),active:m(x([v.annotate({description:`Whether the agent currently uses this account by default.

Several accounts MAY be active, for example one per provider.

Optional. Omitted and \`null\` are equivalent and mean the agent does not indicate whether this account is in effect.`}),l])),name:m(x([w.annotate({description:`Display name of the user, such as a username or full name.

Optional. Omitted and \`null\` are equivalent and mean no name is reported.`}),l])),email:m(x([w.annotate({description:`Email address of the user.

Optional. Omitted and \`null\` are equivalent and mean no email is reported.`}),l])),organization:m(x([w.annotate({description:`Display name of the organization, team, or workspace the account is using.

Optional. Omitted and \`null\` are equivalent and mean no organization is reported.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

An account or credential the agent has configured, such as a signed-in user
account or an API key.

All fields are display information only. Clients MUST NOT use them as stable
account identifiers, and SHOULD NOT log them or send them elsewhere, such as to
telemetry.`,identifier:`AuthAccount`})),lt=T(()=>_({state:T(()=>st).annotate({description:`Whether the agent can start sessions without the user signing in first.

Clients use this field to decide whether sign-in is needed. Clients MUST treat
values they do not recognize as \`unknown\`.`}),accounts:m(C(ct).annotate({description:`The accounts the agent has configured, for display.

Optional. Omitted and empty are equivalent and mean no accounts are reported.
Agents that hold credentials for several providers or accounts SHOULD list each
of them and mark the ones in effect with \`active\`.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Notification sent by the agent when its authentication status changes.

Carries the same fields as the \`auth/status\` response. Agents that advertise the
\`auth.status\` capability MAY send it at any time after \`initialize\`, and SHOULD only
send it when the reported status differs from the last one sent on the connection.`,identifier:`AuthStatusUpdateNotification`})),ut=T(()=>p.annotate({expected:`JSON value`,description:`Allows either side to send an arbitrary notification that is not part of the ACP spec.
Extension notifications provide a way to send one-way messages for custom functionality
while maintaining protocol compatibility.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`,identifier:`ExtNotification`}));T(()=>_({method:w.annotate({description:`The notification method name.`}),params:m(x([x([T(()=>at).annotate({title:`SessionNotification`,description:`Handles session update notifications from the agent.

This is a notification endpoint (no response expected) that receives
real-time updates about session progress, including message chunks,
tool calls, and execution plans.

Note: Clients SHOULD continue accepting tool call updates even after
sending a \`session/cancel\` notification, as the agent may send final
updates before responding with the cancelled stop reason.

See protocol docs: [Agent Reports Output](https://agentclientprotocol.com/protocol/v1/draft/prompt-turn#3-agent-reports-output)`}),T(()=>ot).annotate({title:`CompleteElicitationNotification`,description:`Notification that a URL-based elicitation has completed.

See protocol docs: [Elicitation](https://agentclientprotocol.com/protocol/v1/draft/elicitation#url-completion)`}),T(()=>lt).annotate({title:`AuthStatusUpdateNotification`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Notification that the agent's authentication state changed.

Only sent by agents that advertise the \`auth.status\` capability.`}),T(()=>ut).annotate({title:`ExtNotification`,description:`Handles extension notifications from the agent.

Allows the Agent to send an arbitrary notification that is not part of the ACP spec.
Extension notifications provide a way to send one-way messages for custom functionality
while maintaining protocol compatibility.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`})]).annotate({description:`All possible notifications that an agent can send to a client.

This enum is used internally for routing RPC notifications. You typically won't need
to use this directly.

Notifications do not expect a response.`}),l]).annotate({description:`Method-specific notification parameters.`}))}).annotate({description:`A JSON-RPC notification object.`,identifier:`AgentNotification`}));const K=T(()=>x([l.annotate({title:`Null`,description:"The JSON-RPC `null` request id."}),c.annotate({title:`Number`,description:`A numeric JSON-RPC request id.`,format:`int64`}).check(S().annotate({expected:`an integer`})),w.annotate({title:`Str`,description:`A string JSON-RPC request id.`})]).annotate({description:`JSON RPC Request Id

An identifier established by the Client that MUST contain a String, Number, or NULL value if included. If it is not included it is assumed to be a notification. The value SHOULD normally not be Null \\[1\\] and Numbers SHOULD NOT contain fractional parts \\[2\\]

The Server MUST reply with the same value in the Response object if included. This member is used to correlate the context between the two objects.

\\[1\\] The use of Null as a value for the id member in a Request object is discouraged, because this specification uses a value of Null for Responses with an unknown id. Also, because JSON-RPC 1.0 uses an id value of Null for Notifications this could cause confusion in handling.

\\[2\\] Fractional parts may be problematic, since many decimal fractions cannot be represented exactly as binary fractions.`,identifier:`RequestId`})),dt=T(()=>_({sessionId:T(()=>D).annotate({description:`The session ID for this request.`}),path:w.annotate({description:`Absolute path to the file to write.`}),content:w.annotate({description:`The text content to write to the file.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Request to write content to a text file.

Only available if the client supports the \`fs.writeTextFile\` capability.`,identifier:`WriteTextFileRequest`})),ft=T(()=>_({sessionId:T(()=>D).annotate({description:`The session ID for this request.`}),path:w.annotate({description:`Absolute path to the file to read.`}),line:m(x([c.annotate({description:`Line number to start reading from (1-based).`,format:`uint32`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),l])),limit:m(x([c.annotate({description:`Maximum number of lines to read.`,format:`uint32`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Request to read content from a text file.

Only available if the client supports the \`fs.readTextFile\` capability.`,identifier:`ReadTextFileRequest`})),pt=_({toolCallId:T(()=>j).annotate({description:`The ID of the tool call being updated.`}),kind:m(x([Ne,l]).annotate({description:`Update the tool kind.`})),status:m(x([Pe,l]).annotate({description:`Update the execution status.`})),title:m(x([w.annotate({description:`Update the human-readable title.`}),l])),name:m(x([w.annotate({description:`Update the programmatic name of the tool being invoked.

This field is optional. Omitting it or sending \`null\` both mean that
the existing name is left unchanged.`}),l])),content:m(x([C(N).annotate({description:`Replace the content collection.`}),l])),locations:m(x([C(P).annotate({description:`Replace the locations collection.`}),l])),rawInput:m(p.annotate({expected:`JSON value`,description:`Update the raw input.`})),rawOutput:m(p.annotate({expected:`JSON value`,description:`Update the raw output.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`An update to an existing tool call.

Used to report progress and results as tools execute. All fields except
the tool call ID are optional - only changed fields need to be included.

See protocol docs: [Updating](https://agentclientprotocol.com/protocol/v1/draft/tool-calls#updating)`,identifier:`ToolCallUpdate`}),mt=T(()=>w.annotate({description:`Unique identifier for a permission option.`,identifier:`PermissionOptionId`})),ht=T(()=>x([n(`allow_once`).annotate({description:`Allow this operation only this time.`}),n(`allow_always`).annotate({description:`Allow this operation and remember the choice.`}),n(`reject_once`).annotate({description:`Reject this operation only this time.`}),n(`reject_always`).annotate({description:`Reject this operation and remember the choice.`})]).annotate({description:`The type of permission option being presented to the user.

Helps clients choose appropriate icons and UI treatment.`,identifier:`PermissionOptionKind`})),gt=T(()=>_({optionId:T(()=>mt).annotate({description:`Unique identifier for this permission option.`}),name:w.annotate({description:`Human-readable label to display to the user.`}),kind:T(()=>ht).annotate({description:`Hint about the nature of this permission option.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`An option presented to the user when requesting permission.`,identifier:`PermissionOption`})),_t=T(()=>_({sessionId:T(()=>D).annotate({description:`The session ID for this request.`}),toolCall:T(()=>pt).annotate({description:`Details about the tool call requiring permission.`}),options:C(gt).annotate({description:`Available permission options for the user to choose from.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Request for user permission to execute a tool call.

Sent when the agent needs authorization before performing a sensitive operation.

See protocol docs: [Requesting Permission](https://agentclientprotocol.com/protocol/v1/draft/tool-calls#requesting-permission)`,identifier:`RequestPermissionRequest`})),vt=T(()=>_({name:w.annotate({description:`The name of the environment variable.`}),value:w.annotate({description:`The value to set for the environment variable.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`An environment variable to set when launching an MCP server.`,identifier:`EnvVariable`})),yt=T(()=>_({sessionId:T(()=>D).annotate({description:`The session ID for this request.`}),command:w.annotate({description:`The command to execute.`}),args:m(C(w).annotate({description:`Array of command arguments.`})),env:m(C(vt).annotate({description:`Environment variables for the command.`})),cwd:m(x([w.annotate({description:`Working directory for the command. Must be an absolute path.`}),l])),outputByteLimit:m(x([c.annotate({description:`Maximum number of output bytes to retain.

When the limit is exceeded, the Client truncates from the beginning of the output
to stay within the limit.

The Client MUST ensure truncation happens at a character boundary to maintain valid
string output, even if this means the retained output is slightly less than the
specified limit.`,format:`uint64`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Request to create a new terminal and execute a command.`,identifier:`CreateTerminalRequest`})),bt=T(()=>_({sessionId:T(()=>D).annotate({description:`The session ID for this request.`}),terminalId:T(()=>M).annotate({description:`The ID of the terminal to get output from.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Request to get the current output and status of a terminal.`,identifier:`TerminalOutputRequest`})),xt=T(()=>_({sessionId:T(()=>D).annotate({description:`The session ID for this request.`}),terminalId:T(()=>M).annotate({description:`The ID of the terminal to release.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Request to release a terminal and free its resources.`,identifier:`ReleaseTerminalRequest`})),St=T(()=>_({sessionId:T(()=>D).annotate({description:`The session ID for this request.`}),terminalId:T(()=>M).annotate({description:`The ID of the terminal to wait for.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Request to wait for a terminal command to exit.`,identifier:`WaitForTerminalExitRequest`})),Ct=T(()=>_({sessionId:T(()=>D).annotate({description:`The session ID for this request.`}),terminalId:T(()=>M).annotate({description:`The ID of the terminal to kill.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Request to kill a terminal without releasing it.`,identifier:`KillTerminalRequest`})),wt=T(()=>x([n(`object`).annotate({description:`Object schema type.`})]).annotate({description:`Type discriminator for elicitation schemas.`,identifier:`ElicitationSchemaType`})),Tt=T(()=>x([n(`email`).annotate({description:`Email address format.`}),n(`uri`).annotate({description:`URI format.`}),n(`date`).annotate({description:`Date format (YYYY-MM-DD).`}),n(`date-time`).annotate({description:`Date-time format (ISO 8601).`})]).annotate({description:`String format types for string properties in elicitation schemas.`,identifier:`StringFormat`})),Et=T(()=>_({const:w.annotate({description:`The constant value for this option.`}),title:w.annotate({description:`Human-readable title for this option.`}),description:m(x([w.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A titled enum option with a const value, human-readable title, and optional description.`,identifier:`EnumOption`})),Dt=T(()=>_({anyOf:C(Et).annotate({description:`Titled enum options.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Items definition for titled multi-select enum properties.`,identifier:`TitledMultiSelectItems`})),Ot=T(()=>x([_({type:n(`string`),enum:C(w).annotate({description:`Allowed enum values.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`String item schema for multi-select enum properties.`}),g(_({type:w.annotate({description:`Custom or future multi-select item type.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(i(new globalThis.RegExp(`^(?!(?:\\x73tring)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x73tring)$)[\\s\\S]*$`}))}),[h(w,p.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future typed multi-select items.`}),T(()=>Dt).annotate({title:`titled`,description:"Titled multi-select items with human-readable labels.\n\nAs in MCP, titled items omit `type` and are identified by `anyOf`."})]).annotate({description:`Items for a multi-select (array) property schema.`,identifier:`MultiSelectItems`})),kt=T(()=>x([_({type:n(`string`),title:m(x([w.annotate({description:`Optional title for the property.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),l])),description:m(x([w.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),l])),minLength:m(x([c.annotate({description:`Minimum string length.

Optional. Omitted and \`null\` are equivalent and mean there is no minimum length constraint.`,format:`uint32`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),l])),maxLength:m(x([c.annotate({description:`Maximum string length.

Optional. Omitted and \`null\` are equivalent and mean there is no maximum length constraint.`,format:`uint32`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),l])),pattern:m(x([w.annotate({description:`Pattern the string must match.

Optional. Omitted and \`null\` are equivalent and mean there is no pattern constraint.`}),l])),format:m(x([Tt,l]).annotate({description:`String format.

Optional. Omitted and \`null\` are equivalent and mean there is no format constraint.`})),default:m(x([w.annotate({description:`Default value.

Optional. Omitted and \`null\` are equivalent and mean no default value is provided.`}),l])),enum:m(x([C(w).annotate({description:"Enum values for untitled single-select enums.\nOptional. Omitted and `null` are equivalent and mean no untitled single-select choices are\ndeclared by `enum`."}),l])),oneOf:m(x([C(Et).annotate({description:"Titled enum options for titled single-select enums.\nOptional. Omitted and `null` are equivalent and mean no titled single-select choices are\ndeclared by `oneOf`."}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:'Schema for string properties in an elicitation form.\n\nWhen `enum` or `oneOf` is set, this represents a single-select enum\nwith `"type": "string"`.'}),_({type:n(`number`),title:m(x([w.annotate({description:`Optional title for the property.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),l])),description:m(x([w.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),l])),minimum:m(x([c.annotate({description:`Minimum value (inclusive).

Optional. Omitted and \`null\` are equivalent and mean there is no inclusive lower bound.`,format:`double`}).check(b().annotate({expected:`a finite number`})),l])),maximum:m(x([c.annotate({description:`Maximum value (inclusive).

Optional. Omitted and \`null\` are equivalent and mean there is no inclusive upper bound.`,format:`double`}).check(b().annotate({expected:`a finite number`})),l])),default:m(x([c.annotate({description:`Default value.

Optional. Omitted and \`null\` are equivalent and mean no default value is provided.`,format:`double`}).check(b().annotate({expected:`a finite number`})),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Schema for number (floating-point) properties in an elicitation form.`}),_({type:n(`integer`),title:m(x([w.annotate({description:`Optional title for the property.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),l])),description:m(x([w.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),l])),minimum:m(x([c.annotate({description:`Minimum value (inclusive).

Optional. Omitted and \`null\` are equivalent and mean there is no inclusive lower bound.`,format:`int64`}).check(S().annotate({expected:`an integer`})),l])),maximum:m(x([c.annotate({description:`Maximum value (inclusive).

Optional. Omitted and \`null\` are equivalent and mean there is no inclusive upper bound.`,format:`int64`}).check(S().annotate({expected:`an integer`})),l])),default:m(x([c.annotate({description:`Default value.

Optional. Omitted and \`null\` are equivalent and mean no default value is provided.`,format:`int64`}).check(S().annotate({expected:`an integer`})),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Schema for integer properties in an elicitation form.`}),_({type:n(`boolean`),title:m(x([w.annotate({description:`Optional title for the property.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),l])),description:m(x([w.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),l])),default:m(x([v.annotate({description:`Default value.

Optional. Omitted and \`null\` are equivalent and mean no default value is provided.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Schema for boolean properties in an elicitation form.`}),_({type:n(`array`),title:m(x([w.annotate({description:`Optional title for the property.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),l])),description:m(x([w.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),l])),minItems:m(x([c.annotate({description:`Minimum number of items to select.

Optional. Omitted and \`null\` are equivalent and mean there is no minimum selection count.`,format:`uint64`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),l])),maxItems:m(x([c.annotate({description:`Maximum number of items to select.

Optional. Omitted and \`null\` are equivalent and mean there is no maximum selection count.`,format:`uint64`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),l])),items:T(()=>Ot).annotate({description:`The items definition describing allowed values.`}),default:m(x([C(w).annotate({description:`Default selected values.

Optional. Omitted and \`null\` are equivalent and mean no default selections are provided.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Schema for multi-select (array) properties in an elicitation form.`}),g(_({type:w.annotate({description:`Custom or future elicitation property schema type.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(i(new globalThis.RegExp(`^(?!(?:\\x73tring|\\x6eumber|\\x69nteger|\\x62oolean|\\x61rray)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x73tring|\\x6eumber|\\x69nteger|\\x62oolean|\\x61rray)$)[\\s\\S]*$`}))}),[h(w,p.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future elicitation property schema.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

Clients that do not understand this property schema type SHOULD preserve
the raw schema when storing, replaying, proxying, or forwarding
elicitation requests. They MUST NOT render it as a known input control.`})]).annotate({description:'Property schema for elicitation form fields.\n\nEach variant corresponds to a JSON Schema `"type"` value.\nSingle-select enums use `type: "string"` with `enum` or `oneOf` set.\nMulti-select enums use `type: "array"`.',identifier:`ElicitationPropertySchema`})),q=T(()=>_({type:m(T(()=>wt).annotate({description:'Type discriminator. Always `"object"`.',default:`object`})),title:m(x([w.annotate({description:`Optional title for the schema.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),l])),properties:m(h(w,kt).annotate({description:`Property definitions (MUST be primitive types).`,default:{}})),required:m(x([C(w).annotate({description:`List of required property names.

Optional. Omitted and \`null\` are equivalent and mean no property names are required.`}),l])),description:m(x([w.annotate({description:`Optional description of what this schema represents.

Optional. Omitted and \`null\` are equivalent and mean no schema description is provided.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Type-safe elicitation schema for requesting structured user input.

This represents a JSON Schema object with primitive-typed properties,
as required by the elicitation specification.`,identifier:`ElicitationSchema`})),At=T(()=>x([x([_({message:w.annotate({description:`A human-readable message describing what input is needed.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l])),mode:n(`form`),requestedSchema:T(()=>q).annotate({description:`A JSON Schema describing the form fields to present to the user.`}),sessionId:T(()=>D).annotate({description:`The session this elicitation is tied to.`}),toolCallId:m(x([j,l]).annotate({description:`Optional tool call within the session.

Optional. Omitted and \`null\` are equivalent and mean the elicitation is scoped to the
session without a specific tool call.`}))}).annotate({description:`Session-scoped elicitation, optionally tied to a specific tool call.

When \`toolCallId\` is set, the elicitation is tied to a specific tool call.
This is useful when an agent receives an elicitation from an MCP server
during a tool call and needs to redirect it to the user.`}),_({message:w.annotate({description:`A human-readable message describing what input is needed.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l])),mode:n(`form`),requestedSchema:T(()=>q).annotate({description:`A JSON Schema describing the form fields to present to the user.`}),requestId:T(()=>K).annotate({description:`The request this elicitation is tied to.`})}).annotate({description:`Request-scoped elicitation, tied to a specific JSON-RPC request outside of a session
(e.g., during auth/configuration phases before any session is started).`})]),x([_({message:w.annotate({description:`A human-readable message describing what input is needed.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l])),mode:n(`url`),elicitationId:T(()=>G).annotate({description:`The unique identifier for this elicitation.`}),url:w.annotate({description:`The URL to direct the user to.`,format:`uri`}),sessionId:T(()=>D).annotate({description:`The session this elicitation is tied to.`}),toolCallId:m(x([j,l]).annotate({description:`Optional tool call within the session.

Optional. Omitted and \`null\` are equivalent and mean the elicitation is scoped to the
session without a specific tool call.`}))}).annotate({description:`Session-scoped elicitation, optionally tied to a specific tool call.

When \`toolCallId\` is set, the elicitation is tied to a specific tool call.
This is useful when an agent receives an elicitation from an MCP server
during a tool call and needs to redirect it to the user.`}),_({message:w.annotate({description:`A human-readable message describing what input is needed.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l])),mode:n(`url`),elicitationId:T(()=>G).annotate({description:`The unique identifier for this elicitation.`}),url:w.annotate({description:`The URL to direct the user to.`,format:`uri`}),requestId:T(()=>K).annotate({description:`The request this elicitation is tied to.`})}).annotate({description:`Request-scoped elicitation, tied to a specific JSON-RPC request outside of a session
(e.g., during auth/configuration phases before any session is started).`})]),x([g(_({message:w.annotate({description:`A human-readable message describing what input is needed.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l])),mode:w.annotate({description:`Custom or future elicitation mode.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(i(new globalThis.RegExp(`^(?!(?:\\x66orm|\\x75rl)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x66orm|\\x75rl)$)[\\s\\S]*$`})),sessionId:T(()=>D).annotate({description:`The session this elicitation is tied to.`}),toolCallId:m(x([j,l]).annotate({description:`Optional tool call within the session.

Optional. Omitted and \`null\` are equivalent and mean the elicitation is scoped to the
session without a specific tool call.`}))}),[h(w,p.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Session-scoped elicitation, optionally tied to a specific tool call.

When \`toolCallId\` is set, the elicitation is tied to a specific tool call.
This is useful when an agent receives an elicitation from an MCP server
during a tool call and needs to redirect it to the user.`}),g(_({message:w.annotate({description:`A human-readable message describing what input is needed.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l])),mode:w.annotate({description:`Custom or future elicitation mode.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(i(new globalThis.RegExp(`^(?!(?:\\x66orm|\\x75rl)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x66orm|\\x75rl)$)[\\s\\S]*$`})),requestId:T(()=>K).annotate({description:`The request this elicitation is tied to.`})}),[h(w,p.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Request-scoped elicitation, tied to a specific JSON-RPC request outside of a session
(e.g., during auth/configuration phases before any session is started).`})])]).annotate({identifier:`CreateElicitationRequest`})),J=T(()=>w.annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Unique identifier for an MCP server using the ACP transport.

The value is opaque and generated by the ACP component providing the MCP server. It is
used by \`mcp/message\` to route requests to the component that declared the server.`,identifier:`McpServerAcpId`})),jt=T(()=>w.annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Identifies an inner MCP request active against a server on this ACP connection.

Generated by the caller and preserved unchanged by proxies. This is distinct
from the outer ACP JSON-RPC request ID.`,identifier:`McpRequestId`})),Mt=T(()=>_({serverId:T(()=>J).annotate({description:`The declared ACP MCP server receiving this request.`}),requestId:T(()=>jt).annotate({description:`The caller-generated identifier for the inner MCP request.`}),method:w.annotate({description:`The inner MCP method name.`}),params:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`Optional inner MCP params.

If omitted or set to \`null\`, the inner MCP message has no params.`}),l])),sessionId:m(x([D,l]).annotate({description:`The session whose work caused this request. It is the \`sessionId\` the
Agent uses on \`session/update\` for that work. For a child session's work,
that is the child's ID.

Optional. Omitted and \`null\` are equivalent and mean the Agent supplied
no session. The Agent SHOULD include it when it knows the session, and
MUST NOT send another session's ID when it does not. A provider that
needs the session to run the request MAY reject a request without it.`})),toolCallId:m(x([j,l]).annotate({description:"The tool call in that session that this request is part of. It is the\n`toolCallId` the Agent uses to report the call in `session/update`. The\nAgent SHOULD report the tool call before it sends the request.\n\nOptional. Omitted and `null` are equivalent and mean the Agent supplied\nno tool call. The Agent MUST NOT send it without `sessionId`. More than\none request can name the same tool call."})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Request parameters for \`mcp/message\`.

\`sessionId\` and \`toolCallId\` name the session and tool call the request was
sent for. Both are optional. The provider can use \`sessionId\` to choose
which session the request runs for, and \`toolCallId\` to show the request
with the tool call that the Agent reports. Neither field grants
permission to run the request.

See RFD: [MCP-over-ACP](https://agentclientprotocol.com/rfds/mcp-over-acp#session-and-tool-call-attribution)`,identifier:`MessageMcpRequest`})),Nt=T(()=>p.annotate({expected:`JSON value`,description:`Allows for sending an arbitrary request that is not part of the ACP spec.
Extension methods provide a way to add custom functionality while maintaining
protocol compatibility.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`,identifier:`ExtRequest`}));T(()=>_({id:T(()=>K).annotate({description:`The request id used to correlate the matching response.`}),method:w.annotate({description:`The method name to invoke.`}),params:m(x([x([T(()=>dt).annotate({title:`WriteTextFileRequest`,description:`Writes content to a text file in the client's file system.

Only available if the client advertises the \`fs.writeTextFile\` capability.
Allows the agent to create or modify files within the client's environment.

See protocol docs: [Client](https://agentclientprotocol.com/protocol/v1/draft/overview#client)`}),T(()=>ft).annotate({title:`ReadTextFileRequest`,description:`Reads content from a text file in the client's file system.

Only available if the client advertises the \`fs.readTextFile\` capability.
Allows the agent to access file contents within the client's environment.

See protocol docs: [Client](https://agentclientprotocol.com/protocol/v1/draft/overview#client)`}),T(()=>_t).annotate({title:`RequestPermissionRequest`,description:`Requests permission from the user for a tool call operation.

Called by the agent when it needs user authorization before executing
a potentially sensitive operation. The client should present the options
to the user and return their decision.

If the client cancels the prompt turn via \`session/cancel\`, it MUST
respond to this request with the \`cancelled\` outcome.

See protocol docs: [Requesting Permission](https://agentclientprotocol.com/protocol/v1/draft/tool-calls#requesting-permission)`}),T(()=>yt).annotate({title:`CreateTerminalRequest`,description:`Executes a command in a new terminal

Only available if the \`terminal\` Client capability is set to \`true\`.

Returns a \`TerminalId\` that can be used with other terminal methods
to get the current output, wait for exit, and kill the command.

The \`TerminalId\` can also be used to embed the terminal in a tool call
by using \`terminal\` tool call content.

The Agent is responsible for releasing the terminal by using the \`terminal/release\`
method.

See protocol docs: [Terminals](https://agentclientprotocol.com/protocol/v1/draft/terminals)`}),T(()=>bt).annotate({title:`TerminalOutputRequest`,description:`Gets the terminal output and exit status

Returns the current content in the terminal without waiting for the command to exit.
If the command has already exited, the exit status is included.

See protocol docs: [Terminals](https://agentclientprotocol.com/protocol/v1/draft/terminals)`}),T(()=>xt).annotate({title:`ReleaseTerminalRequest`,description:`Releases a terminal

The command is killed if it hasn't exited yet. Use \`terminal/wait_for_exit\`
to wait for the command to exit before releasing the terminal.

After release, the \`TerminalId\` can no longer be used with other \`terminal/*\` methods,
but tool calls that already contain it, continue to display its output.

The \`terminal/kill\` method can be used to terminate the command without releasing
the terminal, allowing the Agent to call \`terminal/output\` and other methods.

See protocol docs: [Terminals](https://agentclientprotocol.com/protocol/v1/draft/terminals)`}),T(()=>St).annotate({title:`WaitForTerminalExitRequest`,description:`Waits for the terminal command to exit and return its exit status

See protocol docs: [Terminals](https://agentclientprotocol.com/protocol/v1/draft/terminals)`}),T(()=>Ct).annotate({title:`KillTerminalRequest`,description:`Kills the terminal command without releasing the terminal

While \`terminal/release\` will also kill the command, this method will keep
the \`TerminalId\` valid so it can be used with other methods.

This method can be helpful when implementing command timeouts which terminate
the command as soon as elapsed, and then get the final output so it can be sent
to the model.

Note: Call \`terminal/release\` when \`TerminalId\` is no longer needed.

See protocol docs: [Terminals](https://agentclientprotocol.com/protocol/v1/draft/terminals)`}),T(()=>At).annotate({title:`CreateElicitationRequest`,description:`Requests structured user input via a form or URL.

See protocol docs: [Elicitation](https://agentclientprotocol.com/protocol/v1/draft/elicitation)`}),T(()=>Mt).annotate({title:`MessageMcpRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Exchanges an MCP-over-ACP message.`}),T(()=>Nt).annotate({title:`ExtMethodRequest`,description:`Handles extension method requests from the agent.

Allows the Agent to send an arbitrary request that is not part of the ACP spec.
Extension methods provide a way to add custom functionality while maintaining
protocol compatibility.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`})]).annotate({description:`All possible requests that an agent can send to a client.

This enum is used internally for routing RPC requests. You typically won't need
to use this directly.

This enum encompasses all method calls from agent to client.`}),l]).annotate({description:`Method-specific request parameters.`}))}).annotate({description:`A JSON-RPC request object.`,identifier:`AgentRequest`}));const Pt=T(()=>c.annotate({description:`Protocol version identifier.

This version is only bumped for breaking changes.
Non-breaking changes should be introduced via capabilities.`,format:`uint16`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})).check(ne(65535).annotate({expected:`a value less than or equal to 65535`,identifier:`ProtocolVersion`}))),Y=T(()=>w.annotate({description:`Typed identifier used for auth method values on the wire.`,identifier:`AuthMethodId`})),Ft=T(()=>_({id:T(()=>Y).annotate({description:`Unique identifier for this authentication method.`}),name:w.annotate({description:`Human-readable name of the authentication method.`}),description:m(x([w.annotate({description:`Optional human-readable description of this authentication method.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Agent handles authentication itself through \`authenticate\`.

This is the default authentication method type.`,identifier:`AuthMethodAgent`})),It=T(()=>x([_({type:n(`terminal`),id:T(()=>Y).annotate({description:`Unique identifier for this authentication method.`}),name:w.annotate({description:`Human-readable name of the authentication method.`}),description:m(x([w.annotate({description:`Optional human-readable description of this authentication method.`}),l])),args:m(C(w).annotate({description:`Additional arguments to append to the configured agent invocation for terminal auth.`})),env:m(h(w,w).annotate({description:`Additional environment variables to set on the configured agent invocation for terminal auth.
These values override same-named variables in the base launch configuration.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Terminal-based authentication method.

The client runs the configured agent program as a separate interactive
process for the user to authenticate via a TUI. Agents MUST advertise this
method only when the client enabled its terminal authentication capability.
A zero exit status signals success. Any other termination signals failure.
The client MUST NOT pass this method to \`authenticate\`.`}),T(()=>Ft).annotate({title:`agent`,description:"Agent handles authentication itself through `authenticate`.\n\nThis is the default when no `type` is specified."})]).annotate({description:"Describes an available authentication method.\n\nThe `type` field acts as the discriminator in the serialized JSON form.\nWhen no `type` is present, the method is treated as `agent`.",identifier:`AuthMethod`})),Lt=T(()=>_({name:w.annotate({description:`Intended for programmatic or logical use, but can be used as a display
name fallback if title isn't present.`}),title:m(x([w.annotate({description:`Intended for UI and end-user contexts and optimized to be human-readable
and easily understood.

If not provided, the name SHOULD be used for display.`}),l])),version:w.annotate({description:`Version of the implementation. Can be displayed to the user or used
for debugging or metrics purposes. (e.g. "1.0.0").`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Metadata about the implementation of the client or agent.
Describes the name and version of an ACP implementation, with an optional
title for UI representation.`,identifier:`Implementation`})),Rt=T(()=>_({protocolVersion:T(()=>Pt).annotate({description:`The protocol version the client specified if supported by the agent,
or the latest protocol version supported by the agent.

The client SHOULD disconnect, if it doesn't support this version.`}),agentCapabilities:m(T(()=>Oe).annotate({description:`Capabilities supported by the agent.`,default:{loadSession:!1,promptCapabilities:{image:!1,audio:!1,embeddedContext:!1},mcpCapabilities:{http:!1,sse:!1,acp:!1},sessionCapabilities:{},auth:{}}})),authMethods:m(C(It).annotate({description:`Authentication methods supported by the agent.`,default:[]})),agentInfo:m(x([Lt,l]).annotate({description:`Information about the Agent name and version sent to the Client.

Note: in future versions of the protocol, this will be required.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Response to the \`initialize\` method.

Contains the negotiated protocol version and agent capabilities.

See protocol docs: [Initialization](https://agentclientprotocol.com/protocol/v1/draft/initialization)`,identifier:`InitializeResponse`})),zt=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:"Response to the `authenticate` method.",identifier:`AuthenticateResponse`})),Bt=T(()=>w.annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Unique identifier for a configurable LLM provider.`,identifier:`ProviderId`})),Vt=T(()=>x([n(`anthropic`).annotate({description:`Anthropic API protocol.`}),n(`openai`).annotate({description:`OpenAI API protocol.`}),n(`azure`).annotate({description:`Azure OpenAI API protocol.`}),n(`vertex`).annotate({description:`Google Vertex AI API protocol.`}),n(`bedrock`).annotate({description:`AWS Bedrock API protocol.`}),w.annotate({title:`other`,description:`Unknown or custom protocol.`})]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Well-known API protocol identifiers for LLM providers.

Agents and clients MUST handle unknown protocol identifiers gracefully.

Protocol names beginning with \`_\` are free for custom use, like other ACP extension methods.
Protocol names that do not begin with \`_\` are reserved for the ACP spec.`,identifier:`LlmProtocol`})),Ht=T(()=>_({apiType:T(()=>Vt).annotate({description:`Protocol currently used by this provider.`}),baseUrl:w.annotate({description:`Base URL currently used by this provider.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Current effective non-secret routing configuration for a provider.`,identifier:`ProviderCurrentConfig`})),Ut=T(()=>_({providerId:T(()=>Bt).annotate({description:`Provider identifier, for example "main" or "openai".`}),supported:C(Vt).annotate({description:`Supported protocol types for this provider.`}),required:v.annotate({description:"Whether this provider is mandatory and cannot be disabled via `providers/disable`.\nIf true, clients MUST NOT call `providers/disable` for this provider ID."}),current:m(x([Ht,l]).annotate({description:`Current effective non-secret routing config.
Null or omitted means provider is disabled.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Information about a configurable LLM provider.`,identifier:`ProviderInfo`})),Wt=T(()=>_({providers:C(Ut).annotate({description:`Configurable providers with current routing info suitable for UI display.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Response to \`providers/list\`.`,identifier:`ListProvidersResponse`})),Gt=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Response to \`providers/set\`.`,identifier:`SetProviderResponse`})),Kt=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Response to \`providers/disable\`.`,identifier:`DisableProviderResponse`})),qt=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:"Response to the `logout` method.",identifier:`LogoutResponse`})),Jt=T(()=>_({state:T(()=>st).annotate({description:`Whether the agent can start sessions without the user signing in first.

Clients use this field to decide whether sign-in is needed. Clients MUST treat
values they do not recognize as \`unknown\`.`}),accounts:m(C(ct).annotate({description:`The accounts the agent has configured, for display.

Optional. Omitted and empty are equivalent and mean no accounts are reported.
Agents that hold credentials for several providers or accounts SHOULD list each
of them and mark the ones in effect with \`active\`.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Response to the \`auth/status\` method.`,identifier:`AuthStatusResponse`})),Yt=T(()=>_({id:T(()=>L).annotate({description:`Stable identifier used to refer to this protocol object in later messages.`}),name:w.annotate({description:`Human-readable name shown for this protocol object.`}),description:m(x([w.annotate({description:`Optional human-readable details shown with this protocol object.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A mode the agent can operate in.

See protocol docs: [Session Modes](https://agentclientprotocol.com/protocol/v1/draft/session-modes)`,identifier:`SessionMode`})),X=T(()=>_({currentModeId:T(()=>L).annotate({description:`The current mode the Agent is in.`}),availableModes:C(Yt).annotate({description:`The set of modes that the Agent can operate in`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`The set of modes and the one currently active.`,identifier:`SessionModeState`})),Xt=_({sessionId:T(()=>D).annotate({description:`Unique identifier for the created session.

Used in all subsequent requests for this conversation.`}),modes:m(x([X,l]).annotate({description:`Initial mode state if supported by the Agent

See protocol docs: [Session Modes](https://agentclientprotocol.com/protocol/v1/draft/session-modes)`})),configOptions:m(x([C(B).annotate({description:`Initial session configuration options if supported by the Agent.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Response from creating a new session.

See protocol docs: [Creating a Session](https://agentclientprotocol.com/protocol/v1/draft/session-setup#creating-a-session)`,identifier:`NewSessionResponse`}),Zt=_({modes:m(x([X,l]).annotate({description:`Initial mode state if supported by the Agent

See protocol docs: [Session Modes](https://agentclientprotocol.com/protocol/v1/draft/session-modes)`})),configOptions:m(x([C(B).annotate({description:`Initial session configuration options if supported by the Agent.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Response from loading an existing session.`,identifier:`LoadSessionResponse`}),Qt=T(()=>_({sessionId:T(()=>D).annotate({description:`Unique identifier for the session`}),cwd:w.annotate({description:`The working directory for this session. Must be an absolute path.`}),additionalDirectories:m(C(w).annotate({description:`Additional workspace roots reported for this session. Each path MUST be absolute.

When present, this is the complete ordered additional-root list reported
by the Agent. Omitted and empty values are equivalent: the response
reports no additional roots.`})),title:m(x([w.annotate({description:`Human-readable title for the session`}),l])),updatedAt:m(x([w.annotate({description:`ISO 8601 timestamp of last activity`}),l])),archived:m(x([v.annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Whether the session is archived.

Optional. Omitted and \`null\` are equivalent and mean the archive state is not reported.
Agents that advertise the \`sessionCapabilities.archive\` capability MUST include it on every listed session.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Information about a session returned by session/list`,identifier:`SessionInfo`})),$t=T(()=>_({sessions:C(Qt).annotate({description:`Array of session information objects`}),nextCursor:m(x([w.annotate({description:`Opaque cursor token. If present, pass this in the next request's cursor parameter
to fetch the next page. If absent, there are no more results.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Response from listing sessions.`,identifier:`ListSessionsResponse`})),en=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Response from deleting a session.`,identifier:`DeleteSessionResponse`})),tn=_({sessionId:T(()=>D).annotate({description:`Unique identifier for the newly created forked session.`}),modes:m(x([X,l]).annotate({description:`Initial mode state if supported by the Agent

See protocol docs: [Session Modes](https://agentclientprotocol.com/protocol/v1/draft/session-modes)`})),configOptions:m(x([C(B).annotate({description:`Initial session configuration options if supported by the Agent.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Response from forking an existing session.`,identifier:`ForkSessionResponse`}),nn=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Response from archiving a session.`,identifier:`ArchiveSessionResponse`})),rn=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Response from unarchiving a session.`,identifier:`UnarchiveSessionResponse`})),an=T(()=>x([n(`open`).annotate({description:"The Agent has the session in memory, for any connection.\n\nThis does not mean the requesting connection is attached to it. A Client that did\nnot create or resume the session on its own connection MUST still call\n`session/load` or `session/resume` before sending `session/prompt` or expecting\n`session/update` notifications."}),n(`saved`).annotate({description:"The Agent knows the session and can resume it, but does not have it in memory.\n\nThe Client can call `session/load` or `session/resume` to start it."}),w.annotate({title:`other`,description:"Custom or future session status.\n\nValues beginning with `_` are reserved for implementation-specific\nextensions. Unknown values that do not begin with `_` are reserved for\nfuture ACP variants. Clients MUST treat a value they do not recognize as\n`saved`."})]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Whether the Agent has a session in memory, as reported by \`session/status\`.`,identifier:`SessionStatus`})),on=T(()=>_({status:T(()=>an).annotate({description:`Whether the Agent has the session in memory.

Required. Clients MUST treat a value they do not recognize as \`saved\`.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Response from checking the status of a session.

The result is a snapshot. A session reported \`open\` may be closed or evicted before
the Client's next request.`,identifier:`SessionStatusResponse`})),sn=T(()=>_({modes:m(x([X,l]).annotate({description:`The mode state the session would start with, if the Agent supports modes.

See protocol docs: [Session Modes](https://agentclientprotocol.com/protocol/v1/draft/session-modes)`})),configOptions:m(x([C(B).annotate({description:"The config options the session would start with, with the same rules as on\n`NewSessionResponse`.\n\nOptional. Omitted, `null`, or empty means no config options are advertised."}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Response from \`session/options\`.

The result is a snapshot. The options a session actually starts with are the ones in
the session setup response.

Agents only return \`type: "boolean"\` options when the Client advertises
\`sessionCapabilities.configOptions.boolean\`.`,identifier:`SessionOptionsResponse`})),cn=T(()=>_({title:w.annotate({description:`The title the Agent stored.

This differs from the requested title if the Agent normalized it. Clients SHOULD
display this value rather than the one they sent.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Response from setting the title of a session.`,identifier:`SetSessionTitleResponse`})),ln=_({modes:m(x([X,l]).annotate({description:`Initial mode state if supported by the Agent

See protocol docs: [Session Modes](https://agentclientprotocol.com/protocol/v1/draft/session-modes)`})),configOptions:m(x([C(B).annotate({description:`Initial session configuration options if supported by the Agent.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Response from resuming an existing session.`,identifier:`ResumeSessionResponse`}),un=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Response from closing a session.`,identifier:`CloseSessionResponse`})),dn=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:"Response to `session/set_mode` method.",identifier:`SetSessionModeResponse`})),fn=T(()=>_({configOptions:C(B).annotate({description:`The full set of configuration options and their current values.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:"Response to `session/set_config_option` method.",identifier:`SetSessionConfigOptionResponse`})),pn=T(()=>x([n(`end_turn`).annotate({description:`The turn ended successfully.`}),n(`max_tokens`).annotate({description:`The turn ended because the agent reached the maximum number of tokens.`}),n(`max_turn_requests`).annotate({description:`The turn ended because the agent reached the maximum number of allowed
agent requests between user turns.`}),n(`refusal`).annotate({description:`The turn ended because the agent refused to continue. The user prompt
and everything that comes after it won't be included in the next
prompt, so this should be reflected in the UI.`}),n(`cancelled`).annotate({description:`The turn was cancelled by the client via \`session/cancel\`.

This stop reason MUST be returned when the client sends a \`session/cancel\`
notification, even if the cancellation causes exceptions in underlying operations.
Agents SHOULD catch these exceptions and return this semantically meaningful
response to confirm successful cancellation.`})]).annotate({description:`Reasons why an agent stops processing a prompt turn.

See protocol docs: [Stop Reasons](https://agentclientprotocol.com/protocol/v1/draft/prompt-turn#stop-reasons)`,identifier:`StopReason`})),mn=T(()=>_({stopReason:T(()=>pn).annotate({description:`Indicates why the agent stopped processing the turn.`}),usage:m(x([U,l]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Token usage for this turn (optional).`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Response from processing a user prompt.

See protocol docs: [Check for Completion](https://agentclientprotocol.com/protocol/v1/draft/prompt-turn#4-check-for-completion)`,identifier:`PromptResponse`})),hn=T(()=>p.annotate({expected:`JSON value`,description:`Allows for sending an arbitrary response to an extension request that is not part of the ACP spec.
Extension methods provide a way to add custom functionality while maintaining
protocol compatibility.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`,identifier:`ExtResponse`}));T(()=>x([_({id:T(()=>K).annotate({description:`The id of the request this response answers.`}),result:x([T(()=>Rt).annotate({title:`InitializeResponse`,description:"Successful result returned for a `initialize` request."}),T(()=>zt).annotate({title:`AuthenticateResponse`,description:"Successful result returned for a `authenticate` request."}),T(()=>Wt).annotate({title:`ListProvidersResponse`,description:"Successful result returned for a `providers/list` request."}),T(()=>Gt).annotate({title:`SetProviderResponse`,description:"Successful result returned for a `providers/set` request."}),T(()=>Kt).annotate({title:`DisableProviderResponse`,description:"Successful result returned for a `providers/disable` request."}),T(()=>qt).annotate({title:`LogoutResponse`,description:"Successful result returned for a `logout` request."}),T(()=>Jt).annotate({title:`AuthStatusResponse`,description:"Successful result returned for an `auth/status` request."}),T(()=>Xt).annotate({title:`NewSessionResponse`,description:"Successful result returned for a `session/new` request."}),T(()=>Zt).annotate({title:`LoadSessionResponse`,description:"Successful result returned for a `session/load` request."}),T(()=>$t).annotate({title:`ListSessionsResponse`,description:"Successful result returned for a `session/list` request."}),T(()=>en).annotate({title:`DeleteSessionResponse`,description:"Successful result returned for a `session/delete` request."}),T(()=>tn).annotate({title:`ForkSessionResponse`,description:"Successful result returned for a `session/fork` request."}),T(()=>nn).annotate({title:`ArchiveSessionResponse`,description:"Successful result returned for a `session/archive` request."}),T(()=>rn).annotate({title:`UnarchiveSessionResponse`,description:"Successful result returned for a `session/unarchive` request."}),T(()=>on).annotate({title:`SessionStatusResponse`,description:"Successful result returned for a `session/status` request."}),T(()=>sn).annotate({title:`SessionOptionsResponse`,description:"Successful result returned for a `session/options` request."}),T(()=>cn).annotate({title:`SetSessionTitleResponse`,description:"Successful result returned for a `session/set_title` request."}),T(()=>ln).annotate({title:`ResumeSessionResponse`,description:"Successful result returned for a `session/resume` request."}),T(()=>un).annotate({title:`CloseSessionResponse`,description:"Successful result returned for a `session/close` request."}),T(()=>dn).annotate({title:`SetSessionModeResponse`,description:"Successful result returned for a `session/set_mode` request."}),T(()=>fn).annotate({title:`SetSessionConfigOptionResponse`,description:"Successful result returned for a `session/set_config_option` request."}),T(()=>mn).annotate({title:`PromptResponse`,description:"Successful result returned for a `session/prompt` request."}),T(()=>hn).annotate({title:`ExtMethodResponse`,description:`Successful result returned by an extension method outside the core ACP method set.`})]).annotate({description:`Method-specific response data.`})}).annotate({title:`Result`,description:`A successful JSON-RPC response.`}),_({id:T(()=>K).annotate({description:`The id of the request this response answers.`}),error:T(()=>W).annotate({description:`Method-specific error data.`})}).annotate({title:`Error`,description:`A failed JSON-RPC response.`})]).annotate({description:`A JSON-RPC response object.`,identifier:`AgentResponse`}));const gn=T(()=>_({sessionId:T(()=>D).annotate({description:`The ID of the session to archive.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Request parameters for archiving a session.

Only available if the Agent supports the \`sessionCapabilities.archive\` capability.

Archiving hides the session from default \`session/list\` results. It keeps the session ID
and saved history. If the session is active, the Agent MUST cancel any ongoing work and
free the session's resources as if \`session/close\` had been called, then archive it.
Archiving an archived session succeeds. A session that does not exist gets \`-32002\`.`,identifier:`ArchiveSessionRequest`}));T(()=>_({annotations:m(x([O,l]).annotate({description:`Optional annotations that help clients decide how to display or route this content.`})),data:w.annotate({description:`Base64-encoded media payload.`}),mimeType:w.annotate({description:`MIME type describing the encoded media payload.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Audio provided to or from an LLM.`,identifier:`AudioContent`}));const _n=T(()=>_({terminal:m(v.annotate({description:"Whether the client supports `terminal` authentication methods.\n\nThe client SHOULD set this to `true` only when it can reproduce the\nconfigured agent invocation in an interactive terminal. When `true`, the\nagent MAY include `terminal` entries in its authentication methods.",default:!1})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Authentication capabilities supported by the client.

Advertised during initialization to inform the agent which authentication
method types the client can handle. This governs opt-in types that require
additional client-side support.`,identifier:`AuthCapabilities`})),vn=T(()=>_({methodId:T(()=>Y).annotate({description:`The ID of the authentication method to use.
Must be one of the methods advertised in the initialize response.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Request parameters for the authenticate method.

Specifies which authentication method to use.`,identifier:`AuthenticateRequest`}));T(()=>_({id:T(()=>Y).annotate({description:`Unique identifier for this authentication method.`}),name:w.annotate({description:`Human-readable name of the authentication method.`}),description:m(x([w.annotate({description:`Optional human-readable description of this authentication method.`}),l])),args:m(C(w).annotate({description:`Additional arguments to append to the configured agent invocation for terminal auth.`})),env:m(h(w,w).annotate({description:`Additional environment variables to set on the configured agent invocation for terminal auth.
These values override same-named variables in the base launch configuration.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Terminal-based authentication method.

The client runs the configured agent program as a separate interactive
process for the user to authenticate via a TUI. Agents MUST advertise this
method only when the client enabled its terminal authentication capability.
A zero exit status signals success. Any other termination signals failure.
The client MUST NOT pass this method to \`authenticate\`.`,identifier:`AuthMethodTerminal`}));const yn=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Request parameters for the \`auth/status\` method.

Queries the agent's current authentication state without changing it.

Agents MUST NOT reject it with \`auth_required\` (\`-32000\`), since Clients call it to learn
whether authentication is required.`,identifier:`AuthStatusRequest`}));T(()=>_({availableCommands:C(Be).annotate({description:`Commands the agent can execute`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Available commands are ready or have changed`,identifier:`AvailableCommandsUpdate`}));const bn=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Capabilities for boolean session configuration options.

Supplying \`{}\` means the client supports boolean session configuration options.`,identifier:`BooleanConfigOptionCapabilities`}));T(()=>_({title:m(x([w.annotate({description:`Optional title for the property.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),l])),description:m(x([w.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),l])),default:m(x([v.annotate({description:`Default value.

Optional. Omitted and \`null\` are equivalent and mean no default value is provided.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Schema for boolean properties in an elicitation form.`,identifier:`BooleanPropertySchema`}));const xn=T(()=>_({sessionId:T(()=>D).annotate({description:`The ID of the session to cancel operations for.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Notification to cancel ongoing operations for a session.

See protocol docs: [Cancellation](https://agentclientprotocol.com/protocol/v1/draft/prompt-turn#cancellation)`,identifier:`CancelNotification`}));T(()=>_({requestId:T(()=>K).annotate({description:`The ID of the request to cancel.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Notification to cancel an ongoing request.

See protocol docs: [Request Cancellation](https://agentclientprotocol.com/protocol/v1/draft/cancellation)`,identifier:`CancelRequestNotification`}));const Sn=T(()=>_({readTextFile:m(v.annotate({description:"Whether the Client supports `fs/read_text_file` requests.",default:!1})),writeTextFile:m(v.annotate({description:"Whether the Client supports `fs/write_text_file` requests.",default:!1})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`File system capabilities that a client may support.

See protocol docs: [FileSystem](https://agentclientprotocol.com/protocol/v1/draft/initialization#filesystem)`,identifier:`FileSystemCapabilities`})),Cn=T(()=>h(w,p.annotate({expected:`JSON value`})).annotate({description:`Client support for ID-addressed context compaction updates.`,identifier:`CompactionCapabilities`})),wn=T(()=>_({boolean:m(x([bn,l]).annotate({description:'Whether the client supports boolean session configuration options.\n\nOptional. Omitted or `null` both mean the client does not advertise support.\nSupplying `{}` means agents may include `type: "boolean"` entries in\n`configOptions`, and the client may send `session/set_config_option`\nrequests with `type: "boolean"` and a boolean `value`.'})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Session configuration option capabilities supported by the client.`,identifier:`SessionConfigOptionsCapabilities`})),Tn=T(()=>h(w,p.annotate({expected:`JSON value`})).annotate({description:`Client support for presenting live notices to the user.`,identifier:`NoticeCapabilities`})),En=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Capabilities for image content in prompt suggestions.

Supplying \`{}\` means the client can offer suggestions that include images.`,identifier:`PromptSuggestionsImageCapabilities`})),Dn=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Capabilities for audio content in prompt suggestions.

Supplying \`{}\` means the client can offer suggestions that include audio.`,identifier:`PromptSuggestionsAudioCapabilities`})),On=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Capabilities for embedded resources in prompt suggestions.

Supplying \`{}\` means the client can offer suggestions that include
\`resource\` content blocks.`,identifier:`PromptSuggestionsEmbeddedContextCapabilities`})),kn=T(()=>_({image:m(x([En,l]).annotate({description:"Whether prompt suggestions may include `image` content blocks.\n\nOptional. Omitted or `null` both mean the client does not advertise support.\nSupplying `{}` means the client can offer suggestions that include images."})),audio:m(x([Dn,l]).annotate({description:"Whether prompt suggestions may include `audio` content blocks.\n\nOptional. Omitted or `null` both mean the client does not advertise support.\nSupplying `{}` means the client can offer suggestions that include audio."})),embeddedContext:m(x([On,l]).annotate({description:"Whether prompt suggestions may include `resource` content blocks.\n\nOptional. Omitted or `null` both mean the client does not advertise support.\nSupplying `{}` means the client can offer suggestions that include\nembedded resources."})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Client support for \`prompt_suggestions_update\` session updates.

Supplying \`{}\` means the client can offer prompt suggestions made of \`text\`
and \`resource_link\` content blocks. The client opts in to other content
block types with the fields below. They have the same names as the agent's
prompt capabilities.`,identifier:`PromptSuggestionsCapabilities`})),An=T(()=>h(w,p.annotate({expected:`JSON value`})).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Client support for \`cursor_update\` session updates.

See the [Session Cursors RFD](https://agentclientprotocol.com/rfds/session-cursors).`,identifier:`SessionCursorsCapabilities`})),jn=T(()=>_({compaction:m(x([Cn,l]).annotate({description:"Support for ID-addressed context compaction updates. Omitted or `null`\nmeans unsupported. `{}` advertises the complete compaction contract."})),configOptions:m(x([wn,l]).annotate({description:`Config option capabilities supported by the client.

Omitted or \`null\` both mean the client does not advertise support for any
config option extensions.`})),notices:m(x([Tn,l]).annotate({description:"Support for live user-facing `notice` session updates.\n\nOptional. Omitted or `null` both mean the client does not advertise support.\nSupplying `{}` means the client can present notices to the user."})),promptSuggestions:m(x([kn,l]).annotate({description:"**UNSTABLE**\n\nThis capability is not part of the spec yet, and may be removed or changed at any point.\n\nSupport for `prompt_suggestions_update` session updates.\n\nOptional. Omitted or `null` both mean the client does not advertise support.\nSupplying `{}` means the client can offer prompt suggestions made of\n`text` and `resource_link` content blocks."})),cursors:m(x([An,l]).annotate({description:"**UNSTABLE**\n\nThis capability is not part of the spec yet, and may be removed or changed at any point.\n\nSupport for `cursor_update` session updates.\n\nOptional. Omitted or `null` both mean the client does not advertise support.\nSupplying `{}` means the client handles `cursor_update`."})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Session-related capabilities supported by the client.`,identifier:`ClientSessionCapabilities`})),Mn=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.`}),l]))}).annotate({description:`Capability marker for exposing reusable child sessions as restricted ACP sessions.

Supplying \`{}\` advertises support for child association and state updates,
session-directed messages, and restricted-session semantics. The client
must advertise this capability before the agent sends subagent updates or
session-directed messages.`,identifier:`SubagentCapabilities`})),Nn=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:"Capabilities for receiving `plan_update` and `plan_removed` session updates.",identifier:`PlanCapabilities`})),Pn=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Form-based elicitation capabilities.

Supplying \`{}\` means the client supports form-based elicitation.`,identifier:`ElicitationFormCapabilities`})),Fn=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`URL-based elicitation capabilities.

Supplying \`{}\` means the client supports URL-based elicitation.`,identifier:`ElicitationUrlCapabilities`})),In=T(()=>_({form:m(x([Pn,l]).annotate({description:"Whether the client supports form-based elicitation.\n\nOptional. Omitted and `null` are equivalent and mean form support is not advertised.\nSupplying `{}` explicitly advertises form support."})),url:m(x([Fn,l]).annotate({description:"Whether the client supports URL-based elicitation.\n\nOptional. Omitted or `null` both mean the client does not advertise support.\nSupplying `{}` means the client supports URL-based elicitation."})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Elicitation capabilities supported by the client.`,identifier:`ElicitationCapabilities`})),Ln=T(()=>_({fs:m(T(()=>Sn).annotate({description:`File system capabilities supported by the client.
Determines which file operations the agent can request.`,default:{readTextFile:!1,writeTextFile:!1}})),terminal:m(v.annotate({description:"Whether the Client support all `terminal/*` methods.",default:!1})),session:m(x([jn,l]).annotate({description:`Session-related capabilities supported by the client.

Optional. Omitted or \`null\` both mean the client does not advertise any
session-related extensions.`})),subagents:m(x([Mn,l]).annotate({description:`Whether the client understands exposed subagent sessions.

Optional and nullable. Omitted or \`null\` both mean the client does not
advertise support.
Supplying \`{}\` means the client understands child associations, work-state
snapshots, session-directed messages, and restricted-session semantics.

See protocol docs: [Subagents](https://agentclientprotocol.com/protocol/v1/draft/subagents)`})),plan:m(x([Nn,l]).annotate({description:"Whether the Client supports `plan_update` and `plan_removed` session updates.\n\nOptional. Omitted or `null` both mean the Client does not advertise support.\nSupplying `{}` means the Client can receive both update types."})),auth:m(T(()=>_n).annotate({description:`Authentication capabilities supported by the client.
Determines which authentication method types the agent may include
in its \`InitializeResponse\`.`,default:{terminal:!1}})),elicitation:m(x([In,l]).annotate({description:`Elicitation capabilities supported by the client.
Determines which elicitation modes the agent may use.

Optional. Omitted or \`null\` both mean the client does not advertise
elicitation support.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Capabilities supported by the client.

Advertised during initialization to inform the agent about
available features and methods.

See protocol docs: [Client Capabilities](https://agentclientprotocol.com/protocol/v1/draft/initialization#client-capabilities)`,identifier:`ClientCapabilities`})),Rn=T(()=>_({serverId:T(()=>J).annotate({description:`The declared ACP MCP server handling the associated request.`}),requestId:T(()=>jt).annotate({description:`The identifier of the active inner MCP request.`}),method:w.annotate({description:`The inner MCP method name.`}),params:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`Optional inner MCP params.

If omitted or set to \`null\`, the inner MCP message has no params.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Notification parameters for \`mcp/message\`.

Sent by the provider to the consumer for an active request (including
subscription acknowledgements and updates). The outer envelope has no \`id\`.`,identifier:`MessageMcpNotification`}));T(()=>_({method:w.annotate({description:`The notification method name.`}),params:m(x([x([T(()=>xn).annotate({title:`CancelNotification`,description:`Cancels ongoing operations for a session.

This is a notification sent by the client to cancel an ongoing prompt turn.

Upon receiving this notification, the Agent SHOULD:
- Stop all language model requests as soon as possible
- Abort all tool call invocations in progress
- Send any pending \`session/update\` notifications
- Respond to the original \`session/prompt\` request with the \`cancelled\` stop reason

See protocol docs: [Cancellation](https://agentclientprotocol.com/protocol/v1/draft/prompt-turn#cancellation)`}),T(()=>Rn).annotate({title:`MessageMcpNotification`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Sends an MCP-over-ACP notification.`}),T(()=>ut).annotate({title:`ExtNotification`,description:`Handles extension notifications from the client.

Extension notifications provide a way to send one-way messages for custom functionality
while maintaining protocol compatibility.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`})]).annotate({description:`All possible notifications that a client can send to an agent.

This enum is used internally for routing RPC notifications. You typically won't need
to use this directly.

Notifications do not expect a response.`}),l]).annotate({description:`Method-specific notification parameters.`}))}).annotate({description:`A JSON-RPC notification object.`,identifier:`ClientNotification`}));const zn=T(()=>_({protocolVersion:T(()=>Pt).annotate({description:`The latest protocol version supported by the client.`}),clientCapabilities:m(T(()=>Ln).annotate({description:`Capabilities supported by the client.`,default:{fs:{readTextFile:!1,writeTextFile:!1},terminal:!1,auth:{terminal:!1}}})),clientInfo:m(x([Lt,l]).annotate({description:`Information about the Client name and version sent to the Agent.

Note: in future versions of the protocol, this will be required.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Request parameters for the initialize method.

Sent by the client to establish connection and negotiate capabilities.

See protocol docs: [Initialization](https://agentclientprotocol.com/protocol/v1/draft/initialization)`,identifier:`InitializeRequest`})),Bn=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Request parameters for \`providers/list\`.`,identifier:`ListProvidersRequest`})),Vn=T(()=>_({providerId:T(()=>Bt).annotate({description:`Provider ID to configure.`}),apiType:T(()=>Vt).annotate({description:`Protocol type for this provider.`}),baseUrl:w.annotate({description:`Base URL for requests sent through this provider.`}),headers:m(h(w,w).annotate({description:`Full headers map for this provider.
May include authorization, routing, or other integration-specific headers.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Request parameters for \`providers/set\`.

Replaces the full configuration for one provider ID.`,identifier:`SetProviderRequest`})),Hn=T(()=>_({providerId:T(()=>Bt).annotate({description:`Provider ID to disable.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Request parameters for \`providers/disable\`.`,identifier:`DisableProviderRequest`})),Un=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Request parameters for the logout method.

Terminates the current authenticated session.`,identifier:`LogoutRequest`})),Z=T(()=>_({name:w.annotate({description:`The name of the HTTP header.`}),value:w.annotate({description:`The value to set for the HTTP header.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`An HTTP header to set when making requests to the MCP server.`,identifier:`HttpHeader`})),Wn=T(()=>_({name:w.annotate({description:`Human-readable name identifying this MCP server.`}),command:w.annotate({description:`Absolute path to the MCP server executable.`}),args:C(w).annotate({description:`Command-line arguments to pass to the MCP server.`}),env:C(vt).annotate({description:`Environment variables to set when launching the MCP server.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Stdio transport configuration for MCP.`,identifier:`McpServerStdio`})),Q=T(()=>x([_({type:n(`http`),name:w.annotate({description:`Human-readable name identifying this MCP server.`}),url:w.annotate({description:`URL to the MCP server.`}),headers:C(Z).annotate({description:`HTTP headers to set when making requests to the MCP server.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`HTTP transport configuration for MCP.`}),_({type:n(`sse`),name:w.annotate({description:`Human-readable name identifying this MCP server.`}),url:w.annotate({description:`URL to the MCP server.`}),headers:C(Z).annotate({description:`HTTP headers to set when making requests to the MCP server.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`SSE transport configuration for MCP.`}),_({type:n(`acp`),name:w.annotate({description:`Human-readable name identifying this MCP server.`}),serverId:T(()=>J).annotate({description:`Unique identifier for this MCP server, generated by the component providing it.

Providers MUST NOT reuse an ID for multiple ACP-transport MCP servers that are visible
on the same ACP connection.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

ACP transport configuration for MCP.

The MCP server is provided by an ACP component and communicates over the ACP channel
using \`mcp/message\`.`}),T(()=>Wn).annotate({title:`stdio`,description:`Stdio transport configuration

All Agents MUST support this transport.`})]).annotate({description:`Configuration for connecting to an MCP (Model Context Protocol) server.

MCP servers provide tools and context that the agent can use when
processing prompts.

See protocol docs: [MCP Servers](https://agentclientprotocol.com/protocol/v1/draft/session-setup#mcp-servers)`,identifier:`McpServer`})),Gn=T(()=>x([n(`append`).annotate({description:`Add the content to the Agent's own instructions rather than replacing them.

Every Agent that advertises \`sessionCapabilities.systemPrompt\` supports this mode.
Agents SHOULD give the content system-level precedence, for example in the
model's system prompt or developer instructions rather than in user-turn
content. Where it is placed and how it is formatted is implementation-defined.`}),n(`override`).annotate({description:`Replace the Agent's built-in default instructions with the content.

This does not change tool availability, MCP servers, permissions, or session
configuration. Context the Agent supplies from the workspace or environment
MAY still be included. Clients that use this mode take responsibility for any
tool guidance or safety instructions the Agent's default instructions
provided, and MUST only use it when the Agent advertises
\`sessionCapabilities.systemPrompt.mode.override\`.`}),w.annotate({title:`other`,description:`Custom or future system prompt mode.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]).annotate({description:`How the Agent combines a client-provided system prompt with its own instructions.

Unknown modes are preserved so they can be stored,
proxied, or forwarded. An Agent MUST return an error for a mode it does not
support rather than treating it as \`append\` or \`override\`.`,identifier:`SystemPromptMode`})),Kn=T(()=>_({mode:T(()=>Gn).annotate({description:"How the Agent combines `content` with its own instructions.\n\nRequired. Agents MUST return an error for a mode they do not support rather than\ntreating it as `append` or `override`."}),content:C(k).annotate({description:`The system prompt content.

Agents advertising the capability MUST accept \`text\` content blocks.
Clients MUST NOT send other content block types until a future
capability allows them, and Agents MUST return an error for content
blocks they do not support.

Clients MUST NOT send an empty array. Agents MAY reject one with
\`-32602\` without creating, loading, or resuming the session.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Client-provided system-level instructions for a session.

Clients MUST only send this when the Agent advertises
\`sessionCapabilities.systemPrompt\`. Agents that cannot apply it, for example
because of an unadvertised mode or an unsupported content block type, MUST
return an error instead of creating, loading, or resuming the session.`,identifier:`SystemPrompt`})),qn=T(()=>x([_({configId:T(()=>R).annotate({description:`The ID of the configuration option to set.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l])),type:n(`boolean`),value:v.annotate({description:`The boolean value.`})}).annotate({description:'A boolean value (`type: "boolean"`).'}),_({configId:T(()=>R).annotate({description:`The ID of the configuration option to set.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l])),value:T(()=>z).annotate({description:`The value ID.`}),type:m(x([w.check(i(new globalThis.RegExp(`^(?!(?:\\x62oolean)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x62oolean)$)[\\s\\S]*$`})),x([l,v,re,C(p.annotate({expected:`JSON value`})),h(w,p.annotate({expected:`JSON value`}))])]))}).annotate({title:`value_id`,description:"A `SessionConfigValueId` string value.\n\nThis is the default when `type` is absent on the wire. Unknown `type`\nvalues with string payloads also gracefully deserialize into this\nvariant."})]).annotate({identifier:`InitialSessionConfigOption`})),Jn=T(()=>_({cwd:w.annotate({description:`The working directory for this session. Must be an absolute path.`}),additionalDirectories:m(C(w).annotate({description:`Additional workspace roots for this session. Each path MUST be absolute.

These expand the session's filesystem scope without changing \`cwd\`, which
remains the base for relative paths. When omitted or empty, no
additional roots are activated for the new session.`})),mcpServers:C(Q).annotate({description:`List of MCP (Model Context Protocol) servers the agent should connect to.`}),systemPrompt:m(x([Kn,l]).annotate({description:`System-level instructions for the new session.

Optional. Omitted and \`null\` are equivalent and mean the Agent uses its
own default instructions. Clients MUST only send this when the Agent
advertises \`sessionCapabilities.systemPrompt\`.`})),configOptions:m(C(qn).annotate({description:"**UNSTABLE**\n\nThis capability is not part of the spec yet, and may be removed or changed at any point.\n\nInitial values for the session's config options.\n\nOptional. Omitted and `null` are equivalent to an empty list. Clients MUST only send\nthis when the Agent advertises `sessionCapabilities.options`.\n\nThe Agent applies the entries in list order, as if the Client had called\n`session/set_config_option` for each entry after the session was set up. Malformed\nentries and duplicate `configId` values fail the request with `-32602`. The Agent MUST\nignore an entry whose `configId` is unknown, whose `type` does not match the option,\nor whose value is not allowed when it is applied. The `configOptions` in the response contain the values the session actually\nhas. The Agent SHOULD NOT send `config_option_update` notifications for these entries,\nand SHOULD NOT send other `session/update` notifications caused by applying them\nbefore it responds."})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Request parameters for creating a new session.

See protocol docs: [Creating a Session](https://agentclientprotocol.com/protocol/v1/draft/session-setup#creating-a-session)`,identifier:`NewSessionRequest`})),Yn=T(()=>_({mcpServers:C(Q).annotate({description:`List of MCP servers to connect to for this session.`}),cwd:w.annotate({description:`The working directory for this session. Must be an absolute path.`}),additionalDirectories:m(C(w).annotate({description:`Additional workspace roots to activate for this session. Each path MUST be absolute.

When omitted or empty, no additional roots are activated. When non-empty,
this is the complete resulting additional-root list for the loaded
session. It MAY differ from any previously used or reported list as long as
the request \`cwd\` matches the session's \`cwd\`.`})),sessionId:T(()=>D).annotate({description:`The ID of the session to load.`}),systemPrompt:m(x([Kn,l]).annotate({description:`System-level instructions for the loaded session.

Optional. Omitted and \`null\` are equivalent. The Agent MAY then keep a
system prompt it stored with the session or use its default instructions.
Clients MUST only send this when the Agent advertises
\`sessionCapabilities.systemPrompt\`, and SHOULD send the same value they used
when the session was created.`})),configOptions:m(C(qn).annotate({description:"**UNSTABLE**\n\nThis capability is not part of the spec yet, and may be removed or changed at any point.\n\nInitial values for the session's config options.\n\nOptional. Omitted and `null` are equivalent to an empty list. Clients MUST only send\nthis when the Agent advertises `sessionCapabilities.options`.\n\nThe Agent applies the entries in list order, as if the Client had called\n`session/set_config_option` for each entry after the session was set up. Malformed\nentries and duplicate `configId` values fail the request with `-32602`. The Agent MUST\nignore an entry whose `configId` is unknown, whose `type` does not match the option,\nor whose value is not allowed when it is applied. The `configOptions` in the response contain the values the session actually\nhas. The Agent SHOULD NOT send `config_option_update` notifications for these entries."})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Request parameters for loading an existing session.

Only available if the Agent supports the \`loadSession\` capability.

See protocol docs: [Loading Sessions](https://agentclientprotocol.com/protocol/v1/draft/session-setup#loading-sessions)`,identifier:`LoadSessionRequest`})),Xn=T(()=>x([n(`exclude`).annotate({description:`Only sessions that are not archived. This is the default.`}),n(`include`).annotate({description:`Both archived sessions and sessions that are not archived.`}),n(`only`).annotate({description:`Only archived sessions.`}),w.annotate({title:`other`,description:`Custom or future archive filter.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`})]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Which sessions \`session/list\` returns based on their archive state.

Unknown values are preserved so they can be stored, proxied, or forwarded. An Agent MUST
return \`-32602\` for a value it does not support rather than treating it as \`exclude\`.`,identifier:`SessionArchiveFilter`})),Zn=T(()=>_({cwd:m(x([w.annotate({description:`Filter sessions by working directory. Must be an absolute path.`}),l])),cursor:m(x([w.annotate({description:`Opaque cursor token from a previous response's nextCursor field for cursor-based pagination`}),l])),archived:m(x([Xn,l]).annotate({description:"**UNSTABLE**\n\nThis capability is not part of the spec yet, and may be removed or changed at any point.\n\nFilter sessions by archive state.\n\nOptional. Omitted and `null` are equivalent and mean `exclude`. Only send this when\nthe Agent advertises the `sessionCapabilities.archive` capability. The filter combines with `cwd` and\napplies before pagination. Clients keep the same value when following `nextCursor`."})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Request parameters for listing existing sessions.

Only available if the Agent supports the \`sessionCapabilities.list\` capability.`,identifier:`ListSessionsRequest`})),Qn=T(()=>_({sessionId:T(()=>D).annotate({description:`The ID of the session to delete.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:"Request parameters for deleting an existing session from `session/list`.\n\nOnly available if the Agent supports the `sessionCapabilities.delete` capability.",identifier:`DeleteSessionRequest`})),$n=T(()=>_({sessionId:T(()=>D).annotate({description:`The ID of the session to fork.`}),cursorId:m(x([Xe,l]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

The session cursor to fork at. The new session's history is the source
session's history before the cursor.

Optional. Omitted and \`null\` are equivalent and fork the whole session.
Clients MUST only send the ID of a cursor that the Agent announced on the
source session and that currently advertises \`capabilities.fork\`. The Agent
rejects any other ID with \`-32602\`. It does not fall back to forking the
whole session.`})),cwd:w.annotate({description:`The working directory for this session. Must be an absolute path.`}),additionalDirectories:m(C(w).annotate({description:`Additional workspace roots to activate for this session. Each path MUST be absolute.

When omitted or empty, no additional roots are activated. When non-empty,
this is the complete resulting additional-root list for the forked
session.`})),mcpServers:m(C(Q).annotate({description:`List of MCP servers to connect to for this session.`})),systemPrompt:m(x([Kn,l]).annotate({description:`System-level instructions for the forked session.

Optional. Omitted and \`null\` are equivalent. The Agent MAY then keep a
system prompt it stored with the source session or use its default
instructions. Clients MUST only send this when the Agent advertises
\`sessionCapabilities.systemPrompt\`, and SHOULD send the same value they used
for the source session.`})),configOptions:m(C(qn).annotate({description:"**UNSTABLE**\n\nThis capability is not part of the spec yet, and may be removed or changed at any point.\n\nInitial values for the forked session's config options.\n\nOptional. Omitted and `null` are equivalent to an empty list. Clients MUST only send\nthis when the Agent advertises `sessionCapabilities.options`.\n\nThe Agent applies the entries in list order on top of the configuration the fork\nstarts with, as if the Client had called `session/set_config_option` for each entry\nafter the session was set up. Malformed entries and duplicate `configId` values fail\nthe request with `-32602`. The Agent MUST ignore an entry whose `configId` is unknown,\nwhose `type` does not match the option, or whose value is not allowed when it is\napplied. The `configOptions` in the response contain the values the session actually\nhas. The Agent SHOULD NOT send `config_option_update` notifications for these entries,\nand SHOULD NOT send other `session/update` notifications caused by applying them\nbefore it responds."})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Request parameters for forking an existing session.

Creates a new session based on the context of an existing one, allowing
operations like generating summaries without affecting the original session's history.

Only available if the Agent supports the \`session.fork\` capability.`,identifier:`ForkSessionRequest`})),er=T(()=>_({sessionId:T(()=>D).annotate({description:`The ID of the session to unarchive.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Request parameters for unarchiving a session.

Only available if the Agent supports the \`sessionCapabilities.archive\` capability.

Unarchiving returns the session to default \`session/list\` results with the same ID and
saved history. It never loads or resumes the session. Clients that want to continue an
archived session SHOULD unarchive it before calling \`session/load\` or \`session/resume\`.
Unarchiving a session that is not archived succeeds. A session that does not exist
gets \`-32002\`.`,identifier:`UnarchiveSessionRequest`})),tr=T(()=>_({sessionId:T(()=>D).annotate({description:`The ID of the session to check.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Request parameters for checking the status of a session.

Only available if the Agent supports the \`sessionCapabilities.status\` capability.

\`session/status\` MUST NOT have side effects. The Agent does not load, resume, create,
close, or change the session, and does not attach the requesting connection to it.
A session the Agent does not know gets \`-32002\` with the requested \`sessionId\` in \`data\`.`,identifier:`SessionStatusRequest`})),nr=T(()=>_({cwd:w.annotate({description:`The working directory to resolve options for. Must be an absolute path.`}),additionalDirectories:m(C(w).annotate({description:`Additional workspace roots to resolve options for. Each path MUST be absolute.

Optional. Omitted and \`null\` are equivalent to an empty list.`})),sessionId:m(x([D,l]).annotate({description:"The session to resolve options for.\n\nOptional. Omitted and `null` are equivalent and mean a new session. When present,\nthe Agent returns what `session/load` or `session/resume` with the same `cwd` and\n`additionalDirectories` would return, with the same `cwd` rules. A session the\nAgent does not know gets `-32002`.\nClients MUST only send this when the Agent supports `session/load` (`loadSession`)\nor `session/resume` (`sessionCapabilities.resume`)."})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Request parameters for \`session/options\`, which returns the config options a session
would start with, without creating or resuming a session.

Only available if the Agent supports the \`sessionCapabilities.options\` capability.

\`session/options\` MUST NOT create or resume a session, send \`session/update\`
notifications, add an entry to \`session/list\`, or change an existing session. Agents
SHOULD NOT connect to MCP servers to answer it. Agents MAY start their runtime to resolve
the options. The rules above still hold for it.`,identifier:`SessionOptionsRequest`})),rr=T(()=>_({sessionId:T(()=>D).annotate({description:`The ID of the session to retitle.`}),title:w.annotate({description:`The new title for the session.

Required and non-null. Omission and explicit \`null\` are both invalid. The Agent MAY
normalize the title before storing it, for example by trimming whitespace or
truncating it. The Agent rejects a title that fails its validation, including one
that is empty after normalization, with \`-32602\`.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Request parameters for setting the title of a session.

Only available if the Agent supports the \`sessionCapabilities.title\` capability.

The session does not need to be active on the connection. Any session the Agent would
return from \`session/list\` can be retitled. A session that does not exist gets \`-32002\`.

The Agent responds only after it has stored the title. After a successful response, the
Agent SHOULD NOT replace the title with one it generates automatically.`,identifier:`SetSessionTitleRequest`})),ir=T(()=>_({sessionId:T(()=>D).annotate({description:`The ID of the session to resume.`}),cwd:w.annotate({description:`The working directory for this session. Must be an absolute path.`}),additionalDirectories:m(C(w).annotate({description:`Additional workspace roots to activate for this session. Each path MUST be absolute.

When omitted or empty, no additional roots are activated. When non-empty,
this is the complete resulting additional-root list for the resumed
session. It MAY differ from any previously used or reported list as long as
the request \`cwd\` matches the session's \`cwd\`.`})),mcpServers:m(C(Q).annotate({description:`List of MCP servers to connect to for this session.`})),systemPrompt:m(x([Kn,l]).annotate({description:`System-level instructions for the resumed session.

Optional. Omitted and \`null\` are equivalent. The Agent MAY then keep a
system prompt it stored with the session or use its default instructions.
Clients MUST only send this when the Agent advertises
\`sessionCapabilities.systemPrompt\`, and SHOULD send the same value they used
when the session was created.`})),configOptions:m(C(qn).annotate({description:"**UNSTABLE**\n\nThis capability is not part of the spec yet, and may be removed or changed at any point.\n\nInitial values for the session's config options.\n\nOptional. Omitted and `null` are equivalent to an empty list. Clients MUST only send\nthis when the Agent advertises `sessionCapabilities.options`.\n\nThe Agent applies the entries in list order, as if the Client had called\n`session/set_config_option` for each entry after the session was set up. Malformed\nentries and duplicate `configId` values fail the request with `-32602`. The Agent MUST\nignore an entry whose `configId` is unknown, whose `type` does not match the option,\nor whose value is not allowed when it is applied. The `configOptions` in the response contain the values the session actually\nhas. The Agent SHOULD NOT send `config_option_update` notifications for these entries."})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Request parameters for resuming an existing session.

Resumes an existing session without returning previous messages (unlike \`session/load\`).
This is useful for agents that can resume sessions but don't implement full session loading.

Only available if the Agent supports the \`sessionCapabilities.resume\` capability.`,identifier:`ResumeSessionRequest`})),ar=T(()=>_({sessionId:T(()=>D).annotate({description:`The ID of the session to close.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Request parameters for closing an active session.

If supported, the agent **must** cancel any ongoing work related to the session
(treat it as if \`session/cancel\` was called) and then free up any resources
associated with the session.

Only available if the Agent supports the \`sessionCapabilities.close\` capability.`,identifier:`CloseSessionRequest`})),or=T(()=>_({sessionId:T(()=>D).annotate({description:`The ID of the session to set the mode for.`}),modeId:T(()=>L).annotate({description:`The ID of the mode to set.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Request parameters for setting a session mode.`,identifier:`SetSessionModeRequest`})),sr=T(()=>x([_({sessionId:T(()=>D).annotate({description:`The ID of the session to set the configuration option for.`}),configId:T(()=>R).annotate({description:`The ID of the configuration option to set.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l])),type:n(`boolean`),value:v.annotate({description:`The boolean value.`})}).annotate({description:'A boolean value (`type: "boolean"`).'}),_({sessionId:T(()=>D).annotate({description:`The ID of the session to set the configuration option for.`}),configId:T(()=>R).annotate({description:`The ID of the configuration option to set.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l])),value:T(()=>z).annotate({description:`The value ID.`}),type:m(x([w.check(i(new globalThis.RegExp(`^(?!(?:\\x62oolean)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x62oolean)$)[\\s\\S]*$`})),x([l,v,re,C(p.annotate({expected:`JSON value`})),h(w,p.annotate({expected:`JSON value`}))])]))}).annotate({title:`value_id`,description:"A `SessionConfigValueId` string value.\n\nThis is the default when `type` is absent on the wire. Unknown `type`\nvalues with string payloads also gracefully deserialize into this\nvariant."})]).annotate({identifier:`SetSessionConfigOptionRequest`})),cr=T(()=>_({sessionId:T(()=>D).annotate({description:`The ID of the session to send this user message to`}),prompt:C(k).annotate({description:"The blocks of content that compose the user's message.\n\nAs a baseline, the Agent MUST support `text` and `resource_link` content blocks,\nwhile other variants are optionally enabled via `PromptCapabilities`.\n\nThe Client MUST adapt its interface according to `PromptCapabilities`.\n\nThe client MAY include referenced pieces of context as either\n`resource` or `resource_link` content blocks.\n\nWhen available, `resource` is preferred\nas it avoids extra round-trips and allows the message to include\npieces of context from sources the agent may not have access to."}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Request parameters for sending a user prompt to the agent.

Contains the user's message and any additional context.

See protocol docs: [User Message](https://agentclientprotocol.com/protocol/v1/draft/prompt-turn#1-user-message)`,identifier:`PromptRequest`}));T(()=>_({id:T(()=>K).annotate({description:`The request id used to correlate the matching response.`}),method:w.annotate({description:`The method name to invoke.`}),params:m(x([x([T(()=>zn).annotate({title:`InitializeRequest`,description:`Establishes the connection with a client and negotiates protocol capabilities.

This method is called once at the beginning of the connection to:
- Negotiate the protocol version to use
- Exchange capability information between client and agent
- Determine available authentication methods

The agent should respond with its supported protocol version and capabilities.

See protocol docs: [Initialization](https://agentclientprotocol.com/protocol/v1/draft/initialization)`}),T(()=>vn).annotate({title:`AuthenticateRequest`,description:`Authenticates the client using the specified authentication method.

Called when the agent requires authentication before allowing session creation.
The client provides an authentication method ID that was advertised during
initialization and whose type defines the \`authenticate\` flow.

After successful authentication, the client can proceed to create sessions with
\`session/new\` without receiving an \`auth_required\` (\`-32000\`) error.

See protocol docs: [Initialization](https://agentclientprotocol.com/protocol/v1/draft/initialization)`}),T(()=>Bn).annotate({title:`ListProvidersRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Lists providers that can be configured by the client.`}),T(()=>Vn).annotate({title:`SetProviderRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Replaces the configuration for a provider.`}),T(()=>Hn).annotate({title:`DisableProviderRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Disables a provider.`}),T(()=>Un).annotate({title:`LogoutRequest`,description:`Logs out of the current authenticated state.

After a successful logout, all new sessions will require authentication.
There is no guarantee about the behavior of already running sessions.`}),T(()=>yn).annotate({title:`AuthStatusRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Queries the agent's current authentication state.

This method is only available if the agent advertises the \`auth.status\` capability.
It MUST NOT change any agent state, and agents MUST NOT reject it with \`auth_required\`.`}),T(()=>Jn).annotate({title:`NewSessionRequest`,description:`Creates a new conversation session with the agent.

Sessions represent independent conversation contexts with their own history and state.

The agent should:
- Create a new session context
- Connect to any specified MCP servers
- Return a unique session ID for future requests

May return an \`auth_required\` (\`-32000\`) error if the agent requires authentication.

See protocol docs: [Session Setup](https://agentclientprotocol.com/protocol/v1/draft/session-setup)`}),T(()=>Yn).annotate({title:`LoadSessionRequest`,description:`Loads an existing session to resume a previous conversation.

This method is only available if the agent advertises the \`loadSession\` capability.

The agent should:
- Restore the session context and conversation history
- Connect to the specified MCP servers
- Stream the entire conversation history back to the client via notifications

See protocol docs: [Loading Sessions](https://agentclientprotocol.com/protocol/v1/draft/session-setup#loading-sessions)`}),T(()=>Zn).annotate({title:`ListSessionsRequest`,description:`Lists existing sessions known to the agent.

This method is only available if the agent advertises the \`sessionCapabilities.list\` capability.

The agent should return metadata about sessions with optional filtering and pagination support.`}),T(()=>Qn).annotate({title:`DeleteSessionRequest`,description:"Deletes an existing session from `session/list`.\n\nThis method is only available if the agent advertises the `sessionCapabilities.delete` capability."}),T(()=>$n).annotate({title:`ForkSessionRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Forks an existing session to create a new independent session.

This method is only available if the agent advertises the \`session.fork\` capability.

The agent should create a new session with the same conversation context as the
original, allowing operations like generating summaries without affecting the
original session's history.

As with \`session/new\`, the forked session is active once the agent responds,
set up with the request's \`cwd\`, \`additionalDirectories\`, and \`mcpServers\`.
The client can prompt it without calling \`session/load\` or \`session/resume\` first.`}),T(()=>gn).annotate({title:`ArchiveSessionRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Archives a session, hiding it from default \`session/list\` results.

This method is only available if the agent advertises the \`sessionCapabilities.archive\` capability.`}),T(()=>er).annotate({title:`UnarchiveSessionRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Unarchives a session, returning it to default \`session/list\` results.

This method is only available if the agent advertises the \`sessionCapabilities.archive\` capability.`}),T(()=>tr).annotate({title:`SessionStatusRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Checks whether the Agent has a session in memory, without changing it.

This method is only available if the agent advertises the \`sessionCapabilities.status\` capability.`}),T(()=>nr).annotate({title:`SessionOptionsRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Returns the config options a session would start with, without creating or resuming a session.

This method is only available if the agent advertises the \`sessionCapabilities.options\` capability.`}),T(()=>rr).annotate({title:`SetSessionTitleRequest`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Sets the title of a session.

This method is only available if the agent advertises the \`sessionCapabilities.title\` capability.

The session does not need to be active on the connection. The agent stores the
title and returns the stored title, which may be normalized.`}),T(()=>ir).annotate({title:`ResumeSessionRequest`,description:`Resumes an existing session without returning previous messages.

This method is only available if the agent advertises the \`sessionCapabilities.resume\` capability.

The agent should resume the session context, allowing the conversation to continue
without replaying the message history (unlike \`session/load\`).`}),T(()=>ar).annotate({title:`CloseSessionRequest`,description:`Closes an active session and frees up any resources associated with it.

This method is only available if the agent advertises the \`sessionCapabilities.close\` capability.

The agent MUST cancel any ongoing work (as if \`session/cancel\` was called)
and then free up any resources associated with the session.`}),T(()=>or).annotate({title:`SetSessionModeRequest`,description:`Sets the current mode for a session.

Allows switching between different agent modes (e.g., "ask", "architect", "code")
that affect system prompts, tool availability, and permission behaviors.

The mode MUST be one of the modes advertised in \`availableModes\` during session
creation or loading. Agents may also change modes autonomously and notify the
client via \`current_mode_update\` notifications.

This method can be called at any time during a session, whether the Agent is
idle or actively generating a response.

See protocol docs: [Session Modes](https://agentclientprotocol.com/protocol/v1/draft/session-modes)`}),T(()=>sr).annotate({title:`SetSessionConfigOptionRequest`,description:`Sets the current value for a session configuration option.`}),T(()=>cr).annotate({title:`PromptRequest`,description:`Processes a user prompt within a session.

This method handles the whole lifecycle of a prompt:
- Receives user messages with optional context (files, images, etc.)
- Processes the prompt using language models
- Reports language model content and tool calls to the Clients
- Requests permission to run tools
- Executes any requested tool calls
- Returns when the turn is complete with a stop reason

See protocol docs: [Prompt Turn](https://agentclientprotocol.com/protocol/v1/draft/prompt-turn)`}),T(()=>Nt).annotate({title:`ExtMethodRequest`,description:`Handles extension method requests from the client.

Extension methods provide a way to add custom functionality while maintaining
protocol compatibility.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`})]).annotate({description:`All possible requests that a client can send to an agent.

This enum is used internally for routing RPC requests. You typically won't need
to use this directly.

This enum encompasses all method calls from client to agent.`}),l]).annotate({description:`Method-specific request parameters.`}))}).annotate({description:`A JSON-RPC request object.`,identifier:`ClientRequest`}));const lr=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:"Response to `fs/write_text_file`",identifier:`WriteTextFileResponse`})),ur=T(()=>_({content:w.annotate({description:`Content payload returned by this response.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Response containing the contents of a text file.`,identifier:`ReadTextFileResponse`})),dr=T(()=>x([_({outcome:n(`cancelled`)}).annotate({description:`The prompt turn was cancelled before the user responded.

When a client sends a \`session/cancel\` notification to cancel an ongoing
prompt turn, it MUST respond to all pending \`session/request_permission\`
requests with this \`cancelled\` outcome.

See protocol docs: [Cancellation](https://agentclientprotocol.com/protocol/v1/draft/prompt-turn#cancellation)`}),_({outcome:n(`selected`),optionId:T(()=>mt).annotate({description:`The ID of the option the user selected.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`The user selected one of the provided options.`})]).annotate({description:`The outcome of a permission request.`,identifier:`RequestPermissionOutcome`})),fr=T(()=>_({outcome:T(()=>dr).annotate({description:`The user's decision on the permission request.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Response to a permission request.`,identifier:`RequestPermissionResponse`})),pr=T(()=>_({terminalId:T(()=>M).annotate({description:`The unique identifier for the created terminal.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Response containing the ID of the created terminal.`,identifier:`CreateTerminalResponse`})),mr=T(()=>_({exitCode:m(x([c.annotate({description:`The process exit code (may be null if terminated by signal).`,format:`uint32`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),l])),signal:m(x([w.annotate({description:`The signal that terminated the process (may be null if exited normally).`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Exit status of a terminal command.`,identifier:`TerminalExitStatus`})),hr=T(()=>_({output:w.annotate({description:`The terminal output captured so far.`}),truncated:v.annotate({description:`Whether the output was truncated due to byte limits.`}),exitStatus:m(x([mr,l]).annotate({description:`Exit status if the command has completed.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Response containing the terminal output and exit status.`,identifier:`TerminalOutputResponse`})),gr=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Response to terminal/release method`,identifier:`ReleaseTerminalResponse`})),_r=T(()=>_({exitCode:m(x([c.annotate({description:`The process exit code (may be null if terminated by signal).`,format:`uint32`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),l])),signal:m(x([w.annotate({description:`The signal that terminated the process (may be null if exited normally).`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Response containing the exit status of a terminal command.`,identifier:`WaitForTerminalExitResponse`})),vr=T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:"Response to `terminal/kill` method",identifier:`KillTerminalResponse`})),yr=T(()=>x([w.annotate({title:`String`,description:`String value accepted in elicitation response content.`}),c.annotate({title:`Integer`,description:`Integer value accepted in elicitation response content.`,format:`int64`}).check(S().annotate({expected:`an integer`})),c.annotate({title:`Number`,description:`Number value accepted in elicitation response content.`,format:`double`}).check(b().annotate({expected:`a finite number`})),v.annotate({title:`Boolean`,description:`Boolean value accepted in elicitation response content.`}),C(w).annotate({title:`StringArray`,description:`String array value accepted in elicitation response content.`})]).annotate({description:"Allowed wire representations for `ElicitationContentValue`.",identifier:`ElicitationContentValue`})),br=T(()=>x([_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l])),action:n(`accept`),content:m(x([h(w,yr).annotate({description:`The user-provided content, if any, as an object matching the requested schema.`}),l]))}).annotate({description:`The user accepted the elicitation and provided content.`}),_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l])),action:n(`decline`)}).annotate({description:`The user declined the elicitation.`}),_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l])),action:n(`cancel`)}).annotate({description:`The elicitation was cancelled.`}),g(_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l])),action:w.annotate({description:`Custom or future elicitation action.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.`}).check(i(new globalThis.RegExp(`^(?!(?:\\x61ccept|\\x64ecline|\\x63ancel)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x61ccept|\\x64ecline|\\x63ancel)$)[\\s\\S]*$`}))}),[h(w,p.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future elicitation action.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

Agents that do not understand this action SHOULD preserve the raw
payload when storing, replaying, proxying, or forwarding elicitation
responses. They MUST NOT treat it as a known elicitation action.`})]).annotate({identifier:`CreateElicitationResponse`})),xr=T(()=>g(_({code:c.annotate({description:`Inner MCP error code. Never an ACP error code.`,format:`int32`}).check(S().annotate({expected:`an integer`})),message:w.annotate({description:`Inner MCP error message.`}),data:m(p.annotate({expected:`JSON value`,description:`Optional error data. Explicit null is retained.`}))}),[h(w,p.annotate({expected:`JSON value`}))]).annotate({description:"**UNSTABLE**\n\nAn inner MCP error, distinct from an outer ACP binding or runtime error.\n\n`code` and `message` are required and non-null. `data` is optional.\nExplicit `null` is preserved separately from an omitted key.",identifier:`McpError`})),Sr=T(()=>x([_({result:p.annotate({expected:`JSON value`,description:`Required, even if JSON null.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`Optional ACP carrier metadata.`}),l]))}).annotate({title:`Result`,description:`An opaque inner MCP result.`}),_({error:T(()=>xr).annotate({description:`Required, non-null MCP error object.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`Optional ACP carrier metadata.`}),l]))}).annotate({title:`Error`,description:`A structured inner MCP error.`})]).annotate({description:`**UNSTABLE**

The successful outer ACP \`mcp/message\` response carries exactly one
inner MCP outcome: an opaque result (including JSON null), or an MCP error.
Outer ACP errors are reserved for binding and runtime failures.

Both branches require their carrier key. An error MUST be a non-null object.
Unknown outer fields are ignored. Inner result and error fields are preserved.
Carrier \`_meta\` is optional. Omitted and \`null\` are equivalent.
Senders MUST include exactly one outcome.`,identifier:`MessageMcpResponse`}));T(()=>x([_({id:T(()=>K).annotate({description:`The id of the request this response answers.`}),result:x([T(()=>lr).annotate({title:`WriteTextFileResponse`,description:"Successful result returned for a `fs/write_text_file` request."}),T(()=>ur).annotate({title:`ReadTextFileResponse`,description:"Successful result returned for a `fs/read_text_file` request."}),T(()=>fr).annotate({title:`RequestPermissionResponse`,description:"Successful result returned for a `session/request_permission` request."}),T(()=>pr).annotate({title:`CreateTerminalResponse`,description:"Successful result returned for a `terminal/create` request."}),T(()=>hr).annotate({title:`TerminalOutputResponse`,description:"Successful result returned for a `terminal/output` request."}),T(()=>gr).annotate({title:`ReleaseTerminalResponse`,description:"Successful result returned for a `terminal/release` request."}),T(()=>_r).annotate({title:`WaitForTerminalExitResponse`,description:"Successful result returned for a `terminal/wait_for_exit` request."}),T(()=>vr).annotate({title:`KillTerminalResponse`,description:"Successful result returned for a `terminal/kill` request."}),T(()=>br).annotate({title:`CreateElicitationResponse`,description:"Successful result returned for a `elicitation/create` request."}),T(()=>Sr).annotate({title:`MessageMcpResponse`,description:"Successful result returned by an MCP-over-ACP `mcp/message` request."}),T(()=>hn).annotate({title:`ExtMethodResponse`,description:`Successful result returned by an extension method outside the core ACP method set.`})]).annotate({description:`Method-specific response data.`})}).annotate({title:`Result`,description:`A successful JSON-RPC response.`}),_({id:T(()=>K).annotate({description:`The id of the request this response answers.`}),error:T(()=>W).annotate({description:`Method-specific error data.`})}).annotate({title:`Error`,description:`A failed JSON-RPC response.`})]).annotate({description:`A JSON-RPC response object.`,identifier:`ClientResponse`})),T(()=>_({compactionId:T(()=>V).annotate({description:`ID of the compaction whose summary receives this content.`}),content:T(()=>k).annotate({description:`One content block to append.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:"Metadata scoped to this chunk. Omission and `null` both mean absent."}),l]))}).annotate({description:`A content block appended to a compaction's summary. A first-seen ID creates
an in-progress compaction. Chunks append in receive order.
Agents MUST only send this update when the Client advertised
the \`session.compaction\` Client capability.`,identifier:`CompactionSummaryChunk`})),T(()=>_({compactionId:T(()=>V).annotate({description:`The Agent-owned ID of this compaction, unique within the session.`}),status:T(()=>Je).annotate({description:`Current lifecycle status.`}),summary:m(x([C(k).annotate({description:`Complete replacement user-displayable summary content for the compaction.`}),l])),error:m(x([w.annotate({description:`Human-readable error details for the compaction.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`Extensible metadata patch for this compaction.`}),l]))}).annotate({description:"A context compaction upsert. The first notification fixes the compaction's\ntimeline position. Later updates with the same ID patch that entity in place.\nAgents MUST only send this update when the Client advertised\nthe `session.compaction` Client capability.\n\n`summary`, `error`, and `_meta` have patch semantics: omission leaves the\nstored value unchanged, `null` clears it, and a concrete value replaces it.\n`summary: []` also clears the summary.",identifier:`CompactionUpdate`})),T(()=>_({configOptions:C(B).annotate({description:`The full set of configuration options and their current values.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Session configuration options have been updated.`,identifier:`ConfigOptionUpdate`})),T(()=>_({content:T(()=>k).annotate({description:`The actual content block.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Standard content block (text, images, resources).`,identifier:`Content`})),T(()=>_({content:T(()=>k).annotate({description:`A single item of content`}),messageId:m(x([A,l]).annotate({description:"A unique identifier for the message this chunk belongs to.\n\nAll chunks belonging to the same message share the same `messageId`.\nA change in `messageId` indicates a new message has started."})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A streamed item of content`,identifier:`ContentChunk`})),T(()=>_({currentModeId:T(()=>L).annotate({description:`The ID of the current mode`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`The current mode of the session has changed

See protocol docs: [Session Modes](https://agentclientprotocol.com/protocol/v1/draft/session-modes)`,identifier:`CurrentModeUpdate`})),T(()=>_({compactionId:T(()=>V).annotate({description:`The ID of the anchored compaction.`}),position:T(()=>H).annotate({description:`On which side of the compaction the cursor is.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted and \`null\` are equivalent and mean no metadata.
Implementations MUST NOT assign meaning to keys they do not recognize.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A session cursor anchor to a compaction.`,identifier:`CursorCompactionAnchor`})),T(()=>_({messageId:T(()=>A).annotate({description:`The ID of the anchored message.`}),position:T(()=>H).annotate({description:`On which side of the message the cursor is.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted and \`null\` are equivalent and mean no metadata.
Implementations MUST NOT assign meaning to keys they do not recognize.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A session cursor anchor to a message. The anchor's \`type\` names the kind of message.`,identifier:`CursorMessageAnchor`})),T(()=>_({toolCallId:T(()=>j).annotate({description:`The ID of the anchored tool call.`}),position:T(()=>H).annotate({description:`On which side of the tool call the cursor is.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted and \`null\` are equivalent and mean no metadata.
Implementations MUST NOT assign meaning to keys they do not recognize.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A session cursor anchor to a tool call.`,identifier:`CursorToolCallAnchor`})),T(()=>_({cursorId:T(()=>Xe).annotate({description:`The Agent-owned ID of this cursor, unique within the session.`}),capabilities:m(x([Qe,l]).annotate({description:`The methods that currently accept this cursor.

Omission leaves the capabilities unchanged, \`null\` clears them, and an object replaces
the whole previous value. A new cursor starts with none.`})),anchor:m(x([$e,l]).annotate({description:`Where the cursor is, relative to an entity the Client holds.

Required on the first update for a cursor. The Agent MUST NOT change it afterwards.
A later update can omit it or repeat the same anchor. Omitted and \`null\` are
equivalent and leave the stored anchor unchanged.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`Extensible metadata patch for this cursor.`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A session cursor upsert. A cursor names one position in the session's timeline.

The first update for a \`cursorId\` MUST include \`anchor\`. The anchor is fixed
after that, and later updates change only \`capabilities\`.

Agents MUST only send this update when the Client advertised
the \`session.cursors\` Client capability.

\`capabilities\` and \`_meta\` have patch semantics: omission leaves the stored
value unchanged, \`null\` clears it, and a concrete value replaces it.

See the [Session Cursors RFD](https://agentclientprotocol.com/rfds/session-cursors).`,identifier:`CursorUpdate`})),T(()=>_({path:w.annotate({description:`The absolute file path being modified.`}),oldText:m(x([w.annotate({description:"The original content (omitted or `null` for new files)."}),l])),newText:w.annotate({description:`The new content after modification.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A diff representing file modifications.

Shows changes to files in a format suitable for display in the client UI.

See protocol docs: [Content](https://agentclientprotocol.com/protocol/v1/draft/tool-calls#content)`,identifier:`Diff`})),T(()=>_({content:m(x([h(w,yr).annotate({description:`The user-provided content, if any, as an object matching the requested schema.`}),l]))}).annotate({description:`The user accepted the elicitation and provided content.`,identifier:`ElicitationAcceptAction`})),T(()=>x([_({requestedSchema:T(()=>q).annotate({description:`A JSON Schema describing the form fields to present to the user.`}),sessionId:T(()=>D).annotate({description:`The session this elicitation is tied to.`}),toolCallId:m(x([j,l]).annotate({description:`Optional tool call within the session.

Optional. Omitted and \`null\` are equivalent and mean the elicitation is scoped to the
session without a specific tool call.`}))}).annotate({description:`Session-scoped elicitation, optionally tied to a specific tool call.

When \`toolCallId\` is set, the elicitation is tied to a specific tool call.
This is useful when an agent receives an elicitation from an MCP server
during a tool call and needs to redirect it to the user.`}),_({requestedSchema:T(()=>q).annotate({description:`A JSON Schema describing the form fields to present to the user.`}),requestId:T(()=>K).annotate({description:`The request this elicitation is tied to.`})}).annotate({description:`Request-scoped elicitation, tied to a specific JSON-RPC request outside of a session
(e.g., during auth/configuration phases before any session is started).`})]).annotate({identifier:`ElicitationFormMode`})),T(()=>_({requestId:T(()=>K).annotate({description:`The request this elicitation is tied to.`})}).annotate({description:`Request-scoped elicitation, tied to a specific JSON-RPC request outside of a session
(e.g., during auth/configuration phases before any session is started).`,identifier:`ElicitationRequestScope`})),T(()=>_({sessionId:T(()=>D).annotate({description:`The session this elicitation is tied to.`}),toolCallId:m(x([j,l]).annotate({description:`Optional tool call within the session.

Optional. Omitted and \`null\` are equivalent and mean the elicitation is scoped to the
session without a specific tool call.`}))}).annotate({description:`Session-scoped elicitation, optionally tied to a specific tool call.

When \`toolCallId\` is set, the elicitation is tied to a specific tool call.
This is useful when an agent receives an elicitation from an MCP server
during a tool call and needs to redirect it to the user.`,identifier:`ElicitationSessionScope`})),T(()=>x([_({elicitationId:T(()=>G).annotate({description:`The unique identifier for this elicitation.`}),url:w.annotate({description:`The URL to direct the user to.`,format:`uri`}),sessionId:T(()=>D).annotate({description:`The session this elicitation is tied to.`}),toolCallId:m(x([j,l]).annotate({description:`Optional tool call within the session.

Optional. Omitted and \`null\` are equivalent and mean the elicitation is scoped to the
session without a specific tool call.`}))}).annotate({description:`Session-scoped elicitation, optionally tied to a specific tool call.

When \`toolCallId\` is set, the elicitation is tied to a specific tool call.
This is useful when an agent receives an elicitation from an MCP server
during a tool call and needs to redirect it to the user.`}),_({elicitationId:T(()=>G).annotate({description:`The unique identifier for this elicitation.`}),url:w.annotate({description:`The URL to direct the user to.`,format:`uri`}),requestId:T(()=>K).annotate({description:`The request this elicitation is tied to.`})}).annotate({description:`Request-scoped elicitation, tied to a specific JSON-RPC request outside of a session
(e.g., during auth/configuration phases before any session is started).`})]).annotate({identifier:`ElicitationUrlMode`})),T(()=>_({annotations:m(x([O,l]).annotate({description:`Optional annotations that help clients decide how to display or route this content.`})),resource:T(()=>Me).annotate({description:`Embedded resource payload, either text or binary data.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`The contents of a resource, embedded into a prompt or tool call result.`,identifier:`EmbeddedResource`})),T(()=>_({error:m(x([W,l]).annotate({description:`The failure, as a JSON-RPC error object.

Optional. Omitted or \`null\` both mean the agent is not reporting failure details.
Agents SHOULD include it.`}))}).annotate({description:`Details of a failure that ended a child's foreground work.`,identifier:`ErrorStopReason`})),T(()=>x([_({usage:m(x([U,l]).annotate({description:`**UNSTABLE** Token usage for completed foreground work.

Optional. Omitted or \`null\` means not reported.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l])),stopReason:n(`end_turn`)}).annotate({description:`The work ended successfully.`}),_({usage:m(x([U,l]).annotate({description:`**UNSTABLE** Token usage for completed foreground work.

Optional. Omitted or \`null\` means not reported.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l])),stopReason:n(`max_tokens`)}).annotate({description:`The work ended because the agent reached the maximum number of tokens.`}),_({usage:m(x([U,l]).annotate({description:`**UNSTABLE** Token usage for completed foreground work.

Optional. Omitted or \`null\` means not reported.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l])),stopReason:n(`max_turn_requests`)}).annotate({description:`The work ended because the agent reached the maximum number of allowed
agent requests.`}),_({usage:m(x([U,l]).annotate({description:`**UNSTABLE** Token usage for completed foreground work.

Optional. Omitted or \`null\` means not reported.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l])),stopReason:n(`refusal`)}).annotate({description:`The work ended because the agent refused to continue.`}),_({usage:m(x([U,l]).annotate({description:`**UNSTABLE** Token usage for completed foreground work.

Optional. Omitted or \`null\` means not reported.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l])),stopReason:n(`cancelled`)}).annotate({description:`The work was cancelled.`}),_({usage:m(x([U,l]).annotate({description:`**UNSTABLE** Token usage for completed foreground work.

Optional. Omitted or \`null\` means not reported.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l])),stopReason:n(`error`),error:m(x([W,l]).annotate({description:`The failure, as a JSON-RPC error object.

Optional. Omitted or \`null\` both mean the agent is not reporting failure details.
Agents SHOULD include it.`}))}).annotate({description:`Details of a failure that ended a child's foreground work.`}),g(_({usage:m(x([U,l]).annotate({description:`**UNSTABLE** Token usage for completed foreground work.

Optional. Omitted or \`null\` means not reported.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l])),stopReason:w.annotate({description:`Unrecognized stop reason.`}).check(i(new globalThis.RegExp(`^(?!(?:\\x65nd_turn|\\x6dax_tokens|\\x6dax_turn_requests|\\x72efusal|\\x63ancelled|\\x65rror)$)[\\s\\S]*$`,`u`)).annotate({expected:`a string matching the RegExp ^(?!(?:\\x65nd_turn|\\x6dax_tokens|\\x6dax_turn_requests|\\x72efusal|\\x63ancelled|\\x65rror)$)[\\s\\S]*$`}))}),[h(w,p.annotate({expected:`JSON value`}))]).annotate({title:`other`,description:`Custom or future stop reason.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Other unknown values are reserved for future ACP variants.`}),_({usage:m(x([U,l]).annotate({description:`**UNSTABLE** Token usage for completed foreground work.

Optional. Omitted or \`null\` means not reported.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l])),stopReason:m(l)}).annotate({title:`none`,description:"No stop reason: `stopReason` is omitted or `null`."})]).annotate({identifier:`IdleStateUpdate`})),T(()=>_({annotations:m(x([O,l]).annotate({description:`Optional annotations that help clients decide how to display or route this content.`})),data:w.annotate({description:`Base64-encoded media payload.`}),mimeType:w.annotate({description:`MIME type describing the encoded media payload.`}),uri:m(x([w.annotate({description:`URI associated with this resource or media payload.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`An image provided to or from an LLM.`,identifier:`ImageContent`}));const Cr=T(()=>T(()=>zn).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Request parameters for \`proxy/initialize\`.

A conductor sends \`proxy/initialize\` instead of \`initialize\` to every component that has a
successor, which tells the component to run as a proxy. The params and the response are
the same as for \`initialize\`. A conductor sends \`initialize\` to the final agent.

The params carry the protocol version the conductor selected: the client's requested
version, unless the conductor supports only a lower one. Before answering successfully,
the proxy MUST forward an \`initialize\` request to its successor through \`proxy/successor\`.

See the [Proxy Chains RFD](https://agentclientprotocol.com/rfds/proxy-chains).`,identifier:`InitializeProxyRequest`})),wr=T(()=>T(()=>Rt).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Response to \`proxy/initialize\`.

The same as the \`initialize\` response. The proxy builds it from its successor's
\`initialize\` response and answers with the capabilities of the chain from itself onward.
It MUST NOT change \`protocolVersion\`.`,identifier:`InitializeProxyResponse`}));T(()=>_({title:m(x([w.annotate({description:`Optional title for the property.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),l])),description:m(x([w.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),l])),minimum:m(x([c.annotate({description:`Minimum value (inclusive).

Optional. Omitted and \`null\` are equivalent and mean there is no inclusive lower bound.`,format:`int64`}).check(S().annotate({expected:`an integer`})),l])),maximum:m(x([c.annotate({description:`Maximum value (inclusive).

Optional. Omitted and \`null\` are equivalent and mean there is no inclusive upper bound.`,format:`int64`}).check(S().annotate({expected:`an integer`})),l])),default:m(x([c.annotate({description:`Default value.

Optional. Omitted and \`null\` are equivalent and mean no default value is provided.`,format:`int64`}).check(S().annotate({expected:`an integer`})),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Schema for integer properties in an elicitation form.`,identifier:`IntegerPropertySchema`})),T(()=>_({name:w.annotate({description:`Human-readable name identifying this MCP server.`}),serverId:T(()=>J).annotate({description:`Unique identifier for this MCP server, generated by the component providing it.

Providers MUST NOT reuse an ID for multiple ACP-transport MCP servers that are visible
on the same ACP connection.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

ACP transport configuration for MCP.

The MCP server is provided by an ACP component and communicates over the ACP channel
using \`mcp/message\`.`,identifier:`McpServerAcp`})),T(()=>_({name:w.annotate({description:`Human-readable name identifying this MCP server.`}),url:w.annotate({description:`URL to the MCP server.`}),headers:C(Z).annotate({description:`HTTP headers to set when making requests to the MCP server.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`HTTP transport configuration for MCP.`,identifier:`McpServerHttp`})),T(()=>_({name:w.annotate({description:`Human-readable name identifying this MCP server.`}),url:w.annotate({description:`URL to the MCP server.`}),headers:C(Z).annotate({description:`HTTP headers to set when making requests to the MCP server.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`SSE transport configuration for MCP.`,identifier:`McpServerSse`})),T(()=>_({title:m(x([w.annotate({description:`Optional title for the property.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),l])),description:m(x([w.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),l])),minItems:m(x([c.annotate({description:`Minimum number of items to select.

Optional. Omitted and \`null\` are equivalent and mean there is no minimum selection count.`,format:`uint64`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),l])),maxItems:m(x([c.annotate({description:`Maximum number of items to select.

Optional. Omitted and \`null\` are equivalent and mean there is no maximum selection count.`,format:`uint64`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),l])),items:T(()=>Ot).annotate({description:`The items definition describing allowed values.`}),default:m(x([C(w).annotate({description:`Default selected values.

Optional. Omitted and \`null\` are equivalent and mean no default selections are provided.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Schema for multi-select (array) properties in an elicitation form.`,identifier:`MultiSelectPropertySchema`})),T(()=>_({severity:T(()=>qe).annotate({description:`Presentation severity hint.`}),title:w.annotate({description:`Required non-empty plain-text title that can stand alone.`}).check(f(1).annotate({expected:`a value with a length of at least 1`})),description:m(x([w.annotate({description:`Optional plain-text detail or guidance.

Omitted and \`null\` are equivalent and mean no description was supplied.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`Metadata scoped to this notice.

Omitted and \`null\` are equivalent and mean no metadata was supplied.`}),l]))}).annotate({description:`Fire-and-forget information for the user.

Notices are live events rather than session history. Agents must not rely on
a notice being received, displayed, or seen by the user.
Agents MUST only send notices when the Client advertised
the \`session.notices\` Client capability. Otherwise, Agents may use an agent
message when the information should still be surfaced to the user.

See RFD: [Session Notices](https://agentclientprotocol.com/rfds/session-notices)`,identifier:`Notice`})),T(()=>_({title:m(x([w.annotate({description:`Optional title for the property.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),l])),description:m(x([w.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),l])),minimum:m(x([c.annotate({description:`Minimum value (inclusive).

Optional. Omitted and \`null\` are equivalent and mean there is no inclusive lower bound.`,format:`double`}).check(b().annotate({expected:`a finite number`})),l])),maximum:m(x([c.annotate({description:`Maximum value (inclusive).

Optional. Omitted and \`null\` are equivalent and mean there is no inclusive upper bound.`,format:`double`}).check(b().annotate({expected:`a finite number`})),l])),default:m(x([c.annotate({description:`Default value.

Optional. Omitted and \`null\` are equivalent and mean no default value is provided.`,format:`double`}).check(b().annotate({expected:`a finite number`})),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Schema for number (floating-point) properties in an elicitation form.`,identifier:`NumberPropertySchema`})),T(()=>_({entries:C(F).annotate({description:`The list of tasks to be accomplished.

The Agent MUST send all entries with their current status.
The Client MUST replace the entire checklist with each update.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A checklist sent with the \`plan\` session update.

See protocol docs: [Agent Plan](https://agentclientprotocol.com/protocol/v1/draft/agent-plan)`,identifier:`Plan`})),T(()=>_({planId:T(()=>I).annotate({description:`The plan ID to update.`}),entries:C(F).annotate({description:`The list of tasks to be accomplished.

The Agent MUST send all entries with their current status.
The Client MUST replace the checklist with this \`planId\` on each update.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A plan represented as structured entries.`,identifier:`PlanItems`})),T(()=>_({planId:T(()=>I).annotate({description:`The plan ID to update.`}),content:w.annotate({description:`The complete plan as Markdown, not just the text that changed.`}),path:m(x([w.annotate({description:"The absolute path of the file that holds this plan.\n\nOmitted and `null` both mean the plan has no file. A supplied path MUST\nbe absolute. `content` is the plan to display whether or not `path` is set.\nClients can use `path` to open the file."}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A plan represented as Markdown.`,identifier:`PlanMarkdown`})),T(()=>_({planId:T(()=>I).annotate({description:`The plan ID to remove. Clients MUST ignore a removal for an unknown ID.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Removal notice for a plan identified by ID.`,identifier:`PlanRemoved`})),T(()=>_({plan:T(()=>Le).annotate({description:"Replaces the whole plan with this `planId`, even if its `type` changes."}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A content update for a plan identified by ID.`,identifier:`PlanUpdate`}));const Tr=T(()=>_({suggestions:C(Ye).annotate({description:`The suggestions the Client can offer, ordered most likely first.

Required and non-null. An empty list withdraws the suggestions the
Client is offering.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Replaces the session's current list of prompt suggestions.

A prompt suggestion is a prompt the Agent predicts the user will send next.
The Client offers suggestions where the user writes the next prompt. The
list in the most recent update is the current list until the Agent sends
another update. A session starts with an empty list.

Suggestions are not part of session history. Agents SHOULD NOT include
this update when they replay a session.

Agents MUST only send this update when the Client advertised
the \`session.promptSuggestions\` Client capability.`,identifier:`PromptSuggestionsUpdate`})),Er=T(()=>_({method:w.annotate({description:`Method name of the wrapped notification.`}),params:m(p.annotate({expected:`JSON value`,description:`Params of the wrapped notification, forwarded unchanged.

Optional. Omitted and \`null\` are equivalent and mean the wrapped notification has no params.
When present, it MUST be a JSON object or array, as JSON-RPC requires.
The wrapped notification's own \`_meta\` stays inside these params.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`Metadata for the \`proxy/successor\` envelope itself, separate from the wrapped
message's \`_meta\`. It is hop-local: the conductor does not copy it into the message
it unwraps.

The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Parameters of a \`proxy/successor\` notification.

A proxy sends it to forward a message to its successor, and the conductor sends it to
deliver a message from the successor to the proxy. The envelope wraps one notification: \`method\`
and \`params\` are the wrapped notification's method and params.

See the [Proxy Chains RFD](https://agentclientprotocol.com/rfds/proxy-chains).`,identifier:`ProxySuccessorNotification`}));T(()=>_({method:w.annotate({description:`The notification method name.`}),params:m(x([x([T(()=>Er).annotate({title:`ProxySuccessorNotification`,description:`Forwards a notification to or from a proxy's successor.

A proxy sends it to its conductor to forward a notification downstream. The conductor
sends it to the proxy to deliver a notification from the successor.`})]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Notifications exchanged between a conductor and its proxies.`}),l]).annotate({description:`Method-specific notification parameters.`}))}).annotate({description:`A JSON-RPC notification object.`,identifier:`ProxyNotification`}));const Dr=T(()=>_({method:w.annotate({description:`Method name of the wrapped request.`}),params:m(p.annotate({expected:`JSON value`,description:`Params of the wrapped request, forwarded unchanged.

Optional. Omitted and \`null\` are equivalent and mean the wrapped request has no params.
When present, it MUST be a JSON object or array, as JSON-RPC requires.
The wrapped request's own \`_meta\` stays inside these params.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`Metadata for the \`proxy/successor\` envelope itself, separate from the wrapped
message's \`_meta\`. It is hop-local: the conductor does not copy it into the message
it unwraps.

The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Parameters of a \`proxy/successor\` request.

A proxy sends it to forward a message to its successor, and the conductor sends it to
deliver a message from the successor to the proxy. The envelope wraps one request: \`method\`
and \`params\` are the wrapped request's method and params.

The result or error of the wrapped request is returned unchanged, as the same JSON value,
as the result or error of the \`proxy/successor\` request. Errors the conductor returns
itself, for example because the successor has exited, are not wrapped results.

To cancel it, the sender sends \`$/cancel_request\` with the ID of this \`proxy/successor\`
request on the same connection. Cancellation is never forwarded to another hop.

See the [Proxy Chains RFD](https://agentclientprotocol.com/rfds/proxy-chains).`,identifier:`ProxySuccessorRequest`}));T(()=>_({id:T(()=>K).annotate({description:`The request id used to correlate the matching response.`}),method:w.annotate({description:`The method name to invoke.`}),params:m(x([x([T(()=>Cr).annotate({title:`InitializeProxyRequest`,description:"Initializes a component as a proxy.\n\nSent by a conductor to each component that has a successor, instead of `initialize`.\nThe params and response are the same as for `initialize`."}),T(()=>Dr).annotate({title:`ProxySuccessorRequest`,description:`Forwards a request to or from a proxy's successor.

A proxy sends it to its conductor to forward a request downstream. The conductor sends
it to the proxy to deliver a request from the successor. The wrapped request's result
or error is returned unchanged.`})]).annotate({description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Requests exchanged between a conductor and its proxies.

A conductor sends \`proxy/initialize\` and \`proxy/successor\` to a proxy. A proxy sends
\`proxy/successor\` to its conductor.`}),l]).annotate({description:`Method-specific request parameters.`}))}).annotate({description:`A JSON-RPC request object.`,identifier:`ProxyRequest`}));const Or=T(()=>p.annotate({expected:`JSON value`,description:`**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Result of a \`proxy/successor\` request: the wrapped request's result, forwarded unchanged.`,identifier:`ProxySuccessorResponse`}));T(()=>x([_({id:T(()=>K).annotate({description:`The id of the request this response answers.`}),result:x([T(()=>wr).annotate({title:`InitializeProxyResponse`,description:"Successful result returned for a `proxy/initialize` request."}),T(()=>Or).annotate({title:`ProxySuccessorResponse`,description:"Successful result returned for a `proxy/successor` request."})]).annotate({description:`Method-specific response data.`})}).annotate({title:`Result`,description:`A successful JSON-RPC response.`}),_({id:T(()=>K).annotate({description:`The id of the request this response answers.`}),error:T(()=>W).annotate({description:`Method-specific error data.`})}).annotate({title:`Error`,description:`A failed JSON-RPC response.`})]).annotate({description:`A JSON-RPC response object.`,identifier:`ProxyResponse`})),T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l]))}).annotate({description:`Foreground work is blocked on user action.`,identifier:`RequiresActionStateUpdate`})),T(()=>_({annotations:m(x([O,l]).annotate({description:`Optional annotations that help clients decide how to display or route this content.`})),description:m(x([w.annotate({description:`Optional human-readable details shown with this protocol object.`}),l])),mimeType:m(x([w.annotate({description:`MIME type describing the encoded media payload.`}),l])),name:w.annotate({description:`Human-readable name shown for this protocol object.`}),size:m(x([c.annotate({description:`Optional size of the linked resource in bytes, if known.`,format:`int64`}).check(S().annotate({expected:`an integer`})),l])),title:m(x([w.annotate({description:`Optional display title for end-user UI.`}),l])),uri:w.annotate({description:`URI associated with this resource or media payload.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A resource that the server is capable of reading, included in a prompt or tool call result.`,identifier:`ResourceLink`})),T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l]))}).annotate({description:`Foreground work is in progress.`,identifier:`RunningStateUpdate`})),T(()=>_({optionId:T(()=>mt).annotate({description:`The ID of the option the user selected.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`The user selected one of the provided options.`,identifier:`SelectedPermissionOutcome`})),T(()=>_({currentValue:v.annotate({description:`The current value of the boolean option.`})}).annotate({description:`A boolean on/off toggle session configuration option payload.`,identifier:`SessionConfigBoolean`})),T(()=>_({currentValue:T(()=>z).annotate({description:`The currently selected value.`}),options:T(()=>Ge).annotate({description:`The set of selectable options.`})}).annotate({description:`A single-value selector (dropdown) session configuration option payload.`,identifier:`SessionConfigSelect`})),T(()=>_({title:m(x([w.annotate({description:`Human-readable title for the session. Set to null to clear.`}),l])),updatedAt:m(x([w.annotate({description:`ISO 8601 timestamp of last activity. Set to null to clear.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Update to session metadata. All fields are optional to support partial updates.

Agents send this notification to update session information like title or custom metadata.
Clients can use it to keep session titles and state current.`,identifier:`SessionInfoUpdate`})),T(()=>_({messageId:T(()=>A).annotate({description:`Identifier of this message within the enclosing session's transcript.`}),senderSessionId:m(x([D,l]).annotate({description:`The sending session.

Omitted leaves the stored value unchanged. \`null\` clears it. A value replaces it.`})),recipientSessionId:m(x([D,l]).annotate({description:`The receiving session.

Omitted leaves the stored value unchanged. \`null\` clears it. A value replaces it.`})),senderMessageId:m(x([A,l]).annotate({description:`On an incoming view, the \`messageId\` of the same message's outgoing view in the
sender's transcript.

Omitted leaves the stored value unchanged. \`null\` clears it. A value replaces it. It can arrive
after the message starts streaming.`})),recipientMessageId:m(x([A,l]).annotate({description:`On an outgoing view, the \`messageId\` of the same message's incoming view in the
recipient's transcript.

Omitted leaves the stored value unchanged. \`null\` clears it. A value replaces it. It can arrive
after the message starts streaming.`})),content:m(x([C(k).annotate({description:"Omitted leaves content unchanged. `null` or `[]` clears it.\nA non-empty array replaces all content."}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:"Omitted leaves metadata unchanged. `null` removes it.\n\nImplementations MUST NOT make assumptions about values in `_meta`."}),l]))}).annotate({description:`An upsert for an inter-session message.`,identifier:`SessionMessage`})),T(()=>_({messageId:T(()=>A).annotate({description:`Identifier of this message within the enclosing session's transcript.`}),content:T(()=>k).annotate({description:`A single content block appended to the message.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:"Optional and nullable chunk-scoped metadata. Omitted or `null` means none.\n\nImplementations MUST NOT make assumptions about values in `_meta`."}),l]))}).annotate({description:`A streamed content block of an inter-session message.

A chunk carries only content. The message's participants and references come from
\`session_message\` upserts, which can arrive before, between, or after its chunks.`,identifier:`SessionMessageChunk`})),T(()=>_({sessionId:T(()=>D).annotate({description:`The referenced session.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`A display-only reference to another session that this tool call operates on,
such as a subagent it created, delegated to, or is waiting on.

The referenced session must already be known to the Client through ordinary
session setup or a \`subagent_update\` announcement. The reference does not
establish ownership, grant any Client-initiated controls, or report that the
referenced session received or finished any work.`,identifier:`SessionReference`})),T(()=>_({enum:C(w).annotate({description:`Allowed enum values.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`String item schema for multi-select enum properties.`,identifier:`StringMultiSelectItems`})),T(()=>_({title:m(x([w.annotate({description:`Optional title for the property.

Optional. Omitted and \`null\` are equivalent and mean no title is provided.`}),l])),description:m(x([w.annotate({description:`Human-readable description.

Optional. Omitted and \`null\` are equivalent and mean no description is provided.`}),l])),minLength:m(x([c.annotate({description:`Minimum string length.

Optional. Omitted and \`null\` are equivalent and mean there is no minimum length constraint.`,format:`uint32`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),l])),maxLength:m(x([c.annotate({description:`Maximum string length.

Optional. Omitted and \`null\` are equivalent and mean there is no maximum length constraint.`,format:`uint32`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),l])),pattern:m(x([w.annotate({description:`Pattern the string must match.

Optional. Omitted and \`null\` are equivalent and mean there is no pattern constraint.`}),l])),format:m(x([Tt,l]).annotate({description:`String format.

Optional. Omitted and \`null\` are equivalent and mean there is no format constraint.`})),default:m(x([w.annotate({description:`Default value.

Optional. Omitted and \`null\` are equivalent and mean no default value is provided.`}),l])),enum:m(x([C(w).annotate({description:"Enum values for untitled single-select enums.\nOptional. Omitted and `null` are equivalent and mean no untitled single-select choices are\ndeclared by `enum`."}),l])),oneOf:m(x([C(Et).annotate({description:"Titled enum options for titled single-select enums.\nOptional. Omitted and `null` are equivalent and mean no titled single-select choices are\ndeclared by `oneOf`."}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:'Schema for string properties in an elicitation form.\n\nWhen `enum` or `oneOf` is set, this represents a single-select enum\nwith `"type": "string"`.',identifier:`StringPropertySchema`})),T(()=>_({sessionId:T(()=>D).annotate({description:`The opaque session ID identifying the child in all ACP messages.`}),title:m(x([w.annotate({description:`The parent's human-readable display title for this child. It need not be unique.

Omitted means unchanged. \`null\` clears it. If unset, the Client chooses
a fallback presentation.`}),l])),description:m(x([w.annotate({description:`The parent's human-readable description of the child's role or purpose.

Omitted means unchanged. \`null\` clears it. If unset, the Client chooses
a fallback presentation. This is current display metadata, not the
history of instructions sent to the child.`}),l])),capabilities:m(x([tt,l]).annotate({description:`Client-initiated session mutations permitted for this subagent session.

Omitted means unchanged. \`null\` clears the capability set and disables
child mutations. If never supplied, no session mutations are permitted.
Read-only operations retain their normal protocol semantics and capability
requirements. A concrete object replaces the whole capability set.`})),state:m(x([rt,l]).annotate({description:`Current state snapshot for the child session.

Omitted means unchanged. \`null\` clears the current activity without
asserting idle or sending an \`unknown\` snapshot. A concrete state
replaces the previous state object wholesale. If never supplied, the
current activity is unset/unconfirmed.`})),cwd:m(x([w.annotate({description:`The child's working directory. Must be an absolute path.

Optional and nullable. Omitted means unchanged. \`null\` clears the
reported value. While unset, the child inherits its immediate parent's
effective working directory. Clients use this value for the child's
root set and as the default terminal working directory.`}),l])),additionalDirectories:m(x([C(w).annotate({description:`Additional workspace roots for the child. Each path MUST be absolute.

Optional and nullable. Omitted means unchanged. \`null\` clears the
reported value. While unset, the child inherits its immediate parent's
effective additional directories, independently of \`cwd\`. A concrete
array replaces the whole list. \`[]\` reports no additional directories.
Clients use these values for the child's root set.`}),l])),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)
Omitted means unchanged. \`null\` removes the metadata.`}),l]))}).annotate({description:`Notification that the enclosing parent session created and owns a child session.

Later updates modify the existing association's metadata, not its ownership.

Sent on the immediate parent session. The first update for an unknown
\`sessionId\` announces the child and MUST be sent
before any live child traffic or live message naming the child as sender
or recipient. Parents may message and reuse an announced child across
multiple operations.
Child events are delivered automatically on the same connection. No child
load, resume, or subscription is needed.

Only the subagent session ID is required. Omitted patch fields keep their
previous values. \`null\` clears them. Clearing capabilities disables child
mutations. Clearing state leaves current activity unset/unconfirmed: it does
not imply idle, stop work, or create an \`unknown\` state snapshot. A concrete
state replaces the entire previous state object, not the session.
The title and description provide the parent's display metadata for the
child. They do not replace the content of individual messages or operations.
\`cwd\` and \`additionalDirectories\` report where the Agent placed the child.
While unset, each inherits the immediate parent's effective value.`,identifier:`SubagentUpdate`})),T(()=>_({terminalId:T(()=>M).annotate({description:`Identifier of the terminal instance to embed in the content stream.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Embed a terminal created with \`terminal/create\` by its id.

The terminal MUST be added before calling \`terminal/release\`.

See protocol docs: [Terminal](https://agentclientprotocol.com/protocol/v1/draft/terminals)`,identifier:`Terminal`})),T(()=>_({annotations:m(x([O,l]).annotate({description:`Optional annotations that help clients decide how to display or route this content.`})),text:w.annotate({description:`Text payload carried by this content block.`}),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Text provided to or from an LLM.`,identifier:`TextContent`})),T(()=>_({toolCallId:T(()=>j).annotate({description:`Unique identifier for this tool call within the session.`}),title:w.annotate({description:`Human-readable title describing what the tool is doing.`}),name:m(x([w.annotate({description:`Programmatic name of the tool being invoked.

This field is optional. Omitting it or sending \`null\` both mean that no
tool name is available.`}),l])),kind:m(T(()=>Ne).annotate({description:`The category of tool being invoked.
Helps clients choose appropriate icons and UI treatment.`})),status:m(T(()=>Pe).annotate({description:`Current execution status of the tool call.`})),content:m(C(N).annotate({description:`Content produced by the tool call.`})),locations:m(C(P).annotate({description:`File locations affected by this tool call.
Enables "follow-along" features in clients.`})),rawInput:m(p.annotate({expected:`JSON value`,description:`Raw input parameters sent to the tool.`})),rawOutput:m(p.annotate({expected:`JSON value`,description:`Raw output returned by the tool.`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Represents a tool call that the language model has requested.

Tool calls are actions that the agent executes on behalf of the language model,
such as reading files, executing code, or fetching data from external sources.

See protocol docs: [Tool Calls](https://agentclientprotocol.com/protocol/v1/draft/tool-calls)`,identifier:`ToolCall`})),T(()=>_({_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP for additional metadata.
Implementations MUST NOT make assumptions about values at these keys.
Optional. Omitted and \`null\` mean no metadata for this state snapshot.`}),l]))}).annotate({description:`The Agent cannot currently determine foreground activity.

Report this when activity becomes unobservable, not merely because the child
has been quiet. The Client MUST stop presenting the previous state as confirmed
current activity, but may retain it as last known. A later state replaces this
snapshot normally.

This is not a task outcome or session closure. It does not cancel work, resolve
pending requests, or revoke capabilities. If a control is no longer available,
the Agent updates the capabilities explicitly. Unfinished tool calls and
terminals stay as last reported. The Agent does not invent a final status
for them, and Clients do not present them as confirmed live activity.`,identifier:`UnknownStateUpdate`})),T(()=>_({used:c.annotate({description:`Tokens currently in context.`,format:`uint64`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),size:c.annotate({description:`Total context window size in tokens.`,format:`uint64`}).check(S().annotate({expected:`an integer`})).check(y(0).annotate({expected:`a value greater than or equal to 0`})),cost:m(x([Ke,l]).annotate({description:`Cumulative session cost (optional).`})),_meta:m(x([h(w,p.annotate({expected:`JSON value`})).annotate({description:`The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v1/draft/extensibility)`}),l]))}).annotate({description:`Context window and cost update for a session.`,identifier:`UsageUpdate`}));const kr=m(a(h(w,p))),Ar=_({modelId:w,name:w,description:m(a(w)),_meta:kr}),jr=_({currentModelId:w,availableModels:C(Ar),_meta:kr}),Mr=_({sessionId:w,modelId:w,_meta:kr}),Nr=_({_meta:kr});function unknownRecord(e){return typeof e==`object`&&e&&!Array.isArray(e)?e:void 0}function resolveAcpPermissionPath(e,n){if(e.trim().length!==0){if(t.isAbsolute(e))return e;if(n!==null&&n.trim().length!==0)return`${n}${n.endsWith(t.sep)?``:t.sep}${e}`}}function acpPathIsWithinRoot(e,n){let r=t.relative(n,e);return r===``||r!==`..`&&!r.startsWith(`..${t.sep}`)&&!t.isAbsolute(r)}function acpCanonicalPathForContainment(n){let r=n,i=[];for(;;){try{return t.resolve(e.realpathSync.native(r),...i)}catch(e){if(e?.code!==`ENOENT`)return}try{e.lstatSync(r);return}catch(e){if(e?.code!==`ENOENT`)return}let n=t.dirname(r);if(n===r)return;i.unshift(t.basename(r)),r=n}}function acpCheckablePath(e){if(!(typeof e!=`string`||e.trim().length===0||e.includes(`\0`))&&(t.isAbsolute(e)||!(e.startsWith(`~`)||/^[A-Za-z][A-Za-z0-9+.-]*:/.test(e))&&!(t.sep===`/`&&e.includes(`\\`))))return e}function mergeAcpChangedPaths(e,t){if(e===`unknown`||t===`unknown`)return`unknown`;if(e===void 0||e.length===0)return t??[];if(t===void 0||t.length===0)return e;let n=[.../* @__PURE__ */ new Set([...e,...t])];return n.length>256?`unknown`:n}const Pr=[`path`,`filePath`,`file_path`];function acpChangedPathsOfToolCall(e){let t=/* @__PURE__ */ new Set,n=!0,requirePath=e=>{let r=acpCheckablePath(e);r===void 0?n=!1:t.add(r)},{locations:r,content:i,rawInput:a}=e;if(Array.isArray(r))for(let e of r)requirePath(unknownRecord(e)?.path);else r!=null&&(n=!1);if(Array.isArray(i))for(let e of i){let t=unknownRecord(e);if(t?.type!==`content`&&t?.type!==`terminal`){if(t?.type!==`diff`)n=!1;else if(t.changes===void 0||t.changes===null)requirePath(t.path);else if(!Array.isArray(t.changes))n=!1;else{t.path!==void 0&&t.path!==null&&requirePath(t.path);for(let e of t.changes){let t=unknownRecord(e);switch(t?.operation){case`move`:requirePath(t.oldPath),requirePath(t.path);break;case`add`:case`delete`:case`modify`:case`copy`:requirePath(t.path);break;default:n=!1}}}}}else i!=null&&(n=!1);let o=unknownRecord(a);if(o!==void 0)for(let e of Pr){let t=o[e];t!=null&&requirePath(t)}return n&&t.size<=256?[...t]:`unknown`}function acpPolicyRequiresApproval(e){return e.approvalPolicy===void 0?e.runtimeMode===`approval-required`:e.approvalPolicy!==`never`}function isAcpReadKind(e){return e===`read`||e===`search`||e===`think`}function acpReadDisposition(e){switch(unknownRecord(e.sandboxPolicy)?.type){case void 0:case`readOnly`:case`workspaceWrite`:case`dangerFullAccess`:case`externalSandbox`:return`allow`;default:return`deny`}}function acpMutationStaysInWorkspace(e,t,n){if(n===`unknown`||n.length===0)return!1;let r=typeof e.cwd==`string`&&e.cwd.trim().length>0?resolveAcpPermissionPath(e.cwd,process.cwd())??null:null,i=[];if(r!==null){let e=acpCanonicalPathForContainment(r);e!==void 0&&i.push(e)}let a=[...Array.isArray(t.writableRoots)?t.writableRoots:[],...e.workspace?.extraRoots??[]];for(let e of a){if(typeof e!=`string`)continue;let t=resolveAcpPermissionPath(e,r);if(t===void 0)continue;let n=acpCanonicalPathForContainment(t);n!==void 0&&i.push(n)}if(i.length===0)return!1;for(let e of n){let t=resolveAcpPermissionPath(e,r),n=t===void 0?void 0:acpCanonicalPathForContainment(t);if(n===void 0||!i.some(e=>acpPathIsWithinRoot(n,e)))return!1}return!0}function acpOperationDisposition(e,t){let n=t.kind??`other`;if(isAcpReadKind(n))return acpReadDisposition(e);if(acpPolicyRequiresApproval(e))return`ask`;let r=unknownRecord(e.sandboxPolicy);switch(r?.type){case`readOnly`:return`deny`;case`workspaceWrite`:return isAcpMutationKind(n)&&acpMutationStaysInWorkspace(e,r??{},t.changedPaths)?`allow`:`deny`;case`dangerFullAccess`:case`externalSandbox`:return`allow`;case void 0:return e.runtimeMode===`approval-required`?`deny`:e.runtimeMode===`auto-accept-edits`&&e.approvalPolicy===void 0?isAcpMutationKind(n)&&acpMutationStaysInWorkspace(e,{},t.changedPaths)?`allow`:`ask`:`allow`;default:return`deny`}}function isAcpMutationKind(e){return e===`edit`||e===`delete`||e===`move`}function acpPermissionDisposition(e,t){return acpOperationDisposition(e,{kind:t.subject?.type===`command`?`execute`:t.toolCall.kind,changedPaths:acpChangedPathsOfToolCall(t.toolCall)})}function acpMcpToolApprovalElicitationDisposition(e,t,n){if(!(t.mode!==`form`||unknownRecord(t._meta)?.codex_approval_kind!==`mcp_tool_call`&&n?.startsWith(`mcp_tool_call_approval_`)!==!0))return acpPolicyRequiresApproval(e)?`ask`:`allow`}function acpClientExecuteDisposition(e){return acpOperationDisposition(e,{kind:`execute`,changedPaths:[]})}function makeAcpClientPolicyGrants(){let e=!1,t=null;return{recordApproval:n=>{n.toolKind===`execute`&&(n.scope===`session`?e=!0:t=n.turnKey)},allowsExecute:n=>e||n!==null&&t===n}}function isRecord(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}const Fr=s(X),Ir=327680,Lr=262144;function decodeBase64TerminalFrame(e){if(e.length>22369624)return;let t=e.endsWith(`==`)?2:+!!e.endsWith(`=`),n=e.length-t;if(e.length%4==1||t>0&&e.length%4!=0||t===1&&n%4!=3||t===2&&n%4!=2||/[^A-Za-z0-9+/]/.test(e.slice(0,n)))return;let r=Buffer.from(e,`base64`);return r.byteLength<=16777216?r:void 0}function trailingIncompleteUtf8Start(e){if(e.length===0)return e.length;let t=e.length-1;for(;t>=0&&(e[t]&192)==128;)--t;if(t<0)return e.length;let n=e[t],r=n>=194&&n<=223?2:n>=224&&n<=239?3:n>=240&&n<=244?4:1;return e.length-t<r?t:e.length}function decodeTerminalOutputChunk(e,t){let n=decodeBase64TerminalFrame(t);if(n===void 0)return;let r=Buffer.concat([...e===void 0?[]:[Buffer.from(e)],n]),i=trailingIncompleteUtf8Start(r),a=r.subarray(0,i).toString(`utf8`);return i===r.length?{text:a}:{text:a,pendingOutputBytes:Uint8Array.from(r.subarray(i))}}function appendTerminalOutput(e,t,n){let r=`${e}${n}`,i=t+Buffer.byteLength(n,`utf8`),a=i-1310720;if(a<=0)return{output:r,outputBytes:i};if(i===r.length){let e=a+Lr;return{output:r.slice(e),outputBytes:i-e}}let o=0,s=0;for(;s<a+Lr;){let e=r.codePointAt(o);s+=e<128?1:e<2048?2:e<65536?3:4,o+=e<65536?1:2}return{output:r.slice(o),outputBytes:i-s}}function applyAcpAgentTerminalUpdate(e,t){let n=e??{output:``,outputBytes:0};if(t.sessionUpdate===`terminal_output_chunk`){let e=decodeTerminalOutputChunk(n.pendingOutputBytes,t.data);if(e===void 0)return n;let{pendingOutputBytes:r,...i}=n;return{...i,...appendTerminalOutput(n.output,n.outputBytes,e.text),...e.pendingOutputBytes===void 0?{}:{pendingOutputBytes:e.pendingOutputBytes}}}let r=n;if(t.command===null){let{command:e,...t}=r;r=t}else t.command!==void 0&&(r={...r,command:t.command});if(t.cwd===null){let{cwd:e,...t}=r;r=t}else t.cwd!==void 0&&(r={...r,cwd:t.cwd});if(t.output!==void 0){let e=t.output===null?{text:``}:decodeTerminalOutputChunk(void 0,t.output.data);if(e!==void 0){let{pendingOutputBytes:t,...n}=r;r={...n,...appendTerminalOutput(``,0,e.text),...e.pendingOutputBytes===void 0?{}:{pendingOutputBytes:e.pendingOutputBytes}}}}if(t.exitStatus===null){let{exitStatus:e,...t}=r;r=t}else if(t.exitStatus!==void 0){let e=r.pendingOutputBytes===void 0?``:Buffer.from(r.pendingOutputBytes).toString(`utf8`),{pendingOutputBytes:n,...i}=r;r={...i,...appendTerminalOutput(r.output,r.outputBytes,e),exitStatus:t.exitStatus}}return r}const boundedContentMetadata=(e,t)=>e?.trim().slice(0,t)??``,boundedContentText=e=>e.slice(0,65536),boundedContentUri=e=>{let t=boundedContentMetadata(e,4096);return t.toLowerCase().startsWith(`data:`)?``:t};function acpContentBlockDisplayText(e){switch(e.type){case`text`:return boundedContentText(e.text);case`resource_link`:{let t=boundedContentMetadata(e.title,512)||boundedContentMetadata(e.name,512)||`resource`,n=boundedContentMetadata(e.description,2048),r=boundedContentUri(e.uri);return`${n?`${t}: ${n}`:t}${r?`\n${r}`:``}`}case`resource`:{if(`text`in e.resource)return boundedContentText(e.resource.text);let t=boundedContentMetadata(e.resource.mimeType,256),n=boundedContentUri(e.resource.uri);return`[ACP binary resource${t?` (${t})`:``}${n?`: ${n}`:``}]`}case`image`:{let t=boundedContentMetadata(e.mimeType,256)||`unknown type`,n=boundedContentUri(e.uri);return`[ACP image (${t})${n?`: ${n}`:``}]`}case`audio`:return`[ACP audio (${boundedContentMetadata(e.mimeType,256)||`unknown type`})]`;case`_t3_unknown`:return`[Unsupported ACP content: ${boundedContentMetadata(e.originalType,128)||`unknown`}]`}}function sanitizeAcpToolCallContent(e){return e.map(e=>{switch(e.type){case`content`:return{type:`content`,content:{type:`text`,text:acpContentBlockDisplayText(e.content)??``}};case`diff`:return`changes`in e?{type:`diff`,changes:e.changes,...e.patch===void 0?{}:{patch:e.patch}}:{type:`diff`,path:e.path,...e.oldText===void 0?{}:{oldText:e.oldText},newText:e.newText};case`terminal`:return{type:`terminal`,terminalId:e.terminalId};case`_t3_unknown`:return{type:`_t3_unknown`,originalType:boundedContentMetadata(e.originalType,128)||`unknown`,raw:null}}})}function findModelConfigOption(e){return e?.find(e=>e.category===`model`&&e.type===`select`&&e.id.trim().length>0)}function extractModelConfigId(e){return findModelConfigOption(e.configOptions)?.id.trim()}function findSessionConfigOption(e,t){if(!e)return;let n=t.trim();if(n)return e.find(e=>e.id.trim()===n)}function collectSessionConfigOptionValues(e){return e.type===`select`?e.options.flatMap(e=>`value`in e?[e.value]:e.options.map(e=>e.value)):[]}function normalizePlanStepStatus(e){switch(e){case`completed`:return`completed`;case`cancelled`:return`cancelled`;case`in_progress`:case`inProgress`:return`inProgress`;default:return`pending`}}function normalizeToolCallStatus(e,t){switch(e){case`pending`:return`pending`;case`in_progress`:case`inProgress`:return`inProgress`;case`completed`:return`completed`;case`failed`:case`cancelled`:return`failed`;default:return t}}function normalizeCommandValue(e,t=!1){if(typeof e==`string`&&e.trim().length>0)return t?e:e.trim();if(!Array.isArray(e))return;let n=[];for(let r of e)if(typeof r==`string`){let e=r.trim();e.length>0&&n.push(t?r:e)}return n.length>0?n.join(` `):void 0}function extractCommandFromTitle(e,t=!1){if(!e)return;let n=/`([^`]+)`/.exec(e)?.[1];if(n?.trim())return t?n:n.trim()}function extractToolCallCommand(e,t,n,r=!1){if(isRecord(e)){let t=normalizeCommandValue(e.command,r);if(t)return t;let n=typeof e.executable==`string`?e.executable.trim():``,i=normalizeCommandValue(e.args,r);if(n&&i)return`${n} ${i}`;if(n)return n}if(n===`execute`)return extractCommandFromTitle(t,r)}function filePathFromToolValue(e){if(typeof e==`string`)return e.trim().length>0?e:void 0}function locationsFromToolCallInput(e){if(e.locations===null||e.locations?.length===0)return[];let t=[],n=/* @__PURE__ */ new Set,pushLocation=e=>{let r=filePathFromToolValue(e.path);r&&!n.has(r)&&(n.add(r),t.push({...e,path:r}))},pushPath=e=>{let r=filePathFromToolValue(e);r&&!n.has(r)&&(n.add(r),t.push({path:r}))};if(e.locations)for(let t of e.locations)pushLocation(t);if(e.content)for(let t of e.content)t.type===`diff`&&`path`in t&&pushPath(t.path);return isRecord(e.rawInput)&&(pushPath(e.rawInput.path),pushPath(e.rawInput.filePath),pushPath(e.rawInput.file_path)),isRecord(e.rawOutput)&&(pushPath(e.rawOutput.path),pushPath(e.rawOutput.filePath),pushPath(e.rawOutput.file_path)),t.length>0?t:void 0}const Rr=8e3,zr=`[Earlier output truncated]

`;function retainedToolCallOutputTail(e){if(!(e.length<=Rr||e.startsWith(zr)&&e.length<=8028))return e.slice(-8e3).replace(/^[\uDC00-\uDFFF]/u,``)}function boundToolCallOutputText(e){let t=retainedToolCallOutputTail(e);return t===void 0?e:`${zr}${t}`}const Br=[`content`,`stdout`,`stderr`,`output`];function boundToolCallRawOutput(e){if(!isRecord(e))return e;let t=!1,n={...e};for(let r of Br){let i=e[r];typeof i==`string`&&i.length>Rr&&(n[r]=boundToolCallOutputText(i),t=!0)}return t?n:e}function toolCallContentText(e){if(e.type===`content`&&e.content.type===`text`)return e.content.text}function boundToolCallContentEntries(e){let t=!1,n=e.map(e=>{let n=toolCallContentText(e);if(n===void 0||n.length<=Rr)return e;t=!0;let r=n.trim();return{type:`content`,content:{type:`text`,text:boundToolCallOutputText(r.length>0?r:n)}}});return t?n:e}function extractTextContentFromToolCallContent(e){if(!e)return{text:void 0,content:void 0};let t=[];for(let n of e){let e=toolCallContentText(n)?.trim();e&&t.push(e)}if(t.length===0)return{text:void 0,content:boundToolCallContentEntries(e)};let n=t.join(`
`),r=retainedToolCallOutputTail(n);return r===void 0?{text:n,content:boundToolCallContentEntries(e)}:{text:`${zr}${r}`,content:distributeRetainedTailAcrossContent(e,r)}}function distributeRetainedTailAcrossContent(e,t){let n=Array.from({length:e.length}),r=0,i=!1;for(let[t,a]of e.entries()){let e=toolCallContentText(a)?.trim();if(!e)continue;i&&(r+=1),i=!0;let o=r,s=r+e.length;n[t]={start:o,end:s,text:e},r=s}let a=Math.max(0,r-t.length),o=!0;return e.flatMap((e,t)=>{if(toolCallContentText(e)===void 0)return[e];let i=n[t];if(i===void 0)return[];let s=Math.max(i.start,a),c=Math.min(i.end,r);if(c<=s)return[];let l=i.text.slice(s-i.start,c-i.start);return o&&=(l=`${zr}${l}`,!1),[{type:`content`,content:{type:`text`,text:l}}]})}function normalizeToolKind(e){return typeof e==`string`&&e.trim().length>0?e.trim():void 0}function canonicalItemTypeFromAcpToolKind(e){switch(e){case`read`:return`dynamic_tool_call`;case`execute`:return`command_execution`;case`edit`:case`delete`:case`move`:return`file_change`;case`search`:case`fetch`:return`web_search`;default:return`dynamic_tool_call`}}const Vr=`Tool`;function makeToolCallState(e,t){let n=e.toolCallId.trim();if(!n)return;let r=e.title?.trim()||void 0,i=normalizeToolKind(e.kind),a=extractToolCallCommand(e.rawInput,r,i),o=extractTextContentFromToolCallContent(e.content),s=o.text,c=r&&r.toLowerCase()!==`terminal`&&r.toLowerCase()!==`tool call`?r:void 0,l={toolCallId:n},u={name:e.name,title:e.title,kind:e.kind,status:e.status,content:e.content,rawInput:e.rawInput,meta:e._meta};for(let[e,t]of Object.entries(u))t===null&&(l[e]=null);e.name!=null&&(l.name=e.name),i&&(l.kind=i),r&&(l.title=r),a&&(l.command=a),e.rawInput!==void 0&&(l.rawInput=e.rawInput),isRecord(e._meta)&&(l.meta=e._meta),e.rawOutput!==void 0&&(l.rawOutput=boundToolCallRawOutput(e.rawOutput)),e.content!=null&&(l.content=sanitizeAcpToolCallContent(o.content??e.content));let d=locationsFromToolCallInput(e);d!==void 0&&(l.locations=d),isRecord(e._meta)&&(l.meta=e._meta);let f=a??c??s,p=r!==void 0||i!==void 0||a!==void 0||c!==void 0||s!==void 0?oe({itemType:canonicalItemTypeFromAcpToolKind(i),title:r,detail:f,data:l,fallbackSummary:r??Vr}):void 0,m=r===void 0&&p?.summary===Vr?void 0:p?.summary,h=normalizeToolCallStatus(e.status,t?.fallbackStatus);return{toolCallId:n,...i?{kind:i}:{},...m?{title:m}:{},...h?{status:h}:{},...a?{command:a}:{},...p?.detail?{detail:p.detail}:{},data:l,...changedPathsField(acpChangedPathsOfToolCall(e))}}function changedPathsField(e){return e===`unknown`||e.length>0?{changedPaths:e}:{}}function parseTypedToolCallState(e,t){return makeToolCallState({toolCallId:e.toolCallId,name:e.name,title:e.title,kind:e.kind,status:e.status,rawInput:e.rawInput,rawOutput:e.rawOutput,content:e.content,locations:e.locations,_meta:e._meta},t)}function mergeToolCallState(e,t){let n=t.kind??(typeof t.data.kind==`string`?t.data.kind:void 0),r=t.data.kind===null?n:n??e?.kind,i=t.data.title===null?t.title:t.title??e?.title,a=t.data.status===null?t.status:t.status??e?.status,o=t.command??e?.command,s=t.detail??e?.detail,c=t.data.rawInput===null||t.data.rawInput!==void 0&&!isEmptyRecord(t.data.rawInput)?t.approvalCommand:t.approvalCommand??e?.approvalCommand,l=ae(e?.data,t.data)??t.data;return{toolCallId:t.toolCallId,...r?{kind:r}:{},...i?{title:i}:{},...a?{status:a}:{},...o?{command:o}:{},...s?{detail:s}:{},...c?{approvalCommand:c}:{},data:l,...changedPathsField(mergeAcpChangedPaths(e?.changedPaths,t.changedPaths))}}function toolCallOutputUnchanged(e,t){return e.data.content===t.data.content&&e.data.rawOutput===t.data.rawOutput}function toolCallProgressLength(e){let t=0,n=e.data.content;if(Array.isArray(n))for(let e of n){if(!isRecord(e))continue;let n=toolCallContentText(e);n&&(t+=n.length)}let r=0,i=e.data.rawOutput;if(isRecord(i))for(let e of Br){let t=i[e];typeof t==`string`&&(r+=t.length)}return Math.max(e.detail?.length??0,t,r)}function toolCallContentTexts(e){let t=e.data.content;return Array.isArray(t)?t.map(e=>isRecord(e)?toolCallContentText(e)??``:``).join(`\0`):``}function toolCallLocationsChanged(e,t){let n=e.data.locations,r=t.data.locations;return n!==r&&JSON.stringify(n)!==JSON.stringify(r)}function toolCallVisibleOutputChanged(e,t){return e.detail!==t.detail||toolCallLocationsChanged(e,t)||toolCallContentTexts(e)!==toolCallContentTexts(t)||JSON.stringify(e.data.rawOutput)!==JSON.stringify(t.data.rawOutput)}function decideToolCallUpdateEmission(e){let{previous:t,next:n,lastEmittedDetailLength:r,skippedSinceEmit:i}=e;if(n.status===`completed`||n.status===`failed`||t===void 0||t.title!==n.title||t.status!==n.status||toolCallLocationsChanged(t,n))return{emit:!0,skippedSinceEmit:0};if(t.detail===n.detail&&toolCallOutputUnchanged(t,n))return{emit:!1,skippedSinceEmit:i};let a=toolCallProgressLength(n);return r===void 0||Math.abs(a-r)>=256||i+1>=10?{emit:!0,skippedSinceEmit:0}:{emit:!1,skippedSinceEmit:i+1}}const Hr=/(?:^|[\s"'=])acp-mcp-call[\s"']+([A-Za-z0-9_.-]+)(?:\s+(.+?))?\s*$/u;function acpMcpFallbackInput(e){if(e===void 0)return;let t=e.trim(),n=[t,...t.startsWith(`'`)&&t.endsWith(`'`)?[t.slice(1,-1)]:[]];for(let e of n)try{let t=JSON.parse(e),n=typeof t==`string`?JSON.parse(t):t;if(isRecord(n))return n}catch{}}const Ur=/^(?:@|mcp[-_]{1,2})?t3[-_ ]?code[-_.:/ ]{1,3}(?<tool>[A-Za-z0-9][A-Za-z0-9_.-]*)(?::.*)?$/i,Wr=/^\s*(?<program>mcp__[A-Za-z0-9_.-]+)(?<args>(?:\s[\s\S]*)?)$/,Gr=/^(?<tool>[A-Za-z0-9][A-Za-z0-9_.-]*?)(?: \(t3[-_ ]?code MCP Server\)(?::|$)|[-_.]t3[-_ ]?code$)/i,Kr=/^(?<tool>[A-Za-z0-9_]+)(?::\s*\{|$)/,qr=/^Run(?:ning)? (?<name>[^\s?]+)\??$/,$=`tool_call`;function unwrapT3ToolCallProxy(e,t){if(!/^t3[-_ ]?code$/i.test(e.server)||e.tool!==$)return e;let n=typeof t?.name==`string`?t:isRecord(t?.arguments)?t.arguments:isRecord(t?.tool_input)?t.tool_input:void 0,r=typeof n?.name==`string`?n.name.trim():``;return r.length===0||r===$||r===`tool_search`?e:{server:`t3-code`,tool:r,input:isRecord(n?.arguments)?n.arguments:{}}}function extractMcpToolCallIdentity(e,t){let n=isRecord(e.data.rawInput)?e.data.rawInput:void 0,r=isRecord(e.data.meta)?e.data.meta:void 0,i=typeof n?.server==`string`?n.server.trim():``,a=typeof n?.tool==`string`?n.tool.trim():``;if(r?.is_mcp_tool_call===!0&&i.length>0&&a.length>0)return unwrapT3ToolCallProxy({server:i,tool:a},n);let o=typeof n?.ServerName==`string`?n.ServerName.trim():``,s=typeof n?.ToolName==`string`?n.ToolName.trim():``;if(o.length>0&&s.length>0){let e=isRecord(n?.Arguments)?n.Arguments:void 0;return unwrapT3ToolCallProxy({server:o,tool:s,...e===void 0?{}:{input:e}},e)}let c=isRecord(r?.kiro)?r.kiro.serverName:void 0,l=typeof n?.tool_id==`string`?n.tool_id.trim():``;if(typeof c==`string`&&c.length>0&&l.startsWith(`${c}::`)&&l.length>c.length+2)return{server:c,tool:l.slice(c.length+2)};let u=isRecord(r?.claudeCode)?r.claudeCode:void 0,d=isRecord(r?.goose)&&isRecord(r.goose.toolCall)?r.goose.toolCall:void 0,f=typeof r?.serverId==`string`?r.serverId.trim():``,p=typeof r?.toolName==`string`?r.toolName.trim():``;if(/^t3[-_ ]?code$/i.test(f)&&p.length>0){if(p===$||p.endsWith(`_${$}`)||p.endsWith(`.${$}`))return unwrapT3ToolCallProxy({server:`t3-code`,tool:$},n);for(let e of E){let t=p.length-e.length-1;if(p===e||p.endsWith(e)&&t>=0&&!/[A-Za-z0-9]/.test(p.charAt(t)))return{server:`t3-code`,tool:e}}}let m=typeof d?.extensionName==`string`?d.extensionName.trim():``;if(f.length>0&&!/^t3[-_ ]?code$/i.test(f)||m.length>0&&!/^t3[-_ ]?code$/i.test(m)){if(f.length===0||p.length===0)return;let e=[`mcp__${f}__`,`mcp::${f}::`].find(e=>p.startsWith(e)),t=e===void 0?p:p.slice(e.length);return t?{server:f,tool:t}:void 0}let h=typeof n?.path==`string`?n.path:``;if(h.startsWith(`xd://`)&&typeof n?.content==`string`){let e=Ur.exec(h.slice(5))?.groups?.tool;if(e!==void 0&&E.has(e)){let t=acpMcpFallbackInput(n.content);return{server:`t3-code`,tool:e,...t===void 0?{}:{input:t}}}}let g=Wr.exec(e.command??``)?.groups;if(g?.program!==void 0&&!/^\s*(?:--help|-h)\s*$/.test(g.args??``)){let e=Ur.exec(g.program)?.groups?.tool;if(e!==void 0&&E.has(e))return{server:`t3-code`,tool:e}}let _=[e.data.name,r?.toolName,u?.toolName,d?.toolName,e.data.title].filter(e=>typeof e==`string`);for(let e of _){let t=e.trim(),r=/^mcp__(.+?)__(.+)$/i.exec(t);if(r?.[1]&&r[2]&&/^editor_t3_?code_[0-9a-f]{8}$/.test(r[1])&&E.has(r[2]))return{server:`t3-code`,tool:r[2]};if(r?.[1]&&r[2]&&!/^t3[-_ ]?code$/i.test(r[1]))return{server:r[1],tool:r[2]};let i=qr.exec(t)?.groups?.name??t,a=Ur.exec(i)??Gr.exec(i);if(a?.groups?.tool===$)return unwrapT3ToolCallProxy({server:`t3-code`,tool:$},n);let o=(a??Kr.exec(i))?.groups?.tool;if(o!==void 0&&E.has(o))return{server:`t3-code`,tool:o}}let ee=[...e.command===void 0?[]:[e.command],...typeof e.data.title==`string`?[e.data.title]:[],...t?.embeddedTerminalCommands??[]];for(let e of ee){let t=Hr.exec(e);if(t?.[1]!==void 0){let e=acpMcpFallbackInput(t[2]);return unwrapT3ToolCallProxy({server:`t3-code`,tool:t[1],...e===void 0?{}:{input:e}},e)}}}function embeddedTerminalIdsFromSessionUpdate(e){let t=e.update;if(t.sessionUpdate!==`tool_call`&&t.sessionUpdate!==`tool_call_update`)return;let n=(t.content??[]).filter(e=>e.type===`terminal`).map(e=>e.terminalId);return n.length===0?void 0:{toolCallId:t.toolCallId,terminalIds:n}}function isEmptyRecord(e){return isRecord(e)&&Object.keys(e).length===0}function withTrackedPermissionToolCall(e,t){if(t===void 0)return e;let{title:n,kind:r,rawInput:i,locations:a,content:o}=e.toolCall,s=i===void 0||isEmptyRecord(i)&&t.data.rawInput!==null&&!isEmptyRecord(t.data.rawInput),c=r===void 0&&t.kind!==void 0&&(e.subject?.type!==`command`||t.kind===`execute`),l=o===void 0&&Array.isArray(t.data.content)?t.data.content.filter(e=>t.changedPaths===`unknown`||acpChangedPathsOfToolCall({content:[e]})!==`unknown`):[];return{...e,toolCall:{...e.toolCall,...n===void 0&&typeof t.data.title==`string`?{title:t.data.title}:{},...c?{kind:t.kind}:{},...s&&t.data.rawInput!==void 0?{rawInput:t.data.rawInput}:{},...a===void 0&&Array.isArray(t.data.locations)&&t.data.locations.length>0?{locations:t.data.locations}:{},...l.length>0?{content:l}:{}}}}const Jr={path:``};function withTrackedChangedPaths(e,t){let n=t?.changedPaths;if(n===void 0||n!==`unknown`&&n.length===0)return e;let r=e.toolCall.locations,i=n===`unknown`||r!=null&&!Array.isArray(r)?[Jr]:[...e.toolCall.locations??[],...n.map(e=>({path:e}))];return{...e,toolCall:{...e.toolCall,locations:i}}}const Yr=/* @__PURE__ */ new Set([`tool_call`,`tool_call_update`,`tool_call_content_chunk`]);function unreadToolCallUpdate(e,t){if(e!==`session/update`)return;let n=isRecord(t)?t.update:void 0,r=isRecord(n)?n.sessionUpdate:void 0;if(typeof r==`string`&&!Yr.has(r))return;let i=isRecord(t)?t.sessionId:void 0,a=isRecord(n)?n.toolCallId:void 0;return{...typeof i==`string`&&i.length>0?{sessionId:i}:{},...typeof a==`string`&&a.length>0?{toolCallId:a}:{}}}const Xr=4096;function makeAcpUnreadToolCalls(){let e=Symbol(`any session`),t=/* @__PURE__ */ new Map,n=0;return{add:(r,i)=>{let a=r.sessionId??e,o=t.get(a)??/* @__PURE__ */ new Set;t.set(a,o);for(let e of r.toolCallId===void 0?i:[r.toolCallId])o.has(e)||(n<Xr&&o.add(e),n+=1)},has:(r,i)=>n>Xr||t.get(r)?.has(i)===!0||t.get(e)?.has(i)===!0}}function withUnknownChangedPaths(e,t){return{...e??{toolCallId:t,data:{}},changedPaths:`unknown`}}const Zr=[`path`,`filePath`,`file_path`,`relativePath`,`filename`,`fileName`,`newPath`,`oldPath`],Qr=/* @__PURE__ */ new Set([`Ran command`,`Changed files`,`Read file`,`Searched files`,Vr]);function dedupPermissionPathKey(e){return e.startsWith(`file://`)?e.slice(7):e}function isGenericReadTitle(e){let t=e.trim().toLowerCase();return t===`read file`||t===`read files`}function titleNamesReadPath(e,t){if(isGenericReadTitle(e))return!1;let n=dedupPermissionPathKey(t);if(n.length===0||t!==t.trim()||n!==n.trim())return!1;let r=0;for(;r<=e.length-n.length;){let t=e.indexOf(n,r);if(t===-1)return!1;let i=t===0?void 0:e[t-1],a=e[t+n.length],o=e[t+n.length+1],s=i===void 0||/[\s"'`([]/u.test(i),c=a===void 0||/[\s"'`)\]:,;?!]/u.test(a)||a===`.`&&(o===void 0||/[\s"'`)\]]/u.test(o));if(s&&c)return!0;r=t+1}return!1}function extractPermissionFilePaths(e){let t=[],n=/* @__PURE__ */ new Set,addPath=e=>{let r=filePathFromToolValue(e);if(r===void 0)return;let i=dedupPermissionPathKey(r);n.has(i)||(n.add(i),t.push(r))},addMove=(e,r)=>{let i=filePathFromToolValue(e),a=filePathFromToolValue(r);if(i===void 0||a===void 0)return!1;let o=dedupPermissionPathKey(i),s=dedupPermissionPathKey(a);return n.has(o)||n.has(s)?!1:(n.add(o),n.add(s),t.push(`${i} -> ${a}`),!0)};if(Array.isArray(e.content)){for(let t of e.content)if(t.type===`diff`&&`changes`in t&&Array.isArray(t.changes))for(let e of t.changes)e.operation===`move`&&addMove(e.oldPath,e.path)}if(e.kind===`move`&&isRecord(e.rawInput)&&addMove(e.rawInput.oldPath,e.rawInput.newPath),Array.isArray(e.locations))for(let t of e.locations)addPath(t.path);if(Array.isArray(e.content)){for(let t of e.content)if(t.type===`diff`){if(`changes`in t&&Array.isArray(t.changes))for(let e of t.changes)e.operation===`move`&&addPath(e.oldPath),addPath(e.path);else`path`in t&&addPath(t.path)}}if(isRecord(e.rawInput))for(let t of Zr)addPath(e.rawInput[t]);return t}function parsePermissionRequest(e){let t=makeToolCallState({toolCallId:e.toolCall.toolCallId,name:e.toolCall.name,title:e.toolCall.title,kind:e.toolCall.kind,status:e.toolCall.status,rawInput:e.toolCall.rawInput,rawOutput:e.toolCall.rawOutput,content:e.toolCall.content,locations:e.toolCall.locations,_meta:e.toolCall._meta},{fallbackStatus:`pending`}),n=e.subject?.type===`command`?`execute`:normalizeToolKind(e.toolCall.kind)??`unknown`,r=e.subject?.type===`command`&&typeof e.subject.command==`string`&&e.subject.command.trim().length>0?e.subject.command:void 0,i=e.toolCall.title??e.title??void 0,a=typeof i==`string`&&i.trim().length>0?i:void 0,o=n===`edit`||n===`delete`||n===`move`?extractPermissionFilePaths(e.toolCall):[],s=n===`read`?extractPermissionFilePaths(e.toolCall):[],c=s.length===1&&a!==void 0&&titleNamesReadPath(a,s[0])?a:s.length>0?s.map(e=>`Read ${e}`).join(`
`):void 0,l=t?.title!==void 0&&!Qr.has(t.title)?t.title===a?.trim()?a:t.title:void 0,u=r??(t?.command===void 0?void 0:extractToolCallCommand(e.toolCall.rawInput,a,t.kind,!0)??t.command)??(o.length>0?o.join(`
`):void 0)??c??l??a??t?.detail??t?.title??(typeof e.sessionId==`string`?`Session ${e.sessionId}`:void 0);return{kind:n,...u?{detail:u}:{},...t?{toolCall:t}:{}}}function sessionUpdateIsReplay(e){let t=e._meta;return isRecord(t)&&t.isReplay===!0}function sessionUpdateCountsAsLoadReplayActivity(e,t){if(t!==void 0&&e.sessionId!==t)return!1;if(sessionUpdateIsReplay(e))return!0;let n=e.update;switch(n.sessionUpdate){case`agent_message_chunk`:case`agent_thought_chunk`:return(acpContentBlockDisplayText(n.content)?.length??0)>0;case`agent_message`:case`agent_thought`:return(n.content??[]).some(e=>(acpContentBlockDisplayText(e)?.length??0)>0);case`tool_call`:case`tool_call_update`:case`plan`:case`plan_update`:case`plan_removed`:case`available_commands_update`:case`current_mode_update`:case`config_option_update`:case`session_info_update`:case`usage_update`:case`compaction_update`:case`compaction_summary_chunk`:return!0;default:return!1}}const $r=ee(`AcpRuntimeModel.waitForSessionLoadReplayIdle`)(function*(e){let t=u(25);for(;;){let n=yield*ie(e.gateRef);if(te(n)&&n.value.active&&n.value.lastActivityAtMillis!==void 0){let e=o(n.value.idleGap);if((yield*r)-n.value.lastActivityAtMillis>=e)return syntheticLoadSessionResponseFromInitialize(n.value.initializeResult)}yield*d(t)}});function syntheticLoadSessionResponseFromInitialize(e){let t=e._meta,n=isRecord(t)?t.modeState:void 0,r=Fr(n)?n:void 0;return{...r?{modes:r}:{},_meta:{t3SessionLoadReady:`replay_idle`}}}function boundToolCallRawPayload(e,t,n){let r=n.data.content,i=n.data.rawOutput,a=t.content!==void 0&&r!==t.content,o=t.rawOutput!==void 0&&i!==t.rawOutput;return!a&&!o?e:{...e,update:{...t,...a?{content:r}:{},...o?{rawOutput:i}:{}}}}function parseSessionUpdateEvent(e){let t=e.update,n=[],r;switch(t.sessionUpdate){case`config_option_update`:{let i=se({configOptions:t.configOptions});i!==void 0&&(r=i.currentModeId,n.push({_tag:`ModeChanged`,modeId:r})),n.push({_tag:`ConfigOptionsUpdated`,configOptions:t.configOptions,rawPayload:e});break}case`available_commands_update`:n.push({_tag:`AvailableCommandsUpdated`,availableCommands:t.availableCommands,rawPayload:e});break;case`current_mode_update`:r=t.currentModeId===``?``:t.currentModeId.trim()||void 0,r&&n.push({_tag:`ModeChanged`,modeId:r});break;case`plan`:{let r=t.entries.map((e,t)=>({step:e.content.trim().length>0?e.content.trim():`Step ${t+1}`,status:normalizePlanStepStatus(e.status)}));n.push({_tag:`PlanUpdated`,payload:{nativePlanId:`legacy`,kind:`items`,plan:r},rawPayload:e});break}case`plan_update`:{let r=t.plan.planId.trim();if(r.length===0)break;if(t.plan.type===`items`&&`entries`in t.plan&&Array.isArray(t.plan.entries)){let i=t.plan.entries.flatMap((e,t)=>{if(!isRecord(e)||typeof e.content!=`string`)return[];let n=typeof e.status==`string`?e.status:`pending`;return[{step:e.content.trim().length>0?e.content.trim():`Step ${t+1}`,status:normalizePlanStepStatus(n)}]});n.push({_tag:`PlanUpdated`,payload:{nativePlanId:r,kind:`items`,plan:i},rawPayload:e})}else t.plan.type===`markdown`&&`content`in t.plan&&typeof t.plan.content==`string`?n.push({_tag:`PlanUpdated`,payload:{nativePlanId:r,kind:`markdown`,markdown:t.plan.content},rawPayload:e}):t.plan.type===`file`&&`uri`in t.plan&&typeof t.plan.uri==`string`?n.push({_tag:`PlanUpdated`,payload:{nativePlanId:r,kind:`file`,uri:t.plan.uri},rawPayload:e}):n.push({_tag:`PlanUpdated`,payload:{nativePlanId:r,kind:`unknown`,contentType:t.plan.type},rawPayload:e});break}case`plan_removed`:{let r=t.planId.trim();r.length>0&&n.push({_tag:`PlanUpdated`,payload:{nativePlanId:r,kind:`removed`},rawPayload:e});break}case`tool_call`:{let r=parseTypedToolCallState(t,{fallbackStatus:`pending`});r&&n.push({_tag:`ToolCallUpdated`,toolCall:r,rawPayload:boundToolCallRawPayload(e,t,r)});break}case`tool_call_update`:{let r=parseTypedToolCallState(t);r&&n.push({_tag:`ToolCallUpdated`,toolCall:r,rawPayload:boundToolCallRawPayload(e,t,r)});break}case`agent_message_chunk`:{let r=acpContentBlockDisplayText(t.content);r!==void 0&&r.length>0&&n.push({_tag:`ContentDelta`,...t.messageId?{messageId:t.messageId}:{},text:r,rawPayload:e});break}case`agent_thought_chunk`:t.content.type===`text`&&t.content.text.length>0&&n.push({_tag:`ThoughtDelta`,text:t.content.text,rawPayload:e});break;case`compaction_update`:{let r=(t.summary??[]).flatMap(e=>{let t=acpContentBlockDisplayText(e);return t===void 0||t.length===0?[]:[t]}).join(`
`),i=t.status===`completed`?`completed`:t.status===`failed`||t.status===`cancelled`?`failed`:`inProgress`,a=makeToolCallState({toolCallId:`acp-compaction:${t.compactionId}`,title:`Compact context`,kind:`think`,status:i,rawOutput:t.summary===void 0?void 0:r||null,_meta:t._meta});a!==void 0&&n.push({_tag:`ToolCallUpdated`,toolCall:t.error===void 0?a:{...a,data:{...a.data,compactionError:t.error}},rawPayload:e});break}case`compaction_summary_chunk`:{let r=acpContentBlockDisplayText(t.content),i=makeToolCallState({toolCallId:`acp-compaction:${t.compactionId}`,title:`Compact context`,kind:`think`,status:`inProgress`,...r===void 0?{}:{rawOutput:r},_meta:t._meta});i!==void 0&&n.push({_tag:`ToolCallUpdated`,toolCall:i,rawPayload:e});break}case`usage_update`:{let r=t.cost?.currency.trim().slice(0,32);n.push({_tag:`UsageUpdated`,usage:{usedTokens:t.used,...t.size>0?{maxTokens:t.size}:{},...t.cost&&r?{cost:{amount:t.cost.amount,currency:r}}:{}},rawPayload:e});break}case`session_info_update`:{let r=t.title?.trim().slice(0,1024),i=t.updatedAt?.trim().slice(0,128);n.push({_tag:`SessionInfoUpdated`,metadata:{...t.title===null?{title:null}:r?{title:r}:{},...t.updatedAt===null?{updatedAt:null}:i?{updatedAt:i}:{}},rawPayload:e});break}case`notice`:{let r=t.title.trim().slice(0,1024),i=t.description?.trim().slice(0,4096);if(r.length===0)break;n.push({_tag:`NoticeReceived`,severity:boundedContentMetadata(t.severity,64)||`info`,title:r,...i?{description:i}:{},rawPayload:e});break}case`_t3_unknown`:n.push({_tag:`UnknownUpdate`,updateType:boundedContentMetadata(t.originalSessionUpdate,128)||`unknown`,rawPayload:e})}return{...r===void 0?{}:{modeId:r},events:n}}export{Zt as $,makeAcpClientPolicyGrants as A,At as B,withTrackedPermissionToolCall as C,N as Ct,acpClientExecuteDisposition as D,dt as Dt,acpChangedPathsOfToolCall as E,_r as Et,Nr as F,$n as G,yt as H,vn as I,Ct as J,tn as K,zt as L,unknownRecord as M,jr as N,acpMcpToolApprovalElicitationDisposition as O,lr as Ot,Mr as P,Yn as Q,ar as R,withTrackedChangedPaths as S,hr as St,Pr as T,St as Tt,pr as U,br as V,W,Zn as X,vr as Y,$t as Z,sessionUpdateIsReplay as _,fn as _t,decideToolCallUpdateEmission as a,mn as at,unreadToolCallUpdate as b,pn as bt,extractModelConfigId as c,ur as ct,findSessionConfigOption as d,_t as dt,Un as et,makeAcpUnreadToolCalls as f,fr as ft,sessionUpdateCountsAsLoadReplayActivity as g,sr as gt,parseSessionUpdateEvent as h,at as ht,collectSessionConfigOptionValues as i,cr as it,mergeAcpChangedPaths as j,acpPermissionDisposition as k,extractPermissionFilePaths as l,xt as lt,parsePermissionRequest as m,ln as mt,acpContentBlockDisplayText as n,Jn as nt,embeddedTerminalIdsFromSessionUpdate as o,Tr as ot,mergeToolCallState as p,ir as pt,Rt as q,applyAcpAgentTerminalUpdate as r,Xt as rt,extractMcpToolCallIdentity as s,ft as st,Ir as t,qt as tt,findModelConfigOption as u,gr as ut,toolCallProgressLength as v,or as vt,withUnknownChangedPaths as w,pt as wt,$r as x,bt as xt,toolCallVisibleOutputChanged as y,dn as yt,un as z};
//# sourceMappingURL=runtimeModel-BMNfVvX-.mjs.map