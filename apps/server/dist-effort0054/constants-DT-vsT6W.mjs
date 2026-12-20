#!/usr/bin/env node

import{t as e}from"./capabilities-DbifgYWU.mjs";const t=`mode`,n=[`approval-required`,`full-access`],r={...e,sessions:{...e.sessions,supportsModelSwitchInSession:!0},threads:{...e.threads,canForkThread:!0,canForkFromTurn:!0},turns:{...e.turns,supportsActiveSteering:!0,activeSteeringInterruptsTools:!1,activeSteeringAcceptsAttachments:!1},tools:{...e.tools,supportsMcpTools:!0},subagents:{...e.subagents,supportsSubagents:!0,emitsSubagentLifecycle:!0}};export{n,r,t};
//# sourceMappingURL=constants-DT-vsT6W.mjs.map