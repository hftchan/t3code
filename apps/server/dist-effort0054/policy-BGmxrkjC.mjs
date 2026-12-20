#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{B as e,c as t,d as n,h as r,o as i,t as a,u as o,v as s,w as c,x as l}from"./Command-CkiYlvK5.mjs";import{Yd as u,_c as d,_f as f,dl as p,j_ as m,k_ as h,qd as g,sl as _,ss as v}from"./Schema-CJjxrQG8.mjs";import{i as y,t as b}from"./Path-BK3qqynK.mjs";import{r as x,s as S}from"./Argument-CPLaHpqQ.mjs";import{X as C,Y as w,a as T,i as E,o as D,r as O,t as k,y as A}from"./ManagedPolicy-C0Dg1F8b.mjs";import{A as j,a as M,g as N,i as P,p as F}from"./config-B4o2LSHg.mjs";const I=[{value:`approval-required`,label:`Supervised`},{value:`auto-accept-edits`,label:`Auto-accept edits`},{value:`auto`,label:`Auto`},{value:`full-access`,label:`Full access`}],policies=()=>[{id:`Organization`,title:`Organization`,help:`Required whenever any other T3 Code policy is set: T3 Code will not start with policies that do not name an organization.

Users see the name as "Managed by <organization>" beside every control the policy locks. The support URL is optional.`,elements:[{kind:`text`,name:`Organization`,label:`Organization name`},{kind:`text`,name:`SupportUrl`,label:`Support URL (optional)`}]},{id:`MaxRuntimeMode`,title:`Broadest permission mode`,help:`The broadest permission mode any thread may use, including threads agents and scheduled tasks start.

A thread already above it cannot run another turn until someone lowers its mode. Under this limit, each provider's launch settings (binary path, launch arguments, environment variables) come only from the policy.

Disabled or Not Configured: no restriction.`,elements:[{kind:`enum`,name:`MaxRuntimeMode`,label:`Broadest permission mode`,items:I,defaultItem:1}]},{id:`Clients`,title:`Allowed clients`,help:`What may connect to T3 Code on this machine.

Without Remote, T3 Code only listens on this machine, does not create pairing links, signs out devices that paired earlier, and turns T3 Connect off. Check at least one client.

Disabled or Not Configured: no restriction.`,elements:[{kind:`checkbox`,list:`Clients`,name:`desktop`,label:`Desktop app on this machine`,defaultChecked:!0},{kind:`checkbox`,list:`Clients`,name:`local-browser`,label:`A browser on this machine`,defaultChecked:!0},{kind:`checkbox`,list:`Clients`,name:`remote`,label:`Remote: phones, other computers, app.t3.codes`,defaultChecked:!1}]},{id:`Connect`,title:`Allow T3 Connect`,help:`Disabled turns T3 Connect off and unlinks this machine. Other remote access still follows Allowed clients.

Enabled or Not Configured leaves T3 Connect available.`,toggle:`Connect`},{id:`WebhookTasks`,title:`Allow webhook tasks`,help:`Disabled stops scheduled tasks from using webhook triggers. Existing webhook tasks are kept but do not run.`,toggle:`WebhookTasks`},{id:`BrowserCookieImport`,title:`Allow importing browser cookies`,help:`Disabled stops users from importing cookies from another browser into T3 Code's browser.`,toggle:`BrowserCookieImport`},{id:`PreviewTunnel`,title:`Allow the preview tunnel`,help:`Disabled stops other devices from opening this machine's local servers through T3 Code: no in-app browser tabs loaded on the device, no Open on this device, no port forwarding. Browser tabs still stream from this machine.`,toggle:`PreviewTunnel`},{id:`WorktreeLayoutCommands`,title:`Allow project worktree layout commands`,help:`Disabled stops T3 Code from running the worktreeLayout commands a project's t3.json declares, whether or not a user approved them. Such a project gets no new worktree threads; existing thread folders are restored and removed without the project's commands.`,toggle:`WorktreeLayoutCommands`},{id:`LinkedEnvironments`,title:`Allow linked environments`,help:`Disabled stops this machine from linking to other environments and from accepting links. Existing links stop working but can still be unlinked.`,toggle:`LinkedEnvironments`},{id:`Telemetry`,title:`Allow usage data`,help:`Disabled stops T3 Code from sending product usage data and relay connection traces. Enabled cannot turn them on for a user who turned them off.`,toggle:`Telemetry`},{id:`AllowedDrivers`,title:`Allowed providers`,help:`Only the checked providers may run. Threads on other providers stay, marked unavailable.

