import{B as Ue,a as pe,S as kn,V as Oi,b as Ro,C as en,c as qr,d as Jr,e as Ee,U as Zr,f as Qr,g as Di,I as Gi,D as Hi,h as Io,i as No,R as zo,L as sn,j as Bo,M as Ds,O as tc,k as ec,l as sc,P as ic,m as nc,W as ac,n as Mn,o as oc,p as rc,q as cc,r as lc,s as hc,t as dc,T as fc,N as pc,u as uc}from"./three-core-Bp_HEAwL.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(n){if(n.ep)return;n.ep=!0;const a=e(n);fetch(n.href,a)}})();const Oo="frost-roll-prefs",Fi=new Set,Gs=(s,t)=>typeof s=="number"&&Number.isFinite(s)?Math.min(1,Math.max(0,s)):t,Hs=(s,t)=>typeof s=="boolean"?s:t;function mc(){let s={};try{s=JSON.parse(globalThis.localStorage?.getItem(Oo)??"{}")??{}}catch{}const t=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1;return{music:Gs(s.music,.7),sfx:Gs(s.sfx,.9),shake:Hs(s.shake,!t),calm:Hs(s.calm,t)}}const Ut=mc(),dt=Ut;function Te(s){Ut.music=Gs(s.music,Ut.music),Ut.sfx=Gs(s.sfx,Ut.sfx),Ut.shake=Hs(s.shake,Ut.shake),Ut.calm=Hs(s.calm,Ut.calm);try{globalThis.localStorage?.setItem(Oo,JSON.stringify(Ut))}catch{}for(const t of Fi)t(Ut)}function nn(s){return Fi.add(s),()=>{Fi.delete(s)}}const Tt=document.getElementById("fr-loading"),xc=Tt.querySelector("p"),Tn=Tt.querySelector("button"),gc=Tt.querySelector("i");function Se(s,t){Tt.isConnected||document.body.append(Tt),document.querySelector(".r5-app")?.setAttribute("inert",""),Tt.classList.remove("fr-crossing"),Tt.style.removeProperty("opacity"),Tt.hidden=!1,xc.textContent=s,gc.hidden=!!t,Tn.hidden=!t,Tn.onclick=t??null}function Do(){document.querySelector(".r5-app")?.removeAttribute("inert"),Tt.hidden=!0}const wc={castle:"#7274ab",ice:"#5496bc",candy:"#b0789e",forge:"#955f61"};async function Go(s,t){const e=performance.now(),i=dt.calm||matchMedia("(prefers-reduced-motion: reduce)").matches?0:125;let n=0;for(;Tt.classList.contains("fr-crossing");){const a=n*n*(3-2*n);if(Tt.style.opacity=String(t?1-a:a),n===1)break;await s(),n=i?Math.min(1,(performance.now()-e)/i):1}}async function bc(s,t){Se("Loading "+s.name+"..."),Tt.style.setProperty("--tint",wc[s.theme]),Tt.classList.add("fr-crossing"),await Go(t,!1)}async function yc(s){Tt.classList.add("fr-arrived"),await Go(s,!0),Tt.classList.remove("fr-arrived","fr-crossing"),Tt.style.removeProperty("opacity")}function Ho(s,t=()=>location.reload()){console.error("Frost Roll could not start",s),Se("Could not load the game. Check your connection and try again.",t)}function Fo(s){switch(s){case"jumper":case"bat":case"spitter":return s;case"bombminion":return"fuse";case"boss":return"warning";default:return"walker"}}const jo=s=>s>=3?"freeze3":s===2?"freeze2":"freeze",Uo=s=>Math.min(1,.58+s*.045),Wo=[30,30,50],ji=[20,40,30],En=Array.from({length:24},(s,t)=>[20,20,20+t*6]),$o=s=>En[Math.min(En.length-1,s)],tt=(s,t=s,e)=>({cue:s,hook:t,buzz:e}),vc={jump:tt("jump"),land:tt("land"),shot:tt("shot"),freeze:tt("freeze"),ball_ready:tt("ballReady"),thaw:tt("thaw"),kick:tt("kick","kick",20),ride:{cue:"ride"},sweep:tt("sweep","sweep",14),chain_link:tt("link","sweep",14),ball_drop:{cue:"drop"},ball_bounce:tt("bounce"),ball_burst:tt("burst"),chain_end:{cue:"chainEnd"},wrap:tt("wrap"),loot:tt("loot"),potion_end:{cue:"expire"},windup:tt("walker","windup"),ember:tt("ember"),explode:tt("boom","boom",40),boss_act:{cue:"warning"},boss_slam:tt("slam","boom",40),boss_phase:{cue:"phase"},boss_defeat:tt("defeat","boom",40),boss_hit:tt("bossHit","bossHit",30),player_hurt:tt("hurt","hurt",Wo),respawn:{cue:"respawn"},wraith_spawn:tt("hurry"),all_clear:tt("perfect","clear",ji),stage_clear:tt("clear","clear",ji),game_over:tt("lose")};function Ui(s,t={cue:"step"}){const e=vc[s.type];switch(t.cue=e.cue,t.hook=e.hook,t.buzz=e.buzz,t.step=t.gain=void 0,s.type){case"land":t.gain=Uo(s.value??6);break;case"freeze":t.cue=s.value==null?"chip":jo(s.value);break;case"sweep":case"chain_link":t.step=s.combo;break;case"ball_burst":t.buzz=$o(s.value??0);break;case"chain_end":t.gain=(s.combo??1)<3?.45:1;break;case"loot":if(s.kind&&s.kind!=="candy")switch(t.hook="potion",s.kind){case"ticket":case"speed":case"power":case"range":t.cue=s.kind;break;default:t.cue="potion"}break;case"windup":t.cue=Fo(s.kind??"");break;case"explode":s.kind==="boulder"&&(t.cue="boulder",t.hook="bounce",t.buzz=void 0);break;case"boss_hit":(s.value??1)>2&&(t.cue="heavy");break;case"boss_act":if(s.label?.endsWith("_windup"))t.hook="windup";else switch(s.label){case"roar":t.cue=t.hook="roar";break;case"breath":t.cue="breath",t.hook="ember";break;case"rest":t.cue="open";break;case"throw":t.cue="toss";break;case"dive":case"rain":case"leap":t.cue=s.label;break;case"walk":t.cue="land",t.gain=.9;break;case"slam":case"dead":case"idle":return}break}return t}const Xo="retro5_2026_v1";function De(){return{highScore:0,unlockedStage:1,starsByStage:{},bestTimesMs:{},customCount:0,lastPlayedAt:0}}function Qs(){return{version:1,settings:{muted:!1,musicVolume:.42,sfxVolume:.72,haptics:!0,visualTier:"ultra",autoAction:{"frost-roll":!0,"aero-pop":!0,"pogo-relic":!0,"turbo-ridge":!1,"crypt-digger":!1},cameraMode:"overview"},games:{"frost-roll":De(),"aero-pop":De(),"pogo-relic":De(),"turbo-ridge":De(),"crypt-digger":De()},ghosts:{},customLevels:{}}}function Rt(){try{const s=localStorage.getItem(Xo);if(!s)return Qs();const t=JSON.parse(s),e=Qs();if(!t||typeof t!="object")return e;if(t.settings&&(e.settings={...e.settings,...t.settings,autoAction:{...e.settings.autoAction,...t.settings.autoAction??{}}}),t.games)for(const i of Object.keys(e.games))t.games[i]&&(e.games[i]={...De(),...t.games[i]});return t.ghosts&&(e.ghosts=t.ghosts),t.customLevels&&(e.customLevels=t.customLevels),e}catch{return Qs()}}function Le(s){try{localStorage.setItem(Xo,JSON.stringify(s))}catch{}}const et={load(){return Rt()},getSettings(){return Rt().settings},updateSettings(s){const t=Rt();return t.settings={...t.settings,...s,autoAction:s.autoAction?{...t.settings.autoAction,...s.autoAction}:t.settings.autoAction},Le(t),t.settings},setAutoAction(s,t){const e=Rt();e.settings.autoAction[s]=t,Le(e)},getProgress(s){return Rt().games[s]},recordStageClear(s,t,e,i=3,n){const a=Rt(),o=a.games[s];o.lastPlayedAt=Date.now(),e>o.highScore&&(o.highScore=e),t+1>o.unlockedStage&&(o.unlockedStage=t+1);const r=o.starsByStage[t]??0;if(i>r&&(o.starsByStage[t]=Math.min(3,Math.max(1,i))),n!==void 0&&n>0){const c=o.bestTimesMs[t];(!c||n<c)&&(o.bestTimesMs[t]=Math.round(n))}return Le(a),o},updateHighScore(s,t){const e=Rt(),i=e.games[s];i.lastPlayedAt=Date.now(),t>i.highScore&&(i.highScore=t,Le(e))},saveGhost(s,t){const e=Rt();e.ghosts[s]=t,Le(e)},loadGhost(s){return Rt().ghosts[s]??null},saveCustomLevels(s,t){const e=Rt();e.customLevels[s]=t,e.games[s].customCount=t.length,Le(e)},loadCustomLevels(s){return Rt().customLevels[s]??[]},getTotalStars(){const s=Rt();let t=0;for(const e of Object.keys(s.games))for(const i of Object.values(s.games[e].starsByStage))t+=i;return t},getTotalCleared(){const s=Rt();let t=0;for(const e of Object.keys(s.games))t+=Object.keys(s.games[e].starsByStage).length;return t}},kc={hub:{bpm:112,wave:"triangle",bass:[48,0,48,0,55,0,55,0,53,0,53,0,50,0,55,0],lead:[72,0,76,79,84,0,79,76,77,0,81,79,74,0,79,0]},"frost-roll":{bpm:132,wave:"square",bass:[50,0,57,0,53,0,57,0,55,0,62,0,52,0,57,0],lead:[74,77,81,0,84,81,77,0,79,81,82,81,79,76,74,0]},"aero-pop":{bpm:138,wave:"triangle",bass:[48,55,52,55,50,57,53,57,48,55,52,55,55,62,59,62],lead:[76,79,84,83,81,79,76,74,72,74,76,79,81,79,77,0]},"pogo-relic":{bpm:128,wave:"triangle",bass:[45,0,52,0,48,0,55,0,50,0,57,0,52,0,59,0],lead:[69,72,76,0,79,76,72,74,76,79,81,79,76,74,72,0]},"turbo-ridge":{bpm:146,wave:"sawtooth",bass:[40,40,43,40,45,45,43,40,38,38,41,38,43,43,45,43],lead:[64,0,67,69,71,0,69,67,62,0,65,67,69,71,76,0]},"crypt-digger":{bpm:118,wave:"triangle",bass:[43,0,50,48,46,0,53,50,45,0,52,50,43,0,48,46],lead:[67,70,74,0,72,70,67,0,69,72,75,74,72,69,67,0]}};function Sn(s){return 440*Math.pow(2,(s-69)/12)}class Mc{ctx=null;masterGain=null;bgmGain=null;sfxGain=null;muted=!1;musicVol=.35;sfxVol=.72;haptics=!0;bgmTimer=null;bgmTheme=null;bgmStep=0;engineOsc=null;engineGain=null;lastSfxTime={};constructor(){const t=et.getSettings();this.muted=t.muted,this.musicVol=t.musicVolume,this.sfxVol=t.sfxVolume,this.haptics=t.haptics}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.bgmGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.bgmGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.applyVolumes()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}applyVolumes(){if(!this.masterGain||!this.bgmGain||!this.sfxGain||!this.ctx)return;const t=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:1,t,.02),this.bgmGain.gain.setTargetAtTime(this.musicVol*.14,t,.04),this.sfxGain.gain.setTargetAtTime(this.sfxVol*.38,t,.02)}setMuted(t){this.muted=t,et.updateSettings({muted:t}),this.applyVolumes()}isMuted(){return this.muted}toggleMute(){return this.setMuted(!this.muted),this.muted}vibrate(t){if(!(!this.haptics||this.muted))try{navigator.vibrate?.(t)}catch{}}throttle(t,e){const i=performance.now(),n=this.lastSfxTime[t]??0;return i-n<e?!1:(this.lastSfxTime[t]=i,!0)}startBgm(t){this.bgmTheme=t,this.bgmTimer!==null&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null);const e=kc[t],i=60/e.bpm/2*1e3;this.bgmStep=0,this.bgmTimer=window.setInterval(()=>{if(!this.ctx||this.ctx.state!=="running"||this.muted||document.hidden||!this.bgmGain)return;const n=this.ctx.currentTime,a=e.bass[this.bgmStep%e.bass.length],o=e.lead[this.bgmStep%e.lead.length];if(a>0){const r=this.ctx.createOscillator(),c=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(Sn(a),n),c.gain.setValueAtTime(.45,n),c.gain.exponentialRampToValueAtTime(.001,n+i/1e3*.92),r.connect(c).connect(this.bgmGain),r.start(n),r.stop(n+i/1e3)}if(o>0){const r=this.ctx.createOscillator(),c=this.ctx.createGain();r.type=e.wave,r.frequency.setValueAtTime(Sn(o),n);const h=this.ctx.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(e.wave==="sawtooth"?1400:2200,n),c.gain.setValueAtTime(.22,n),c.gain.exponentialRampToValueAtTime(.001,n+i/1e3*.85),r.connect(h).connect(c).connect(this.bgmGain),r.start(n),r.stop(n+i/1e3)}this.bgmStep+=1},i)}stopBgm(){this.bgmTimer!==null&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null)}tone(t,e,i,n="sine",a=.5,o){if(o&&!this.throttle(o,35)||!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running")return;const r=this.ctx.currentTime,c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type=n,c.frequency.setValueAtTime(Math.max(40,t),r),e!==t&&c.frequency.exponentialRampToValueAtTime(Math.max(40,e),r+i),h.gain.setValueAtTime(a,r),h.gain.exponentialRampToValueAtTime(.001,r+i),c.connect(h).connect(this.sfxGain),c.start(r),c.stop(r+i+.02)}noise(t,e=1200,i=.35,n){if(n&&!this.throttle(n,45)||!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running")return;const a=this.ctx.currentTime,o=Math.max(1,Math.floor(this.ctx.sampleRate*t)),r=this.ctx.createBuffer(1,o,this.ctx.sampleRate),c=r.getChannelData(0);for(let f=0;f<o;f++)c[f]=Math.random()*2-1;const h=this.ctx.createBufferSource();h.buffer=r;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(e,a);const d=this.ctx.createGain();d.gain.setValueAtTime(i,a),d.gain.exponentialRampToValueAtTime(.001,a+t),h.connect(l).connect(d).connect(this.sfxGain),h.start(a)}playJump(){this.tone(240,560,.12,"triangle",.55,"jump")}playShot(){this.tone(520,290,.08,"sine",.38,"shot"),this.noise(.05,1900,.16,"shotn")}playBubbleBlow(){this.tone(320,680,.09,"sine",.42,"blow")}playBubblePop(t=0){const e=Math.pow(2,Math.min(12,t)/12);this.tone(380*e,920*e,.085,"sine",.6),this.noise(.04,2400*e,.22),this.vibrate(10)}playComboHit(t){const e=Math.pow(2,Math.min(14,t)/12);this.tone(260*e,520*e,.12,"triangle",.62),this.vibrate(14)}playKick(){this.tone(180,75,.13,"square",.55,"kick"),this.noise(.09,650,.35,"kickn"),this.vibrate(18)}playBounce(t=!1){const e=t?310:220;this.tone(e,e*2.4,t?.18:.12,"triangle",.65,"bounce"),this.vibrate(t?18:10)}playCollect(t=0){const e=Math.pow(2,Math.min(10,t)/12);this.tone(660*e,990*e,.09,"sine",.45,"collect")}playDig(){this.tone(190,90,.16,"sawtooth",.35,"dig"),this.noise(.14,900,.32,"dign"),this.vibrate(12)}playHurt(){this.tone(320,95,.28,"sawtooth",.58,"hurt"),this.noise(.18,420,.28,"hurtn"),this.vibrate([25,30,40])}playWin(){[523.25,659.25,783.99,1046.5].forEach((e,i)=>{window.setTimeout(()=>this.tone(e,e*1.01,.24,"triangle",.58),i*95)}),this.vibrate([20,40,30])}playLose(){[392,349.23,311.13,261.63].forEach((e,i)=>{window.setTimeout(()=>this.tone(e,e*.94,.28,"sawtooth",.35),i*115)})}playCoolStrip(){this.tone(640,1320,.22,"sine",.45,"cool"),this.noise(.18,3200,.25,"cooln")}updateBikeEngine(t,e,i,n){if(!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running"){this.engineGain&&this.ctx&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.05);return}if(!t){this.engineGain&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.06);return}if(!this.engineOsc||!this.engineGain){this.engineOsc=this.ctx.createOscillator(),this.engineOsc.type="sawtooth";const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=520,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineOsc.connect(o).connect(this.engineGain).connect(this.sfxGain),this.engineOsc.start()}const a=55+e*105+(i?42:0)+n*24;this.engineOsc.frequency.setTargetAtTime(a,this.ctx.currentTime,.04),this.engineGain.gain.setTargetAtTime(i?.22:.12,this.ctx.currentTime,.05)}}const lt=new Mc,Yo=24e3,Vo={step:[105,-35,"snow",0],jump:[225,-24,"wood",1],land:[165,-29,"snow",1],shot:[145,-28,"snow",1],freeze:[210,-25,"glass",1],freeze2:[235,-25,"glass",1],freeze3:[255,-25,"glass",1],ballReady:[475,-21,"glass",2],thaw:[345,-24,"wood",1],kick:[290,-20,"drum",2],roll:[240,-33,"snow",0],ride:[420,-23,"wood",1],sweep:[325,-20,"glass",2],link:[325,-20,"glass",2],bounce:[215,-25,"drum",1],drop:[180,-29,"wood",1],burst:[570,-19,"drum",2],chainEnd:[420,-24,"glass",1],wrap:[395,-24,"wood",1],loot:[235,-26,"glass",1],potion:[620,-22,"glass",2],ticket:[470,-23,"glass",1],expire:[425,-25,"wood",1],walker:[300,-23,"wood",2],jumper:[305,-24,"wood",1],bat:[265,-24,"glass",2],spitter:[330,-23,"wood",2],fuse:[525,-22,"snow",2],ember:[290,-24,"snow",1],boom:[640,-19,"drum",2],boulder:[315,-23,"drum",1],warning:[510,-21,"wood",2],roar:[960,-19,"drum",2],breath:[640,-22,"snow",2],dive:[520,-22,"wood",2],rain:[635,-22,"snow",2],leap:[350,-23,"drum",1],toss:[350,-23,"wood",1],open:[530,-22,"glass",2],slam:[660,-19,"drum",2],phase:[580,-22,"glass",2],defeat:[1230,-19,"drum",3],bossHit:[325,-21,"drum",2],heavy:[430,-19,"drum",2],chip:[135,-27,"glass",1],hurt:[490,-19,"wood",3],respawn:[620,-23,"glass",1],hurry:[970,-21,"wood",2],perfect:[820,-21,"glass",2],clear:[1260,-19,"glass",3],lose:[1440,-20,"wood",3]},Tc=Object.keys(Vo);function Ko(s){switch(s){case"step":case"shot":case"land":case"roll":case"freeze":case"freeze2":case"freeze3":case"chip":case"jump":case"loot":case"bounce":return 3;case"link":case"sweep":return 11;default:return 1}}Tc.flatMap(s=>Array.from({length:Ko(s)},(t,e)=>({cue:s,index:e})));const $e=s=>s==="win"||s==="lose"||s==="ending";function Ec(){return Float32Array.from({length:2049},(s,t)=>{const e=(t-1024)/1024;return Math.abs(e)<.7?e:Math.sign(e)*(.7+.18*Math.tanh((Math.abs(e)-.7)/.18))})}function Sc(s){const t=s.createGain(),e=s.createGain(),i=s.createGain(),n=s.createGain(),a=s.createWaveShaper();return a.curve=Ec(),t.gain.value=e.gain.value=i.gain.value=0,n.connect(e),e.connect(s.createStereoPanner()).connect(t),i.connect(t),t.connect(a).connect(s.destination),{ctx:s,gate:t,music:e,fx:i,duck:n}}function An(s,t){const e=s.createBuffer(1,t.length,Yo);return e.copyToChannel(t,0),e}function Xt(s,t,e,i=.005){const n=s.value;s.cancelAndHoldAtTime?s.cancelAndHoldAtTime(t):s.cancelScheduledValues(t),s.setValueAtTime(n,t),s.linearRampToValueAtTime(e,t+i)}class us{constructor(t,e){this.ctx=t,this.level=t.createGain(),this.pan=t.createStereoPanner(),this.level.connect(this.pan).connect(e)}ui=!1;source;level;pan;release=()=>{this.source=void 0};play(t,e,i,n,a,o=!1,r=!1){if(this.source)return!1;this.ui=r;const c=this.source=this.ctx.createBufferSource();c.buffer=t,c.loop=o,c.playbackRate.value=n,c.connect(this.level),this.pan.pan.value=Pn(e);const h=this.ctx.currentTime;return this.level.gain.cancelScheduledValues(h),this.level.gain.setValueAtTime(i,h),c.onended=this.release,c.start(h+a),!0}stop(t=!1){if(!this.source||t&&this.ui)return;const e=this.ctx.currentTime;Xt(this.level.gain,e,0),this.source.stop(e+.005)}roll(t,e,i){if(!this.source)return;const n=this.ctx.currentTime;Xt(this.level.gain,n,e),Xt(this.pan.pan,n,Pn(t)),Xt(this.source.playbackRate,n,i)}}const Pn=s=>Math.min(.67,Math.max(-.67,s/12));class Ac{constructor(t,e,i,n,a,o){this.bus=t,this.song=e;const{ctx:r,duck:c}=t,{score:h,rhythm:l}=e;this.level=r.createGain(),this.level.connect(c),this.main=r.createBufferSource(),this.main.buffer=h,this.main.loop=!0,this.main.connect(this.level),this.main.onended=()=>o(this),l&&(this.pulse=r.createBufferSource(),this.pulse.loop=!0,this.pulse.buffer=l,this.pulse.playbackRate.value=8*l.duration/h.duration,this.layer=r.createGain(),this.layer.gain.value=a?1:0,this.pulse.connect(this.layer).connect(this.level)),this.started=r.currentTime,this.level.gain.setValueAtTime(0,this.started),this.level.gain.linearRampToValueAtTime(1,this.started+n),this.main.start(this.started,i%h.duration),this.pulse&&l&&this.pulse.start(this.started,i*this.pulse.playbackRate.value%l.duration)}started;level;layer;pulse;main;intensity(t){this.layer&&Xt(this.layer.gain,this.bus.ctx.currentTime,t?1:0,.085)}stop(t){const e=this.bus.ctx.currentTime;return Xt(this.level.gain,e,0,t),this.main.stop(e+t),this.pulse?.stop(e+t),e-this.started}}const Pc=new Set(["kick","burst","boom","slam","roar","heavy","bossHit","hurt","perfect","defeat"]),ms=[1,.984,1.018,.993],Ln=10**(-5/20);class Lc{bus;common;worker;waiting=[];effects={};accents={};slots=[];jingles=[];bed;lastSpeed=0;lastX=0;balls=0;counts={};last={};theme;song;track;fading=new Set;offset=0;nextChain=0;intense=!1;paused=!1;result;pendingUi;enabled=!1;muted=lt.isMuted();listening=!1;wake=()=>{if(!this.bus||document.hidden)return;const{ctx:t}=this.bus,e=t.state;(e==="suspended"||e==="interrupted")&&t.resume().catch(()=>{})};unlock=t=>{if(!(!t.isTrusted||document.hidden)){if(!this.bus){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;try{this.bus=Sc(new e({latencyHint:"interactive"}))}catch{return}const{ctx:i,fx:n,music:a}=this.bus;i.addEventListener("statechange",this.wake);for(let o=0;o<17;o++)this.slots.push(new us(i,n));this.jingles.push(new us(i,a),new us(i,a)),this.bed=new us(i,n),nn(this.volumes),this.volumes(),this.sync();for(const o of this.waiting)this.receive(o);this.waiting.length=0,!this.common&&!this.accents.tap&&this.preload(),this.theme&&this.load(this.theme)}this.wake()}};listen(){if(!this.listening){this.listening=!0,this.preload();for(const t of["pointerdown","touchend","keydown","click"])window.addEventListener(t,this.unlock,!0);document.addEventListener("visibilitychange",()=>{this.wake(),this.sync()}),window.addEventListener("pageshow",this.wake),window.addEventListener("focus",this.wake),window.addEventListener("storage",()=>this.setMute(et.getSettings().muted)),window.addEventListener("click",()=>this.sync())}}volumes=()=>{if(!this.bus)return;const{ctx:t,music:e,fx:i}=this.bus;Xt(e.gain,t.currentTime,dt.music),Xt(i.gain,t.currentTime,dt.sfx)};sync(){this.setMute(lt.isMuted())}setMute(t){if(this.muted=t,!this.bus?.gate)return;const e=!document.hidden&&!this.muted;e!==this.enabled&&(this.enabled=e,Xt(this.bus.gate.gain,this.bus.ctx.currentTime,e?1:0),e?this.playTrack():(this.stopTrack(.005),this.silence()))}pause(t){this.paused!==t&&(this.paused=t,t?(this.stopTrack(.005),this.silence()):(this.wake(),this.sync(),this.playTrack()))}start(t){lt.stopBgm();const e=t!==this.theme;e&&(this.song=void 0,this.theme=t),this.offset=this.nextChain=0,this.result=void 0,this.pendingUi&&$e(this.pendingUi)&&(this.pendingUi=void 0),this.paused=!1,this.intensity(!1),this.counts={},this.last={},this.bus&&(this.silence(!0),Xt(this.bus.duck.gain,this.bus.ctx.currentTime,1),this.sync(),e||!this.song&&!this.worker?this.load(t):this.playTrack())}preload(){try{const t=this.common=new Worker(new URL(""+new URL("worker-5zwf6AcA.js",import.meta.url).href,import.meta.url),{type:"module"});t.onmessage=({data:e})=>{this.bus?this.receive(e):this.waiting.push(e)},t.onerror=()=>{this.common=void 0},t.postMessage("common")}catch{this.common=void 0}}receive(t){if(!this.bus)return;const{id:e,index:i,samples:n}=t,a=An(this.bus.ctx,n);i<0?(this.accents[e]=a,e===this.pendingUi&&(this.pendingUi=void 0,this.accent(e,0,0,!0))):((this.effects[e]??=[])[i]=a,e==="roll"&&i===0&&this.bed?.play(a,0,0,1,0,!0))}load(t){if(!this.bus)return;this.worker?.terminate();const{ctx:e}=this.bus;let i;try{const n=this.worker=new Worker(new URL(""+new URL("worker-5zwf6AcA.js",import.meta.url).href,import.meta.url),{type:"module"});n.onerror=()=>{this.worker===n&&(this.worker=void 0)},n.onmessage=({data:a})=>{if(this.worker!==n)return;const{id:o,samples:r}=a;if(o==="rhythm"){i=An(e,r);return}if(o!=="score"){this.receive(a);return}const c=e.createBuffer(1,r.length,Yo);let h=0;const l=()=>{if(this.worker!==n)return;const d=Math.min(h+65536,r.length);c.copyToChannel(r.subarray(h,d),0,h),h=d,h<r.length?setTimeout(l,0):(this.worker=void 0,this.song={score:c,rhythm:i},this.playTrack())};l()},n.postMessage(t)}catch{this.worker=void 0}}playTrack(){if(!this.bus||!this.enabled||!this.song||this.paused||this.result||this.track?.song===this.song||this.fading.size)return;const t=!!this.track;t&&this.stopTrack(.6),this.track=new Ac(this.bus,this.song,t?0:this.offset,t?.6:.005,this.intense,this.released),t&&(this.offset=0)}released=t=>{this.fading.delete(t),this.playTrack()};stopTrack(t){if(this.track){for(const e of this.fading)e.stop(.005);this.fading.add(this.track),this.offset+=this.track.stop(t),this.track=void 0}}intensity(t){t!==this.intense&&(this.intense=t,this.track?.intensity(t))}silence(t=!1){for(const e of this.slots)e.stop(t);for(const e of this.jingles)e.stop();this.roll(0,1,0)}roll(t,e,i){(!this.bed||!this.effects.roll||!this.enabled||this.paused||this.result)&&(i=0),!(i===this.balls&&(!i||t===this.lastX&&e===this.lastSpeed))&&(this.balls=i,this.lastX=t,this.lastSpeed=e,this.bed?.roll(t,i?Math.min(1.24,.92+i*.08):0,e))}ui(t){if($e(t)){if(this.result===t)return;this.result=t,this.stopTrack(.3),this.roll(0,1,0);for(const e of this.jingles)e.stop()}this.enabled&&(this.accents[t]?this.accent(t,0,0,!0):(!this.pendingUi||!$e(this.pendingUi)||$e(t))&&(this.pendingUi=t))}accent(t,e,i=0,n=!1){const a=this.accents[t];if(!a||!this.enabled)return;if($e(t)){for(const r of this.jingles)if(r.play(a,e,1,1,0))break;return}const o=this.counts[t]??0;this.counts[t]=o+1,this.trigger(a,n?3:2,e,1,ms[o%ms.length],i,n)}play(t,e=0,i=1,n=1,a){if(!this.enabled||!this.bus||!this.theme||this.paused||this.result)return;const{ctx:o,duck:r}=this.bus,c=o.currentTime,h=t==="link"||t==="sweep";if(!h&&c-(this.last[t]??-1)<.033)return;if(this.last[t]=c,a&&navigator.userActivation?.hasBeenActive!==!1&&lt.vibrate(a),t==="clear"||t==="lose"){this.ui(t==="clear"?"win":"lose");return}if(t==="range"||t==="speed"||t==="power"||t==="heart"||t==="scatter"){this.accent(t,e);return}if(dt.sfx<=0)return;Pc.has(t)&&(Xt(r.gain,c,Ln),r.gain.setValueAtTime(Ln,c+.295),r.gain.linearRampToValueAtTime(1,c+.3));const l=this.counts[t]??0;this.counts[t]=l+1;const d=h?Math.max(0,Math.min(10,i-1)):l%Ko(t),f=this.effects[t]?.[d]??this.effects[t]?.[0]??this.accents.tap;let p=0;(t==="kick"||h)&&(p=h?Math.min(.04,Math.max(0,this.nextChain-c)):0,this.nextChain=c+p+.02),f&&this.trigger(f,Vo[t][3],e,n,ms[l%ms.length],p),t==="hurt"&&this.accent("heart",e,.19),(t==="burst"||t==="perfect"||t==="sweep"&&i===1)&&this.accent("scatter",e,.115)}trigger(t,e,i,n,a,o,r=!1){const c=this.slots.length-(3-e)*2;for(let h=0;h<c&&!this.slots[h].play(t,i,n,a,o,!1,r);h++);}}const S={playerHw:.36,playerH:1.3,runSpeed:5.8,groundAccel:62,groundBrake:78,airAccel:44,jumpV:13.4,gravityUp:28,gravityDown:36,maxFall:17,jumpCut:.45,jumpBuffer:.1,coyote:.08,dropTime:.22,shotCooldown:.22,kickReach:.55,pushSpeed:2.9,autoKickPush:.42,hurtTime:.7,invuln:2.2,maxLives:5,rideMax:2.6,rideJump:1.12,speedMul:1.3,giantTime:7,potionTime:20,shotSpeed:11.5,shotLift:1.6,shotGravity:9.5,shotLife:.4,shotLifeFar:.68,shotR:.22,thawTime:3.8,ballTime:8.5,ballShake:1.5,ballR:.66,rollSpeed:10.6,rollMin:8,rollMax:15,rollGravity:30,slopeAccel:9,kickHop:1.5,highKick:14.2,rollReturn:6,maxBounces:3,maxWraps:3,rollTime:7,freezePts:20,ballPts:100,chainBase:500,chainMax:8e3,wraithTime:100,wraithSpeed:1.9,finishRoll:.85,clearDelay:1.1},qo=1/60,os={walker:[.5,1.05],spitter:[.56,.95],jumper:[.44,1.25],bat:[.5,.8],bombminion:[.44,1.05],yeti:[1.3,3.5],dragon:[1.7,2.9]},D=1/30,Wt=new Lc;let ti=0,_e=0,ei=0,si=1,Qt;const Fs=Object.create(null),Wi={cue:"step"};function Jo(s,t){Wt.play(s.cue,t,s.step,s.gain,s.buzz)}function ot(s,t,e=1,i=1,n){if(Qt)for(let a=Fs[s]??0;a<Qt.length;a++){const o=Qt[a],r=Ui(o,Wi);if(r?.hook===s){Fs[s]=a+1,Jo(r,o.x);return}}Wt.play(t,0,e,i,n)}const P={listen(){Wt.listen()},ui(s){Wt.ui(s)},menu(s){Wt.start(s)},start(s){ti=_e=ei=0,si=1,Qt=void 0,Wt.start(s)},pause(s){Wt.pause(s)},sync(){Wt.sync()},prepare(s,t,e){Qt=s;const i=Math.floor(t.walked*4.7/Math.PI);i>ti&&t.onGround&&t.state==="normal"&&Wt.play("step",t.x),ti=i;let n=0,a=0,o=0,r=0;for(let c=0;c<e.length;c++){const h=e[c];h.state!=="dead"&&r++,h.state==="rolling"&&h.onGround&&(n+=h.x,a+=Math.abs(h.vx),o++)}ei=o?n/o:0,si=o?a/(S.rollSpeed*o):1;for(let c=0;c<s.length;c++){const h=s[c],l=Ui(h,Wi)?.hook;l&&(Fs[l]=0),!((h.combo??0)<3)&&(h.type==="sweep"||h.type==="chain_link"?(h.combo===3||_e===0)&&_e++:h.type==="chain_end"&&_e&&_e--)}Wt.intensity(_e>0||r<=1)},flush(){if(Qt){for(let s=0;s<Qt.length;s++){const t=Qt[s],e=Ui(t,Wi);e&&(!e.hook||s>=Fs[e.hook])&&Jo(e,t.x)}Qt=void 0}},jump(){ot("jump","jump")},land(s){ot("land","land",1,Uo(s))},shot(){ot("shot","shot")},freeze(s){ot("freeze",jo(s))},ballReady(){ot("ballReady","ballReady")},thaw(){ot("thaw","thaw")},kick(){ot("kick","kick",1,1,20)},roll(s,t){Wt.roll(ei,si,t)},sweep(s){ot("sweep","sweep",s,1,14)},bounce(){ot("bounce","bounce")},burst(s){ot("burst","burst",1,1,$o(s))},loot(){ot("loot","loot")},potion(){ot("potion","potion")},windup(s){ot("windup",Fo(s))},ember(){ot("ember","ember")},boom(){ot("boom","boom",1,1,40)},roar(){ot("roar","roar")},bossHit(s){ot("bossHit",s>2?"heavy":"bossHit",1,1,30)},chip(){ot("chip","chip")},hurt(){ot("hurt","hurt",1,1,Wo)},wrap(){ot("wrap","wrap")},hurry(){ot("hurry","hurry")},clear(){ot("clear","clear",1,1,ji)},lose(){ot("lose","lose")}};class _c{constructor(t){this.deck=t;const e=t.querySelector(".r5-dpad-cross");this.left=e.querySelector('[aria-label="Left"]'),this.right=e.querySelector('[aria-label="Right"]'),e.addEventListener("pointerdown",n=>{n.target!==this.left&&n.target!==this.right||(n.preventDefault(),n.stopPropagation(),this.pointer===-1&&(this.pointer=n.pointerId,e.setPointerCapture(n.pointerId),this.mid=(this.left.getBoundingClientRect().right+this.right.getBoundingClientRect().left)/2,this.turn(n.target===this.left?-1:1)))},!0),e.addEventListener("pointermove",n=>{if(this.pointer!==n.pointerId)return;const a=n.clientX-this.mid;Math.abs(a)>5&&Math.sign(a)!==this.held&&this.turn(Math.sign(a))});const i=n=>{this.pointer===n.pointerId&&(this.pointer=-1,this.held=0,this.left.classList.remove("is-active"),this.right.classList.remove("is-active"))};e.addEventListener("pointerup",i),e.addEventListener("lostpointercapture",i),window.addEventListener("pointercancel",()=>this.clear()),window.addEventListener("blur",()=>this.clear()),t.closest(".r5-app")?.addEventListener("contextmenu",n=>n.preventDefault())}pointer=-1;mid=0;held=0;tap=0;left;right;turn(t){this.tap=this.held=t,this.left.classList.toggle("is-active",t<0),this.right.classList.toggle("is-active",t>0)}sample(t){const e=this.held||this.tap;return this.tap=0,e&&(t.moveX=e,t.left=e<0,t.right=e>0),t}clear(){this.pointer=-1,this.tap=this.held=0;for(const t of this.deck.querySelectorAll(".is-active"))t.classList.remove("is-active")}}const Cc="button, a, input, select, label";class Rc{down=!1;tap=!1;constructor(t,e,i=window){t.addEventListener("pointerdown",a=>{const o=a;o.pointerType!=="mouse"||o.button!==0||!e()||o.target.closest(Cc)||(o.preventDefault(),this.down=this.tap=!0)});const n=a=>{const o=a;o.pointerType==="mouse"&&!(o.buttons&1)&&(this.down=!1)};i.addEventListener("pointerup",n),i.addEventListener("pointermove",n),i.addEventListener("pointercancel",()=>this.clear()),i.addEventListener("blur",()=>this.clear())}sample(t){return this.tap&&(t.actionAPressed=!0),(this.tap||this.down)&&(t.actionAHeld=!0),this.tap=!1,t}clear(){this.down=this.tap=!1}}function Ic(s){return s==="dig"?{jump:["Space","KeyG","KeyK"],actionA:["KeyZ","KeyQ","KeyJ"],actionB:["KeyX","KeyE","KeyL","KeyC"]}:{jump:["Space","KeyK","KeyZ"],actionA:["KeyJ","KeyX","Enter","ShiftLeft","ShiftRight"],actionB:["KeyL","KeyC","KeyE","KeyQ"]}}const Ce=.115,_n=200;class Nc{state={left:!1,right:!1,up:!1,down:!1,moveX:0,moveY:0,jumpHeld:!1,jumpPressed:!1,actionAHeld:!1,actionAPressed:!1,actionBHeld:!1,actionBPressed:!1,pausePressed:!1,rewindPressed:!1,jumpBufferTimer:0,actionABufferTimer:0,actionBBufferTimer:0};keys=new Set;touchFlags={left:!1,right:!1,up:!1,down:!1,jump:!1,actionA:!1,actionB:!1};taps=new Map;prevPad={jump:!1,a:!1,b:!1,start:!1};touchStickX=0;touchStickY=0;touchRoot=null;externalPauseQueued=!1;externalRewindQueued=!1;enabled=!0;keymapMode="default";onKeyDown=t=>{const e=t.code;if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e)){const i=t.target;(!i||i.tagName!=="INPUT"&&i.tagName!=="TEXTAREA"&&i.tagName!=="SELECT")&&t.preventDefault()}t.repeat||this.taps.set(e,performance.now()),this.keys.add(e)};onKeyUp=t=>{this.keys.delete(t.code)};onCancelAll=()=>{this.clear()};jumpHold;upJumps;jumpHoldLeft=0;prevUp=!1;upJumping=!1;constructor(t){t?.keymapMode&&(this.keymapMode=t.keymapMode),this.jumpHold=t?.jumpHold??0,this.upJumps=t?.upJumps??!1,window.addEventListener("keydown",this.onKeyDown,{passive:!1}),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onCancelAll),window.addEventListener("pointercancel",this.onCancelAll),document.addEventListener("visibilitychange",()=>{document.hidden&&this.clear()})}setKeymapMode(t){this.keymapMode=t}setEnabled(t){this.enabled=t,t||this.clear()}clear(){this.keys.clear(),this.taps.clear(),this.touchFlags={left:!1,right:!1,up:!1,down:!1,jump:!1,actionA:!1,actionB:!1},this.touchStickX=0,this.touchStickY=0,this.jumpHoldLeft=0,this.prevUp=this.upJumping=!1,this.state.left=this.state.right=this.state.up=this.state.down=!1,this.state.moveX=0,this.state.moveY=0,this.state.jumpHeld=this.state.jumpPressed=!1,this.state.actionAHeld=this.state.actionAPressed=!1,this.state.actionBHeld=this.state.actionBPressed=!1,this.state.jumpBufferTimer=0,this.state.actionABufferTimer=0,this.state.actionBBufferTimer=0}queuePause(){this.externalPauseQueued=!0}queueRewind(){this.externalRewindQueued=!0}triggerVirtualPress(t){t==="jump"&&(this.state.jumpBufferTimer=Ce),t==="actionA"&&(this.state.actionABufferTimer=Ce),t==="actionB"&&(this.state.actionBBufferTimer=Ce)}consumeJumpBuffer(){return this.state.jumpBufferTimer>0?(this.state.jumpBufferTimer=0,!0):!1}consumeActionABuffer(){return this.state.actionABufferTimer>0?(this.state.actionABufferTimer=0,!0):!1}consumeActionBBuffer(){return this.state.actionBBufferTimer>0?(this.state.actionBBufferTimer=0,!0):!1}sample(t){const e=this.state;if(!this.enabled)return e.jumpPressed=e.actionAPressed=e.actionBPressed=!1,e.pausePressed=this.externalPauseQueued,this.externalPauseQueued=!1,e;const i=performance.now(),n=R=>R.some(F=>this.taps.has(F)&&(this.keys.has(F)||i-this.taps.get(F)<_n)),a=R=>R.some(F=>this.keys.has(F))||n(R),o=R=>this.touchFlags[R]||r(R),r=R=>i-(this.taps.get(`touch:${R}`)??-1/0)<_n;let c=0,h=0,l=!1,d=!1,f=!1,p=!1;const g=navigator.getGamepads?.()??[];for(const R of g){if(!R||!R.connected)continue;const F=R.axes[0]??0,it=R.axes[1]??0;Math.abs(F)>.22&&(c=F),Math.abs(it)>.22&&(h=-it),R.buttons[14]?.pressed&&(c=-1),R.buttons[15]?.pressed&&(c=1),R.buttons[12]?.pressed&&(h=1),R.buttons[13]?.pressed&&(h=-1),R.buttons[0]?.pressed&&(l=!0),(R.buttons[2]?.pressed||R.buttons[1]?.pressed)&&(d=!0),(R.buttons[3]?.pressed||R.buttons[5]?.pressed)&&(f=!0),R.buttons[9]?.pressed&&(p=!0);break}const m=a(["ArrowLeft","KeyA"]),u=a(["ArrowRight","KeyD"]),x=a(["ArrowUp","KeyW"]),y=a(["ArrowDown","KeyS"]);e.left=m||o("left")||this.touchStickX<-.24||c<-.3,e.right=u||o("right")||this.touchStickX>.24||c>.3,e.up=x||o("up")||this.touchStickY>.32||h>.32,e.down=y||o("down")||this.touchStickY<-.32||h<-.32;let b=(u?1:0)-(m?1:0);Math.abs(this.touchStickX)>.15?b=this.touchStickX:o("right")?b=1:o("left")?b=-1:Math.abs(c)>.2&&(b=c),e.moveX=Math.max(-1,Math.min(1,b));let w=(x?1:0)-(y?1:0);Math.abs(this.touchStickY)>.15?w=this.touchStickY:o("up")?w=1:o("down")?w=-1:Math.abs(h)>.2&&(w=h),e.moveY=Math.max(-1,Math.min(1,w));const E=Ic(this.keymapMode);let M=a(E.jump)||o("jump")||l,k=n(E.jump)||r("jump")||l&&!this.prevPad.jump;this.upJumps&&(e.up?!this.prevUp&&(this.upJumps===!0||this.upJumps())&&(this.upJumping=k=!0):this.upJumping=!1,this.prevUp=e.up,M||=this.upJumping),this.jumpHoldLeft=k&&!e.down?this.jumpHold:Math.max(0,this.jumpHoldLeft-t),M||=this.jumpHoldLeft>0;const L=a(E.actionA)||o("actionA")||d,B=n(E.actionA)||r("actionA")||d&&!this.prevPad.a,N=a(E.actionB)||o("actionB")||f,Y=n(E.actionB)||r("actionB")||f&&!this.prevPad.b;return e.jumpHeld=M,e.jumpPressed=k,e.actionAHeld=L,e.actionAPressed=B,e.actionBHeld=N,e.actionBPressed=Y,e.pausePressed=n(["Escape","KeyP"])||p&&!this.prevPad.start||this.externalPauseQueued,e.rewindPressed=n(["KeyR","Backspace","KeyU"])||this.externalRewindQueued,this.externalPauseQueued=!1,this.externalRewindQueued=!1,k?e.jumpBufferTimer=Ce:e.jumpBufferTimer=Math.max(0,e.jumpBufferTimer-t),B?e.actionABufferTimer=Ce:e.actionABufferTimer=Math.max(0,e.actionABufferTimer-t),Y?e.actionBBufferTimer=Ce:e.actionBBufferTimer=Math.max(0,e.actionBBufferTimer-t),this.taps.clear(),this.prevPad={jump:l,a:d,b:f,start:p},e}mountTouchControls(t,e){this.touchRoot&&this.touchRoot.remove();const i=document.createElement("div");i.className="r5-touch-deck",i.style.setProperty("--r5-accent",e.accentColor??"#38bdf8");const n=document.createElement("div");n.className="r5-touch-cluster r5-touch-dpad";const a=(r,c,h,l)=>{const d=document.createElement("button");d.type="button",d.className=`r5-tbtn ${c}`,d.textContent=r,d.setAttribute("aria-label",l);const f=()=>{this.touchFlags[h]=!1,d.classList.remove("is-active")};return d.addEventListener("pointerdown",p=>{p.preventDefault(),this.touchFlags[h]=!0,this.taps.set(`touch:${h}`,performance.now());try{d.setPointerCapture?.(p.pointerId)}catch{}d.classList.add("is-active")}),d.addEventListener("pointerup",f),d.addEventListener("pointercancel",f),d.addEventListener("lostpointercapture",f),d};if(e.layout==="race")n.classList.add("r5-dpad-race"),n.append(a("▲","r5-tbtn-sm","up","Lane Up"),a("▼","r5-tbtn-sm","down","Lane Down"),a("↺","r5-tbtn-sm","left","Pitch Back"),a("↻","r5-tbtn-sm","right","Pitch Forward"));else if(e.showUpDown){n.classList.add("r5-dpad-cross");const r=document.createElement("span"),c=document.createElement("span");n.append(r,a("▲","r5-tbtn-sm","up","Up"),c,a("◀","r5-tbtn-sm","left","Left"),a("▼","r5-tbtn-sm","down","Down"),a("▶","r5-tbtn-sm","right","Right"))}else n.classList.add("r5-dpad-lr"),n.append(a("◀","r5-tbtn-lg","left","Left"),a("▶","r5-tbtn-lg","right","Right"));const o=document.createElement("div");return o.className="r5-touch-cluster r5-touch-actions",e.actionBLabel&&o.append(a(e.actionBLabel,"r5-tbtn-act r5-tbtn-b","actionB",e.actionBLabel)),o.append(a(e.actionALabel,"r5-tbtn-act r5-tbtn-a","actionA",e.actionALabel)),e.jumpLabel&&o.append(a(e.jumpLabel,"r5-tbtn-act r5-tbtn-j","jump",e.jumpLabel)),i.append(n,o),t.appendChild(i),this.touchRoot=i,i}destroy(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onCancelAll),window.removeEventListener("pointercancel",this.onCancelAll),this.touchRoot?.remove(),this.touchRoot=null}}const zc={jumpHold:.48,upJumps:!0},H=8,W=-5.4,an=6,Zo=-7.4,Qo=6.6,Zt=[[-8,8]],mt=[{id:1,name:"Courtyard Gates",theme:"castle",floor:Zt,subtitle:"Three snow hits make a ball. Kick it and let it roll!",ledges:[{x:-5.4,y:-2.8,w:5.2},{x:5.4,y:-2.8,w:5.2},{x:0,y:-.15,w:9.2},{x:-5.7,y:2.5,w:4.6},{x:5.7,y:2.5,w:4.6}],spawns:[{kind:"walker",x:-5.6,y:2.5,facing:1},{kind:"walker",x:1.8,y:-.15,facing:-1},{kind:"walker",x:6.8,y:-5.4,facing:-1,wait:2.6},{kind:"walker",x:3.2,y:-5.4,facing:-1,wait:2.2}]},{id:2,name:"Twin Funnels",theme:"castle",floor:Zt,subtitle:"Hold ↓ as you kick to reach the next ledge.",ledges:[{x:0,y:-2.75,w:10.4},{x:-5.6,y:-.1,w:4.8},{x:5.6,y:-.1,w:4.8},{x:0,y:2.5,w:6.4}],spawns:[{kind:"walker",x:-1.6,y:2.5,facing:1},{kind:"walker",x:1.6,y:2.5,facing:-1},{kind:"walker",x:-5.6,y:-.1,facing:1},{kind:"walker",x:5.6,y:-.1,facing:-1},{kind:"spitter",x:2.4,y:-2.75,facing:-1}]},{id:3,name:"Ember Balcony",theme:"castle",floor:Zt,subtitle:"Spitters open wide before they fire. Jump, then answer with snow.",ledges:[{x:-5.4,y:-2.8,w:5.2},{x:5.4,y:-2.8,w:5.2},{x:0,y:-.4,w:6},{x:-6,y:1.9,w:4},{x:6,y:1.9,w:4},{x:0,y:3.5,w:5.2}],spawns:[{kind:"spitter",x:-6,y:1.9,facing:1},{kind:"spitter",x:6,y:1.9,facing:-1},{kind:"walker",x:0,y:3.5,facing:1},{kind:"walker",x:-1.2,y:-.4,facing:-1},{kind:"walker",x:4.5,y:-2.8,facing:-1}]},{id:4,name:"Icicle Steps",theme:"ice",floor:Zt,startX:-2,subtitle:"Land on a rolling ball to ride it. Nothing can touch you up there.",ledges:[{x:-4.2,y:-2.9,w:7.6},{x:5.4,y:-1.5,w:5.2},{x:-1.6,y:.6,w:6.6},{x:5.2,y:2.4,w:5.6},{x:-6,y:2.9,w:4}],spawns:[{kind:"jumper",x:-6,y:2.9,facing:1},{kind:"walker",x:5,y:2.4,facing:-1},{kind:"spitter",x:-2,y:.6,facing:1},{kind:"walker",x:5,y:-1.5,facing:-1},{kind:"walker",x:-4,y:-2.9,facing:1},{kind:"walker",x:5.6,y:-5.4,facing:-1}]},{id:5,name:"Yeti King Keep",theme:"ice",floor:Zt,startX:-6.6,subtitle:"Jump the shockwaves. Roll his own helpers into the King!",ledges:[{x:-5.9,y:-2.7,w:4.2},{x:5.9,y:-2.7,w:4.2},{x:-5.7,y:0,w:4.6},{x:5.7,y:0,w:4.6},{x:0,y:2.4,w:6}],spawns:[{kind:"walker",x:-5.7,y:0,facing:1},{kind:"walker",x:5.7,y:0,facing:-1}],boss:{kind:"yeti",hp:9,x:0,y:-5.4}},{id:6,name:"Glacier Chutes",theme:"ice",floor:Zt,subtitle:"Slopes give a rolling ball real speed.",ledges:[{x:-5,y:2.7,w:6,slope:-1.2},{x:5,y:2.7,w:6,slope:1.2},{x:0,y:-.3,w:6.4},{x:-5.2,y:-2.7,w:5.6,slope:-.9},{x:5.2,y:-2.7,w:5.6,slope:.9}],spawns:[{kind:"walker",x:-6,y:3,facing:1},{kind:"walker",x:6,y:3,facing:-1},{kind:"jumper",x:0,y:-.3,facing:1},{kind:"spitter",x:-5.4,y:-2.6,facing:1},{kind:"spitter",x:5.4,y:-2.6,facing:-1},{kind:"walker",x:2.5,y:-5.4,facing:1}]},{id:7,name:"Wishing Well",theme:"candy",floor:[[-8,-1.7],[1.7,8]],startX:-5,subtitle:"Fall down the well and you drop in again from the sky.",ledges:[{x:-5.2,y:-2.8,w:5.6},{x:5.2,y:-2.8,w:5.6},{x:0,y:-.3,w:5},{x:-5.8,y:1.4,w:4.4},{x:5.8,y:1.4,w:4.4},{x:0,y:3.4,w:3.6}],spawns:[{kind:"bat",x:-5,y:3.6,facing:1},{kind:"bat",x:5,y:3.6,facing:-1},{kind:"jumper",x:0,y:3.4,facing:1},{kind:"walker",x:-5.8,y:1.4,facing:1},{kind:"walker",x:5.8,y:1.4,facing:-1},{kind:"spitter",x:1.6,y:-.3,facing:-1}]},{id:8,name:"Peppermint Pockets",theme:"candy",floor:Zt,subtitle:"Four tiers, one perfect kick.",ledges:[{x:-6,y:-2.8,w:4},{x:0,y:-2.8,w:4.4},{x:6,y:-2.8,w:4},{x:-3.9,y:-.2,w:5},{x:3.9,y:-.2,w:5},{x:0,y:2.4,w:9}],spawns:[{kind:"spitter",x:-3.4,y:2.4,facing:1},{kind:"spitter",x:3.4,y:2.4,facing:-1},{kind:"jumper",x:0,y:2.4,facing:1},{kind:"walker",x:-3.9,y:-.2,facing:1},{kind:"walker",x:3.9,y:-.2,facing:-1},{kind:"bat",x:0,y:.8,facing:1},{kind:"walker",x:6,y:-2.8,facing:-1}]},{id:9,name:"Avalanche Gallery",theme:"forge",floor:[[-5.8,5.8]],subtitle:"Two shafts, eight critters. Potions decide this one.",ledges:[{x:-3.9,y:3,w:5.2,slope:-.9},{x:3.9,y:3,w:5.2,slope:.9},{x:0,y:.7,w:5.2},{x:-4.9,y:-1,w:3.4},{x:4.9,y:-1,w:3.4},{x:0,y:-3,w:9}],spawns:[{kind:"bat",x:-6.5,y:1.4,facing:1},{kind:"bat",x:6.5,y:1.4,facing:-1},{kind:"jumper",x:-4.9,y:-1,facing:1},{kind:"jumper",x:4.9,y:-1,facing:-1},{kind:"spitter",x:-1.6,y:.7,facing:1},{kind:"walker",x:1.6,y:.7,facing:-1},{kind:"walker",x:-3,y:-3,facing:1},{kind:"walker",x:3,y:-3,facing:-1}]},{id:10,name:"Clockwork Forge",theme:"forge",floor:Zt,startX:-6.5,subtitle:"High kick into the open core for double damage.",ledges:[{x:0,y:-2.8,w:8},{x:-6.1,y:-.6,w:3.8},{x:6.1,y:-.6,w:3.8},{x:-5.9,y:2.1,w:4.2},{x:5.9,y:2.1,w:4.2}],spawns:[{kind:"bombminion",x:-6,y:-.6,facing:1},{kind:"bombminion",x:6,y:-.6,facing:-1},{kind:"walker",x:2,y:-5.4,facing:1}],boss:{kind:"dragon",hp:12,x:0,y:.6}}],Bc={id:0,name:"Practice Yard",theme:"castle",floor:Zt,subtitle:"Nothing here can hurt you.",ledges:[{x:-4.6,y:-2.8,w:4.6},{x:4.6,y:-2.8,w:4.6}],spawns:[]};function Kt(s,t){const e=Math.max(0,Math.min(1,(t-(s.x-s.w/2))/s.w));return s.y+(e-.5)*(s.slope??0)}function on(s){return s.id===1?2:s.id<=3?3:Math.min(4,s.spawns.length)}const rs="../art/frost-roll/",Cn=[["speed",S.potionTime],["power",S.potionTime],["range",S.potionTime],["giant",S.giantTime]];function rt(s,t,e){const i=document.createElement(s);return t&&(i.className=t),e.appendChild(i),i}function ii(s,t){const e=document.createElement("img");return e.src=`${rs}ic-${s}.webp`,e.alt="",t.appendChild(e),e}function Oc(s){return s>=5?"AVALANCHE!":s===4?"SUPER!":s===3?"TRIPLE!":"DOUBLE!"}class Dc{hearts=[];score;stage;rings;chain;chainText;callout;calloutWordEl;calloutNumEl;boss;bossPic;bossName;bossFill;bossGhost;bossMarks;seen={};shown=0;scoreStart=0;scoreTarget=0;scoreElapsed=0;prevLives=-1;chainPulse;chainT=0;calloutT1=0;calloutT2=0;constructor(t,e){const i=document.createElement("style");i.textContent=e,document.head.appendChild(i);const n=rt("div","fr-left",t),a=rt("div","fr-hearts",n);for(let p=0;p<S.maxLives;p++)this.hearts.push(ii("heart",a));const o=rt("div","fr-num is-stage",n);rt("small","",o).textContent="FLOOR",this.stage=o.appendChild(document.createTextNode("1"));const r=rt("div","fr-num is-score",n),c=document.createElement("img");c.src=new URL(`${rs}ui/star-full.webp`,document.baseURI).href,c.alt="",r.appendChild(c),this.score=r.appendChild(document.createTextNode("0"));const h=rt("div","fr-potions",t);this.rings={};for(const[p]of Cn){const g=rt("div","fr-potion",h);ii(p,rt("span","",g));const m=rt("em","",g).appendChild(document.createTextNode(""));this.rings[p]={box:g,time:m}}this.chain=rt("div","fr-chain",t),ii("chain",this.chain),this.chainText=rt("b","",this.chain).appendChild(document.createTextNode("x2")),this.callout=rt("div","fr-callout",t),this.calloutWordEl=rt("strong","",this.callout),this.calloutNumEl=rt("span","",this.callout),this.boss=rt("div","fr-boss",t);const l=rt("div","fr-boss-row",this.boss);this.bossPic=document.createElement("img"),this.bossPic.className="fr-boss-pic",this.bossPic.alt="",l.appendChild(this.bossPic);const d=rt("div","fr-boss-body",l),f=rt("i","",d);this.bossGhost=rt("s","",f),this.bossFill=rt("u","",f),this.bossMarks=[rt("em","",f),rt("em","",f)],this.bossName=rt("b","",d)}changed(t,e){return this.seen[t]===e?!1:(this.seen[t]=e,!0)}events(t){let e=0;for(const i of t)(i.type==="sweep"||i.type==="chain_link")&&i.combo&&i.combo>=2&&i.combo>e&&(e=i.combo);e>=2&&this.showCallout(e)}showCallout(t){window.clearTimeout(this.calloutT1),window.clearTimeout(this.calloutT2),this.calloutWordEl.textContent=Oc(t),this.calloutNumEl.textContent=`×${t}`,this.callout.dataset.tier=t>=5?"5":String(t),this.callout.classList.remove("is-in","is-out"),this.callout.offsetWidth,this.callout.classList.add("is-in"),this.calloutT1=window.setTimeout(()=>{this.callout.classList.remove("is-in"),this.callout.classList.add("is-out"),this.calloutT2=window.setTimeout(()=>{this.callout.classList.remove("is-out")},210)},720)}hitChain(t){t<2||(this.chainText.data=`x${t}`,this.chainT=1.8,this.chain.classList.add("is-on"),this.chain.classList.remove("fr-record"),this.chainPulse?(this.chainPulse.currentTime=0,this.chainPulse.play()):(this.chain.classList.add("is-hit"),this.chainPulse=this.chainText.parentElement?.getAnimations()[0]))}reset(){this.chainT=0,this.seen.record=-1,this.prevLives=-1,this.chain.classList.remove("is-on","fr-record"),window.clearTimeout(this.calloutT1),window.clearTimeout(this.calloutT2),this.callout.classList.remove("is-in","is-out")}frame(t,e){if(this.changed("lives",t.lives)){const a=this.prevLives>=0&&t.lives<this.prevLives,o=this.prevLives>=0&&t.lives>this.prevLives;this.hearts.forEach((r,c)=>{const h=c>=t.lives;r.style.display=c<Math.max(3,t.lives)?"":"none",a&&c===t.lives?(r.classList.remove("is-gain","is-hurt"),r.offsetWidth,r.classList.add("is-hurt"),window.setTimeout(()=>{r.classList.remove("is-hurt"),r.classList.toggle("is-gone",c>=this.seen.lives)},240)):(r.classList.toggle("is-gone",h),o&&c===t.lives-1&&(r.classList.remove("is-gain"),r.offsetWidth,r.classList.add("is-gain")))}),this.prevLives=t.lives}if(this.changed("stage",t.stage)&&(this.stage.data=String(t.stage)),t.score!==this.scoreTarget&&(t.score<this.shown?(this.shown=this.scoreStart=this.scoreTarget=t.score,this.scoreElapsed=.4):(this.scoreStart=this.shown,this.scoreTarget=t.score,this.scoreElapsed=0)),this.shown!==this.scoreTarget){this.scoreElapsed+=e;const a=Math.min(1,this.scoreElapsed/.4),o=1-Math.pow(1-a,3);this.shown=a>=1?this.scoreTarget:this.scoreStart+(this.scoreTarget-this.scoreStart)*o}const i=Math.round(this.shown);this.changed("score",i)&&(this.score.data=i.toLocaleString("en-US"));for(const[a,o]of Cn){const r=t.potions[a],c=Math.ceil(r/o*60);if(!this.changed(a,c))continue;const h=this.rings[a];h.box.classList.toggle("is-on",c>0),h.box.classList.toggle("is-low",c>0&&r<3),h.box.style.setProperty("--t",`${c/60*100}%`);const l=Math.ceil(r);h.time.data=l>0?`0:${l<10?"0":""}${l}`:""}if(this.chainT>0&&(this.chainT-=e)<=0&&(this.chain.classList.remove("is-on"),this.seen.record=-1),t.stage&&this.chainT<=0&&!t.boss&&this.changed("record",t.best)){const a=on(mt[t.stage-1]);this.chainText.data="BEST "+t.best+"/"+a,this.chain.classList.add("is-on","fr-record"),this.chain.classList.toggle("fr-met",t.best>=a)}const n=t.boss;if(this.changed("boss",n?n.name:"")&&(this.boss.classList.toggle("is-on",!!n),n)){this.bossName.textContent=n.name;const a=n.kind??(n.name.includes("YETI")?"yeti":"dragon");this.bossPic.src=new URL(`${rs}ui/boss-${a}.webp`,document.baseURI).href,this.bossMarks.forEach((o,r)=>{o.style.display=n.marks[r]?"":"none",o.style.left=`${(n.marks[r]??0)*100}%`})}if(n&&this.changed("bossHp",n.hp/n.max)&&(this.bossFill.style.transform=this.bossGhost.style.transform=`scaleX(${n.hp/n.max})`),n){const a=n.hp?n.safe?"GUARDED":n.open&&n.max===20?"DOUBLE HIT":n.name:"DEFEATED",o=this.changed("bossStatus",a);(this.changed("chip",n.chip)||o)&&(this.bossName.textContent=a+(n.hp&&!n.safe?`
SNOW `+n.chip+"/5":"")),this.changed("bossOpen",n.open?1:0)&&this.boss.classList.toggle("is-open",n.open)}}}const J=s=>new URL(`${rs}ui/${s}`,document.baseURI).href;function ee(){return dt.calm||typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches}let Rn=!1;function Gc(){if(Rn)return;Rn=!0;const s=document.documentElement,t={"--fr-btn-orange":`url("${J("btn-orange.webp")}")`,"--fr-btn-white":`url("${J("btn-white.webp")}")`,"--fr-btn-round":`url("${J("btn-round.webp")}")`,"--fr-btn-round-gold":`url("${J("btn-round-gold.webp")}")`,"--fr-ribbon-red":`url("${J("ribbon-red.webp")}")`,"--fr-ribbon-gold":`url("${J("ribbon-gold.webp")}")`,"--fr-ribbon-blue":`url("${J("ribbon-blue.webp")}")`,"--fr-snowcap":`url("${J("snowcap.webp")}")`};for(const[i,n]of Object.entries(t))s.style.setProperty(i,n);const e=()=>s.classList.toggle("fr-calm",ee());e(),nn(e)}function tr(s,t){if(document.getElementById(s))return;const e=document.createElement("style");e.id=s,e.textContent=t,document.head.appendChild(e)}const ct=(s,t="0 0 24 24")=>`<svg class="fr-ico" viewBox="${t}" fill="none" aria-hidden="true">${s}</svg>`,O={play:ct('<path d="M6.5 4.8a1.4 1.4 0 0 1 2.1-1.2l11.6 7.2a1.4 1.4 0 0 1 0 2.4L8.6 20.4a1.4 1.4 0 0 1-2.1-1.2V4.8Z" fill="currentColor"/>'),pause:ct('<rect x="5" y="4" width="5" height="16" rx="2" fill="currentColor"/><rect x="14" y="4" width="5" height="16" rx="2" fill="currentColor"/>'),sound:ct('<path d="M4 9.5h4.2L14 4.8v14.4l-5.8-4.7H4a1.5 1.5 0 0 1-1.5-1.5v-2A1.5 1.5 0 0 1 4 9.5Z" fill="currentColor"/><path d="M17.5 8.5a5 5 0 0 1 0 7M19.8 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'),mute:ct('<path d="M4 9.5h4.2L14 4.8v14.4l-5.8-4.7H4a1.5 1.5 0 0 1-1.5-1.5v-2A1.5 1.5 0 0 1 4 9.5Z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6" stroke="#e8432e" stroke-width="2.6" stroke-linecap="round"/>'),music:ct('<path d="M9 18.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm11-2a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z" fill="currentColor"/><path d="M9 18V6.2l11-2.2v12" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'),gear:ct('<circle cx="12" cy="12" r="3.4" stroke="currentColor" stroke-width="2.6"/><path d="M12 2.5v2.4m0 14.2v2.4M4.9 4.9l1.7 1.7m10.8 10.8 1.7 1.7M2.5 12h2.4m14.2 0h2.4M4.9 19.1l1.7-1.7m10.8-10.8 1.7-1.7" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'),map:ct('<path d="M3.5 6.2 9 4l6 2.2L20.5 4v13.8L15 20l-6-2.2L3.5 20V6.2Z" fill="#ffd84f" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M9 4v13.8M15 6.2V20" stroke="currentColor" stroke-width="2"/>'),retry:ct('<path d="M20 12a8 8 0 1 1-2.3-5.7" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M20 4.5v4.8h-4.8" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>'),next:ct('<path d="M5 5.2a1.3 1.3 0 0 1 2-1.1l9.2 6.8a1.3 1.3 0 0 1 0 2.2L7 19.9a1.3 1.3 0 0 1-2-1.1V5.2Z" fill="currentColor"/><rect x="17" y="4.5" width="3" height="15" rx="1.4" fill="currentColor"/>'),back:ct('<path d="M15.5 5 8.5 12l7 7" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'),question:ct('<path d="M9.1 9a3.2 3.2 0 1 1 5.1 2.6c-.9.7-1.7 1.3-1.7 2.6v.4" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="12.5" cy="18.6" r="1.8" fill="currentColor"/>'),star:ct('<path d="m12 2.4 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3 6.1 20.4l1.2-6.5L2.5 9.3l6.6-.9L12 2.4Z" fill="#ffd84f" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'),home:ct('<path d="M3.5 11.2 12 4l8.5 7.2V20a1.5 1.5 0 0 1-1.5 1.5h-4.5V15h-5v6.5H5A1.5 1.5 0 0 1 3.5 20v-8.8Z" fill="currentColor"/>'),check:ct('<path d="M5 12.5 9.8 17.3 19.5 7" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'),shake:ct('<rect x="7" y="4" width="10" height="16" rx="2.2" stroke="currentColor" stroke-width="2.2" fill="#e6f4ff"/><path d="M3.5 8.5v7M20.5 8.5v7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),auto:ct('<circle cx="12" cy="12" r="6.5" fill="#bfe3ff" stroke="currentColor" stroke-width="2.2"/><path d="M2 9h3.5M1.5 12h4M2 15h3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),clock:ct('<circle cx="12" cy="13" r="7.5" fill="#fff3c4" stroke="currentColor" stroke-width="2.2"/><path d="M12 9v4l2.8 1.8M9.5 3h5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),chain:ct('<path d="M9.5 14.5 14.5 9.5M7.5 12.5l-1.8 1.8a3.2 3.2 0 0 0 4.5 4.5l1.8-1.8M16.5 11.5l1.8-1.8a3.2 3.2 0 0 0-4.5-4.5L12 7" stroke="#ff9a1f" stroke-width="2.8" stroke-linecap="round"/>'),heart:ct('<path d="M12 20.5s-7.5-4.8-9.2-9.2C1.6 8 4 4.5 7.4 4.5c2 0 3.6 1.1 4.6 2.6 1-1.5 2.6-2.6 4.6-2.6 3.4 0 5.8 3.5 4.6 6.8-1.7 4.4-9.2 9.2-9.2 9.2Z" fill="#e8432e" stroke="currentColor" stroke-width="1.8"/>'),snowball:ct('<circle cx="12" cy="12" r="8" fill="#e6f5ff" stroke="currentColor" stroke-width="2.2"/><path d="M9.5 10.5c1.2-1.8 4.2-1.5 4.5.8.3 2-2.2 3.2-3.8 2" stroke="#2f7fc1" stroke-width="2" stroke-linecap="round"/>'),fist:ct('<path d="M5 14.5c0-3 2-5.5 5-5.5h4c3 0 5 2.5 5 5.5 0 2.5-2 4.5-5 4.5h-4c-3 0-5-2-5-4.5Z" fill="#d9e4ff" stroke="currentColor" stroke-width="2.2"/><path d="M9 12v3M12 11.5v3.5M15 12v3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),fire:ct('<path d="M12.5 3c2.5 3.2 5.5 5.8 5.5 10a6 6 0 1 1-12 0c0-2.5 1.3-4.8 2.8-6.4.2 1.8 1.2 2.8 2 2.8 0-2.4.7-4.5 1.7-6.4Z" fill="#ff8a3c" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'),trophy:ct('<path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" fill="#ffd84f" stroke="currentColor" stroke-width="2"/><path d="M7 6H4.5a2 2 0 0 0 0 4H7M17 6h2.5a2 2 0 0 1 0 4H17M12 14v4M8.5 20h7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>')},Hc=`
  .fr-coach {
    position: absolute; z-index: 24; left: 50%; transform: translateX(-50%); top: calc(env(safe-area-inset-top) + 10px);
    width: max-content; max-width: min(500px, calc(100% - 320px)); display: flex; align-items: center; gap: 12px;
    padding: 10px 10px 10px 16px;
    background: linear-gradient(180deg, rgba(251,253,255,.97), rgba(216,236,252,.97));
    color: var(--fr-ink); border: 3px solid var(--fr-ink); border-radius: 20px;
    box-shadow: 0 5px 0 var(--fr-ink), 0 14px 28px rgba(30,24,60,.3);
  }
  .fr-coach-top { display: flex; align-items: center; gap: 8px; margin-bottom: 2px; }
  .fr-coach small { display: inline-flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 900; color: #2f7fc1; letter-spacing: .07em; }
  .fr-coach-dots { display: inline-flex; gap: 4px; }
  .fr-coach-dots i { width: 8px; height: 8px; border-radius: 50%; background: #c3d9f0; border: 1.5px solid var(--fr-ink); }
  .fr-coach-dots i.is-done { background: #22b573; }
  .fr-coach-dots i.is-now { background: #ffb25c; transform: scale(1.2); }
  .fr-coach b { display: block; font-size: 14px; line-height: 1.25; }
  .fr-coach.is-praise { background: linear-gradient(180deg, #e5ffef, #bff5d4); }
  .fr-coach.is-praise small { color: #12804d; animation: frCheckPop 260ms cubic-bezier(.2,1.4,.35,1); }
  @keyframes frCheckPop { from { transform: scale(.6); } to { transform: scale(1); } }
  .fr-coach button {
    flex: none; min-width: 54px; min-height: 44px; padding: 0 12px; font: inherit; font-size: 12px; font-weight: 900; color: var(--fr-ink);
    background: #fff; border: 2.5px solid var(--fr-ink); border-radius: 12px; box-shadow: 0 2px 0 var(--fr-ink); cursor: pointer;
  }
  @media (orientation: portrait) {
    .fr-coach { top: auto; bottom: calc(env(safe-area-inset-bottom) + 128px); width: calc(100% - 24px); max-width: 440px; justify-content: space-between; }
  }
  @media (orientation: landscape) and (max-width: 760px) {
    .fr-coach { max-width: calc(100% - 280px); }
    .fr-coach b { font-size: 12.5px; }
  }

  .fr-glow::after { content: ''; position: absolute; inset: -9px; border-radius: inherit; border: 4px solid #ffd84f; box-shadow: 0 0 0 2px var(--fr-ink);
    pointer-events: none; animation: frGlow .7s ease-in-out infinite alternate; }
  .r5-tbtn { position: relative; }
  @keyframes frGlow { from { transform: scale(.96); opacity: .55; } to { transform: scale(1.1); opacity: 1; } }
  .fr-practice .fr-num { display: none !important; }

  /* Card backdrop (Boss Intro & Practice Done) */
  .fr-card {
    position: absolute; inset: 0; z-index: 29; display: grid; place-items: center;
    background: rgba(34, 28, 66, .66);
    padding: max(12px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left));
    overflow: hidden;
  }
  .fr-card-slash {
    position: absolute; left: -12%; right: -12%; top: 50%; height: min(56vh, 360px);
    transform: translateY(-50%) skewY(-4deg);
    background: linear-gradient(135deg, rgba(47,127,193,.94) 0%, rgba(25,68,128,.96) 100%);
    border-top: 4px solid #bfe3ff; border-bottom: 4px solid #bfe3ff;
    box-shadow: 0 0 0 4px var(--fr-ink), 0 24px 60px rgba(10,8,30,.6);
    pointer-events: none;
  }
  .fr-boss-intro {
    position: relative; z-index: 2; width: min(680px, 100%); max-height: 100%;
    display: flex; flex-direction: column; align-items: center; gap: 10px;
  }
  .fr-boss-badge {
    padding: 4px 18px; border-radius: 999px; background: linear-gradient(180deg, #fff, #cce8ff);
    border: 3px solid var(--fr-ink); box-shadow: 0 4px 0 var(--fr-ink);
    font-size: 13px; font-weight: 900; letter-spacing: .08em; color: var(--fr-ink);
  }
  .fr-boss-grid {
    width: 100%; display: flex; align-items: center; justify-content: center; gap: 16px;
  }
  .fr-boss-portrait {
    height: min(46vh, 270px); width: auto; max-width: 42%; object-fit: contain; flex: none;
    filter: drop-shadow(0 10px 18px rgba(14,10,36,.55));
    animation: frBossPop 320ms cubic-bezier(.2,1.4,.35,1) both;
  }
  .fr-boss-info { flex: 1; min-width: 0; text-align: left; display: flex; flex-direction: column; gap: 8px; }
  .fr-boss-name {
    margin: 0; padding: 6px 16px; border-radius: 16px; display: inline-block; align-self: flex-start;
    background: linear-gradient(180deg, #ffd84f, #ff9929); border: 3px solid var(--fr-ink);
    box-shadow: 0 4px 0 var(--fr-ink); transform: rotate(-1.5deg);
    font-size: clamp(22px, 4vw, 34px); font-weight: 900; color: #fff;
    -webkit-text-stroke: 5px var(--fr-ink); paint-order: stroke fill;
    animation: frBossSlam 280ms cubic-bezier(.2,1.4,.35,1) both;
  }
  @keyframes frBossSlam { from { opacity: 0; transform: scale(2) rotate(-4deg); } to { opacity: 1; transform: scale(1) rotate(-1.5deg); } }
  @keyframes frBossPop { from { opacity: 0; transform: translateX(-28px) scale(.86); } to { opacity: 1; transform: none; } }
  .fr-boss-tips { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
  .fr-boss-tips li {
    display: flex; align-items: center; gap: 10px; padding: 8px 12px;
    background: rgba(255,255,255,.95); color: var(--fr-ink); border: 2.5px solid var(--fr-ink);
    border-radius: 14px; font-size: 14px; font-weight: 800; line-height: 1.25;
  }
  .fr-boss-tips .fr-ico { width: 22px; height: 22px; flex: none; color: var(--fr-ink); }
  .fr-boss-fight { min-width: 190px; }

  /* Plain frosty tip card (Practice Done) */
  .fr-card section.fr-tip-panel {
    position: relative; box-sizing: border-box; width: min(420px, 100%); max-height: 100%; overflow-y: auto;
    text-align: center; padding: 34px 20px 18px;
    background: linear-gradient(#fbfdff, #dcebfb); color: var(--fr-ink);
    border: 3px solid var(--fr-ink); border-radius: 26px;
    box-shadow: 0 6px 0 var(--fr-ink), 0 26px 60px rgba(30,24,60,.45);
  }
  .fr-card section.fr-tip-panel h2 { margin: 4px 0 10px; font-size: 24px; font-weight: 900; }
  .fr-card section.fr-tip-panel ul { list-style: none; margin: 0 0 14px; padding: 0; }
  .fr-card section.fr-tip-panel li { margin: 6px 0; padding: 8px 12px; font-size: 14px; font-weight: 800; background: #fff; border: 2px solid #b4cde8; border-radius: 14px; }

  @media (orientation: portrait) {
    .fr-boss-grid { flex-direction: column; gap: 8px; }
    .fr-boss-portrait { height: min(30vh, 210px); max-width: 76%; }
    .fr-boss-info { width: 100%; align-items: center; text-align: center; }
    .fr-boss-name { align-self: center; }
    .fr-boss-tips { width: 100%; }
    .fr-boss-tips li { font-size: 13px; padding: 7px 10px; text-align: left; }
  }
  @media (orientation: landscape) and (max-height: 460px) {
    .fr-boss-intro { gap: 6px; }
    .fr-boss-badge { font-size: 11px; padding: 2px 12px; }
    .fr-boss-portrait { height: 42vh; }
    .fr-boss-name { font-size: 20px; padding: 4px 12px; }
    .fr-boss-tips li { padding: 4px 8px; font-size: 12px; }
    .fr-boss-fight { min-height: 44px; font-size: 15px; }
  }
`;class Fc{constructor(t,e,i){this.root=t,this.deck=e;const n=document.createElement("style");n.textContent=Hc,document.head.appendChild(n);const a=document.createElement("div"),o=document.createElement("div");o.className="fr-coach-top",this.dots.className="fr-coach-dots",o.append(this.step,this.dots),a.append(o,this.say);const r=document.createElement("button");r.type="button",r.textContent="Skip",r.onclick=()=>{P.ui("tap"),i()},this.strip.className="fr-coach",this.strip.setAttribute("role","status"),this.strip.append(a,r),window.addEventListener("keydown",c=>{!this.go||c.repeat||c.code!=="Enter"&&c.code!=="Space"||performance.now()-this.opened<400||(c.preventDefault(),this.go())})}strip=document.createElement("div");step=document.createElement("small");dots=document.createElement("span");say=document.createElement("b");card=null;go=null;opened=0;lesson(t,e,i,n,a){this.step.innerHTML=n?`${O.check} NICE!`:`PRACTICE ${t} OF ${e}`,this.dots.innerHTML="";for(let o=1;o<=e;o++){const r=document.createElement("i");o<t||n&&o===t?r.className="is-done":o===t&&(r.className="is-now"),this.dots.appendChild(r)}this.say.textContent=i,this.strip.classList.toggle("is-praise",n),this.strip.isConnected||this.root.appendChild(this.strip),this.glow(n?[]:a)}show(t,e,i){this.hide();const n=document.createElement("div");if(n.className="fr-card",this.go=()=>{P.ui("tap"),this.hide(),e()},i){P.ui("boss_intro");const a=document.createElement("div");a.className="fr-card-slash";const o=document.createElement("div");o.className="fr-boss-intro";const r=document.createElement("div");r.className="fr-boss-badge",r.textContent="BOSS BATTLE";const c=document.createElement("div");c.className="fr-boss-grid";const h=document.createElement("img");h.className="fr-boss-portrait",h.src=J(i==="yeti"?"boss-yeti.webp":"boss-dragon.webp"),h.alt=t.title;const l=document.createElement("div");l.className="fr-boss-info";const d=document.createElement("h2");d.className="fr-boss-name",d.textContent=t.title.toUpperCase();const f=i==="yeti"?[O.snowball,O.chain,O.fist]:[O.snowball,O.star,O.fire],p=document.createElement("ul");p.className="fr-boss-tips",t.lines.forEach((m,u)=>{const x=document.createElement("li");x.innerHTML=`${f[u%f.length]}<span></span>`,x.querySelector("span").textContent=m,p.appendChild(x)}),l.append(d,p),c.append(h,l);const g=document.createElement("button");g.type="button",g.className="fr-btn fr-btn-orange fr-boss-fight",g.innerHTML=`${O.play}<span>FIGHT!</span>`,g.onclick=()=>this.go?.(),o.append(r,c,g),n.append(a,o)}else{const a=document.createElement("section");a.className="fr-tip-panel",a.innerHTML='<div class="fr-snowcap" aria-hidden="true"></div>';const o=document.createElement("h2");o.textContent=t.title;const r=document.createElement("ul");for(const h of t.lines)r.appendChild(document.createElement("li")).textContent=h;const c=document.createElement("button");c.type="button",c.className="fr-btn fr-btn-orange",c.textContent=t.button,c.onclick=()=>this.go?.(),a.append(o,r,c),n.appendChild(a)}this.root.appendChild(n),this.card=n,this.opened=performance.now()}get open(){return!!this.card}hide(){this.card?.remove(),this.card=this.go=null,this.strip.remove(),this.glow([])}glow(t){for(const e of this.deck.querySelectorAll(".r5-tbtn")){const i=e.classList.contains("r5-tbtn-a")?"Snow":e.getAttribute("aria-label")??"";e.classList.toggle("fr-glow",t.some(n=>n.toUpperCase()===i.toUpperCase()))}}}const In=1.8,Nn=6.5,zn=.7,Bn=5.8,On=.75,Xe=4.2,jc=.22,Uc=1.5,Wc=.6,$c=2.2,Dn=1.4,Xc=2.2,Gn=W+.3;function Yc(s,t,e,i){const n=s.player,a=t.x,o=t.y,r=H-t.hw,c=an-t.h;if(t.onGround=!1,t.act==="move"){t.vx=t.facing*In*i,t.x+=t.vx*e,t.x>=r?(t.x=r,t.facing=-1):t.x<=-r&&(t.x=-r,t.facing=1);const f=Math.max(Gn,Math.min(c,t.homeY+Math.sin(t.walked*Uc+t.id)*jc)),p=f-t.y,g=Xe*i*e;if(Math.abs(p)<=g)t.y=f,t.vy=e>0?p/e:0;else{const m=p>0?1:-1;t.y+=m*g,t.vy=m*Xe*i}if(t.walked+=Math.hypot(t.x-a,t.y-o),t.frost<2&&t.actT<=0&&n.state!=="dead"){const m=n.x-t.x,u=n.y+n.h*.5-(t.y+t.h*.5);m*m+u*u<=Nn*Nn&&(m!==0&&(t.facing=m>0?1:-1),t.act="windup",t.actLen=zn,t.actT=zn,t.vx=0,t.vy=0,s.emit("windup",t.x,t.y,{value:t.id,kind:t.kind}))}return}if(t.act==="windup"){if(t.vx=0,t.vy=0,t.actT<=0){const f=n.x-t.x,p=n.y+n.h*.5-(t.y+t.h*.5),g=Math.hypot(f,p),m=Bn*i;g>.001?(t.vx=f/g*m,t.vy=p/g*m,t.facing=f>=0?1:-1):(t.vx=t.facing*m,t.vy=0),t.act="attack",t.actLen=On,t.actT=On}return}if(t.act==="attack"){const f=Math.hypot(t.vx,t.vy),p=Bn*i;if(f>.001){const g=p/f;t.vx*=g,t.vy*=g}if(t.x+=t.vx*e,t.y+=t.vy*e,t.x>=r?(t.x=r,t.vx=0):t.x<=-r&&(t.x=-r,t.vx=0),t.y<W?(t.y=W,t.vy=0):t.y>c&&(t.y=c,t.vy=0),t.walked+=Math.hypot(t.x-a,t.y-o),t.actT<=0){const g=Math.max(Wc,Math.min($c,Math.abs(t.homeY-t.y)/Xe+.15));t.act="recover",t.actLen=g,t.actT=g}return}t.vx=t.facing*In*.5*i,t.x+=t.vx*e,t.x>=r?(t.x=r,t.facing=-1):t.x<=-r&&(t.x=-r,t.facing=1);const h=Math.max(Gn,Math.min(c,t.homeY)),l=h-t.y,d=Xe*i*e;if(Math.abs(l)<=d)t.y=h,t.vy=0;else{const f=l>0?1:-1;t.y+=f*d,t.vy=f*Xe*i}if(t.walked+=Math.hypot(t.x-a,t.y-o),t.actT<=0){const f=Dn+s.random()*(Xc-Dn);t.act="move",t.actLen=f,t.actT=f}}const Hn=.05,ni=.25,Vc=.01,Kc=.8,Fn=-8,qc=.05,Jc=.35,wt={wall:0,landed:!1,left:!1,wrapped:!1,impact:0,ledge:null};function ft(s,t,e,i){const n=i?.gravityUp??S.gravityUp,a=i?.gravityDown??S.gravityDown,o=i?.maxFall??S.maxFall,r=i?.drop??!1;wt.wall=0,wt.landed=!1,wt.left=!1,wt.wrapped=!1,wt.impact=0,wt.ledge=null;const c=t.onGround,h=t.x,l=t.y,d=t.vy;let f=null;if(c&&!r&&d<=0)for(let x=0;x<s.ledges.length;x++){const y=s.ledges[x],b=y.w*.5+t.hw*ni;if(h>=y.x-b&&h<=y.x+b&&Math.abs(l-Kt(y,h))<=Hn){f=y;break}}const p=t.vy>0?n:a;t.vy-=p*e,t.vy<-o&&(t.vy=-o),t.x+=t.vx*e,t.y+=t.vy*e;const g=-H+t.hw,m=H-t.hw;if(t.x<g?(t.x=g,wt.wall=-1):t.x>m&&(t.x=m,wt.wall=1),t.onGround=!1,f!==null){const x=f.w*.5+t.hw*ni;t.x>=f.x-x&&t.x<=f.x+x&&(t.y=Kt(f,t.x),t.vy=0,t.onGround=!0,wt.ledge=f)}if(!t.onGround&&!r&&t.vy<=0){let x=null,y=-1/0;for(let b=0;b<s.ledges.length;b++){const w=s.ledges[b],E=w.w*.5+t.hw*ni;if(t.x<w.x-E||t.x>w.x+E)continue;const M=Kt(w,h),k=Kt(w,t.x),L=Math.abs(k-M);l>=M-Hn-L&&t.y<=k&&k>y&&(y=k,x=w)}x!==null&&(wt.impact=-t.vy,t.y=y,t.vy=0,t.onGround=!0,wt.ledge=x)}if(!t.onGround&&t.vy<=0&&l>=W-Vc&&t.y<=W)for(let x=0;x<s.floor.length;x++){const y=s.floor[x];if(t.x+t.hw>y[0]&&t.x-t.hw<y[1]){wt.impact=-t.vy,t.y=W,t.vy=0,t.onGround=!0,wt.ledge=null;break}}if(!t.onGround&&t.y<W)for(let x=0;x<s.floor.length;x++){const y=s.floor[x],b=y[0],w=y[1];if(t.x+t.hw>b&&t.x-t.hw<w){const E=b>-H;w<H&&(!E||h>=w||Math.abs(h-w)<=Math.abs(h-b))?(t.x=w+t.hw,wt.wall=-1):E&&(t.x=b-t.hw,wt.wall=1)}}const u=an+Kc-t.h;return t.vy>0&&t.y>u&&(t.y=u,t.vy=0),t.onGround&&!c?wt.landed=!0:!t.onGround&&c&&d<=0&&!r&&(wt.left=!0),t.y<Zo&&(t.y=Qo,t.vy<Fn&&(t.vy=Fn),t.px=t.x,t.py=t.y,t.onGround=!1,wt.wrapped=!0),wt}function le(s,t,e){let i=-1/0;const n=e+qc;for(let a=0;a<s.ledges.length;a++){const o=s.ledges[a];if(t>=o.x-o.w*.5&&t<=o.x+o.w*.5){const r=Kt(o,t);r<=n&&r>i&&(i=r)}}if(W<=n&&W>i)for(let a=0;a<s.floor.length;a++){const o=s.floor[a];if(t>=o[0]&&t<=o[1]){i=W;break}}return i>-1/0?i:null}function js(s,t,e,i){const n=t+i;if(n<-H||n>H)return!1;if(Math.abs(e-W)<=.1){for(let a=0;a<s.floor.length;a++){const o=s.floor[a];if(n>=o[0]&&n<=o[1])return!0}return!1}for(let a=0;a<s.ledges.length;a++){const o=s.ledges[a];if(n<o.x-o.w*.5||n>o.x+o.w*.5)continue;const r=Math.abs((o.slope??0)*i)/o.w;if(Math.abs(Kt(o,n)-e)<=Jc+r)return!0}return!1}function se(s,t,e=0){const i=e*2;return Math.abs(s.x-t.x)<s.hw+t.hw+i&&s.y<t.y+t.h+i&&t.y<s.y+s.h+i}const ai=.35,Zc=.8,jn=18,Qc=14,tl=6,el=2.5,sl=3.5,il=3,nl=.45,$i=11,al=.15,ol=.12,rl=.24,cl=.34,ll=.39,hl=400,dl=5e3,fl=800,pl=500,ul={gravityUp:jn,gravityDown:jn,maxFall:Qc},Un=1.3,Wn=4.6,$n=.8,Xn=.8,Yn=new WeakMap;function ml(s){const t=s.random();return t<ol?"speed":t<rl?"power":t<cl?"range":t<ll?"giant":"candy"}function xl(s){return s==="candy"?hl:s==="ticket"?dl:s==="giant"?fl:pl}function Us(s,t,e,i){const n=i??ml(s),a=Math.max(-H+ai,Math.min(H-ai,t)),o=(s.random()*2-1)*el,r={id:s.newId(),kind:n,points:xl(n),life:$i,alive:!0,x:a,y:e,px:a,py:e,vx:o,vy:tl,hw:ai,h:Zc,facing:1,onGround:!1};s.loot.push(r)}function gl(s,t){const e=s.loot,i=s.player,n=i.state==="normal"||i.state==="ride";for(let o=0;o<e.length;o++){const r=e[o];if(!r.alive)continue;if(r.px=r.x,r.py=r.y,r.life-=t,r.life<=0){r.alive=!1;continue}if(r.kind==="ticket"&&r.life<=$i-.24){const h=.6+r.id%4*.1-($i-r.life),l=h<=t?1:t/h;r.x+=(i.x-r.x)*l,r.y+=(i.y+.4-r.y)*l,l===1&&Vn(s,r);continue}const c=ft(s.stage,r,t,ul);c.wrapped&&(r.px=r.x,r.py=r.y,s.emit("wrap",r.x,r.y,{value:r.id,kind:r.kind})),c.wall!==0&&(r.vx=-r.vx*.5),c.landed?c.impact>sl?(r.vy=il,r.vx*=nl,r.onGround=!1):(r.vx=0,r.vy=0):r.onGround&&(r.vx=0),n&&se(i,r,al)&&Vn(s,r)}let a=0;for(let o=0;o<e.length;o++){const r=e[o];r.alive&&(a!==o&&(e[a]=r),a++)}e.length=a}function Vn(s,t){t.alive=!1,s.score+=t.points;const e=s.player;t.kind==="speed"?e.speedT=S.potionTime:t.kind==="power"?e.powerT=S.potionTime:t.kind==="range"?e.rangeT=S.potionTime:t.kind==="giant"&&(e.giantT=S.giantTime),s.emit("loot",t.x,t.y,{kind:t.kind,value:t.points})}function Kn(s){const t=s.wraith,e=s.player.x>=0?-H+$n:H-$n;t.x=e,t.y=Wn,t.px=e,t.py=Wn}function wl(s,t){const e=s.wraith,i=s.player,n=Yn.get(s)??!1,a=i.state==="hurt";if(Yn.set(s,a),!e.active){!s.boss&&s.time>=S.wraithTime&&(e.active=!0,Kn(s),s.emit("wraith_spawn",e.x,e.y));return}if(n&&i.state==="normal"||!n&&i.state==="normal"&&i.stateT<=t*.5&&i.invuln>=S.invuln-t*1.5){Kn(s);return}if(e.px=e.x,e.py=e.y,i.state==="dead")return;const r=i.y+i.h*.5,c=e.y+Un*.5,h=i.x-e.x,l=r-c,d=Math.hypot(h,l);if(d>.001){const g=Math.min(d,S.wraithSpeed*t);e.x+=h/d*g,e.y+=l/d*g}const f=i.x-e.x,p=r-(e.y+Un*.5);f*f+p*p<Xn*Xn&&me(s,"wraith",f>=0?1:-1)}const bl=3,yl=4.6,qn=[-4.8,-1.6,1.6,4.8];function er(s){let t=0;for(let i=0;i<s.enemies.length;i++)s.enemies[i].state!=="dead"&&t++;const e={id:s.newId(),count:0,balls:0,startAlive:t};return s.chains.push(e),e}function Ws(s,t,e,i){const n=vl(s,t);if(!n)return;n.count+=1;const a=Math.min(S.chainMax,S.chainBase*Math.pow(2,n.count-1));s.score+=a,n.count>s.bestChain&&(s.bestChain=n.count),s.emit(i,e.x,e.y,{combo:n.count,value:a,kind:e.kind,dir:e.facing})}function sr(s,t,e,i){let n=-1;for(let r=0;r<s.chains.length;r++)if(s.chains[r].id===t){n=r;break}if(n<0)return;const a=s.chains[n];if(a.balls>0&&(a.balls-=1),a.balls>0)return;if(s.emit("chain_end",e,i,{combo:a.count}),!s.boss&&a.startAlive>=bl&&a.count>=a.startAlive){let r=!1;for(let c=0;c<s.enemies.length;c++)if(s.enemies[c].state!=="dead"){r=!0;break}if(!r){s.emit("all_clear",e,i,{combo:a.count});for(let c=0;c<qn.length;c++)Us(s,qn[c],yl,"ticket")}}const o=s.chains.length-1;n!==o&&(s.chains[n]=s.chains[o]),s.chains.length=o}function vl(s,t){for(let e=0;e<s.chains.length;e++)if(s.chains[e].id===t)return s.chains[e];return null}const ir={gravityUp:S.rollGravity,gravityDown:S.rollGravity};function nr(s,t,e){s.facing=t,s.vx=t*S.rollSpeed,s.vy=Math.max(s.vy,e?S.highKick:S.kickHop)}function ar(s,t,e){const i=ft(s,t,e,ir);if(t.onGround){const n=t.vx>=0?1:-1;let a=Math.abs(t.vx);const o=i.ledge?.slope;if(o)a-=n*Math.sign(o)*S.slopeAccel*e;else{const r=S.rollReturn*e;a+=Math.max(-r,Math.min(r,S.rollSpeed-a))}t.vx=n*Math.max(S.rollMin,Math.min(S.rollMax,a))}return i.wall&&(t.vx=-i.wall*Math.max(S.rollMin,Math.abs(t.vx))),t.facing=t.vx>=0?1:-1,i}const kl=6.5,Ml=6,Tl=3,El=9,Sl=.6;function Al(s,t,e){if(t.state==="ball"){t.frostT=S.ballTime,t.hitT=0,s.emit("freeze",t.x,t.y,{value:3,kind:t.kind});return}t.state==="active"&&(t.hitT=0,t.fuse=-1,t.frost=Math.min(3,t.frost+e),t.frost>=3?(t.state="ball",t.act="move",t.actT=0,t.frostT=S.ballTime,t.vx=0,t.hw=S.ballR,t.h=S.ballR*2,t.x=Math.max(-H+t.hw,Math.min(H-t.hw,t.x)),t.spin=0,t.pspin=0,t.bounces=0,t.wraps=0,t.load=0,t.chainId=0,t.rollT=0,s.score+=S.ballPts,s.emit("ball_ready",t.x,t.y,{value:S.ballPts,kind:t.kind})):(t.frostT=S.thawTime,t.frost>=2&&t.act==="windup"&&(t.act="move",t.actT=0),s.score+=S.freezePts,s.emit("freeze",t.x,t.y,{value:t.frost,kind:t.kind})))}function Xi(s,t,e,i=0,n=!1){if(t.state==="ball")if(t.state="rolling",nr(t,e,n),t.rollT=S.rollTime,t.bounces=0,t.wraps=0,t.load=0,i===0){const a=er(s);t.chainId=a.id,a.balls+=1,Ws(s,a.id,t,"kick")}else{t.chainId=i;for(let a=0;a<s.chains.length;a++)if(s.chains[a].id===i){s.chains[a].balls+=1;break}Ws(s,i,t,"chain_link")}}function Pl(s,t,e){if(t.hitT+=e,t.state==="carried"){let f=!1;for(let p=0;p<s.enemies.length;p++){const g=s.enemies[p];if(g.id===t.ballId&&g.state==="rolling"){f=!0;break}}f||(t.state="dead");return}if(t.px=t.x,t.py=t.y,t.pspin=t.spin,t.state==="ball"){const f=t.x,p=ft(s.stage,t,e,ir);t.spin+=(t.x-f)/S.ballR,p.wall!==0&&(t.vx=0),p.wrapped&&s.emit("wrap",t.x,t.y,{kind:"ball"}),t.onGround?t.vx=0:t.vx*=Math.max(0,1-Ml*e),t.frostT-=e,t.frostT<=0&&(t.state="active",t.frost=0,t.frostT=0,t.angry=!0,t.act="move",t.actT=0,t.hw=os[t.kind][0],t.h=os[t.kind][1],t.vy=kl,t.onGround=!1,s.emit("thaw",t.x,t.y,{kind:t.kind}));return}if(t.state!=="rolling")return;if(t.rollT-=e,t.rollT<=0){xs(s,t);return}const i=t.x,n=ar(s.stage,t,e);if(t.spin+=(t.x-i)/S.ballR,n.left&&s.emit("ball_drop",t.x,t.y,{dir:t.facing}),n.wrapped&&(t.wraps+=1,s.emit("wrap",t.x,t.y,{kind:"ball"}),t.wraps>S.maxWraps)){xs(s,t);return}if(n.wall!==0){if(t.bounces+=1,t.bounces>=S.maxBounces){xs(s,t);return}s.emit("ball_bounce",t.x,t.y,{dir:t.facing})}const a=t.y+S.ballR;for(let f=0;f<s.enemies.length;f++){const p=s.enemies[f];p.state==="carried"&&p.ballId===t.id&&(p.px=p.x,p.py=p.y,p.pspin=p.spin,p.x=t.x,p.y=a,p.spin=t.spin,n.wrapped&&(p.px=p.x,p.py=p.y))}const o=s.player;o.state==="ride"&&o.rideId===t.id&&(o.x=t.x,o.y=t.y+S.ballR*2,o.vx=t.vx,o.vy=t.vy,o.facing=t.facing,n.wrapped&&(o.px=o.x,o.py=o.y));const r=Math.min(i,t.x)-t.hw,c=Math.max(i,t.x)+t.hw,h=Math.min(t.py,t.y),l=Math.max(t.py,t.y)+t.h;for(let f=0;f<s.enemies.length;f++){const p=s.enemies[f];p!==t&&(p.state!=="active"&&p.state!=="ball"||p.x+p.hw<=r||p.x-p.hw>=c||p.y+p.h<=h||p.y>=l||(p.state==="active"?(p.state="carried",p.ballId=t.id,p.slot=t.load,t.load+=1,p.vx=0,p.vy=0,p.fuse=-1,p.x=p.px=t.x,p.y=p.py=a,p.spin=t.spin,Ws(s,t.chainId,p,"sweep")):Xi(s,p,t.facing,t.chainId)))}const d=s.boss;d&&d.alive&&d.x+d.hw>r&&d.x-d.hw<c&&d.y+d.h>h&&d.y<l&&yr(s,Tl+t.load,t.x,a,!1)&&xs(s,t)}function xs(s,t){if(t.state==="dead")return;const e=t.chainId,i=t.x,n=t.y+S.ballR,a=t.load,o=s.player;o.state==="ride"&&o.rideId===t.id&&(o.state="normal",o.stateT=0,o.rideId=0,o.vy=El,o.invuln=Math.max(o.invuln,Sl),o.onGround=!1),t.state="dead",Us(s,i,n);for(let c=0;c<s.enemies.length;c++){const h=s.enemies[c];h.state==="carried"&&h.ballId===t.id&&(h.state="dead",Us(s,i,n))}let r=1+a;for(let c=0;c<s.chains.length;c++)if(s.chains[c].id===e){r=s.chains[c].count;break}s.emit("ball_burst",i,n,{combo:r,value:a}),sr(s,e,i,n)}const Ll=1.5,oi=9,_l=4.2,Cl=7.5,Rl=10,Il=.25,Jn=.12,or=.15,Is=.1,rr=.15,Nl=.75,zl=.35,Zn=9,Qn=.6,gs=.4,Bl={drop:!0},te=new WeakMap;function ta(s,t){return{x:s,y:W,px:s,py:W,vx:0,vy:0,hw:S.playerHw,h:S.playerH,facing:1,onGround:!0,state:"normal",stateT:0,lives:t,invuln:Ll,coyote:0,jumpBuf:0,dropT:0,shotCooldown:0,shotT:oi,kickT:oi,landT:oi,pushing:!1,pushT:0,rideId:0,walked:0,speedT:0,powerT:0,rangeT:0,giantT:0}}function Ol(s,t){const e=s.player;if(e.px=e.x,e.py=e.y,e.stateT+=t,e.shotT+=t,e.kickT+=t,e.landT+=t,e.invuln>0&&(e.invuln=Math.max(0,e.invuln-t)),e.shotCooldown>0&&(e.shotCooldown=Math.max(0,e.shotCooldown-t)),e.dropT>0&&(e.dropT=Math.max(0,e.dropT-t)),Dl(s,e,t),e.state==="dead"){ea(s,e,t);return}if(e.state==="hurt"){if(ea(s,e,t),e.stateT>=S.hurtTime){const i=s.stage.startX??0,n=le(s.stage,i,W+.1)??W;e.x=i,e.y=n,e.px=i,e.py=n,e.vx=0,e.vy=0,e.onGround=!0,e.state="normal",e.stateT=0,e.invuln=S.invuln,te.set(e,!1),s.emit("respawn",e.x,e.y)}return}if(e.state==="ride"){Gl(s,e,t);return}Hl(s,e,t)}function me(s,t,e){const i=s.player;if(s.practice||i.state!=="normal"||i.invuln>0||i.giantT>0)return!1;i.lives-=1,s.livesLost+=1,i.pushing=!1,i.pushT=0,i.rideId=0,i.dropT=0,i.jumpBuf=0,i.coyote=0,i.speedT=0,i.powerT=0,i.rangeT=0,i.giantT=0;const n=e===0?-i.facing:e>0?1:-1;return i.vx=n*_l,i.vy=Cl,i.onGround=!1,s.emit("player_hurt",i.x,i.y,{label:t,dir:n}),i.lives<=0?(i.state="dead",i.stateT=0,s.loseReason=t):(i.state="hurt",i.stateT=0),!0}function Dl(s,t,e){t.speedT>0&&(t.speedT-=e,t.speedT<=0&&(t.speedT=0,s.emit("potion_end",t.x,t.y,{kind:"speed"}))),t.powerT>0&&(t.powerT-=e,t.powerT<=0&&(t.powerT=0,s.emit("potion_end",t.x,t.y,{kind:"power"}))),t.rangeT>0&&(t.rangeT-=e,t.rangeT<=0&&(t.rangeT=0,s.emit("potion_end",t.x,t.y,{kind:"range"}))),t.giantT>0&&(t.giantT-=e,t.giantT<=0&&(t.giantT=0,s.emit("potion_end",t.x,t.y,{kind:"giant"})))}function ea(s,t,e){const i=ft(s.stage,t,e);i.wall!==0&&t.vx*i.wall>0&&(t.vx=0),t.onGround&&(t.vx*=Math.max(0,1-Rl*e)),i.wrapped&&s.emit("wrap",t.x,t.y,{kind:"player"})}function Gl(s,t,e){let i=null;for(let a=0;a<s.enemies.length;a++){const o=s.enemies[a];if(o.id===t.rideId&&o.state==="rolling"){i=o;break}}if(!i){t.state="normal",t.stateT=0,t.rideId=0,t.vy=Zn,t.invuln=Math.max(t.invuln,Qn),t.onGround=!1;return}const n=s.input;if(n.jumpPressed){t.state="normal",t.stateT=0,t.rideId=0,t.vy=S.jumpV*S.rideJump,Math.abs(n.moveX)>.05?(t.facing=n.moveX>0?1:-1,t.vx=t.facing*S.runSpeed):t.vx=i.vx*.4,t.onGround=!1,t.coyote=0,t.jumpBuf=0,te.set(t,!1),s.emit("jump",t.x,t.y);const a=ft(s.stage,t,e);a.wall!==0&&t.vx*a.wall>0&&(t.vx=0);return}if(t.stateT>=S.rideMax){t.state="normal",t.stateT=0,t.rideId=0,t.vy=Zn,t.vx=i.vx*.4,t.invuln=Math.max(t.invuln,Qn),t.onGround=!1,te.set(t,!1);const a=ft(s.stage,t,e);a.wall!==0&&t.vx*a.wall>0&&(t.vx=0);return}t.x=i.x,t.y=i.y+S.ballR*2,t.vx=i.vx,t.vy=i.vy,t.facing=i.facing,t.onGround=!0}function Hl(s,t,e){const i=s.input,n=Math.abs(i.moveX)>.05?Math.max(-1,Math.min(1,i.moveX)):0;n>0?t.facing=1:n<0&&(t.facing=-1);const a=t.onGround,o=t.x,r=t.y;let c=null;if(a&&t.dropT<=0)for(let m=0;m<s.enemies.length;m++){const u=s.enemies[m];if(u.state!=="ball")continue;const x=u.y+S.ballR*2;if(Math.abs(o-u.x)<=u.hw+t.hw*.5&&Math.abs(r-x)<=Is){c=u;break}}t.onGround?t.coyote=S.coyote:t.coyote>0&&(t.coyote=Math.max(0,t.coyote-e)),i.jumpPressed?t.jumpBuf=S.jumpBuffer:t.jumpBuf>0&&(t.jumpBuf=Math.max(0,t.jumpBuf-e));let h=!1;i.down&&i.jumpPressed&&t.onGround&&(Fl(s,t)||c!==null)?(t.dropT=S.dropTime,t.jumpBuf=0,t.coyote=0,t.onGround=!1,t.y-=.06,t.vy=0,c=null):t.jumpBuf>0&&t.coyote>0&&(t.vy=S.jumpV,t.onGround=!1,t.coyote=0,t.jumpBuf=0,t.dropT=0,t.pushing=!1,t.pushT=0,c=null,h=!0,te.set(t,!1),s.emit("jump",t.x,t.y)),!h&&!i.jumpHeld&&t.vy>0&&!te.get(t)&&(t.vy*=S.jumpCut,te.set(t,!0));const l=S.runSpeed*(t.speedT>0?S.speedMul:1);if(t.onGround){const m=n*l,u=n!==0&&t.vx!==0&&n>0!=t.vx>0,x=n===0||u?S.groundBrake:S.groundAccel,y=m-t.vx,b=x*e;Math.abs(y)<=b?t.vx=m:t.vx+=y>0?b:-b}else if(n!==0){const m=n*l,u=m-t.vx,x=S.airAccel*e;Math.abs(u)<=x?t.vx=m:t.vx+=u>0?x:-x}else if(t.vx!==0){const m=S.airAccel*Il*e;Math.abs(t.vx)<=m?t.vx=0:t.vx-=t.vx>0?m:-m}let d=null;if(t.onGround&&n!==0){const m=n>0?1:-1;if(d=jl(s,t,m),d){t.pushing=!0,t.pushT+=e;const u=m*S.pushSpeed;t.vx=u,d.vx=u,d.facing=m,s.autoFrost&&t.pushT>=S.autoKickPush&&(Xi(s,d,m,0,i.down),t.kickT=0,t.pushing=!1,t.pushT=0,d=null)}else t.pushing=!1,t.pushT=0}else t.pushing=!1,t.pushT=0;const f=t.vy,p=ft(s.stage,t,e,t.dropT>0?Bl:void 0);p.wall!==0&&t.vx*p.wall>0&&(t.vx=0),p.wrapped&&s.emit("wrap",t.x,t.y,{kind:"player"});let g=!1;if(!t.onGround&&t.dropT<=0&&t.vy<=0)for(let m=0;m<s.enemies.length;m++){const u=s.enemies[m];if(u.state!=="ball")continue;const x=u.y+S.ballR*2;if(!(Math.abs(t.x-u.x)>u.hw+t.hw*.5)&&(c===u&&f<=0||r>=x-Is&&t.y<=x+.05)){t.y=x,t.vy=0,t.onGround=!0,a||(g=!0);break}}for(let m=0;m<s.enemies.length;m++){const u=s.enemies[m];if(u.state!=="ball"||t.y>=u.y+u.h-or||u.y>=t.y+t.h)continue;const x=Math.max(-H+u.hw,Math.min(H-u.hw,u.x+u.vx*e));t.x+t.hw>x-u.hw&&t.x-t.hw<x+u.hw&&(o<=u.x?(t.x=x-u.hw-t.hw,(u!==d||x===u.x)&&t.vx>0&&(t.vx=0)):(t.x=x+u.hw+t.hw,(u!==d||x===u.x)&&t.vx<0&&(t.vx=0)),t.x<-H+t.hw?t.x=-H+t.hw:t.x>H-t.hw&&(t.x=H-t.hw))}if((p.landed||g)&&(t.landT=0,te.set(t,!1),s.emit("land",t.x,t.y,{value:p.impact})),t.onGround&&(te.set(t,!1),t.walked+=Math.abs(t.x-o)),t.vy<=0&&!t.onGround)for(let m=0;m<s.enemies.length;m++){const u=s.enemies[m];if(u.state!=="rolling")continue;const x=u.y+S.ballR,y=u.y+S.ballR*2;if(r>=x&&t.y<=y+Is&&Math.abs(t.x-u.x)<=u.hw+t.hw){t.state="ride",t.stateT=0,t.rideId=u.id,t.x=u.x,t.y=y,t.vx=u.vx,t.vy=u.vy,t.facing=u.facing,t.onGround=!0,t.pushing=!1,t.pushT=0,te.set(t,!1),s.emit("ride",t.x,t.y);return}}if(t.giantT>0)for(let m=0;m<s.enemies.length;m++){const u=s.enemies[m];if(u.state!=="active"||!se(t,u))continue;const x=er(s);u.state="dead",Ws(s,x.id,u,"sweep"),sr(s,x.id,u.x,u.y),Us(s,u.x,u.y+u.h*.5)}if(i.actionAPressed){const m=rn(s,t);m?(Xi(s,m,t.facing,0,i.down&&!i.jumpPressed),t.kickT=0,t.pushing=!1,t.pushT=0,t.shotCooldown=S.shotCooldown):t.shotCooldown<=0&&ri(s,t)}else i.actionAHeld?t.shotCooldown<=0&&ri(s,t):s.autoFrost&&t.shotCooldown<=0&&Ul(s,t)&&ri(s,t)}function Fl(s,t){for(let e=0;e<s.stage.ledges.length;e++){const i=s.stage.ledges[e],n=i.w*.5+t.hw*.25;if(t.x>=i.x-n&&t.x<=i.x+n&&Math.abs(t.y-Kt(i,t.x))<=.06)return!0}return!1}function jl(s,t,e){let i=null,n=1/0;for(let a=0;a<s.enemies.length;a++){const o=s.enemies[a];if(o.state==="ball"&&!(t.y>=o.y+o.h-or||o.y>=t.y+t.h))if(e===1){if(o.x<=t.x)continue;const r=o.x-o.hw-(t.x+t.hw);r<=Jn&&r<n&&(n=r,i=o)}else{if(o.x>=t.x)continue;const r=t.x-t.hw-(o.x+o.hw);r<=Jn&&r<n&&(n=r,i=o)}}return i}function rn(s,t){let e=null,i=1/0;for(let n=0;n<s.enemies.length;n++){const a=s.enemies[n];if(a.state!=="ball")continue;const o=a.y+S.ballR*2;if(Math.abs(t.y-o)<=Is&&Math.abs(t.x-a.x)<=a.hw+t.hw*.5){const l=Math.abs(t.x-a.x);l<i&&(i=l,e=a);continue}if(t.y>=a.y+a.h||a.y>=t.y+t.h)continue;const r=Math.abs(t.x-a.x)<t.hw+a.hw,c=t.facing===1?a.x-a.hw-(t.x+t.hw):t.x-t.hw-(a.x+a.hw),h=t.facing===1?a.x>=t.x:a.x<=t.x;if(r||h&&c<=S.kickReach){const l=Math.abs(a.x-t.x);l<i&&(i=l,e=a)}}return e}function Ul(s,t){const e=t.rangeT>0?S.shotLifeFar:S.shotLife,i=S.shotSpeed*e+t.hw+rr;for(let a=0;a<s.enemies.length;a++){const o=s.enemies[a];if(o.state!=="active")continue;const r=(o.x-t.x)*t.facing;if(!(r<=0||r>i+o.hw)&&o.y<t.y+t.h+gs&&o.y+o.h>t.y-gs)return!0}const n=s.boss;if(n&&n.alive){const a=(n.x-t.x)*t.facing;if(a>0&&a<=i+n.hw&&n.y<t.y+t.h+gs&&n.y+n.h>t.y-gs)return!0}return!1}function ri(s,t){const e=t.x+t.facing*(t.hw+rr),i=t.y+Nl,n=t.facing*S.shotSpeed+zl*t.vx,a=S.shotLift,o=t.rangeT>0?S.shotLifeFar:S.shotLife,r=t.powerT>0?2:1;Ks(s,"snow",e,i,n,a,o,r),t.shotCooldown=S.shotCooldown,t.shotT=0,s.emit("shot",e,i,{dir:t.facing,kind:"snow"})}const sa=.35,Wl=.8,$l=4,Xl=.6,Yl=9,ci=1e-6,Ye={x:0,y:0,hw:0,h:0};function Vl(s,t){for(let e=0;e<s.floor.length;e++){const i=s.floor[e];if(t>=i[0]&&t<=i[1])return!0}return!1}function ia(s,t,e,i,n){return Ye.x=t,Ye.y=e,Ye.hw=i,Ye.h=n,se(s.player,Ye)}function na(s,t,e,i,n){const a={id:s.newId(),kind:"wave",x:t,px:t,y:e,vx:i*n,warn:0,life:$l,alive:!0};return s.hazards.push(a),a}function Kl(s,t,e,i,n){const a={id:s.newId(),kind:"column",x:t,px:t,y:e,vx:0,warn:i,life:n,alive:!0};return s.hazards.push(a),a}function ql(s,t){let e=0;for(let i=0;i<s.hazards.length;i++){const n=s.hazards[i];if(n.alive){if(n.px=n.x,n.warn>0){n.warn-=t,n.warn<=ci&&(n.warn=0),s.hazards[e++]=n;continue}if(n.kind==="wave"){if(n.x+=n.vx*t,Math.abs(n.x)+sa>=H||!Vl(s.stage,n.x)){n.alive=!1;continue}if(n.life-=t,ia(s,n.x,n.y,sa,Wl)&&me(s,"wave",n.vx>=0?1:-1),n.life<=ci){n.alive=!1;continue}}else if(n.life-=t,ia(s,n.x,n.y,Xl,Yl)&&me(s,"fire",s.player.x>=n.x?1:-1),n.life<=ci){n.alive=!1;continue}s.hazards[e++]=n}}s.hazards.length=e}const ae=3,Jl=1.8,Zl=.7,aa=.5,li=1.8,Ge=5.2,Ve=1.6,Ql=1,ws=1,th=.45,oa=4.2,eh=4,sh=.36,ih=1.3,nh=1.8,Yi=6,hi=8,cr=1.2,ra=7.5,ah=1.2,Vi=1.25,lr=.5,ke=3,di=2.4,bs=.6,ys=-2.8,vs=0,ks=.8,hr=4.2,oh=2,dr=3,rh=2,ch=1.2,ca=.6,lh=.3,hh=.75,dh=.35,fh=.55,ph=4,uh=40,Nt=1e-6,la=[-6.5,-5.2,-3.9,-2.6,-1.3,0,1.3,2.6,3.9,5.2,6.5],mh=[-3.9,-2.6,1.3,2.6],Re=[0,1,2,3,4,5,6,7,8,9,10],Yt=[0,0,0,0];function oe(s,t){t.facing=s.player.x>=t.x?1:-1}function we(s,t,e){t.hoverT+=e;const i=Zl+aa*Math.sin(t.hoverT*li),n=i-s.y,a=Ge*e;if(Math.abs(n)<=a)s.y=i,s.vy=aa*li*Math.cos(t.hoverT*li);else{const o=n>0?1:-1;s.vy=o*Ge,s.y+=s.vy*e}}function xh(s,t,e){if(s.x>ae){const i=Ge*e;s.x=Math.max(ae,s.x-i),s.vx=-Ge,t.patrolDir=-1;return}if(s.x<-ae){const i=Ge*e;s.x=Math.min(-ae,s.x+i),s.vx=Ge,t.patrolDir=1;return}s.vx=t.patrolDir*Jl,s.x+=s.vx*e,s.x>=ae?(s.x=ae,t.patrolDir=-1):s.x<=-ae&&(s.x=-ae,t.patrolDir=1)}function gh(s,t){const e=t.x+t.facing*ih,i=t.y+nh,n=s.player.x,a=s.player.y+s.player.h*.5,o=Math.atan2(a-i,n-e);for(let r=-1;r<=1;r++){const c=o+r*sh,h=Math.cos(c)*oa,l=Math.sin(c)*oa;Ks(s,"fireball",e,i,h,l,eh,1)}}function ha(s,t){let e=!1,i=ds(s);for(let n=0;n<rh&&!(i>=dr);n++){const a=n===0?-1:1,o=xe(t.x+a*ch,-H+ca,H-ca);le(s.stage,o,t.y)!==null&&(qs(s,"bombminion",o,t.y,a,!0),i++,e=!0)}return e}function wh(s){let t=0;s[0]-bs- -H>=di&&t++;for(let e=0;e<ke-1;e++)s[e+1]-bs-(s[e]+bs)>=di&&t++;return H-(s[ke-1]+bs)>=di&&t++,t>=2}function da(s){let t=!1;const e=la.length;for(let i=0;i<uh;i++){for(let a=0;a<e;a++)Re[a]=a;for(let a=0;a<ke;a++){const o=a+Math.floor(s.random()*(e-a)),r=Re[a];Re[a]=Re[o],Re[o]=r,Yt[a]=la[Re[a]]}for(let a=1;a<ke;a++){const o=Yt[a];let r=a-1;for(;r>=0&&Yt[r]>o;)Yt[r+1]=Yt[r],r--;Yt[r+1]=o}if(!wh(Yt))continue;let n=!0;for(let a=0;a<ke;a++)if(le(s.stage,Yt[a],0)===null){n=!1;break}if(n){t=!0;break}}if(!t)for(let i=0;i<ke;i++)Yt[i]=mh[i];for(let i=0;i<ke;i++){const n=Yt[i],a=le(s.stage,n,0);Kl(s,n,a===null?W:a,Vi,lr)}}function fi(s,t,e){t.x<0?e.diveSide=-1:t.x>0?e.diveSide=1:e.diveSide=s.random()<.5?-1:1,t.aimX=-e.diveSide*Yi,t.aimY=xe(s.player.y,W,ah),e.diveArrived=!1,e.lastAttack="dive_windup",j(s,t,"dive_windup",cr)}function bh(s,t,e){if(e.lowEnemyT>=ph&&(ha(s,t),e.lowEnemyT=0),e.attacksSinceRest>=oh){e.attacksSinceRest=0,e.restLanded=!1,e.restStartX=t.x,e.restStartY=t.y,e.restElapsed=0,t.onGround=!1,j(s,t,"rest",hr);return}if(ds(s)<dr&&s.random()<lh&&ha(s,t),t.phase===1){e.lastAttack="breath_windup",j(s,t,"breath_windup",ws);return}if(t.phase===2){(e.lastAttack==="breath_windup"?s.random()<hh:s.random()<dh)?fi(s,t,e):(e.lastAttack="breath_windup",j(s,t,"breath_windup",ws));return}const i=s.random();e.lastAttack==="rain_windup"?i<.5?(e.lastAttack="breath_windup",j(s,t,"breath_windup",ws)):fi(s,t,e):e.lastAttack==="dive_windup"?i<.5?(e.lastAttack="rain_windup",da(s),j(s,t,"rain_windup",Vi)):(e.lastAttack="breath_windup",j(s,t,"breath_windup",ws)):i<fh?(e.lastAttack="rain_windup",da(s),j(s,t,"rain_windup",Vi)):fi(s,t,e)}function yh(s,t,e,i){switch(t.act){case"enter":{t.vx=0,t.onGround=!1,oe(s,t),we(t,e,i),t.actT-=i,t.actT<=Nt&&j(s,t,"idle",Ve);return}case"roar":{t.vx=0,t.onGround=!1,oe(s,t),we(t,e,i),t.actT-=i,t.actT<=Nt&&j(s,t,"idle",Ve);return}case"idle":{t.onGround=!1,oe(s,t),xh(t,e,i),we(t,e,i),t.actT-=i,t.actT<=Nt&&bh(s,t,e);return}case"breath_windup":{t.vx=0,t.onGround=!1,oe(s,t),we(t,e,i),t.actT-=i,t.actT<=Nt&&(gh(s,t),e.attacksSinceRest+=1,j(s,t,"breath",th));return}case"breath":{t.vx=0,t.onGround=!1,oe(s,t),we(t,e,i),t.actT-=i,t.actT<=Nt&&j(s,t,"idle",Ve);return}case"dive_windup":{t.onGround=!1;const n=e.diveSide*Yi;if(t.facing=-e.diveSide,!e.diveArrived){const a=n-t.x,o=t.aimY-t.y,r=Math.hypot(a,o),c=hi*i;r<=c||r<=Nt?(t.x=n,t.y=t.aimY,t.vx=0,t.vy=0,e.diveArrived=!0):(t.vx=a/r*hi,t.vy=o/r*hi,t.x+=t.vx*i,t.y+=t.vy*i),t.actT=cr;return}t.x=n,t.y=t.aimY,t.vx=0,t.vy=0,t.actT-=i,t.actT<=Nt&&j(s,t,"dive",2*Yi/ra);return}case"dive":{t.onGround=!1;const n=t.aimX>=t.x?1:-1;t.facing=n,t.vx=n*ra,t.vy=0,t.y=t.aimY,t.x+=t.vx*i,t.actT-=i,(n>0&&t.x>=t.aimX||n<0&&t.x<=t.aimX||t.actT<=Nt)&&(t.x=t.aimX,t.vx=0,e.attacksSinceRest+=1,j(s,t,"idle",Ql));return}case"rain_windup":{t.vx=0,t.onGround=!1,oe(s,t),we(t,e,i),t.actT-=i,t.actT<=Nt&&(e.attacksSinceRest+=1,j(s,t,"rain",lr));return}case"rain":{t.vx=0,t.onGround=!1,oe(s,t),we(t,e,i),t.actT-=i,t.actT<=Nt&&j(s,t,"idle",Ve);return}case"rest":{if(oe(s,t),!e.restLanded){e.restElapsed+=i;const n=e.restElapsed>=ks-Nt?1:e.restElapsed/ks;t.x=e.restStartX+(vs-e.restStartX)*n,t.y=e.restStartY+(ys-e.restStartY)*n,t.vx=(vs-e.restStartX)/ks,t.vy=(ys-e.restStartY)/ks,t.actT=hr,n>=1&&(e.restLanded=!0,t.x=vs,t.y=ys,t.vx=0,t.vy=0,t.onGround=!0);return}t.x=vs,t.y=ys,t.vx=0,t.vy=0,t.onGround=!0,t.actT-=i,t.actT<=Nt&&(t.onGround=!1,j(s,t,"idle",Ve));return}default:return}}const he=2.6,fa=.4,vh=.6,kh=.25,Mh=.1,Th=.25,Eh=1.3,Sh=1.7,fr=1.12,Ah=2,pa=1.05,Ph=.45,ua=5,pi=.8,Lh=.4,pr=4,ui=2,ma=3,_h=6,Ch=9,Rh=.8,Ih=3,Nh=.6,zh=2.4,xa=6.8,Bh=1.1,Ie=.9,ga=4.5,$s=5,Oh=2.6,Ne=1,Dh=1.1,Gh=2.5,Hh=.45,Fh=.3,jh=.65,Uh=36,Ht=1e-6;function Ke(s,t){t.facing=s.player.x>=t.x?1:-1}function $t(s,t){return s.phase>=2?t/fr:t}function ur(s){return s.phase>=2?Sh:Eh}function wa(s,t,e){const i=t.phase>=2?ua*fr:ua;na(s,t.x,e,-1,i),na(s,t.x,e,1,i),s.emit("boss_slam",t.x,e)}function Wh(s,t){const e=pr-(ds(s)+br(s)),i=e>=ui?ui:e===1?1:0;for(let n=0;n<i;n++){const a=i===ui?n===0?-1:1:s.random()<.5?-1:1,o=ma+s.random()*(_h-ma),r=t.x+a*Nh,h=(xe(t.x+a*o,-xa,xa)-r)/Rh;Ks(s,"boulder",r,t.y+zh,h,Ch,Ih,1)}}function Ki(s,t,e){e.walkTargetX=xe(t.x,-he+fa,he-fa);const i=Math.abs(e.walkTargetX-t.x),n=Math.max(kh,i/ur(t)+Mh);j(s,t,"walk",n)}function $h(s,t,e){if(Math.abs(t.x)>he){Ki(s,t,e);return}if(e.attacksSinceRest>=Ah){e.attacksSinceRest=0,e.walkedThisCycle=!1,j(s,t,"rest",$t(t,Oh));return}const i=ds(s)+br(s)<pr;if(e.lowEnemyT>=Gh&&i){e.lowEnemyT=0,e.walkedThisCycle=!1,e.lastAttack="throw_windup",j(s,t,"throw_windup",pi);return}if(!e.walkedThisCycle){e.walkedThisCycle=!0;let n=xe(s.player.x,-he,he);Math.abs(n-t.x)<vh&&(n=(s.random()*2-1)*he),e.walkTargetX=n,j(s,t,"walk",$t(t,Dh));return}if(e.walkedThisCycle=!1,t.phase>=2){const n=s.random();i&&e.lastAttack!=="throw_windup"&&n<Fh?(e.lastAttack="throw_windup",j(s,t,"throw_windup",pi)):e.lastAttack==="slam_windup"||e.lastAttack!=="leap_windup"&&n<jh?(t.aimX=xe(s.player.x,-$s,$s),e.lastAttack="leap_windup",j(s,t,"leap_windup",Bh)):(e.lastAttack="slam_windup",j(s,t,"slam_windup",pa));return}i&&(e.lastAttack==="slam_windup"||s.random()<Hh)?(e.lastAttack="throw_windup",j(s,t,"throw_windup",pi)):(e.lastAttack="slam_windup",j(s,t,"slam_windup",pa))}function Xh(s,t,e,i){switch(t.act){case"enter":{t.vx=0,t.vy=0,t.y=e.floorY,t.onGround=!0,Ke(s,t),t.actT-=i,t.actT<=Ht&&j(s,t,"idle",$t(t,Ne));return}case"roar":{t.vx=0,t.y>e.floorY?(t.vy-=Uh*i,t.y+=t.vy*i,t.y<=e.floorY&&(t.y=e.floorY,t.vy=0,t.onGround=!0)):(t.y=e.floorY,t.vy=0,t.onGround=!0),t.actT-=i,t.actT<=Ht&&(t.y=e.floorY,t.vy=0,t.onGround=!0,j(s,t,"idle",$t(t,Ne)));return}case"idle":{t.vx=0,t.vy=0,t.y=e.floorY,t.onGround=!0,Ke(s,t),t.actT-=i,t.actT<=Ht&&$h(s,t,e);return}case"walk":{t.y=e.floorY,t.vy=0,t.onGround=!0,Ke(s,t);const n=ur(t),a=e.walkTargetX-t.x,o=n*i;Math.abs(a)<=o?(t.x=e.walkTargetX,t.vx=0,t.actT=0):(t.vx=a>0?n:-n,t.x+=t.vx*i,t.actT-=i),t.x=xe(t.x,-$s,$s),t.actT<=Ht&&(t.vx=0,Math.abs(t.x)>he?Ki(s,t,e):j(s,t,"idle",$t(t,Th)));return}case"slam_windup":{t.vx=0,t.vy=0,t.y=e.floorY,t.onGround=!0,Ke(s,t),t.actT-=i,t.actT<=Ht&&(wa(s,t,e.floorY),e.attacksSinceRest+=1,j(s,t,"slam",$t(t,Ph)));return}case"slam":{t.vx=0,t.vy=0,t.y=e.floorY,t.onGround=!0,t.actT-=i,t.actT<=Ht&&j(s,t,"idle",$t(t,Ne));return}case"throw_windup":{t.vx=0,t.vy=0,t.y=e.floorY,t.onGround=!0,Ke(s,t),t.actT-=i,t.actT<=Ht&&(Wh(s,t),e.attacksSinceRest+=1,j(s,t,"throw",$t(t,Lh)));return}case"throw":{t.vx=0,t.vy=0,t.y=e.floorY,t.onGround=!0,t.actT-=i,t.actT<=Ht&&j(s,t,"idle",$t(t,Ne));return}case"leap_windup":{t.vx=0,t.vy=0,t.y=e.floorY,t.onGround=!0,t.facing=t.aimX>=t.x?1:-1,t.actT-=i,t.actT<=Ht&&(e.leapStartX=t.x,e.leapElapsed=0,t.onGround=!1,j(s,t,"leap",Ie));return}case"leap":{e.leapElapsed+=i;const n=e.leapElapsed>=Ie-Ht?1:e.leapElapsed/Ie;t.x=e.leapStartX+(t.aimX-e.leapStartX)*n,t.y=e.floorY+4*ga*n*(1-n),t.vx=(t.aimX-e.leapStartX)/Ie,t.vy=4*ga*(1-2*n)/Ie,t.actT=Math.max(0,Ie-e.leapElapsed),n>=1&&(t.x=t.aimX,t.y=e.floorY,t.vx=0,t.vy=0,t.onGround=!0,wa(s,t,e.floorY),e.attacksSinceRest+=1,Math.abs(t.x)>he?Ki(s,t,e):j(s,t,"idle",$t(t,Ne)));return}case"rest":{t.vx=0,t.vy=0,t.y=e.floorY,t.onGround=!0,t.actT-=i,t.actT<=Ht&&j(s,t,"idle",$t(t,Ne));return}default:return}}const ba=1.2,Yh=1.2,Vh=.6,Kh=.55,qh=.75,Jh=.6,Zh=.8,Qh=.7,t0=.9,e0=.9,s0=9,i0=4,n0=2,a0=100,o0=1e4,r0=-.2,mr=4,xr=8,gr=4,c0=2,l0=.7,h0=.5,d0=1.8,qi=new WeakMap;function wr(s,t,e){let i=0;if(s==="dragon"){const n=xe((e-l0)/h0,-1,1);i=Math.asin(n)/d0}return{floorY:e,attacksSinceRest:0,lowEnemyT:0,walkedThisCycle:!1,walkTargetX:t,leapStartX:t,leapElapsed:0,hoverT:i,patrolDir:1,diveSide:-1,diveArrived:!1,restLanded:!1,restStartX:t,restStartY:e,restElapsed:0,lastAttack:"idle"}}function f0(s){let t=qi.get(s);return t||(t=wr(s.kind,s.x,s.y),qi.set(s,t)),t}function xe(s,t,e){return s<t?t:s>e?e:s}function ds(s){let t=0;for(let e=0;e<s.enemies.length;e++)s.enemies[e].state!=="dead"&&t++;return t}function br(s){let t=0;for(let e=0;e<s.shots.length;e++){const i=s.shots[e];i.alive&&i.kind==="boulder"&&t++}return t}function p0(s){switch(s){case"slam_windup":return qh;case"throw_windup":return Jh;case"leap_windup":return Zh;case"breath_windup":return Qh;case"dive_windup":return t0;case"rain_windup":return e0;default:return 0}}function j(s,t,e,i){const n=p0(e),a=n>0?Math.max(Kh,n,i):i;t.act=e,t.actT=a,t.actLen=a,s.emit("boss_act",t.x,t.y,{label:e})}function u0(s){const[t,e]=os[s.kind],i={kind:s.kind,x:s.x,y:s.y,px:s.x,py:s.y,vx:0,vy:0,hw:t,h:e,facing:-1,onGround:s.kind==="yeti",hp:s.hp,maxHp:s.hp,phase:1,act:"enter",actT:ba,actLen:ba,hurtT:s0,chip:0,aimX:s.x,aimY:s.y,alive:!0};return qi.set(i,wr(s.kind,s.x,s.y)),i}function m0(s,t){const e=s.boss;if(!e||!e.alive||e.act==="dead")return;e.px=e.x,e.py=e.y,e.hurtT+=t;const i=f0(e);e.act!=="enter"&&(ds(s)<c0?i.lowEnemyT+=t:i.lowEnemyT=0),e.kind==="yeti"?Xh(s,e,i,t):yh(s,e,i,t),e.alive&&e.act!=="rest"&&e.act!=="enter"&&e.act!=="roar"&&se(s.player,e,r0)&&me(s,e.kind,s.player.x>=e.x?1:-1)}function x0(s){return s.kind==="yeti"?s.hp<=mr?2:1:s.hp<=gr?3:s.hp<=xr?2:1}function yr(s,t,e,i,n){const a=s.boss;if(!a||!a.alive||a.act==="enter"||a.act==="roar"||a.act==="dead")return!1;let o=t;if(n){if(a.chip+=1,a.chip<i0)return s.emit("freeze",e,i),!0;a.chip=0,o=1}if(a.kind==="dragon"&&a.act==="rest"&&(o*=n0),a.hp=Math.max(0,a.hp-o),a.hurtT=0,s.score+=a0*o,s.emit("boss_hit",e,i,{value:o}),a.hp<=0){s.score+=o0,a.alive=!1,a.vx=0,a.vy=0,j(s,a,"dead",0);for(let c=0;c<s.enemies.length;c++)s.enemies[c].state="dead";for(let c=0;c<s.shots.length;c++)s.shots[c].alive=!1;for(let c=0;c<s.hazards.length;c++)s.hazards[c].alive=!1;return s.emit("boss_defeat",a.x,a.y,{kind:a.kind}),!0}const r=x0(a);return r>a.phase?(a.phase=r,a.vx=0,a.vy=0,a.kind==="dragon"&&(a.onGround=!1),j(s,a,"roar",Yh),s.emit("boss_phase",a.x,a.y,{value:a.phase}),!0):(!n&&(a.act==="slam_windup"||a.act==="throw_windup"||a.act==="breath_windup")&&(a.vx=0,a.vy=0,j(s,a,"idle",Vh)),!0)}const g0=.24,w0=.28,b0=.48,ya=16,y0=4,v0={gravityUp:S.shotGravity,gravityDown:S.shotGravity,drop:!0},k0={gravityUp:ya,gravityDown:ya};function Ks(s,t,e,i,n,a,o,r=1){const c=t==="snow"?S.shotR:t==="ember"?g0:t==="fireball"?w0:b0,h={id:s.newId(),kind:t,x:e,y:i,px:e,py:i,vx:n,vy:a,hw:c,h:c*2,facing:n<0?-1:1,onGround:!1,power:r,life:o,alive:!0};return s.shots.push(h),h}function M0(s,t){let e=0;for(let i=0;i<s.shots.length;i++){const n=s.shots[i];n.alive&&(s.shots[e++]=n)}s.shots.length=e;for(let i=0;i<s.shots.length;i++){const n=s.shots[i];if(n.px=n.x,n.py=n.y,n.life-=t,n.life<=0){n.alive=!1;continue}n.kind==="snow"?T0(s,n,t):n.kind==="boulder"?S0(s,n,t):E0(s,n,t)}}function T0(s,t,e){const i=ft(s.stage,t,e,v0);for(let n=0;n<s.enemies.length;n++){const a=s.enemies[n];if((a.state==="active"||a.state==="ball")&&se(t,a)){Al(s,a,t.power),t.alive=!1;return}}if(s.boss&&s.boss.alive&&se(t,s.boss)){yr(s,t.power,t.x,t.y+t.h*.5,!0),t.alive=!1;return}(i.wall!==0||t.onGround)&&(t.alive=!1)}function E0(s,t,e){if(t.x+=t.vx*e,t.y+=t.vy*e,t.x-t.hw<-H||t.x+t.hw>H||t.y<Zo||t.y>Qo){t.alive=!1;return}if(se(t,s.player)){const i=t.vx>=0?1:-1;(me(s,t.kind,i)||s.player.giantT>0)&&(t.alive=!1)}}function S0(s,t,e){const i=ft(s.stage,t,e,k0);if(i.wall!==0&&(t.vx=0),se(t,s.player)&&me(s,"boulder",t.vx>=0?1:-1),i.landed||t.onGround){t.alive=!1,s.emit("explode",t.x,t.y,{kind:"boulder"});let n=0;for(let a=0;a<s.enemies.length;a++)s.enemies[a].state!=="dead"&&n++;if(n<y0){const a=s.player.x>=t.x?1:-1;qs(s,"walker",t.x,t.y,a,!0)}}}const de={gravityUp:S.gravityUp,gravityDown:S.gravityDown,maxFall:S.maxFall},A0=1.5,P0=.14,L0=1.6,va=.75,ka=.15,Ma=.4,Ta=1.2,_0=2,C0=.55,R0=.5,I0=4.8,N0=2.2,Ea=.6,Sa=12,z0=14,Aa=3.4,B0=1.1,Pa=2.2,La=.5,O0=.9;function fe(s,t,e){e&&(t.px=t.x,t.py=t.y,s.emit("wrap",t.x,t.y,{value:t.id,kind:t.kind}))}function D0(s,t,e,i){const n=s.player,a=t.x,o=t.y;if(t.act==="move"){const c=t.onGround,h=A0*i;if(c){const d=t.hw+h*e+P0;if(js(s.stage,t.x,t.y,t.facing*d))t.vx=t.facing*h;else{const f=t.facing===1?-1:1;js(s.stage,t.x,t.y,f*d)?(t.facing=f,t.vx=t.facing*h):t.vx=0}}else t.vx=t.facing*h;const l=ft(s.stage,t,e,de);fe(s,t,l.wrapped),l.wall!==0?t.facing=l.wall===1?-1:1:c&&l.left&&(t.x=a,t.y=o,t.vy=0,t.onGround=!0,t.facing=t.facing===1?-1:1),t.onGround&&!l.wrapped&&(t.walked+=Math.hypot(t.x-a,t.y-o)),t.onGround&&t.frost<2&&t.actT<=0&&n.state!=="dead"&&Math.abs(n.y-t.y)<=L0&&(n.x!==t.x&&(t.facing=n.x>t.x?1:-1),t.act="windup",t.actLen=va,t.actT=va,t.vx=0,s.emit("windup",t.x,t.y,{value:t.id,kind:t.kind}));return}if(t.act==="windup"){t.vx=0;const c=ft(s.stage,t,e,de);if(fe(s,t,c.wrapped),t.actT<=0){const h=t.x+t.facing*C0,l=t.y+R0;Ks(s,"ember",h,l,t.facing*I0,0,N0),s.emit("ember",h,l,{value:t.id,dir:t.facing}),t.act="attack",t.actLen=ka,t.actT=ka}return}if(t.act==="attack"){t.vx=0;const c=ft(s.stage,t,e,de);fe(s,t,c.wrapped),t.actT<=0&&(t.act="recover",t.actLen=Ma,t.actT=Ma);return}t.vx=0;const r=ft(s.stage,t,e,de);if(fe(s,t,r.wrapped),t.actT<=0){const c=Ta+s.random()*(_0-Ta);t.act="move",t.actLen=c,t.actT=c}}function G0(s,t,e,i){const n=s.player,a=t.x,o=t.y;if(t.act==="move"){t.onGround&&(t.vx=0);const c=ft(s.stage,t,e,de);fe(s,t,c.wrapped),t.onGround&&!c.wrapped&&(t.walked+=Math.hypot(t.x-a,t.y-o)),t.onGround&&t.frost<2&&t.actT<=0&&(n.x!==t.x&&(t.facing=n.x>t.x?1:-1),t.act="windup",t.actLen=Ea,t.actT=Ea,t.vx=0,s.emit("windup",t.x,t.y,{value:t.id,kind:t.kind}));return}if(t.act==="windup"){t.vx=0;const c=ft(s.stage,t,e,de);if(fe(s,t,c.wrapped),t.actT<=0){const h=n.x-t.x;h!==0&&(t.facing=h>0?1:-1);const l=Math.max(-Aa,Math.min(Aa,h*B0));t.vx=l*i,t.vy=Sa+s.random()*(z0-Sa),t.onGround=!1,t.act="attack",t.actLen=Pa,t.actT=Pa}return}if(t.act==="attack"){const c=ft(s.stage,t,e,de);if(fe(s,t,c.wrapped),c.wrapped&&t.actT<1&&(t.actT=1),c.wall!==0&&(t.vx=-t.vx*.5,t.facing=c.wall===1?-1:1),c.landed||t.onGround&&t.vy<=0||t.actT<=0){t.vx=0;const h=La+s.random()*(O0-La);t.act="recover",t.actLen=h,t.actT=h}return}t.onGround&&(t.vx=0);const r=ft(s.stage,t,e,de);fe(s,t,r.wrapped),t.actT<=0&&(t.act="move",t.actLen=.05,t.actT=0)}const He={gravityUp:S.gravityUp,gravityDown:S.gravityDown,maxFall:S.maxFall},mi=2.2,_a=4.6,H0=5,F0=1.2,Ca=.65,Ra=.7,Ia=.6,xi=.4,gi=1.4,wi=.35,j0=13.2,vr=.6,U0=3,W0=2.8,$0=.55,Na=3.5,X0=.15,Y0=2,za=2.2,bi=1.7,Ba=1.6,V0=.15;function Oa(s,t){const e=s.ledges;let i=NaN,n=1/0;for(let a=0;a<e.length;a++){const o=e[a],r=o.w*.5,c=o.x-r+t.hw,h=o.x+r-t.hw,l=c<=h?Math.max(c,Math.min(h,t.x)):o.x,f=Kt(o,l)-t.y,p=Math.abs(l-t.x);f>vr&&f<=U0&&p<=W0&&p<n&&(n=p,i=l)}return i}function Fe(s,t,e){e&&(t.px=t.x,t.py=t.y,s.emit("wrap",t.x,t.y,{value:t.id,kind:t.kind}))}function K0(s,t,e,i){const n=s.player,a=t.x,o=t.y,r=t.facing*(t.hw+X0),c=t.onGround&&js(s.stage,t.x,t.y,r);if(t.act==="move"){t.vx=t.facing*mi*i;const l=ft(s.stage,t,e,He);if(Fe(s,t,l.wrapped),l.wall!==0?t.facing=l.wall===1?-1:1:c&&t.onGround&&!js(s.stage,t.x,t.y,r)&&s.random()<.5&&(t.facing=t.facing===1?-1:1,t.vx=t.facing*mi*i),t.onGround&&!l.wrapped&&(t.walked+=Math.hypot(t.x-a,t.y-o)),t.onGround&&t.frost<2&&t.actT<=0&&n.state!=="dead"){const d=n.x-t.x,f=n.y-t.y;if(Math.abs(f)<=F0&&Math.abs(d)<=H0)d!==0&&(t.facing=d>0?1:-1),t.act="windup",t.actLen=Ca,t.actT=Ca,t.vx=0,s.emit("windup",t.x,t.y,{value:t.id,kind:t.kind});else if(f>vr){const p=Oa(s.stage,t);if(!Number.isNaN(p)){const g=p-t.x;Math.abs(g)>.1?t.facing=g>0?1:-1:d!==0&&(t.facing=d>0?1:-1),t.act="windup",t.actLen=xi,t.actT=xi,t.vx=0,s.emit("windup",t.x,t.y,{value:t.id,kind:t.kind})}}}return}if(t.act==="windup"){t.vx=0;const l=ft(s.stage,t,e,He);if(Fe(s,t,l.wrapped),t.actT<=0)if(t.actLen===xi){const d=Oa(s.stage,t),f=Number.isNaN(d)?t.facing*mi*i:Math.max(-Na,Math.min(Na,(d-t.x)/$0))*i;t.vx=f,t.vy=j0,t.onGround=!1,t.act="attack",t.actLen=gi,t.actT=gi}else t.vx=t.facing*_a*i,t.act="attack",t.actLen=Ra,t.actT=Ra;return}if(t.act==="attack"){const l=t.actLen===gi;l||(t.vx=t.facing*_a*i);const d=ft(s.stage,t,e,He);Fe(s,t,d.wrapped),t.onGround&&!d.wrapped&&(t.walked+=Math.hypot(t.x-a,t.y-o)),l?(d.wall!==0&&(t.vx=0),(d.landed||t.onGround&&t.vy<=0||t.actT<=0)&&(t.vx=0,t.act="recover",t.actLen=wi,t.actT=wi)):(d.wall!==0||t.actT<=0)&&(d.wall!==0&&(t.facing=d.wall===1?-1:1),t.vx=0,t.act="recover",t.actLen=Ia,t.actT=Ia);return}t.vx=0;const h=ft(s.stage,t,e,He);if(Fe(s,t,h.wrapped),t.actT<=0){const d=t.actLen===wi?3+s.random()*2:.6+s.random()*.8;t.act="move",t.actLen=d,t.actT=d}}function q0(s,t,e,i){const n=s.player,a=t.x,o=t.y;if(t.act==="move"){t.fuse=-1;const r=n.x-t.x;Math.abs(r)>V0&&(t.facing=r>0?1:-1),t.vx=t.facing*Y0*i;const c=ft(s.stage,t,e,He);if(Fe(s,t,c.wrapped),c.wall!==0&&(t.facing=c.wall===1?-1:1),t.onGround&&!c.wrapped&&(t.walked+=Math.hypot(t.x-a,t.y-o)),t.frost<2&&n.state!=="dead"){const h=n.x-t.x,l=n.y+n.h*.5-(t.y+t.h*.5);h*h+l*l<za*za&&(t.act="windup",t.actLen=bi,t.actT=bi,t.fuse=bi,t.vx=0,s.emit("windup",t.x,t.y,{value:t.id,kind:t.kind}))}return}if(t.act==="windup"){t.vx=0;const r=ft(s.stage,t,e,He);if(Fe(s,t,r.wrapped),t.fuse=Math.max(0,t.actT),t.actT<=0){t.act="attack",t.fuse=0;const c=t.y+t.h*.5;if(s.emit("explode",t.x,c,{value:t.id,kind:"bomb"}),n.giantT<=0&&n.state!=="dead"){const h=n.x-t.x,l=n.y+n.h*.5-c;h*h+l*l<=Ba*Ba&&me(s,"bomb",h>=0?1:-1)}t.state="dead"}return}t.fuse=-1,t.act="move",t.actLen=.5,t.actT=.5}const J0=.6,Da=.2,Z0=1,Q0=1.5,td=9,ed=.5,sd=.2,id=1.15,nd=-.12,Ms=.6;function qs(s,t,e,i,n,a){const[o,r]=os[t],c=-H+o,h=H-o;let l=Math.max(c,Math.min(h,e));const d=Math.max(i,W)+J0;let f=le(s.stage,l,d);if(f===null){let x=!1;const y=o*.5;for(let b=0;b<2&&!x;b++){const w=b===0?d:an;for(let E=Da;E<=H*2&&!x;E+=Da)for(let M=1;M>=-1;M-=2){const k=l+M*E;if(k<c||k>h)continue;const L=le(s.stage,k,w);if(L!==null&&!(b===0&&(le(s.stage,k-y,w)===null||le(s.stage,k+y,w)===null))){l=k,f=L,x=!0;break}}}}const p=t==="bat",g=p?i:f!==null?f:W,m=Z0+s.random()*Q0,u={id:s.newId(),kind:t,x:l,y:g,px:l,py:g,vx:0,vy:0,hw:o,h:r,facing:n,onGround:!p,state:"active",act:"move",actT:m,actLen:m,frost:0,frostT:0,hitT:td,angry:!1,fuse:-1,homeY:p?g:0,walked:0,minion:a,chainId:0,spin:0,pspin:0,bounces:0,wraps:0,rollT:0,load:0,ballId:0,slot:0};return s.enemies.push(u),u}function ad(s,t){const e=s.enemies;let i=0;for(let n=0;n<e.length;n++){const a=e[n];a.state!=="dead"&&(i!==n&&(e[i]=a),i++)}e.length=i;for(let n=0;n<e.length;n++){const a=e[n];if(a.state==="dead")continue;if(a.state==="ball"||a.state==="rolling"||a.state==="carried"){a.fuse>=0&&(a.fuse=-1),a.act!=="move"&&(a.act="move",a.actLen=Ms,a.actT=Ms),s.practice&&a.state==="ball"&&(a.frostT=S.ballTime),Pl(s,a,t);continue}if(a.px=a.x,a.py=a.y,a.pspin=a.spin,a.hitT+=t,a.frost>0&&(a.frostT-=t,a.frostT<=0&&(a.frost=Math.max(0,a.frost-1),a.frostT=a.frost>0?S.thawTime:0,s.emit("thaw",a.x,a.y,{value:a.id,kind:a.kind}))),a.frost>=2&&a.act==="windup"&&(a.act="move",a.actLen=Ms,a.actT=Ms,a.fuse=-1),s.practice)continue;const o=a.frost>=2?sd:a.frost===1?ed:1,r=o*(a.angry?id:1);switch(a.actT=Math.max(0,a.actT-t*o),a.kind){case"walker":K0(s,a,t,r);break;case"bombminion":q0(s,a,t,r);break;case"spitter":D0(s,a,t,r);break;case"jumper":G0(s,a,t,r);break;case"bat":Yc(s,a,t,r);break}a.state==="active"&&a.frost===0&&s.player.giantT<=0&&se(s.player,a,nd)&&me(s,a.kind,s.player.x>=a.x?1:-1)}}const es=[{id:"move",glow:["Left","Right"],keys:"Run with ← and →",touch:"Run with ◀ and ▶"},{id:"jump",glow:["Jump"],keys:"Press Space or ↑ to jump up onto a ledge",touch:"Stand under a ledge and tap JUMP"},{id:"snow",glow:["Snow"],keys:"Hop down, face the grumble and hold J or the mouse button until it is a snowball",touch:"Hop down, face the grumble and hold SNOW until it is a snowball"},{id:"kick",glow:["Snow"],keys:"Walk up to the snowball and tap J or click to kick it",touch:"Walk up to the snowball and tap KICK"},{id:"chain",glow:["Snow"],keys:"A rolling ball takes everyone with it. Freeze one and kick it at the others!",touch:"A rolling ball takes everyone with it. Freeze one and kick it at the others!"}],od={title:"You are ready!",lines:["A critter that touches you costs a heart","↓ + Jump drops through a ledge","↓ + Kick launches a snowball high"],button:"▶ Play Floor 1"},rd={yeti:{title:"Yeti King",lines:["Freeze his grumbles into snowballs","Kick them into the King: three hits win","Jump when his fists hit the floor"],button:"▶ Fight!"},dragon:{title:"Clockwork Dragon",lines:["Roll snowballs into it, plain snow chips it too","When it lands, hits count double","Slip between the flames, leave its row when it aims"],button:"▶ Fight!"}},cd=3,ld=.9,kr="frost-roll-tutorial";function hd(){try{return localStorage.getItem(kr)==="1"}catch{return!0}}function Mr(){try{localStorage.setItem(kr,"1")}catch{}}class dd{constructor(t){this.sim=t,this.x=t.player.x}index=0;praise=0;run=0;x;spawned=!1;get done(){return this.index>=es.length}update(t){return this.done?!1:this.praise>0?(this.praise-=t,this.praise>0?!1:(this.praise=0,this.index++,this.spawned=!1,!0)):this.learnt()?(this.praise=ld,!0):!1}learnt(){const t=this.sim,e=t.player;switch(es[this.index].id){case"move":return this.run+=Math.min(.2,Math.abs(e.x-this.x)),this.x=e.x,this.run>=cd;case"jump":return e.onGround&&e.y>W+1;case"snow":return this.spawned||this.call([3.5]),!t.enemies.some(i=>i.state==="active");case"kick":return!t.enemies.some(i=>i.state==="active"||i.state==="ball");case"chain":return this.spawned?t.enemies.every(i=>i.state==="dead"||i.state==="rolling"||i.state==="carried"):(t.enemies.length||this.call([2.4,3.9,5.4]),!1)}}call(t){const e=this.sim.player.x<=0?1:-1;for(const i of t)qs(this.sim,"walker",e*i,W,e>0?-1:1,!1);this.spawned=!0}}const qe=1/60,Ga=4;class fd{rafId=null;lastTime=0;accumulator=0;running=!1;paused=!1;hitStopTimer=0;callbacks;boundVisibility;boundBlur;fps=60;frameMs=16.6;fpsAccum=0;fpsFrames=0;constructor(t){this.callbacks=t,this.boundVisibility=()=>{document.hidden&&!this.paused&&this.setPaused(!0)},this.boundBlur=()=>{this.lastTime=0}}start(){if(this.running)return;this.running=!0,this.lastTime=performance.now(),this.accumulator=0,document.addEventListener("visibilitychange",this.boundVisibility),window.addEventListener("blur",this.boundBlur);const t=e=>{if(!this.running)return;if(this.rafId=requestAnimationFrame(t),this.lastTime===0){this.lastTime=e;return}let i=(e-this.lastTime)/1e3;if(this.lastTime=e,i<0&&(i=0),i>.1&&(i=.1),this.frameMs=this.frameMs*.9+i*1e3*.1,this.fpsAccum+=i,this.fpsFrames+=1,this.fpsAccum>=.5&&(this.fps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsAccum=0,this.fpsFrames=0),this.paused){this.callbacks.render(0,i);return}if(this.hitStopTimer>0){this.hitStopTimer-=i,this.hitStopTimer<0&&(this.hitStopTimer=0),this.callbacks.render(this.accumulator/qe,i);return}this.accumulator+=i;let n=0;for(;this.accumulator>=qe&&n<Ga;)this.callbacks.fixedUpdate(qe),this.accumulator-=qe,n+=1;n>=Ga&&(this.accumulator=0);const a=Math.max(0,Math.min(1,this.accumulator/qe));this.callbacks.render(a,i)};this.rafId=requestAnimationFrame(t)}stop(){this.running=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),document.removeEventListener("visibilitychange",this.boundVisibility),window.removeEventListener("blur",this.boundBlur)}setPaused(t){this.paused!==t&&(this.paused=t,this.lastTime=0,this.accumulator=0,this.callbacks.onPauseChange?.(t))}isPaused(){return this.paused}hitStop(t){const e=Math.min(.09,Math.max(0,t/1e3));e>this.hitStopTimer&&(this.hitStopTimer=e)}isInHitStop(){return this.hitStopTimer>0}}let Ha=!1;function pd(){if(Ha)return;Ha=!0;const s=document.createElement("style");s.textContent=`
    :root {
      --r5-bg: #0b1020;
      --r5-panel: rgba(15, 23, 42, 0.72);
      --r5-border: rgba(148, 163, 184, 0.25);
      --r5-text: #f1f5f9;
      --r5-muted: #94a3b8;
      --r5-accent: #38bdf8;
      --r5-gold: #fbbf24;
      --r5-ok: #34d399;
      --r5-bad: #fb7185;
      font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
    }
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; user-select: none; }
    html, body {
      margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden;
      background: var(--r5-bg); color: var(--r5-text);
      touch-action: none;
    }
    .r5-app {
      position: fixed; inset: 0; display: flex; flex-direction: column; overflow: hidden;
    }
    .r5-topbar {
      flex: 0 0 auto; z-index: 20;
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
      padding: 8px 12px;
      padding-top: max(8px, env(safe-area-inset-top));
      background: linear-gradient(180deg, rgba(10,15,30,0.88), rgba(10,15,30,0.42));
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--r5-border);
    }
    .r5-bar-group { display: flex; align-items: center; gap: 6px; min-width: 0; flex-wrap: nowrap; }
    .r5-chip {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 5px 10px; border-radius: 999px;
      background: rgba(30, 41, 59, 0.78);
      border: 1px solid var(--r5-border);
      font-size: 12px; font-weight: 700; letter-spacing: 0.02em;
      white-space: nowrap; color: var(--r5-text); text-decoration: none;
    }
    .r5-chip b { color: var(--r5-gold); font-variant-numeric: tabular-nums; }
    .r5-icon-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 5px;
      height: 34px; min-width: 34px; padding: 0 10px; border-radius: 10px;
      background: rgba(30, 41, 59, 0.85); color: var(--r5-text);
      border: 1px solid var(--r5-border); cursor: pointer;
      font-size: 12px; font-weight: 700; text-decoration: none;
      white-space: nowrap; flex-shrink: 0;
      transition: transform 0.1s ease, background 0.15s ease, border-color 0.15s ease;
    }
    .r5-icon-btn:hover { background: rgba(51, 65, 85, 0.92); border-color: var(--r5-accent); }
    .r5-icon-btn:active { transform: scale(0.94); }
    .r5-icon-btn.is-on {
      background: linear-gradient(135deg, rgba(14,165,233,0.38), rgba(52,211,153,0.34));
      border-color: var(--r5-ok); color: #d1fae5;
    }
    .r5-stage-wrap {
      position: relative; flex: 1 1 auto; min-height: 0; width: 100%; overflow: hidden;
    }
    .r5-canvas-mount { position: absolute; inset: 0; width: 100%; height: 100%; }
    .r5-screen-flash {
      position: absolute; inset: 0; z-index: 11; pointer-events: none;
      opacity: 0; transition: opacity 0.28s ease-out;
    }
    .r5-float-layer { position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 12; }
    .r5-float-text {
      position: absolute; transform: translate(-50%, -50%);
      font-weight: 900; letter-spacing: 0.03em;
      text-shadow: 0 2px 0 rgba(2,6,23,0.98), 0 -1px 0 rgba(2,6,23,0.9), 2px 0 0 rgba(2,6,23,0.9), -2px 0 0 rgba(2,6,23,0.9), 0 0 16px rgba(251,191,36,0.65);
      animation: r5FloatUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      white-space: nowrap;
    }
    @keyframes r5FloatUp {
      0% { opacity: 0; transform: translate(-50%, -30%) scale(0.55); }
      18% { opacity: 1; transform: translate(-50%, -75%) scale(1.22); }
      100% { opacity: 0; transform: translate(-50%, -185%) scale(0.96); }
    }
    .r5-banner-toast {
      position: absolute; top: 14px; left: 50%; transform: translateX(-50%);
      z-index: 18; padding: 8px 18px; border-radius: 999px;
      background: rgba(15, 23, 42, 0.88); border: 1px solid var(--r5-accent);
      font-size: 13px; font-weight: 700; color: #e0f2fe; pointer-events: none;
      box-shadow: 0 10px 28px rgba(0,0,0,0.45);
      transition: opacity 0.25s ease, transform 0.25s ease;
      max-width: calc(100% - 24px); text-align: center;
    }
    .r5-banner-toast.is-hidden { opacity: 0; transform: translateX(-50%) translateY(-10px); }
    .r5-extra-hud {
      position: absolute; top: 10px; left: 10px; right: 10px; z-index: 15;
      display: flex; justify-content: space-between; align-items: flex-start; pointer-events: none; gap: 8px;
    }
    .r5-extra-hud > * { pointer-events: auto; }
    .r5-controls-hint {
      position: absolute; bottom: 10px; left: 50%; transform: translateX(-50%);
      z-index: 14; padding: 5px 12px; border-radius: 999px;
      background: rgba(15,23,42,0.62); border: 1px solid rgba(148,163,184,0.2);
      font-size: 11px; color: #cbd5e1; white-space: nowrap; pointer-events: none;
      backdrop-filter: blur(6px);
    }
    /* Ergonomic dedicated lower touch deck on mobile portrait — NEVER covers bottom floor! */
    .r5-touch-deck {
      flex: 0 0 auto; z-index: 22;
      display: none; align-items: center; justify-content: space-between;
      gap: 10px; padding: 10px 14px;
      padding-bottom: max(12px, env(safe-area-inset-bottom));
      background: linear-gradient(180deg, rgba(11,16,32,0.92), rgba(7,10,20,0.98));
      border-top: 1px solid var(--r5-border);
    }
    @media (max-width: 900px), (pointer: coarse) {
      .r5-touch-deck { display: flex; }
      .r5-controls-hint { display: none; }
    }
    .r5-touch-cluster { display: flex; align-items: center; gap: 8px; }
    .r5-dpad-cross { display: grid; grid-template-columns: repeat(3, 46px); grid-template-rows: repeat(2, 46px); gap: 5px; }
    .r5-dpad-race { display: grid; grid-template-columns: repeat(2, 52px); grid-template-rows: repeat(2, 48px); gap: 6px; }
    .r5-tbtn {
      display: inline-flex; align-items: center; justify-content: center;
      border-radius: 14px; border: 2px solid rgba(255,255,255,0.22);
      background: rgba(30, 41, 59, 0.92); color: #f8fafc;
      font-weight: 900; font-size: 15px; cursor: pointer;
      box-shadow: 0 4px 0 rgba(2,6,23,0.85);
      touch-action: none;
    }
    .r5-tbtn.is-active {
      transform: translateY(3px); box-shadow: 0 1px 0 rgba(2,6,23,0.9);
      background: var(--r5-accent); color: #082f49; border-color: #ffffff;
    }
    .r5-tbtn-lg { width: 58px; height: 58px; font-size: 20px; }
    .r5-tbtn-sm { width: 46px; height: 46px; font-size: 16px; }
    .r5-dpad-race .r5-tbtn-sm { width: 52px; height: 48px; }
    .r5-tbtn-act { min-width: 62px; height: 58px; padding: 0 12px; font-size: 12px; letter-spacing: 0.04em; border-radius: 18px; }
    .r5-tbtn-a { background: linear-gradient(180deg, rgba(14,165,233,0.72), rgba(2,132,199,0.86)); }
    .r5-tbtn-j { background: linear-gradient(180deg, rgba(52,211,153,0.78), rgba(5,150,105,0.9)); }
    .r5-tbtn-b { background: linear-gradient(180deg, rgba(245,158,11,0.78), rgba(217,119,6,0.9)); }

    /* Glassmorphic Overlay Modals */
    .r5-modal-backdrop {
      position: absolute; inset: 0; z-index: 30;
      display: flex; align-items: center; justify-content: center; padding: 16px;
      background: rgba(5, 8, 20, 0.58);
      backdrop-filter: blur(8px);
      transition: opacity 0.2s ease;
    }
    .r5-modal-backdrop.is-hidden { display: none; }
    .r5-modal {
      width: min(560px, 100%); max-height: calc(100% - 20px); overflow-y: auto;
      padding: 22px 22px 20px; border-radius: 22px;
      background: linear-gradient(160deg, rgba(22, 33, 58, 0.96), rgba(11, 18, 36, 0.96));
      border: 1px solid rgba(148, 163, 184, 0.34);
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255,255,255,0.12);
      text-align: center;
    }
    .r5-modal h1, .r5-modal h2 {
      margin: 4px 0 6px; font-weight: 900; letter-spacing: -0.025em;
      font-size: clamp(22px, 4.5vw, 32px);
    }
    .r5-eyebrow {
      display: inline-block; padding: 4px 11px; border-radius: 999px;
      background: rgba(56, 189, 248, 0.16); color: #7dd3fc;
      font-size: 11px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase;
      border: 1px solid rgba(56, 189, 248, 0.35);
    }
    .r5-modal p { margin: 8px 0 14px; font-size: 13.5px; color: #cbd5e1; line-height: 1.5; }
    .r5-btn-row { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-top: 14px; }
    .r5-btn {
      padding: 11px 22px; border-radius: 13px; border: 0; cursor: pointer;
      font-weight: 800; font-size: 14px; letter-spacing: 0.02em;
      transition: transform 0.1s ease, filter 0.15s ease;
    }
    .r5-btn:hover { filter: brightness(1.08); }
    .r5-btn:active { transform: scale(0.96); }
    .r5-btn-primary {
      background: linear-gradient(135deg, var(--r5-accent), #2563eb); color: #ffffff;
      box-shadow: 0 6px 20px rgba(37, 99, 235, 0.45);
    }
    .r5-btn-ok {
      background: linear-gradient(135deg, #34d399, #059669); color: #022c22;
      box-shadow: 0 6px 20px rgba(16, 185, 129, 0.38);
    }
    .r5-btn-ghost {
      background: rgba(51, 65, 85, 0.85); color: #f1f5f9;
      border: 1px solid rgba(148,163,184,0.3);
    }
    .r5-stage-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(74px, 1fr));
      gap: 8px; margin: 12px 0 4px;
    }
    .r5-stage-pill {
      padding: 9px 6px; border-radius: 12px; cursor: pointer;
      background: rgba(30, 41, 59, 0.82); border: 1px solid rgba(148,163,184,0.28);
      color: #f8fafc; font-weight: 800; font-size: 13px;
      display: flex; flex-direction: column; align-items: center; gap: 2px;
    }
    .r5-stage-pill.is-boss { border-color: #fb7185; background: rgba(136,19,55,0.42); }
    .r5-stage-pill:hover { border-color: var(--r5-accent); transform: translateY(-1px); }
    .r5-stage-pill small { font-size: 10px; color: #fbbf24; font-weight: 700; }
    .r5-stat-grid {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 12px 0;
    }
    .r5-stat-box {
      padding: 10px 8px; border-radius: 12px; background: rgba(30,41,59,0.7);
      border: 1px solid rgba(148,163,184,0.22);
    }
    .r5-stat-box b { display: block; font-size: 20px; color: var(--r5-gold); font-variant-numeric: tabular-nums; }
    .r5-stat-box span { font-size: 11px; color: var(--r5-muted); }

    /* Editor Toolbar */
    .r5-editor-bar {
      position: absolute; bottom: 8px; left: 8px; right: 8px; z-index: 25;
      display: flex; flex-wrap: wrap; align-items: center; gap: 6px; justify-content: center;
      padding: 8px 10px; border-radius: 14px;
      background: rgba(11, 18, 36, 0.92); border: 1px solid rgba(148,163,184,0.34);
      backdrop-filter: blur(10px);
    }
    .r5-editor-bar.is-hidden { display: none; }
    .r5-ed-btn {
      padding: 6px 10px; border-radius: 9px; border: 1px solid rgba(148,163,184,0.3);
      background: rgba(30,41,59,0.9); color: #f8fafc; font-size: 12px; font-weight: 700; cursor: pointer;
    }
    .r5-ed-btn.is-active { background: var(--r5-accent); color: #082f49; border-color: #fff; }
    @media (max-width: 680px) {
      .r5-topbar { flex-wrap: wrap; padding: 6px 8px; gap: 5px; }
      .r5-bar-group { flex-wrap: wrap; gap: 4px; }
      .r5-chip { padding: 4px 7px; font-size: 11px; flex-shrink: 0; }
      .r5-icon-btn { height: 29px; min-width: 29px; padding: 0 8px; font-size: 11px; }
      .r5-banner-toast { top: 46px; font-size: 12px; padding: 6px 12px; }
    }
  `,document.head.appendChild(s)}class ud{appEl;stageWrap;canvasMount;extraHud;cfg;scoreEl;stageEl;livesEl;comboEl;toastEl;flashEl;modalBackdrop;modalEl;toastTimer=null;flashTimer=null;muteBtn;autoBtn=null;tierBtn=null;constructor(t){pd(),this.cfg=t,document.documentElement.style.setProperty("--r5-accent",t.accentColor),document.title=`${t.title} · Retro5 2026`,this.appEl=document.createElement("div"),this.appEl.className="r5-app";const e=document.createElement("header");e.className="r5-topbar";const i=document.createElement("div");i.className="r5-bar-group",this.stageEl=this.makeChip("STAGE","1"),this.scoreEl=this.makeChip("SCORE","0"),this.livesEl=this.makeChip("HP","3"),this.comboEl=this.makeChip("COMBO","x1"),this.comboEl.style.display="none",i.append(this.stageEl,this.scoreEl,this.livesEl,this.comboEl);const n=document.createElement("div");if(n.className="r5-bar-group",t.autoActionLabel){const c=et.getSettings().autoAction[t.gameId],h=document.createElement("button");h.type="button",h.className=`r5-icon-btn ${c?"is-on":""}`,h.textContent=`${t.autoActionLabel}: ${c?"ON":"OFF"}`,h.onclick=()=>{lt.unlock();const l=!et.getSettings().autoAction[t.gameId];et.setAutoAction(t.gameId,l),h.classList.toggle("is-on",l),h.textContent=`${t.autoActionLabel}: ${l?"ON":"OFF"}`,t.onAutoActionToggle?.(l)},this.autoBtn=h,n.append(h)}if(t.extraTopButton){const r=document.createElement("button");r.type="button",r.className="r5-icon-btn",r.textContent=t.extraTopButton.label,r.onclick=()=>{lt.unlock(),t.extraTopButton?.onClick()},n.append(r)}if(t.onVisualTierToggle){const r=et.getSettings().visualTier??"ultra",c=document.createElement("button");c.type="button",c.className=`r5-icon-btn ${r==="ultra"?"is-on":""}`,c.textContent=r==="ultra"?"✨ 2026":"🕹 BASE",c.title="Toggle between APK+Original baseline lighting and 2026 Ultra VFX",c.onclick=()=>{lt.unlock();const h=(et.getSettings().visualTier??"ultra")==="ultra"?"classic":"ultra";et.updateSettings({visualTier:h}),c.classList.toggle("is-on",h==="ultra"),c.textContent=h==="ultra"?"✨ 2026":"🕹 BASE",t.onVisualTierToggle?.(h)},this.tierBtn=c,n.append(c)}this.muteBtn=document.createElement("button"),this.muteBtn.type="button",this.muteBtn.className="r5-icon-btn",this.muteBtn.textContent=lt.isMuted()?"🔇":"🔊",this.muteBtn.setAttribute("aria-label","Toggle audio"),this.muteBtn.onclick=()=>{lt.unlock();const r=lt.toggleMute();this.muteBtn.textContent=r?"🔇":"🔊"};const a=document.createElement("button");a.type="button",a.className="r5-icon-btn",a.textContent="⏸",a.setAttribute("aria-label","Pause"),a.onclick=()=>{lt.unlock(),t.onPauseToggle(!0)},n.append(this.muteBtn,a),e.append(i,n),this.stageWrap=document.createElement("div"),this.stageWrap.className="r5-stage-wrap",this.canvasMount=document.createElement("div"),this.canvasMount.className="r5-canvas-mount",this.flashEl=document.createElement("div"),this.flashEl.className="r5-screen-flash",this.extraHud=document.createElement("div"),this.extraHud.className="r5-extra-hud",this.toastEl=document.createElement("div"),this.toastEl.className="r5-banner-toast is-hidden";const o=document.createElement("div");o.className="r5-controls-hint",o.textContent=t.controlsHint,this.modalBackdrop=document.createElement("div"),this.modalBackdrop.className="r5-modal-backdrop",this.modalEl=document.createElement("div"),this.modalEl.className="r5-modal",this.modalBackdrop.appendChild(this.modalEl),this.stageWrap.append(this.canvasMount,this.flashEl,this.extraHud,this.toastEl,o,this.modalBackdrop),this.appEl.append(e,this.stageWrap),document.body.innerHTML="",document.body.appendChild(this.appEl)}makeChip(t,e){const i=document.createElement("div");return i.className="r5-chip",i.innerHTML=`<span>${t}</span> <b>${e}</b>`,i}setHud(t){t.stage!==void 0&&(this.stageEl.querySelector("b").textContent=t.stage),t.score!==void 0&&(this.scoreEl.querySelector("b").textContent=t.score.toLocaleString("en-US")),t.lives!==void 0&&(t.hpLabel&&(this.livesEl.querySelector("span").textContent=t.hpLabel),this.livesEl.querySelector("b").textContent=String(t.lives)),t.combo!==void 0&&(this.comboEl.style.display=t.combo?"inline-flex":"none",this.comboEl.querySelector("b").textContent=t.combo)}showToast(t,e=2400){this.toastEl.textContent=t,this.toastEl.classList.remove("is-hidden"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.add("is-hidden"),e)}flashScreen(t,e=.28){this.flashEl.style.background=`radial-gradient(circle at 50% 50%, transparent 48%, ${t} 100%)`,this.flashEl.style.transition="none",this.flashEl.style.opacity=String(Math.max(0,Math.min(.85,e))),this.flashEl.offsetWidth,this.flashEl.style.transition="opacity 0.3s ease-out",this.flashEl.style.opacity="0",this.flashTimer!==null&&window.clearTimeout(this.flashTimer),this.flashTimer=window.setTimeout(()=>{this.flashEl.style.opacity="0"},340)}hideModal(){this.modalBackdrop.classList.add("is-hidden")}isModalOpen(){return!this.modalBackdrop.classList.contains("is-hidden")}showTitleScreen(t){const e=et.getProgress(this.cfg.gameId),i=new Set(this.cfg.bossStages??[]);let n="";for(let o=0;o<this.cfg.stageCount;o++){const r=this.cfg.stageLabels?.[o]??`${o+1}`,c=e.starsByStage[o]??0,h=c>0?"★".repeat(c)+"☆".repeat(3-c):i.has(o)?"BOSS":"PLAY";n+=`<button type="button" class="r5-stage-pill ${i.has(o)?"is-boss":""}" data-stage="${o}"><span>${r}</span><small>${h}</small></button>`}this.modalEl.innerHTML=`
      <span class="r5-eyebrow">${this.cfg.eyebrow}</span>
      <h1>${this.cfg.title}</h1>
      <p>${this.cfg.subtitle}</p>
      <div class="r5-stat-grid">
        <div class="r5-stat-box"><b>${e.highScore.toLocaleString("en-US")}</b><span>HIGH SCORE</span></div>
        <div class="r5-stat-box"><b>${Object.keys(e.starsByStage).length}/${this.cfg.stageCount}</b><span>CLEARED</span></div>
        <div class="r5-stat-box"><b>${Object.values(e.starsByStage).reduce((o,r)=>o+r,0)}</b><span>STARS</span></div>
      </div>
      <div class="r5-stage-grid">${n}</div>
      <div class="r5-btn-row" id="r5-title-actions">
        <button type="button" class="r5-btn r5-btn-primary" id="r5-play-btn">▶ PLAY STAGE 1</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-play-btn")?.addEventListener("click",()=>{lt.unlock(),this.hideModal(),this.cfg.onStartStage(0)}),this.modalEl.querySelectorAll("[data-stage]").forEach(o=>{o.addEventListener("click",()=>{lt.unlock();const r=Number(o.dataset.stage);this.hideModal(),this.cfg.onStartStage(r)})});const a=this.modalEl.querySelector("#r5-title-actions");if(a&&t)for(const o of t){const r=document.createElement("button");r.type="button",r.className="r5-btn r5-btn-ghost",r.textContent=o.label,r.onclick=()=>{lt.unlock(),this.hideModal(),o.onClick()},a.appendChild(r)}}showPauseModal(){this.modalEl.innerHTML=`
      <span class="r5-eyebrow">PAUSED</span>
      <h2>${this.cfg.title}</h2>
      <p>Progress is preserved while paused. Ready to jump back in?</p>
      <div class="r5-btn-row">
        <button type="button" class="r5-btn r5-btn-primary" id="r5-resume-btn">▶ Resume</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-retry-btn">↻ Restart Stage</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-stages-btn">☰ Stages</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-resume-btn")?.addEventListener("click",()=>{this.hideModal(),this.cfg.onPauseToggle(!1)});const t=e=>{const i=this.modalEl.querySelector("#r5-resume-btn");!i||!this.isModalOpen()?window.removeEventListener("keydown",t,!0):!e.repeat&&(e.code==="KeyP"||e.code==="Escape")&&(window.removeEventListener("keydown",t,!0),e.stopImmediatePropagation(),i.click())};window.setTimeout(()=>window.addEventListener("keydown",t,!0)),this.modalEl.querySelector("#r5-retry-btn")?.addEventListener("click",()=>{this.hideModal(),this.cfg.onPauseToggle(!1),this.cfg.onRetry()}),this.modalEl.querySelector("#r5-stages-btn")?.addEventListener("click",()=>{this.cfg.onPauseToggle(!1),this.showTitleScreen()})}showWinModal(t){const e="★".repeat(t.stars)+"☆".repeat(3-t.stars),i=(t.stats??[["SCORE",t.score.toLocaleString("en-US")],["RATING",e]]).map(([n,a])=>`<div class="r5-stat-box"><b>${a}</b><span>${n}</span></div>`).join("");this.modalEl.innerHTML=`
      <span class="r5-eyebrow" style="color:#6ee7b7;border-color:#34d399;">STAGE CLEAR</span>
      <h2>${t.title}</h2>
      <p>${t.subtitle}</p>
      <div class="r5-stat-grid" style="grid-template-columns:repeat(${Math.min(3,t.stats?.length??2)},1fr)">${i}</div>
      <div class="r5-btn-row">
        ${t.hasNext?'<button type="button" class="r5-btn r5-btn-ok" id="r5-next-btn">NEXT STAGE ▶</button>':""}
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-retry-btn">↻ Replay</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-stages-btn">☰ Menu</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-next-btn")?.addEventListener("click",()=>{lt.unlock(),this.hideModal(),this.cfg.onNext()}),this.modalEl.querySelector("#r5-retry-btn")?.addEventListener("click",()=>{lt.unlock(),this.hideModal(),this.cfg.onRetry()}),this.modalEl.querySelector("#r5-stages-btn")?.addEventListener("click",()=>{this.showTitleScreen()})}showLoseModal(t){if(this.modalEl.innerHTML=`
      <span class="r5-eyebrow" style="color:#fda4af;border-color:#fb7185;">RUN ENDED</span>
      <h2>Try Again!</h2>
      <p>${t.reason}</p>
      <div class="r5-stat-grid" style="grid-template-columns:repeat(2,1fr)">
        <div class="r5-stat-box"><b>${t.score.toLocaleString("en-US")}</b><span>SCORE</span></div>
        <div class="r5-stat-box"><b>${et.getProgress(this.cfg.gameId).highScore.toLocaleString("en-US")}</b><span>BEST</span></div>
      </div>
      <div class="r5-btn-row" id="r5-lose-actions">
        <button type="button" class="r5-btn r5-btn-primary" id="r5-retry-btn">↻ Instant Retry</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-stages-btn">☰ Stages</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-retry-btn")?.addEventListener("click",()=>{lt.unlock(),this.hideModal(),this.cfg.onRetry()}),this.modalEl.querySelector("#r5-stages-btn")?.addEventListener("click",()=>{this.showTitleScreen()}),t.extraLabel&&t.onExtra){const e=document.createElement("button");e.type="button",e.className="r5-btn r5-btn-ok",e.textContent=t.extraLabel,e.onclick=()=>{lt.unlock(),this.hideModal(),t.onExtra?.()},this.modalEl.querySelector("#r5-lose-actions")?.prepend(e)}}}function Xs(s,t,e,i){const n=document.createElement("div");n.className="fr-ctrl-row";const a=document.createElement("label");a.className="fr-ctrl-label",a.innerHTML=`${t}<span>${s}</span>`;const o=document.createElement("div");o.className="fr-slider-wrap";const r=document.createElement("input");r.type="range",r.min="0",r.max="100",r.value=String(Math.round(e*100)),r.className="fr-range",r.setAttribute("aria-label",s),r.style.setProperty("--val",r.value+"%");const c=document.createElement("span");return c.className="fr-val-pct",c.textContent=r.value+"%",r.oninput=()=>{const h=Number(r.value);r.style.setProperty("--val",h+"%"),c.textContent=h+"%",i(h/100)},r.onchange=()=>P.ui("tap"),o.append(r,c),n.append(a,o),n}function ss(s,t,e,i){const n=document.createElement("div");n.className="fr-ctrl-row";const a=document.createElement("span");a.className="fr-ctrl-label",a.innerHTML=`${t}<span>${s}</span>`;const o=document.createElement("button");return o.type="button",o.className="fr-toggle",o.setAttribute("role","switch"),o.setAttribute("aria-label",s),o.setAttribute("aria-checked",String(e)),o.innerHTML='<span class="fr-toggle-track"><span class="fr-toggle-knob"></span></span>',o.onclick=()=>{const r=o.getAttribute("aria-checked")!=="true";o.setAttribute("aria-checked",String(r)),P.ui("toggle"),i(r)},n.append(a,o),n}function yi(s,t){const e=document.createElement("div");e.className=`fr-goal${t==="done"?" is-done":t==="miss"?" is-miss":""}`;const i=t==="done"?O.check:t==="miss"?"✕":"";return e.innerHTML=`<img src="${J("star-full.webp")}" alt=""><span>${s}</span><span class="fr-goal-box">${i}</span>`,e}function md(s,t,e){s.innerHTML="",s.innerHTML=`
    <div class="fr-snowcap" aria-hidden="true"></div>
    <div class="fr-ribbon fr-ribbon-gold fr-panel-ribbon">PAUSED</div>
  `;const i=document.createElement("h2");if(i.className="fr-pause-sub",i.textContent=t?t.stage.name:"Frost Roll",s.appendChild(i),t&&!t.practice){const u=document.createElement("div");u.className="fr-goals";const x=on(t.stage);u.append(yi("Clear the floor",t.state==="clear"?"done":"pending"),yi("Keep every heart",t.livesLost===0?"done":"miss"),yi(`Chain ${x} critters`,t.bestChain>=x?"done":"pending")),s.appendChild(u)}const n=document.createElement("div");n.className="fr-ctrl-grid";const a=document.createElement("div");a.className="fr-ctrl-card",a.append(Xs("Music",O.music,dt.music,u=>{Te({music:u}),P.sync()}),Xs("Sound",O.sound,dt.sfx,u=>{Te({sfx:u}),P.sync()}));const o=document.createElement("div");o.className="fr-ctrl-card";const r=et.getSettings().autoAction["frost-roll"];o.append(ss("Screen shake",O.shake,dt.shake,u=>Te({shake:u})),ss("Auto throw",O.auto,r,u=>e.onAutoToggle(u))),n.append(a,o),s.appendChild(n);const c=matchMedia("(max-width: 900px), (pointer: coarse)").matches,h=document.createElement("p");h.className="fr-controls-line",h.textContent=c?"Hold SNOW to freeze · Tap KICK to roll · ↓ + KICK high · ↓ + JUMP drop":"← → Move · Space/↑ Jump · J/Click Freeze/Kick · ↓+J High kick · ↓+Space Drop",s.appendChild(h);const l=document.createElement("div");l.className="fr-btn-row";const d=document.createElement("button");d.type="button",d.id="r5-resume-btn",d.className="fr-btn fr-btn-orange",d.innerHTML=`${O.play}<span>RESUME</span>`,d.onclick=()=>{P.ui("close"),e.onResume()};const f=document.createElement("button");f.type="button",f.id="r5-retry-btn",f.className="fr-btn fr-btn-white",f.innerHTML=`${O.retry}<span>RESTART</span>`,f.onclick=()=>{P.ui("tap"),e.onRestart()};const p=document.createElement("button");p.type="button",p.id="r5-stages-btn",p.className="fr-btn fr-btn-white",p.innerHTML=`${O.map}<span>MAP</span>`,p.onclick=()=>{P.ui("back"),e.onMap()},l.append(d,f,p),s.appendChild(l),P.ui("open");const g=u=>{if(!d.isConnected){window.removeEventListener("keydown",g,!0);return}!u.repeat&&(u.code==="KeyP"||u.code==="Escape")&&(window.removeEventListener("keydown",g,!0),u.preventDefault(),u.stopImmediatePropagation(),d.click())},m=window.setTimeout(()=>window.addEventListener("keydown",g,!0),0);return()=>{window.clearTimeout(m),window.removeEventListener("keydown",g,!0)}}function xd(s,t){s.innerHTML=`
    <div class="fr-snowcap" aria-hidden="true"></div>
    <div class="fr-ribbon fr-ribbon-blue fr-panel-ribbon">SETTINGS</div>
  `;const e=document.createElement("div");e.className="fr-settings-list";const i=et.getSettings().autoAction["frost-roll"];e.append(Xs("Music",O.music,dt.music,l=>{Te({music:l}),P.sync()}),Xs("Sound",O.sound,dt.sfx,l=>{Te({sfx:l}),P.sync()}),ss("Screen shake",O.shake,dt.shake,l=>Te({shake:l})),ss("Calm motion",O.snowball,dt.calm,l=>Te({calm:l})),ss("Auto throw",O.auto,i,l=>t.onAutoToggle(l))),s.appendChild(e);const n=document.createElement("div");n.className="fr-btn-row";const a=document.createElement("button");a.type="button",a.className="fr-btn fr-btn-white fr-practice-btn",a.innerHTML=`${O.question}<span>Practice again</span>`,a.onclick=()=>{P.ui("tap"),t.onPractice()};const o=document.createElement("button");o.type="button",o.className="fr-btn fr-btn-orange",o.innerHTML=`${O.check}<span>DONE</span>`,o.onclick=()=>{P.ui("close"),t.onClose()},n.append(a,o),s.appendChild(n);const r=document.createElement("p");r.className="fr-credits",r.textContent="Frost Roll · Retro5",s.appendChild(r);const c=l=>{if(!o.isConnected){window.removeEventListener("keydown",c,!0);return}!l.repeat&&l.code==="Escape"&&(window.removeEventListener("keydown",c,!0),l.preventDefault(),o.click())},h=window.setTimeout(()=>window.addEventListener("keydown",c,!0),0);return()=>{window.clearTimeout(h),window.removeEventListener("keydown",c,!0)}}const gd=s=>(s/1e3).toFixed(1)+"s";function wd(s){if(!ee())for(let t=0;t<8;t++){const e=t/8*Math.PI*2,i=36+t%2*14,n=document.createElement("span");n.className="fr-spark",n.style.setProperty("--sx",Math.round(Math.cos(e)*i)+"px"),n.style.setProperty("--sy",Math.round(Math.sin(e)*i)+"px"),s.appendChild(n),window.setTimeout(()=>n.remove(),460)}}function bd(s,t,e){s.innerHTML="";const i=[];let n=0,a=!1;const o=document.createElement("div");o.className="fr-result-wrap";const r=document.createElement("img");r.className="fr-result-hero",r.src=J("hero-win.webp"),r.alt="";const c=document.createElement("div");c.className="r5-modal fr-panel",c.innerHTML=`
    <div class="fr-snowcap" aria-hidden="true"></div>
    <div class="fr-ribbon fr-ribbon-red fr-panel-ribbon">FLOOR CLEAR!</div>
  `;const h=document.createElement("div");h.className="fr-clear-stars";const l=[];for(let k=0;k<3;k++){const L=document.createElement("div");L.className="fr-star-slot";const B=document.createElement("img");B.src=J("star-empty.webp"),B.alt="",L.appendChild(B),h.appendChild(L),l.push({el:L,img:B,earned:k<t.stars})}if(c.appendChild(h),t.sweep){const k=document.createElement("div");k.className="fr-sweep-tag",k.textContent="★ PERFECT SWEEP · +20,000",c.appendChild(k)}const d=document.createElement("div");d.className="fr-stat-pills";const f=t.timeMs!==void 0?gd(t.timeMs):"—",p=t.bestChain!==void 0&&t.starChain!==void 0?`×${t.bestChain} / ${t.starChain}`:t.stats?.[1]?.[1]??"—",g=t.hearts!==void 0?`${t.hearts}/${t.maxHearts??3}`:"3/3";d.innerHTML=`
    <div class="fr-stat-pill">
      ${t.isNewBest?'<span class="fr-new-best">NEW BEST!</span>':""}
      <span>${O.clock} TIME</span><b>${f}</b>
    </div>
    <div class="fr-stat-pill"><span>${O.chain} BEST CHAIN</span><b>${p}</b></div>
    <div class="fr-stat-pill"><span>${O.heart} HEARTS</span><b>${g}</b></div>
  `,c.appendChild(d);const m=document.createElement("div");m.className="fr-score-plaque";const u=document.createElement("b");if(u.textContent=ee()?t.score.toLocaleString("en-US"):"0",m.appendChild(u),c.appendChild(m),t.goalHint){const k=document.createElement("p");k.className="fr-hint-line",k.textContent=t.goalHint,c.appendChild(k)}const x=document.createElement("div");x.className="fr-btn-row";const y=!!t.isFinalFloor||!t.hasNext,b=document.createElement("button");b.type="button",b.id="r5-next-btn",b.className="fr-btn fr-btn-orange",b.innerHTML=y?`${O.trophy}<span>SEE THE ENDING</span>`:`<span>NEXT</span>${O.next}`,b.onclick=()=>{P.ui("tap"),y?e.onEnding():e.onNext()};const w=document.createElement("button");w.type="button",w.id="r5-retry-btn",w.className="fr-btn fr-btn-white",w.innerHTML=`${O.retry}<span>REPLAY</span>`,w.onclick=()=>{P.ui("tap"),e.onReplay()};const E=document.createElement("button");E.type="button",E.id="r5-stages-btn",E.className="fr-btn fr-btn-white",E.innerHTML=`${O.map}<span>MAP</span>`,E.onclick=()=>{P.ui("back"),e.onMap()},x.append(b,w,E),c.appendChild(x),o.append(r,c),s.appendChild(o),P.ui("win");const M=()=>{a||(a=!0,i.forEach(k=>window.clearTimeout(k)),cancelAnimationFrame(n),u.textContent=t.score.toLocaleString("en-US"),l.forEach(k=>{k.earned&&(k.img.src=J("star-full.webp"))}))};if(c.addEventListener("click",k=>{k.target.closest("button")||M()}),ee())M();else{const k=[300,700,1100],L=["star1","star2","star3"];l.forEach((R,F)=>{R.earned&&i.push(window.setTimeout(()=>{a||(R.img.src=J("star-full.webp"),R.el.classList.add("is-stamp"),wd(R.el),P.ui(L[F]))},k[F]))});const B=performance.now();let N=0;const Y=R=>{if(a)return;const F=Math.min(1,(R-B)/800),it=1-Math.pow(1-F,3);u.textContent=Math.round(t.score*it).toLocaleString("en-US"),t.score>0&&R-N>=65&&F<1&&(N=R,P.ui("count")),F<1&&(n=requestAnimationFrame(Y))};n=requestAnimationFrame(Y)}return()=>{a=!0,i.forEach(k=>window.clearTimeout(k)),cancelAnimationFrame(n)}}function yd(s,t,e){const i=Math.max(t.score,et.getProgress("frost-roll").highScore);s.innerHTML=`
    <div class="fr-snowcap" aria-hidden="true"></div>
    <div class="fr-ribbon fr-ribbon-red fr-panel-ribbon">OH NO!</div>
  `;const n=document.createElement("div");n.className="fr-over-body";const a=document.createElement("img");a.className="fr-over-hero",a.src=J("hero-lose.webp"),a.alt="";const o=document.createElement("div");o.className="fr-over-info";const r=document.createElement("p");r.className="fr-over-tip",r.textContent=t.reason;const c=document.createElement("div");c.className="fr-stat-pills cols-2",c.innerHTML=`
    <div class="fr-stat-pill"><span>SCORE</span><b>${t.score.toLocaleString("en-US")}</b></div>
    <div class="fr-stat-pill"><span>${O.trophy} BEST</span><b>${i.toLocaleString("en-US")}</b></div>
  `,o.append(r,c),n.append(a,o),s.appendChild(n);const h=document.createElement("div");h.className="fr-btn-row";const l=document.createElement("button");l.type="button",l.id="r5-retry-btn",l.className="fr-btn fr-btn-orange",l.innerHTML=`${O.retry}<span>TRY AGAIN</span>`,l.onclick=()=>{P.ui("tap"),e.onRetry()};const d=document.createElement("button");return d.type="button",d.id="r5-stages-btn",d.className="fr-btn fr-btn-white",d.innerHTML=`${O.map}<span>MAP</span>`,d.onclick=()=>{P.ui("back"),e.onMap()},h.append(l,d),s.appendChild(h),P.ui("lose"),()=>{}}function vd(s,t,e){const i=et.getProgress("frost-roll"),n=Object.values(i.starsByStage).reduce((b,w)=>b+w,0),a=Math.max(t,i.highScore);s.innerHTML="";const o=document.createElement("div");o.className="fr-ending";const r=document.createElement("picture");if(r.className="fr-bg-pic",r.innerHTML=`
    <source media="(orientation: portrait)" srcset="${J("ending-port.webp")}">
    <img src="${J("ending-land.webp")}" alt="" decoding="async">
  `,o.appendChild(r),!ee()){const b=document.createElement("div");b.className="fr-confetti",b.setAttribute("aria-hidden","true");const w=["#ffd84f","#ff8a3c","#5bc0ff","#ff6b9d","#7ee8a2","#ffffff"];for(let E=0;E<52;E++){const M=document.createElement("span");M.className="fr-conf",M.style.left=E*29%100+"%",M.style.background=w[E%w.length],M.style.setProperty("--dur",3.4+E*11%30/10+"s"),M.style.setProperty("--del",-(E*17%45)/10+"s"),M.style.setProperty("--drift",(E%2?1:-1)*(20+E*7%40)+"px"),b.appendChild(M)}o.appendChild(b)}const c=document.createElement("div");c.className="fr-ending-panel",c.innerHTML='<div class="fr-snowcap" aria-hidden="true"></div><h1 class="fr-ending-title">THE CASTLE IS SAVED!</h1>';const h=document.createElement("div");h.className="fr-stat-pills cols-2";const l=document.createElement("div");l.className="fr-stat-pill",l.innerHTML=`<span>${O.trophy} SCORE</span><b>0</b>`;const d=document.createElement("div");d.className="fr-stat-pill",d.innerHTML=`<span>${O.star} STARS</span><b>0/30</b>`,h.append(l,d),c.appendChild(h);const f=document.createElement("div");f.className="fr-btn-row";const p=document.createElement("button");p.type="button",p.id="r5-play-btn",p.className="fr-btn fr-btn-orange",p.innerHTML=`${O.play}<span>PLAY AGAIN</span>`,p.onclick=()=>{P.ui("tap"),e.onPlayAgain()};const g=document.createElement("button");g.type="button",g.id="r5-stages-btn",g.className="fr-btn fr-btn-white",g.innerHTML=`${O.map}<span>MAP</span>`,g.onclick=()=>{P.ui("back"),e.onMap()},f.append(p,g),c.appendChild(f);const m=document.createElement("p");m.className="fr-credits",m.textContent="Frost Roll · Retro5",c.appendChild(m),o.appendChild(c),s.appendChild(o),P.ui("ending");const u=l.querySelector("b"),x=d.querySelector("b");let y=0;if(ee())u.textContent=a.toLocaleString("en-US"),x.textContent=`${n}/30`;else{const b=performance.now(),w=E=>{const M=Math.min(1,(E-b)/900),k=1-Math.pow(1-M,3);u.textContent=Math.round(a*k).toLocaleString("en-US"),x.textContent=`${Math.round(n*k)}/30`,M<1&&(y=requestAnimationFrame(w))};y=requestAnimationFrame(w)}return()=>cancelAnimationFrame(y)}const kd=`
  :root {
    --fr-ink: #2a2440;
    --fr-snow: #f7fbff;
    --fr-ice: #bfe3ff;
    --fr-blue: #2f7fc1;
    --fr-gold: #ffd84f;
    --fr-red: #e8432e;
    --fr-muted: #3f3a63;
    --fr-ease-in: cubic-bezier(.2, 1.4, .35, 1);
    --fr-ease-out: cubic-bezier(.4, 0, 1, 1);
  }
  .fr-ico { width: 1.2em; height: 1.2em; display: inline-block; vertical-align: middle; flex: none; }

  /* Full-screen vs dialog modal modes */
  .r5-modal-backdrop {
    background: rgba(34, 30, 66, .56);
    backdrop-filter: none;
    padding: max(10px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) max(12px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left));
  }
  .r5-modal-backdrop.fr-full-bg {
    padding: 0;
    background: #232044;
  }
  .r5-modal.fr-full {
    width: 100%; height: 100%; max-width: none; max-height: none;
    padding: 0; border: 0; border-radius: 0; box-shadow: none; background: transparent;
    overflow: hidden; position: relative;
  }
  .r5-modal.fr-result-shell {
    width: auto; max-width: 100%; max-height: 100%;
    padding: 0; border: 0; border-radius: 0; box-shadow: none; background: transparent;
    overflow: visible;
  }
  .r5-modal.fr-panel {
    position: relative;
    overflow: visible;
    width: min(580px, 94vw);
    max-height: 92vh;
    padding: 50px 26px 22px;
    border-radius: 26px;
    border: 3px solid var(--fr-ink);
    background: linear-gradient(180deg, #f9fdff 0%, #d8ecfc 100%);
    box-shadow: 0 6px 0 var(--fr-ink), 0 26px 60px rgba(30, 24, 60, .48), inset 0 4px 0 #fff;
    color: var(--fr-ink);
    animation: frPanelPop .28s var(--fr-ease-in) both;
  }
  .r5-modal.fr-panel-scroll { overflow: visible; }
  .fr-snowcap {
    position: absolute; left: -8px; top: -12px; width: calc(100% + 16px); height: 34px;
    background: var(--fr-snowcap) center top / 100% 100% no-repeat;
    pointer-events: none; z-index: 2;
  }
  @keyframes frPanelPop {
    from { opacity: 0; transform: scale(.88) translateY(14px); }
    to { opacity: 1; transform: none; }
  }

  /* 9-slice art ribbons: 88px desktop / 68px phones, text centred in coloured body (~58% down) */
  .fr-ribbon {
    position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    height: 88px; min-width: 280px; padding: 14px 66px 2px;
    font-weight: 900; font-size: 28px; letter-spacing: .02em;
    color: #fff; text-transform: uppercase; line-height: 1; white-space: nowrap;
    -webkit-text-stroke: 5px var(--fr-ink); paint-order: stroke fill;
    border-style: solid; border-color: transparent;
    border-image-repeat: stretch;
    filter: drop-shadow(0 4px 0 rgba(42, 36, 64, .35));
    z-index: 4;
  }
  .fr-ribbon-red {
    border-image-source: var(--fr-ribbon-red);
    border-image-slice: 56 200 56 200 fill;
    border-image-width: 24px 66px 20px 66px;
  }
  .fr-ribbon.fr-ribbon-gold {
    color: var(--fr-ink); -webkit-text-stroke: 0;
    text-shadow: 0 1.5px 0 rgba(255, 255, 255, .65);
    border-image-source: var(--fr-ribbon-gold);
    border-image-slice: 62 200 54 200 fill;
    border-image-width: 24px 66px 20px 66px;
  }
  .fr-ribbon-blue {
    border-image-source: var(--fr-ribbon-blue);
    border-image-slice: 68 190 68 190 fill;
    border-image-width: 24px 64px 22px 64px;
  }
  .fr-panel-ribbon {
    position: absolute; left: 50%; top: -44px; transform: translateX(-50%);
    min-width: min(360px, 88%);
  }
  @media (max-width: 900px), (max-height: 460px) {
    .fr-ribbon {
      height: 68px; min-width: 210px; padding: 10px 48px 2px; font-size: 20px;
      -webkit-text-stroke: 4px var(--fr-ink);
    }
    .fr-ribbon-red, .fr-ribbon-gold { border-image-width: 18px 48px 16px 48px; }
    .fr-ribbon-blue { border-image-width: 18px 46px 16px 46px; }
    .fr-panel-ribbon { top: -34px; min-width: min(260px, 86%); }
  }

  /* 9-slice wide buttons */
  .fr-btn {
    position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    min-height: 58px; min-width: 124px; padding: 10px 24px 12px;
    border-style: solid; border-color: transparent; background: transparent;
    font: 900 17px/1.1 ui-rounded, 'Arial Rounded MT Bold', 'Nunito', 'Segoe UI', system-ui, sans-serif;
    letter-spacing: .02em; color: var(--fr-ink); cursor: pointer;
    transition: transform .15s var(--fr-ease-in), filter .15s ease;
    text-decoration: none;
  }
  .fr-btn:hover { transform: scale(1.03); filter: brightness(1.04); }
  .fr-btn:active { transform: translateY(4px) scale(.98); transition-duration: 80ms; }
  .fr-btn-orange {
    min-height: 62px; font-size: 19px;
    border-image-source: var(--fr-btn-orange);
    border-image-slice: 58 110 46 110 fill;
    border-image-width: 20px 34px 16px 34px;
    color: var(--fr-ink);
  }
  .fr-btn-white {
    min-height: 58px; font-size: 16px;
    border-image-source: var(--fr-btn-white);
    border-image-slice: 64 110 48 110 fill;
    border-image-width: 20px 34px 16px 34px;
    color: var(--fr-ink);
  }

  /* Round icon buttons */
  .fr-round {
    position: relative; display: inline-flex; align-items: center; justify-content: center;
    width: 56px; height: 62px; padding: 6px 0 0; border: 0; background: var(--fr-btn-round) center / contain no-repeat;
    color: var(--fr-ink); cursor: pointer; flex: none;
    transition: transform .15s var(--fr-ease-in), filter .15s ease;
  }
  .fr-round.is-gold { background-image: var(--fr-btn-round-gold); }
  .fr-round .fr-ico { width: 26px; height: 26px; transform: translateY(2px); }
  .fr-round:hover { transform: scale(1.06); }
  .fr-round:active { transform: translateY(3px) scale(.96); transition-duration: 80ms; }

  /* Frosted pill chip */
  .fr-chip {
    display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 4px 14px;
    border-radius: 999px; border: 3px solid var(--fr-ink);
    background: linear-gradient(180deg, #fff 0%, #d9efff 100%);
    box-shadow: 0 4px 0 var(--fr-ink), inset 0 3px 0 #fff;
    color: var(--fr-ink); font-weight: 900; font-size: 15px; font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .fr-chip img { width: 22px; height: 22px; object-fit: contain; }

  /* Sliders & Toggles (44px touch targets) */
  .fr-ctrl-row {
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
    min-height: 44px; padding: 2px 6px;
  }
  .fr-ctrl-label {
    display: inline-flex; align-items: center; gap: 7px;
    font-weight: 800; font-size: 14px; color: var(--fr-ink); white-space: nowrap;
  }
  .fr-slider-wrap {
    flex: 1; display: flex; align-items: center; gap: 8px; min-height: 44px;
  }
  .fr-range {
    -webkit-appearance: none; appearance: none; width: 100%; height: 44px; background: transparent; cursor: pointer; margin: 0;
  }
  .fr-range::-webkit-slider-runnable-track {
    height: 12px; border-radius: 999px; border: 2px solid var(--fr-ink);
    background: linear-gradient(90deg, #ffb25c var(--val, 70%), #c6daf0 var(--val, 70%));
  }
  .fr-range::-webkit-slider-thumb {
    -webkit-appearance: none; width: 24px; height: 24px; margin-top: -8px; border-radius: 50%;
    background: #fff; border: 3px solid var(--fr-ink); box-shadow: 0 2px 0 var(--fr-ink);
  }
  .fr-range::-moz-range-track {
    height: 12px; border-radius: 999px; border: 2px solid var(--fr-ink); background: #c6daf0;
  }
  .fr-range::-moz-range-progress {
    height: 12px; border-radius: 999px; background: #ffb25c;
  }
  .fr-range::-moz-range-thumb {
    width: 24px; height: 24px; border-radius: 50%;
    background: #fff; border: 3px solid var(--fr-ink); box-shadow: 0 2px 0 var(--fr-ink);
  }
  .fr-val-pct { width: 34px; text-align: right; font-weight: 800; font-size: 12px; color: var(--fr-muted); font-variant-numeric: tabular-nums; }

  .fr-toggle {
    position: relative; display: inline-flex; align-items: center; justify-content: center;
    min-width: 58px; min-height: 44px; padding: 0; border: 0; background: transparent; cursor: pointer;
  }
  .fr-toggle-track {
    position: relative; width: 54px; height: 30px; border-radius: 999px;
    border: 3px solid var(--fr-ink); background: #b8cde4; transition: background .16s ease;
  }
  .fr-toggle-knob {
    position: absolute; top: 2px; left: 2px; width: 20px; height: 20px; border-radius: 50%;
    background: #fff; border: 2.5px solid var(--fr-ink);
    transition: transform .18s var(--fr-ease-in);
  }
  .fr-toggle[aria-checked="true"] .fr-toggle-track { background: linear-gradient(180deg, #ffbe55, #ff8a3c); }
  .fr-toggle[aria-checked="true"] .fr-toggle-knob { transform: translateX(24px); }

  /* Snowfall & Confetti layers */
  .fr-flakes, .fr-confetti { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 2; }
  .fr-flake {
    position: absolute; top: -14px; border-radius: 50%; background: rgba(255, 255, 255, .9);
    animation: frFall var(--dur, 7s) linear var(--del, 0s) infinite;
    will-change: transform, opacity;
  }
  @keyframes frFall {
    0% { transform: translate3d(0, -10px, 0); opacity: 0; }
    10% { opacity: .95; }
    90% { opacity: .85; }
    100% { transform: translate3d(var(--drift, 24px), 108vh, 0); opacity: 0; }
  }
  .fr-conf {
    position: absolute; top: -18px; width: 10px; height: 14px; border-radius: 3px;
    border: 1.5px solid rgba(42, 36, 64, .35);
    animation: frConf var(--dur, 4.5s) linear var(--del, 0s) infinite;
    will-change: transform, opacity;
  }
  @keyframes frConf {
    0% { transform: translate3d(0, -16px, 0) rotate(0deg); opacity: 0; }
    10% { opacity: 1; }
    90% { opacity: .9; }
    100% { transform: translate3d(var(--drift, 32px), 106vh, 0) rotate(520deg); opacity: 0; }
  }

  /* Snow circle transition wipe */
  .fr-wipe {
    position: fixed; inset: 0; z-index: 95; pointer-events: none;
    display: grid; place-items: center; opacity: 0;
  }
  .fr-wipe-disc {
    width: 150vmax; height: 150vmax; border-radius: 50%;
    background: radial-gradient(circle, #eef7ff 0%, #c8e5ff 68%, #9ec8f5 100%);
    border: 12px solid #fff;
    transform: scale(0); will-change: transform, opacity;
  }
  .fr-wipe.is-closing { opacity: 1; }
  .fr-wipe.is-closing .fr-wipe-disc { transition: transform 220ms var(--fr-ease-out); transform: scale(1); }
  .fr-wipe.is-opening { opacity: 1; }
  .fr-wipe.is-opening .fr-wipe-disc { transition: transform 260ms ease-out, opacity 240ms ease-out; transform: scale(0); opacity: 0; }

  /* Floor name banner */
  .fr-floor-banner {
    position: absolute; left: 50%; top: 18%; z-index: 26; pointer-events: none;
    max-height: 90px; transform: translate3d(-140vw, 0, 0); opacity: 0;
    will-change: transform, opacity;
  }
  .fr-floor-banner .fr-ribbon {
    flex-direction: column; gap: 1px; height: 88px; padding: 12px 66px 2px;
  }
  .fr-floor-banner small {
    font-size: 11px; font-weight: 900; letter-spacing: .12em; color: #ffe787;
    -webkit-text-stroke: 3px var(--fr-ink); paint-order: stroke fill;
  }
  .fr-floor-banner b {
    font-size: 22px; line-height: 1.05;
  }
  @media (max-width: 900px), (max-height: 460px) {
    .fr-floor-banner .fr-ribbon { height: 68px; padding: 10px 48px 2px; }
    .fr-floor-banner small { font-size: 10px; }
    .fr-floor-banner b { font-size: 17px; }
  }
  .fr-floor-banner.is-in {
    transition: transform 260ms var(--fr-ease-in), opacity 200ms ease;
    transform: translate3d(-50%, 0, 0); opacity: 1;
  }
  .fr-floor-banner.is-out {
    transition: transform 200ms var(--fr-ease-out), opacity 180ms ease;
    transform: translate3d(80vw, 0, 0); opacity: 0;
  }

  /* Calm motion / prefers-reduced-motion */
  .fr-calm *, .fr-calm *::before, .fr-calm *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
  }
  .fr-calm .fr-flakes, .fr-calm .fr-confetti { display: none !important; }
  .fr-calm .r5-modal.fr-panel { animation: frCalmFade 150ms ease both !important; }
  @keyframes frCalmFade { from { opacity: 0; } to { opacity: 1; } }
  @media (prefers-reduced-motion: reduce) {
    .fr-flakes, .fr-confetti { display: none !important; }
  }
`;function Md(){tr("fr-ui-core",kd)}const Td=`
  /* Hide shell topbar on full-bleed screens; Title/Map/Ending provide their own top controls */
  .r5-app.fr-modal-full .r5-topbar { display: none; }

  /* ===== 2.1 TITLE SCREEN ===== */
  .fr-title {
    position: relative; width: 100%; height: 100%; overflow: hidden;
    display: flex; flex-direction: column; align-items: center; justify-content: flex-end;
    padding: max(12px, env(safe-area-inset-top)) max(14px, env(safe-area-inset-right)) max(16px, env(safe-area-inset-bottom)) max(14px, env(safe-area-inset-left));
  }
  .fr-bg-pic { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0; }
  .fr-bg-pic img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .fr-title-top {
    position: absolute; inset: 0 0 auto 0; z-index: 6; pointer-events: none;
    display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;
    padding: max(12px, env(safe-area-inset-top)) max(14px, env(safe-area-inset-right)) 0 max(14px, env(safe-area-inset-left));
  }
  .fr-title-top > * { pointer-events: auto; }
  .fr-title-chips { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  .fr-title-logo-wrap {
    position: absolute; left: 50%; top: 2.5vh; transform: translateX(-50%); z-index: 4;
    pointer-events: none;
  }
  .fr-title-logo {
    display: block; width: min(46vw, 560px); max-height: 27vh; height: auto; object-fit: contain;
    filter: drop-shadow(0 8px 18px rgba(26, 20, 56, .42));
    animation: frLogoDrop 520ms var(--fr-ease-in) both, frLogoBob 3s ease-in-out 520ms infinite alternate;
  }
  @keyframes frLogoDrop {
    from { opacity: 0; transform: translateY(-40px) scale(.8); }
    to { opacity: 1; transform: none; }
  }
  @keyframes frLogoBob {
    from { transform: translateY(-4px); }
    to { transform: translateY(4px); }
  }
  .fr-title-cta {
    position: relative; z-index: 5; display: flex; flex-direction: column; align-items: center; gap: 10px;
    margin-bottom: 2px;
  }
  .fr-play-cta {
    min-width: min(360px, 84vw); min-height: 74px; padding: 14px 36px 14px;
    flex-direction: column; gap: 3px;
    animation: frPlayPulse 1.6s ease-in-out infinite alternate;
  }
  .fr-play-main {
    display: inline-flex; align-items: center; gap: 8px;
    font-size: clamp(24px, 4vw, 34px); font-weight: 900; letter-spacing: .03em;
    color: #fff; -webkit-text-stroke: 5px var(--fr-ink); paint-order: stroke fill;
  }
  .fr-play-sub {
    display: inline-block; padding: 2px 12px; border-radius: 999px;
    background: rgba(255, 255, 255, .94); border: 2px solid var(--fr-ink);
    font-size: 12px; font-weight: 900; color: var(--fr-ink); max-width: 78vw;
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }
  @keyframes frPlayPulse {
    from { transform: scale(1); }
    to { transform: scale(1.04); }
  }
  .fr-title-actions { display: flex; align-items: center; justify-content: center; gap: 18px; }
  .fr-title-actions .fr-round { width: 68px; height: 74px; }
  .fr-title-actions .fr-round .fr-ico { width: 30px; height: 30px; }

  @media (orientation: portrait) {
    .fr-title-logo-wrap { top: 4%; }
    .fr-title-logo { width: min(76vw, 390px); max-height: 30vh; }
    .fr-title-cta { gap: 14px; margin-bottom: 12px; }
    .fr-play-cta { min-width: min(320px, 86vw); min-height: 80px; }
    .fr-title-actions { gap: 18px; }
    .fr-title-actions .fr-round { width: 62px; height: 68px; }
    .fr-title-actions .fr-round .fr-ico { width: 28px; height: 28px; }
  }
  @media (orientation: landscape) and (max-height: 460px) {
    .fr-title { padding: 6px 12px 8px; }
    .fr-title-logo-wrap { top: 2vh; }
    .fr-title-logo { width: min(38vw, 320px); max-height: 24vh; }
    .fr-play-cta { min-height: 54px; min-width: 250px; padding: 6px 24px 8px; }
    .fr-play-main { font-size: 21px; }
    .fr-play-sub { font-size: 11px; }
    .fr-title-cta { gap: 6px; }
    .fr-title-actions .fr-round { width: 56px; height: 60px; }
    .fr-title-actions .fr-round .fr-ico { width: 24px; height: 24px; }
    .fr-chip { min-height: 34px; font-size: 13px; padding: 2px 10px; }
  }

  /* ===== 2.2 WORLD MAP ===== */
  .fr-map {
    position: relative; width: 100%; height: 100%; overflow: hidden; background: #262348;
  }
  .fr-map-stage {
    position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
    overflow: visible;
  }
  .fr-map-stage > img { width: 100%; height: 100%; display: block; object-fit: fill; pointer-events: none; }
  .fr-map-top {
    position: absolute; inset: 0 0 auto 0; z-index: 12; pointer-events: none;
    display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;
    padding: max(10px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) 0 max(12px, env(safe-area-inset-left));
  }
  .fr-map-top > * { pointer-events: auto; }
  .fr-map-title { margin-top: -6px; }
  .fr-map-title .fr-ribbon { min-width: 340px; height: 88px; padding: 14px 66px 2px; font-size: 28px; }

  .fr-node {
    position: absolute; transform: translate(-50%, -50%);
    width: 76px; height: 84px; padding: 0; border: 0; background: transparent; cursor: pointer;
    z-index: 5; transition: transform .15s var(--fr-ease-in);
  }
  .fr-node:hover { transform: translate(-50%, -50%) scale(1.08); z-index: 9; }
  .fr-node:active { transform: translate(-50%, -46%) scale(.95); }
  .fr-node-face {
    position: relative; z-index: 2; width: 100%; height: 100%;
    background: var(--fr-btn-round) center / contain no-repeat;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    padding-top: 10px;
    animation: frNodePop .3s var(--fr-ease-in) var(--stagger, 0ms) both;
  }
  .fr-node.is-cleared .fr-node-face, .fr-node.fr-next .fr-node-face { background-image: var(--fr-btn-round-gold); }
  .fr-node-num {
    font-size: 26px; font-weight: 900; line-height: 1; color: var(--fr-ink);
    text-shadow: 0 1px 0 rgba(255, 255, 255, .7);
  }
  .fr-node-stars {
    display: flex; align-items: center; justify-content: center; gap: 2px; margin-top: 3px;
  }
  .fr-node-stars img { width: 18px; height: 18px; object-fit: contain; }
  .fr-node.is-boss { width: 108px; height: 118px; z-index: 6; }
  .fr-node.is-boss .fr-node-num { font-size: 30px; }
  .fr-node.is-boss .fr-node-stars img { width: 22px; height: 22px; }
  .fr-node-boss {
    position: absolute; left: 50%; bottom: 72%; transform: translateX(-50%); z-index: 3;
    width: 82px; height: 82px; object-fit: contain; pointer-events: none;
    filter: drop-shadow(0 4px 8px rgba(30, 22, 56, .55));
  }
  .fr-node-ring {
    position: absolute; inset: -6px; border-radius: 50%; z-index: 1;
    border: 4px solid #ffe46b; box-shadow: 0 0 14px rgba(255, 224, 92, .9);
    pointer-events: none; animation: frNextPulse 1.2s ease-in-out infinite alternate;
  }
  .fr-node-hero {
    position: absolute; left: 50%; bottom: 86%; transform: translateX(-50%); z-index: 4;
    width: 54px; height: 54px; object-fit: contain; pointer-events: none;
    filter: drop-shadow(0 3px 4px rgba(30, 22, 56, .45));
    animation: frHeroBounce .9s ease-in-out infinite alternate;
  }
  .fr-node.is-boss .fr-node-hero { bottom: 118%; }
  @keyframes frNodePop {
    from { opacity: 0; transform: scale(.4); }
    to { opacity: 1; transform: scale(1); }
  }
  @keyframes frNextPulse {
    from { transform: scale(.94); opacity: .65; }
    to { transform: scale(1.1); opacity: 1; }
  }
  @keyframes frHeroBounce {
    from { transform: translateX(-50%) translateY(0); }
    to { transform: translateX(-50%) translateY(-6px); }
  }
  .fr-map-bar {
    position: absolute; left: 50%; bottom: max(10px, env(safe-area-inset-bottom)); transform: translateX(-50%);
    z-index: 10; display: inline-flex; align-items: center; gap: 10px; max-width: calc(100% - 24px);
    padding: 6px 16px; border-radius: 999px; border: 3px solid var(--fr-ink);
    background: rgba(247, 251, 255, .94); box-shadow: 0 4px 0 var(--fr-ink);
    font-size: 13px; font-weight: 800; color: var(--fr-ink); white-space: nowrap;
    overflow: hidden; text-overflow: ellipsis;
  }
  .fr-map-bar b { color: var(--fr-blue); }
  @media (orientation: portrait) { .fr-map-bar { display: none; } }
  @media (max-width: 900px), (max-height: 460px) {
    .fr-node { width: 56px; height: 62px; }
    .fr-node-num { font-size: 20px; }
    .fr-node-stars img { width: 16px; height: 16px; }
    .fr-node.is-boss { width: 78px; height: 86px; }
    .fr-node.is-boss .fr-node-num { font-size: 22px; }
    .fr-node.is-boss .fr-node-stars img { width: 18px; height: 18px; }
    .fr-node-boss { width: 58px; height: 58px; bottom: 72%; }
    .fr-node-hero { width: 42px; height: 42px; }
    .fr-map-top .fr-round { width: 48px; height: 52px; }
    .fr-map-title .fr-ribbon { min-width: 220px; height: 68px; padding: 10px 44px 2px; font-size: 20px; }
  }

  /* ===== 2.5 PAUSE & SETTINGS ===== */
  .r5-modal h2.fr-pause-sub { margin: 2px 0 12px; font-size: 24px; font-weight: 900; color: var(--fr-ink); }
  .fr-goals {
    display: flex; flex-direction: column; gap: 6px; padding: 10px 14px; margin-bottom: 12px;
    border-radius: 18px; border: 2px solid #b4cde8; background: #fff;
  }
  .fr-goal {
    display: flex; align-items: center; gap: 10px; text-align: left;
    font-size: 15px; font-weight: 800; color: var(--fr-ink);
  }
  .fr-goal img { width: 24px; height: 24px; flex: none; }
  .fr-goal > span:first-of-type { flex: 1; }
  .fr-goal-box {
    flex: 0 0 24px; width: 24px; height: 24px; border-radius: 7px; border: 2.5px solid var(--fr-ink);
    background: #fff; display: grid; place-items: center; color: #fff;
  }
  .fr-goal.is-done .fr-goal-box { background: #22b573; border-color: var(--fr-ink); }
  .fr-goal.is-miss .fr-goal-box { background: #f2d5da; border-color: #b45364; color: #b45364; }
  .fr-ctrl-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px;
  }
  .fr-ctrl-card {
    padding: 6px 10px; border-radius: 16px; border: 2px solid #b4cde8; background: #fff;
  }
  .r5-modal p.fr-controls-line {
    margin: 0 0 12px; padding: 7px 12px; border-radius: 12px; background: #e8f3ff;
    border: 1.5px solid #b4cde8;
    font-size: 13px; font-weight: 800; color: #3f3a63; opacity: 1; line-height: 1.4;
  }
  .fr-btn-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 10px; margin-top: 8px; }
  .fr-settings-list {
    display: flex; flex-direction: column; gap: 4px; padding: 10px 14px; margin: 4px 0 12px;
    border-radius: 18px; border: 2px solid #b4cde8; background: #fff;
  }
  .r5-modal p.fr-credits, .fr-ending-panel p.fr-credits { margin: 8px 0 0; font-size: 13px; font-weight: 800; color: #3f3a63; opacity: 1; letter-spacing: .04em; }

  @media (max-width: 560px) {
    .fr-ctrl-grid { grid-template-columns: 1fr; }
  }
  @media (max-height: 460px) {
    .r5-modal.fr-panel { width: min(640px, 94vw); padding: 32px 16px 10px; }
    .fr-panel-ribbon { top: -26px; }
    .r5-modal h2.fr-pause-sub { font-size: 17px; margin: 0 0 6px; }
    .fr-goals { padding: 6px 10px; gap: 3px; margin-bottom: 6px; }
    .fr-goal { font-size: 12px; }
    .fr-goal img { width: 18px; height: 18px; }
    .fr-ctrl-grid { margin-bottom: 6px; gap: 6px; }
    .fr-ctrl-card { padding: 2px 8px; }
    .fr-controls-line { display: none; }
    .fr-settings-list { display: grid; grid-template-columns: 1fr 1fr; gap: 2px 12px; padding: 6px 10px; margin: 2px 0 8px; }
    .fr-btn-orange { min-height: 46px; font-size: 15px; }
    .fr-btn-white { min-height: 44px; font-size: 14px; }
  }

  /* smallest phones: the pause panel and the map header must still fit 360×640 */
  @media (orientation: portrait) and (max-height: 700px) {
    .r5-modal.fr-panel { padding: 34px 14px 10px; }
    .r5-modal h2.fr-pause-sub { font-size: 18px; margin: 0 0 6px; }
    .fr-goals { padding: 6px 10px; gap: 3px; margin-bottom: 6px; }
    .fr-goal { font-size: 13px; }
    .fr-goal img { width: 18px; height: 18px; }
    .fr-ctrl-grid { gap: 6px; margin-bottom: 6px; }
    .fr-ctrl-card { padding: 0 10px; }
    .fr-controls-line { display: none; }
  }
  @media (max-width: 400px) {
    .fr-map-top { gap: 4px; padding-left: 8px; padding-right: 8px; }
    .fr-map-title .fr-ribbon { min-width: 176px; padding: 10px 26px 2px; font-size: 17px; }
  }

  /* ===== 2.6 FLOOR CLEAR & 2.7 GAME OVER ===== */
  .fr-result-wrap {
    position: relative; display: flex; align-items: flex-end; justify-content: center; gap: 0;
    width: min(740px, 96vw); max-height: 92vh;
  }
  .fr-result-hero {
    width: 176px; height: 176px; object-fit: contain; pointer-events: none; flex: none;
    margin-right: -30px; margin-bottom: 8px; z-index: 6;
    filter: drop-shadow(0 8px 14px rgba(30, 24, 60, .42));
  }
  .fr-clear-stars {
    display: flex; align-items: center; justify-content: center; gap: 12px;
    margin: -10px auto 10px; position: relative; z-index: 5;
  }
  .fr-star-slot { position: relative; width: 88px; height: 88px; display: grid; place-items: center; }
  .fr-star-slot:nth-child(2) { transform: translateY(-10px) scale(1.1); }
  .fr-star-slot img { width: 100%; height: 100%; object-fit: contain; }
  .fr-star-slot.is-stamp img { animation: frStarStamp 260ms var(--fr-ease-in) both; }
  @keyframes frStarStamp {
    from { opacity: 0; transform: scale(2.2) rotate(-18deg); }
    to { opacity: 1; transform: scale(1) rotate(0deg); }
  }
  .fr-spark {
    position: absolute; left: 50%; top: 50%; width: 9px; height: 9px; border-radius: 50%;
    background: #ffd84f; border: 1.5px solid var(--fr-ink); pointer-events: none;
    animation: frSpark 420ms ease-out forwards;
  }
  @keyframes frSpark {
    from { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    to { opacity: 0; transform: translate(calc(-50% + var(--sx)), calc(-50% + var(--sy))) scale(.2); }
  }
  .fr-score-plaque {
    position: relative; margin: 10px auto 8px; padding: 10px 26px; border-radius: 999px;
    background: linear-gradient(180deg, #fffdf2 0%, #fff0c2 100%);
    border: 3px solid #f0a82e; box-shadow: 0 4px 0 rgba(42, 36, 64, .22), inset 0 2px 0 #fff;
    display: inline-flex; flex-direction: column; align-items: center; min-width: min(290px, 86%);
  }
  .fr-score-plaque b {
    font-size: 44px; font-weight: 900; line-height: 1.05;
    color: var(--fr-ink); font-variant-numeric: tabular-nums;
  }
  .fr-new-best {
    position: absolute; top: -13px; left: 50%; transform: translateX(-50%);
    padding: 2px 12px; border-radius: 999px; background: var(--fr-red); color: #fff;
    border: 2px solid var(--fr-ink); font-size: 11px; font-weight: 900; letter-spacing: .05em;
    white-space: nowrap;
  }
  .fr-stat-pills {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 8px 0 8px;
  }
  .fr-stat-pills.cols-2 { grid-template-columns: repeat(2, 1fr); }
  .fr-stat-pill {
    position: relative; padding: 10px 8px; border-radius: 16px;
    background: #fff; border: 2px solid #b4cde8;
    display: flex; flex-direction: column; align-items: center; gap: 3px;
  }
  .fr-stat-pill span {
    display: inline-flex; align-items: center; gap: 4px;
    font-size: 11px; font-weight: 800; color: #3f3a63; opacity: 1; letter-spacing: .05em;
  }
  .fr-stat-pill b { font-size: 21px; font-weight: 900; color: var(--fr-ink); font-variant-numeric: tabular-nums; }
  .r5-modal p.fr-hint-line { margin: 4px 0 12px; font-size: 14px; font-weight: 800; color: #3f3a63; opacity: 1; }
  .fr-sweep-tag {
    display: inline-block; margin-bottom: 4px; padding: 2px 10px; border-radius: 999px;
    background: #fff2b2; border: 2px solid #e09a1e; font-size: 12px; font-weight: 900; color: #7a4100;
  }
  .fr-over-body { display: flex; align-items: center; gap: 16px; text-align: left; margin: 8px 0 12px; }
  .fr-over-hero { width: 144px; height: 144px; object-fit: contain; flex: none; }
  .fr-over-info { flex: 1; min-width: 0; }
  .r5-modal p.fr-over-tip {
    margin: 0 0 10px; padding: 12px 14px; border-radius: 16px;
    background: #fff7dd; border: 2px solid #d9b25f;
    font-size: 15px; font-weight: 800; color: #3f3a63; opacity: 1; line-height: 1.35;
  }

  @media (orientation: portrait) {
    .fr-result-wrap { flex-direction: column; align-items: center; }
    .fr-result-hero { width: 108px; height: 108px; margin: 0 0 26px; }
    .fr-star-slot { width: 60px; height: 60px; }
    .fr-score-plaque b { font-size: 32px; }
    .fr-stat-pill b { font-size: 17px; }
    .fr-over-body { flex-direction: column; text-align: center; gap: 8px; }
    .fr-over-hero { width: 100px; height: 100px; }
  }
  @media (orientation: landscape) and (max-height: 460px) {
    .fr-result-hero { width: 96px; height: 96px; margin-right: -18px; }
    .fr-star-slot { width: 48px; height: 48px; }
    .fr-clear-stars { margin: 12px auto 4px; }
    .fr-score-plaque { margin: 4px auto; padding: 5px 16px; }
    .fr-score-plaque b { font-size: 24px; }
    .fr-stat-pill { padding: 4px 4px; }
    .fr-stat-pill b { font-size: 15px; }
    .fr-hint-line { font-size: 12px; margin: 2px 0 6px; }
    .fr-over-hero { width: 88px; height: 88px; }
    .fr-over-tip { padding: 6px 10px; font-size: 13px; margin-bottom: 6px; }
  }

  /* ===== 2.8 ENDING SCREEN ===== */
  .fr-ending {
    position: relative; width: 100%; height: 100%; overflow: hidden;
    display: flex; flex-direction: column; align-items: center; justify-content: flex-end;
    padding: max(12px, env(safe-area-inset-top)) max(14px, env(safe-area-inset-right)) max(18px, env(safe-area-inset-bottom)) max(14px, env(safe-area-inset-left));
  }
  .fr-ending .fr-bg-pic img { object-position: 50% 0; }
  .fr-ending-panel {
    position: relative; z-index: 5; width: min(580px, 94vw);
    padding: 36px 26px 20px; border-radius: 26px; border: 3px solid var(--fr-ink);
    background: linear-gradient(180deg, rgba(249, 253, 255, .97), rgba(214, 236, 252, .97));
    box-shadow: 0 6px 0 var(--fr-ink), 0 24px 60px rgba(24, 18, 50, .55);
    text-align: center; color: var(--fr-ink);
    animation: frPanelPop .36s var(--fr-ease-in) both;
  }
  .fr-ending-title {
    margin: -8px 0 12px; font-size: clamp(24px, 4.2vw, 36px); font-weight: 900;
    color: #ffd84f; -webkit-text-stroke: 5px var(--fr-ink); paint-order: stroke fill;
    letter-spacing: .02em;
  }
  @media (orientation: landscape) and (max-height: 460px) {
    .fr-ending { padding-bottom: 6px; }
    .fr-ending-panel { max-height: 52vh; padding: 16px 16px 8px; }
    .fr-ending-title { font-size: 19px; margin: -6px 0 4px; -webkit-text-stroke: 4px var(--fr-ink); }
    .fr-ending-panel .fr-stat-pills { margin: 2px 0 4px; gap: 6px; }
    .fr-ending-panel .fr-stat-pill { padding: 3px 6px; }
    .fr-ending-panel .fr-stat-pill b { font-size: 16px; }
    .fr-ending-panel .fr-btn-row { margin-top: 4px; }
    .fr-ending-panel .fr-credits { margin-top: 4px; font-size: 11px; }
  }
`;function Ed(){tr("fr-ui-screens",Td)}function Sd(){const s=et.getProgress("frost-roll");let t=-1;for(let i=0;i<mt.length;i++)if(!s.starsByStage[i]){t=i;break}const e=t<0;return e&&(t=mt.findIndex((i,n)=>(s.starsByStage[n]||0)<3)),t<0&&(t=0),{next:t,complete:e}}function Ad(){const s=et.getProgress("frost-roll");return Object.values(s.starsByStage).reduce((t,e)=>t+e,0)}function Pd(s){const t=document.createElement("div");if(t.className="fr-flakes",t.setAttribute("aria-hidden","true"),ee())return t;for(let e=0;e<s;e++){const i=document.createElement("span");i.className="fr-flake";const n=4+e*7%7;i.style.width=n+"px",i.style.height=n+"px",i.style.left=e*37%100+"%",i.style.setProperty("--dur",5.2+e*13%48/10+"s"),i.style.setProperty("--del",-(e*19%70)/10+"s"),i.style.setProperty("--drift",(e%2?1:-1)*(14+e*11%28)+"px"),t.appendChild(i)}return t}function Ld(s,t){const e=et.getProgress("frost-roll"),{next:i,complete:n}=Sd(),a=mt[i],o=n?"REPLAY":i>0?"CONTINUE":"PLAY",r=Ad();s.innerHTML="";const c=document.createElement("div");c.className="fr-title";const h=document.createElement("picture");h.className="fr-bg-pic",h.innerHTML=`
    <source media="(orientation: portrait)" srcset="${J("title-port.webp")}">
    <img src="${J("title-land.webp")}" alt="" decoding="async">
  `,c.appendChild(h),c.appendChild(Pd(36));const l=document.createElement("div");l.className="fr-title-top";const d=document.createElement("div");d.className="fr-title-chips";const f=document.createElement("div");if(f.className="fr-chip",f.innerHTML=`<img src="${J("star-full.webp")}" alt=""><span>${r}/30</span>`,d.appendChild(f),e.highScore>0){const k=document.createElement("div");k.className="fr-chip",k.innerHTML=`${O.trophy}<span>${e.highScore.toLocaleString("en-US")}</span>`,d.appendChild(k)}const p=document.createElement("button");p.type="button",p.className="fr-round";const g=()=>{const k=lt.isMuted();p.innerHTML=k?O.mute:O.sound,p.setAttribute("aria-label",k?"Unmute audio":"Mute audio")};g(),p.onclick=()=>{lt.unlock(),lt.toggleMute(),g(),t.onMuteSync(),P.ui("toggle")},l.append(d,p),c.appendChild(l);const m=document.createElement("div");m.className="fr-title-logo-wrap",m.innerHTML=`
    <picture>
      <source media="(orientation: portrait)" srcset="${J("logo-stack.webp")}">
      <img class="fr-title-logo" src="${J("logo.webp")}" alt="Frost Roll">
    </picture>
  `,c.appendChild(m);const u=document.createElement("div");u.className="fr-title-cta";const x=document.createElement("button");x.type="button",x.id="r5-play-btn",x.className="fr-btn fr-btn-orange fr-play-cta",x.innerHTML=`
    <span class="fr-play-main">${O.play}<span>${o}</span></span>
    <span class="fr-play-sub">Floor ${a.id} · ${a.name}</span>
  `,x.onclick=()=>{P.ui("tap"),t.onPlay(i)};const y=document.createElement("div");y.className="fr-title-actions";const b=document.createElement("button");b.type="button",b.className="fr-round fr-map-btn",b.setAttribute("aria-label","World Map"),b.title="World Map (M)",b.innerHTML=O.map,b.onclick=()=>{P.ui("open"),t.onMap()};const w=document.createElement("button");w.type="button",w.className="fr-round fr-how",w.setAttribute("aria-label","How to play"),w.title="How to play (H)",w.innerHTML=O.question,w.onclick=()=>{P.ui("tap"),t.onHow()};const E=document.createElement("button");E.type="button",E.className="fr-round fr-settings-btn",E.setAttribute("aria-label","Settings"),E.title="Settings (S)",E.innerHTML=O.gear,E.onclick=()=>{P.ui("open"),t.onSettings()},y.append(b,w,E),u.append(x,y),c.appendChild(u),s.appendChild(c),P.menu("title");const M=k=>{k.repeat||k.metaKey||k.ctrlKey||k.altKey||c.isConnected&&(k.code==="Enter"?(k.preventDefault(),x.click()):k.code==="KeyM"?(k.preventDefault(),b.click()):k.code==="KeyH"?(k.preventDefault(),w.click()):k.code==="KeyS"&&(k.preventDefault(),E.click()))};return window.addEventListener("keydown",M),()=>window.removeEventListener("keydown",M)}let re=null,vi=0;function _d(){return re&&re.isConnected||(re=document.createElement("div"),re.className="fr-wipe",re.innerHTML='<div class="fr-wipe-disc"></div>',document.body.appendChild(re)),re}function Ft(s){if(window.clearTimeout(vi),ee()){s();return}const t=_d();t.className="fr-wipe",t.offsetWidth,t.classList.add("is-closing"),vi=window.setTimeout(()=>{s(),t.className="fr-wipe is-opening",vi=window.setTimeout(()=>{t.className="fr-wipe"},260)},220)}let is=null,Tr=0,Er=0;function Ns(){window.clearTimeout(Tr),window.clearTimeout(Er),is?.remove(),is=null}function Cd(s,t){if(Ns(),t.id<=0||t.boss)return;const e=document.createElement("div");e.className="fr-floor-banner",e.setAttribute("role","status"),e.innerHTML=`<div class="fr-ribbon fr-ribbon-blue"><small>FLOOR ${t.id}</small><b>${t.name}</b></div>`,s.appendChild(e),is=e,P.ui("banner"),e.offsetWidth,e.classList.add("is-in"),Tr=window.setTimeout(()=>{e.classList.remove("is-in"),e.classList.add("is-out"),Er=window.setTimeout(()=>{e.remove(),is===e&&(is=null)},220)},960)}const Rd=[[7.2,55.3],[15.5,50.8],[24.2,53.7],[32.9,60.4],[43,64],[52.4,60.4],[60.2,53.5],[68.2,51.8],[77.5,59.1],[89.3,57.6]],Id=[[29.3,92.6],[57.1,87.6],[75.2,83.5],[23.9,68],[46.9,61.5],[77.1,58.1],[33.2,46.7],[67.4,36.5],[32.2,26.4],[64.9,20.3]],Fa=s=>(s/1e3).toFixed(2)+"s";function Nd(s,t){const e=et.getProgress("frost-roll"),i=Object.values(e.starsByStage).reduce((w,E)=>w+E,0);let n=-1;for(let w=0;w<mt.length;w++)if(!e.starsByStage[w]){n=w;break}n<0&&(n=mt.findIndex((w,E)=>(e.starsByStage[E]||0)<3)),n<0&&(n=0),s.innerHTML="";const a=document.createElement("div");a.className="fr-map";const o=document.createElement("div");o.className="fr-map-top";const r=document.createElement("button");r.type="button",r.className="fr-round is-gold fr-map-back",r.setAttribute("aria-label","Back to Title"),r.innerHTML=O.back,r.onclick=()=>{P.ui("back"),t.onBack()};const c=document.createElement("div");c.className="fr-map-title",c.innerHTML='<div class="fr-ribbon fr-ribbon-blue">WORLD MAP</div>';const h=document.createElement("div");h.className="fr-chip",h.innerHTML=`<img src="${J("star-full.webp")}" alt=""><span>${i}/30</span>`,o.append(r,c,h),a.appendChild(o);const l=document.createElement("div");l.className="fr-map-stage";const d=document.createElement("img");d.alt="",d.decoding="async",l.appendChild(d);const f=document.createElement("div");f.className="fr-map-bar";const p=w=>{const E=mt[w],M=e.bestTimesMs[w],k=e.starsByStage[w]||0;f.innerHTML=`<b>Floor ${E.id}</b> · ${E.name}${M?" · Best "+Fa(M):""} · ${"★".repeat(k)}${"☆".repeat(3-k)}`};p(n);const g=[],m=ee();mt.forEach((w,E)=>{const M=e.starsByStage[E]||0,k=e.bestTimesMs[E],L=!!w.boss,B=E===n,N=document.createElement("button");N.type="button",N.dataset.stage=String(E),N.className=`fr-node${L?" is-boss":""}${M>0?" is-cleared":""}${B?" fr-next":""}`;const Y=`Floor ${w.id}: ${w.name}${k?" · Best "+Fa(k):""} · ${M} of 3 stars`;if(N.title=Y,N.setAttribute("aria-label",Y),B){const q=document.createElement("span");q.className="fr-node-ring",N.appendChild(q)}if(L){const q=document.createElement("img");q.className="fr-node-boss",q.src=J(w.boss.kind==="yeti"?"boss-yeti.webp":"boss-dragon.webp"),q.alt="",N.appendChild(q)}if(B){const q=document.createElement("img");q.className="fr-node-hero",q.src=J("hero-win.webp"),q.alt="",N.appendChild(q)}const R=document.createElement("span");R.className="fr-node-face",R.style.setProperty("--stagger",m?"0ms":`${E*40}ms`);const F=document.createElement("span");F.className="fr-node-num",F.textContent=String(w.id);const it=document.createElement("span");it.className="fr-node-stars";for(let q=0;q<3;q++){const yt=document.createElement("img");yt.src=J(q<M?"star-full.webp":"star-empty.webp"),yt.alt="",it.appendChild(yt)}R.append(F,it),N.appendChild(R),N.onmouseenter=()=>p(E),N.onfocus=()=>p(E),N.onclick=()=>{P.ui("tap"),t.onSelect(E)},l.appendChild(N),g.push(N)}),a.append(l,f),s.appendChild(a);let u=null;const x=()=>{const w=a.clientWidth||window.innerWidth,E=a.clientHeight||window.innerHeight,M=E>w;if(M!==u){u=M,d.src=J(M?"map-port.webp":"map-land.webp");const N=M?Id:Rd;g.forEach((Y,R)=>{Y.style.left=N[R][0]+"%",Y.style.top=N[R][1]+"%"})}const k=M?2/3:3/2;let L,B;w/E>k?(L=w,B=w/k):(B=E,L=E*k),!M&&L>w&&(L=w,B=w/k),l.style.width=Math.round(L)+"px",l.style.height=Math.round(B)+"px"};x();const y=new ResizeObserver(x);y.observe(a),P.menu("map");const b=w=>{w.repeat||!a.isConnected||w.code==="Escape"&&(w.preventDefault(),r.click())};return window.addEventListener("keydown",b),()=>{y.disconnect(),window.removeEventListener("keydown",b)}}const ja=s=>(s/1e3).toFixed(2)+" s";class zd extends ud{constructor(t){super(t),this.options=t,Gc(),Md(),Ed(),this.styleTopbar()}onTutorial=()=>{};onLeaveFloor=()=>{};cleanup=null;lastSim=null;lastScore=0;get backdrop(){return this.stageWrap.querySelector(".r5-modal-backdrop")}get modal(){return this.stageWrap.querySelector(".r5-modal")}styleTopbar(){const t=this.appEl.querySelector(".r5-topbar a.r5-icon-btn");t&&(t.innerHTML=`${O.home}<span>Hub</span>`);const e=this.appEl.querySelector('.r5-topbar [aria-label="Toggle audio"]');if(e){e.classList.add("is-round-top");const n=()=>{e.innerHTML=lt.isMuted()?O.mute:O.sound};n();const a=e.onclick;e.onclick=o=>{a?.call(e,o),n()}}const i=this.appEl.querySelector('.r5-topbar [aria-label="Pause"]');i&&(i.classList.add("is-round-top"),i.innerHTML=O.pause)}syncMuteTopbar(){const t=this.appEl.querySelector('.r5-topbar [aria-label="Toggle audio"]');t&&(t.innerHTML=lt.isMuted()?O.mute:O.sound)}setAutoThrow(t){et.setAutoAction("frost-roll",t);const e=this.appEl.querySelector(".r5-topbar .r5-bar-group:last-child button:first-child");e&&this.options.autoActionLabel&&(e.classList.toggle("is-on",t),e.textContent=`${this.options.autoActionLabel}: ${t?"ON":"OFF"}`),this.options.onAutoActionToggle?.(t)}clearActive(){this.cleanup?.(),this.cleanup=null}openModal(t){this.clearActive(),this.appEl.classList.toggle("fr-modal-full",t==="full"),this.backdrop.classList.toggle("fr-full-bg",t==="full"),this.modal.className=t==="full"?"r5-modal fr-full":t==="result"?"r5-modal fr-result-shell":"r5-modal fr-panel fr-panel-scroll",this.backdrop.classList.remove("is-hidden")}hideModal(){this.clearActive(),this.appEl.classList.remove("fr-modal-full"),this.backdrop.classList.remove("fr-full-bg"),super.hideModal()}showTitleScreen(){Ns(),this.openModal("full"),this.cleanup=Ld(this.modal,{onPlay:t=>Ft(()=>{this.hideModal(),this.options.onStartStage(t)}),onMap:()=>Ft(()=>this.showWorldMap()),onHow:()=>Ft(()=>{this.hideModal(),this.onTutorial()}),onSettings:()=>this.showSettingsModal(),onMuteSync:()=>this.syncMuteTopbar()})}showWorldMap(){Ns(),this.openModal("full"),this.cleanup=Nd(this.modal,{onSelect:t=>Ft(()=>{this.hideModal(),this.options.onStartStage(t)}),onBack:()=>Ft(()=>this.showTitleScreen())})}showSettingsModal(){this.clearActive(),this.appEl.classList.add("fr-modal-full"),this.backdrop.classList.remove("fr-full-bg"),this.modal.className="r5-modal fr-panel fr-panel-scroll",this.backdrop.classList.remove("is-hidden"),this.cleanup=xd(this.modal,{onClose:()=>this.showTitleScreen(),onPractice:()=>Ft(()=>{this.hideModal(),this.onTutorial()}),onAutoToggle:t=>this.setAutoThrow(t)})}showPauseModal(){this.openModal("panel"),this.cleanup=md(this.modal,this.lastSim,{onResume:()=>{this.hideModal(),this.options.onPauseToggle(!1)},onRestart:()=>{this.hideModal(),this.options.onPauseToggle(!1),this.options.onRetry()},onMap:()=>{this.onLeaveFloor(),this.showWorldMap()},onAutoToggle:t=>this.setAutoThrow(t)})}pauseFloor(t){this.lastSim=t,this.showPauseModal()}showWinModal(t){this.lastScore=t.score,this.openModal("result"),this.cleanup=bd(this.modal,t,{onNext:()=>{this.hideModal(),this.options.onNext()},onEnding:()=>Ft(()=>this.showEndingScreen(this.lastScore)),onReplay:()=>{this.hideModal(),this.options.onRetry()},onMap:()=>Ft(()=>this.showWorldMap())})}showLoseModal(t){this.openModal("panel"),this.cleanup=yd(this.modal,t,{onRetry:()=>{this.hideModal(),this.options.onRetry()},onMap:()=>Ft(()=>this.showWorldMap())})}showEndingScreen(t){Ns(),this.openModal("full"),this.cleanup=vd(this.modal,t,{onPlayAgain:()=>Ft(()=>{this.hideModal(),this.options.onStartStage(0)}),onMap:()=>Ft(()=>this.showWorldMap())})}showFloorBanner(t){Cd(this.stageWrap,t)}}function Bd(s,t,e){const i=s.result(),n=s.stageIndex<mt.length-1,a=Math.round(s.time*1e3),o=!!t&&a<t,r=ja(a)+(o?"  ·  New best!":t?"  ·  Best "+ja(t):"  ·  First clear!"),c=i.noHit?i.stars===2?"Chain "+i.starChain+" critters without losing a heart for three stars.":n?"All three stars! Next up, "+mt[s.stageIndex+1].name+".":"All three stars on the final floor!":"Keep every heart for a second star.";return{title:n?s.stage.name+" cleared!":"Clockwork Dragon defeated!",subtitle:(e?`Perfect sweep  ·  +20,000
`:"")+r+`
`+c,score:s.score,stars:i.stars,stats:[["SCORE",s.score.toLocaleString("en-US")],["BEST CHAIN","×"+i.bestChain+" / "+i.starChain],["STARS","★".repeat(i.stars)+"☆".repeat(3-i.stars)]],hasNext:n,timeMs:a,isNewBest:o,bestChain:i.bestChain,starChain:i.starChain,hearts:s.player.lives,maxHearts:Math.max(3,s.player.lives),goalHint:c,sweep:e,isFinalFloor:!n}}const Od=`
  :root { --fr-ink: #2a2440; --fr-snow: #f7fbff; --fr-ice: #bfe3ff; }
  body, button { font-family: ui-rounded, 'Arial Rounded MT Bold', 'Nunito', 'Segoe UI', system-ui, sans-serif; }
  body { background: #aeb4dc; }
  .r5-stage-wrap { position: absolute; inset: 0; }
  .r5-topbar { position: absolute; inset: 0 0 auto 0; background: none; border: 0; backdrop-filter: none; pointer-events: none;
    padding: max(8px, env(safe-area-inset-top)) max(10px, env(safe-area-inset-right)) 0 max(10px, env(safe-area-inset-left)); flex-wrap: nowrap; align-items: flex-start; }
  .r5-topbar > * > * { pointer-events: auto; }
  .r5-topbar .r5-chip { display: none !important; }
  .r5-topbar .r5-icon-btn {
    height: 44px; min-width: 44px; padding: 0 12px; font-size: 12px; font-weight: 900; border-radius: 999px;
    color: var(--fr-ink); background: linear-gradient(180deg, #fff 0%, #d8efff 100%);
    border: 3px solid var(--fr-ink); box-shadow: 0 3px 0 var(--fr-ink), inset 0 2px 0 #fff;
    transition: transform .12s ease, background .15s ease;
  }
  .r5-topbar .r5-icon-btn.is-round-top { width: 44px; padding: 0; border-radius: 50%; }
  .r5-topbar .r5-icon-btn:hover { background: #fff; transform: scale(1.04); }
  .r5-topbar .r5-icon-btn:active { transform: translateY(3px); box-shadow: 0 0 0 var(--fr-ink); }
  .r5-topbar .r5-icon-btn.is-on { background: linear-gradient(180deg, #ffe27a, #ffb03c); color: var(--fr-ink); border-color: var(--fr-ink); }
  .r5-extra-hud { top: max(8px, env(safe-area-inset-top)); left: 0; right: 0; display: block; }
  .r5-controls-hint { background: rgba(42,36,64,.62); color: var(--fr-snow); border: 0; font-size: 12px; transition: opacity .6s; backdrop-filter: none; }
  .r5-controls-hint.is-off { opacity: 0; transition: none; }
  .r5-canvas-mount { padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left); }
  .r5-canvas-mount canvas { position: absolute; inset: 0; }
  .r5-banner-toast {
    top: auto; bottom: 1%; padding: 5px 16px; border-radius: 999px;
    background: linear-gradient(180deg, rgba(255,255,255,.94), rgba(212,235,255,.94));
    border: 3px solid var(--fr-ink); box-shadow: 0 4px 0 var(--fr-ink); color: var(--fr-ink);
    width: max-content; max-width: 78%; font-size: clamp(12px, 2.2vh, 16px); font-weight: 900; line-height: 1.25;
    transition: opacity .15s;
  }
  .r5-banner-toast.is-hidden { transform: translateX(-50%); opacity: 0; }
  #fr-loading.fr-crossing { background: linear-gradient(#c0cced, var(--tint)); }
  #fr-loading.fr-crossing section { animation: frWait .16s ease .42s backwards; }
  @keyframes frWait { from { opacity: 0; } to { opacity: 1; } }
  #fr-loading.fr-arrived section { animation-play-state: paused; }
  .fr-rehearsal { position: absolute; inset: 0; opacity: .02; pointer-events: none; }
  button:focus-visible, a:focus-visible { outline: 3px solid #2f7fc1; outline-offset: 2px; }

  .fr-pops { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 12; }
  .fr-pops b { position: absolute; left: 0; top: 0; will-change: transform; font-weight: 900; white-space: nowrap; color: #fff;
    -webkit-text-stroke: 5px var(--fr-ink); paint-order: stroke fill; }
  .fr-pops .gold { color: #ffd84f; } .fr-pops .hot { color: #ff9b3d; } .fr-pops .mint { color: #a6ffd3; } .fr-pops .ice { color: #c5ecff; }

  .fr-pops .fr-pointer { margin: -10px; width: 20px; height: 20px; display: grid; place-items: center; font: 900 16px/1 system-ui;
    border-radius: 50%; background: #e9faff; color: #433961; border: 2px solid #433961; -webkit-text-stroke: 0; }
  .fr-pointer::before { content: ''; position: absolute; right: 94%; top: 2px; border: 6px solid transparent; border-right-color: #433961; }
  .fr-pointer.right::before { left: 94%; right: auto; border-color: transparent transparent transparent #433961; }
  .fr-pops .fr-pointer.hot { background: #ffad44; color: #271d39; border-color: #271d39; box-shadow: 0 0 0 2px #fff; }

  .fr-left { position: absolute; left: max(98px, calc(env(safe-area-inset-left) + 98px)); top: 0; display: flex; align-items: center; gap: 10px; }
  .fr-hearts { display: flex; gap: 2px; }
  .fr-hearts img { width: 30px; height: 30px; transition: transform .2s ease, opacity .2s ease; }
  .fr-hearts img.is-gone { transform: scale(.72); opacity: .28; filter: grayscale(1); }
  .fr-hearts img.is-hurt { animation: frHeartShake 240ms linear; }
  .fr-hearts img.is-gain { animation: frHeartGain 280ms cubic-bezier(.2, 1.4, .35, 1); }
  @keyframes frHeartShake {
    0%, 100% { transform: translateX(0); }
    16%, 50%, 84% { transform: translateX(-6px); }
    33%, 66% { transform: translateX(6px); }
  }
  @keyframes frHeartGain {
    0% { transform: scale(1.4); }
    100% { transform: scale(1); }
  }

  .fr-num { font-weight: 900; font-size: 22px; color: #fff; -webkit-text-stroke: 5px var(--fr-ink); paint-order: stroke fill; font-variant-numeric: tabular-nums; }
  .fr-num small { font-size: 11px; margin-right: 4px; }
  .fr-num.is-stage {
    display: inline-flex; align-items: center; height: 32px; padding: 0 11px; border-radius: 999px; font-size: 15px;
    color: var(--fr-ink); background: linear-gradient(180deg, #fff, #d8efff);
    border: 2.5px solid var(--fr-ink); box-shadow: 0 2.5px 0 var(--fr-ink); -webkit-text-stroke: 0;
  }
  .fr-num.is-score {
    display: inline-flex; align-items: center; gap: 5px; height: 32px; padding: 0 11px 0 7px; border-radius: 999px; font-size: 18px;
    color: var(--fr-ink); background: linear-gradient(180deg, #fff, #dceeff);
    border: 2.5px solid var(--fr-ink); box-shadow: 0 2.5px 0 var(--fr-ink); -webkit-text-stroke: 0;
  }
  .fr-num.is-score img { width: 20px; height: 20px; object-fit: contain; }

  .fr-potions { position: absolute; left: 14px; top: 48px; display: flex; gap: 6px; }
  .fr-potion {
    position: relative; width: 44px; height: 44px; border-radius: 50%; display: none; place-items: center;
    background: conic-gradient(#ffd66b var(--t), rgba(42,36,64,.6) 0); border: 2.5px solid var(--fr-ink);
    box-shadow: 0 2px 0 var(--fr-ink);
  }
  .fr-potion.is-on { display: grid; }
  .fr-potion span { width: 32px; height: 32px; border-radius: 50%; background: #eaf5ff; display: grid; place-items: center; }
  .fr-potion img { width: 24px; height: 24px; }
  .fr-potion em {
    position: absolute; left: 50%; bottom: -6px; transform: translateX(-50%);
    padding: 0 4px; border-radius: 6px; background: var(--fr-ink); color: #fff;
    font: 900 9px/1.3 ui-rounded, system-ui, sans-serif; font-variant-numeric: tabular-nums;
  }
  .fr-potion.is-low { animation: frLow .4s infinite alternate; }
  @keyframes frLow { to { transform: scale(1.12); } }

  .fr-chain { position: absolute; right: 16px; top: 58px; display: flex; align-items: center; gap: 6px; opacity: 0; transition: opacity .35s; }
  .fr-chain.is-on { opacity: 1; }
  .fr-chain img { width: 40px; height: 40px; }
  .fr-chain b { font-size: 36px; font-weight: 900; color: #ffd84f; -webkit-text-stroke: 6px var(--fr-ink); paint-order: stroke fill; display: inline-block; min-width: 48px; }
  .fr-chain.is-hit b { animation: frHit .28s; }
  @keyframes frHit { 0% { transform: scale(1.75) rotate(-7deg); } 100% { transform: none; } }

  /* Center-top chain callout (DOUBLE! / TRIPLE! / SUPER! / AVALANCHE!) */
  .fr-callout {
    position: absolute; left: 50%; top: 10px; z-index: 22; pointer-events: none;
    display: flex; flex-direction: column; align-items: center; gap: 2px;
    opacity: 0; transform: translateX(-50%) scale(1.6); will-change: transform, opacity;
  }
  .fr-callout strong {
    font-size: clamp(28px, 5vw, 46px); font-weight: 900; letter-spacing: .02em; line-height: 1;
    color: #ffd84f; -webkit-text-stroke: 7px var(--fr-ink); paint-order: stroke fill;
    filter: drop-shadow(0 4px 0 rgba(42,36,64,.4));
  }
  .fr-callout[data-tier="4"] strong { color: #ff9c40; }
  .fr-callout[data-tier="5"] strong { color: #ff6b6b; }
  .fr-callout span {
    padding: 2px 14px; border-radius: 999px; background: linear-gradient(180deg, #ffbe55, #ff8a3c);
    border: 3px solid var(--fr-ink); box-shadow: 0 3px 0 var(--fr-ink);
    font-size: clamp(15px, 2.5vw, 22px); font-weight: 900; color: #fff;
    -webkit-text-stroke: 4px var(--fr-ink); paint-order: stroke fill;
  }
  .fr-callout.is-in {
    transition: transform 220ms cubic-bezier(.2, 1.4, .35, 1), opacity 140ms ease;
    opacity: 1; transform: translateX(-50%) scale(1);
  }
  .fr-callout.is-out {
    transition: transform 200ms ease-in, opacity 200ms ease;
    opacity: 0; transform: translateX(-50%) translateY(-14px) scale(.86);
  }

  /* Boss health bar with 44px portrait */
  .fr-boss { position: absolute; left: 50%; top: 4px; transform: translateX(-50%); width: min(390px, 36vw); display: none; }
  .fr-boss.is-on { display: block; }
  .fr-boss-row { display: flex; align-items: center; gap: 8px; }
  .fr-boss-pic {
    width: 44px; height: 44px; border-radius: 50%; object-fit: cover; flex: none;
    background: #eef6ff; border: 3px solid var(--fr-ink); box-shadow: 0 3px 0 var(--fr-ink);
  }
  .fr-boss-body { flex: 1; min-width: 0; }
  .fr-boss i { display: block; height: 18px; border-radius: 10px; border: 3px solid var(--fr-ink); background: #6d6a96; position: relative;
    box-shadow: 0 0 0 3px #d9f1ff, 0 0 0 5px var(--fr-ink); }
  .fr-boss u, .fr-boss s { position: absolute; inset: 0; transform-origin: left; border-radius: 6px; }
  .fr-boss s { background: #fff; transition: transform .5s .25s; }
  .fr-boss u { background: linear-gradient(#ff9d72, #e8432e); transition: transform .12s; }
  .fr-boss.is-open u { background: linear-gradient(#ffe17a, #ff9a1f); }
  .fr-boss em { position: absolute; top: -1px; bottom: -1px; width: 3px; background: var(--fr-ink); }
  .fr-boss b { display: block; text-align: center; margin-top: 6px; font-size: 13px; font-weight: 900; color: #fff; -webkit-text-stroke: 4px var(--fr-ink); paint-order: stroke fill; white-space: pre-line; }

  .r5-touch-deck { background: none; border: 0; position: absolute; left: 0; right: 0; bottom: 0; pointer-events: none; align-items: flex-end;
    padding: 0 max(14px, env(safe-area-inset-right)) max(14px, env(safe-area-inset-bottom)) max(14px, env(safe-area-inset-left)); }
  .r5-touch-cluster { pointer-events: auto; touch-action: none; }
  .r5-tbtn {
    background: linear-gradient(180deg, rgba(255,255,255,.92), rgba(208,233,255,.88));
    color: var(--fr-ink); border: 3px solid var(--fr-ink); box-shadow: 0 4px 0 var(--fr-ink), inset 0 3px 0 #fff; border-radius: 50%;
  }
  .r5-tbtn-lg { width: 64px; height: 64px; }
  .r5-tbtn-act { width: 74px; height: 74px; min-width: 0; padding: 0; border-radius: 50%; font-size: 13px; }
  .r5-tbtn-a { background: linear-gradient(180deg, #ffca63, #ff9033); }
  .r5-tbtn-j { background: linear-gradient(180deg, #a8e4ff, #5bc0ff); }
  .r5-tbtn-a.fr-ready { background: linear-gradient(180deg, #ffe875, #ffba33); }
  .r5-tbtn.is-active { background: #ffe39b; color: var(--fr-ink); border-color: var(--fr-ink); }
  .r5-extra-hud > * { pointer-events: none; }
  .r5-dpad-cross > span, .r5-dpad-cross [aria-label="Up"] { display: none; }
  .r5-dpad-cross { display: flex; gap: 6px; align-items: flex-end; }
  .r5-dpad-cross [aria-label="Down"] { width: 48px; height: 48px; }
  .r5-app:has(.r5-modal-backdrop:not(.is-hidden), .fr-card) :is(.r5-touch-deck,.r5-stage-wrap > .r5-controls-hint,.r5-stage-wrap > .r5-banner-toast) { visibility: hidden; }

  @media (orientation: landscape) {
    .r5-app { --rail: clamp(114px, 16vw, 166px); --edge: max(10px, env(safe-area-inset-left)); --end: max(10px, env(safe-area-inset-right)); }
    .r5-topbar { padding-inline: var(--edge) var(--end); }
    .r5-topbar .r5-bar-group:last-child { width: calc(var(--rail) - 6px); flex-wrap: wrap; justify-content: flex-end; gap: 6px; }
    .r5-topbar button:first-child { width: 100%; font-size: clamp(11px,1.25vw,12px); padding: 0 8px; }
    .fr-left { left: var(--edge); top: 54px; height: auto; gap: 6px; flex-direction: column; align-items: flex-start; }
    .fr-num.is-stage { order: -1; }
    .fr-hearts img { width: min(2.7vw,30px); height: min(2.7vw,30px); }
    .fr-num.is-score { font-size: clamp(14px, 1.8vw, 18px); }
    .fr-potions { left: var(--edge); top: 176px; gap: 5px; flex-wrap: wrap; width: calc(var(--rail) - 10px); }
    .fr-chain { right: var(--end); top: 106px; }
    .fr-boss { left: auto; right: calc(var(--end) + 4px); transform: none; top: 108px; width: calc(var(--rail) - 12px); }
    .fr-boss-row { flex-direction: column; gap: 4px; }
    .fr-boss-pic { width: 40px; height: 40px; }
    .fr-boss-body { width: 100%; }
    .fr-boss b { font-size: clamp(11px, 1.15vw, 13px); line-height: 1.15; }
    .r5-extra-hud:has(.fr-boss.is-on) .fr-chain { top: 222px; }
    .r5-touch-deck { padding-inline: var(--edge) var(--end); }
    .r5-touch-actions { flex-direction: column-reverse; gap: 9px; }
    .r5-dpad-cross { position: relative; }
    .r5-dpad-cross button { width: clamp(44px, 6.8vw, 64px); height: clamp(44px, 6.8vw, 64px); }
    .r5-dpad-cross [aria-label="Down"] { position: absolute; left: 50%; margin-left: -24px; bottom: calc(100% + 6px); }
  }
  @media (orientation: portrait) {
    .r5-touch-deck { padding: 0 2.5vw max(min(5vh,48px), env(safe-area-inset-bottom)); gap: 4px; }
    .r5-dpad-cross button { width: min(15vw,68px); height: min(15vw,68px); font-size: 20px; }
    .r5-tbtn-act { width: min(19vw,82px); height: min(19vw,82px); }
    .r5-topbar .r5-icon-btn { padding: 0 9px; font-size: 11px; }
    .fr-left { left: 3vw; top: 54px; gap: 6px; }
    .fr-num.is-stage { padding: 0 8px; font-size: 13px; height: 28px; }
    .fr-num.is-score { padding: 0 8px 0 5px; font-size: 15px; height: 28px; }
    .fr-hearts img { width: min(6.6vw,28px); height: min(6.6vw,28px); }
    .fr-potions { top: 92px; left: 3vw; gap: 4px; }
    .fr-chain { top: 90px; right: 3vw; }
    .fr-boss { top: 100px; width: min(82vw, 370px); }
    .r5-banner-toast { bottom: max(17%, 104px); max-width: 92vw; font-size: 14px; }
    .r5-controls-hint { display: none; }
  }
  @media (max-height: 460px) {
    .r5-tbtn-act { width: 60px; height: 60px; font-size: 11px; }
    .fr-left { top: 50px; gap: 3px; }
    .fr-potions { top: 150px; }
    .fr-boss i { height: 14px; }
    .fr-boss-pic { width: 32px; height: 32px; }
    .fr-chain b { font-size: 24px; } .fr-chain img { width: 28px; }
    .r5-banner-toast { max-width: 64%; font-size: 12px; padding: 3px 12px; }
  }
  @media (max-height: 760px), (orientation: landscape) {
    .fr-potion { width: 34px; height: 34px; }
    .fr-potion span { width: 24px; height: 24px; }
    .fr-potion img { width: 20px; height: 20px; }
  }
  @media (orientation: portrait) and (max-height: 760px) {
    .r5-touch-deck { padding-bottom: max(10px, env(safe-area-inset-bottom)); }
    .r5-banner-toast { bottom: max(13%, calc(env(safe-area-inset-bottom) + 84px), 92px); font-size: 13px; }
    .fr-boss { top: 88px; width: 66vw; left: 50%; }
    .fr-boss-pic { width: 34px; height: 34px; }
    .fr-boss b { font-size: 11px; }
    .fr-chain b { font-size: 22px; } .fr-chain img { width: 26px; }
    .r5-extra-hud:has(.fr-boss.is-on) .fr-potions { top: 134px; }
    .r5-extra-hud:has(.fr-boss.is-on) .fr-chain { top: 136px; }
  }
  .fr-wrapping > :is(.r5-banner-toast, .r5-controls-hint) { visibility: hidden; }
  @media (orientation: landscape) and (max-height: 360px) {
    .r5-tbtn-act { height: 50px; width: 50px; font-size: 10px; }
    .fr-boss b { font-size: 11px; }
    .fr-potions { gap: 2px; }
  }
  .fr-chain.fr-record { gap: 4px; }
  .fr-chain.fr-record img { width: 28px; height: 28px; }
  .fr-chain.fr-record b { color: white; font-size: clamp(12px, 1.4vw, 15px); -webkit-text-stroke-width: 4px; min-width: 0; }
  .fr-chain.fr-record.fr-met b { color: #ffe05c; }
  @media (max-width: 900px), (pointer: coarse) {
    .r5-topbar .r5-icon-btn { height: 44px; min-width: 44px; }
    .r5-app:has(.r5-modal-backdrop:not(.is-hidden)) .r5-topbar .r5-icon-btn { pointer-events: none; }
    .r5-topbar .r5-bar-group { gap: 5px; }
  }
  @media (orientation: landscape) and (max-width: 980px) {
    .r5-topbar .r5-bar-group:last-child { width: calc(var(--rail) - 2px); }
    .r5-topbar button:first-child { padding: 0 4px; letter-spacing: -.03em; }
    .fr-boss { top: 104px; }
    .fr-chain { top: 104px; }
    .r5-extra-hud:has(.fr-boss.is-on) .fr-chain { top: 204px; }
    .fr-chain img { height: 28px; width: 28px; }
    .fr-potions { top: 158px; }
    .r5-banner-toast { bottom: max(.8%, env(safe-area-inset-bottom)); }
  }
  @media (prefers-reduced-motion: reduce) {
    .fr-potion.is-low, .fr-chain.is-hit b, .fr-hearts img.is-hurt, .fr-hearts img.is-gain { animation: none; }
  }
`;class Dd extends Dc{constructor(t){super(t,Od),document.documentElement.style.setProperty("--fr-cover",`url(${new URL(`${rs}cover.webp`,document.baseURI).href})`)}}const $=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),A=(s,t,e)=>s+(t-s)*e,ut=(s,t)=>-Math.expm1(-t*s);function T(s,t=0,e=1){const i=$((s-t)/(e-t));return i*i*(3-2*i)}class ns{value=0;velocity=0;reset(t=0){this.value=t,this.velocity=0}step(t,e,i,n){if(!t)return this.value;const a=this.value-e,o=this.velocity,r=Math.exp(-i*t),c=r*Math.cos(n*t),h=r*Math.sin(n*t)/n;return this.velocity=o*c-(i*o+(n*n+i*i)*a)*h,this.value=e+a*c+(o+i*a)*h}}const Ua={x:0,y:0},Wa={x:0,y:0};function Gd(s,t,e,i,n=1){if(s.practice)return"";const a=s.player;if(a.state==="ride")return t?"Tap Jump to hop off":"Press Space to hop off";if(a.state!=="normal")return"";if(e)return s.input.actionAHeld?t?"Lift your thumb, then tap to kick":"Let go, then press J or click to kick":s.input.down?t?"Tap High to launch up":"J or click to launch high":s.stageIndex>0?t?"Kick to roll   ·   ↓ + Kick to launch high":"J or click to roll   ·   ↓ + J to launch high":t?"Tap Kick to send it rolling":"Tap J or click to kick";if(s.stageIndex!==0)return"";let o=null,r=1/0,c=!1;for(const h of s.enemies){if(h.state==="active"&&(c=!0),h.state!=="ball")continue;const l=Math.abs(h.x-a.x)+Math.abs(h.y-a.y);l<r&&(o=h,r=l)}if(o){if(o.y>a.y+1.2)return"Jump to reach the ball";if(o.y<a.y-1.4)return t?"↓ + Jump to drop through":"↓ + Space to drop through";let h=o.x>a.x;return i?.portrait&&(i.project(A(a.px,a.x,n),A(a.py,a.y,n),.35,Ua),i.project(A(o.px,o.x,n),A(o.py,o.y,n),.35,Wa),h=Wa.x>Ua.x),h?"Move right to the ball  →":"←  Move left to the ball"}return c?s.bestChain===0?s.autoFrost?"Face a critter to throw snow automatically":t?"Hold Snow for three hits":"Hold J or the mouse for three snow hits":a.y<-4&&s.time<18?t?"Jump under a ledge to climb":"← → Move   ·   Space or ↑ under a ledge to climb":"":""}class Hd{touch=matchMedia("(max-width: 900px), (pointer: coarse)");action;banner;hint;intro="";last="";label="SNOW";keys=!1;constructor(t){this.action=t.querySelector(".r5-tbtn-a"),this.banner=t.querySelector(".r5-banner-toast"),this.hint=t.querySelector(".r5-controls-hint"),this.hint.classList.add("is-off")}start(t){this.intro=t.stage.name+"  ·  "+t.stage.subtitle,this.frame(t)}frame(t,e,i=1){const n=t.player.state==="normal"?rn(t,t.player):null,a=n?t.input.down?"HIGH":"KICK":"SNOW";a!==this.label&&(this.action.textContent=this.label=a,this.action.setAttribute("aria-label",a),this.action.classList.toggle("fr-ready",!!n));const r=Gd(t,this.touch.matches,n,e,i)||(t.stageIndex>0&&t.time<3.4?this.intro:""),c=!r&&!t.practice&&t.time<8&&t.time>3.4;c!==this.keys&&(this.keys=c,this.hint.classList.toggle("is-off",!c)),r!==this.last&&(this.banner.textContent=this.last=r,this.banner.classList.toggle("is-hidden",!r))}}function Fd(s,t){const e=t.x-s.x,i=Math.max(0,-Math.sign(e)*t.vx);if(s.state==="ball")return s.frostT<1.5&&Math.abs(e)<4+i*1.5;if(s.act==="windup"||s.act==="attack"||s.fuse>=0)return!0;const n=Math.max(0,Math.sign(e)*s.vx);return Math.abs(e)<1.4+(n+Math.max(2.5,i))*1.5&&Math.abs(t.y-s.y)<1.7}function Sr(s,t){const e=document.createElement("b");return e.className="fr-pointer"+(t?" right":"")+(s?" hot":""),e.textContent=s?"!":"•",e.setAttribute("aria-hidden","true"),e}class jd{constructor(t,e){this.screen=e;for(let i=0;i<this.lanes*4;i++){const n=Sr(i%4>=2,i%2===1);n.style.opacity="0",t.append(n),this.pool.push({el:n,dx:0,x:-1,y:-1,used:!1})}}pool=[];point={x:0,y:0};count=new Uint8Array(4);lanes=12;place(t,e,i){const{screen:n,point:a,count:o,pool:r}=this;if(n.project(t,e,.35,a),a.x>=6&&a.x<=n.width-6)return;const c=a.x>6?1:0,h=c+(i?2:0);if(o[h]>=this.lanes)return;const l=Math.round(Math.max(n.edgeTop,Math.min(n.edgeBottom,a.y)));let d=14;for(let g=c;g<r.length;g+=2){const m=r[g];m.used&&Math.abs(m.y-l)<21&&(d=Math.max(d,m.x+21))}const f=r[h+4*o[h]++];f.x<0&&(f.el.style.opacity="1"),f.used=!0;const p=c?n.width-d:d;(f.x!==d||f.y!==l||f.dx!==p)&&(f.el.style.transform="translate("+p+"px,"+l+"px)",f.dx=p,f.x=d,f.y=l)}frame(t,e){if(!(!this.screen.portrait&&!this.count.some(Boolean))){this.count.fill(0);for(const i of this.pool)i.used=!1;if(this.screen.portrait){for(const a of t.shots)a.alive&&a.kind!=="snow"&&this.place(A(a.px,a.x,e),A(a.py,a.y,e)+a.h/2,!0);for(const a of t.hazards)a.alive&&this.place(A(a.px,a.x,e),a.y+.5,!0);const i=t.boss;(i?.act==="leap_windup"||i?.act==="leap")&&this.place(i.aimX,-5,!0);const n=t.wraith;n.active&&this.place(A(n.px,n.x,e),A(n.py,n.y,e)+.6,!0);for(let a=1;a>=0;a--)for(const o of t.enemies){if(o.state!=="active"&&o.state!=="ball")continue;const r=Fd(o,t.player);r===!!a&&this.place(A(o.px,o.x,e),A(o.py,o.y,e)+o.h/2,r)}}for(const i of this.pool)!i.used&&i.x>=0&&(i.el.style.opacity="0",i.x=-1)}}}const Ud=["","gold","hot","mint","ice"];function Wd(s){const t=document.createElement("div");t.className="fr-rehearsal",t.setAttribute("aria-hidden","true");const e=c=>{const h=s.querySelector(c)?.cloneNode(!0);return h&&t.append(h),h},i=e(".r5-extra-hud");for(const c of i?.querySelectorAll(".fr-boss, .fr-chain, .fr-potion")??[])c.classList.add("is-on");for(const c of i?.querySelectorAll(".fr-potion")??[])c.style.setProperty("--t","65%");i?.querySelector(".fr-potion")?.classList.add("is-low"),i?.querySelector(".fr-chain")?.classList.add("is-hit");const n=i?.querySelector(".fr-boss b");n&&(n.textContent=`CLOCKWORK DRAGON
SNOW 3/5`),i?.querySelector(".fr-hearts img")?.classList.add("is-gone");const a=e(".r5-banner-toast");a&&(a.textContent=`Courtyard Gates
Pack them, kick them`),a?.classList.remove("is-hidden");const o=e(".r5-controls-hint");o?.classList.remove("is-off");const r=document.createElement("div");r.className="fr-pops",Ud.forEach((c,h)=>{const l=document.createElement("b");l.className=c,l.textContent="0123456789 x+-!",l.style.fontSize=`${20+h*7}px`,l.style.transform=`translate(${20+h*9}px, ${90+h*60}px) scale(${.8+h*.1})`,r.append(l)});for(let c=0;c<4;c++){const h=Sr(c>=2,!!(c%2));h.style.transform="translate(25px, "+(60+c*30)+"px)",r.append(h)}t.append(r),s.append(t),window.setTimeout(()=>{a?.classList.add("is-hidden"),o?.classList.add("is-off"),i?.querySelector(".fr-chain")?.classList.remove("is-on"),i?.querySelector(".fr-chain")?.classList.add("fr-record","fr-met"),i?.querySelector(".fr-boss")?.classList.add("is-open");for(const c of i?.querySelectorAll(".fr-boss u, .fr-boss s")??[])c.style.transform="scaleX(.7)";for(const c of i?.querySelectorAll(".fr-hearts img")??[])c.classList.toggle("is-gone");for(const c of r.children)c.style.opacity="0.5"},450),window.setTimeout(()=>t.remove(),1300)}function $a(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const ki={moveX:0,down:!1,jumpPressed:!1,jumpHeld:!1,actionAPressed:!1,actionAHeld:!1},$d=5;class Xd{constructor(t=0,e=1){this.seed=e,this.load(t,{score:0,lives:3,potions:[0,0,0]})}stage=mt[0];stageIndex=0;practice=!1;time=0;autoFrost=!1;input=ki;player=ta(0,3);enemies=[];shots=[];loot=[];hazards=[];boss=null;wraith={active:!1,x:0,y:0,px:0,py:0};chains=[];score=0;bestChain=0;livesLost=0;loseReason="";state="playing";events=[];spare=[];rng=$a(1);ids=1;endT=0;attempt=0;checkpoint={score:0,lives:3,potions:[0,0,0]};startPractice(){this.attempt=0,this.load(0,{score:0,lives:3,potions:[0,0,0]},Bc)}startRun(t){this.attempt=0,this.load(t,{score:0,lives:3,potions:[0,0,0]})}nextStage(){const t=this.player;this.attempt=0,this.load(this.stageIndex+1,{score:this.score,lives:Math.max(3,t.lives),potions:[t.speedT,t.powerT,t.rangeT]})}retry(){if(this.practice)return this.startPractice();this.attempt++,this.load(this.stageIndex,this.checkpoint)}random(){return this.rng()}newId(){return this.ids++}emit(t,e,i,n){this.events.push({type:t,x:e,y:i,...n})}drain(){const t=this.events;return this.events=this.spare,this.events.length=0,this.spare=t,t}result(){const t=on(this.stage),e=this.livesLost===0;return{stars:e?this.bestChain>=t?3:2:1,noHit:e,bestChain:this.bestChain,starChain:t}}step(t,e){if(this.state!=="playing")return;this.time+=t,this.input=this.endT>0&&this.player.state==="dead"?ki:e,Ol(this,t),ad(this,t);const i=!this.practice&&!this.boss&&this.finishRolls();M0(this,t),m0(this,t),ql(this,t),gl(this,t),!this.practice&&(i||wl(this,t),this.checkEnd(t))}load(t,e,i){this.checkpoint={...e,potions:[...e.potions]},this.stageIndex=(t%mt.length+mt.length)%mt.length,this.stage=i??mt[this.stageIndex],this.practice=!!i,this.rng=$a(this.seed*7919+this.stageIndex*104729+this.attempt*15485863),this.ids=1,this.time=0,this.input=ki,this.endT=0,this.score=e.score,this.bestChain=0,this.livesLost=0,this.loseReason="",this.state="playing",this.enemies=[],this.shots=[],this.loot=[],this.hazards=[],this.chains=[],this.events.length=0,this.wraith={active:!1,x:0,y:0,px:0,py:0},this.player=ta(this.stage.startX??0,this.stage.boss?Math.max($d,e.lives):e.lives),[this.player.speedT,this.player.powerT,this.player.rangeT]=e.potions,this.boss=this.stage.boss?u0(this.stage.boss):null;for(const n of this.stage.spawns){const a=qs(this,n.kind,n.x,n.y,n.facing??1,!1);n.wait&&(a.act="recover",a.actLen=a.actT=n.wait)}}finishRolls(){for(const t of this.enemies)if(t.state==="active"||t.state==="ball")return!1;this.wraith.active=!1;for(const t of this.shots)t.kind!=="snow"&&(t.alive=!1);for(const t of this.enemies)t.state==="rolling"&&(t.rollT=Math.min(t.rollT,S.finishRoll));return!0}checkEnd(t){const e=this.player;if(e.state==="dead"){this.endT+=t,this.endT>=.9&&(this.state="lose",this.emit("game_over",e.x,e.y,{label:this.loseReason}));return}const i=(this.boss?.alive??!1)||this.enemies.some(n=>n.state!=="dead");this.endT=i?0:this.endT+t,this.endT>=(this.boss?1.6:S.clearDelay)&&(this.state="clear",this.emit("stage_clear",e.x,e.y,{value:this.score}))}}const Xa=new URLSearchParams(globalThis.location?.search??""),Ya=globalThis.matchMedia?.("(pointer: coarse)").matches??!1,Va=(s,t)=>Xa.has(s)?Xa.get(s)!=="0":t,Yd=[-.45,1,.75],Bt={sun:16774108,sunPower:1.1,sky:13162228,skyPower:.5,bounce:10129308,bouncePower:.38},Vd=1511695,kt={touch:Ya,lite:Va("lite",Ya),shadows:Va("shadow",!0)},Kd={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},qd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},Jd={NORMAL:"normal",COLOR_0:"aColor",_MAT:"aMat",_SMOOTH:"aSmooth",_PIVOT:"aPivot"};function Zd(s){const t=new DataView(s);if(t.getUint32(0,!0)!==1179937895)throw new Error("not a GLB file");const e=t.getUint32(12,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(s,20,e))),n=20+e+8,a=r=>{const c=i.accessors[r],h=i.bufferViews[c.bufferView],l=Kd[c.componentType],d=h.byteStride?h.byteStride/l.BYTES_PER_ELEMENT:qd[c.type];return{array:new l(s,n+(h.byteOffset??0)+(c.byteOffset??0),c.count*d),size:d,normalized:!!c.normalized}},o={};for(const r of i.nodes){const c=i.meshes[r.mesh],{attributes:h,indices:l}=c.primitives[0],d=new Ue,f=a(h.POSITION),p=r.scale?.[0]??1,g=new Float32Array(f.array.length/f.size*3);for(let m=0,u=0;m<f.array.length;m+=f.size,u+=3)g[u]=f.array[m]*p,g[u+1]=f.array[m+1]*p,g[u+2]=f.array[m+2]*p;d.setAttribute("position",new pe(g,3));for(const[m,u]of Object.entries(Jd)){const x=a(h[m]);d.setAttribute(u,new pe(x.array,x.size,x.normalized))}d.setIndex(new pe(a(l).array,1)),d.userData=c.extras??{},d.computeBoundingSphere(),o[c.name]=d}return o}kn.tonemapping_pars_fragment=kn.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
    color *= toneMappingExposure;
    float l = dot(color, vec3(0.2126, 0.7152, 0.0722));
    color = max(vec3(0.0), mix(vec3(l), color, 0.98));
    color *= mix(vec3(1.0, 0.98, 1.03), vec3(1.0), smoothstep(0.02, 0.45, l));
    float p = max(color.r, max(color.g, color.b));
    if (p > 0.7) {
      float n = 0.7 + 0.3 * (1.0 - exp(-(p - 0.7) / 0.3));
      color *= n / p;
      color = mix(color, vec3(n), 1.0 - 1.0 / (0.25 * (p - n) + 1.0));
    }
    return color;
  }`);const as=kt.touch?4:8,ze=s=>new en(s),Et={uTime:{value:0},uNoise:{value:null},uSunDir:{value:new Oi(...Yd).normalize()},uSunColor:{value:ze(Bt.sun).multiplyScalar(Bt.sunPower)},uSky:{value:ze(Bt.sky).multiplyScalar(Bt.skyPower)},uBounce:{value:ze(Bt.bounce).multiplyScalar(Bt.bouncePower)},uInkWidth:{value:.03},uCloud:{value:0},uMirrorLow:{value:ze(3818070)},uMirrorMid:{value:ze(15986922)},uMirrorHigh:{value:ze(6262736)},uPoolPos:{value:Array.from({length:as},()=>new Ro(0,-1e4,0,1))},uPoolCol:{value:Array.from({length:as},()=>new Oi)}};function Qd({sun:s=Bt.sun,sunPower:t=Bt.sunPower,sky:e=Bt.sky,skyPower:i=Bt.skyPower,bounce:n=Bt.bounce,bouncePower:a=Bt.bouncePower,dir:o,mirror:r}={}){o&&Et.uSunDir.value.set(...o).normalize(),r&&["uMirrorLow","uMirrorMid","uMirrorHigh"].forEach((c,h)=>Et[c].value.set(r[h])),Et.uSunColor.value.set(s).multiplyScalar(t),Et.uSky.value.set(e).multiplyScalar(i),Et.uBounce.value.set(n).multiplyScalar(a)}function Ka(s,t){Et.uInkWidth.value=s*t}function tf(s){s.toneMapping=qr,s.toneMappingExposure=1,s.shadowMap.enabled=kt.shadows,s.shadowMap.type=Jr,s.info.autoReset=!1}const Ar=`
  uniform float uTime;
  uniform sampler2D uNoise;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uSky;
  uniform vec3 uBounce;
  uniform float uCloud;
  uniform vec3 uMirrorLow;
  uniform vec3 uMirrorMid;
  uniform vec3 uMirrorHigh;
  uniform vec4 uPoolPos[${as}];
  uniform vec3 uPoolCol[${as}];

  /** Moving lights at p for a surface facing n. */
  vec3 poolLight(vec3 p, vec3 n) {
    vec3 sum = vec3(0.0);
    for (int i = 0; i < ${as}; i++) {
      vec3 d = uPoolPos[i].xyz - p;
      float q = dot(d, d);
      float fall = max(0.0, 1.0 - q * uPoolPos[i].w);
      sum += uPoolCol[i] * fall * fall * (0.3 + 0.7 * max(0.0, dot(n, d) * inversesqrt(q + 1.0)));
    }
    return sum;
  }

  float cloudShade(vec2 xz) {
    float c = texture2D(uNoise, xz / 2600.0 + vec2(uTime * 0.006, uTime * 0.004)).r;
    return 1.0 - uCloud * smoothstep(0.50, 0.70, c);
  }

  vec3 ambient(vec3 n) {
    return mix(uBounce, uSky, n.y * 0.5 + 0.5);
  }

  /** What polished metal sees: floor, bright horizon, sky (setLight mirror). */
  vec3 skyMirror(vec3 r) {
    vec3 c = mix(uMirrorLow, uMirrorMid, smoothstep(-0.30, 0.10, r.y));
    return mix(c, uMirrorHigh, smoothstep(0.10, 0.80, r.y));
  }
`,ef=`
  #include <common>
  #include <shadowmap_pars_vertex>
  void projectShadow(vec4 worldPosition, vec3 worldNormal) {
    vec3 transformedNormal = (viewMatrix * vec4(worldNormal, 0.0)).xyz;
    #include <shadowmap_vertex>
  }
`,sf=`
  #include <common>
  #include <packing>
  #include <lights_pars_begin>
  #include <shadowmap_pars_fragment>
  /** 1 in the sun, 0 in shadow. Bilinear 2x2 compare, 4 reads; desktop adds a second ring. */
  float sunShadow() {
    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
      vec3 c = vDirectionalShadowCoord[0].xyz / vDirectionalShadowCoord[0].w;
      if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0 || c.z > 1.0) return 1.0;
      c.z += directionalLightShadows[0].shadowBias;
      vec2 size = directionalLightShadows[0].shadowMapSize;
      vec2 t = c.xy * size - 0.5;
      vec2 f = fract(t);
      vec2 o = (floor(t) + 0.5) / size;
      vec2 e = 1.0 / size;
      #define S(x, y) step(c.z, unpackRGBAToDepth(texture2D(directionalShadowMap[0], o + e * vec2(x, y))))
      ${kt.touch?`
      return mix(mix(S(0.0, 0.0), S(1.0, 0.0), f.x), mix(S(0.0, 1.0), S(1.0, 1.0), f.x), f.y);`:`
      vec4 wx = vec4(1.0 - f.x, 1.0, 1.0, f.x);
      vec4 wy = vec4(1.0 - f.y, 1.0, 1.0, f.y);
      float sum = 0.0;
      sum += wy.x * dot(wx, vec4(S(-1.0, -1.0), S(0.0, -1.0), S(1.0, -1.0), S(2.0, -1.0)));
      sum += wy.y * dot(wx, vec4(S(-1.0, 0.0), S(0.0, 0.0), S(1.0, 0.0), S(2.0, 0.0)));
      sum += wy.z * dot(wx, vec4(S(-1.0, 1.0), S(0.0, 1.0), S(1.0, 1.0), S(2.0, 1.0)));
      sum += wy.w * dot(wx, vec4(S(-1.0, 2.0), S(0.0, 2.0), S(1.0, 2.0), S(2.0, 2.0)));
      return sum / 9.0;`}
      #undef S
    #else
      return 1.0;
    #endif
  }
`;function nf({uniforms:s={},...t}){return new Ee({lights:!0,uniforms:{...Zr.clone(Qr.lights),...Et,...s},...t})}const af={SPIN_X:10},of=6.5,cn=`
  attribute vec4 aMat;
  attribute vec4 aPivot;
  #ifdef USE_INSTANCING
    attribute vec4 iAnim; // phase, stride 0..1, recoil -1..1, flash 0..1 (heat of the cracks when char > 0)
    attribute vec4 iMore; // spin, steer, char 0..1, open 0..1
    #define PLACE m[3].xz
  #else
    #define PLACE position.xz
    const vec4 iAnim = vec4(0.0);
    const vec4 iMore = vec4(0.0);
  #endif

  vec2 turn(vec2 v, float a) {
    float c = cos(a);
    float s = sin(a);
    return vec2(v.x * c - v.y * s, v.x * s + v.y * c);
  }

  void animatePart(inout vec3 p, inout vec3 n, float time, vec2 place) {
    if (iMore.z > 0.0) { // plates buckled by the blast, differently for every wreck
      vec3 w = sin(p.yzx * vec3(0.27, 0.19, 0.23) + place.xyx * 0.37) + 0.5 * sin(p.zxy * vec3(0.51, 0.63, 0.47) + place.yxy * 0.21);
      p += w * 1.5 * iMore.z * smoothstep(1.0, 9.0, p.y);
      n = normalize(n + w.zxy * 0.28 * iMore.z);
    }
    float part = floor(aMat.x * 255.0 + 0.5);
    vec3 o = aPivot.xyz / 64.0;
    float rate = aPivot.w / 256.0;
    vec3 q = p - o;
    float stride = iAnim.y;
    if (part < 0.5) {
      // torso: see below
    } else if (part < 4.5) {
      float side = part == 1.0 || part == 4.0 ? 0.0 : 3.14159;
      float a = sin(iAnim.x + side) * 0.9 * stride * rate;
      q.xy = turn(q.xy, a);
      n.xy = turn(n.xy, a);
      p = o + q;
      if (part < 2.5) {
        p.y += max(0.0, cos(iAnim.x + side)) * 3.2 * stride;
        return;
      }
    } else if (part < 5.5) {
      p.x -= max(0.0, iAnim.z * sign(rate)) * abs(rate);
    } else if (part < 6.5) {
      float w = max(0.0, q.y) * 0.05 * rate;
      p.x += sin(time * 1.7 + place.y * 0.021 + place.x * 0.013 + q.y * 0.03) * w;
      p.z += cos(time * 1.3 + place.x * 0.017) * w * 0.6;
      return;
    } else if (part < 7.5 || part == 12.0) {
      float a = -iAnim.x * rate;
      q.xy = turn(q.xy, a);
      n.xy = turn(n.xy, a);
      if (part == 12.0) {
        q.xz = turn(q.xz, iMore.y);
        n.xz = turn(n.xz, iMore.y);
      }
      p = o + q;
    } else if (part == 9.0) {
      float a = time * rate + iMore.x;
      q.xz = turn(q.xz, a);
      n.xz = turn(n.xz, a);
      p = o + q;
    } else if (part == 10.0) {
      float a = iMore.x * rate;
      q.yz = turn(q.yz, a);
      n.yz = turn(n.yz, a);
      p = o + q;
      p.x -= abs(iAnim.z) * 3.0;
    } else if (part == 13.0) {
      float a = iMore.w * rate;
      q.xy = turn(q.xy, a);
      n.xy = turn(n.xy, a);
      p = o + q;
    }
    if (stride > 0.0) { // running: bob, lean into it, twist the shoulders
      float twist = sin(iAnim.x) * 0.13 * stride;
      p.xz = turn(p.xz, twist);
      n.xz = turn(n.xz, twist);
      p.x += (p.y - 12.0) * 0.12 * stride;
      p.y += abs(cos(iAnim.x)) * 1.7 * stride;
    }
  }
`,rf=`
  ${ef}
  ${Ar}
  ${cn}
  attribute vec4 aColor;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  varying vec3 vObj;
  varying vec3 vColor;
  varying vec4 vMat;  // ao, gloss, metal, glow
  varying vec4 vFx;   // flash, char, tread coordinate, cloud shade
  varying vec3 vPool;
  void main() {
    mat4 m = modelMatrix;
    #ifdef USE_INSTANCING
      m = m * instanceMatrix;
    #endif
    vec3 p = position;
    vec3 n = normal;
    animatePart(p, n, uTime, PLACE);
    vec4 world = m * vec4(p, 1.0);
    vWorld = world.xyz;
    vNormalW = mat3(m) * n / length(m[0].xyz);
    vObj = position;
    vColor = aColor.rgb;
    #ifdef USE_INSTANCING_COLOR
      vColor *= instanceColor;
    #endif
    float part = floor(aMat.x * 255.0 + 0.5);
    float glow = aMat.w;
    if (part == 11.0) glow *= step(0.45, fract(uTime * aPivot.w / 256.0 + m[3].x * 0.013));
    if (part == 14.0) {
      float at = aPivot.w / 256.0;
      glow *= 1.6 * (at < 0.97 ? smoothstep(at, at + 0.05, iMore.w) : iMore.w * iMore.w);
    }
    vMat = vec4(aColor.a, aMat.y, aMat.z, glow);
    vFx = vec4(iAnim.w, iMore.z, part == 8.0 ? (aPivot.x / 64.0 - iAnim.x) / ${of.toFixed(2)} : -9999.0, cloudShade(world.xz));
    vPool = poolLight(world.xyz, normalize(vNormalW));
    projectShadow(world, normalize(vNormalW));
    gl_Position = projectionMatrix * viewMatrix * world;
  }`,cf=`
  ${sf}
  ${Ar}
  varying vec3 vNormalW;
  varying vec3 vWorld;
  varying vec3 vObj;
  varying vec3 vColor;
  varying vec4 vMat;
  varying vec4 vFx;
  varying vec3 vPool;
  void main() {
    // Bevel corners carry the normals of the flat faces they join, so the interpolated normal is
    // shorter than 1 exactly on rounded edges. That is where paint wears off.
    float len2 = dot(vNormalW, vNormalW);
    vec3 n = vNormalW * inversesqrt(len2);
    float edge = smoothstep(0.08, 0.40, 1.0 - len2);
    vec3 v = normalize(cameraPosition - vWorld);
    float gloss = vMat.y;
    float metal = vMat.z;

    vec4 noise = texture2D(uNoise, vObj.xz * 0.017 + vObj.y * vec2(0.011, 0.007));
    vec3 albedo = vColor * (0.80 + 0.40 * noise.r) * (0.92 + 0.16 * noise.g);
    albedo = mix(albedo, albedo * 1.7 + 0.035, edge * (0.35 + 0.65 * noise.g) * (0.35 + gloss));

    if (vFx.z > -9000.0) { // track links
      float t = fract(vFx.z);
      float w = fwidth(vFx.z) * 0.8 + 0.06;
      float link = smoothstep(0.0, w, t) * smoothstep(0.72, 0.72 - w, t);
      albedo *= mix(0.28, 1.0, link) * (1.0 + 0.9 * smoothstep(0.3 + w, 0.02, t) * link);
      gloss *= link;
    }

    // Burnt things use the flash channel as heat: glowing cracks that cool down.
    float burnt = vFx.y;
    float hot = 0.0;
    if (burnt > 0.0) {
      vec4 fine = texture2D(uNoise, vObj.xz * 0.031 + vObj.y * vec2(0.023, 0.041));
      float soot = smoothstep(0.0, 0.35, burnt * 1.5 - noise.b * 0.6);
      albedo = mix(albedo, vec3(0.030, 0.024, 0.021) * (0.5 + fine.g), soot * 0.92);
      gloss *= 1.0 - soot * 0.8;
      metal *= 1.0 - soot;
      hot = smoothstep(0.11, 0.0, fine.a) * smoothstep(0.66, 0.92, noise.b * 0.6 + noise.r * 0.5 + vFx.x * 0.12) * vFx.x;
    }

    float ndl = dot(n, uSunDir);
    float sun = clamp(ndl * 1.06 + 0.04, 0.0, 1.0) * vFx.w;
    if (sun > 0.0) sun *= sunShadow();
    float ao = vMat.x * mix(0.62, 1.0, smoothstep(0.0, 16.0, vObj.y));
    vec3 fill = ambient(n) * ao + vPool * (0.4 + 0.6 * ao);
    vec3 lit = albedo * (1.0 - metal * 0.55) * (uSunColor * sun + fill);

    vec3 h = normalize(uSunDir + v);
    float power = mix(10.0, 110.0, gloss * gloss);
    float spec = pow(max(dot(n, h), 0.0), power) * (0.25 + gloss * gloss * 3.2) * sun * gloss;
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 4.0);
    vec3 tint = mix(vec3(0.05), albedo * 1.5 + 0.02, metal);
    vec3 mirror = skyMirror(reflect(-v, n)) * (tint + fresnel * 0.35 * gloss) * gloss * (0.35 + 0.65 * ao);
    lit += mirror * (0.45 + 0.55 * sun) * 0.72 + uSunColor * spec * mix(vec3(0.55), tint * 1.4 + 0.12, metal);
    lit += albedo * fresnel * uSky * 0.7 * ao;

    lit += vColor * vMat.w * 1.9 * (1.0 - burnt);
    lit += vec3(1.7, 0.36, 0.03) * hot;
    if (burnt == 0.0) lit += (lit * 0.9 + vec3(0.34, 0.30, 0.22)) * vFx.x; // struck: brighter, but the shapes stay readable
    gl_FragColor = vec4(lit, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function Pr(s={}){return nf({vertexShader:rf,fragmentShader:cf,...s})}function Lr({color:s=Vd,width:t=1,...e}={}){return new Ee({...e,side:Di,shadowSide:Di,uniforms:{...Et,uInk:{value:new en(s)},uWidth:{value:t}},vertexShader:`
      uniform float uTime;
      uniform float uWidth;
      uniform float uInkWidth;
      attribute vec4 aSmooth;
      attribute vec4 aColor;
      varying vec3 vTone;
      ${cn}
      void main() {
        mat4 m = modelMatrix;
        #ifdef USE_INSTANCING
          m = m * instanceMatrix;
        #endif
        vec3 p = position;
        vec3 n = aSmooth.xyz;
        animatePart(p, n, uTime, PLACE);
        vTone = aColor.rgb;
        vec4 world = m * vec4(p, 1.0);
        vec3 push = normalize(mat3(m) * n) * uWidth * uInkWidth * aSmooth.w;
        push.y = max(push.y, -0.4 * max(0.0, p.y) * length(m[1].xyz)); // never below the feet, where it would flicker
        world.xyz += push;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      uniform vec3 uInk;
      varying vec3 vTone;
      void main() {
        gl_FragColor = vec4(uInk + vTone * 0.05, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}let qa=null;function lf(){return qa??=new Ee({side:Di,uniforms:{uTime:Et.uTime},vertexShader:`
      uniform float uTime;
      ${cn}
      void main() {
        mat4 m = modelMatrix;
        #ifdef USE_INSTANCING
          m = m * instanceMatrix;
        #endif
        vec3 p = position;
        vec3 n = vec3(0.0, 1.0, 0.0);
        animatePart(p, n, uTime, PLACE);
        gl_Position = projectionMatrix * viewMatrix * m * vec4(p, 1.0);
      }`,fragmentShader:`
      #include <packing>
      void main() {
        gl_FragColor = packDepthToRGBA(gl_FragCoord.z);
      }`}),qa}function _r(s,t=0,e=1/0){const i=new Ue;for(const[n,a]of Object.entries(s.attributes))i.setAttribute(n,a);return i.setIndex(s.index),i.boundingSphere=s.boundingSphere,i.userData=s.userData,i.setDrawRange(t,e),i}const hf=s=>_r(s,s.userData.skip??0),df=s=>_r(s,0,s.userData.inkCount??1/0),Ja=Object.freeze({});class ln{constructor(t,e,i,{cap:n=48,outline:a=null,shadow:o=!0,order:r=0}={}){const c=hf(e);this.cap=n,this.count=0;const h=d=>new Io(new Float32Array(n*d),d).setUsage(Hi);this.anim=h(4),this.more=h(4),c.setAttribute("iAnim",this.anim),c.setAttribute("iMore",this.more),this.mesh=new Gi(c,i,n),this.mesh.instanceMatrix.setUsage(Hi),this.mesh.instanceColor=h(3),this.mesh.receiveShadow=!0,this.meshes=[this.mesh];let l=this.mesh;a&&(l=new Gi(df(c),a,n),l.instanceMatrix=this.mesh.instanceMatrix,this.meshes.push(l)),l.customDepthMaterial=lf(),l.castShadow=o;for(const d of this.meshes)d.frustumCulled=!1,d.visible=!1,d.matrixAutoUpdate=!1,d.renderOrder=r,t.add(d)}begin(){this.count=0}add(t,e,i,n,a=Ja){if(this.count>=this.cap)return;const{tilt:o=0,roll:r=0}=a,c=a.scale??1,h=a.sx??c,l=a.sy??c,d=this.mesh.instanceMatrix.array,f=this.count*16,p=Math.cos(n),g=Math.sin(n),m=Math.cos(o),u=Math.sin(o),x=Math.cos(r),y=Math.sin(r),b=-p*u,w=-g*u;d[f]=p*m*h,d[f+1]=u*h,d[f+2]=g*m*h,d[f+3]=0,d[f+4]=(b*x-g*y)*l,d[f+5]=m*x*l,d[f+6]=(w*x+p*y)*l,d[f+7]=0,d[f+8]=(-g*x-b*y)*c,d[f+9]=-m*y*c,d[f+10]=(p*x-w*y)*c,d[f+11]=0,d[f+12]=t,d[f+13]=e,d[f+14]=i,d[f+15]=1,this.fill(a)}addTurned(t,e,i,n,a=Ja){if(this.count>=this.cap)return;const{scale:o=1}=a,r=this.mesh.instanceMatrix.array,c=this.count*16,{x:h,y:l,z:d,w:f}=n;r[c]=(1-2*(l*l+d*d))*o,r[c+1]=2*(h*l+d*f)*o,r[c+2]=2*(h*d-l*f)*o,r[c+3]=0,r[c+4]=2*(h*l-d*f)*o,r[c+5]=(1-2*(h*h+d*d))*o,r[c+6]=2*(l*d+h*f)*o,r[c+7]=0,r[c+8]=2*(h*d+l*f)*o,r[c+9]=2*(l*d-h*f)*o,r[c+10]=(1-2*(h*h+l*l))*o,r[c+11]=0,r[c+12]=t,r[c+13]=e,r[c+14]=i,r[c+15]=1,this.fill(a)}fill({phase:t=0,stride:e=0,recoil:i=0,flash:n=0,spin:a=0,steer:o=0,char:r=0,open:c=0,tint:h=null}){const l=this.count++,d=this.anim.array;d[l*4]=t,d[l*4+1]=e,d[l*4+2]=i,d[l*4+3]=n;const f=this.more.array;f[l*4]=a,f[l*4+1]=o,f[l*4+2]=r,f[l*4+3]=c;const p=this.mesh.instanceColor.array;p[l*3]=h?h[0]:1,p[l*3+1]=h?h[1]:1,p[l*3+2]=h?h[2]:1}end(){const t=this.count;for(const e of this.meshes)e.count=t,e.visible=t>0;t&&(Ts(this.mesh.instanceMatrix,t),Ts(this.mesh.instanceColor,t),Ts(this.anim,t),Ts(this.more,t))}}function Ts(s,t){const e=s.live??={start:0,count:0};e.count=t*s.itemSize,s.clearUpdateRanges(),s.updateRanges.push(e),s.needsUpdate=!0}function Ji(s,t,e){let i=Math.imul(s,374761393)^Math.imul(t,668265263)^Math.imul(e,2147483647);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function Es(s,t,e,i,n){const a=s/t,o=new Float32Array(t*t),r=new Float32Array(t*t);for(let c=0;c<o.length;c++){const h=Ji(c%t,Math.floor(c/t),e)*Math.PI*2;o[c]=Math.cos(h),r[c]=Math.sin(h)}for(let c=0;c<s;c++){const h=c/a,l=Math.floor(h),d=h-l,f=d*d*d*(d*(d*6-15)+10),p=l%t*t,g=(l+1)%t*t;for(let m=0;m<s;m++){const u=m/a,x=Math.floor(u),y=u-x,b=y*y*y*(y*(y*6-15)+10),w=x%t,E=(x+1)%t,M=o[p+w]*y+r[p+w]*d,k=o[p+E]*(y-1)+r[p+E]*d,L=o[g+w]*y+r[g+w]*(d-1),B=o[g+E]*(y-1)+r[g+E]*(d-1);i[c*s+m]+=n*(M+(k-M)*b+(L+(B-L)*b-M-(k-M)*b)*f)}}}function Za(s,t,e,i,n){const a=s/t;for(let o=0;o<s;o++){const r=o/a,c=Math.floor(r);for(let h=0;h<s;h++){const l=h/a,d=Math.floor(l);let f=9,p=9;for(let g=-1;g<=1;g++)for(let m=-1;m<=1;m++){const u=(d+m+t)%t,x=(c+g+t)%t,y=d+m+Ji(u,x,e)-l,b=c+g+Ji(u,x,e+1)-r,w=y*y+b*b;w<f?(p=f,f=w):w<p&&(p=w)}i[o*s+h]=n?Math.sqrt(p)-Math.sqrt(f):-Math.sqrt(f)}}}function Ss(s,t,e){let i=1/0,n=-1/0;for(const a of s)a<i&&(i=a),a>n&&(n=a);for(let a=0;a<s.length;a++)t[a*4+e]=Math.round((s[a]-i)/(n-i)*255)}function ff(s=256,t=7){const e=new Uint8Array(s*s*4),i=()=>new Float32Array(s*s),n=i();[4,8,16,32,64].forEach((h,l)=>Es(s,h,t+l,n,.55**l)),Ss(n,e,0);const a=i();Es(s,32,t+11,a,.7),Es(s,64,t+12,a,.8),Es(s,128,t+13,a,1),Ss(a,e,1);const o=i();Za(s,8,t+21,o,!1),Ss(o,e,2);const r=i();Za(s,7,t+31,r,!0),Ss(r,e,3);const c=new No(e,s,s);return c.wrapS=c.wrapT=zo,c.magFilter=sn,c.minFilter=Bo,c.generateMipmaps=!0,c.needsUpdate=!0,c}const Qa="../art/frost-roll/",to=["hero","enemies","snow","potions"],eo=s=>["stage_"+s.theme,...s.boss?[s.boss.kind]:[]],so=s=>[Qa+s+".webp",Qa+"fg-"+s+".webp"],io=s=>"../models/frost-roll/"+s+(kt.lite?".lite":"")+".glb",no=s=>typeof DecompressionStream=="function"?s+".frpack":s,ao=15e3;async function pf(s,t){const e=new AbortController;let i=setTimeout(()=>e.abort(),ao);try{const n=await fetch(s,{signal:e.signal,cache:t?"reload":"default"});if(!n.ok||n.headers.get("content-type")?.includes("text/html"))throw Error(s);const a=[],o=n.body.getReader();for(;;){clearTimeout(i),i=setTimeout(()=>e.abort(),ao);const{done:r,value:c}=await o.read();if(r)break;a.push(c)}if(!a.length)throw Error(s);return new Blob(a,{type:n.headers.get("content-type")??""})}finally{clearTimeout(i)}}async function oo(s){for(let t=0;;t++)try{return await s(t)}catch(e){if(t===2)throw e;await new Promise(i=>setTimeout(i,250*(t+1)))}}class uf{files=new Map;bytes(t,e=!1){const i=this.files.get(t);if(i&&!e)return i;const n=pf(t,e).catch(a=>{throw this.files.get(t)===n&&this.files.delete(t),a});return this.files.set(t,n),n}family(t){return oo(async e=>{const i=io(t),n=e===2?i:no(i),a=await this.bytes(n,e>0);try{const o=n===i?await a.arrayBuffer():await new Response(a.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),r=Zd(o),c=t.replace(/^stage_/,"")+".",h=Object.keys(r);if(!h.length||h.some(l=>!l.startsWith(c)))throw Error(n);return to.includes(t)&&this.files.delete(n),r}catch(o){throw this.files.delete(n),o}})}image(t){return oo(async e=>{const i=await this.bytes(t,e>0);if(typeof createImageBitmap=="function")try{return await createImageBitmap(i,{imageOrientation:"flipY",premultiplyAlpha:"none"})}catch{}const n=URL.createObjectURL(i);try{const a=new Image;return a.src=n,await a.decode(),a}catch(a){throw this.files.delete(t),a}finally{URL.revokeObjectURL(n)}})}common(){return Promise.all(to.map(t=>this.family(t)))}async floor(t,e,i){const n=eo(t).filter((r,c)=>c?i:e),[a,o]=await Promise.all([Promise.all(n.map(r=>this.family(r))),e?Promise.all(so(t.theme).map(r=>this.image(r))):void 0]);return{sets:a,paint:o}}async prefetch(){const t=new Set;for(const e of mt){for(const i of eo(e))t.add(no(io(i)));for(const i of so(e.theme))t.add(i)}for(const e of t)this.files.has(e)||await this.bytes(e).catch(()=>{})}}async function mf(){let s,t;try{const e=await new Promise((n,a)=>{s=new Worker(new URL(""+new URL("noise-worker-BCJML1vI.js",import.meta.url).href,import.meta.url),{type:"module"}),s.onmessage=o=>n(o.data),s.onerror=a,t=setTimeout(a,8e3)}),i=new No(e,256,256);return i.wrapS=i.wrapT=zo,i.magFilter=sn,i.minFilter=Bo,i.generateMipmaps=!0,i.needsUpdate=!0,i}catch{return ff()}finally{clearTimeout(t),s?.terminate()}}class ro{x=0;y=0;z=0;color=[0,0,0];power=0;level=0;radius=0;born=0;life=0;rise=0;flicker=0;rank=0;set(t,e,i,n,a,o){this.x=t,this.y=e,this.z=i,this.color=n,this.power=this.level=a,this.radius=o}}class xf{held=Array.from({length:48},()=>new ro);flashes=Array.from({length:64},()=>new ro);best=new Array(Et.uPoolPos.value.length);used=0;next=0;now=0;count=0;clear(){this.used=this.next=0;for(const t of this.flashes)t.life=0}hold(t,e,i,n,a,o){this.used<this.held.length&&this.held[this.used++].set(t,e,i,n,a,o)}flash(t,e,i,n,a){const o=this.flashes[this.next];this.next=(this.next+1)%this.flashes.length,o.set(t,e,i,n,a?.power??2,a?.radius??4),o.born=this.now+(a?.delay??0),o.life=a?.life??.25,o.rise=a?.rise??.02,o.flicker=a?.flicker??0}consider(t,e,i){t.rank=t.level*t.radius/(9+Math.hypot(t.x-e,t.z-i));let n=this.count;for(;n>0&&this.best[n-1].rank<t.rank;)n<this.best.length&&(this.best[n]=this.best[n-1]),n--;n<this.best.length&&(this.best[n]=t),this.count<this.best.length&&this.count++}frame(t,e){this.now=t,this.count=0;for(let i=0;i<this.used;i++)this.consider(this.held[i],e.x,e.z);this.used=0;for(const i of this.flashes){const n=t-i.born;if(n<0||n>=i.life)continue;const a=1-i.flicker*(.5+.5*Math.sin(n*71+i.x));i.level=i.power*Math.min(1,n/Math.max(.001,i.rise)+.35)*(1-n/i.life)**2*a,this.consider(i,e.x,e.z)}for(let i=0;i<this.best.length;i++){const n=Et.uPoolCol.value[i];if(i>=this.count){n.set(0,0,0);continue}const a=this.best[i];Et.uPoolPos.value[i].set(a.x,a.y,a.z,1/(a.radius*a.radius)),n.set(a.color[0]*a.level,a.color[1]*a.level,a.color[2]*a.level)}}}function Cr(s,t,e){for(const i of s.ledges)if(i.slope&&Math.abs(t-i.x)<=i.w/2+.2&&Math.abs(Kt(i,t)-e)<.12)return Math.atan2(i.slope,i.w);return 0}const gf=`
  // Rounded root, swept tip. Several tongues share a shape but vary in phase.
  float lick(float x, float h, float bend) {
    float u = clamp(h, 0.0, 1.0);
    float w = (1.0 - u) * (0.64 + u * 1.55);
    float d = w - abs(x - bend * u * u);
    return min(d, min(1.0 - h, 0.28 + h) * 3.0);
  }

  vec4 jet(vec2 p, vec3 state) {
    float x = p.x * 1.48;
    float h = p.y * 4.75 + 4.5;
    float age = state.x, seed = state.y;
    float strike = 1.0 - smoothstep(0.01, 0.125, age);
    float end = smoothstep(0.36, 0.5, age);
    float t = uClock * 8.3 + seed;
    float v = h - t * 0.67;
    float s = sin(3.4*v + sin(2.2*h + seed));
    float curl = sin(5.8*v + 2.2*s + seed);
    float lean = 0.106*s + 0.08*sin(v*7.3 + seed) + 0.04*curl;
    float fall = 0.5 + 0.5*cos(h*3.1 + t*2.3 + 1.2*s);
    float tip = smoothstep(7.27, 9.0, h);
    float spine = 0.76 + 0.07*s + 0.09*curl + 0.07*fall + 0.09*strike - 0.12*end;
    float d = spine - abs(x - lean) - tip*(1.21 + 0.16*sin(4.0*x+t));
    float side = sign(x);
    float lane = abs(x) - 0.59 - side*lean;
    float f = h*0.57 - t*0.29 + 0.22*side + 0.09*sin(h*1.6+seed);
    float u = fract(f);
    float tongue = lick(lane*2.5, u*1.45-0.31, 0.74 + 0.32*cos(t+side));
    d = max(d, tongue*0.44 - 0.64*tip);
    // A forked crown and two short jets thrown out by the impact.
    d = max(d, 0.39*lick((abs(x)-0.60-0.07*s)*2.9, (h-7.42)/(1.24+0.23*sin(t+side)), -0.48));
    d = max(d, 0.52*lick((x-0.075*s)*2.42, (h-7.33)/1.67, 0.46*sin(t)));
    d = max(d, 0.45*lick((abs(x)-0.55)*2.4, (h-0.14)/(0.62+0.18*s+0.3*strike), 1.05));
    float rim = 0.923 + 0.066*sin(7.0*v+side*3.0*s) - 0.07*tip;
    // Let the edges curl away from the bright core between successive licks.
    d -= 0.14*smoothstep(0.4,0.89,abs(x))*(0.5+0.5*sin(6.7*v+side*curl));
    d = min(d, min(9.0-h, rim-abs(x))*2.8);
    d = min(d, 4.0*h + 0.44 - 0.65*x*x);
    float heat = d + 0.08*curl + 0.16*fall + 0.09*sin(12.0*x + v*3.5 + 2.0*s);
    heat += strike*0.42 + 0.31*(1.0-smoothstep(0.0,0.6,h)) - 0.31*end;
    vec3 col = mix(vec3(0.69,0.095,0.105), vec3(1.0,0.23,0.055), smoothstep(0.0,0.13,d));
    col = mix(col, vec3(1.0,0.53,0.03), smoothstep(0.12,0.31,heat));
    col = mix(col, vec3(1.0,0.83,0.14), smoothstep(0.38,0.46,heat));
    col = mix(col, vec3(1.0,0.98,0.68), smoothstep(0.61,0.69,heat));
    col = mix(col, vec3(1.0,1.0,0.95), smoothstep(0.78,1.15,heat));
    float a = smoothstep(-0.055,0.016,d);
    float aura = (1.0-smoothstep(0.74,1.46,abs(x))) * smoothstep(-0.2,0.14,h)
      * (1.0-smoothstep(8.2,9.18,h)) * (0.39 + 0.36*strike);
    float spark = fract(h*0.66 - t*0.53 + 0.17*side) - 0.42;
    float drop = length(vec2(abs(x)-1.09-0.13*s, spark*5.1));
    float fleck = (1.0 - smoothstep(0.036,0.12,drop)) * smoothstep(0.1,0.7,h) * (1.0-tip);
    vec3 edge = mix(vec3(1.0,0.27,0.04),col,a);
    return vec4(mix(edge,vec3(1.0,0.85,0.24),fleck), max(max(a,aura),fleck));
  }

  vec4 forecast(vec2 p, vec3 state) {
    float x = p.x, h = p.y * 0.5 + 0.5;
    float u = state.x;
    float intensity = 0.5 + 0.5*cos(10.0*u + 13.0*u*u);
    float edge = smoothstep(0.67,0.93,abs(x));
    float fade = smoothstep(0.0,0.08,h)*(1.0-smoothstep(0.8,1.0,h));
    float alpha = fade*(0.11+0.27*u+0.06*intensity+edge*0.16)*(1.0-smoothstep(0.94,1.0,abs(x)));
    vec3 col = mix(vec3(1.0,0.49,0.025),vec3(0.98,0.14,0.03),edge);
    // Falling sparks with uneven tapered trails.
    for (int i=0; i<3; ++i) {
      float k = float(i);
      float a = h*(3.1+0.62*k) + u*(3.1+1.6*k+u) + state.y+k*0.7;
      float z = fract(a)-0.14;
      float dx = x + (k-1.0)*0.59 + 0.18*sin(floor(a)*43.0+k) + z*0.13;
      float d = length(vec2(dx,z*4.4));
      float tail = (1.0-smoothstep(0.0,0.5,z))*(1.0-smoothstep(0.01,0.12,abs(dx)))*step(0.0,z);
      float spark = max(1.0-smoothstep(0.09,0.145,d),tail);
      vec3 hot = mix(vec3(1.0,0.26,0.01),vec3(1.0,1.0,0.45),1.0-smoothstep(0.035,0.1,d));
      col = mix(col,hot,spark);
      alpha = max(alpha,spark*fade);
    }
    return vec4(col,alpha);
  }

  vec4 hearth(vec2 p, vec3 state) {
    float r = length(p);
    float u = state.x;
    vec3 c = mix(vec3(1.0,0.28,0.015), vec3(1.0,0.99,0.6), 1.0-smoothstep(0.28,0.84,r));
    c = mix(c,vec3(0.63,0.075,0.045),smoothstep(0.7,0.89,r));
    c = mix(c,vec3(1.0,0.65,0.04),smoothstep(0.9,0.98,r));
    return vec4(c, (1.0-smoothstep(0.91,1.0,r))*(0.86+0.14*u));
  }

  vec4 rush(vec2 p, vec3 state) {
    float dir = state.x, u = state.y;
    float x = p.x * dir, y = abs(p.y);
    float pulse = 0.5+0.5*cos(uClock*12.0+u*7.0);
    float f = fract(x*4.4-uClock*1.32-0.84*u*u);
    float stripe = abs(fract(f + y*0.31)-0.5);
    float shaft = max(abs(f-0.56+y*0.31)-0.08, y*0.4-0.157);
    float second = max(abs(f-0.36+y*0.31)-0.066, y*0.4-0.143);
    float d = min(shaft,second);
    float band = max(0.0,1.0-smoothstep(0.86,1.0,y));
    float a = (0.19 + 0.12*u + 0.085*pulse)*band;
    vec3 red = vec3(0.88,0.065,0.12), ink = vec3(0.29,0.046,0.115);
    vec3 c = mix(red,ink,smoothstep(0.46,0.86,y)*0.75);
    float rail = max(abs(y-0.925)-0.038,0.0);
    float border = 1.0-smoothstep(0.012,0.044,rail);
    float arrows = 1.0-smoothstep(0.013,0.031,d);
    vec3 gold = mix(vec3(1.0,0.38,0.015),vec3(1.0,0.97,0.52),0.57+0.4*pulse-y*0.61);
    vec3 line = mix(ink,mix(red,gold,step(0.22,stripe)),1.0-smoothstep(0.009,0.043,abs(y-0.925)));
    c = mix(c,line,border);
    c = mix(c,mix(ink,gold,1.0-smoothstep(-0.014,0.0,d)),arrows);
    a = max(a,max(border*0.94,arrows*0.95));
    return vec4(c,a*(1.0-smoothstep(0.96,1.0,abs(x))));
  }
`,K=0,ht=1,co=2,xt=3,Me=4,Rr=5,wf=6,Ir=7,bf=8,yf=9,vf=10,kf=11,As=144;let ts=dt.calm?.42:1;nn(s=>{ts=s.calm?.42:1});function Ot(s,t,e,i=0){return Math.floor(s*e+i)-Math.floor((s-t)*e+i)}const Be=kt.lite?320:700,Mi=20,lo=()=>{const s=new nc;return s.setAttribute("position",new pe(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),s.setIndex([0,1,2,0,2,3]),s},Je=(s,t)=>new Io(new Float32Array(s*t),t).setUsage(Hi);let Ti=1;function v(){return Ti=Math.imul(Ti,1664525)+1013904223>>>0,Ti/4294967296}class Mf{constructor(t,e){this.models=e;const i=this.geometry;i.setAttribute("iPlace",this.place),i.setAttribute("iTone",this.tone),i.setAttribute("iForm",this.form),i.instanceCount=0,this.mesh=new Ds(i,new Ee({uniforms:{uClock:this.clock},transparent:!0,depthWrite:!1,blending:sc,blendSrc:ec,blendDst:tc,vertexShader:`
        attribute vec4 iPlace; attribute vec4 iTone; attribute vec4 iForm; // angle, shape, add, stretch
        varying vec2 vP; varying vec4 vTone; varying vec2 vForm;
        void main() {
          vP = position.xy; vTone = iTone; vForm = iForm.yz;
          float c = cos(iForm.x), s = sin(iForm.x);
          vec2 q = position.xy * vec2(1.0 + iForm.w, 1.0) * iPlace.w;
          vec4 v = viewMatrix * vec4(iPlace.xyz, 1.0);
          v.xy += vec2(q.x * c - q.y * s, q.x * s + q.y * c);
          gl_Position = projectionMatrix * v;
        }`,fragmentShader:`
        uniform float uClock;
        varying vec2 vP; varying vec4 vTone; varying vec2 vForm;
        ${gf}
        void main() {
          if (vForm.x > 10.5) {
            float a = mod(atan(vP.x, vP.y) + 0.62832, 1.25664) - 0.62832;
            float d = dot(vec2(abs(sin(a)), cos(a)) * length(vP), vec2(2.42, 1.0));
            float opacity = vTone.a * (1.0 - smoothstep(0.87, 1.0, d));
            vec3 c = mix(vTone.rgb, vec3(1.0,0.52,0.06), smoothstep(0.55,0.85,d));
            gl_FragColor = vec4(c * opacity, opacity);
            return;
          }
          if (vForm.x > 7.5 || (vForm.x > 5.5 && vForm.x < 6.5)) {
            vec4 paint;
            if (vForm.x < 6.5) paint = jet(vP,vTone.rgb);
            else if (vForm.x < 8.5) paint = forecast(vP,vTone.rgb);
            else if (vForm.x < 9.5) paint = hearth(vP,vTone.rgb);
            else paint = rush(vP,vTone.rgb);
            float opacity = paint.a * vTone.a;
            gl_FragColor = vec4(paint.rgb * opacity,opacity);
            return;
          }
          float r = length(vP);
          float a; vec3 c = vTone.rgb;
          if (vForm.x < 0.5) { // puff: a little ball of powder, lit from the upper left
            a = smoothstep(1.0, 0.62, r);
            c *= 0.80 + 0.26 * smoothstep(-0.9, 0.7, dot(vP, vec2(-0.45, 0.9)));
          } else if (vForm.x < 1.5) { a = pow(max(0.0, 1.0 - r), 2.2);
          } else if (vForm.x < 2.5) { a = smoothstep(1.0, 0.92, r) * smoothstep(0.68, 0.86, r);
          } else if (vForm.x < 3.5) { a = smoothstep(1.0, 0.35, abs(vP.x) + abs(vP.y));
          } else if (vForm.x < 4.5) {
            float t = atan(vP.y, vP.x); float k = abs(cos(t * 3.0));
            a = smoothstep(1.0, 0.8, r) * smoothstep(0.72, 0.92, k + (0.25 - r) * 1.4);
          } else if (vForm.x < 5.5) {
            a = (1.0 - smoothstep(0.5, 1.0, abs(vP.y))) * (1.0 - smoothstep(0.72, 1.0, abs(vP.x)));
          } else {
            float arc = fract(atan(vP.y,vP.x) * 1.90986);
            a = smoothstep(0.91,0.96,r) * (1.0-smoothstep(0.985,1.0,r)) * step(0.16,arc);
          }
          a *= vTone.a;
          gl_FragColor = vec4(c * a, a * (1.0 - vForm.y));
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20,t.add(this.mesh);const n=lo();n.setAttribute("iPlace",this.trackPlace),n.setAttribute("iForm",this.trackForm),this.trackMesh=new Ds(n,new Ee({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,vertexShader:`
        attribute vec4 iPlace; attribute vec3 iForm; // x y angle z | length width strength
        varying vec2 vP; varying float vA;
        void main() {
          vP = position.xy; vA = iForm.z;
          float along = position.x * iForm.x;
          vec3 w = vec3(iPlace.x + cos(iPlace.z) * along, iPlace.y + sin(iPlace.z) * along + 0.03, iPlace.w - position.y * iForm.y);
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
        }`,fragmentShader:`
        varying vec2 vP; varying float vA;
        void main() {
          float a = smoothstep(1.0, 0.5, length(vP)) * vA;
          vec3 c = mix(vec3(0.60, 0.70, 0.92), vec3(0.93, 0.97, 1.0), smoothstep(-0.5, -0.95, vP.y));
          gl_FragColor = vec4(c, a);
        }`})),this.trackMesh.frustumCulled=!1,this.trackMesh.renderOrder=5,this.trackMesh.geometry.instanceCount=this.trackCap,t.add(this.trackMesh);const a=kt.lite?110:260,o=new Float32Array(a*3),r=new Float32Array(a*2);for(let h=0;h<a;h++){const l=h%5===0;o.set([(v()-.5)*30,(v()-.5)*18,l?3+v()*2:-4-v()*5],h*3),r.set([l?.1+v()*.07:.045+v()*.05,l?1.5+v():.7+v()*.6],h*2)}const c=new Ue;c.setAttribute("position",new pe(o,3)),c.setAttribute("aKind",new pe(r,2)),this.snow=new ic(c,new Ee({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uScale:{value:1},uTall:{value:9}},vertexShader:`
        uniform float uTime; uniform float uScale; uniform float uTall;
        attribute vec2 aKind; varying float vA;
        void main() {
          vec3 p = position;
          float h = uTall * 2.0;
          p.y = mod(p.y * uTall / 9.0 - uTime * aKind.y + uTall, h) - uTall;
          p.x += sin(uTime * 0.7 + position.y * 2.0) * 0.6 + uTime * 0.0;
          vA = position.z > 0.0 ? 0.55 : 0.8;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
          gl_PointSize = aKind.x * uScale;
        }`,fragmentShader:"varying float vA; void main() { float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(1.0, 1.0, 1.0, vA * smoothstep(1.0, 0.45, r)); }"})),this.snow.frustumCulled=!1,this.snow.renderOrder=30,t.add(this.snow)}p=new Float32Array(Be*Mi);next=0;fraction=.99;marks=0;place=Je(Be+As,4);tone=Je(Be+As,4);form=Je(Be+As,4);geometry=lo();clock={value:0};mesh;bits=new Float32Array(648);nextBit=0;trackCap=kt.lite?90:200;trackData=new Float32Array(this.trackCap*7);nextTrack=0;trackCount=0;moved=!1;trackPlace=Je(this.trackCap,4);trackForm=Je(this.trackCap,3);trackMesh;snow;mark(t,e,i,n,a,o,r,c,h,l=0,d=0,f=a){if(this.marks>=As)return;const p=this.marks++;this.place.setXYZW(p,e,i,n,a),this.tone.setXYZW(p,o,r,c,h),this.form.setXYZW(p,d,t,l,f/a-1)}emit(t,e,i,n,a,o,r,c,h,l,d,f,p,g=0,m=0,u=0,x=0,y=0){if(t!==co&&!(t===ht&&c>=1)&&(kt.lite||ts<1)){if(this.fraction+=ts*(kt.lite?.6:1),this.fraction<1)return;this.fraction--}const b=this.p,w=this.next*Mi;this.next=(this.next+1)%Be,b[w]=e,b[w+1]=i,b[w+2]=n,b[w+3]=a,b[w+4]=o,b[w+5]=0,b[w+6]=0,b[w+7]=r,b[w+8]=c,b[w+9]=h,b[w+10]=l,b[w+11]=d,b[w+12]=f,b[w+13]=p,b[w+14]=m,b[w+15]=u,b[w+16]=x,b[w+17]=y,b[w+18]=t,b[w+19]=g}spray(t,e,i){const{shape:n=K,count:a=6,speed:o=3,life:r=.4,size:c=.12,grow:h=.4,color:l=pt,alpha:d=.95,add:f=0,gravity:p=5,drag:g=2.5,dir:m=Math.PI/2,spread:u=Math.PI,z:x=.5,spin:y=0}=i;for(let b=0;b<a;b++){const w=m+(v()*2-1)*u,E=o*(.45+.75*v()),M=c*(.6+.8*v());this.emit(n,t+Math.cos(w)*c,e+Math.sin(w)*c,x+(v()-.5)*.7,Math.cos(w)*E,Math.sin(w)*E,r*(.65+.7*v()),M,M*h,l[0],l[1],l[2],d,f,p,g,n===xt?w:v()*6.28,y*(v()*2-1))}}ring(t,e,i,n,a,o=.9){this.emit(co,t,e,.6,0,0,n,i*.25,i,a[0],a[1],a[2],o)}frostRing(t,e,i){this.ring(t,e,i,.21,It,.64);const n=v()*Math.PI;for(let a=0;a<12;a++){const o=n+a*Math.PI/6,r=Math.cos(o)*i,c=Math.sin(o)*i;this.emit(K,t+r*.48,e+c*.48,.69,3.5*r,3.5*c,.25+.11*v(),.075,.14+v()*.1,.86,.96,1,.56,.16,-.45,3)}}glow(t,e,i,n,a,o=.8,r=.7){this.emit(ht,t,e,r,0,0,n,i,i*1.25,a[0],a[1],a[2],o,1)}chunks(t,e,i,n,a=0){const o=this.bits,r=Math.ceil(i*ts*(kt.lite?.5:1));for(let c=0;c<r;c++){const h=this.nextBit*9;this.nextBit=(this.nextBit+1)%72;const l=v()*Math.PI*1.2-.3,d=n*(.4+.8*v());o[h]=t+Math.cos(l)*.3,o[h+1]=e+Math.sin(l)*.3,o[h+2]=v()*1.2-.3,o[h+3]=Math.cos(l)*d+a,o[h+4]=Math.sin(l)*d+1.5,o[h+5]=.6+v()*.5,o[h+6]=v()*6,o[h+7]=(v()-.5)*16,o[h+8]=.5+v()*1.1}}track(t,e,i,n,a,o,r){const c=this.trackData,h=this.nextTrack;this.nextTrack=(h+1)%this.trackCap;const l=h*7;c[l+3]=a,c[l+4]=o,c[l+5]=r,c[l+6]=0,this.trackPlace.setXYZW(h,t,e,n,i),this.trackCount=Math.max(this.trackCount,h+1),this.moved=!0}clear(){this.fraction=.99,this.p.fill(0),this.bits.fill(0),this.trackData.fill(0),this.nextTrack=this.trackCount=0}frame(t,e,i,n){const a=this.p,o=this.place.array,r=this.tone.array,c=this.form.array;this.clock.value=e;let h=this.marks;this.marks=0;for(let g=0,m=0;g<Be;g++,m+=Mi){const u=a[m+7];if(u<=0)continue;const x=a[m+6]+=t;if(x>=u){a[m+7]=0;continue}const y=x/u,b=a[m+15],w=a[m+14],E=b?-Math.expm1(-b*t)/b:t,M=1-b*E;a[m]+=a[m+3]*E,a[m+1]+=a[m+4]*E-w*(b?(t-E)/b:t*t*.5),a[m+3]*=M,a[m+4]=a[m+4]*M-w*E,a[m+16]+=a[m+17]*t;const k=a[m+18],L=h*4,B=1-(1-y)*(1-y);o[L]=a[m],o[L+1]=a[m+1],o[L+2]=a[m+2],o[L+3]=a[m+8]+(a[m+9]-a[m+8])*B,r[L]=a[m+10],r[L+1]=a[m+11],r[L+2]=a[m+12],r[L+3]=a[m+13]*Math.min(1,(1-y)*(k===K?2.5:1.4)),c[L]=k===xt?Math.atan2(a[m+4],a[m+3]):a[m+16],c[L+1]=k,c[L+2]=a[m+19],c[L+3]=k===xt?2.6:0,h++}this.geometry.instanceCount=h,this.mesh.visible=h>0,h&&(Ze(this.place,h),Ze(this.tone,h),Ze(this.form,h));const l=this.bits;for(let g=0;g<l.length;g+=9)l[g+5]<=0||(l[g+5]-=t,!(l[g+5]<=0)&&(l[g+4]-=16*t,l[g]+=l[g+3]*t,l[g+1]+=(l[g+4]+8*t)*t,l[g+6]+=l[g+7]*t,ho.scale=D*l[g+8]*Math.min(1,l[g+5]*4),this.models.turned("snow.chunk",l[g],l[g+1],l[g+2],l[g+6]*.7,l[g+6],ho)));const d=this.trackData;let f=!1;for(let g=0,m=0;g<this.trackCount;g++,m+=7){const u=d[m+6]+=t;u<7&&(f=!0),this.trackForm.setXYZ(g,d[m+3],d[m+4],d[m+5]*Math.max(0,1-u/7))}f||(this.nextTrack=this.trackCount=0),this.trackMesh.geometry.instanceCount=this.trackCount,f&&(t||this.moved)&&Ze(this.trackForm,this.trackCount),this.moved&&Ze(this.trackPlace,this.trackCount),this.moved=!1,this.snow.geometry.setDrawRange(0,Math.round(this.snow.geometry.attributes.position.count*ts));const p=this.snow.material.uniforms;p.uTime.value=e,p.uScale.value=i,p.uTall.value=n}}const pt=[.95,.98,1],It=[.55,.84,1],zt=[1,.82,.3],zs=[1,.5,.14],Bs=[1,.36,.34],ho={scale:1};function Ze(s,t){s.clearUpdateRanges();const e=s.live??={start:0,count:0};e.count=t*s.itemSize,s.updateRanges.push(e),s.needsUpdate=!0}class Tf{ghost={x:0,y:0,px:0,py:0,vx:0,vy:0,facing:1,onGround:!1,hw:S.ballR,h:2*S.ballR};draw(t,e,i){const n=t.player;if(n.state!=="normal"||t.state!=="playing")return;const a=rn(t,n);if(!a)return;const o=t.input.down,r=this.ghost;r.x=r.px=A(a.px,a.x,i),r.y=r.py=A(a.py,a.y,i),r.onGround=a.onGround,r.vy=a.vy,nr(r,n.facing,o);const c=o?48:26;for(let h=1;h<=c;h++){const l=ar(t.stage,r,qo);if(l.wrapped||l.wall&&!o)break;if(h<6||(h-6)%4)continue;const d=r.y+S.ballR,f=1-.48*h/c;e.mark(K,r.x,d,.08,.146,.12,.1,.24,f),e.mark(K,r.x,d,.09,.096,1,o?.83:1,o?.22:1,f)}}}const Ei={speed:"potions.speed",power:"potions.power",range:"potions.range",candy:"potions.candy",giant:"potions.giant",ticket:"potions.ticket"};class Ef{constructor(t,e){this.models=t,this.fx=e}flights=Array.from({length:14},()=>({model:"",x:0,y:0,age:1}));next=0;pose={scale:D,flash:0};reset(){for(const t of this.flights)t.age=1}collect(t,e,i){if(!t||!Ei[t]||t==="ticket")return;const n=this.flights[this.next];this.next=(this.next+1)%this.flights.length,n.model=Ei[t],n.x=e,n.y=i,n.age=0}draw(t,e,i,n){const{pose:a,fx:o}=this;for(const c of t.loot){if(!c.alive)continue;const h=A(c.px,c.x,e),l=A(c.py,c.y,e),d=11-c.life,f=dt.calm?0:.21*(1-T(d,.09,.23))-.68*(1-T(d,0,.09));a.scale=D*(.78+.27*T(c.life,0,.28)+f),a.flash=(1-T(c.life,0,3))*(.29+.29*Math.sin(c.life*(30-3*c.life)));const p=c.onGround&&!dt.calm?T(d,.88,1.3)*(.08+.08*Math.sin(n*3+c.id)):0,g=Math.PI/2+Math.sin(n*1.8+c.id)*.5+Math.sin(d*9)*(1-T(d,0,1));this.models.get(Ei[c.kind]).add(h,l+p,.2,g,a);const m=(d+c.id*.17)%.8;if(m<.22){const u=Math.sin(Math.PI*m/.22),x=h+(c.id%2?-.24:.24),y=l+p+.65+m*.4;o.mark(ht,x,y,.64,.32,1,.82,.31,u,1),o.mark(xt,x,y,.66,.16,1,1,.87,u,.4,m,.046),o.mark(xt,x,y,.66,.12,1,1,.87,u,.4,m+Math.PI/2,.04)}}const r=t.player;for(const c of this.flights){if(c.age>=.1||(c.age+=i,c.age>=.1))continue;const h=T(c.age,0,.1),l=A(c.x,A(r.px,r.x,e),h),d=A(c.y,A(r.py,r.y,e)+(r.giantT>0?1.1:.7),h);a.scale=D*(1-h*.92),a.flash=h,this.models.get(c.model).add(l,d+.19*Math.sin(Math.PI*h),.25+1.8*h,Math.PI/2+h,a)}}}const Si={walker:"enemies.walker",spitter:"enemies.spitter",jumper:"enemies.jumper",bat:"enemies.bat",bombminion:"enemies.bomb"},Sf=[.4,1,.8],Af=[1,.4,.1],Ai={count:5,speed:2.4,size:.11,life:.33,spread:1.5},Ps=[1,1,1],Nr=.2;function Pf(s,t){const e=s.spawns[t-1];if(!e)return 0;const i=s.startX??0;let n=0;for(let a=0;a<s.spawns.length;a++){const o=s.spawns[a];(o.y-e.y||Math.abs(o.x-i)-Math.abs(e.x-i)||a-(t-1))<0&&n++}return Nr+Math.min(7,n)*.09}const Lf=S.ballR,I={scale:D,sx:D,sy:D,tilt:0,roll:0,phase:0,stride:0,flash:0,spin:0,open:0,tint:null},Ls={scale:D,flash:0},Pt={scale:D,spin:0,flash:0,phase:0,open:0};class _f{constructor(t,e){this.models=t,this.fx=e,this.items=new Ef(t,e);for(const i of[...Object.values(Si),"enemies.spring","enemies.wraith","snow.ball1","snow.ball2"])this.left[i]=t.facing(i,Math.PI)}memos=Array.from({length:24},()=>({id:0,yaw:0,spring:new ns,tilt:0,stride:0,beat:0,frozen:0,ground:!0,trackX:0,drop:0,bounces:0,wallT:1,hitAt:0,popT:1}));items;opening=0;tumbles=Array.from({length:14},()=>({kind:"walker",x:0,y:0,z:0,vx:0,vy:0,vz:0,turn:0,spin:0,life:0}));ghostYaw=0;nextTumble=0;left={};facing(t,e){return Math.cos(e)<0?this.left[t]:this.models.get(t)}reset(){this.opening=0,this.items.reset(),this.ghostYaw=0;for(const t of this.memos)t.id=0;for(const t of this.tumbles)t.life=0}tumble(t,e,i,n){const a=this.tumbles[this.nextTumble];this.nextTumble=(this.nextTumble+1)%this.tumbles.length,a.kind=t,a.x=e,a.y=i,a.z=.4,a.vx=n*(1.5+v()*3)+(v()-.5)*3,a.vy=8.5+v()*3.5,a.vz=3.4+v()*2,a.turn=v()*6,a.spin=(v()<.5?-1:1)*(7+v()*5),a.life=1.5}memo(t,e){let i=null;for(const a of this.memos){if(a.id===t.id)return a;a.id||(i??=a)}const n=i??this.memos[t.id%this.memos.length];return n.id=t.id,n.yaw=t.facing>0?.45:Math.PI-.45,n.spring.reset(),n.tilt=n.stride=0,n.beat=t.id,n.frozen=t.frost,n.ground=t.onGround,n.trackX=t.x,n.drop=t.minion?0:Pf(e,t.id),n.bounces=0,n.wallT=n.popT=1,n.hitAt=-1/0,n}draw(t,e,i,n,a,o=i){t.time>0&&(this.opening+=o);for(const r of this.memos){if(!r.id)continue;let c=!1;for(const h of t.enemies)if(h.id===r.id){c=!0;break}c||(r.id=0)}for(const r of t.enemies){if(r.state==="carried"){this.carried(r,t,e);continue}if(r.state==="dead")continue;const c=this.memo(r,t.stage);r.frost&&t.time-r.hitT>c.hitAt+.001?(c.hitAt=t.time-r.hitT,c.popT=r.hitT):c.popT+=o,r.state==="active"?this.critter(r,c,t,e,i,n):this.snowball(r,c,e,i,n,o)}if(this.shots(t.shots,e,i,n,a),this.items.draw(t,e,o,n),this.flying(i),t.wraith.active){const r=t.wraith,c=r.px+(r.x-r.px)*e,h=r.py+(r.y-r.py)*e;I.scale=I.sx=D,I.sy=D*(1+.046*Math.sin(n*5)),I.tilt=.09*Math.sin(n*3),I.roll=I.phase=I.stride=I.flash=I.spin=0,I.open=Math.sin(n*4-.6)*.6;const l=t.player.x>r.x?.5:Math.PI-.5,d=this.ghostYaw=A(this.ghostYaw,l,ut(i,12));this.facing("enemies.wraith",d).add(c,h,.5,d,I),a.hold(c,h+.6,.9,Sf,1.1,3),i>0&&v()<i*16&&this.fx.emit(ht,c+(v()-.5)*.8,h+v(),.2,0,.5,.7,.16,.04,.5,1,.85,.7,1)}}critter(t,e,i,n,a,o){const{fx:r}=this,c=A(t.px,t.x,n),h=A(t.py,t.y,n);let l=h;if(e.drop>0)if(t.frost||t.act==="windup")e.drop=0;else if(this.opening<e.drop){const Q=$(1-(e.drop-this.opening)/Nr);l+=1.5*(1-Q*Q)}else e.drop=0,e.spring.velocity+=5,r.spray(c,l+.04,Ai),e.ground=t.onGround;const d=t.kind==="bat",f=t.kind==="jumper",p=e.drop?1.75*T(l-h,0,1.1):0,g=t.onGround?Cr(i.stage,c,h):0,m=d?.82:f?.58:.43;e.yaw=A(e.yaw,t.facing>0?m:Math.PI-m,ut(a,17));const u=t.actLen>0?$(1-t.actT/t.actLen):0,x=t.act==="windup"&&(t.kind!=="bombminion"||t.fuse>=0),y=x?T(u,0,.74):0,b=t.act==="attack",w=t.act==="recover",E=Math.abs(t.vx),M=t.frost/2;a>0&&(!e.drop&&t.onGround&&!e.ground&&(e.spring.velocity+=f?5.4:3.7,r.spray(c,l+.04,Ai)),e.frozen&&t.frost<e.frozen&&(e.spring.velocity-=e.frozen===3?5:2),e.frozen=t.frost,e.ground=t.onGround);const k=Math.sin(o*38+t.id),L=.5+.5*Math.cos(u*(10+10*u));let B=e.spring.step(a,0,12,19),N=0,Y=t.onGround&&E>.1?$(.55+E/7):0;const R=t.walked-(t.onGround?Math.abs(t.x-t.px)*(1-n):0);I.phase=R*7.4,I.roll=0,I.spin=I.open=0,I.flash=x?.06+.22*L:0;const F=x?T(u,.91,1):0;if(x&&(B=.15*y-.26*F),b&&(B-=.11*(1-T(t.actLen-t.actT,.025,.16))),t.kind==="walker"){const Q=x&&t.actLen<.43,nt=w?Math.sin(Math.PI*T(u,0,.54)):0,_=b&&t.onGround;N=x?(Q?.19:.095-.27*T(u,.66,1))*y:_?-.17:nt*.19+$(t.vy*.016,-.16,.17),B+=.09*nt,I.open=b?1:y*.84+(w?.8*(1-T(u,0,.48)):.11+.08*Math.sin(o*3+t.id)),_&&a>0&&v()<a*26&&r.emit(K,c-t.facing*.32,l+.08,.22,-t.facing*2,v()*2,.35,.1,.025,.88,.96,1,.9,0,7)}else if(t.kind==="spitter"){Y=0;const Q=Math.sin(R*7.2),nt=x?T(u,.08,.88):b?1-.78*T(u,.1,1):w?.22*(1-T(u,0,.45)):0;I.open=A(.066+.05*Math.sin(o*4+t.id),1,nt),B+=x?0:b?.12*T(u,.24,1):w?.12*(1-T(u,0,.46)):.089*Q,N=x?.095*Math.sin(u*Math.PI):b?.09*Math.sin(u*Math.PI):0,x&&(r.mark(ht,c+t.facing*.37,l+.42,.59,.16+nt*.47,1,.42,.06,nt,1),a>0&&v()<a*23*nt&&r.emit(ht,c+t.facing*.5,l+.52,.6,-t.facing,.6,.23,.11,.03,1,.55,.07,.9,1))}else if(t.kind==="bombminion"){if(e.beat+=a*(x?1.2:5.7)*(1-.72*M),I.spin=e.beat,t.fuse>=0){const Q=.5+.5*Math.cos(16*u+18*u*u);I.open=.68+.32*Q,I.flash=.08+.48*Q,r.mark(Ir,c,l+t.h/2,.46,1.6,1,.25+.4*Q,.04,.6+.36*u,0,u);const nt=c+Math.cos(e.yaw)*.27,_=l+1.11*(1-B);r.mark(ht,nt,_,.66,.34+.27*Q,1,.43,.04,1,1);for(let V=Ot(o,a,38);V>0;V--)r.emit(xt,nt,_,.35,(v()-.5)*3,1+v()*2,.24,.046,.01,1,.68,.08,1,.3,8)}}else if(d){e.beat+=a*(x?21+10*u:w?19:13)*(1-M*.5);const Q=b?1:x?T(u,.55,1):w?1-T(u,0,.18):0;I.spin=A(Math.sin(e.beat)*.85,1.05+.065*Math.sin(e.beat*2),Q),N=b?$(t.vy*.075,-.55,.4):x?-y*.21:$(t.vy*.043,-.15,.19),!x&&!b&&(B+=.025*Math.sin(e.beat))}if(e.stride=A(e.stride,Y,ut(a,25)),e.tilt=A(e.tilt,N,ut(a,26)),I.tilt=e.tilt+g*Math.cos(e.yaw)+k*(.024*y+.012*M),I.stride=e.stride,B=$(B,-.17,.22),I.scale=I.sx=D*(1+B*.47),I.sy=D*(1-B),t.angry){const Q=.5+.5*Math.cos(o*4*Math.PI);Ps[0]=1+2.6*Q,Ps[1]=Ps[2]=1-.94*Q,I.tint=Ps}let it=l;if(f){const Q=$(t.vy*.031,-.23,.39),nt=$(1-B*1.78-.32*y*(1-F)+(t.onGround?A(.07*Math.sin(o*6+t.id),.38,F):Q),.36,1.4),_=I.sx,V=I.sy;I.tilt=I.stride=0,I.sy=D*nt,I.sx=I.scale=D,this.facing("enemies.spring",e.yaw).add(c,l,p,e.yaw,I),I.sy=V,I.sx=I.scale=_,it+=13.6*D*nt,I.phase=Math.PI/2,I.stride=.055*(1+Math.sin(o*8))+y*.11}const q=d||f?60*I.sy:0,yt=Math.sin(I.tilt)*q;this.facing(Si[t.kind],e.yaw).add(c+Math.cos(e.yaw)*yt,it-Math.cos(I.tilt)*q,p+(d?.15:0)+Math.sin(e.yaw)*yt,e.yaw,I),I.tint=null,t.frost>=1&&this.frost(t,c,it,e.yaw,o,a,e.popT),t.angry&&a>0&&v()<a*6&&r.emit(K,c,l+os[t.kind][1],.3,v()-.5,1.4,.5,.09,.16,1,.63,.57,.7)}frost(t,e,i,n,a,o,r){const c=t.frost>=2,h=1+.15*(1-T(r,0,.12)),l=1+.025*(1-T(t.frostT,0,.8))*(1+Math.sin(a*31));I.stride=I.flash=I.open=I.spin=0;const d=I.sx*h*l;I.sx=d*(t.kind==="spitter"?1.22:t.kind==="bat"?.85:t.kind==="jumper"?1.02:1.05),I.scale=d*(t.kind==="jumper"?1.28:t.kind==="bat"?.88:1.04),I.sy*=h*l*(t.kind==="jumper"?.775:t.kind==="bat"?.74:t.kind==="spitter"?1.08:1),this.facing(c?"snow.ball2":"snow.ball1",n).add(e,i,t.kind==="bat"?.15:0,n,I),o>0&&v()<o*6*t.frost&&this.fx.emit(K,e+(v()-.5)*t.hw*2,i+v()*.85,.6,v()*.4-.2,-.35,1,.07,.2,.86,.95,1,.35)}snowball(t,e,i,n,a,o){const{models:r,fx:c}=this,h=t.px+(t.x-t.px)*i,l=A(t.py,t.y,i);n&&t.onGround&&!e.ground&&(e.spring.velocity+=2,c.spray(h,l+.06,Ai)),n&&(e.ground=t.onGround,e.frozen=3);const d=.15*(1-T(e.popT,0,.12));Ls.scale=D*(1+d+e.spring.step(n,0,17,25)*.5),e.wallT=t.bounces>e.bounces?0:e.wallT+o,e.bounces=t.bounces;const f=l+Lf,p=t.pspin+(t.spin-t.pspin)*i;let g=0;if(Ls.flash=0,t.state==="ball"&&t.frostT<S.ballShake){const M=1-t.frostT/S.ballShake;g=Math.sin(M*(39+19.5*M))*(.06+.12*M),Ls.flash=M>.5?.14+.14*Math.sin(a*40):0,n>0&&v()<n*18*M&&c.emit(K,h+v()-.5,f,.6,v()-.5,1.4,.35,.08,.02,.86,.95,1,.8,0,6)}const m=1-T(e.wallT,0,.1);if(r.turned("snow.ball3",h,f,.06,0,-p+g,Ls,60,1-.2*m,1+.09*m),t.state==="ball"&&n>0&&v()<n*3&&c.emit(K,h+(v()-.5)*1.2,f-.2,.7,0,-.2,1.1,.1,.26,.86,.95,1,.28),t.state!=="rolling")return;const u=-Math.sign(t.vx),x=$((Math.abs(t.vx)-S.rollMin)/(S.rollMax-S.rollMin)),y=Math.atan((t.y-t.py)/(t.x-t.px||1)),b=Math.cos(y),w=Math.sin(y),E=dt.calm?1:kt.lite?2:3;for(let M=0;M<E;M++){const k=M===0?.1:M===1?-.28:.41,L=.47+x*.39-M*.075+.08*Math.sin(a*32+M*2),B=u*(.42+L),N=h+B*b-k*w,Y=f+B*w+k*b,R=.042-M*.006;c.mark(Rr,N,Y,-.13,R*1.75,.28,.64,1,.42,0,y,L),c.mark(xt,N,Y,-.12,R,.93,.99,1,.96,.24,y,L*1.1)}if(t.onGround){if(n&&Math.abs(h-e.trackX)>.22)if(Math.abs(h-e.trackX)<.85)for(;Math.abs(h-e.trackX)>=.22;)e.trackX+=Math.sign(h-e.trackX)*.22,c.track(e.trackX,l+(e.trackX-h)*Math.tan(y),.06,y,.21,.21+.26*x,.42+.32*x);else e.trackX=h;for(let M=Ot(a,n,48);M>0;M--)c.emit(K,h+u*(.36+v()*.24),l+.1,.4+v()*.4,u*(1+v()*2.4),1+v()*2.6,.37,.095+v()*.07,.05,pt[0],pt[1],pt[2],.95,0,7,1.5)}for(let M=Ot(a,n,28);M>0;M--)c.emit(K,h+u*(.3+v()*.5),f+(v()-.5)*1.1,-.2,u*1.2,.2,.5,.2,.06,.88,.95,1,.5,0,0,2)}carried(t,e,i){let n;for(const l of e.enemies)if(l.id===t.ballId){n=l;break}if(!n)return;const a=A(n.pspin,n.spin,i),o=2.4*t.slot+.4-a,r=A(t.px,t.x,i)+Math.cos(o)*.231,c=A(t.py,t.y,i)+Math.sin(o)*.231,h=n.load>2?.55:.69;this.floating(t.kind,r,c,.44+.04*(t.slot%2),o-Math.PI/2,D*h,0)}floating(t,e,i,n,a,o,r){Pt.scale=o,Pt.flash=r,Pt.open=t==="bombminion"?0:.8,Pt.spin=.5;const c=t==="bat"||t==="jumper";this.models.turned(Si[t],e,i,n,.7,a,Pt,(c?60:0)+15)}flying(t){for(const e of this.tumbles)e.life<=0||(e.life-=t,!(e.life<=0)&&(e.vy-=21*t,e.x+=e.vx*t,e.y+=(e.vy+t*10.5)*t,e.z+=e.vz*t,e.turn+=e.spin*t,this.floating(e.kind,e.x,e.y,e.z,e.turn,D*Math.min(1,e.life*5),0),t>0&&v()<t*20&&this.fx.emit(K,e.x,e.y,e.z-.2,0,0,.45,.14,.04,pt[0],pt[1],pt[2],.8)))}shots(t,e,i,n,a){const{models:o,fx:r}=this;for(const c of t){if(!c.alive)continue;const h=c.px+(c.x-c.px)*e,l=c.py+(c.y-c.py)*e+c.h/2;if(Pt.flash=0,Pt.open=1,Pt.spin=0,c.kind==="snow"){Pt.scale=D*(c.power>1?1.19:1.05),o.turned("snow.shot",h,l,.15,0,-n*14*Math.sign(c.vx),Pt);for(let d=Ot(n,i,55);d>0;d--)r.emit(K,h,l,.1,c.vx*.12,0,.26,.12,.03,pt[0],pt[1],pt[2],.85)}else if(c.kind==="boulder"){Pt.scale=D,o.turned("snow.boulder",h,l,.3,0,-n*6*Math.sign(c.vx),Pt);for(let d=Ot(n,i,40);d>0;d--)r.emit(K,h,l,0,0,0,.5,.2,.06,pt[0],pt[1],pt[2],.7)}else{const d=c.kind==="fireball"?1.17:1;Pt.open=0,Pt.scale=D*d*(1+.08*Math.sin(n*38)),o.turned("snow.ember",h,l,.2,0,Math.atan2(c.vy,c.vx)+Math.sin(n*21)*.08,Pt),a.hold(h,l-.3,2,Af,.5,2.4),r.mark(ht,h,l,-.5,.8*d,1,.4,.08,.3,1);for(let f=Ot(n,i,50);f>0;f--){const p=v();r.emit(K,h,l+(v()-.5)*.2,0,-c.vx*.1+(v()-.5)*.8,.3+v()*1.2,.15,.114*d,.015,1,.24+p*.42,.06,.95)}}}}}function Cf(s){const t=new Ue;for(const[i,n]of Object.entries(s.attributes)){if(i==="aColor"||i==="aMat"){t.setAttribute(i,n);continue}const a=n.array.slice(),o=a instanceof Float32Array?-1/0:a instanceof Int8Array?-127:-32767;for(let r=2;r<a.length;r+=n.itemSize)a[r]=-Math.max(o,a[r]);i==="aPivot"&&Rf(a,n.itemSize,s.attributes.aMat),t.setAttribute(i,new pe(a,n.itemSize,n.normalized))}const e=s.index.array.slice();for(let i=0;i<e.length;i+=3){const n=e[i+1];e[i+1]=e[i+2],e[i+2]=n}return t.setIndex(new pe(e,1)),t.userData=s.userData,t.computeBoundingSphere(),t}function Rf(s,t,e){for(let i=0;i<e.count;i++)Math.round(e.normalized?e.array[i*e.itemSize]:e.getX(i))===af.SPIN_X&&(s[i*t+3]*=-1)}class If{sent=new Map;add(t){const{anim:e,more:i}=t;this.sent.set(t,[t.mesh.instanceMatrix,t.mesh.instanceColor,e,i].map(n=>({attr:n,copy:new Float32Array(n.array.length),length:0,version:n.version})))}remove(t){this.sent.delete(t)}trim(t){const e=t.mesh.visible?t.mesh.count:0;if(e)for(const i of this.sent.get(t)){const n=i.attr.array,a=e*i.attr.itemSize;let o=a<=i.length;for(let r=0;o&&r<a;r++)o=n[r]===i.copy[r];if(o){i.attr.version=i.version;continue}for(let r=0;r<a;r++)i.copy[r]=n[r];i.length=a,i.version=i.attr.version}}forget(){for(const t of this.sent.values())for(const e of t)e.length=0}}function fo(s,t,e){s.uniforms.uBones=t,s.uniforms.uSide=e;const i=s.vertexShader.replace("m = m * instanceMatrix;",`
      if (uSide == 0.0) m = m * instanceMatrix;
      else {
        float z = aPivot.z * uSide;
        int joint = z == 0.0 ? 0 : (abs(z) > 320.0 ? 1 : 3) + (z < 0.0 ? 1 : 0);
        m = uBones[joint];
      }`).replaceAll("iMore.w","(uSide == 0.0 || aPivot.z == 0.0 ? iMore.w : 0.0)");s.vertexShader=`uniform mat4 uBones[5]; uniform float uSide;
`+i}function po(s=!1){const t={value:0},e={value:s?1:0},i={value:new Float32Array(80)},n=Pr(),a=Lr({color:2760758});for(const c of[n,a])fo(c,i,e),c.uniforms.uFront=t,c.uniforms.uHero={value:s?1.45:0},c.vertexShader=`#define main poseMesh
${c.vertexShader}
#undef main
uniform float uFront;
uniform float uHero;
void main() {
  poseMesh();
  float y = (instanceMatrix * vec4(position, 1.0)).y;
  float lift = uHero + uFront * smoothstep(-4.65, -3.65, y);
  gl_Position.z += projectionMatrix[3].z * lift / (gl_Position.w - lift);
}`;let o;function r(c){const h=c.meshes[1];o||(o=h.customDepthMaterial.clone(),o.uniforms.uTime=Et.uTime,fo(o,i,e)),h.customDepthMaterial=o}return{lit:n,ink:a,front:t,bones:i,side:e,bindShadow:r}}const cs=60,uo={hero:5,enemies:20,snow:24,potions:14,yeti:2,dragon:3},mo="~",Qe={x:0,y:0,z:0,w:1};class Nf{constructor(t){this.scene=t}batches=new Map;live=[];uploads=new If;fixed=[];lit=Pr();ink=Lr({color:2760758});hero=po(!0);boss=po();install(t){const e=[];for(const i of t)for(const[n,a]of Object.entries(i)){const[o,r]=n.split("."),c=!uo[o],h=c?r==="mid"?40:16:r==="chunk"?72:uo[o],l=!c||["left","mid","right","lamp"].includes(r),d=r==="chunk"||r==="shot",f=o==="yeti"||o==="dragon",p=o==="hero"?this.hero.lit:f?this.boss.lit:this.lit,g=o==="hero"?this.hero.ink:f?this.boss.ink:this.ink,m={cap:h,outline:d&&kt.lite?null:g,shadow:l},u=(x,y)=>{const b=new ln(this.scene,y,p,m);o==="hero"?this.batches.set(x,b):this.register(x,b,c),e.push(b)};u(n,a),(o==="hero"||o==="enemies"||r==="ball1"||r==="ball2")&&u(n+mo,Cf(a))}return e}register(t,e,i=!1){this.batches.set(t,e);for(const n of e.meshes)n.matrixWorldAutoUpdate=!1;(i?this.fixed:this.live).push(e),i||this.uploads.add(e)}replaceHero(t,e){for(const[i,n]of this.batches)if(n===t){for(const a of n.meshes)a.removeFromParent();this.batches.delete(i),e.forEach((a,o)=>{this.hero.bindShadow(a),this.register(i+"."+o,a)});return}}remove(t){const e=[];for(const[i,n]of this.batches)if(i.startsWith(t+".")){this.batches.delete(i),this.uploads.remove(n);const a=this.fixed.includes(n)?this.fixed:this.live;a.splice(a.indexOf(n),1);for(const o of n.meshes)o.removeFromParent();e.push(n)}return e}all(){return[...this.fixed,...this.live]}get(t){const e=this.batches.get(t);if(!e)throw new Error(`no model ${t}; have ${[...this.batches.keys()].join(", ")}`);return e}facing(t,e){return this.get(Math.cos(e)<0?t+mo:t)}has(t){return this.batches.has(t)}begin(){for(const t of this.live)t.begin()}end(){for(const t of this.live)!t.count&&!t.mesh.visible||(t.end(),t.count&&this.uploads.trim(t))}resend(){this.uploads.forget()}beginStage(){for(const t of this.fixed)t.begin()}endStage(){for(const t of this.fixed)t.end()}turned(t,e,i,n,a,o,r,c=cs,h=1,l=1){const d=r.scale??D,f=Math.cos(o/2),p=Math.sin(o/2),g=Math.cos(-a/2),m=Math.sin(-a/2);Qe.x=-p*m,Qe.y=f*m,Qe.z=p*g,Qe.w=f*g;const u=c*d,x=this.get(t),y=x.count;if(x.addTurned(e+Math.sin(o)*u*h,i-Math.cos(o)*u*l,n,Qe,r),x.count!==y&&(h!==1||l!==1)){const b=x.mesh.instanceMatrix.array;for(let w=y*16;w<y*16+12;w+=4)b[w]*=h,b[w+1]*=l}}}const zf={count:24,shape:xt,speed:9,color:zt,size:.12,life:.37,gravity:8,add:.42},Bf={count:10,shape:xt,speed:6,color:zt,size:.09,life:.23,gravity:4,add:.52,z:2.35},Pi=[0,.19,.38,.58,.82],Of={count:29,speed:7.4,spread:1.55,size:.2,life:.5,gravity:11},be={scale:1,tilt:0};function Df(s){const t=s.get("forge.decor1"),e=t.mesh,i=e.geometry,n=i.getAttribute("position"),a=i.index.array,o=new Ue;for(const l in i.attributes)o.setAttribute(l,i.attributes[l]);const r=[];let c=0,h=0;for(let l=0;l<a.length;l+=3){const d=a[l],f=a[l+1],p=a[l+2];Math.min(n.getY(d),n.getY(f),n.getY(p))<68||Math.max(n.getZ(d),n.getZ(f),n.getZ(p))<-.1||(r.push(d,f,p),l<i.userData.skip&&(c+=3),l<i.userData.inkCount&&(h+=3))}return o.setIndex(r),o.userData={skip:c,inkCount:h},new ln(e.parent,o,e.material,{cap:7,outline:t.meshes[1].material,shadow:!0})}class Gf{constructor(t){this.fx=t}wheels;time=0;impact=!1;x=0;y=0;bounce=0;crush=0;fall=0;after=0;startX=0;startY=0;landing=0;duration=0;beat=0;prepare(t){this.wheels=t.has("dragon.body")?Df(t):void 0,this.wheels&&t.register("dragon.wheels",this.wheels)}reset(){this.beat=0,this.time=this.fall=this.after=this.bounce=this.crush=0,this.impact=!1}step(t,e,i,n){const a=t.kind==="dragon";if(!this.time){this.startX=e,this.startY=i,this.landing=e+(a?t.facing*.21:0);const f=Math.max(0,i-W);this.duration=a?.24+Math.sqrt((f+.42)/16):.72+f*.032}const o=this.time,r=this.time+=n,c=$((r-.21)/(this.duration-.21));this.after=r-this.duration,this.impact=this.after>=0&&o<this.duration;const h=$(this.after/.3);this.bounce=4*h*(1-h),this.crush=Math.sin(Math.PI*$(this.after/.14)),this.fall=c*c,this.x=A(this.startX,this.landing,T(c)),this.y=A(this.startY,W,this.fall)+this.bounce*(a?.22:.14),a&&(this.y+=.21*T(r,0,.23)*(1-this.fall));const l=this.fx;for(;n>0&&this.beat<Pi.length&&r>=Pi[this.beat];){const f=this.beat++,p=f===Pi.length-1,g=f%2?-1:1,m=this.x+(p?0:g*(.5+.12*f)),u=this.y+(p?.84:1.52+.57*g),x=p?2.35:1.12+.095*f;l.glow(m,u,x,.18,a?zs:It,.94,2.38),l.ring(m,u,x,p?.33:.21,a?zt:It,.78),l.spray(m,u,p?zf:Bf)}if(this.impact){l.spray(this.x,W+.15,Of),l.chunks(this.x,W+.15,a?9:22,5.2);for(let f=0;f<22;f++){const p=f%2?1:-1;l.emit(K,this.x+p*(.6+v()*.6),W+.14,.68,p*(4+v()*7),.4+v()*2,.37+v()*.25,.14,.43,.85,.95,1,.92,0,4,3.3)}}if(!a||(this.parts(),this.after>=0))return;const d=Math.sin(r*42)>0?1:.22;l.mark(ht,this.x,this.y+1.36,3.96,1.26,1,.46,.04,d,1);for(let f=Ot(r,n,51);f>0;f--)l.emit(xt,this.x,this.y+1.24,3.95,v()*11-5,2+v()*6,.31,.09,.01,1,.64,.07,d,.3,8);for(let f=Ot(r,n,48);f>0;f--)l.emit(K,this.x+(v()-.5)*.72,this.y+2.25,.16,v()*1.6-.8,1.4+v(),.51,.21,.34+v()*.21,.33,.28,.36,.54,0,-2)}parts(){const t=this.wheels,e=this.after;if(e>=0&&this.time<1.59)for(let i=0;i<7;i++){const n=i%2?-1:1,a=(.14+i*.07%.2)*(1-T(this.time,1.38,1.59)),o=4.1+i*2.9%5,r=(o+Math.sqrt(o*o+32))/32,c=e<r?.5+e*(o-16*e):Math.max(0,(e-r)*(o*.36-16*(e-r))),h=this.landing+n*(.28+e*(3.3+i*1.52%4.1)),l=Math.sin(e*8+i)*.75;be.scale=a/24,be.tilt=i-n*e*14;const d=93*be.scale;t.add(h+Math.cos(l)*Math.sin(be.tilt)*d,W+c+a-Math.cos(be.tilt)*d,1.04+Math.sin(l)*Math.sin(be.tilt)*d,l,be)}}}const xo=[1,.5,.15],go={scale:D,sx:D*.82,sy:D,tilt:-.06};function Hf(s,t,e,i,n,a,o){for(const c of s.hazards){if(!c.alive)continue;const h=A(c.px,c.x,t);if(c.kind==="wave"){const l=Math.sign(c.vx);go.sy=D*(.94+.035*Math.sin(i*27)),a.get("snow.wave").add(h,c.y,.35,l>0?.18:Math.PI-.18,go);for(let d=Ot(i,e,41);d>0;d--)o.emit(K,h-l*.22,c.y+.06,v()*.5,-l*v()*2,1+v()*2,.35,.11,.03,.89,.97,1,.9,0,8)}else{const l=c.id*1.713,d=1-c.warn/.9,f=.5+.5*Math.cos(d*(10+13*d)),p=.5-c.life,g=1-T(p,.02,.14),m=c.warn>0?.31+d*.53+f*.2:1.1+g;if(n.hold(h,c.y+.42,.9,xo,1.7*m,2.7),o.mark(ht,h,c.y+.1,.84,.86+m*.58,1,.36,.015,m,1),o.mark(yf,h,c.y+.12,.85,.105+.064*m,d,0,0,1,0,0,.6),c.warn>0){o.mark(bf,h,c.y+4.5,.12,4.5,d,l,0,1,0,0,.6);continue}o.mark(wf,h,c.y+4.5,.19,4.75,p,l,0,1,0,0,.888),n.hold(h,c.y+3,1.6,xo,1.7,4);for(let u=Ot(i,e,57,l);u>0;u--){const x=v()<.5?-1:1,y=v()<.55;o.emit(xt,h+x*.41,c.y+(y?.22:v()*8.5),.71,x*(y?1+v()*1.8:v()),1+v()*4,.24,.068,.017,1,.68,.1,1,.15,6)}for(let u=Ot(i,e,45,l);u>0;u--){const x=v()<.5?-1:1,y=c.life<.1;o.emit(K,h+x*.39,c.y+.13,.84,x*(1.7+g*3.8),v()*2,y?.5:.29,.12+.15*g,y?.36:.16,.98,.96,1,.84,0,y?-2:1.9,3.3),g>0&&o.emit(xt,h,c.y+.14,.91,x*(2.5+v()*3),1+v()*4,.24,.12,.015,1,.67,.1,1,.24,14,3),y&&o.emit(K,h+v()-.5,c.y+v()*8,.37,x*.2,2,.44,.21,.42,.74,.69,.73,.72)}}}const r=s.boss;if(r?.alive){if(r.act==="leap_windup"||r.act==="leap"){const c=r.act==="leap"?1:1-r.actT/r.actLen;o.mark(Ir,r.aimX,W+.19,.86,1.25,.18,.68,1,1,0,-i*2),o.mark(Rr,r.aimX,W+.14,.84,.085,.16,.46,1,.95,0,0,1.3),o.mark(ht,r.aimX,W+.11,.8,1.42,.3,.8,1,c*.82,1)}if(r.act==="dive_windup"){const c=T(1-r.actT/r.actLen),h=Math.sign(r.aimX),l=r.aimY+r.h/2;o.mark(vf,0,l,.01,r.h/2-.2,h,c,0,1,0,0,7.52)}}}const Ff=[1,.48,.14],wo={count:15,speed:3,life:.4,spread:1.54,size:.14},bo={scale:D},C={scale:D,sx:D,sy:D,tilt:0,roll:0,phase:0,stride:0,flash:0,spin:0,open:0,tint:null};class jf{constructor(t,e){this.models=t,this.fx=e,this.front=t.boss.front,this.ko=new Gf(e)}arrival=!1;entryT=0;hitT=1;phaseT=1;yaw=.6;squash=0;spring=new ns;tilt=0;load=0;stride=0;flap=0;tail=0;iris=0;landed=!1;crownYaw=0;armL=0;armR=0;jaw=0;neck=0;core=0;walk=0;crownT=-1;crownX=0;crownY=0;front;ko;reset(){this.arrival=!1,this.entryT=0,this.hitT=this.phaseT=1,this.spring.reset(),this.landed=!1,this.tilt=this.load=this.stride=this.flap=this.tail=this.iris=0,this.squash=this.armL=this.armR=this.jaw=this.neck=this.core=this.walk=0,this.ko.reset(),this.crownT=-1,this.yaw=.6}kick(t){this.spring.velocity+=t}hit(){this.hitT=0}phase(){this.phaseT=0}loseCrown(t,e){this.crownT=0,this.crownYaw=this.yaw;const i=110*D*(1-this.squash-this.load);this.crownX=t-Math.cos(this.yaw)*Math.sin(this.tilt)*i,this.crownY=e+Math.cos(this.tilt)*i}draw(t,e,i,n,a){Hf(t,e,i,n,a,this.models,this.fx);const o=t.boss;if(this.arrival=!1,!o)return;let r=A(o.px,o.x,e),c=A(o.py,o.y,e);if(o.act==="enter"&&this.entryT<.42){t.time>0&&(this.entryT+=i);const p=$(this.entryT/.42);c+=(o.kind==="yeti"?2.8:1.9)*(1-p*p),p===1&&(this.arrival=!0,this.kick(5.6),this.fx.spray(r,c+.06,wo),this.fx.ring(r,c+.3,2.45,.31,It,.62))}this.hitT+=i;const h=1-T(this.hitT,.022,.09),l=this.phaseT+=i,d=l<.6?Math.sin(l*Math.PI*6/.6)*(1-T(l,0,.6)):0;l-i<.22&&l>=.22&&this.fx.ring(r,c+1.8,3,.37,Bs,.54),this.squash=$(this.spring.step(i,0,11,16)+.15*h+.085*d,-.16,.18),o.alive||(this.ko.step(o,r,c,i),r=this.ko.x,c=this.ko.y),this.front.value=o.alive?o.kind==="yeti"&&o.act==="leap"&&o.phase>1?3.1*T(c,-5.4,-4.1):0:3.7*T(this.ko.time,.08,.34);const f=o.actLen>0?$(1-o.actT/o.actLen):0;C.flash=1.6*h,o.act.endsWith("_windup")&&(C.flash=Math.max(C.flash,.12+.12*Math.sin(n*26))),o.act==="roar"&&(C.flash=Math.max(C.flash,.2+.2*Math.sin(n*40))),o.kind==="yeti"?this.yeti(o,r,c,f,i,n):this.dragon(o,r,c,f,i,n,a)}yeti(t,e,i,n,a,o){const{models:r,fx:c}=this,h=t.act,l=h==="slam_windup",d=h==="throw_windup",f=h==="leap",p=Math.abs(t.vx),g=h==="walk"&&p>0;this.walk+=g?p*a*3.9*Math.sign(t.vx)*t.facing:0,this.stride=A(this.stride,g?.62:0,ut(a,16));const m=Math.sin(o*2.6);let u=.09*m,x=-u,y=.12+.07*m,b=0,w=0,E=0;const M=t.phase>1?1.085:.78;let k=t.facing>0?M:Math.PI-M,L=!1;if(h==="walk")u=-Math.sin(this.walk)*.43,x=-u,b=-.058;else if(l){const _=Math.sin(Math.PI*T(n,0,.28)),V=T(n,.09,.62),bt=T(n,.76,1);u=(2.76*V-.24*_)*(1-bt),x=(2.72*T(n,.14,.64)-.27*_)*(1-bt),b=.11*V-.22*bt,w=.09*_-.052*V+.06*bt,y=V,k=A(k,1.53,V),L=n>.17}else if(h==="slam")u=x=.22*Math.sin(Math.PI*T(n,.06,.63)),b=-.12*(1-T(n,.39,1)),y=1-.9*T(n,.26,1),k=A(1.53,k,T(n,.18,1)),L=!0;else if(d||h==="throw"){const _=d?T(n,0,.59):1-T(n,.24,1),V=d?T(n,.65,1):1-T(n,.2,1);E=_,k=A(k,Math.PI/2,_),u=x=-.39*_+V*1.97+(d?0:.66*Math.sin(Math.PI*T(n,0,.61))),b=-.09*_+.16*V,w=.14*(_-V)-.04*V,y=.1+V*.77,L=!d||n>.24}else if(h==="leap_windup"){const _=T(n,0,.74);u=x=-.92*_+1.38*T(n,.82,1),b=-.12*_,w=.19*_-.16*T(n,.89,1),L=n>.3}else if(f)u=x=(.46+2.11*T(n,0,.3))*(1-T(n,.68,1)),b=-.12+.21*Math.sin(Math.PI*n),y=1,w=-.07*Math.sin(Math.PI*n),L=!0;else if(h==="roar"||h==="enter"){const _=T(n,0,.26)*(1-T(n,.69,1));u=_*(1.54+.19*Math.sin(o*19)),x=_*(1.29+.21*Math.cos(o*19)),y=.15+.85*_,b=.12*_,w=.12*Math.sin(Math.PI*T(n,0,.3))-_*.05}else if(h==="rest"){const _=Math.sin(o*6);b=-.17+.035*_,w=.09+.035*_,u=x=.23,y=.55+.35*_,a>0&&v()<a*9&&c.emit(K,e+t.facing*.98,i+2.22,1,t.facing*1.3,.1,.75,.11,.35,1,1,1,.55,0,0,1.5)}else if(!t.alive){const{time:_,fall:V,after:bt,bounce:Dt,crush:at}=this.ko,z=T(_,0,.27),Z=.123*T(bt,.17,.3);u=1.58*z-1.86*T(_,.27,.77)+.43*Dt+Z,x=1.25*z-1.53*T(_,.35,.84)+.27*Dt+Z,b=.21*z+1.19*V-.22*Dt,y=1-T(bt,.13,.45)*.72,w=.13*at,k=t.facing>0?.69:Math.PI-.69,L=_>.26,i+=.65*T(b,.61,1.4)-.08*at+.11*T(b,.2,.72)*(1-T(b,.72,1))}const B=L&&a>0?1:ut(a,13);this.armL=A(this.armL,u,B),this.armR=A(this.armR,x,B),this.tilt=A(this.tilt,b,B),this.load=A(this.load,w,B),this.jaw=A(this.jaw,y,ut(a,16)),this.yaw=A(this.yaw,k,ut(a,10));const N=this.tilt,Y=D,R=this.load+this.squash;if(C.scale=C.sx=Y*(1+R*.38),C.sy=Y*(1-R+m*.01),C.tilt=N,C.phase=this.walk,C.stride=this.stride,C.open=this.jaw,r.get("yeti.body").add(e,i,-.5,this.yaw,C),this.crownT>=0&&(this.crownT+=a),this.crownT<0)r.get("yeti.crown").add(e,i,-.5,this.yaw,C);else if(this.crownT<1.45){const _=this.crownT;bo.scale=D*(1-T(_,1.05,1.45)),r.turned("yeti.crown",this.crownX+_*3.2,this.crownY+_*6-_*_*9,.44+_,this.crownYaw,-_*7,bo,110)}const F=Math.sin(this.walk)*.13*this.stride,it=Math.cos(this.yaw),q=Math.sin(this.yaw),yt=Math.cos(N),Q=Math.sin(N),nt=(74+Math.abs(Math.cos(this.walk))*1.7*this.stride)*C.sy;C.stride=0;for(let _=1;_>=-1;_-=2){const V=(7.4399999999999995*this.stride-_*Math.sin(F)*30)*C.sx,bt=_*Math.cos(F)*30*C.scale,Dt=yt*V-Q*nt,at=e+it*Dt-q*bt,z=i+Q*V+yt*nt,Z=-.5+q*Dt+it*bt,Mt=N+(_>0?this.armL:this.armR),gt=this.yaw-_*.43*E;if(this.limb(_>0?"yeti.arm_l":"yeti.arm_r",at,z,Z,gt,Mt),l||d){const St=60*C.sy*Math.sin(Mt),Gt=at+Math.cos(gt)*St-_*Math.sin(gt)*15*C.scale,At=z-60*C.sy*Math.cos(Mt);c.mark(ht,Gt,At,Z+1,.9,.21,.68,1,n*.85,1),a>0&&v()<a*21*n&&c.emit(Me,Gt+v()-.5,At,Z+.67,0,1.6,.43,.13,.03,.4,.86,1,1)}}}limb(t,e,i,n,a,o){const r=cs*C.sy,c=C.tilt;C.tilt=o,this.models.get(t).add(e+Math.cos(a)*Math.sin(o)*r,i-Math.cos(o)*r,n+Math.sin(a)*Math.sin(o)*r,a,C),C.tilt=c}dragon(t,e,i,n,a,o,r){const{fx:c,models:h}=this,l=t.act==="rest",d=l&&t.onGround;a&&d&&!this.landed&&(this.spring.velocity+=3.5,c.spray(e,i,wo)),a&&(this.landed=d);const f=t.act==="breath_windup",p=t.act==="breath",g=t.act==="dive",m=t.act==="dive_windup",u=t.act==="enter"||t.act==="roar";this.walk+=a*(m?10+6*n:u?11:7.6);const x=Math.sin(this.walk)-.14*Math.sin(this.walk*2);let y=x*.66,b=-.08+.065*Math.sin(o*2.3),w=.12,E=$(t.vy*.023,-.13,.14),M=.31+.1*Math.sin(o*4),k=0;if(f||p){const z=f?Math.sin(Math.PI*T(n,0,.96)):0,Z=f?T(n,.53,.94):1-T(n,.29,1);b=-.08+.45*z-.62*Z,w=.14+(f?T(n,.1,.75):1-T(n,.2,1))*.86,E=.08*z-.064*Z,k=f?T(n,.1,.88):1-T(n,0,.27),M+=.61*k}else if(m||g){const z=g?1:T(n,.82,1);E=.12*(1-z)-.12*z,b=-.23+z*.33,y=A(y,.97,z),w=.46+.29*z}else if(t.act==="rain_windup"||t.act==="rain")b=.62,w=1,E=.16,M=.8+.2*Math.sin(o*26);else if(l)b=-.48+Math.sin(o*4)*.06,w=.4,M=1,y=d?.82+Math.sin(o*3)*.055:x*.36;else if(u)b=.38*Math.sin(n*Math.PI)+Math.sin(o*29)*.04,w=1,M=1;else if(!t.alive){const{time:z,fall:Z,after:Mt,bounce:gt,crush:St}=this.ko,Gt=1-T(z,.23,.68),At=Math.sin(z*41)*Gt;E=.32*Gt+.09*At-1.03*Math.sqrt(Z)-.06*St+.25*gt,b=.32*At+.74*T(Z,.3,1)-.13*gt,w=.68+.28*At-.5*T(Mt,.12,.39),y=.93*Math.sin(31*z)*Gt+1.28*T(z,.22,.65)+.41*gt+1.48*T(Mt,.14,.51),M=(1-T(z,.13,.69))*(.61+.39*Math.sin(z*43))}const L=ut(a,13);this.jaw=A(this.jaw,w,L),this.neck=A(this.neck,b,ut(a,f||p?27:12)),this.core=A(this.core,M,L),this.tilt=A(this.tilt,E,L),this.flap=A(this.flap,y,ut(a,18));const B=t.alive?-this.neck*.35+.13*Math.sin(o*3):1.63*T(this.ko.after,0,.44)-.42*this.ko.bounce;if(this.tail=A(this.tail,B,ut(a,7)),!t.alive&&a>0){const z=T(this.ko.time,.2,.38);this.tilt=A(this.tilt,E,z),this.neck=A(this.neck,b,z)}const N=l?.72:.43+.38*k;this.yaw=A(this.yaw,t.facing>0?N:Math.PI-N,ut(a,10));const Y=D,R=this.squash+this.ko.crush*.14;C.scale=C.sx=Y*(1+R*.4),C.sy=Y*(1-R),C.tilt=this.tilt,C.phase=C.stride=0,C.open=this.core;const F=Math.cos(this.yaw),it=Math.sin(this.yaw),q=t.alive?0:40*C.sy*Math.sin(this.tilt),yt=-.3+it*q;e+=F*q,t.alive||(i+=40*C.sy*(1-Math.cos(this.tilt))),this.originZ=yt,h.get("dragon.body").add(e,i,yt,this.yaw,C),C.tint=Uf,C.open=this.core*.45,h.get("dragon.core").add(e,i,yt,this.yaw,C),C.tint=null,this.at(e,i,30,40),t.alive&&r.hold(X.x,X.y,X.z+1,Ff,.45+this.core*.65,3.6);const Q=l||!t.alive;if(this.iris=A(this.iris,Q?1:0,ut(a,22)),this.iris<.99){const z=C.scale,Z=C.sy,Mt=1-this.iris;C.scale=C.sx=z*Mt,C.sy=Z*Mt,h.get("dragon.shutter").add(A(e,X.x,this.iris),A(i,X.y,this.iris),A(yt,X.z,this.iris),this.yaw,C),C.scale=C.sx=z,C.sy=Z}if(l&&a>0&&v()<a*18&&c.emit(ht,X.x+v()-.5,X.y+v()-.5,X.z+.58,0,1.6,.46,.14,.03,1,.66,.1,1,1),!t.alive&&this.ko.after>=0&&this.ko.time<1.55){const z=1-T(this.ko.after,.13,.7);for(let Z=Ot(this.ko.time,a,38);Z>0;Z--){const Mt=1.9+v()*1.6+2.4*z;c.emit(K,X.x+F*.23,X.y+.21,1.96,F*(1.7+v()*2.8),Mt,.49,.08,.27+.14*z,.92,.98,1,.61*z,0,-1.1,1.7),c.emit(K,X.x-F*1.14,X.y+1.34,4.9,-F*(.9+v()*2),Mt,.53,.09,.32,.94,.98,1,z*.79,0,-2.1,2.7)}}this.at(e,i,38,72);const nt=this.tilt+this.neck,_=Math.cos(nt),V=Math.sin(nt);this.limb("dragon.head",X.x,X.y,X.z,this.yaw,nt);const bt=_s[0]*_*C.sx-_s[1]*V*C.sy,Dt=_s[0]*V*C.sx+_s[1]*_*C.sy;if(this.limb("dragon.jaw",X.x+F*bt,X.y+Dt,X.z+it*bt,this.yaw,nt-this.jaw*.5),k>0){const z=(26*_+9*V)*Y;c.mark(ht,X.x+F*z,X.y+(26*V-9*_)*Y,X.z+it*z+.32,.2+k*.72,1,.35,.05,k,1)}this.at(e,i,-34,34),this.limb("dragon.tail",X.x,X.y,X.z,this.yaw,this.tilt+this.tail),this.at(e,i,-8,66);const at=18*C.scale;C.scale=C.sx=C.sy=Y*1.46;for(let z=1;z>=-1;z-=2)this.limb("dragon.wing",X.x-it*z*at,X.y,X.z+F*z*at,this.yaw+z*(.36+this.flap*.13),this.tilt+this.flap*.7);t.alive&&a>0&&v()<a*(5+this.core*9)&&c.emit(K,e-F*.45,i+2.24,-.6,-t.facing*.5,1.25,.93,.1,.34,.76,.7,.73,.36,0,-.4,1)}originZ=-.3;at(t,e,i,n){const a=Math.cos(this.tilt),o=Math.sin(this.tilt),r=i*a*C.sx-n*o*C.sy;X.y=e+i*o*C.sx+n*a*C.sy,X.x=t+Math.cos(this.yaw)*r,X.z=this.originZ+Math.sin(this.yaw)*r}}const X={x:0,y:0,z:0},Uf=[1,.62,.28],_s=[8,-6];function Li(s,t,e){const i=s.mesh,n=i.geometry,a=n.getAttribute("aPivot"),o=n.index.array,r=new Ue;for(const d in n.attributes)r.setAttribute(d,n.attributes[d]);const c=[];let h=0,l=0;for(let d=0;d<o.length;d+=3){const f=a.getZ(o[d])/64*t,p=Math.sign(f)*(Math.abs(f)>5?2:1);e(p)&&(c.push(o[d],o[d+1],o[d+2]),d<n.userData.skip&&(h+=3),d<n.userData.inkCount&&(l+=3))}return r.setIndex(c),r.userData={skip:h,inkCount:l},new ln(i.parent,r,i.material,{cap:1,outline:s.meshes[1].material,shadow:!0})}const je=0,yo=1,zr=2,Ys=3,Wf=4,Br=5,Or=6,$f=7,vo=["hero.run","hero.throw","hero.push","hero.kick","hero.jump","hero.ride","hero.hurt","hero.show"],_i=[0,0,-1.1,0,0,0,-8,0],Ci=[12.5,12.5,12.5,12.5,10.96,10.12,13.4,12.5],Ri=[0,4,-20,7,-6,-8,24,0].map(s=>s*Math.PI/180),Xf=[.17,4.102,1.637,-1.645,.075,-1.974,1.413,.125],Yf=[.17,1.486,1.637,1.645,.075,1.974,2.211,2.149];class Vf{constructor(t){this.models=t,this.transforms=t.get("hero.run"),t.hero.bones.value=this.transforms.mesh.instanceMatrix.array;for(const e of[1,-1])for(const i of vo){const n=t.facing(i,e>0?0:Math.PI),a=i==="hero.run"||i==="hero.ride"||i==="hero.hurt",o=Li(n,e,c=>a||Math.abs(c)!==1||i==="hero.kick"&&c===1),r=[o];if(i==="hero.run"){const c=Li(n,e,l=>Math.abs(l)===1),h=Li(n,e,l=>l===-1);this.boots.push(c,h),r.push(c,h)}t.replaceHero(n,r),this.sets.push(o)}}sets=[];boots=[];transforms;tint={flash:0,open:0};pose={scale:1,sx:1,sy:1,tilt:0,flash:0,open:0};x=0;y=0;yaw=0;slope=0;side=1;size=1;width=1;height=1;set=0;shoulderX=0;shoulderY=0;hip=12.5;hipShift=0;begin(t,e,i,n,a,o,r,c){this.x=t,this.y=e,this.yaw=i,this.side=Math.cos(i)<0?-1:1,this.models.hero.side.value=this.side,this.set=this.side>0?0:vo.length,this.slope=n,this.size=a,this.width=r,this.height=c,this.pose.flash=o}place(t,e,i,n,a,o,r,c,h,l,d=0){const f=this.transforms;f.count=e;const p=this.pose,g=this.size;p.scale=g,p.sx=g*c,p.sy=g*h,p.tilt=r+this.slope,e===0&&(this.tint.flash=p.flash,this.tint.open=d,this.sets[this.set+t].add(0,0,0,0,this.tint),t!==je&&t!==Br&&t!==Or&&this.boots[(this.side>0?0:2)+(t===Ys?1:0)].add(0,0,0,0,this.tint));const m=Math.cos(p.tilt),u=Math.sin(p.tilt),x=g*(a*Math.cos(this.slope)-o*Math.sin(this.slope))-m*i*p.sx+u*n*p.sy,y=g*(o*Math.cos(this.slope)+a*Math.sin(this.slope))-u*i*p.sx-m*n*p.sy,b=this.width,w=this.height;if(f.add(this.x+b*(x*Math.cos(this.yaw)-l*g*this.side*Math.sin(this.yaw)),this.y+w*y,.12+b*(x*Math.sin(this.yaw)+l*g*this.side*Math.cos(this.yaw)),this.yaw,p),b!==1||w!==1){const E=this.models.hero.bones.value;for(let M=e*16;M<e*16+12;M+=4)E[M]*=b,E[M+1]*=w,E[M+2]*=b}}body(t,e,i,n){this.shoulderX=this.hipShift-Math.sin(e)*7.84*(1-i),this.shoulderY=this.hip+Math.cos(e)*7.84*(1-i);const a=t===je?.646:t===zr?.89:.541,o=e-Ri[t];this.place(t,0,_i[t],Ci[t],this.hipShift,this.hip,o,1+i*.48,1-i,0,(n+o-a)/(Math.PI/2-a))}arm(t,e,i,n=1,a=0){const o=_i[t]-Math.sin(Ri[t])*7.84,r=Ci[t]+Math.cos(Ri[t])*7.84;this.place(t,e?1:2,o,r,this.shoulderX,this.shoulderY,i-(e?Xf:Yf)[t],n,n,a)}leg(t,e,i,n,a=1){this.place(t,e?3:4,_i[t],Ci[t],this.hipShift,this.hip+n,i+(t===Ys&&e?.82:0),1,a,0)}}const Kf=4.55,qf=Math.PI/2,ko=Math.PI*8/180,Jf={count:7,speed:2.9,size:.105,life:.3,spread:1.38,gravity:8};class Zf{squash=new ns;scarf=new ns;lean=new ns;rig;yaw=.42;stride=0;air=0;idle=0;breathT=0;stepSide=1;lastStep=0;jumpT=1;landT=1;force=0;lastFacing=1;dizzy=0;lost=!1;size=1;near=.17;far=.17;kickReach=1;stomp=!1;kickDir=1;shotDir=1;skid=0;push=0;stance=0;phase=0;constructor(t){this.rig=new Vf(t)}kick(t){this.squash.velocity+=t}jump(){this.jumpT=0,this.landT=1}land(t){this.landT=0,this.jumpT=1,this.force=.3+.7*$(t/S.maxFall)}defeat(){this.lost=!0}contact(t,e,i){this.kickDir=t.facing,this.stomp=i<t.y-.44,this.kickReach=this.stomp?1:$((Math.abs(e-t.x)-.48)/.4,1,1.39)}release(t){this.shotDir=t}reset(){this.squash.reset(),this.scarf.reset(),this.lean.reset(),this.idle=this.dizzy=this.lastStep=this.stride=this.air=this.breathT=this.skid=this.push=this.stance=this.phase=0,this.lost=!1,this.jumpT=this.landT=this.lastFacing=1,this.yaw=.42,this.near=this.far=.17,this.size=this.stepSide=this.kickReach=this.kickDir=this.shotDir=1,this.stomp=!1}draw(t,e,i,n,a,o,r,c,h=i){const l=A(t.px,t.x,e),d=A(t.py,t.y,e),f=Math.abs(t.vx),p=a>=0,g=this.lost||t.state==="dead",m=!p&&t.state==="ride",u=!p&&(t.state==="hurt"||g),x=!p&&t.state==="normal",y=x&&t.onGround&&f>.15,b=(1-e)*qo,w=Math.max(0,t.shotT-b),E=Math.max(0,t.kickT-b),M=x&&E<.31&&E<=w,k=x&&w<.255&&w<E&&!M,L=x&&t.pushing&&!M&&(!k||w>.09),B=y&&t.vx*t.facing<-.25,N=this.rig;this.phase=(t.walked-(y?Math.abs(t.x-t.px)*(1-e):0))*Kf,this.idle=y||!t.onGround||!x||w<.4||E<.4||L?0:this.idle+i,h>0&&(x&&t.onGround&&t.facing!==this.lastFacing&&r.spray(l-t.facing*.15,d+.04,Jf),this.lastFacing=t.facing,g&&(this.dizzy+=h),this.jumpT+=h,this.landT+=h),this.size=1+Math.min(.55*T(t.giantT,0,.24),A(this.size-1,.55,ut(i,18))),this.skid=A(this.skid,B?1:0,ut(i,B?35:14)),this.push=A(this.push,L?1:0,ut(i,L?50:21)),this.air=A(this.air,x&&!t.onGround?1:0,ut(i,t.onGround?38:23)),this.stride=A(this.stride,y&&!B?L?.73:$(.48+f*.09):0,ut(i,25)),this.stance=A(this.stance,k&&!y&&t.onGround?1:0,ut(i,24));const Y=M&&E<.1||k&&w<.07||L,R=M&&E<.1?this.kickDir:k&&w<.07?this.shotDir:t.facing,F=Y?.045:m?.78:.38+T(this.idle,.15,1.25)*.4,it=this.idle>4?T(this.idle,4,4.55)*(.54+.9*Math.sin((this.idle-4)*2.7)):0,q=p?1.25:R>0?F+it:Math.PI-F-it;this.yaw=A(this.yaw,q,ut(i,B?12:23)),Y&&i>0&&(this.yaw=R>0?Math.min(.07,this.yaw):Math.max(Math.PI-.07,this.yaw));const yt=$(f/6+Math.max(0,-t.vy)/14+(m?.85:0)+this.push*.45),Q=this.scarf.step(i,yt,7,11),nt=.63+(k?.22*Math.sin(Math.PI*$(w/.234)):0)+$(Q,-.08,1.15)*.97+.056*Math.sin(n*18)*yt+.04*Math.sin(n*3),_=this.phase,V=Math.sin(_)*this.stride,bt=T(-t.vy,-5,6),Dt=T(t.vy,6,13);let at=je,z=ko*(this.skid-this.stride),Z=$(this.squash.step(i,0,14,19),-.17,.19)+this.skid*.09,Mt=0,gt=.17-V*1.28,St=.17+V*1.28,Gt=1,At=0;if(p){const U=Math.min(1,a);at=$f;const Ct=$((U-.105)/.38),ne=$((U-.59)/.29);Mt=dt.calm?0:4*(.26*Ct*(1-Ct)+.14*ne*(1-ne)),Z+=.14*Math.sin(Math.PI*$(U/.15))+.115*Math.sin(Math.PI*$((U-.46)/.13))+.06*Math.sin(Math.PI*$((U-.86)/.14))-Mt*.36,gt=.16-2.51*T(U,.05,.22)+.26*Math.sin(14*U),St=2.34+Math.sin(13*U)*.34,z=.05*Math.sin(U*6)}else if(u){at=Or;const U=g?this.dizzy:t.stateT;z=.37+T(U,0,.34)*.37-.27*T(U,.38,.57),g&&(z+=(.14+.095*Math.sin(U*6))*T(U,.4,.79),this.stars(r,l,d,U)),Z+=.16*Math.sin(Math.PI*T(U,.42,.62)),gt=1.22+.48*Math.sin(U*9),St=2.5-.32*Math.sin(U*10)}else if(m)at=Br,z=-.14+.12*Math.sin(n*8),gt=-1.98+Math.sin(n*8-.6)*.31,St=2+Math.sin(n*8-.6)*.31,Z+=Math.sin(n*16)*.024;else if(M)at=Ys,At=1-T(E,.125,.31),z=(this.stomp?-.18:.26)*At,gt=A(gt,-1.53,At),St=A(St,1.75,At);else if(L){at=zr,z=-.36,gt=St=1.62,Z*=.34;for(const U of o){if(U.state!=="ball")continue;const Ct=(A(U.px,U.x,e)-l)*R,ne=A(U.py,U.y,e)-d;if(Ct<0||Ct>1.25||ne<-1.2||ne>1.2)continue;const fs=(Ct-.61)/(D*this.size)-1.65;gt=St=qf+Math.atan2((ne+.66)/(D*this.size)-19.7,fs),Gt=$(fs/11.5,.72,1.34);break}}else if(k){at=yo;const U=1-T(w,.038,.196),Ct=T(w,.107,.218)*(1-T(w,.218,.255));gt=A(gt,1.89-.72*T(w,0,.084),U)-.64*Ct,St=A(St,1.24,U),z=-.19*U+.14*Ct,Gt=1+.32*U}else t.onGround||(at=Wf,z=.1*Dt-.13*bt-Math.min(f/55,.11),gt=-.69-1.54*bt,St=1.68+.68*bt);const xn=at===je?ko:1.2,Zs=$(this.lean.step(i,z,22,25),-Math.min(.52,xn),xn),gn=(Y||u)&&i>0?1:ut(i,at===je?47:29);this.near=A(this.near,gt,gn),this.far=A(this.far,St,gn);const Xr=t.invuln>0&&x?.16+.15*Math.sin(n*20):0,Yr=t.giantT>0?.1+.1*Math.cos(7*t.giantT-4.5*Math.max(0,2-t.giantT)**2):0,wn=x?T(this.jumpT,0,.09)*(1-T(this.jumpT,.09,.25)):0,bn=x?this.force*T(this.landT,0,.035)*(1-T(this.landT,.035,.14)):0,Vr=this.idle>0?.02*Math.sin(this.idle*Math.PI*2/2.2)*T(this.landT,.14,.26):0,yn=k?T(w,0,.026)*(1-T(w,.026,.095)):0;N.begin(l-this.shotDir*yn*.09,d+Mt,this.yaw,m?0:c*Math.cos(this.yaw),D*this.size,Math.max(Xr,Yr),1-.08*wn+.15*bn,1+.12*wn-.2*bn+Vr),N.hip=(m?9.65:u?13.4:12.5-1.6*this.air)*(1-Z*.6)-this.stride*(1-Math.abs(Math.sin(_)))*1.18;const vn=u&&t.onGround?T(t.stateT,.39,.68):0;N.hip-=vn*1.8,N.hipShift=u?-6.6:-1.1*this.push,N.body(at,L?z:k?A(Zs,-.13,1-T(w,0,.06))+.23*yn:Zs,Z,nt),N.arm(at,!0,this.near,Gt,at===yo?-4.2:0),N.arm(at,!1,this.far,L?Gt:1);for(let U=1;U>=-1;U-=2){const Ct=U===1;if(u||m){N.leg(at,Ct,u?(Zs-.42)*.6*(1-vn):0,0,1-Z*.6);continue}const ne=Math.cos(_)*U,fs=(this.push>.1?.65:.82)*V*U;let Pe=A(fs-.36*U*this.stance,U*(-.56-Dt*.29)+.18*bt,this.air);const Kr=this.stride*Math.max(0,ne)*3.6+this.air*(Ct?2.8:1.1);if(M&&Ct){const ps=T(E,.025,.125);Pe=A(Pe,this.stomp?.15+ps*.75:1.53+.56*ps,At),N.leg(Ys,!0,Pe,0,A(1,this.kickReach,At))}else{Pe*=1-At;const ps=$((N.hip-Kr*(1-At))/(12.5*Math.cos(Pe)),.73,1.09);N.leg(je,Ct,Pe,0,ps)}}i>0&&!p&&this.trail(t,l,d,i,r,c)}stars(t,e,i,n){const a=T(n,.12,.31);if(!a)return;const o=e-Math.cos(this.yaw)*.6;for(let r=0;r<3;r++){const c=n*(dt.calm?2:5.5)+r*Math.PI*2/3,h=Math.sin(c),l=o+.65*Math.cos(c),d=i+1.72+.11*h;t.mark(ht,l,d,1.42,.32,1,.67,.13,.7*a,1),t.mark(kf,l,d,1.44,.155+h*.03,1,.93,.38,a,0,c*.5)}}trail(t,e,i,n,a,o){const r=Math.floor(this.phase/Math.PI);if(t.onGround&&t.state==="normal"&&r!==this.lastStep&&(this.lastStep=r,this.stepSide=-this.stepSide,this.stride>.3)){a.track(e-t.facing*.05,i,.12+this.stepSide*.13,o,.17,.085,.75);for(let c=0;c<3;c++)a.emit(K,e-t.facing*.17,i+.05,.25,-t.facing*(1+v()),v()*1.4,.28,.08,.02,.88,.94,1,.9,0,6)}if(this.idle>.8&&(this.breathT-=n,this.breathT<=0)){this.breathT=2.4+v();for(let c=0;c<4;c++)a.emit(K,e+t.facing*(.42+c*.05),i+.88*this.size,.7,t.facing*(.5+c*.12),.18,.9+c*.12,.05,.17,1,1,1,.42,0,-.2,1.4)}t.speedT>0&&this.stride>.5&&v()<n*22&&a.emit(ht,e-t.facing*.3,i+.3+v()*.8,-.1,-t.facing,0,.35,.16,.05,1,.45,.35,.7,1),t.rangeT>0&&v()<n*6&&a.emit(ht,e+t.facing*.3,i+.62,.55,t.facing*.8,.35,.46,.11,.025,1,.79,.31,.9,1),t.powerT>0&&v()<n*7&&a.emit(Me,e+(v()-.5)*.9,i+v()*1.4,.4,0,.5,.8,.11,.03,It[0],It[1],It[2],.9,0,0,0,v()*6,2),t.giantT>0&&v()<n*14&&a.emit(ht,e+(v()-.5)*1.4,i+v()*2,.4,0,1.2,.6,.16,.04,.5,1,.4,.8,1),t.state==="hurt"&&v()<n*30&&a.emit(K,e,i+.6,.2,(v()-.5)*2,v()*2,.4,.1,.03,pt[0],pt[1],pt[2],.9,0,5),this.skid>.25&&v()<n*28&&a.emit(K,e-t.facing*.24,i+.05,.45,-t.facing*2,v()*2,.32,.12,.04,.86,.94,1,.8,0,6)}}class Qf{finished=!1;remaining=0;punchT=1;zoom=1;reset(){this.finished=!1,this.remaining=0,this.punchT=this.zoom=1}lastTarget(t){if(this.finished||t.practice||t.boss||t.state!=="playing"||t.player.state==="dead")return!1;for(const e of t.enemies)if(e.state==="active"||e.state==="ball")return!1;return this.finished=!0,dt.calm||(this.remaining=.5),!0}burst(t){t>=3&&!dt.calm&&(this.punchT=0)}advance(t){dt.calm&&(this.remaining=0,this.punchT=1);const e=this.punchT+=t;this.zoom=e>=.16?1:1+.04*T(e,0,.04)*(1-T(e,.04,.16));const i=Math.min(t,this.remaining);return this.remaining-=i,t-i*.65}}const ye=cs*D,Mo=2.1,Cs=12.6,tp={castle:[1,.62,.24],ice:[.45,.85,1],candy:[1,.68,.42],forge:[1,.46,.14]};class ep{constructor(t){this.models=t}lamps=[];theme="castle";build(t){const{models:e}=this,i=this.theme=t.theme;this.lamps.length=0,e.beginStage();for(const l of t.ledges){const d=Math.atan2(l.slope??0,l.w),f=l.w/Math.cos(d),p=Math.cos(d),g=Math.sin(d),m=(y,b,w=D)=>e.get(`${i}.${y}`).add(l.x+p*b+g*ye,l.y+g*b-p*ye,0,0,{scale:D,sx:w,tilt:d});m("left",-f/2+1),m("right",f/2-1);const u=f-2,x=Math.max(1,Math.round(u/2));for(let y=0;y<x;y++)m("mid",-u/2+u*(y+.5)/x,u/x/60)}const n=(l,d,f=D)=>e.get(`${i}.${l}`).add(d,W-ye,1-Mo,0,{scale:D*Mo,sx:f,sy:D}),a=(l,d,f,p)=>{f&&(n("floor_l",l+.5),l+=.5),p&&(n("floor_r",d-.5),d-=.5);const g=Math.max(1,Math.round((d-l)/2));for(let m=0;m<g;m++)n("floor",l+(d-l)*(m+.5)/g,(d-l)/g/60)},o=t.floor[0][0],r=t.floor[t.floor.length-1][1];o>-H&&a(-Cs,-H,!1,!0),r<H&&a(H,Cs,!0,!1);for(const[l,d]of t.floor)a(l<=-H?-Cs:l,d>=H?Cs:d,l>-H,d<H);for(const l of[-1,1]){const d=l*(H+1.2);for(let f=0;f<5;f++)e.get(`${i}.wall`).add(d,W+f*3-ye,-.25,0,{scale:D});if(e.has(`${i}.cap`)){e.get(`${i}.cap`).add(d,W+15-ye,-.25,0,{scale:D});for(const f of[-2.9,2.5])e.get(`${i}.banner`).add(d,f-ye,.62,0,{scale:D})}}const c=(l,d,f)=>{e.get(`${i}.lamp`).add(l,d-ye,f,.4,{scale:D}),this.lamps.push({x:l,y:d+.8})};for(const l of t.ledges)if(Math.abs(l.x)+l.w/2>=H-.1&&this.lamps.length<4){const f=Math.sign(l.x)*(H-.55);c(f,Kt(l,f),-.42)}if(t.floor.flatMap(([l,d])=>{const f=[];for(let p=l+1.1;p<d-.8;p+=2.3+((p*7.3+t.id*3.1)%1+1)%1*1.5)f.push(p);return f}).forEach((l,d)=>{const f=(d+t.id)%3!==1,p=D*(f?.92+d*37%10/28:1.25);e.get(`${i}.${f?"decor1":"decor2"}`).add(l,W-cs*p-.08,f?-2.3:-1.45,Math.sin(d*2.4+t.id)*.45,{scale:p})}),e.has(`${i}.mound`))for(const[l,d]of t.floor)for(let f=l+1.9,p=0;f<d-1.8;f+=1.5+p*53%10/9,p++){const g=D*(.85+(p*29+t.id*7)%10/14);e.get(`${i}.mound`).add(f,W-cs*g-.06,-3.1+p*17%10/22,p%2?.2:Math.PI+.1,{scale:g,sx:g*1.15})}e.endStage()}frame(t,e,i,n){const a=tp[this.theme];for(let o=0;o<this.lamps.length;o++){const r=this.lamps[o],c=.88+.12*Math.sin(e*9+o*2.1)*Math.sin(e*5.3+o);i.hold(r.x,r.y,.35,a,.95*c,3.6),n.mark(ht,r.x,r.y-.22,.5,1.7*c,a[0],a[1],a[2],.42,1),n.mark(ht,r.x,r.y-.22,.5,.4,a[0],a[1],a[2],.75*c,1),this.theme!=="ice"&&t>0&&v()<t*1.4&&n.emit(ht,r.x+v()*.3-.15,r.y,.2,(v()-.5)*.3,.5+v()*.4,1.1,.06,.03,a[0],a[1],a[2],.9,1)}}}const Oe=(s,t,e)=>Math.min(e,Math.max(t,s)),jt=8.5,To=8,sp=10,ip=3,Eo=220;class np{x=0;half=jt;lead=0;anchor=0;hold=0;fresh=!0;pan=0;zoom=0;reset(){this.fresh=!0,this.pan=this.zoom=0,this.x=this.anchor=this.lead=this.hold=0}follow(t,e,i,n){const a=t.player,o=A(a.px,a.x,e);this.fresh&&(this.anchor=o),this.anchor=Oe(this.anchor,o-.95,o+.95),this.lead+=(a.facing*1.22-this.lead)*-Math.expm1(-i*3.6);let r=this.anchor+this.lead,c=o-.86,h=o+.86,l=c,d=h;const f=t.boss;if(f){const M=A(f.px,f.x,e),k=f.kind==="dragon"?2.46:2.04;c=Math.min(c,M-k),h=Math.max(h,M+k),l=Math.min(c,M-k+f.vx*.24),d=Math.max(h,M+k+f.vx*.24),r=.38*r+.62*(c+h)/2}for(const M of t.enemies){if(M.state==="ball"&&a.state==="normal"){const L=A(M.px,M.x,e),B=(L-o)*a.facing;if(B>=0&&B<3.1&&Math.abs(A(M.py,M.y,e)-A(a.py,a.y,e))<1.4){const N=L+a.facing*(t.input.down?8:5);l=Math.min(l,N),d=Math.max(d,N)}}if(M.state!=="rolling")continue;const k=A(M.px,M.x,e);c=Math.min(c,k-.92),h=Math.max(h,k+.92),l=Math.min(l,c,k+M.vx*.38-1.1),d=Math.max(d,h,k+M.vx*.38+1.1)}(a.state==="hurt"||f?.act==="dive_windup"||f?.act==="dive")&&(l=-jt,d=jt),c=Math.max(-jt,c),h=Math.min(jt,h),l=Math.max(-jt,l),d=Math.min(jt,d);const p=Oe((d-l)/2+.55,n,jt);this.fresh&&(this.half=p),p>this.half+.01?this.hold=.42:this.hold=Math.max(0,this.hold-i);const g=p>this.half?sp:ip,m=p>this.half||!this.hold?p:this.half;this.zoom+=((m-this.half)*g-2*this.zoom)*g*i,this.half+=this.zoom*i;const u=Math.max(n,(h-c)/2);this.half<u&&(this.half=u,this.zoom=Math.max(0,this.zoom)),this.half>jt&&(this.half=jt,this.zoom=0);const x=this.half,y=jt-x,b=(l+d)/2,w=Math.max(0,x-(d-l)/2-.65);r=Oe(Oe(r,b-w,b+w),-y,y),this.fresh&&(this.x=r),this.pan+=Oe(((r-this.x)*To-2*this.pan)*To,-Eo,Eo)*i;const E=this.x;this.x=Oe(E+this.pan*i,Math.max(-y,h-x),Math.min(y,c+x)),i&&(this.pan=(this.x-E)/i),this.fresh=!1}}function ap(s,t,e,i,n){const a=s<=t,o=Math.min(162,Math.max(112,s*.16))+e,r=a?s:Math.max(s*.48,s-2*o),c=a?i+(t<=760?169:214):0,h=a?n+(t<=760?138:192):0,l=Math.max(t*.44,t-c-h),d=Math.max(13/l,17/r);return{tall:a,unit:d,midY:-.15+(c-h)*d/2}}function So(s,t,e,i,n){const a=t<=760,o=Math.max(10,e)+(a?n?163:128:n?207:145),r=a?Math.max(135,i+122):Math.max(t*.17+52,i+145),c=Math.max(t*.44,t-o-r);return{half:Math.min(8.5,Math.max(6.1,s*6.9/c)),offset:(o-r)/2,head:o,foot:r}}const Ao=20,op=.0215,rp=.3;class cp{constructor(t){this.last=t}level=0;frames=0;slow=0;sum=0;before=0;settle=0;closed=!1;quiet=0;probed=!1;frame(t){if(this.closed||t<=0||t>=.1)return!1;if(this.settle>0)return this.settle--,!1;if(this.sum+=t,t>op&&this.slow++,++this.frames<Ao)return!1;const e=this.sum/this.frames,i=this.slow/this.frames;return this.frames=this.slow=this.sum=0,i<rp?(this.before=0,this.quiet=i<=.05?this.quiet+Ao:0,!1):(this.quiet=0,this.before&&e>this.before*.93&&this.level===this.last?(this.closed=!0,this.level=0,!0):this.level>=this.last?!1:(this.before||=e,this.level++,this.settle=10,!0))}stage(){this.frames=this.slow=this.sum=this.before=0,this.settle=6;const t=this.quiet>=360;return this.quiet=0,this.closed||!this.level||this.probed||!t?!1:(this.probed=!0,this.level--,!0)}}const Ii=20,Po=.122,lp={bottom:-6.65},Ni=[.8,.64,.52],hp={castle:{sun:16769720,sunPower:1.12,sky:12372991,skyPower:.62,bounce:12166084,bouncePower:.42,mirror:[5525626,16771542,9348846],deep:5919880},ice:{sun:16643814,sunPower:1.05,sky:11853055,skyPower:.66,bounce:8828114,bouncePower:.46,mirror:[3894418,15924479,8832754],deep:4161448},candy:{sun:16773340,sunPower:1.08,sky:14275327,skyPower:.6,bounce:14723260,bouncePower:.46,mirror:[10117760,16774378,13025522],deep:10119824},forge:{sun:16768180,sunPower:1.1,sky:12763374,skyPower:.56,bounce:13799534,bouncePower:.46,mirror:[7093818,16771280,10985174],deep:7161168}};class dp{constructor(t){this.mount=t,this.renderer=new ac({antialias:!0,powerPreference:"high-performance"}),tf(this.renderer),this.renderer.setPixelRatio(this.sharp),this.renderer.autoClear=!0,t.appendChild(this.renderer.domElement),this.renderer.domElement.style.display="block";const e=this.sun;e.castShadow=!0,e.shadow.mapSize.setScalar(kt.lite?1024:2048),e.shadow.bias=-.0012,e.shadow.normalBias=.03,e.position.copy(Et.uSunDir.value).multiplyScalar(30),Object.assign(e.shadow.camera,{left:-11.5,right:11.5,top:9.5,bottom:-9.5,near:8,far:52}),e.shadow.camera.updateProjectionMatrix(),this.scene.add(e,e.target),this.back=new Ds(new Mn(2,2),new Ee({depthTest:!1,depthWrite:!1,uniforms:{uPlate:{value:null},uFit:{value:new Ro(1,1,0,0)},uDeep:{value:new en},uFloor:{value:-2},uGround:{value:!1}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:`
        uniform sampler2D uPlate; uniform vec4 uFit; uniform vec3 uDeep; uniform float uFloor; uniform bool uGround;
        varying vec2 vUv;
        void main() {
          vec3 c = texture2D(uPlate, (vUv - 0.5) * uFit.xy + 0.5 + uFit.zw).rgb;
          float d = uFloor - vUv.y; // tall phones look below the floor
          vec3 deep = mix(uDeep, uDeep * 0.55, clamp(d * 2.4, 0.0, 1.0));
          float shade = smoothstep(-.04, .045, d) * (.48 + .32 * smoothstep(0., .32, d));
          c = uGround ? mix(c, deep, shade) : (d > 0.0 ? deep : c);
          gl_FragColor = vec4(c, 1.0);
        }`})),this.back.frustumCulled=!1,this.back.renderOrder=-100,this.scene.add(this.back);for(const i of[-1,1]){const n=new Ds(new Mn(1,1),new oc({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));n.scale.set(-i*5.4,5.4,1),n.material.side=rc,n.material.forceSinglePass=!0,n.renderOrder=28,this.front.push(n),this.scene.add(n)}this.resize()}renderer;scene=new cc;camera=new lc(Ii,1,1,200);unit=.02;width=1;height=1;tall=!1;sun=new hc(16777215,1);back;plates=new Map;fronts=new Map;front=[];track=new np;portrait=!1;edgeTop=0;edgeBottom=0;layout=So(1,1,0,0,!1);boss=!1;distance=40;midY=0;shakePower=0;shakeT=0;leanX=0;point2=new dc;point=new Oi;quality=new cp(Ni.length);sharp=Math.min(kt.lite?1.6:2,devicePixelRatio);even=!1;async setTheme(t,e,i){const n=async(r,c,h)=>{await i();for(const d of r.values())d.dispose(),d.image.close?.();r.clear();const l=new fc(c);l.colorSpace=h,l.generateMipmaps=!1,l.minFilter=sn,l.needsUpdate=!0,this.renderer.initTexture(l),r.set(t,l)};await n(this.plates,e[0],pc),await n(this.fronts,e[1],uc);const a=hp[t];Qd(a);const o=this.back.material.uniforms;o.uPlate.value=this.plates.get(t)??null,o.uDeep.value.set(a.deep).convertLinearToSRGB();for(const r of this.front){const c=this.fronts.get(t)??null;!r.material.map!=!c&&(r.material.needsUpdate=!0),r.material.map=c}}resize(){this.width=Math.max(1,this.mount.clientWidth),this.height=Math.max(1,this.mount.clientHeight);const t=this.renderer.getSize(this.point2);(t.x!==this.width||t.y!==this.height)&&this.renderer.setSize(this.width,this.height);const e=this.width/this.height,i=getComputedStyle(this.mount),n=ap(this.width,this.height,Math.max(parseFloat(i.paddingLeft),parseFloat(i.paddingRight)),parseFloat(i.paddingTop),parseFloat(i.paddingBottom)),a=n.tall&&kt.touch;a!==this.portrait&&this.track.reset(),this.portrait=a,this.back.material.uniforms.uGround.value=a,this.layout=So(this.width,this.height,parseFloat(i.paddingTop),parseFloat(i.paddingBottom),this.boss),this.edgeTop=this.layout.head+9,this.edgeBottom=this.height-this.layout.foot-9,this.tall=n.tall,this.camera.aspect=e,this.camera.updateProjectionMatrix(),this.unit=n.unit,this.midY=n.midY,this.distance=this.unit*this.height/2/Math.tan(Ii*Math.PI/360),Ka(kt.lite?1.2:1.5,this.unit)}async warm(t,e,i){const{renderer:n,scene:a,camera:o}=this,r=a.children.filter(h=>h.visible&&h instanceof Gi);for(const h of r)h.visible=!1;const c=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!0,n.setScissor(0,0,2,2),n.setScissorTest(!0);try{if(i){await e();for(const l of[...this.plates.values(),...this.fronts.values()])n.initTexture(l),await e();await n.compileAsync(a,o),await e(),this.draw(0,0)}const h=i?10:4;for(let l=0;l<t.length;l+=h){await e();const d=t.slice(l,l+h);for(const f of d)for(const p of f.meshes)p.visible=!0,p.count=1;this.draw(0,0);for(const f of d)for(const p of f.meshes)p.visible=!1,p.count=f.count}}finally{for(const h of r)h.visible=!0;n.shadowMap.autoUpdate=c,n.shadowMap.needsUpdate=!0,n.setScissorTest(!1)}}pace(t){this.quality.frame(t)&&this.applyQuality()}follow(t,e,i){this.portrait&&(this.track.follow(t,e,i,this.layout.half),this.unit=2*this.track.half/this.width,this.midY=.08+this.layout.offset*this.unit,this.distance=this.unit*this.height/2/Math.tan(Ii*Math.PI/360),Ka(kt.lite?1.2:1.5,this.unit))}newStage(t){this.track.reset(),this.shakePower=this.leanX=0,this.boss!==t&&(this.boss=t,this.resize()),this.quality.stage()&&this.applyQuality()}applyQuality(){const t=this.quality.level,e=this.sharp*(t?Ni[t-1]:1);this.renderer.setPixelRatio(Math.max(Math.min(1,this.sharp)*.75,e)),this.renderer.shadowMap.autoUpdate=t<Ni.length}shake(t){dt.shake&&(this.shakePower=Math.min(.205,Math.max(this.shakePower,t*.75)))}project(t,e,i,n){const a=this.point.set(t,e,i).project(this.camera);n.x=(a.x*.5+.5)*this.width,n.y=(.5-a.y*.5)*this.height}draw(t,e,i=1){this.shakeT+=t,this.shakePower=dt.shake?this.shakePower*Math.exp(-t*9):0,this.leanX+=(e*.03-this.leanX)*-Math.expm1(-t*3);const n=Math.sin(this.shakeT*61)*this.shakePower,a=Math.sin(this.shakeT*47+1.3)*this.shakePower,o=this.camera;o.zoom!==i&&(o.zoom=i,o.updateProjectionMatrix());const r=this.tall?0:this.leanX,c=this.portrait?this.track.x:0;o.position.set(c+r*3+n,this.midY+Math.sin(Po)*this.distance+a,Math.cos(Po)*this.distance),o.lookAt(c+r+n,this.midY+a,0),o.updateMatrixWorld();const l=this.back.material.uniforms.uPlate.value?.image,d=l?l.width/l.height:1.5,f=this.width/this.height,p=.94/i;this.back.material.uniforms.uFit.value.set(p*Math.min(1,f/d),p*Math.min(1,d/f),(this.portrait?c*.017:this.leanX*.05)+n*.01,a*.01),this.back.material.uniforms.uFloor.value=.5+i*(-6.72-this.midY)/(this.unit*this.height);const m=this.width*this.unit/2;for(let u=0;u<this.front.length;u++){const x=this.front[u],y=u?1:-1;if(this.portrait){const w=this.height*this.unit/2-this.midY-6.5;x.visible=w>0,x.scale.set(-y*m*1.14,w+.65,1),x.position.set(c+y*m*.51,-6.42-w/2,0);continue}x.scale.y=5.4,x.visible=!this.tall&&m>10.9;const b=Math.max(0,m-12.4);x.scale.x=-y*(5.4+b),x.position.set(y*(m-2.35-b/2)+r*.6,lp.bottom+2.35,2.6)}this.renderer.shadowMap.autoUpdate||(this.even=!this.even,this.even&&(this.renderer.shadowMap.needsUpdate=!0)),this.renderer.info.reset(),this.renderer.render(this.scene,o)}}const Lo=Array.from({length:151},(s,t)=>String(t/100)),ve=[],Rs=256;class fp{constructor(t,e,i=14){this.screen=e;const n=document.createElement("div");n.className="fr-pops",this.pointers=new jd(n,e);for(let a=0;a<i;a++){const o=document.createElement("b");o.style.opacity="0",o.style.transform="translate(var(--x), var(--y)) translate(-50%, -50%) scale(var(--s))",n.appendChild(o),this.pops.push({el:o,x:0,y:0,t:0,life:1,size:20,half:0,left:0,top:0,on:!1,warning:0})}t.appendChild(n)}pops=[];pointers;next=0;hero={x:0,y:0};at={x:0,y:0};show(t,e,i,n=20,a="",o=.85,r=0){const c=this.pops[this.next];if(this.next=(this.next+1)%this.pops.length,c.warning=r,!r&&n<50)for(const l of this.pops)!l.on||l===c||l.warning||l.t>.36||Math.abs(l.x-e)>1.24||Math.abs(l.y-i)<.78&&(i=l.y+.84);const h=Math.max(.54,Math.min(1,1/(50*this.screen.unit)));n=Math.max(r?20:13,Math.round(n*h)),c.half=n*t.length*.43,c.el.textContent=t,c.el.className=a,c.el.style.fontSize=`${n}px`,c.x=e,c.y=i,c.t=0,c.life=o,c.size=n,c.on=!0}clear(){for(const t of this.pops)t.on=!1,t.el.style.opacity="0"}frame(t,e,i){const{enemies:n,player:a}=e;this.pointers.frame(e,i),this.screen.project(A(a.px,a.x,i),A(a.py,a.y,i),.35,this.hero);const o=a.giantT>0,r=(o?1.25:.8)/this.screen.unit,c=this.hero.y-(o?2.85:1.8)/this.screen.unit,h=Math.ceil(Math.max(this.screen.width,this.screen.height)+2*Rs)*2;for(;ve.length<=h;)ve.push(`${ve.length/2-Rs}px`);for(const l of this.pops){if(!l.on)continue;l.t+=t;let d=l.t/l.life;if(l.warning){d=1;for(const u of n)if(!(u.id!==l.warning||u.state!=="active"||u.act!=="windup"||u.actT<=0)){if(u.kind==="bombminion"&&u.fuse<0)break;l.x=A(u.px,u.x,i),l.y=A(u.py,u.y,i)+u.h+.42,d=1-u.actT/u.actLen;break}}if(d>=1){l.on=!1,l.el.style.opacity="0";continue}if(this.screen.project(l.x,l.y+(l.warning?.05*Math.sin(d*13):.76*(1-(1-d)**3)),.5,this.at),l.warning&&this.screen.portrait&&(this.at.x<6||this.at.x>this.screen.width-6)){l.left=-1/0,l.el.style.opacity="0";continue}const f=l.warning?.84+.22*Math.sin(d*8)**2+.17*d:.52+.67*T(d,0,.13)-.19*T(d,.13,.27),p=Math.min(this.screen.width/2,l.half);this.at.x=Math.max(p,Math.min(this.screen.width-p,this.at.x));const g=l.size*.7;if(this.at.y=Math.max(g,this.at.y),Math.abs(this.at.x-this.hero.x)<p+r&&this.at.y>c-g&&this.at.y<this.hero.y+g){const u=c-g,x=this.hero.y+g;this.at.y=u>=g&&(this.at.y-u<x-this.at.y||x+g>this.screen.height)?u:x}for(const u of this.pops){if(u===l)break;if(!u.on||Math.abs(u.left-this.at.x)>(u.half+p)*.9)continue;const x=(u.size+l.size)*.55;Math.abs(u.top-this.at.y)<x&&(this.at.y=Math.max(g,u.top-x))}this.screen.portrait&&(this.at.y=Math.min(this.screen.edgeBottom-g,Math.max(this.screen.edgeTop+g,this.at.y))),l.left=this.at.x,l.top=this.at.y;const m=l.el.style;m.setProperty("--x",ve[Math.round((this.at.x+Rs)*2)]??ve[0]),m.setProperty("--y",ve[Math.round((this.at.y+Rs)*2)]??ve[h]),m.setProperty("--s",Lo[Math.round(f*100)]),m.opacity=l.warning?"1":Lo[Math.min(100,Math.round((1-d)*300))]}}}const _o={speed:["QUICK FEET",[1,.5,.4]],power:["BIG SNOW",It],range:["LONG THROW",zt],giant:["GIANT!",[.5,1,.45]],candy:["",[1,.6,.8]],ticket:["GOLDEN TICKET",zt]},zi={x:0,z:0},pp=new Set(["freeze","ball_ready","thaw","kick","chain_link"]);class hn{constructor(t,e,i,n,a){this.models=e,this.hud=n,this.assets=a,this.screen=t,this.hero=new Zf(e),this.fx=new Mf(t.scene,e),this.actors=new _f(e,this.fx),this.boss=new jf(e,this.fx),this.scenery=new ep(e),this.text=new fp(i,t)}screen;fx;aim=new Tf;hero;actors;boss;scenery;lights=new xf;impact=new Qf;loop;text;time=0;wonT=-1;cpu=0;stage;static async create(t,e,i,n,a){const o=new uf,r=Promise.all([o.common(),o.floor(n,!0,!1),mf()]),c=new dp(t),[h,l,d]=await r;Et.uNoise.value=d;const f=()=>new Promise(m=>requestAnimationFrame(()=>m()));a("Preparing the castle..."),await f();const p=new Nf(c.scene);for(const m of[...h,...l.sets])p.install([m]),await f();const g=new hn(c,p,e,i,o);return await c.setTheme(n.theme,l.paint,f),g.stage=n,a("Getting the snow ready..."),g.fx.spray(0,0,{count:1}),await g.reheat(f),g.fx.clear(),g.scenery.build(n),g}prefetch(){this.assets.prefetch()}async reheat(t){this.models.resend(),this.fx.frame(0,this.time,40,9),await this.screen.warm(this.models.all(),t,!0)}activate(t){return this.stage?.theme!==t.theme||this.stage.boss?.kind!==t.boss?.kind?!1:(this.stage!==t&&this.scenery.build(t),this.stage=t,!0)}ready(t){return this.stage===t}async prepare(t,e){const{models:i,screen:n,stage:a}=this,o=a?.theme!==t.theme,r=a?.boss?.kind!==t.boss?.kind;if(o||r){const{sets:c,paint:h}=await this.assets.floor(t,o,r);await e();const l=o&&a?i.remove(a.theme):[];for(r&&a?.boss&&l.push(...i.remove(a.boss.kind));l.length;){for(const f of l.splice(0,4))for(const p of f.meshes)p.dispose(),p.geometry.dispose();await e()}h&&await n.setTheme(t.theme,h,e),await e();const d=i.install(c);r&&(this.boss.ko.prepare(i),i.has("dragon.wheels")&&d.push(i.get("dragon.wheels"))),await n.warm(d,e,!1)}await e(),this.scenery.build(t),this.stage=t}setStage(){this.screen.newStage(!!this.stage?.boss),this.fx.clear(),this.hero.reset(),this.actors.reset(),this.boss.reset(),this.text.clear(),this.lights.clear(),this.impact.reset(),this.wonT=-1}draw(t,e,i){const n=performance.now();t.state!=="playing"&&(e=1);const a=this.loop?.isInHitStop?.()?i*4:i,o=this.impact.advance(a);this.time+=o;const{time:r,models:c,lights:h,fx:l}=this;this.wonT>=0&&a>0&&(this.wonT+=a,v()<i*14&&l.emit(v()<.5?xt:Me,(v()-.5)*15,6.4,1,(v()-.5)*2,-2-v()*2,2.6,.12,.1,.6+v()*.4,.6+v()*.4,.5+v()*.5,1,0,.6,.2,v()*6,5)),Et.uTime.value=r;const d=t.player;this.screen.follow(t,e,i),c.begin(),this.scenery.frame(o,r,h,l),this.actors.draw(t,e,o,r,h,a),this.boss.draw(t,e,a,r,h),this.boss.arrival&&this.screen.shake(.27),this.boss.ko.impact&&(this.screen.shake(.32),this.text.show("KNOCKOUT!",0,2.5,48,"hot",.92)),this.aim.draw(t,l,e),this.hero.draw(d,e,o,r,this.wonT,t.enemies,l,d.onGround?Cr(t.stage,d.x,d.y):0,a),l.frame(o,r,this.screen.renderer.getPixelRatio()/this.screen.unit,Math.max(9,this.screen.unit*this.screen.height/2+1)),c.end(),zi.x=d.px+(d.x-d.px)*e,h.frame(r,zi);let f=0;for(const p of t.enemies)p.state==="rolling"&&p.onGround&&f++;i>0&&P.roll(i,f),this.screen.draw(a,zi.x,this.impact.zoom),this.text.frame(i,t,e),this.cpu=performance.now()-n}events(t,e,i){this.loop=i;for(const n of t)this.event(n,e,i);if(t.length&&this.impact.lastTarget(e))for(let n=0;n<38;n++)this.fx.emit(Me,(v()-.5)*16,6-v()*10,.8+v(),v()-.5,-2.2-v()*2,1.5,.11+v()*.11,.065,.84,.96,1,.92,0,.6,0,v()*6,v()*5-2.5)}event(t,e,i){const{fx:n,screen:a,hero:o,text:r,lights:c}=this,h=t.x,l=t.y+(pp.has(t.type)&&t.kind?.62:0),d=e.player;switch(t.type){case"jump":o.jump(),P.jump(),n.spray(h,l+.05,{count:7,speed:2.6,size:.13,life:.34,spread:1.4});break;case"land":{const f=t.value??6;o.land(f),P.land(f),n.spray(h,l+.05,{count:Math.round(3+f*.5),speed:1.5+f*.14,size:.13,life:.36,spread:1.5,gravity:6});break}case"shot":P.shot(),o.release(t.dir??d.facing),n.spray(h,l+.22,{count:4,speed:2.8,size:.09,life:.2,dir:d.facing>0?.2:2.94,spread:.5});break;case"freeze":!t.kind&&e.boss&&this.boss.hit(),P.freeze(t.value??1),n.frostRing(h,l,.75),n.spray(h,l,{shape:Me,count:3,speed:1.6,size:.13,life:.7,color:It,gravity:1.4,spin:5});break;case"ball_ready":P.ballReady(),i.hitStop(40),n.frostRing(h,l,1.03),n.spray(h,l,{shape:Me,count:5,speed:2.8,size:.115,life:.55,color:It,gravity:1.2,spin:6}),n.glow(h,l,1.1,.17,It,.29,-.35);break;case"thaw":P.thaw(),n.chunks(h,l,t.value?3:10,t.value?2.4:5),n.spray(h,l,{count:t.value?5:14,speed:4,size:.13,life:.4});break;case"kick":P.kick(),i.hitStop(60),a.shake(.11),o.contact(d,h,l),o.kick(3),n.ring(h,l,.86,.19,pt,.68),n.spray(h-(t.dir??1)*.5,l,{count:14,speed:6.8,size:.13,life:.34,dir:(t.dir??1)>0?.28:Math.PI-.28,spread:.62,z:.71}),n.spray(h-(t.dir??1)*.6,l,{shape:xt,count:6,speed:6,size:.085,life:.16,color:zt,add:.6,gravity:0});break;case"ride":o.kick(6),r.show("WHEE!",h,l+1.6,22,"ice");break;case"chain_link":case"sweep":{const f=t.combo??1;P.sweep(f),i.hitStop(Math.min(70,38+f*8)),a.shake(.07+Math.min(.16,f*.022)),this.hud.hitChain(f),r.show(`${t.value??0}`,h,l+.7,Math.min(46,20+f*4),f>=4?"hot":f>=2?"gold":""),n.spray(h,l,{count:7+f,speed:5,size:.14,life:.36,z:-.12}),n.spray(h,l,{shape:xt,count:5+f,speed:8,size:.1,life:.24,color:zt,add:.7,gravity:0}),n.ring(h,l,.9+f*.14,.26,zt),c.flash(h,l,1.2,[1,.8,.4],{power:1.5,radius:3.4,life:.24});break}case"ball_bounce":P.bounce(),a.shake(.1),n.spray(h+Math.sign(h)*.5,l+.62,{count:14,speed:5,size:.18,life:.42,dir:h>0?Math.PI:0,spread:1.2}),n.chunks(h,l+.56,4,3.4,(t.dir??0)*1.6);break;case"ball_drop":n.spray(h,l,{count:5,speed:2,size:.14,life:.4});break;case"ball_burst":{this.impact.burst(t.combo??1);const f=t.value??0;for(const p of e.enemies)p.state==="dead"&&(p.chainId||p.ballId)&&Math.abs(p.x-h)<.4&&Math.abs(p.y-l)<1.6&&this.actors.tumble(p.kind,h,l,-Math.sign(h));P.burst(f),i.hitStop(60),a.shake(.15+Math.min(.17,f*.035)),n.chunks(h,l,14+f*4,7.5),n.spray(h,l,{count:21+f*3,speed:7,size:.22,grow:.42,life:.48,gravity:4,drag:3.4}),n.spray(h,l,{shape:Me,count:10,speed:5,size:.2,life:1,color:It,gravity:2,spin:7}),n.ring(h,l,2.3,.34,pt),n.glow(h,l,2,.22,pt,.7),c.flash(h,l,1.5,[.7,.88,1],{power:2.6,radius:5,life:.3});break}case"wrap":P.wrap(),n.spray(h,5.9,{count:10,speed:2.4,size:.16,life:.5,dir:-Math.PI/2,spread:1.2,gravity:2});break;case"loot":{this.actors.items.collect(t.kind,h,l);const[f,p]=_o[t.kind??"candy"]??_o.candy;if(f?P.potion():P.loot(),t.kind!=="ticket"){const g=Math.max(l+1.5,d.y+(d.giantT>0?3.3:2.2));r.show(f||`${t.value}`,h,g,f?24:19,f?"mint":"",f?1.2:.8)}n.spray(h,l+.4,{shape:xt,count:9,speed:4,size:.12,life:.36,color:p,add:.5,gravity:0}),n.ring(h,l+.4,.9,.26,p),t.kind==="giant"&&o.kick(-9);break}case"potion_end":n.spray(d.x,d.y+.7,{count:8,speed:2,size:.12,life:.4});break;case"windup":P.windup(t.kind??""),r.show("!",h,l+1.3,30,"hot",.45,t.value);break;case"ember":P.ember(),n.spray(h,l+.24,{shape:ht,count:8,speed:3.4,size:.2,life:.22,color:zs,add:1,gravity:0}),c.flash(h,l,1,[1,.5,.15],{power:1.8,radius:3,life:.2});break;case"explode":t.kind==="boulder"?(P.bounce(),n.chunks(h,l+.3,10,5),n.spray(h,l+.3,{count:16,speed:4.6,size:.22,life:.46})):(P.boom(),i.hitStop(50),a.shake(.24),n.glow(h,l,2.2,.2,[1,.8,.45],1),n.spray(h,l,{shape:ht,count:20,speed:6.4,size:.55,life:.42,color:zs,add:1,gravity:-1}),n.spray(h,l,{count:14,speed:4,size:.4,grow:1.6,life:.8,color:[.42,.38,.46],alpha:.6,gravity:-1.4}),n.ring(h,l,1.9,.26,zt),c.flash(h,l,1.4,[1,.6,.2],{power:4,radius:6,life:.4}));break;case"boss_act":t.label==="roar"?(P.roar(),a.shake(.3)):t.label?.endsWith("_windup")?P.windup("boss"):t.label==="breath"?P.ember():t.label==="rest"&&r.show(e.boss?.kind==="dragon"?"CORE OPEN!":"NOW!",h,l+3.8,26,"mint",1.2);break;case"boss_hit":{const f=t.value??1;if(P.bossHit(f),i.hitStop(f>1?80:40),a.shake(f>1?.27:.1),this.boss.hit(),!e.boss?.alive)break;r.show(`-${f}`,h,l+.8,24+f*3,"hot",1),n.spray(h,l,{shape:xt,count:14,speed:9,size:.18,life:.3,color:zt,add:.7,gravity:0}),n.spray(h,l,{count:14,speed:5,size:.24,life:.5,color:e.boss?.kind==="dragon"?zs:pt}),n.ring(h,l,1.7,.28,pt);break}case"boss_slam":P.boom(),i.hitStop(60),a.shake(.32),this.boss.kick(5),n.chunks(h,l+.2,16,7),n.spray(h,l+.1,{count:23,speed:6,size:.19,life:.42,spread:1.5,z:-.35}),n.ring(h,l+.3,2.6,.3,pt);break;case"boss_phase":this.boss.phase(),n.ring(h,l+1.8,4,.5,Bs),e.boss?.kind==="yeti"&&this.boss.loseCrown(h,l);break;case"boss_defeat":P.boom(),i.hitStop(90),a.shake(.18),r.clear();break;case"player_hurt":P.hurt(),i.hitStop(80),a.shake(.3),o.kick(-8),n.spray(h,l+.7,{shape:xt,count:12,speed:8,size:.17,life:.3,color:Bs,add:.4,gravity:0}),n.spray(h,l+.7,{count:9,speed:4.4,size:.115,life:.36,z:-.22}),n.ring(h,l+.7,1.1,.215,Bs,.76);break;case"respawn":o.reset(),o.kick(4),n.spray(h,l+.6,{count:12,speed:3.4,size:.11,life:.5,z:-.16}),n.ring(h,l+.6,1.3,.32,It);break;case"wraith_spawn":P.hurry(),r.show("HURRY!",0,2,48,"mint",1.8);break;case"all_clear":P.clear(),a.shake(.2),r.show("PERFECT SWEEP!",0,1.4,50,"gold",2),r.show("+20,000",0,0,34,"gold",1.8);for(let f=0;f<5;f++)n.spray(-6+f*3,2.5,{shape:xt,count:12,speed:8,size:.16,life:.7,color:zt,add:.5});break;case"stage_clear":P.clear(),this.wonT=0,n.spray(d.x,d.y+1,{shape:xt,count:16,speed:7,size:.115,life:.65,z:-.35,color:zt,add:.4});break;case"game_over":o.defeat(),P.lose();break}}stats(){const t=this.screen.renderer.info.render;return{calls:t.calls,triangles:t.triangles,cpu:this.cpu}}}const up={walker:"A grumble rammed you. It crouches before it charges: jump then.",spitter:"Too close to a spitter. Throw snow from a distance.",jumper:"A spring-head landed on you. Keep moving while it is in the air.",bat:"A bat swooped in. It aims at where you stand: step aside.",bombminion:"You touched a live bomb. Three snow hits put it out.",bomb:"The bomb went off. Snow puts the fuse out.",ember:"An ember caught you. Jump when the mouth opens.",fireball:"The dragon’s fire got you. There is a gap between the flames.",boulder:"A boulder hit you. Watch where it comes down.",wave:"The shockwave got you. Jump when the King’s fists land.",fire:"You stood in the fire. Leave the glowing spot in time.",yeti:"The Yeti King is too heavy to wrestle. Roll balls at him.",dragon:"The dragon flew into you. Leave its row when it takes aim.",wraith:"Too slow! The wind wraith comes when a stage takes long."};P.listen();const G=new Xd(0);G.autoFrost=et.getSettings().autoAction["frost-roll"];let Lt=!1,Bi=!1,Zi=!1,dn=0,ue=null;const Co=new Set,st=new zd({gameId:"frost-roll",title:"Frost Roll",eyebrow:"01 · SNOW CASTLE",subtitle:"Three snow hits make a ball. Move up to it and tap to kick.",accentColor:"#2f7fc1",stageCount:mt.length,bossStages:mt.flatMap((s,t)=>s.boss?[t]:[]),controlsHint:"← → Move · Space or ↑ Jump · J or Click Throw / Kick · ↓ + J High kick · ↓ + Jump Drop down · P Pause",autoActionLabel:"AUTO THROW",onStartStage:s=>{s===0&&!hd()?Ur():pn(s)},onRetry:()=>{G.retry(),ls()},onNext:()=>{G.nextStage(),ls()},onPauseToggle:s=>{s&&!Lt||vt.setPaused(s)},onAutoActionToggle:s=>{G.autoFrost=s}});Se("Loading Snow Castle...");const fn=new Nc(zc),Dr=fn.mountTouchControls(st.appEl,{actionALabel:"SNOW",jumpLabel:"JUMP",accentColor:"#2f7fc1",layout:"platform",showUpDown:!0}),Gr=new _c(Dr),Hr=new Rc(st.appEl,()=>Lt&&!Ae&&!ge&&!vt.isPaused()),ie=()=>{fn.clear(),Gr.clear(),Hr.clear()};window.addEventListener("orientationchange",ie);const We=new Fc(st.stageWrap,Dr,()=>{Mr(),pn(0)});st.onTutorial=Ur;st.onLeaveFloor=()=>{Lt=!1,ue=null,We.hide(),window.clearTimeout(dn),ie(),P.pause(!0),vt.setPaused(!1)};const Js=new Dd(st.extraHud),Fr=new Hd(st.appEl),Vt={stage:1,lives:3,score:0,best:0,potions:{speed:0,power:0,range:0,giant:0},boss:null},qt={name:"",hp:1,max:1,marks:[],open:!1,chip:0,safe:!1,kind:"yeti"};let _t,Ae=!0,Qi=!1;function jr(){Qi&&(Qi=!1,_t.screen.resize())}let ge=!1,ce=!1,tn,Vs=!1;const Jt=()=>new Promise(s=>{tn=s});st.stageWrap.addEventListener("click",s=>{s.target.closest("#r5-stages-btn")&&(Lt=!1,ue=null,We.hide(),ie())},!0);function pn(s){G.startRun(s),ls()}function Ur(){G.startPractice(),ls()}function Wr(){const s=ue,t=es[Math.min(s.index,es.length-1)],e=matchMedia("(max-width: 900px), (pointer: coarse)").matches;We.lesson(s.index+1,es.length,e?t.touch:t.keys,s.praise>0,t.glow)}function mp(s){if(ue?.update(s)){if(!ue.done)return Wr();Mr(),ue=null,Lt=!1,ie(),We.show(od,()=>pn(0))}}function ls(){if(window.clearTimeout(dn),Zi=!1,ie(),st.hideModal(),ue=null,We.hide(),ge||ce||!_t.activate(G.stage)){Lt=!1,P.pause(!0),hs(!0);return}$r(),un()}async function hs(s){Ae=!0,Vs=document.hidden;const t=G.stage;try{s&&!ge?await bc(t,Jt):Se("Restoring the picture..."),await Jt(),s&&!_t.ready(t)&&await _t.prepare(t,Jt);do ce&&(ce=!1,await _t.reheat(Jt)),await Jt(),jr(),s&&$r(),_t.draw(G,s?1:Os,0),mn(0),await Jt(),ce||(await yc(Jt),ce||Do(),await Jt());while(ce);Ae=!1,s&&(un(),(Vs||document.hidden)&&vt.setPaused(!0))}catch(e){if(ge)return await Jt(),hs(s);Ho(e,()=>{hs(s)})}}function $r(){st.stageWrap.classList.toggle("fr-practice",G.practice),_t.setStage(),Js.reset(),Fr.start(G)}function un(){ie();const s=G.boss?.kind;if(s&&!Co.has(s)){Lt=!1,P.pause(!0),We.show(rd[s],()=>{Co.add(s),un()},s);return}Lt=!0,vt.setPaused(!1),P.start(G.stage.boss?"boss":G.stage.theme),G.practice?(ue=new dd(G),Wr()):st.showFloorBanner(G.stage);const t="frost-floor-"+G.stage.id;performance.clearMarks(t),performance.mark(t)}function xp(s){for(const t of s)if(t.type==="all_clear"&&(Zi=!0),t.type==="stage_clear"){Lt=!1;const e=et.getProgress("frost-roll").bestTimesMs[G.stageIndex],i=Bd(G,e,Zi);et.recordStageClear("frost-roll",G.stageIndex,G.score,i.stars,G.time*1e3),dn=window.setTimeout(()=>st.showWinModal(i),1050)}else t.type==="game_over"&&(Lt=!1,et.updateHighScore("frost-roll",G.score),st.showLoseModal({reason:up[t.label??""]??"The castle won this one.",score:G.score}))}const vt=new fd({fixedUpdate:s=>{if(!Lt||Ae||ge||vt.isPaused())return;const t=Hr.sample(Gr.sample(fn.sample(s)));if(t.pausePressed){vt.setPaused(!0);return}if(t.rewindPressed){G.retry(),ls();return}G.step(s,t);const e=G.drain();P.prepare(e,G.player,G.enemies),_t.events(e,G,vt),Js.events(e),P.flush(),xp(e),mp(s)},render:(s,t)=>{if(ge)return;if(Ae){const i=tn;tn=void 0,i?.();return}jr(),vt.isPaused()||(Os=s);const e=vt.isPaused()?0:vt.isInHitStop()?t*.25:t;Lt&&!vt.isPaused()&&_t.screen.pace(t),_t.draw(G,Os,e),Lt&&!vt.isPaused()&&Fr.frame(G,_t.screen,Os),mn(vt.isPaused()?0:t)},onPauseChange:s=>{s&&ie(),Lt&&P.pause(s),s&&Lt&&!st.isModalOpen()&&st.pauseFloor(G)}});function mn(s){const t=G.player;Bi!==t.y<-5.5&&(Bi=t.y<-5.5,st.stageWrap.classList.toggle("fr-wrapping",Bi)),Vt.stage=G.stage.id,Vt.lives=t.lives,Vt.score=G.score,Vt.best=G.bestChain,Vt.potions.speed=t.speedT,Vt.potions.power=t.powerT,Vt.potions.range=t.rangeT,Vt.potions.giant=t.giantT;const e=G.boss;Vt.boss=e?qt:null,e&&(qt.kind=e.kind,qt.name=e.kind==="yeti"?"YETI KING":"CLOCKWORK DRAGON",qt.hp=e.hp,qt.max=e.maxHp,qt.marks=e.kind==="yeti"?gp:wp,qt.open=e.act==="rest",qt.chip=e.chip,qt.safe=e.act==="roar"||e.act==="enter"),Js.frame(Vt,s)}let Os=1;const gp=[mr/mt[4].boss.hp],wp=[xr/mt[9].boss.hp,gr/mt[9].boss.hp];async function bp(){let s=0,t=!1;st.hideModal(),document.addEventListener("visibilitychange",()=>{document.hidden&&(Vs=!0)}),window.addEventListener("pagehide",()=>{Vs=!0,ie(),vt.setPaused(!0)}),st.canvasMount.addEventListener("webglcontextlost",e=>{e.preventDefault(),ge=ce=!0,ie(),vt.setPaused(!0),Se("Restoring the picture..."),s=window.setTimeout(()=>{Se("The picture could not be restored. Reload the game to try again.",()=>location.reload())},12e3)},!0),st.canvasMount.addEventListener("webglcontextrestored",()=>{clearTimeout(s),ge=!1,t&&!Ae&&hs(!1)},!0),Wd(st.stageWrap),_t=await hn.create(st.canvasMount,st.stageWrap,Js,G.stage,Se),new ResizeObserver(()=>{Qi=!0}).observe(st.canvasMount),_t.setStage(),_t.draw(G,1,0),mn(0),t=!0,vt.start(),ce&&await hs(!1),Ae=!1,st.showTitleScreen(),Do(),performance.mark("frost-play-ready"),_t.prefetch()}bp().catch(s=>Ho(s));
