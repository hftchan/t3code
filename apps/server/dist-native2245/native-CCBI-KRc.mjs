#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import*as e from"node:sea";import*as t from"node:os";import*as n from"node:child_process";function createSpeechAudio(e){let t=16e3,n=e.frameSamples,r=Math.ceil(450*t/1e3/n),i=Math.ceil(60*t/1e3/n),a=Math.ceil((e.nativeStreaming?1650:450)*t/1e3/n),o=!e.nativeStreaming&&!e.longForm,s=Math.min(40*t,e.maxAudioMs>0?Math.max(1,Math.floor(e.maxAudioMs*t/2e3)):40*t),c=Math.min(5*t,Math.floor(s/4)),l=Math.min(30*t,s*.75),u=[],d=[],f=[],p=0,m=0,h=0,g=!1,_=0,v=0,y=/* @__PURE__ */ new Float32Array,raw=(e,t)=>{let n=new Float32Array(t-e),r=0,i=u.length;for(;r<i;){let t=r+i>>>1,n=u[t];n.start+n.pcm.length<=e?r=t+1:i=t}for(let i=r;i<u.length;i++){let r=u[i];if(r.start>=t)break;let a=Math.max(e,r.start),o=Math.min(t,r.start+r.pcm.length);a<o&&n.set(r.pcm.subarray(a-r.start,o-r.start),a-e)}return n},read=(t,r)=>{if(t>=r)return y;if(!e.filterSilence)return raw(t,r);let i=Math.floor(t/n),a=Math.floor((r-1)/n),o=!1;for(let e=i;e<=a;e++)if(f[e]){o=!0;break}if(!o)return y;let s=raw(t,r),c=0;for(let e=t;e<r;){let i=Math.floor(e/n),a=Math.min(r,(i+1)*n);f[i]&&(c!==e-t&&s.copyWithin(c,e-t,a-t),c+=a-e),e=a}return s.subarray(0,c)},pauses=(e,r)=>{let i=[],a,o;for(let e=0;e<d.length;e++){let r=e*n;d[e]>=.5?(o=void 0,a??=r):d[e]<.35&&a!==void 0&&(o??=r,r-o>=.1*t&&(o-a>.25*t&&i.push({start:a,end:o}),a=o=void 0))}a!==void 0&&e-a>.25*t&&i.push({start:a,end:e});let s=[],c=0;for(let e of i)e.start>c&&s.push({cut:Math.floor((c+e.start)/2),gap:(e.start-c)/t}),c=e.end;return r&&e>c&&s.push({cut:Math.floor((c+e)/2),gap:(e-c)/t}),s};return{append(e){u.push({start:p,pcm:e}),p+=e.length},score(e,t){if(e!==d.length||t.some(e=>!Number.isFinite(e)||e<0||e>1))throw Error(`Invalid Silero frame sequence.`);for(let e of t){let t=d.length;d.push(e),f.push(!1);let n=e>.3;if(!g&&n){if(++_>=i){g=!0,v=a,_=0;for(let e=Math.max(0,t-r);e<=t;e++)f[e]=!0}}else g&&n?(v=a,f[t]=!0):g&&v>0?(v--,f[t]=!0):(g=!1,_=0)}},audio:()=>raw(0,p),samples:()=>p,take(a=!1){let u=Math.min(p,d.length*n);if(a&&_>0)for(let e=Math.max(0,d.length-1-r);e<d.length;e++)f[e]=!0;if(e.nativeStreaming){let t=read(h,u),i=h;for(let t=Math.floor(h/n);t<d.length;t++)(!e.filterSilence||f[t])&&(i=Math.min(u,(t+1)*n));return h=Math.max(i,Math.max(0,u-r*n)),t.length?[t]:[]}let g=[],v=Math.max(c,(r+i)*n);if(o&&u-m>s+(a?0:v)){let e=pauses(u,a);for(;u-m>s+(a?0:v);){let n,r;for(let i of e){let e=i.cut-m;if(e<c||e>s)continue;let a=(e-l)/t,o=Math.min(i.gap,1)-Math.abs(a)*(a>0?.1:.05);(!r||o>r.score)&&(r={cut:i.cut,score:o}),u-i.cut>=c&&(!n||o>n.score)&&(n={cut:i.cut,score:o})}let i=m+(u-m<s+c?Math.floor((u-m)/2):s),a=(n??r)?.cut??i,o=read(m,a);o.length&&g.push(o),m=a}}if(a&&u>m){let e=read(m,u);e.length&&g.push(e),m=u}return g}}}const r=`
const createSpeechAudio = ${createSpeechAudio.toString()};
let speech;
let model;
let threads;
let vadModel;
let vad;
let session;
let offlineSession;
let stream;
let audio;
let options;
let nativeStreaming;
let lowLatency;
let useVad;
let scored;
let revision;
let texts;
let heardAudio;
const warnVad = () => console.warn("Silero silence filtering unavailable; preserving raw recording and using bounded ASR chunks.");
const resetAsr = () => {
  if (stream) stream.reset();
  if (session) session.dispose();
  if (offlineSession) offlineSession.dispose();
  stream = session = offlineSession = undefined;
};
const newAudio = (filterSilence) => createSpeechAudio({
  frameSamples: 512, filterSilence, nativeStreaming,
  longForm: model.supports("long_form"), maxAudioMs: model.capabilities.maxAudioMs,
});
const openAsr = async () => {
  if (nativeStreaming) {
    session = model.createSession(threads);
    stream = await session.stream(lowLatency ? { ...options, family: lowLatency } : options);
  }
};
const disposeVad = () => {
  vad?.dispose();
  vadModel?.dispose();
  vad = vadModel = undefined;
};
const loadVad = async (vadPath) => {
  if (vadModel) return;
  vadModel = await speech.TranscribeModel.load(vadPath, { backend: "cpu" });
  if (vadModel.vadInfo.sampleRate !== 16000 || vadModel.vadInfo.frameSamples !== 512)
    throw new Error("Unsupported Silero model frames.");
  vad = vadModel.createVadSession({ nThreads: 1 });
};
const begin = async (message, live) => {
  resetAsr();
  options = message.options;
  nativeStreaming = live && model.capabilities.supportsStreaming;
  texts = [];
  scored = revision = 0;
  heardAudio = false;
  useVad = Boolean(message.vadPath) && (message.filterSilence ||
    (!nativeStreaming && !model.supports("long_form")));
  if (useVad) {
    try {
      await loadVad(message.vadPath);
      await vad.streamReset();
    } catch {
      disposeVad();
      useVad = false;
      warnVad();
    }
  }
  audio = newAudio(useVad && message.filterSilence);
  await openAsr();
};
const transcribe = async (pcm) => {
  try {
    // One session serves every chunk of a recording. model.transcribe would open its own with
    // the library's default thread count.
    offlineSession ??= model.createSession(threads);
    texts.push((await offlineSession.run(pcm, options)).text);
  } catch (error) {
    // A session that failed a run is not trusted with the next one.
    offlineSession?.dispose();
    offlineSession = undefined;
    if ((error?.constructor?.name !== "OutputTruncated" &&
         error?.constructor?.name !== "InputTooLong") || pcm.length <= 4000) throw error;
    const middle = Math.floor(pcm.length / 2);
    await transcribe(pcm.subarray(0, middle));
    await transcribe(pcm.subarray(middle));
  }
};
const decode = async (final) => {
  let preview = null;
  for (const pcm of audio.take(final)) {
    if (!pcm.length) continue;
    heardAudio = true;
    if (nativeStreaming) {
      const update = await stream.feed(pcm);
      if (update.committedChanged || update.tentativeChanged) {
        const text = stream.text;
        preview = { committed: text.committed, tentative: text.tentative };
      }
    } else {
      await transcribe(pcm);
      preview = { committed: texts.join(" ").trim(), tentative: "" };
    }
  }
  return preview;
};
const feed = async (pcm, final = false) => {
  if (pcm) audio.append(pcm);
  try {
    if (useVad) {
      if (pcm) {
        const result = await vad.streamFeed(pcm);
        audio.score(result.firstFrame, result.probs);
        if (result.firstFrame + result.probs.length !== Math.floor(audio.samples() / 512))
          throw new Error("Incomplete Silero frames.");
      }
      if (final) {
        const result = await vad.streamFlush();
        audio.score(result.firstFrame, result.probs);
        if (result.firstFrame + result.probs.length !== Math.ceil(audio.samples() / 512))
          throw new Error("Incomplete Silero tail.");
      }
    } else {
      const count = final ? Math.ceil(audio.samples() / 512) : Math.floor(audio.samples() / 512);
      audio.score(scored, new Array(count - scored).fill(1));
      scored = count;
    }
  } catch {
    // Replay on optional VAD failure, including audio it had withheld; ASR errors stay separate.
    const raw = audio.audio();
    useVad = false;
    warnVad();
    resetAsr();
    texts = [];
    heardAudio = false;
    audio = newAudio(false);
    audio.append(raw);
    scored = final ? Math.ceil(raw.length / 512) : Math.floor(raw.length / 512);
    audio.score(0, new Array(scored).fill(1));
    await openAsr();
  }
  return await decode(final);
};
process.on("message", async (message) => {
  try {
    if (message.kind === "load") {
      speech = await loadSpeechModule(message.moduleUrl);
      const { TranscribeModel, getAvailableBackends } = speech;
      const device = message.acceleration.startsWith("gpu:")
        ? getAvailableBackends().find((item) =>
            (item.deviceType === "gpu" || item.deviceType === "igpu") &&
            JSON.stringify([item.kind, item.deviceId ?? item.name]) === message.acceleration.slice(4))
        : undefined;
      if (message.acceleration.startsWith("gpu:") && !device)
        throw new Error("The selected speech GPU is unavailable.");
      model = await TranscribeModel.load(message.path, device ? { device } : { backend: message.acceleration });
      threads = { nThreads: message.nThreads };
      // A smaller window finalizes sooner but costs several times the compute, which only a
      // dedicated GPU absorbs; CPUs and integrated GPUs keep the model's own window.
      const buffered = { kind: "parakeet_buffered", chunkMs: 560, rightMs: 560 };
      lowLatency = model.device?.deviceType === "gpu" && model.capabilities.supportsStreaming &&
        model.accepts?.(buffered) ? buffered : undefined;
      // Loading Silero with the model keeps the first recording from waiting on it.
      if (message.vadPath) await loadVad(message.vadPath).catch(disposeVad);
      process.send({ type: "t3-speech-reply", ok: true, backend: model.backend,
        languages: model.capabilities.languages,
        supportsStreaming: model.capabilities.supportsStreaming,
        supportsLongForm: model.supports("long_form"),
        supportsTranslation: model.capabilities.supportsTranslate,
        supportsVocabulary: model.supports("vocabulary") });
    } else if (message.kind === "begin") {
      await begin(message, true);
      process.send({ type: "t3-speech-reply", ok: true });
    } else if (message.kind === "feed") {
      const preview = await feed(message.pcm);
      process.send({ type: "t3-speech-reply", ok: true, revision: ++revision, preview });
    } else if (message.kind === "finish") {
      await feed(undefined, true);
      if (nativeStreaming && heardAudio) await stream.finalize();
      const text = nativeStreaming ? (heardAudio ? stream.text.full : "") : texts.join(" ").trim();
      resetAsr();
      audio = undefined;
      process.send({ type: "t3-speech-reply", ok: true, text });
    } else if (message.kind === "reset") {
      resetAsr();
      if (vad) await vad.streamReset();
      audio = undefined;
      process.send({ type: "t3-speech-reply", ok: true });
    } else if (message.kind === "transcribe") {
      let text;
      try {
        await begin(message, false);
        await feed(message.pcm, true);
        text = texts.join(" ").trim();
      } finally {
        // The offline session lives for this batch only; a loaded model can idle for minutes.
        resetAsr();
        audio = undefined;
      }
      process.send({ type: "t3-speech-reply", ok: true, text });
    }
  } catch (error) {
    process.send({ type: "t3-speech-reply", ok: false,
      error: error instanceof Error ? error.stack ?? error.message : String(error) });
  }
});
// Exit teardown under in-flight native inference segfaults, so terminate without it.
process.on("disconnect", () => process.kill(process.pid, "SIGKILL"));
`,i=`
  const { createRequire, findPackageJSON } = await import("node:module");
  const { dirname, join } = await import("node:path");
  const loadSpeechModule = async (moduleUrl) => {
    let speech;
    if (moduleUrl) speech = await import(moduleUrl);
    else {
      const packagePath = findPackageJSON("transcribe-cpp", baseUrl);
      if (!packagePath) throw new Error("The native speech package is unavailable.");
      speech = createRequire(packagePath)(join(dirname(packagePath), "dist/index.js"));
    }
    if (process.versions.electron && !process.env.TRANSCRIBE_LIBRARY) {
      const directory = speech.artifactDir();
      const unpacked = directory.replace(/\\.asar([\\\\/])/g, ".asar.unpacked$1");
      // Koffi opens native libraries outside Electron's ASAR-aware filesystem.
      if (unpacked !== directory) process.env.TRANSCRIBE_LIBRARY = join(unpacked,
        process.platform === "win32" ? "transcribe.dll"
          : process.platform === "darwin" ? "libtranscribe.dylib" : "libtranscribe.so");
    }
    return speech;
  };
