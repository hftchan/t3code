#!/usr/bin/env node

import"./rolldown-runtime-BNelvbF0.mjs";import*as e from"node:module";import*as t from"node:sea";import*as n from"node:url";import*as r from"node:path";import*as i from"node:child_process";import*as a from"node:fs/promises";function bindAudioCpp(e,t){let n=e.load(t),r=e.pointer(e.opaque()),i=e.pointer(e.opaque()),a=e.pointer(e.opaque()),o=e.pointer(e.opaque()),s=e.pointer(e.opaque()),c=e.pointer(e.opaque()),l=e.struct({backend:`const char *`,device:`int`,threads:`int`}),out=t=>e.out(e.pointer(t)),u={abiVersion:n.func(`audiocpp_abi_version`,`uint32_t`,[]),buildVersion:n.func(`audiocpp_build_version`,`const char *`,[]),lastError:n.func(`audiocpp_last_error`,`const char *`,[]),statusString:n.func(`audiocpp_status_string`,`const char *`,[`int`]),registryCreate:n.func(`audiocpp_registry_create`,`int`,[`const char *`,out(r)]),registryFree:n.func(`audiocpp_registry_free`,`void`,[r]),modelLoad:n.func(`audiocpp_model_load`,`int`,[r,`const char *`,`void *`,`void *`,out(i)]),modelFree:n.func(`audiocpp_model_free`,`void`,[i]),modelFamily:n.func(`audiocpp_model_family`,`const char *`,[i]),modelSupports:n.func(`audiocpp_model_supports`,`int`,[i,`const char *`,`const char *`]),languageCount:n.func(`audiocpp_model_language_count`,`size_t`,[i]),language:n.func(`audiocpp_model_language`,`int`,[i,`size_t`,out(`const char *`)]),sessionCreate:n.func(`audiocpp_session_create`,`int`,[i,`const char *`,`const char *`,e.pointer(l),`void *`,out(a)]),sessionFree:n.func(`audiocpp_session_free`,`void`,[a]),sessionRun:n.func(`audiocpp_session_run`,`int`,[a,o,out(s)]),resultFree:n.func(`audiocpp_result_free`,`void`,[s]),streamStart:n.func(`audiocpp_stream_start`,`int`,[a,o]),streamNextEvent:n.func(`audiocpp_stream_next_event`,`int`,[a,out(c)]),streamReset:n.func(`audiocpp_stream_reset`,`int`,[a]),eventFree:n.func(`audiocpp_event_free`,`void`,[c]),eventAsResult:n.func(`audiocpp_event_as_result`,s,[c]),namedAudioCount:n.func(`audiocpp_result_named_audio_count`,`size_t`,[s]),resultAudio:n.func(`audiocpp_result_audio`,`int`,[s,out(`void *`),out(`size_t`),out(`int`),out(`int`)]),namedAudio:n.func(`audiocpp_result_named_audio`,`int`,[s,`size_t`,out(`const char *`),out(`void *`),out(`size_t`),out(`int`),out(`int`)]),requestCreate:n.func(`audiocpp_request_create`,o,[]),requestFree:n.func(`audiocpp_request_free`,`void`,[o]),requestSetText:n.func(`audiocpp_request_set_text`,`int`,[o,`const char *`,`const char *`]),requestSetOption:n.func(`audiocpp_request_set_option`,`int`,[o,`const char *`,`const char *`]),requestSetAudio:n.func(`audiocpp_request_set_audio`,`int`,[o,`float *`,`size_t`,`int`,`int`]),wordCount:n.func(`audiocpp_result_word_count`,`size_t`,[s]),word:n.func(`audiocpp_result_word`,`int`,[s,`size_t`,out(`const char *`),out(`int64_t`),out(`int64_t`),out(`float`)]),requestSetVoiceAudio:n.func(`audiocpp_request_set_voice_audio`,`int`,[o,`float *`,`size_t`,`int`,`int`])};if(u.abiVersion()>>>16)throw Error(`Unsupported audio.cpp ABI version.`);let check=(e,t)=>{if(e===0)return;let n=u.lastError();throw Error(`audio.cpp ${t} failed (${u.statusString(e)})${n?`: ${n}`:``}`)},d=[null];check(u.registryCreate(null,d),`registry creation`);let openSession=(e,t,n,r)=>{let i=[null];return check(u.sessionCreate(e,`tts`,t,{backend:n,device:0,threads:r},null,i),`${n} session creation`),i[0]},readAudio=t=>{let n=[null],r=[0],i=[0],a=[0];check(Number(u.namedAudioCount(t))>0?u.namedAudio(t,0,[``],n,r,i,a):u.resultAudio(t,n,r,i,a),`audio read`);let o=Number(r[0])*a[0];return{samples:o?e.decode(n[0],e.array(`float`,o,`Typed`)):/* @__PURE__ */ new Float32Array,sampleRate:i[0],channels:a[0]}};return{buildVersion:u.buildVersion(),loadAligner(e,{backend:t,threads:n}){let r=[null];check(u.modelLoad(d[0],e,null,null,r),`model load`);let i=r[0],open=e=>{let t=[null];return check(u.sessionCreate(i,`align`,`offline`,{backend:e,device:0,threads:n},null,t),`${e} session creation`),t[0]},a,o=t;try{if(!u.modelSupports(i,`align`,`offline`))throw Error(`This model does not support forced alignment.`);try{a=open(t)}catch(e){if(t===`cpu`)throw e;o=`cpu`,a=open(`cpu`)}}catch(e){throw u.modelFree(i),e}return{backend:o,align({audio:e,text:t,language:n,options:r={}}){let i=u.requestCreate();if(!i)throw Error(`audio.cpp could not allocate a request.`);let o=[null];try{check(u.requestSetText(i,t,n),`request text`),check(u.requestSetAudio(i,e.samples,e.samples.length/e.channels,e.sampleRate,e.channels),`request audio`);for(let[e,t]of Object.entries(r))check(u.requestSetOption(i,e,t),`request option ${e}`);check(u.sessionRun(a,i,o),`alignment`);let s=[];for(let t=0;t<Number(u.wordCount(o[0]));t++){let n=[``],r=[0],i=[0];check(u.word(o[0],t,n,r,i,[0]),`word read`),s.push({word:n[0],startSeconds:Number(r[0])/e.sampleRate,endSeconds:Number(i[0])/e.sampleRate})}return s}finally{o[0]&&u.resultFree(o[0]),u.requestFree(i)}},dispose(){u.sessionFree(a),u.modelFree(i)}}},loadSpeechModel(e,{backend:t,threads:n}){let r=[null];check(u.modelLoad(d[0],e,null,null,r),`model load`);let i=r[0],a,o=t,s=u.modelSupports(i,`tts`,`streaming`)===1,c=s?`streaming`:`offline`;try{if(!s&&!u.modelSupports(i,`tts`,`offline`))throw Error(`This model does not support text to speech.`);try{a=openSession(i,c,t,n)}catch(e){if(t===`cpu`)throw e;o=`cpu`,a=openSession(i,c,`cpu`,n)}}catch(e){throw u.modelFree(i),e}let l=[];for(let e=0;e<u.languageCount(i);e++){let t=[``];u.language(i,e,t)===0&&t[0]&&l.push(t[0])}return{family:u.modelFamily(i),backend:o,languages:l,stream({text:e,language:t,options:n={},voiceAudio:r}){let i=u.requestCreate();if(!i)throw Error(`audio.cpp could not allocate a request.`);let build=()=>{check(u.requestSetText(i,e,t??null),`request text`);for(let[e,t]of Object.entries(n))check(u.requestSetOption(i,e,t),`request option ${e}`);r&&check(u.requestSetVoiceAudio(i,r.samples,r.samples.length/r.channels,r.sampleRate,r.channels),`voice audio`)};if(!s){let e=!0,close=()=>{e&&(e=!1,u.requestFree(i))};return{next(){if(!e)return;let t=[null];try{return build(),check(u.sessionRun(a,i,t),`synthesis`),readAudio(t[0])}finally{t[0]&&u.resultFree(t[0]),close()}},close}}try{build(),check(u.streamStart(a,i),`stream start`)}finally{u.requestFree(i)}let o=!0,close=()=>{o&&(o=!1,u.streamReset(a))};return{next(){if(!o)return;let e=[null];try{check(u.streamNextEvent(a,e),`synthesis`)}catch(e){throw close(),e}if(!e[0])close();else try{return readAudio(u.eventAsResult(e[0]))}finally{u.eventFree(e[0])}},close}},dispose(){u.sessionFree(a),u.modelFree(i)}}}}}const o=`t3-2026.11.30`,runtime=(e,t,n,r,i,a)=>{let s=`audio-${o}-lib-${e}`;return{filename:s,url:`https://github.com/pingdotgg/audio.cpp/releases/download/${o}/${s}`,size:t,sha256:n,library:r,backend:i,...a?{minimumGlibc:a}:{}}},s={"darwin-arm64":runtime(`macos-arm64-metal.tar.gz`,16899419,`0951913d94916b74bae1d192bfd1a5abf88cff6bf28eec00fd20116c1e26ae08`,`libs/libaudiocpp.0.1.0.dylib`,`metal`),"darwin-x64":runtime(`macos-x64-cpu.tar.gz`,18015764,`90a2ce0cbd12fc5beeaf418a020b6a7aa97165f780c4052484b10a139c0f43f3`,`libs/libaudiocpp.0.1.0.dylib`,`cpu`),"linux-x64":runtime(`linux-x64-vulkan.tar.gz`,49079881,`9d692b5b190dc7da6cb7fbc01bbe9dea1c874e288751a91d392aebb11e3d109a`,`libs/libaudiocpp.so.0.1.0`,`vulkan`,`2.28`),"linux-arm64":runtime(`linux-arm64-vulkan.tar.gz`,42474999,`0abd626817ef0bfed1496f27d0544053427e9168dc531d1d6a6813112fafa12c`,`libs/libaudiocpp.so.0.1.0`,`vulkan`,`2.28`),"win32-arm64":runtime(`windows-arm64-vulkan.zip`,36353028,`45786c59126358fa3d7539f27857585dde5d6ba1f94339e77e6742abe9a83c1e`,`libs/audiocpp.dll`,`vulkan`),"win32-x64":runtime(`windows-x64-vulkan.zip`,36031915,`c6f7e023d869d4d353bb7f42b7086ceda778ed5259adb1caccb723aa03a293ff`,`libs/audiocpp.dll`,`vulkan`)},c={filename:`audio-${o}-espeak-ng-data.bin`,url:`https://github.com/pingdotgg/audio.cpp/releases/download/${o}/audio-${o}-espeak-ng-data.bin`,size:18383744,sha256:`aff34e02fb5c437fe6d8c08ca20b1b1ee2899c40f575e7869681f4244c9fa135`},audioCppRuntime=(e,t)=>s[`${e}-${t}`];let l;const loadLamejs=()=>l??=(async()=>{let t=e.findPackageJSON(`@breezystack/lamejs`,import.meta.url);if(!t)throw Error(`The MP3 encoder package is unavailable.`);let{module:i}=JSON.parse(await a.readFile(t,`utf8`)),o=r.join(r.dirname(t),i);return import(n.pathToFileURL(o).href)})(),u=33554432;function mp3Kbps(e){return e>32e3?64:48}function speechSentenceSpans(e){let t=new Intl.Segmenter(void 0,{granularity:`sentence`});return[...e.matchAll(/[^\n]+/g)].flatMap(e=>[...t.segment(e[0])].flatMap(({segment:t,index:n})=>{let r=t.trim(),i=e.index+n+t.length-t.trimStart().length;return r?[{text:r,start:i,end:i+r.length}]:[]}))}function splitAtPunctuation(e){let t=Math.floor(e.length/2);for(let n of[/[!.?\u2026]\s|[\u3002\uFF01\uFF1F]/g,/[:;]\s|[\uFF1A\uFF1B]/g,/[,\u2014]\s|[\uFF0C\u3001]/g,/\s/g]){let r=[...e.matchAll(n)].map(e=>e.index+e[0].length),i=r.filter(e=>e<=t).at(-1)??r[0];if(i!==void 0&&i>0&&i<e.length)return[e.slice(0,i),e.slice(i)]}let n=Array.from(e);if(n.length<2)return;let r=Math.floor(n.length/2);return[n.slice(0,r).join(``),n.slice(r).join(``)]}const d=/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F1E6}-\u{1F1FF}]|\u{FE0F}|\u{200D}/gu,f=[[/[\u2013\u2011\u2014]/g,`-`],[/_/g,` `],[/[\u201C\u201D]/g,`"`],[/[\u2018\u2019\u00B4`]/g,`'`],[/[[\]|/#\u2192\u2190]/g,` `],[/[\u2665\u2606\u2661\u00A9\\]/g,``],[/@/g,` at `],[/\be\.g\.,/g,`for example,`],[/\bi\.e\.,/g,`that is,`]];function supertonicText(e){let t=e.normalize(`NFKD`).replace(d,``);for(let[e,n]of f)t=t.replace(e,n);return t.split(`
`).map(e=>e.replace(/\s+([,.!?;:'])/g,`$1`).replace(/[ \t]+/g,` `).trim()).join(`
`)}const p=[8e3,11025,12e3,16e3,22050,24e3,32e3,44100,48e3],m=23040;function pcm16Mono(e,t){let n=new Int16Array(Math.floor(e.length/t));for(let r=0;r<n.length;r++){let i=0;for(let n=0;n<t;n++)i+=e[r*t+n];let a=Math.max(-1,Math.min(1,i/t||0));n[r]=a<0?a*32768:a*32767}return n}function wavAudio(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=0,r=0,i=0;for(let a=12;a+8<=e.length;){let o=String.fromCharCode(...e.subarray(a,a+4)),s=t.getUint32(a+4,!0);if(o===`fmt `)n=t.getUint16(a+10,!0),r=t.getUint32(a+12,!0),i=t.getUint16(a+22,!0);else if(o===`data`){if(i!==16||!n)throw Error(`Voice clips must be 16-bit PCM WAV.`);let o=new Float32Array(Math.floor(Math.min(s,e.length-a-8)/2));for(let e=0;e<o.length;e++)o[e]=t.getInt16(a+8+e*2,!0)/32768;return{samples:o,sampleRate:r,channels:n}}a+=8+s+(s&1)}throw Error(`The voice clip has no audio.`)}function peakLimiter(e,t,n=.89){let r=Math.max(1,Math.round(e*.005)),i=1-Math.exp(-1/(e*.15)),a=new Float32Array(r*t),o=new Float32Array(r).fill(1),s=1,run=(e,c)=>{let l=new Float32Array(a.length+e.length);l.set(a),l.set(e,a.length);let u=Math.floor(l.length/t),d=c?u:Math.max(0,u-r),f=new Float32Array(u);for(let e=0;e<u;e++){let r=0;for(let n=0;n<t;n++)r=Math.max(r,Math.abs(l[e*t+n]||0));f[e]=r>n?n/r:1}let p=new Float32Array(u),m=new Int32Array(u),h=0,g=0;for(let e=u-1;e>=0;e--){for(;g>h&&f[m[g-1]]>=f[e];)g--;m[g++]=e,m[h]>=e+r&&h++,p[e]=f[m[h]]}let _=0;for(let e of o)_+=e;let v=new Float32Array(d*t);for(let e=0;e<d;e++){_+=p[e]-(e<r?o[e]:p[e-r]);let n=_/r;s=n<s?n:s+(n-s)*i;for(let n=0;n<t;n++)v[e*t+n]=l[e*t+n]*s}return d>=r?o.set(p.subarray(d-r,d)):o.copyWithin(0,d).set(p.subarray(0,d),r-d),a=l.slice(d*t),v};return{limit:e=>run(e,!1),flush:()=>run(/* @__PURE__ */ new Float32Array,!0)}}function isEncodableFormat(e,t){return p.includes(e)&&(t===1||t===2)}async function streamingMp3Encoder(e,t){let{Mp3Encoder:n}=await loadLamejs(),r=new n(1,e,mp3Kbps(e)),i=t*2,a=/* @__PURE__ */ new Uint8Array;return{push:e=>{let n=a.length?concat([a,e]):e,o=n.length-n.length%i;a=n.slice(o);let s=monoPcm16(n.subarray(0,o),t),c=[];for(let e=0;e<s.length;e+=m)c.push(r.encodeBuffer(s.subarray(e,e+m)));return{pcm:s,mp3:concat(c)}},flush:()=>concat([r.flush()])}}function monoPcm16(e,t){if(t===1){let t=Math.floor(e.byteLength/2);if(e.byteOffset%2==0)return new Int16Array(e.buffer,e.byteOffset,t);let n=new Uint8Array(t*2);return n.set(e.subarray(0,t*2)),new Int16Array(n.buffer)}let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=new Float32Array(Math.floor(e.length/2));for(let e=0;e<r.length;e++)r[e]=n.getInt16(e*2,!0)/32768;return pcm16Mono(r,t)}function concat(e){let t=new Uint8Array(e.reduce((e,t)=>e+t.length,0)),n=0;for(let r of e)t.set(r,n),n+=r.length;return t}const h=`
  const { createRequire, findPackageJSON } = await import("node:module");
  const { readFileSync } = await import("node:fs");
  const { dirname, join } = await import("node:path");
  const { pathToFileURL } = await import("node:url");
  const bindAudioCpp = ${bindAudioCpp.toString()};
  const pcm16Mono = ${pcm16Mono.toString()};
  const peakLimiter = ${peakLimiter.toString()};
  const mp3Kbps = ${mp3Kbps.toString()};
  const splitAtPunctuation = ${splitAtPunctuation.toString()};
  const wavAudio = ${wavAudio.toString()};
  const clips = new Map();
  const packageJson = (name) => {
    const path = findPackageJSON(name, baseUrl);
    if (!path) throw new Error("The " + name + " package is unavailable.");
    return path;
  };
  let model;
  let aligner;
  let lame;
  const loadKoffi = () => {
    const koffiPath = packageJson("koffi");
    return createRequire(koffiPath)(dirname(koffiPath));
  };
  let cancelled = false;
  const reply = (message) => process.send({ type: "t3-synthesis-reply", ...message });
  // lamejs returns Int8Array, which the parent would not recognize as audio bytes.
  const chunk = (bytes) => {
    if (bytes.length)
      process.send({
        type: "t3-synthesis-chunk",
        bytes: new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.length),
      });
  };
  process.on("message", async (message) => {
    if (message.kind === "cancel") {
      cancelled = true;
      return;
    }
    try {
      if (message.kind === "loadAligner") {
        aligner = bindAudioCpp(loadKoffi(), message.libraryPath).loadAligner(message.modelPath, {
          backend: message.backend, threads: message.threads,
        });
        reply({ ok: true, backend: aligner.backend });
      } else if (message.kind === "align") {
        reply({ ok: true, words: aligner.align(message.request) });
      } else if (message.kind === "load") {
        const koffi = loadKoffi();
        const lamePath = packageJson("@breezystack/lamejs");
        const lameEntry = join(dirname(lamePath), JSON.parse(readFileSync(lamePath, "utf8")).module);
        lame = await import(pathToFileURL(lameEntry).href);
        model = bindAudioCpp(koffi, message.libraryPath).loadSpeechModel(message.modelPath, {
          backend: message.backend, threads: message.threads,
        });
        reply({ ok: true, backend: model.backend, languages: model.languages });
      } else if (message.kind === "synthesize") {
        cancelled = false;
        // One encoder across every part keeps the MP3 a single seamless stream.
        let encoder;
        let limiter;
        let format;
        // The line each part of the audio speaks, so its words can be aligned to that text.
        let span;
        const emit = async (samples) => {
          const pcm = pcm16Mono(samples, format.channels);
          if (pcm.length)
            process.send({ type: "t3-synthesis-pcm", pcm, rate: format.sampleRate, span });
          // Encoding a text chunk takes longer than synthesizing it, so send it slice by slice.
          for (let start = 0; start < pcm.length && !cancelled; start += ${m}) {
            chunk(encoder.encodeBuffer(pcm.subarray(start, start + ${m})));
            // Lets IPC deliver the slice, and a cancel arrive, before the next one.
            await new Promise((resolve) => setImmediate(resolve));
          }
        };
        const { voiceClip, ...request } = message.request;
        if (voiceClip && !clips.has(voiceClip)) clips.set(voiceClip, wavAudio(readFileSync(voiceClip)));
        const voiceAudio = voiceClip && clips.get(voiceClip);
        const { lines, ...options } = request;
        const pending = lines.map(({ text, start, end }) => ({ text, span: { start, end } }));
        while (pending.length && !cancelled) {
          const { text, span: line } = pending.shift();
          span = line;
          let spoke = false;
          let stream;
          try {
            stream = model.stream({ ...options, text, ...(voiceAudio && { voiceAudio }) });
            while (!cancelled) {
              const audio = stream.next();
              if (!audio) break;
              spoke = true;
              encoder ??= new lame.Mp3Encoder(1, audio.sampleRate, mp3Kbps(audio.sampleRate));
              format ??= { sampleRate: audio.sampleRate, channels: audio.channels };
              limiter ??= peakLimiter(audio.sampleRate, audio.channels);
              await emit(limiter.limit(audio.samples));
            }
          } catch (error) {
            // A line already partly heard cannot be said again without repeating it.
            if (spoke) throw error;
            // Supertonic refuses a character outside its vocabulary, naming it; drop and retry.
            const unknown = /no entry for codepoint (\\d+)/.exec(String(error));
            const skipped = unknown && text.replaceAll(String.fromCodePoint(Number(unknown[1])), " ");
            // Kokoro refuses a stretch over its phoneme limit without splitting it itself.
            const halves = /exceeds \\d+ symbols/.test(String(error)) && splitAtPunctuation(text);
            if (skipped && skipped !== text) {
              if (skipped.trim()) pending.unshift({ text: skipped, span: line });
            } else if (halves) pending.unshift(...halves.map((half) => ({ text: half, span: line })));
            else throw error;
          } finally {
            stream?.close();
          }
        }
        if (encoder && !cancelled) {
          await emit(limiter.flush());
          chunk(encoder.flush());
        }
        reply({ ok: true });
      }
    } catch (error) {
      reply({ ok: false, error: error instanceof Error ? error.stack ?? error.message : String(error) });
    }
  });
  // Exit teardown under in-flight native inference can crash, so terminate without it.
  process.on("disconnect", () => process.kill(process.pid, "SIGKILL"));
`;async function runLocalSynthesisWorker(){if(!process.send)throw Error(`Speech workers require an IPC channel.`);await Function(`baseUrl`,`return (async () => {${h}})();`)(import.meta.url)}const workerArgs=()=>t.isSea()?[`__speech-worker`,`synthesis`]:[`--input-type=module`,`-e`,`const baseUrl = ${JSON.stringify(import.meta.url)};${h}`];function startWorker(e){e.signal.throwIfAborted();let t=i.spawn(process.execPath,workerArgs(),{stdio:[`ignore`,`ignore`,`inherit`,`ipc`],serialization:`advanced`,env:{...process.env,...e.env,ELECTRON_RUN_AS_NODE:`1`}}),n=!0,r,a={},o=Promise.withResolvers(),fail=e=>{n=!1,r?.reject(e),r=void 0};t.on(`error`,e=>{fail(e),o.resolve()}),t.on(`exit`,(t,n)=>{fail(/* @__PURE__ */ Error(`Speech process exited (${n??t}).`)),e.signal.removeEventListener(`abort`,stop),o.resolve()}),t.on(`message`,e=>{if(typeof e!=`object`||!e||!(`type`in e))return;if(e.type===`t3-synthesis-chunk`){`bytes`in e&&e.bytes instanceof Uint8Array&&a.bytes?.(e.bytes);return}if(e.type===`t3-synthesis-pcm`){`pcm`in e&&e.pcm instanceof Int16Array&&`rate`in e&&typeof e.rate==`number`&&`span`in e&&typeof e.span==`object`&&e.span!==null&&`start`in e.span&&typeof e.span.start==`number`&&`end`in e.span&&typeof e.span.end==`number`&&a.pcm?.(e.pcm,e.rate,{start:e.span.start,end:e.span.end});return}if(e.type!==`t3-synthesis-reply`)return;let t=e,n=r;r=void 0,t.ok?n?.resolve(t):n?.reject(Error(t.error??`The speech process failed.`))});function stop(){fail(/* @__PURE__ */ Error(`Speech process stopped.`)),t.kill(`SIGKILL`)}e.signal.addEventListener(`abort`,stop,{once:!0});let send=e=>{if(!n)return Promise.reject(/* @__PURE__ */ Error(`Speech process stopped.`));if(r)return Promise.reject(/* @__PURE__ */ Error(`Speech process is busy.`));let i=Promise.withResolvers();return r=i,t.send(e,e=>{e&&(i.reject(e),r===i&&(r=void 0))}),i.promise},dispose=async()=>{stop(),await o.promise},load=async t=>{try{return await send({kind:t,libraryPath:e.libraryPath,backend:e.backend,modelPath:e.modelPath,threads:e.threads})}catch(e){throw await dispose(),e}};return{child:t,receivers:a,send,load,dispose,isAlive:()=>n}}async function loadLocalSynthesisModel(e){let t=startWorker(e),n=await t.load(`load`);return{backend:n.backend??`unknown`,languages:Array.isArray(n.languages)?n.languages.filter(e=>typeof e==`string`):[],get alive(){return t.isAlive()},stream:async(e,n,r)=>{t.receivers.bytes=n,t.receivers.pcm=r;try{await t.send({kind:`synthesize`,request:e})}finally{t.receivers.bytes=void 0,t.receivers.pcm=void 0}},cancel:()=>{t.isAlive()&&t.child.send({kind:`cancel`})},dispose:t.dispose}}async function loadLocalAlignmentModel(e){let t=startWorker(e);return{backend:(await t.load(`loadAligner`)).backend??`unknown`,get alive(){return t.isAlive()},align:async e=>{let n=await t.send({kind:`align`,request:e});return Array.isArray(n.words)?n.words:[]},dispose:t.dispose}}export{isEncodableFormat as a,supertonicText as c,audioCppRuntime as d,u as i,c as l,loadLocalSynthesisModel as n,speechSentenceSpans as o,runLocalSynthesisWorker as r,streamingMp3Encoder as s,loadLocalAlignmentModel as t,o as u};
//# sourceMappingURL=localSynthesisWorker-C1_fu3fB.mjs.map