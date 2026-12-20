#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{t as e}from"./legacyThreadPullRequestKey-DirziQd0.mjs";import{kc as t}from"./Schema-CJjxrQG8.mjs";import{r as n}from"./SqlClient-BGNH7kZk.mjs";function parseLegacyLinkedPullRequest(e){try{let t=JSON.parse(e);if(typeof t!=`object`||!t)return null;let{repository:n,number:r,url:i}=t;return typeof n!=`string`||n.trim().length===0||typeof r!=`number`||!Number.isInteger(r)||r<1||typeof i!=`string`||i.trim().length===0?null:{repository:n,number:r,url:i}}catch{return null}}var r=t(function*(){let t=yield*n;yield*t`
    CREATE TABLE IF NOT EXISTS projection_thread_pull_requests (
      thread_id TEXT NOT NULL,
      host TEXT NOT NULL,
      repository TEXT NOT NULL,
      number INTEGER NOT NULL,
      url TEXT NOT NULL,
      source TEXT NOT NULL,
      linked_at TEXT NOT NULL,
      snapshot_json TEXT,
      stack_json TEXT,
      PRIMARY KEY (thread_id, host, repository, number)
    )
  `,yield*t`
    CREATE INDEX IF NOT EXISTS idx_projection_thread_pull_requests_pr
    ON projection_thread_pull_requests(host, repository, number)
  `;let r=yield*t`
    SELECT
      thread_id AS "threadId",
      updated_at AS "updatedAt",
      linked_pull_request_json AS "linkedPullRequestJson"
    FROM projection_threads
    WHERE linked_pull_request_json IS NOT NULL
  `;for(let n of r){let r=parseLegacyLinkedPullRequest(n.linkedPullRequestJson);if(r===null)continue;let i=e(r);yield*t`
      INSERT OR IGNORE INTO projection_thread_pull_requests (
        thread_id,
        host,
        repository,
        number,
        url,
        source,
        linked_at,
        snapshot_json,
        stack_json
      )
      VALUES (
        ${n.threadId},
        ${i.host},
        ${i.repository},
        ${r.number},
        ${r.url},
        'manual',
        ${n.updatedAt},
        NULL,
        NULL
      )
    `}});export{r as default};
//# sourceMappingURL=050_ProjectionThreadPullRequests-CD0QAwpq.mjs.map