`,a=`
  const { getAvailableBackends } = await loadSpeechModule(moduleUrl);
  process.send(getAvailableBackends().filter((device) =>
    device.deviceType === "gpu" || device.deviceType === "igpu").map((device) => ({
      id: JSON.stringify([device.kind, device.deviceId ?? device.name]),
      name: device.description || device.name,
    })));
`;async function runNativeSpeechWorker(e,t){if(!process.send)throw Error(`Speech workers require an IPC channel.`);await Function(`baseUrl`,`moduleUrl`,`return (async () => {${i}${e===`discover`?a:r}})();`)(import.meta.url,t)}function speechWorkerArgs(t,n){return e.isSea()?[`__speech-worker`,t,...n?[n]:[]]:[`--input-type=module`,`-e`,`const baseUrl = ${JSON.stringify(import.meta.url)};
    const moduleUrl = process.argv[1];${i}`+(t===`discover`?a:r),...n?[n]:[]]}function keepStderrTail(e){let t=``;return e?.setEncoding(`utf8`),e?.on(`data`,e=>{t=(t+e).slice(-2e3)}),()=>{let e=t.trim();return e===``?void 0:Error(e)}}async function listNativeSpeechGpuDevices(e){let t=n.spawn(process.execPath,speechWorkerArgs(`discover`,e),{stdio:[`ignore`,`ignore`,`pipe`,`ipc`],env:{...process.env,ELECTRON_RUN_AS_NODE:`1`}}),r=keepStderrTail(t.stderr);return await new Promise((e,n)=>{let i=setTimeout(()=>{t.kill(),n(/* @__PURE__ */ Error(`Speech device discovery timed out.`))},1e4);t.on(`message`,n=>{Array.isArray(n)&&n.every(e=>typeof e==`object`&&!!e&&`id`in e&&typeof e.id==`string`&&`name`in e&&typeof e.name==`string`)&&(clearTimeout(i),e(n),t.kill())}),t.once(`error`,e=>{clearTimeout(i),t.kill(),n(e)}),t.once(`close`,e=>{clearTimeout(i),n(Error(`Speech device discovery exited (${e}).`,{cause:r()}))})})}async function loadNativeSpeechModel(e,t,n,r=`auto`,i){try{return await loadNativeSpeechModelOnce(e,t,n,r,i)}catch(a){if(r!==`auto`||t.aborted)throw a;return await loadNativeSpeechModelOnce(e,t,n,`cpu`,i)}}async function loadNativeSpeechModelOnce(e,r,i,a=`auto`,o){r.throwIfAborted();let s=n.spawn(process.execPath,speechWorkerArgs(`model`),{stdio:[`ignore`,`ignore`,`pipe`,`ipc`],serialization:`advanced`,env:{...process.env,ELECTRON_RUN_AS_NODE:`1`,...a===`cpu`?{TRANSCRIBE_BACKENDS:`cpu`}:{}}}),c=!1,l,u=Promise.withResolvers(),fail=e=>{c=!0,l?.reject(e),l=void 0};s.on(`error`,e=>{fail(e),u.resolve()});let d=keepStderrTail(s.stderr);s.on(`close`,(e,t)=>{fail(Error(`Speech process exited (${t??e}).`,{cause:d()})),r.removeEventListener(`abort`,stop),u.resolve()}),s.on(`message`,e=>{if(typeof e!=`object`||!e||!(`type`in e)||e.type!==`t3-speech-reply`)return;let t=e,n=l;l=void 0,t.ok?n?.resolve(t):n?.reject(Error(t.error??`Native speech failed.`))});function stop(){fail(/* @__PURE__ */ Error(`Speech process stopped.`)),s.kill(`SIGKILL`)}r.addEventListener(`abort`,stop,{once:!0}),r.aborted&&stop();let send=e=>{if(c)return Promise.reject(/* @__PURE__ */ Error(`Speech process stopped.`));if(l)return Promise.reject(/* @__PURE__ */ Error(`Speech process is busy.`));let t=Promise.withResolvers();return l=t,s.send(e,e=>{e&&(t.reject(e),l===t&&(l=void 0))}),t.promise},dispose=async()=>{stop(),await u.promise},f=t.availableParallelism(),p;try{p=await send({kind:`load`,path:e,moduleUrl:i,acceleration:a,vadPath:o,nThreads:Math.min(f,Math.max(2,Math.floor(f/2)))})}catch(e){throw await dispose(),e}return{backend:p.backend??`unknown`,languages:Array.isArray(p.languages)?p.languages.filter(e=>typeof e==`string`):[],supportsStreaming:p.supportsStreaming===!0,supportsLongForm:p.supportsLongForm===!0,supportsTranslation:p.supportsTranslation===!0,supportsVocabulary:p.supportsVocabulary===!0,begin:async(e,t,n)=>{await send({kind:`begin`,options:e,filterSilence:t,vadPath:n})},feed:async e=>{let t=await send({kind:`feed`,pcm:e});if(typeof t.revision!=`number`||t.preview===void 0)throw Error(`Invalid speech stream response.`);return{revision:t.revision,text:t.preview}},finish:async()=>{let e=await send({kind:`finish`});if(typeof e.text!=`string`)throw Error(`Invalid speech stream response.`);return e.text},reset:async()=>{let e=l?.promise;if(e){let t;try{await Promise.race([e.catch(()=>void 0),new Promise((e,n)=>{t=setTimeout(()=>n(/* @__PURE__ */ Error(`Speech stream reset timed out.`)),1e3)})])}finally{clearTimeout(t)}}await send({kind:`reset`})},transcribe:async(e,t,n,r)=>{let i=await send({kind:`transcribe`,pcm:e,options:t,filterSilence:n,vadPath:r});if(typeof i.text!=`string`)throw Error(`Invalid speech process response.`);return{text:i.text}},dispose}}export{loadNativeSpeechModel as n,runNativeSpeechWorker as r,listNativeSpeechGpuDevices as t};
//# sourceMappingURL=native-CCBI-KRc.mjs.map