Disabled or Not Configured: no restriction.`,elements:A().map(({driver:e,label:t})=>({kind:`checkbox`,list:`AllowedDrivers`,name:e,label:t,defaultChecked:e===`codex`||e===`claudeAgent`}))},{id:`Updates`,title:`Updates`,help:`Off stops T3 Code from checking for updates, for machines that receive T3 Code through device management.

A feed URL makes the desktop app update from your own mirror of the release feed instead of GitHub; it must be https. Unchecking nightly makes the nightly channel unavailable.

Disabled or Not Configured: no restriction.`,elements:[{kind:`enum`,name:`UpdatesMode`,label:`Updates`,items:[{value:`auto`,label:`Automatic`},{value:`off`,label:`Off`}],defaultItem:0},{kind:`text`,name:`UpdatesFeedUrl`,label:`Feed URL (optional)`},{kind:`checkbox`,name:`AllowNightly`,label:`Allow the nightly channel`,defaultChecked:!0}]},{id:`Settings`,title:`Managed settings (JSON)`,help:`Defaults and locks for server settings, as the "settings" object of a T3 Code policy. Each key is a setting path; each value is {"value": ..., "locked": true|false}.

Example: {"enableAgentBrowserAccess": {"value": false, "locked": true}}

Run "t3 policy check" on a policy file with the same object to validate it first.`,elements:[{kind:`text`,name:`Settings`,label:`Settings JSON`,json:!0}]},{id:`ProviderInstances`,title:`Provider settings (JSON)`,help:`Fields set on every instance of a provider, as the "limits.providers.instances" object of a T3 Code policy: environment variables, binaryPath, launchArgs.

Example: {"claudeAgent": {"locked": true, "environment": [{"name": "CLAUDE_CODE_USE_BEDROCK", "value": "1"}]}}

Every user on the machine can read this value, so do not put credentials in it.`,elements:[{kind:`text`,name:`ProviderInstances`,label:`Provider settings JSON`,json:!0}]}],escapeXml=e=>e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`\r`,`&#13;`),L=C.replace(/^HKLM\\/,``),elementId=e=>e.kind===`checkbox`&&e.list!==void 0?`${e.list}_${e.name}`:e.name,admxElement=e=>{let t=elementId(e);switch(e.kind){case`text`:return`<text id="${t}" valueName="${e.name}"${e.name===`Organization`?` required="true"`:``}${e.json?` maxLength="32767"`:``} />`;case`enum`:return[`<enum id="${t}" valueName="${e.name}" required="true">`,...e.items.map(e=>`  <item displayName="$(string.${t}_${e.value})"><value><string>${e.value}</string></value></item>`),`</enum>`].join(`
          `);case`checkbox`:return`<boolean id="${t}"${e.list===void 0?``:` key="${L}\\${e.list}"`} valueName="${escapeXml(e.name)}"><trueValue><decimal value="1" /></trueValue><falseValue><decimal value="0" /></falseValue></boolean>`}};function windowsAdmx(){return`<?xml version="1.0" encoding="utf-8"?>
<policyDefinitions xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" revision="1.0" schemaVersion="1.0" xmlns="http://schemas.microsoft.com/GroupPolicy/2006/07/PolicyDefinitions">
  <policyNamespaces>
    <target prefix="t3code" namespace="T3Tools.Policies.T3Code" />
  </policyNamespaces>
  <resources minRequiredRevision="1.0" />
  <supportedOn>
    <definitions>
      <definition name="SUPPORTED_T3Code" displayName="$(string.SUPPORTED_T3Code)" />
    </definitions>
  </supportedOn>
  <categories>
    <category name="T3Code" displayName="$(string.T3Code)" />
  </categories>
  <policies>
