#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import{Ag as e,As as t,B_ as n,Bc as r,Bg as i,Cs as a,F_ as o,Fg as s,Fs as c,Hs as l,Jc as u,Kg as d,Lc as f,Ls as p,Os as m,P_ as h,Pc as g,S_ as _,Ss as v,Ts as y,W_ as b,Wc as x,Ws as S,_u as C,bc as w,ey as T,j_ as E,kc as D,lu as O,ny as k,pc as A,ph as j,tc as M,uc as N,zl as P}from"./Schema-CJjxrQG8.mjs";import{r as F}from"./SqlClient-BGNH7kZk.mjs";var MigrationError=class extends (/*#__PURE__*/ j(`MigrationError`)){};const make=({transformWrites:e=T,dumpSchema:n=()=>O})=>({loader:d,schemaDirectory:b,table:T=`effect_sql_migrations`})=>D(function*(){let j=yield*F,I=e(j.onDialectOrElse({mssql:()=>j`IF OBJECT_ID(N'${j.literal(T)}', N'U') IS NULL
  CREATE TABLE ${j(T)} (
    migration_id INT NOT NULL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT GETDATE()
  )`,mysql:()=>j`CREATE TABLE IF NOT EXISTS ${j(T)} (
  migration_id INTEGER UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  name VARCHAR(255) NOT NULL,
  PRIMARY KEY (migration_id)
)`,clickhouse:()=>j`CREATE TABLE IF NOT EXISTS ${j(T)} (
  migration_id Int32,
  created_at DateTime DEFAULT now(),
  name String
) ENGINE = MergeTree
ORDER BY migration_id`,pg:()=>j`CREATE TABLE ${j(T)} (
  migration_id integer primary key,
  created_at timestamp with time zone not null default now(),
  name text not null
)`,orElse:()=>j`CREATE TABLE IF NOT EXISTS ${j(T)} (
  migration_id integer PRIMARY KEY NOT NULL,
  created_at datetime NOT NULL DEFAULT current_timestamp,
  name VARCHAR(255) NOT NULL
)`})),L=j.onDialectOrElse({pg:()=>A(migrationsTableExists(j,T),e=>e?O:t(I).pipe(S(e=>A(migrationsTableExists(j,T),t=>t?O:M(e))))),orElse:()=>I}),insertMigrations=t=>e(j`INSERT INTO ${j(T)} ${j.insert(i(t,([e,t])=>({migration_id:e,name:t})))}`.withoutTransform),R=x(j`SELECT migration_id, name, created_at FROM ${j(T)} ORDER BY migration_id DESC`.withoutTransform,e=>h(_(e[0]),({created_at:e,migration_id:t,name:n})=>({id:t,name:n,createdAt:e}))),loadMigration=([e,t,n])=>p(n,n=>M(new MigrationError({kind:`ImportError`,message:`Could not import migration "${e}_${t}"\n\n${n}`}))).pipe(A(n=>g(n)?P(n):n.default?P(n.default?.default??n.default):M(new MigrationError({kind:`ImportError`,message:`Default export not found for migration "${e}_${t}"`}))),N(e=>g(e),()=>new MigrationError({kind:`ImportError`,message:`Default export was not an Effect for migration "${e}_${t}"`}))),runMigration=(e,t,n)=>u(n,n=>new MigrationError({cause:n,kind:`Failed`,message:`Migration "${e}_${t}" failed`})),z=j.onDialectOrElse({clickhouse:()=>!1,orElse:()=>!0}),B=D(function*(){yield*j.onDialectOrElse({pg:()=>j`LOCK TABLE ${j(T)} IN ACCESS EXCLUSIVE MODE`,orElse:()=>O});let[e,t]=yield*v([R,d]);if(new Set(t.map(([e])=>e)).size!==t.length)return yield*new MigrationError({kind:`Duplicates`,message:`Found duplicate migration id's`});let n=[];for(let r of t){let[t,i]=r;E(e)&&t<=e.value.id||n.push([t,i,yield*loadMigration(r)])}return z&&s(n)&&(yield*k(insertMigrations(i(n,([e,t])=>[e,t])),u(e=>isConstraintConflict(e)?new MigrationError({kind:`Locked`,message:`Migrations already running`}):e))),yield*w(n,([e,t,n])=>f(`Running migration`).pipe(A(()=>runMigration(e,t,n)),a(z?O:insertMigrations([[e,t]])),y(`migration_id`,String(e)),y(`migration_name`,t),C(`Migrator ${e}_${t}`)),{discard:!0}),yield*k(R,A(o({onNone:()=>f(`Migrations complete`),onSome:e=>f(`Migrations complete`).pipe(y(`latest_migration_id`,e.id.toString()),y(`latest_migration_name`,e.name))}))),n.map(([e,t])=>[e,t])});yield*L;let V=yield*k(z?j.withTransaction(B):B,l(`MigrationError`,e=>e.kind===`Locked`?m(f(e.message),[]):M(e)));return b&&V.length>0&&(yield*n(`${b}/_schema.sql`,T).pipe(c(e=>r(`Could not dump schema`,e)))),V}).pipe(C(`Migrator.run`,{attributes:{"effect.sql.migrator.table":T}},{captureStackTrace:!1})),migrationsTableExists=(e,t)=>{let n=e`${e(t)}`.compile(!0)[0];return x(e`SELECT 1 AS found WHERE to_regclass(${n}) IS NOT NULL`.withoutTransform,e=>e.length>0)},I=/*#__PURE__*/ b(([e],[t])=>n(e,t)),isConstraintConflict=e=>e.reason._tag===`ConstraintError`||e.reason._tag===`UniqueViolation`,fromRecord=t=>k(Object.keys(t),e(e=>e.match(/^(\d+)_(.+)$/)),i(([e,n,r])=>[Number(n),r,P(t[e])]),d(I),P);export{fromRecord as n,make as r,MigrationError as t};
//# sourceMappingURL=Migrator-C17hmfVp.mjs.map