${policies().map(e=>{let t=`<policy name="${e.id}" class="Machine" displayName="$(string.${e.id})" explainText="$(string.${e.id}_Help)" key="${L}"`,n=`<parentCategory ref="T3Code" />
      <supportedOn ref="SUPPORTED_T3Code" />`;if(e.toggle!==void 0)return`    ${t} valueName="${e.toggle}">
      ${n}
      <enabledValue><decimal value="1" /></enabledValue>
      <disabledValue><decimal value="0" /></disabledValue>
    </policy>`;let r=Object.hasOwn(w,e.id);return`    ${t}${r?` valueName="${e.id}"`:``} presentation="$(presentation.${e.id})">
      ${n}${r?`
      <enabledValue><decimal value="1" /></enabledValue>
      <disabledValue><decimal value="0" /></disabledValue>`:``}
      <elements>
        ${(e.elements??[]).map(admxElement).join(`
        `)}
      </elements>
    </policy>`}).join(`
`)}
  </policies>
</policyDefinitions>
`}const presentationElement=e=>{let t=elementId(e);switch(e.kind){case`text`:return`<textBox refId="${t}"><label>${escapeXml(e.label)}</label></textBox>`;case`enum`:return`<dropdownList refId="${t}" noSort="true" defaultItem="${e.defaultItem}">${escapeXml(e.label)}</dropdownList>`;case`checkbox`:return`<checkBox refId="${t}" defaultChecked="${e.defaultChecked}">${escapeXml(e.label)}</checkBox>`}};function windowsAdml(){let e=[[`T3Code`,`T3 Code`],[`SUPPORTED_T3Code`,`T3 Code with managed policy support`]],t=[];for(let n of policies()){e.push([n.id,n.title],[`${n.id}_Help`,n.help]);for(let t of n.elements??[])if(t.kind===`enum`)for(let n of t.items)e.push([`${elementId(t)}_${n.value}`,n.label]);n.elements!==void 0&&t.push(`      <presentation id="${n.id}">\n        ${n.elements.map(presentationElement).join(`
        `)}\n      </presentation>`)}return`<?xml version="1.0" encoding="utf-8"?>
<policyDefinitionResources xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" revision="1.0" schemaVersion="1.0" xmlns="http://schemas.microsoft.com/GroupPolicy/2006/07/PolicyDefinitions">
  <displayName>T3 Code</displayName>
  <description>Policies for T3 Code</description>
  <resources>
    <stringTable>
${e.map(([e,t])=>`      <string id="${e}">${escapeXml(t)}</string>`).join(`
`)}
    </stringTable>
    <presentationTable>
${t.join(`
`)}
    </presentationTable>
  </resources>
</policyDefinitionResources>
`}const plistValue=(e,t)=>{let n=`${t}  `;return typeof e==`string`?`${t}<string>${escapeXml(e)}</string>`:typeof e==`boolean`?`${t}<${e} />`:typeof e==`number`?Number.isInteger(e)?`${t}<integer>${e}</integer>`:`${t}<real>${e}</real>`:Array.isArray(e)?`${t}<array>\n${e.map(e=>plistValue(e,n)).join(`
`)}\n${t}</array>`:`${t}<dict>\n${Object.entries(e).map(([e,t])=>`${n}<key>${escapeXml(e)}</key>\n${plistValue(t,n)}`).join(`
`)}\n${t}</dict>`},nullPath=(e,t)=>{if(e===null)return t;if(typeof e==`object`)for(let[n,r]of Object.entries(e)){let e=nullPath(r,[...t,n]);if(e!==void 0)return e}};function macosProfile(e,t){let n=nullPath(e,[]);if(n!==void 0)return{_tag:`Invalid`,reason:`${(n[0]===`settings`&&n.at(-1)===`value`?n.slice(0,-1):n).join(`.`)} is null, which a configuration profile cannot hold; deploy this policy as a file.`};let r={PayloadContent:[{PayloadDisplayName:`T3 Code policy`,PayloadIdentifier:`com.t3tools.t3code.policy.${t.payload}`,PayloadType:`com.t3tools.t3code`,PayloadUUID:t.payload,PayloadVersion:1,...e}],PayloadDescription:`Configures T3 Code for every user on this Mac.`,PayloadDisplayName:`T3 Code policy for ${e.organization}`,PayloadIdentifier:`com.t3tools.t3code.policy`,PayloadOrganization:e.organization,PayloadScope:`System`,PayloadType:`Configuration`,PayloadUUID:t.profile,PayloadVersion:1};return{_tag:`Valid`,profile:`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
${plistValue(r,``)}
</plist>
`}}const describePolicy=(e,t)=>{let{document:n}=e;if(n===void 0||t===null)return`No managed policy on this machine. Every setting belongs to the user.
`;let r=Object.entries(n.settings??{}),i=[`Managed by ${n.organization} (${e.path}, fingerprint ${t.fingerprint}).`,...n.supportUrl===void 0?[]:[`Support: ${n.supportUrl}`],``,r.length===0?`No managed settings.`:`Settings:`,...r.map(([e,t])=>`  ${e} = ${JSON.stringify(t.value)} (${t.locked?`locked`:`default`})`)];return n.limits!==void 0&&i.push(``,`Limits:`,JSON.stringify(n.limits,null,2)),`${i.join(`
`)}\n`},R=d(`cli.policy.describeRunningServer`)(function*(e,t){let n=yield*N(e);if(h(n)||!F(n.value.pid))return`No T3 Code server is running from this T3 home. The installed policy applies when one starts.`;let{pid:r,startedAt:i,managedPolicy:a}=n.value,o=`The running server (pid ${r}, started ${i})`;return a===void 0?`${o} does not report which policy it loaded. Restart it to apply the installed policy.`:(a?.fingerprint??null)===(t?.fingerprint??null)?a===null?`${o} runs without a policy, as installed.`:`${o} loaded this policy.`:`${o} loaded ${a===null?`no policy`:`${a.organization}'s policy from ${a.source} (fingerprint ${a.fingerprint})`}. Restart T3 Code to apply the installed policy.`}),z=a(`show`,P).pipe(i(`Show the policy installed on this machine, and whether the running server loaded it.`),t(d(`cli.policy.show`)(function*(e){let t=yield*k.pipe(p(O.pipe(g(u(f,`Warn`))))),r=yield*T(t);yield*c(describePolicy(t,r));let i=yield*M(e,yield*n);yield*c(yield*R(i.serverRuntimeStatePath,r))}))),B=a(`check`,{file:x(`file`).pipe(S(`Policy file to validate.`))}).pipe(i(`Validate a policy file before deploying it.`),t(d(`cli.policy.check`)(function*({file:t}){let n=yield*j(t);if(!(yield*(yield*y).exists(n)))return yield*new e({cause:t,userMessage:`No policy file at ${t}.`});let r=yield*E(n);yield*c(describePolicy(r,yield*T(r)))}))),V={schemaVersion:1,organization:`Example Corp`,limits:{maxRuntimeMode:`auto-accept-edits`,clients:[`desktop`],telemetry:!1}},H=a(`templates`,{directory:x(`directory`).pipe(S(`Directory to write the templates to.`)),policy:r(`policy`).pipe(l(`Policy file to put in the macOS profile. Default: a small sample.`),s)}).pipe(i(`Write the Windows Group Policy template and a macOS configuration profile.`),t(d(`cli.policy.templates`)(function*({directory:t,policy:n}){if(t.trim().length===0)return yield*new e({cause:t,userMessage:`The output directory cannot be empty.`});let r=yield*y,i=yield*b,a=V;if(m(n)){let t=yield*j(n.value);if(!(yield*r.exists(t)))return yield*new e({cause:n.value,userMessage:`No policy file at ${n.value}.`});let i=(yield*E(t)).document;i!==void 0&&(a=i)}let o=yield*v,s=macosProfile(a,{profile:yield*o.uuidV4().pipe(_),payload:yield*o.uuidV4().pipe(_)});if(s._tag===`Invalid`)return yield*new e({cause:a,userMessage:s.reason});let l=yield*j(t),u=[[i.join(l,`windows`,`t3code.admx`),windowsAdmx()],[i.join(l,`windows`,`en-US`,`t3code.adml`),windowsAdml()],[i.join(l,`macos`,`t3code.mobileconfig`),s.profile]];for(let[e,t]of u)yield*r.makeDirectory(i.dirname(e),{recursive:!0}),yield*r.writeFileString(e,t),yield*c(e)}))),describeManageableSettings=()=>D().map(([e,t])=>`${e} = ${t===void 0?`(no default)`:JSON.stringify(t)}`).join(`
`),U=a(`settings`).pipe(i(`List the settings a policy can manage, with their defaults.`),t(()=>c(describeManageableSettings()))),W=a(`policy`).pipe(i(`Inspect the administrator's managed policy.`),o([z,B,U,H]));export{W as policyCommand};
//# sourceMappingURL=policy-BGmxrkjC.mjs.map