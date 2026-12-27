import{B as Ye,a as ue,S as Ps,V as Un,b as Xo,C as cs,c as rl,d as ll,e as Le,U as cl,f as hl,g as $n,I as Yn,D as Kn,h as Wo,i as Uo,R as $o,L as hs,j as Yo,M as Xi,O as dl,k as fl,l as pl,P as ul,m as xl,W as ml,n as _s,o as gl,p as wl,q as yl,r as bl,s as kl,t as vl,T as Ml,N as Tl,u as El}from"./three-core-Bp_HEAwL.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();const Ko="frost-roll-prefs",Vn=new Set,Wi=(i,t)=>typeof i=="number"&&Number.isFinite(i)?Math.min(1,Math.max(0,i)):t,Ui=(i,t)=>typeof i=="boolean"?i:t;function Sl(){let i={};try{i=JSON.parse(globalThis.localStorage?.getItem(Ko)??"{}")??{}}catch{}const t=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1;return{music:Wi(i.music,.7),sfx:Wi(i.sfx,.9),shake:Ui(i.shake,!t),calm:Ui(i.calm,t)}}const Xt=Sl(),dt=Xt;function Ae(i){Xt.music=Wi(i.music,Xt.music),Xt.sfx=Wi(i.sfx,Xt.sfx),Xt.shake=Ui(i.shake,Xt.shake),Xt.calm=Ui(i.calm,Xt.calm);try{globalThis.localStorage?.setItem(Ko,JSON.stringify(Xt))}catch{}for(const t of Vn)t(Xt)}function ds(i){return Vn.add(i),()=>{Vn.delete(i)}}const Mt=document.getElementById("fr-loading"),Al=Mt.querySelector("p"),Cs=Mt.querySelector("button"),Ll=Mt.querySelector("i");function Pe(i,t){Mt.isConnected||document.body.append(Mt),document.querySelector(".r5-app")?.setAttribute("inert",""),Mt.classList.remove("fr-crossing"),Mt.style.removeProperty("opacity"),Mt.hidden=!1,Al.textContent=i,Ll.hidden=!!t,Cs.hidden=!t,Cs.onclick=t??null}function Vo(){document.querySelector(".r5-app")?.removeAttribute("inert"),Mt.hidden=!0}const Pl={castle:"#7274ab",ice:"#5496bc",candy:"#b0789e",forge:"#955f61"};async function qo(i,t){const e=performance.now(),n=dt.calm||matchMedia("(prefers-reduced-motion: reduce)").matches?0:125;let s=0;for(;Mt.classList.contains("fr-crossing");){const a=s*s*(3-2*s);if(Mt.style.opacity=String(t?1-a:a),s===1)break;await i(),s=n?Math.min(1,(performance.now()-e)/n):1}}async function _l(i,t){Pe("Loading "+i.name+"..."),Mt.style.setProperty("--tint",Pl[i.theme]),Mt.classList.add("fr-crossing"),await qo(t,!1)}async function Cl(i){Mt.classList.add("fr-arrived"),await qo(i,!0),Mt.classList.remove("fr-arrived","fr-crossing"),Mt.style.removeProperty("opacity")}function Jo(i,t=()=>location.reload()){console.error("Frost Roll could not start",i),Pe("Could not load the game. Check your connection and try again.",t)}function Zo(i){switch(i){case"jumper":case"bat":case"spitter":return i;case"bombminion":return"fuse";case"boss":return"warning";default:return"walker"}}const Qo=i=>i>=3?"freeze3":i===2?"freeze2":"freeze",tr=i=>Math.min(1,.58+i*.045),er=[30,30,50],qn=[20,40,30],Rs=Array.from({length:24},(i,t)=>[20,20,20+t*6]),ir=i=>Rs[Math.min(Rs.length-1,i)],it=(i,t=i,e)=>({cue:i,hook:t,buzz:e}),Rl={jump:it("jump"),land:it("land"),shot:it("shot"),freeze:it("freeze"),ball_ready:it("ballReady"),thaw:it("thaw"),kick:it("kick","kick",20),ride:{cue:"ride"},sweep:it("sweep","sweep",14),chain_link:it("link","sweep",14),ball_drop:{cue:"drop"},ball_bounce:it("bounce"),ball_burst:it("burst"),chain_end:{cue:"chainEnd"},wrap:it("wrap"),loot:it("loot"),potion_end:{cue:"expire"},windup:it("walker","windup"),ember:it("ember"),explode:it("boom","boom",40),boss_act:{cue:"warning"},boss_slam:it("slam","boom",40),boss_phase:{cue:"phase"},boss_defeat:it("defeat","boom",40),boss_hit:it("bossHit","bossHit",30),player_hurt:it("hurt","hurt",er),respawn:{cue:"respawn"},wraith_spawn:it("hurry"),all_clear:it("perfect","clear",qn),stage_clear:it("clear","clear",qn),game_over:it("lose")};function Jn(i,t={cue:"step"}){const e=Rl[i.type];switch(t.cue=e.cue,t.hook=e.hook,t.buzz=e.buzz,t.step=t.gain=void 0,i.type){case"land":t.gain=tr(i.value??6);break;case"freeze":t.cue=i.value==null?"chip":Qo(i.value);break;case"sweep":case"chain_link":t.step=i.combo;break;case"ball_burst":t.buzz=ir(i.value??0);break;case"chain_end":t.gain=(i.combo??1)<3?.45:1;break;case"loot":if(i.kind&&i.kind!=="candy")switch(t.hook="potion",i.kind){case"ticket":case"speed":case"power":case"range":t.cue=i.kind;break;default:t.cue="potion"}break;case"windup":t.cue=Zo(i.kind??"");break;case"explode":i.kind==="boulder"&&(t.cue="boulder",t.hook="bounce",t.buzz=void 0);break;case"boss_hit":(i.value??1)>2&&(t.cue="heavy");break;case"boss_act":if(i.label?.endsWith("_windup"))t.hook="windup";else switch(i.label){case"roar":t.cue=t.hook="roar";break;case"breath":t.cue="breath",t.hook="ember";break;case"rest":t.cue="open";break;case"throw":t.cue="toss";break;case"dive":case"rain":case"leap":t.cue=i.label;break;case"walk":t.cue="land",t.gain=.9;break;case"slam":case"dead":case"idle":return}break}return t}const nr="retro5_2026_v1";function Ge(){return{highScore:0,unlockedStage:1,starsByStage:{},bestTimesMs:{},customCount:0,lastPlayedAt:0}}function on(){return{version:1,settings:{muted:!1,musicVolume:.42,sfxVolume:.72,haptics:!0,visualTier:"ultra",autoAction:{"frost-roll":!0,"aero-pop":!0,"pogo-relic":!0,"turbo-ridge":!1,"crypt-digger":!1},cameraMode:"overview"},games:{"frost-roll":Ge(),"aero-pop":Ge(),"pogo-relic":Ge(),"turbo-ridge":Ge(),"crypt-digger":Ge()},ghosts:{},customLevels:{}}}function Rt(){try{const i=localStorage.getItem(nr);if(!i)return on();const t=JSON.parse(i),e=on();if(!t||typeof t!="object")return e;if(t.settings&&(e.settings={...e.settings,...t.settings,autoAction:{...e.settings.autoAction,...t.settings.autoAction??{}}}),t.games)for(const n of Object.keys(e.games))t.games[n]&&(e.games[n]={...Ge(),...t.games[n]});return t.ghosts&&(e.ghosts=t.ghosts),t.customLevels&&(e.customLevels=t.customLevels),e}catch{return on()}}function Re(i){try{localStorage.setItem(nr,JSON.stringify(i))}catch{}}const ct={load(){return Rt()},getSettings(){return Rt().settings},updateSettings(i){const t=Rt();return t.settings={...t.settings,...i,autoAction:i.autoAction?{...t.settings.autoAction,...i.autoAction}:t.settings.autoAction},Re(t),t.settings},setAutoAction(i,t){const e=Rt();e.settings.autoAction[i]=t,Re(e)},getProgress(i){return Rt().games[i]},recordStageClear(i,t,e,n=3,s){const a=Rt(),o=a.games[i];o.lastPlayedAt=Date.now(),e>o.highScore&&(o.highScore=e),t+1>o.unlockedStage&&(o.unlockedStage=t+1);const r=o.starsByStage[t]??0;if(n>r&&(o.starsByStage[t]=Math.min(3,Math.max(1,n))),s!==void 0&&s>0){const l=o.bestTimesMs[t];(!l||s<l)&&(o.bestTimesMs[t]=Math.round(s))}return Re(a),o},updateHighScore(i,t){const e=Rt(),n=e.games[i];n.lastPlayedAt=Date.now(),t>n.highScore&&(n.highScore=t,Re(e))},saveGhost(i,t){const e=Rt();e.ghosts[i]=t,Re(e)},loadGhost(i){return Rt().ghosts[i]??null},saveCustomLevels(i,t){const e=Rt();e.customLevels[i]=t,e.games[i].customCount=t.length,Re(e)},loadCustomLevels(i){return Rt().customLevels[i]??[]},getTotalStars(){const i=Rt();let t=0;for(const e of Object.keys(i.games))for(const n of Object.values(i.games[e].starsByStage))t+=n;return t},getTotalCleared(){const i=Rt();let t=0;for(const e of Object.keys(i.games))t+=Object.keys(i.games[e].starsByStage).length;return t}},Il={hub:{bpm:112,wave:"triangle",bass:[48,0,48,0,55,0,55,0,53,0,53,0,50,0,55,0],lead:[72,0,76,79,84,0,79,76,77,0,81,79,74,0,79,0]},"frost-roll":{bpm:132,wave:"square",bass:[50,0,57,0,53,0,57,0,55,0,62,0,52,0,57,0],lead:[74,77,81,0,84,81,77,0,79,81,82,81,79,76,74,0]},"aero-pop":{bpm:138,wave:"triangle",bass:[48,55,52,55,50,57,53,57,48,55,52,55,55,62,59,62],lead:[76,79,84,83,81,79,76,74,72,74,76,79,81,79,77,0]},"pogo-relic":{bpm:128,wave:"triangle",bass:[45,0,52,0,48,0,55,0,50,0,57,0,52,0,59,0],lead:[69,72,76,0,79,76,72,74,76,79,81,79,76,74,72,0]},"turbo-ridge":{bpm:146,wave:"sawtooth",bass:[40,40,43,40,45,45,43,40,38,38,41,38,43,43,45,43],lead:[64,0,67,69,71,0,69,67,62,0,65,67,69,71,76,0]},"crypt-digger":{bpm:118,wave:"triangle",bass:[43,0,50,48,46,0,53,50,45,0,52,50,43,0,48,46],lead:[67,70,74,0,72,70,67,0,69,72,75,74,72,69,67,0]}};function Is(i){return 440*Math.pow(2,(i-69)/12)}class Nl{ctx=null;masterGain=null;bgmGain=null;sfxGain=null;muted=!1;musicVol=.35;sfxVol=.72;haptics=!0;bgmTimer=null;bgmTheme=null;bgmStep=0;engineOsc=null;engineGain=null;lastSfxTime={};constructor(){const t=ct.getSettings();this.muted=t.muted,this.musicVol=t.musicVolume,this.sfxVol=t.sfxVolume,this.haptics=t.haptics}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.bgmGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.bgmGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.applyVolumes()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}applyVolumes(){if(!this.masterGain||!this.bgmGain||!this.sfxGain||!this.ctx)return;const t=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:1,t,.02),this.bgmGain.gain.setTargetAtTime(this.musicVol*.14,t,.04),this.sfxGain.gain.setTargetAtTime(this.sfxVol*.38,t,.02)}setMuted(t){this.muted=t,ct.updateSettings({muted:t}),this.applyVolumes()}isMuted(){return this.muted}toggleMute(){return this.setMuted(!this.muted),this.muted}vibrate(t){if(!(!this.haptics||this.muted))try{navigator.vibrate?.(t)}catch{}}throttle(t,e){const n=performance.now(),s=this.lastSfxTime[t]??0;return n-s<e?!1:(this.lastSfxTime[t]=n,!0)}startBgm(t){this.bgmTheme=t,this.bgmTimer!==null&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null);const e=Il[t],n=60/e.bpm/2*1e3;this.bgmStep=0,this.bgmTimer=window.setInterval(()=>{if(!this.ctx||this.ctx.state!=="running"||this.muted||document.hidden||!this.bgmGain)return;const s=this.ctx.currentTime,a=e.bass[this.bgmStep%e.bass.length],o=e.lead[this.bgmStep%e.lead.length];if(a>0){const r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(Is(a),s),l.gain.setValueAtTime(.45,s),l.gain.exponentialRampToValueAtTime(.001,s+n/1e3*.92),r.connect(l).connect(this.bgmGain),r.start(s),r.stop(s+n/1e3)}if(o>0){const r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type=e.wave,r.frequency.setValueAtTime(Is(o),s);const h=this.ctx.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(e.wave==="sawtooth"?1400:2200,s),l.gain.setValueAtTime(.22,s),l.gain.exponentialRampToValueAtTime(.001,s+n/1e3*.85),r.connect(h).connect(l).connect(this.bgmGain),r.start(s),r.stop(s+n/1e3)}this.bgmStep+=1},n)}stopBgm(){this.bgmTimer!==null&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null)}tone(t,e,n,s="sine",a=.5,o){if(o&&!this.throttle(o,35)||!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running")return;const r=this.ctx.currentTime,l=this.ctx.createOscillator(),h=this.ctx.createGain();l.type=s,l.frequency.setValueAtTime(Math.max(40,t),r),e!==t&&l.frequency.exponentialRampToValueAtTime(Math.max(40,e),r+n),h.gain.setValueAtTime(a,r),h.gain.exponentialRampToValueAtTime(.001,r+n),l.connect(h).connect(this.sfxGain),l.start(r),l.stop(r+n+.02)}noise(t,e=1200,n=.35,s){if(s&&!this.throttle(s,45)||!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running")return;const a=this.ctx.currentTime,o=Math.max(1,Math.floor(this.ctx.sampleRate*t)),r=this.ctx.createBuffer(1,o,this.ctx.sampleRate),l=r.getChannelData(0);for(let f=0;f<o;f++)l[f]=Math.random()*2-1;const h=this.ctx.createBufferSource();h.buffer=r;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(e,a);const d=this.ctx.createGain();d.gain.setValueAtTime(n,a),d.gain.exponentialRampToValueAtTime(.001,a+t),h.connect(c).connect(d).connect(this.sfxGain),h.start(a)}playJump(){this.tone(240,560,.12,"triangle",.55,"jump")}playShot(){this.tone(520,290,.08,"sine",.38,"shot"),this.noise(.05,1900,.16,"shotn")}playBubbleBlow(){this.tone(320,680,.09,"sine",.42,"blow")}playBubblePop(t=0){const e=Math.pow(2,Math.min(12,t)/12);this.tone(380*e,920*e,.085,"sine",.6),this.noise(.04,2400*e,.22),this.vibrate(10)}playComboHit(t){const e=Math.pow(2,Math.min(14,t)/12);this.tone(260*e,520*e,.12,"triangle",.62),this.vibrate(14)}playKick(){this.tone(180,75,.13,"square",.55,"kick"),this.noise(.09,650,.35,"kickn"),this.vibrate(18)}playBounce(t=!1){const e=t?310:220;this.tone(e,e*2.4,t?.18:.12,"triangle",.65,"bounce"),this.vibrate(t?18:10)}playCollect(t=0){const e=Math.pow(2,Math.min(10,t)/12);this.tone(660*e,990*e,.09,"sine",.45,"collect")}playDig(){this.tone(190,90,.16,"sawtooth",.35,"dig"),this.noise(.14,900,.32,"dign"),this.vibrate(12)}playHurt(){this.tone(320,95,.28,"sawtooth",.58,"hurt"),this.noise(.18,420,.28,"hurtn"),this.vibrate([25,30,40])}playWin(){[523.25,659.25,783.99,1046.5].forEach((e,n)=>{window.setTimeout(()=>this.tone(e,e*1.01,.24,"triangle",.58),n*95)}),this.vibrate([20,40,30])}playLose(){[392,349.23,311.13,261.63].forEach((e,n)=>{window.setTimeout(()=>this.tone(e,e*.94,.28,"sawtooth",.35),n*115)})}playCoolStrip(){this.tone(640,1320,.22,"sine",.45,"cool"),this.noise(.18,3200,.25,"cooln")}updateBikeEngine(t,e,n,s){if(!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running"){this.engineGain&&this.ctx&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.05);return}if(!t){this.engineGain&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.06);return}if(!this.engineOsc||!this.engineGain){this.engineOsc=this.ctx.createOscillator(),this.engineOsc.type="sawtooth";const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=520,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineOsc.connect(o).connect(this.engineGain).connect(this.sfxGain),this.engineOsc.start()}const a=55+e*105+(n?42:0)+s*24;this.engineOsc.frequency.setTargetAtTime(a,this.ctx.currentTime,.04),this.engineGain.gain.setTargetAtTime(n?.22:.12,this.ctx.currentTime,.05)}}const lt=new Nl,sr=24e3,ar={step:[105,-35,"snow",0],jump:[225,-24,"wood",1],land:[165,-29,"snow",1],shot:[145,-28,"snow",1],freeze:[210,-25,"glass",1],freeze2:[235,-25,"glass",1],freeze3:[255,-25,"glass",1],ballReady:[475,-21,"glass",2],thaw:[345,-24,"wood",1],kick:[290,-20,"drum",2],roll:[240,-33,"snow",0],ride:[420,-23,"wood",1],sweep:[325,-20,"glass",2],link:[325,-20,"glass",2],bounce:[215,-25,"drum",1],drop:[180,-29,"wood",1],burst:[570,-19,"drum",2],chainEnd:[420,-24,"glass",1],wrap:[395,-24,"wood",1],loot:[235,-26,"glass",1],potion:[620,-22,"glass",2],ticket:[470,-23,"glass",1],expire:[425,-25,"wood",1],walker:[300,-23,"wood",2],jumper:[305,-24,"wood",1],bat:[265,-24,"glass",2],spitter:[330,-23,"wood",2],fuse:[525,-22,"snow",2],ember:[290,-24,"snow",1],boom:[640,-19,"drum",2],boulder:[315,-23,"drum",1],warning:[510,-21,"wood",2],roar:[960,-19,"drum",2],breath:[640,-22,"snow",2],dive:[520,-22,"wood",2],rain:[635,-22,"snow",2],leap:[350,-23,"drum",1],toss:[350,-23,"wood",1],open:[530,-22,"glass",2],slam:[660,-19,"drum",2],phase:[580,-22,"glass",2],defeat:[1230,-19,"drum",3],bossHit:[325,-21,"drum",2],heavy:[430,-19,"drum",2],chip:[135,-27,"glass",1],hurt:[490,-19,"wood",3],respawn:[620,-23,"glass",1],hurry:[970,-21,"wood",2],perfect:[820,-21,"glass",2],clear:[1260,-19,"glass",3],lose:[1440,-20,"wood",3]},zl=Object.keys(ar);function or(i){switch(i){case"step":case"shot":case"land":case"roll":case"freeze":case"freeze2":case"freeze3":case"chip":case"jump":case"loot":case"bounce":return 3;case"link":case"sweep":return 11;default:return 1}}zl.flatMap(i=>Array.from({length:or(i)},(t,e)=>({cue:i,index:e})));const Ve=i=>i==="win"||i==="lose"||i==="ending";function Bl(){return Float32Array.from({length:2049},(i,t)=>{const e=(t-1024)/1024;return Math.abs(e)<.7?e:Math.sign(e)*(.7+.18*Math.tanh((Math.abs(e)-.7)/.18))})}function Ol(i){const t=i.createGain(),e=i.createGain(),n=i.createGain(),s=i.createGain(),a=i.createWaveShaper();return a.curve=Bl(),t.gain.value=e.gain.value=n.gain.value=0,s.connect(e),e.connect(i.createStereoPanner()).connect(t),n.connect(t),t.connect(a).connect(i.destination),{ctx:i,gate:t,music:e,fx:n,duck:s}}function Ns(i,t){const e=i.createBuffer(1,t.length,sr);return e.copyToChannel(t,0),e}function $t(i,t,e,n=.005){const s=i.value;i.cancelAndHoldAtTime?i.cancelAndHoldAtTime(t):i.cancelScheduledValues(t),i.setValueAtTime(s,t),i.linearRampToValueAtTime(e,t+n)}class wi{constructor(t,e){this.ctx=t,this.level=t.createGain(),this.pan=t.createStereoPanner(),this.level.connect(this.pan).connect(e)}ui=!1;source;level;pan;release=()=>{this.source=void 0};play(t,e,n,s,a,o=!1,r=!1){if(this.source)return!1;this.ui=r;const l=this.source=this.ctx.createBufferSource();l.buffer=t,l.loop=o,l.playbackRate.value=s,l.connect(this.level),this.pan.pan.value=zs(e);const h=this.ctx.currentTime;return this.level.gain.cancelScheduledValues(h),this.level.gain.setValueAtTime(n,h),l.onended=this.release,l.start(h+a),!0}stop(t=!1){if(!this.source||t&&this.ui)return;const e=this.ctx.currentTime;$t(this.level.gain,e,0),this.source.stop(e+.005)}roll(t,e,n){if(!this.source)return;const s=this.ctx.currentTime;$t(this.level.gain,s,e),$t(this.pan.pan,s,zs(t)),$t(this.source.playbackRate,s,n)}}const zs=i=>Math.min(.67,Math.max(-.67,i/12));class Dl{constructor(t,e,n,s,a,o){this.bus=t,this.song=e;const{ctx:r,duck:l}=t,{score:h,rhythm:c}=e;this.level=r.createGain(),this.level.connect(l),this.main=r.createBufferSource(),this.main.buffer=h,this.main.loop=!0,this.main.connect(this.level),this.main.onended=()=>o(this),c&&(this.pulse=r.createBufferSource(),this.pulse.loop=!0,this.pulse.buffer=c,this.pulse.playbackRate.value=8*c.duration/h.duration,this.layer=r.createGain(),this.layer.gain.value=a?1:0,this.pulse.connect(this.layer).connect(this.level)),this.started=r.currentTime,this.level.gain.setValueAtTime(0,this.started),this.level.gain.linearRampToValueAtTime(1,this.started+s),this.main.start(this.started,n%h.duration),this.pulse&&c&&this.pulse.start(this.started,n*this.pulse.playbackRate.value%c.duration)}started;level;layer;pulse;main;intensity(t){this.layer&&$t(this.layer.gain,this.bus.ctx.currentTime,t?1:0,.085)}stop(t){const e=this.bus.ctx.currentTime;return $t(this.level.gain,e,0,t),this.main.stop(e+t),this.pulse?.stop(e+t),e-this.started}}const Hl=new Set(["kick","burst","boom","slam","roar","heavy","bossHit","hurt","perfect","defeat"]),yi=[1,.984,1.018,.993],Bs=10**(-5/20);class Fl{bus;common;worker;waiting=[];effects={};accents={};slots=[];jingles=[];bed;lastSpeed=0;lastX=0;balls=0;counts={};last={};theme;song;track;fading=new Set;offset=0;nextChain=0;intense=!1;paused=!1;result;pendingUi;enabled=!1;muted=lt.isMuted();listening=!1;wake=()=>{if(!this.bus||document.hidden)return;const{ctx:t}=this.bus,e=t.state;(e==="suspended"||e==="interrupted")&&t.resume().catch(()=>{})};unlock=t=>{if(!(!t.isTrusted||document.hidden)){if(!this.bus){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;try{this.bus=Ol(new e({latencyHint:"interactive"}))}catch{return}const{ctx:n,fx:s,music:a}=this.bus;n.addEventListener("statechange",this.wake);for(let o=0;o<17;o++)this.slots.push(new wi(n,s));this.jingles.push(new wi(n,a),new wi(n,a)),this.bed=new wi(n,s),ds(this.volumes),this.volumes(),this.sync();for(const o of this.waiting)this.receive(o);this.waiting.length=0,!this.common&&!this.accents.tap&&this.preload(),this.theme&&this.load(this.theme)}this.wake()}};listen(){if(!this.listening){this.listening=!0,this.preload();for(const t of["pointerdown","touchend","keydown","click"])window.addEventListener(t,this.unlock,!0);document.addEventListener("visibilitychange",()=>{this.wake(),this.sync()}),window.addEventListener("pageshow",this.wake),window.addEventListener("focus",this.wake),window.addEventListener("storage",()=>this.setMute(ct.getSettings().muted)),window.addEventListener("click",()=>this.sync())}}volumes=()=>{if(!this.bus)return;const{ctx:t,music:e,fx:n}=this.bus;$t(e.gain,t.currentTime,dt.music),$t(n.gain,t.currentTime,dt.sfx)};sync(){this.setMute(lt.isMuted())}setMute(t){if(this.muted=t,!this.bus?.gate)return;const e=!document.hidden&&!this.muted;e!==this.enabled&&(this.enabled=e,$t(this.bus.gate.gain,this.bus.ctx.currentTime,e?1:0),e?this.playTrack():(this.stopTrack(.005),this.silence()))}pause(t){this.paused!==t&&(this.paused=t,t?(this.stopTrack(.005),this.silence()):(this.wake(),this.sync(),this.playTrack()))}start(t){lt.stopBgm();const e=t!==this.theme;e&&(this.song=void 0,this.theme=t),this.offset=this.nextChain=0,this.result=void 0,this.pendingUi&&Ve(this.pendingUi)&&(this.pendingUi=void 0),this.paused=!1,this.intensity(!1),this.counts={},this.last={},this.bus&&(this.silence(!0),$t(this.bus.duck.gain,this.bus.ctx.currentTime,1),this.sync(),e||!this.song&&!this.worker?this.load(t):this.playTrack())}preload(){try{const t=this.common=new Worker(new URL(""+new URL("worker-5zwf6AcA.js",import.meta.url).href,import.meta.url),{type:"module"});t.onmessage=({data:e})=>{this.bus?this.receive(e):this.waiting.push(e)},t.onerror=()=>{this.common=void 0},t.postMessage("common")}catch{this.common=void 0}}receive(t){if(!this.bus)return;const{id:e,index:n,samples:s}=t,a=Ns(this.bus.ctx,s);n<0?(this.accents[e]=a,e===this.pendingUi&&(this.pendingUi=void 0,this.accent(e,0,0,!0))):((this.effects[e]??=[])[n]=a,e==="roll"&&n===0&&this.bed?.play(a,0,0,1,0,!0))}load(t){if(!this.bus)return;this.worker?.terminate();const{ctx:e}=this.bus;let n;try{const s=this.worker=new Worker(new URL(""+new URL("worker-5zwf6AcA.js",import.meta.url).href,import.meta.url),{type:"module"});s.onerror=()=>{this.worker===s&&(this.worker=void 0)},s.onmessage=({data:a})=>{if(this.worker!==s)return;const{id:o,samples:r}=a;if(o==="rhythm"){n=Ns(e,r);return}if(o!=="score"){this.receive(a);return}const l=e.createBuffer(1,r.length,sr);let h=0;const c=()=>{if(this.worker!==s)return;const d=Math.min(h+65536,r.length);l.copyToChannel(r.subarray(h,d),0,h),h=d,h<r.length?setTimeout(c,0):(this.worker=void 0,this.song={score:l,rhythm:n},this.playTrack())};c()},s.postMessage(t)}catch{this.worker=void 0}}playTrack(){if(!this.bus||!this.enabled||!this.song||this.paused||this.result||this.track?.song===this.song||this.fading.size)return;const t=!!this.track;t&&this.stopTrack(.6),this.track=new Dl(this.bus,this.song,t?0:this.offset,t?.6:.005,this.intense,this.released),t&&(this.offset=0)}released=t=>{this.fading.delete(t),this.playTrack()};stopTrack(t){if(this.track){for(const e of this.fading)e.stop(.005);this.fading.add(this.track),this.offset+=this.track.stop(t),this.track=void 0}}intensity(t){t!==this.intense&&(this.intense=t,this.track?.intensity(t))}silence(t=!1){for(const e of this.slots)e.stop(t);for(const e of this.jingles)e.stop();this.roll(0,1,0)}roll(t,e,n){(!this.bed||!this.effects.roll||!this.enabled||this.paused||this.result)&&(n=0),!(n===this.balls&&(!n||t===this.lastX&&e===this.lastSpeed))&&(this.balls=n,this.lastX=t,this.lastSpeed=e,this.bed?.roll(t,n?Math.min(1.24,.92+n*.08):0,e))}ui(t){if(Ve(t)){if(this.result===t)return;this.result=t,this.stopTrack(.3),this.roll(0,1,0);for(const e of this.jingles)e.stop()}this.enabled&&(this.accents[t]?this.accent(t,0,0,!0):(!this.pendingUi||!Ve(this.pendingUi)||Ve(t))&&(this.pendingUi=t))}accent(t,e,n=0,s=!1){const a=this.accents[t];if(!a||!this.enabled)return;if(Ve(t)){for(const r of this.jingles)if(r.play(a,e,1,1,0))break;return}const o=this.counts[t]??0;this.counts[t]=o+1,this.trigger(a,s?3:2,e,1,yi[o%yi.length],n,s)}play(t,e=0,n=1,s=1,a){if(!this.enabled||!this.bus||!this.theme||this.paused||this.result)return;const{ctx:o,duck:r}=this.bus,l=o.currentTime,h=t==="link"||t==="sweep";if(!h&&l-(this.last[t]??-1)<.033)return;if(this.last[t]=l,a&&navigator.userActivation?.hasBeenActive!==!1&&lt.vibrate(a),t==="clear"||t==="lose"){this.ui(t==="clear"?"win":"lose");return}if(t==="range"||t==="speed"||t==="power"||t==="heart"||t==="scatter"){this.accent(t,e);return}if(dt.sfx<=0)return;Hl.has(t)&&($t(r.gain,l,Bs),r.gain.setValueAtTime(Bs,l+.295),r.gain.linearRampToValueAtTime(1,l+.3));const c=this.counts[t]??0;this.counts[t]=c+1;const d=h?Math.max(0,Math.min(10,n-1)):c%or(t),f=this.effects[t]?.[d]??this.effects[t]?.[0]??this.accents.tap;let p=0;(t==="kick"||h)&&(p=h?Math.min(.04,Math.max(0,this.nextChain-l)):0,this.nextChain=l+p+.02),f&&this.trigger(f,ar[t][3],e,s,yi[c%yi.length],p),t==="hurt"&&this.accent("heart",e,.19),(t==="burst"||t==="perfect"||t==="sweep"&&n===1)&&this.accent("scatter",e,.115)}trigger(t,e,n,s,a,o,r=!1){const l=this.slots.length-(3-e)*2;for(let h=0;h<l&&!this.slots[h].play(t,n,s,a,o,!1,r);h++);}}const T={playerHw:.36,playerH:1.3,runSpeed:5.8,groundAccel:62,groundBrake:78,airAccel:44,jumpV:13.4,gravityUp:28,gravityDown:36,maxFall:17,jumpCut:.45,jumpBuffer:.1,coyote:.08,dropTime:.22,shotCooldown:.22,kickReach:.55,pushSpeed:2.9,autoKickPush:.42,hurtTime:.7,invuln:2.2,maxLives:5,rideMax:2.6,rideJump:1.12,speedMul:1.3,giantTime:7,potionTime:20,shotSpeed:11.5,shotLift:1.6,shotGravity:9.5,shotLife:.4,shotLifeFar:.68,shotR:.22,thawTime:3.8,ballTime:8.5,ballShake:1.5,ballR:.66,rollSpeed:10.6,rollMin:8,rollMax:15,rollGravity:30,slopeAccel:9,kickHop:1.5,highKick:14.2,rollReturn:6,maxBounces:3,maxWraps:3,rollTime:7,freezePts:20,ballPts:100,chainBase:500,chainMax:8e3,wraithTime:100,wraithSpeed:1.9,finishRoll:.85,clearDelay:1.1},rr=1/60,hi={walker:[.5,1.05],spitter:[.56,.95],jumper:[.44,1.25],bat:[.5,.8],bombminion:[.44,1.05],yeti:[1.3,3.5],dragon:[1.7,2.9]},O=1/30,Wt=new Fl;let rn=0,Ie=0,ln=0,cn=1,Zt;const $i=Object.create(null),Zn={cue:"step"};function lr(i,t){Wt.play(i.cue,t,i.step,i.gain,i.buzz)}function at(i,t,e=1,n=1,s){if(Zt)for(let a=$i[i]??0;a<Zt.length;a++){const o=Zt[a],r=Jn(o,Zn);if(r?.hook===i){$i[i]=a+1,lr(r,o.x);return}}Wt.play(t,0,e,n,s)}const _={listen(){Wt.listen()},ui(i){Wt.ui(i)},menu(i){Wt.start(i)},start(i){rn=Ie=ln=0,cn=1,Zt=void 0,Wt.start(i)},pause(i){Wt.pause(i)},sync(){Wt.sync()},prepare(i,t,e){Zt=i;const n=Math.floor(t.walked*4.7/Math.PI);n>rn&&t.onGround&&t.state==="normal"&&Wt.play("step",t.x),rn=n;let s=0,a=0,o=0,r=0;for(let l=0;l<e.length;l++){const h=e[l];h.state!=="dead"&&r++,h.state==="rolling"&&h.onGround&&(s+=h.x,a+=Math.abs(h.vx),o++)}ln=o?s/o:0,cn=o?a/(T.rollSpeed*o):1;for(let l=0;l<i.length;l++){const h=i[l],c=Jn(h,Zn)?.hook;c&&($i[c]=0),!((h.combo??0)<3)&&(h.type==="sweep"||h.type==="chain_link"?(h.combo===3||Ie===0)&&Ie++:h.type==="chain_end"&&Ie&&Ie--)}Wt.intensity(Ie>0||r<=1)},flush(){if(Zt){for(let i=0;i<Zt.length;i++){const t=Zt[i],e=Jn(t,Zn);e&&(!e.hook||i>=$i[e.hook])&&lr(e,t.x)}Zt=void 0}},jump(){at("jump","jump")},land(i){at("land","land",1,tr(i))},shot(){at("shot","shot")},freeze(i){at("freeze",Qo(i))},ballReady(){at("ballReady","ballReady")},thaw(){at("thaw","thaw")},kick(){at("kick","kick",1,1,20)},roll(i,t){Wt.roll(ln,cn,t)},sweep(i){at("sweep","sweep",i,1,14)},bounce(){at("bounce","bounce")},burst(i){at("burst","burst",1,1,ir(i))},loot(){at("loot","loot")},potion(){at("potion","potion")},windup(i){at("windup",Zo(i))},ember(){at("ember","ember")},boom(){at("boom","boom",1,1,40)},roar(){at("roar","roar")},bossHit(i){at("bossHit",i>2?"heavy":"bossHit",1,1,30)},chip(){at("chip","chip")},hurt(){at("hurt","hurt",1,1,er)},wrap(){at("wrap","wrap")},hurry(){at("hurry","hurry")},clear(){at("clear","clear",1,1,qn)},lose(){at("lose","lose")}};class Gl{constructor(t){this.deck=t;const e=t.querySelector(".r5-dpad-cross");this.left=e.querySelector('[aria-label="Left"]'),this.right=e.querySelector('[aria-label="Right"]'),e.addEventListener("pointerdown",s=>{s.target!==this.left&&s.target!==this.right||(s.preventDefault(),s.stopPropagation(),this.pointer===-1&&(this.pointer=s.pointerId,e.setPointerCapture(s.pointerId),this.mid=(this.left.getBoundingClientRect().right+this.right.getBoundingClientRect().left)/2,this.turn(s.target===this.left?-1:1)))},!0),e.addEventListener("pointermove",s=>{if(this.pointer!==s.pointerId)return;const a=s.clientX-this.mid;Math.abs(a)>5&&Math.sign(a)!==this.held&&this.turn(Math.sign(a))});const n=s=>{this.pointer===s.pointerId&&(this.pointer=-1,this.held=0,this.left.classList.remove("is-active"),this.right.classList.remove("is-active"))};e.addEventListener("pointerup",n),e.addEventListener("lostpointercapture",n),window.addEventListener("pointercancel",()=>this.clear()),window.addEventListener("blur",()=>this.clear()),t.closest(".r5-app")?.addEventListener("contextmenu",s=>s.preventDefault())}pointer=-1;mid=0;held=0;tap=0;left;right;turn(t){this.tap=this.held=t,this.left.classList.toggle("is-active",t<0),this.right.classList.toggle("is-active",t>0)}sample(t){const e=this.held||this.tap;return this.tap=0,e&&(t.moveX=e,t.left=e<0,t.right=e>0),t}clear(){this.pointer=-1,this.tap=this.held=0;for(const t of this.deck.querySelectorAll(".is-active"))t.classList.remove("is-active")}}const jl="button, a, input, select, label";class Xl{down=!1;tap=!1;constructor(t,e,n=window){t.addEventListener("pointerdown",a=>{const o=a;o.pointerType!=="mouse"||o.button!==0||!e()||o.target.closest(jl)||(o.preventDefault(),this.down=this.tap=!0)});const s=a=>{const o=a;o.pointerType==="mouse"&&!(o.buttons&1)&&(this.down=!1)};n.addEventListener("pointerup",s),n.addEventListener("pointermove",s),n.addEventListener("pointercancel",()=>this.clear()),n.addEventListener("blur",()=>this.clear())}sample(t){return this.tap&&(t.actionAPressed=!0),(this.tap||this.down)&&(t.actionAHeld=!0),this.tap=!1,t}clear(){this.down=this.tap=!1}}function Wl(i){return i==="dig"?{jump:["Space","KeyG","KeyK"],actionA:["KeyZ","KeyQ","KeyJ"],actionB:["KeyX","KeyE","KeyL","KeyC"]}:{jump:["Space","KeyK","KeyZ"],actionA:["KeyJ","KeyX","Enter","ShiftLeft","ShiftRight"],actionB:["KeyL","KeyC","KeyE","KeyQ"]}}const Ne=.115,Os=200;class Ul{state={left:!1,right:!1,up:!1,down:!1,moveX:0,moveY:0,jumpHeld:!1,jumpPressed:!1,actionAHeld:!1,actionAPressed:!1,actionBHeld:!1,actionBPressed:!1,pausePressed:!1,rewindPressed:!1,jumpBufferTimer:0,actionABufferTimer:0,actionBBufferTimer:0};keys=new Set;touchFlags={left:!1,right:!1,up:!1,down:!1,jump:!1,actionA:!1,actionB:!1};taps=new Map;prevPad={jump:!1,a:!1,b:!1,start:!1};touchStickX=0;touchStickY=0;touchRoot=null;externalPauseQueued=!1;externalRewindQueued=!1;enabled=!0;keymapMode="default";onKeyDown=t=>{const e=t.code;if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e)){const n=t.target;(!n||n.tagName!=="INPUT"&&n.tagName!=="TEXTAREA"&&n.tagName!=="SELECT")&&t.preventDefault()}t.repeat||this.taps.set(e,performance.now()),this.keys.add(e)};onKeyUp=t=>{this.keys.delete(t.code)};onCancelAll=()=>{this.clear()};jumpHold;upJumps;jumpHoldLeft=0;prevUp=!1;upJumping=!1;constructor(t){t?.keymapMode&&(this.keymapMode=t.keymapMode),this.jumpHold=t?.jumpHold??0,this.upJumps=t?.upJumps??!1,window.addEventListener("keydown",this.onKeyDown,{passive:!1}),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onCancelAll),window.addEventListener("pointercancel",this.onCancelAll),document.addEventListener("visibilitychange",()=>{document.hidden&&this.clear()})}setKeymapMode(t){this.keymapMode=t}setEnabled(t){this.enabled=t,t||this.clear()}clear(){this.keys.clear(),this.taps.clear(),this.touchFlags={left:!1,right:!1,up:!1,down:!1,jump:!1,actionA:!1,actionB:!1},this.touchStickX=0,this.touchStickY=0,this.jumpHoldLeft=0,this.prevUp=this.upJumping=!1,this.state.left=this.state.right=this.state.up=this.state.down=!1,this.state.moveX=0,this.state.moveY=0,this.state.jumpHeld=this.state.jumpPressed=!1,this.state.actionAHeld=this.state.actionAPressed=!1,this.state.actionBHeld=this.state.actionBPressed=!1,this.state.jumpBufferTimer=0,this.state.actionABufferTimer=0,this.state.actionBBufferTimer=0}queuePause(){this.externalPauseQueued=!0}queueRewind(){this.externalRewindQueued=!0}triggerVirtualPress(t){t==="jump"&&(this.state.jumpBufferTimer=Ne),t==="actionA"&&(this.state.actionABufferTimer=Ne),t==="actionB"&&(this.state.actionBBufferTimer=Ne)}consumeJumpBuffer(){return this.state.jumpBufferTimer>0?(this.state.jumpBufferTimer=0,!0):!1}consumeActionABuffer(){return this.state.actionABufferTimer>0?(this.state.actionABufferTimer=0,!0):!1}consumeActionBBuffer(){return this.state.actionBBufferTimer>0?(this.state.actionBBufferTimer=0,!0):!1}sample(t){const e=this.state;if(!this.enabled)return e.jumpPressed=e.actionAPressed=e.actionBPressed=!1,e.pausePressed=this.externalPauseQueued,this.externalPauseQueued=!1,e;const n=performance.now(),s=D=>D.some(X=>this.taps.has(X)&&(this.keys.has(X)||n-this.taps.get(X)<Os)),a=D=>D.some(X=>this.keys.has(X))||s(D),o=D=>this.touchFlags[D]||r(D),r=D=>n-(this.taps.get(`touch:${D}`)??-1/0)<Os;let l=0,h=0,c=!1,d=!1,f=!1,p=!1;const m=navigator.getGamepads?.()??[];for(const D of m){if(!D||!D.connected)continue;const X=D.axes[0]??0,q=D.axes[1]??0;Math.abs(X)>.22&&(l=X),Math.abs(q)>.22&&(h=-q),D.buttons[14]?.pressed&&(l=-1),D.buttons[15]?.pressed&&(l=1),D.buttons[12]?.pressed&&(h=1),D.buttons[13]?.pressed&&(h=-1),D.buttons[0]?.pressed&&(c=!0),(D.buttons[2]?.pressed||D.buttons[1]?.pressed)&&(d=!0),(D.buttons[3]?.pressed||D.buttons[5]?.pressed)&&(f=!0),D.buttons[9]?.pressed&&(p=!0);break}const x=a(["ArrowLeft","KeyA"]),u=a(["ArrowRight","KeyD"]),g=a(["ArrowUp","KeyW"]),b=a(["ArrowDown","KeyS"]);e.left=x||o("left")||this.touchStickX<-.24||l<-.3,e.right=u||o("right")||this.touchStickX>.24||l>.3,e.up=g||o("up")||this.touchStickY>.32||h>.32,e.down=b||o("down")||this.touchStickY<-.32||h<-.32;let w=(u?1:0)-(x?1:0);Math.abs(this.touchStickX)>.15?w=this.touchStickX:o("right")?w=1:o("left")?w=-1:Math.abs(l)>.2&&(w=l),e.moveX=Math.max(-1,Math.min(1,w));let y=(g?1:0)-(b?1:0);Math.abs(this.touchStickY)>.15?y=this.touchStickY:o("up")?y=1:o("down")?y=-1:Math.abs(h)>.2&&(y=h),e.moveY=Math.max(-1,Math.min(1,y));const A=Wl(this.keymapMode);let M=a(A.jump)||o("jump")||c,E=s(A.jump)||r("jump")||c&&!this.prevPad.jump;this.upJumps&&(e.up?!this.prevUp&&(this.upJumps===!0||this.upJumps())&&(this.upJumping=E=!0):this.upJumping=!1,this.prevUp=e.up,M||=this.upJumping),this.jumpHoldLeft=E&&!e.down?this.jumpHold:Math.max(0,this.jumpHoldLeft-t),M||=this.jumpHoldLeft>0;const P=a(A.actionA)||o("actionA")||d,L=s(A.actionA)||r("actionA")||d&&!this.prevPad.a,B=a(A.actionB)||o("actionB")||f,W=s(A.actionB)||r("actionB")||f&&!this.prevPad.b;return e.jumpHeld=M,e.jumpPressed=E,e.actionAHeld=P,e.actionAPressed=L,e.actionBHeld=B,e.actionBPressed=W,e.pausePressed=s(["Escape","KeyP"])||p&&!this.prevPad.start||this.externalPauseQueued,e.rewindPressed=s(["KeyR","Backspace","KeyU"])||this.externalRewindQueued,this.externalPauseQueued=!1,this.externalRewindQueued=!1,E?e.jumpBufferTimer=Ne:e.jumpBufferTimer=Math.max(0,e.jumpBufferTimer-t),L?e.actionABufferTimer=Ne:e.actionABufferTimer=Math.max(0,e.actionABufferTimer-t),W?e.actionBBufferTimer=Ne:e.actionBBufferTimer=Math.max(0,e.actionBBufferTimer-t),this.taps.clear(),this.prevPad={jump:c,a:d,b:f,start:p},e}mountTouchControls(t,e){this.touchRoot&&this.touchRoot.remove();const n=document.createElement("div");n.className="r5-touch-deck",n.style.setProperty("--r5-accent",e.accentColor??"#38bdf8");const s=document.createElement("div");s.className="r5-touch-cluster r5-touch-dpad";const a=(r,l,h,c)=>{const d=document.createElement("button");d.type="button",d.className=`r5-tbtn ${l}`,d.textContent=r,d.setAttribute("aria-label",c);const f=()=>{this.touchFlags[h]=!1,d.classList.remove("is-active")};return d.addEventListener("pointerdown",p=>{p.preventDefault(),this.touchFlags[h]=!0,this.taps.set(`touch:${h}`,performance.now());try{d.setPointerCapture?.(p.pointerId)}catch{}d.classList.add("is-active")}),d.addEventListener("pointerup",f),d.addEventListener("pointercancel",f),d.addEventListener("lostpointercapture",f),d};if(e.layout==="race")s.classList.add("r5-dpad-race"),s.append(a("▲","r5-tbtn-sm","up","Lane Up"),a("▼","r5-tbtn-sm","down","Lane Down"),a("↺","r5-tbtn-sm","left","Pitch Back"),a("↻","r5-tbtn-sm","right","Pitch Forward"));else if(e.showUpDown){s.classList.add("r5-dpad-cross");const r=document.createElement("span"),l=document.createElement("span");s.append(r,a("▲","r5-tbtn-sm","up","Up"),l,a("◀","r5-tbtn-sm","left","Left"),a("▼","r5-tbtn-sm","down","Down"),a("▶","r5-tbtn-sm","right","Right"))}else s.classList.add("r5-dpad-lr"),s.append(a("◀","r5-tbtn-lg","left","Left"),a("▶","r5-tbtn-lg","right","Right"));const o=document.createElement("div");return o.className="r5-touch-cluster r5-touch-actions",e.actionBLabel&&o.append(a(e.actionBLabel,"r5-tbtn-act r5-tbtn-b","actionB",e.actionBLabel)),o.append(a(e.actionALabel,"r5-tbtn-act r5-tbtn-a","actionA",e.actionALabel)),e.jumpLabel&&o.append(a(e.jumpLabel,"r5-tbtn-act r5-tbtn-j","jump",e.jumpLabel)),n.append(s,o),t.appendChild(n),this.touchRoot=n,n}destroy(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onCancelAll),window.removeEventListener("pointercancel",this.onCancelAll),this.touchRoot?.remove(),this.touchRoot=null}}const $l={jumpHold:.48,upJumps:!0},se=[[-8,8]],Yl=[{id:1,name:"Courtyard Gates",theme:"castle",floor:se,subtitle:"Three snow hits make a ball. Kick it and let it roll!",ledges:[{x:-5.4,y:-2.8,w:5.2},{x:5.4,y:-2.8,w:5.2},{x:0,y:-.15,w:9.2},{x:-5.7,y:2.5,w:4.6},{x:5.7,y:2.5,w:4.6}],spawns:[{kind:"walker",x:-5.6,y:2.5,facing:1},{kind:"walker",x:1.8,y:-.15,facing:-1},{kind:"walker",x:6.8,y:-5.4,facing:-1,wait:2.6},{kind:"walker",x:3.2,y:-5.4,facing:-1,wait:2.2}]},{id:2,name:"Twin Funnels",theme:"castle",floor:se,subtitle:"Hold ↓ as you kick to reach the next ledge.",ledges:[{x:0,y:-2.75,w:10.4},{x:-5.6,y:-.1,w:4.8},{x:5.6,y:-.1,w:4.8},{x:0,y:2.5,w:6.4}],spawns:[{kind:"walker",x:-1.6,y:2.5,facing:1},{kind:"walker",x:1.6,y:2.5,facing:-1},{kind:"walker",x:-5.6,y:-.1,facing:1},{kind:"walker",x:5.6,y:-.1,facing:-1},{kind:"spitter",x:2.4,y:-2.75,facing:-1}]},{id:3,name:"Ember Balcony",theme:"castle",floor:se,subtitle:"Spitters open wide before they fire. Jump, then answer with snow.",ledges:[{x:-5.4,y:-2.8,w:5.2},{x:5.4,y:-2.8,w:5.2},{x:0,y:-.4,w:6},{x:-6,y:1.9,w:4},{x:6,y:1.9,w:4},{x:0,y:3.5,w:5.2}],spawns:[{kind:"spitter",x:-6,y:1.9,facing:1},{kind:"spitter",x:6,y:1.9,facing:-1},{kind:"walker",x:0,y:3.5,facing:1},{kind:"walker",x:-1.2,y:-.4,facing:-1},{kind:"walker",x:4.5,y:-2.8,facing:-1}]},{id:4,name:"Icicle Steps",theme:"ice",floor:se,startX:-2,subtitle:"Land on a rolling ball to ride it. Nothing can touch you up there.",ledges:[{x:-4.2,y:-2.9,w:7.6},{x:5.4,y:-1.5,w:5.2},{x:-1.6,y:.6,w:6.6},{x:5.2,y:2.4,w:5.6},{x:-6,y:2.9,w:4}],spawns:[{kind:"jumper",x:-6,y:2.9,facing:1},{kind:"walker",x:5,y:2.4,facing:-1},{kind:"spitter",x:-2,y:.6,facing:1},{kind:"walker",x:5,y:-1.5,facing:-1},{kind:"walker",x:-4,y:-2.9,facing:1},{kind:"walker",x:5.6,y:-5.4,facing:-1}]},{id:5,name:"Yeti King Keep",theme:"ice",floor:se,startX:-6.6,subtitle:"Jump the shockwaves. Roll his own helpers into the King!",ledges:[{x:-5.9,y:-2.7,w:4.2},{x:5.9,y:-2.7,w:4.2},{x:-5.7,y:0,w:4.6},{x:5.7,y:0,w:4.6},{x:0,y:2.4,w:6}],spawns:[{kind:"walker",x:-5.7,y:0,facing:1},{kind:"walker",x:5.7,y:0,facing:-1}],boss:{kind:"yeti",hp:9,x:0,y:-5.4}},{id:6,name:"Glacier Chutes",theme:"ice",floor:se,subtitle:"Slopes give a rolling ball real speed.",ledges:[{x:-5,y:2.7,w:6,slope:-1.2},{x:5,y:2.7,w:6,slope:1.2},{x:0,y:-.3,w:6.4},{x:-5.2,y:-2.7,w:5.6,slope:-.9},{x:5.2,y:-2.7,w:5.6,slope:.9}],spawns:[{kind:"walker",x:-6,y:3,facing:1},{kind:"walker",x:6,y:3,facing:-1},{kind:"jumper",x:0,y:-.3,facing:1},{kind:"spitter",x:-5.4,y:-2.6,facing:1},{kind:"spitter",x:5.4,y:-2.6,facing:-1},{kind:"walker",x:2.5,y:-5.4,facing:1}]},{id:7,name:"Wishing Well",theme:"candy",floor:[[-8,-1.7],[1.7,8]],startX:-5,subtitle:"Fall down the well and you drop in again from the sky.",ledges:[{x:-5.2,y:-2.8,w:5.6},{x:5.2,y:-2.8,w:5.6},{x:0,y:-.3,w:5},{x:-5.8,y:1.4,w:4.4},{x:5.8,y:1.4,w:4.4},{x:0,y:3.4,w:3.6}],spawns:[{kind:"bat",x:-5,y:3.6,facing:1},{kind:"bat",x:5,y:3.6,facing:-1},{kind:"jumper",x:0,y:3.4,facing:1},{kind:"walker",x:-5.8,y:1.4,facing:1},{kind:"walker",x:5.8,y:1.4,facing:-1},{kind:"spitter",x:1.6,y:-.3,facing:-1}]},{id:8,name:"Peppermint Pockets",theme:"candy",floor:se,subtitle:"Four tiers, one perfect kick.",ledges:[{x:-6,y:-2.8,w:4},{x:0,y:-2.8,w:4.4},{x:6,y:-2.8,w:4},{x:-3.9,y:-.2,w:5},{x:3.9,y:-.2,w:5},{x:0,y:2.4,w:9}],spawns:[{kind:"spitter",x:-3.4,y:2.4,facing:1},{kind:"spitter",x:3.4,y:2.4,facing:-1},{kind:"jumper",x:0,y:2.4,facing:1},{kind:"walker",x:-3.9,y:-.2,facing:1},{kind:"walker",x:3.9,y:-.2,facing:-1},{kind:"bat",x:0,y:.8,facing:1},{kind:"walker",x:6,y:-2.8,facing:-1}]},{id:9,name:"Avalanche Gallery",theme:"forge",floor:[[-5.8,5.8]],subtitle:"Two shafts, eight critters. Potions decide this one.",ledges:[{x:-3.9,y:3,w:5.2,slope:-.9},{x:3.9,y:3,w:5.2,slope:.9},{x:0,y:.7,w:5.2},{x:-4.9,y:-1,w:3.4},{x:4.9,y:-1,w:3.4},{x:0,y:-3,w:9}],spawns:[{kind:"bat",x:-6.5,y:1.4,facing:1},{kind:"bat",x:6.5,y:1.4,facing:-1},{kind:"jumper",x:-4.9,y:-1,facing:1},{kind:"jumper",x:4.9,y:-1,facing:-1},{kind:"spitter",x:-1.6,y:.7,facing:1},{kind:"walker",x:1.6,y:.7,facing:-1},{kind:"walker",x:-3,y:-3,facing:1},{kind:"walker",x:3,y:-3,facing:-1}]},{id:10,name:"Clockwork Forge",theme:"forge",floor:se,startX:-6.5,subtitle:"High kick into the open core for double damage.",ledges:[{x:0,y:-2.8,w:8},{x:-6.1,y:-.6,w:3.8},{x:6.1,y:-.6,w:3.8},{x:-5.9,y:2.1,w:4.2},{x:5.9,y:2.1,w:4.2}],spawns:[{kind:"bombminion",x:-6,y:-.6,facing:1},{kind:"bombminion",x:6,y:-.6,facing:-1},{kind:"walker",x:2,y:-5.4,facing:1}],boss:{kind:"dragon",hp:12,x:0,y:.6}}],ae=[[-8,8]],Kl=[{id:11,name:"First Descent",theme:"ice",floor:ae,startX:-5,subtitle:"Kick downhill to send a snowball racing to the right.",ledges:[{x:-2.4,y:-2.8,w:11.2,slope:-1.4},{x:5.8,y:-.9,w:4.4},{x:1,y:1.5,w:7},{x:-5.8,y:2.6,w:4.4}],spawns:[{kind:"walker",x:-4.8,y:-2.5,facing:1,wait:1.2},{kind:"walker",x:.8,y:-3.2,facing:-1},{kind:"walker",x:2,y:1.5,facing:-1},{kind:"walker",x:5.4,y:-5.4,facing:-1,wait:2.2}]},{id:12,name:"Snowcap Ridge",theme:"ice",floor:ae,subtitle:"The two lower slopes send snowballs toward opposite walls.",ledges:[{x:-4.4,y:-2.7,w:7.2,slope:1.2},{x:4.4,y:-2.7,w:7.2,slope:-1.2},{x:0,y:.2,w:8},{x:-5.8,y:2.6,w:4.4},{x:4.8,y:2.6,w:4.8}],spawns:[{kind:"walker",x:-4.4,y:-2.7,facing:-1},{kind:"walker",x:4.4,y:-2.7,facing:1},{kind:"spitter",x:2,y:.2,facing:-1},{kind:"walker",x:-5.8,y:2.6,facing:1},{kind:"walker",x:4.8,y:2.6,facing:-1}]},{id:13,name:"Zigzag Ice Road",theme:"ice",floor:ae,startX:4.5,subtitle:"Follow the ramps back and forth to reach the high spitter.",ledges:[{x:2,y:-2.8,w:12,slope:1.4},{x:-2,y:-.1,w:12,slope:-1.4},{x:2,y:2.6,w:12,slope:1.4}],spawns:[{kind:"walker",x:-1,y:-3.15,facing:1},{kind:"walker",x:6,y:-2.33,facing:-1},{kind:"jumper",x:-6,y:.37,facing:1},{kind:"walker",x:1,y:-.45,facing:-1},{kind:"spitter",x:5,y:2.95,facing:-1}]},{id:14,name:"Split Serac",theme:"ice",floor:ae,startX:-3.5,subtitle:"A bat dives between the broken halves of the glacier.",ledges:[{x:-5.5,y:-2.8,w:5},{x:3,y:-2.8,w:8,slope:-1},{x:-1.8,y:-.4,w:6,slope:1},{x:6,y:.1,w:4},{x:-5.6,y:2.5,w:4.8},{x:1.5,y:2.6,w:6,slope:-1.2}],spawns:[{kind:"bat",x:-1,y:3.9,facing:1},{kind:"walker",x:-5.6,y:2.5,facing:1},{kind:"walker",x:1.5,y:2.6,facing:-1},{kind:"jumper",x:6,y:.1,facing:-1},{kind:"spitter",x:-1.8,y:-.4,facing:1},{kind:"walker",x:3,y:-2.8,facing:-1}]},{id:15,name:"King of the Pass",theme:"ice",floor:ae,startX:-6.5,subtitle:"Roll the helpers down the ramps into the Yeti King.",ledges:[{x:-5,y:-2.6,w:6,slope:-1.2},{x:5,y:-2.6,w:6,slope:1.2},{x:0,y:0,w:8},{x:-6,y:2.4,w:4},{x:6,y:2.4,w:4}],spawns:[{kind:"walker",x:-5,y:-2.6,facing:1,wait:1},{kind:"walker",x:5,y:-2.6,facing:-1,wait:2}],boss:{kind:"yeti",hp:9,x:0,y:-5.4}},{id:16,name:"Meltwater Slot",theme:"ice",floor:[[-8,-1.4],[1.4,8]],startX:-5,subtitle:"Drop through the slot to land above the two ramps.",ledges:[{x:-4,y:-2.9,w:6},{x:5,y:-2.9,w:6},{x:-4.6,y:-.2,w:6.8,slope:-1.4},{x:4.6,y:-.2,w:6.8,slope:1.4},{x:0,y:2.4,w:8.6}],spawns:[{kind:"walker",x:-2.8,y:2.4,facing:1},{kind:"jumper",x:2.8,y:2.4,facing:-1},{kind:"walker",x:-4.6,y:-.2,facing:1},{kind:"spitter",x:4.6,y:-.2,facing:-1},{kind:"walker",x:5,y:-2.9,facing:-1},{kind:"walker",x:3.6,y:-5.4,facing:-1}]},{id:17,name:"Drift Cascade",theme:"ice",floor:ae,subtitle:"Two ramps lead down the left side under a pair of bats.",ledges:[{x:0,y:-3.25,w:7.2},{x:-5.4,y:-1,w:5.2,slope:-.8},{x:5.7,y:-.6,w:4.6},{x:0,y:1.1,w:6},{x:-5.2,y:3.4,w:5.6,slope:-1},{x:5.4,y:3,w:5.2}],spawns:[{kind:"bat",x:-3.6,y:1.6,facing:1},{kind:"bat",x:2.5,y:3.8,facing:-1},{kind:"spitter",x:5.4,y:3,facing:-1},{kind:"walker",x:-5.2,y:3.4,facing:1},{kind:"walker",x:-5.4,y:-1,facing:1},{kind:"jumper",x:5.7,y:-.6,facing:-1},{kind:"walker",x:2,y:-3.25,facing:-1}]},{id:18,name:"Eastwind Lift",theme:"ice",floor:[[-8,5.6]],startX:-4,subtitle:"Take the shaft on the right to the high end of the long slope.",ledges:[{x:-5.8,y:-2.7,w:4.4},{x:.7,y:-2.7,w:5.8,slope:.8},{x:5.8,y:-.5,w:4.4},{x:-3.6,y:.1,w:8.8},{x:2.4,y:2.8,w:11.2,slope:1.6}],spawns:[{kind:"spitter",x:4.5,y:3.1,facing:-1},{kind:"walker",x:-.4,y:2.4,facing:1},{kind:"bat",x:-5,y:3.6,facing:1},{kind:"walker",x:-6,y:.1,facing:1},{kind:"jumper",x:5.8,y:-.5,facing:-1},{kind:"spitter",x:.7,y:-2.7,facing:-1},{kind:"walker",x:2.6,y:-5.4,facing:-1}]},{id:19,name:"Avalanche Bowl",theme:"ice",floor:ae,subtitle:"Four slopes feed the center where two jumpers lie in wait.",ledges:[{x:-5.4,y:-2.7,w:5.2,slope:-1},{x:5.4,y:-2.7,w:5.2,slope:1},{x:0,y:-2.9,w:3.6},{x:-2.9,y:-.1,w:4.4},{x:2.9,y:-.1,w:4.4},{x:-4.5,y:2.8,w:7,slope:-1.4},{x:4.5,y:2.8,w:7,slope:1.4}],spawns:[{kind:"walker",x:-6,y:3.1,facing:1},{kind:"spitter",x:-3,y:2.5,facing:1},{kind:"walker",x:6,y:3.1,facing:-1},{kind:"spitter",x:3,y:2.5,facing:-1},{kind:"jumper",x:-2.9,y:-.1,facing:1},{kind:"jumper",x:2.9,y:-.1,facing:-1},{kind:"walker",x:-5.4,y:-2.7,facing:1},{kind:"walker",x:5.4,y:-2.7,facing:-1}]},{id:20,name:"Icebreaker Roost",theme:"ice",floor:ae,startX:-6.5,subtitle:"Use the sloping wings to line up a kick at the dragon.",ledges:[{x:0,y:-2.8,w:9.6},{x:-5.5,y:-.4,w:5,slope:.7},{x:5.5,y:-.4,w:5,slope:-.7}],spawns:[{kind:"bombminion",x:-5.5,y:-.4,facing:1},{kind:"bombminion",x:5.5,y:-.4,facing:-1},{kind:"walker",x:2,y:-5.4,facing:1}],boss:{kind:"dragon",hp:12,x:0,y:.6}}],Vl=[[-8,8]],ql=[{id:21,name:"Sugarplum Spring",theme:"candy",floor:[[-8,-2],[2,8]],startX:-4.8,subtitle:"Fall through the wide middle well to reach the top shelf.",ledges:[{x:-4.8,y:-2.8,w:6.4},{x:5.5,y:-2.8,w:5},{x:2.8,y:-.2,w:8},{x:-1.2,y:2.4,w:8.4}],spawns:[{kind:"walker",x:-5,y:-2.8,facing:1,wait:2},{kind:"walker",x:5,y:-2.8,facing:-1},{kind:"walker",x:4,y:-.2,facing:-1},{kind:"walker",x:-4,y:2.4,facing:1},{kind:"walker",x:5,y:-5.4,facing:-1,wait:2}]},{id:22,name:"Lemon Drop Lane",theme:"candy",floor:[[-5.2,8]],startX:2,subtitle:"The well on the left leads up behind the spitter.",ledges:[{x:3.6,y:-2.9,w:8.8},{x:-4,y:-1.8,w:4.6},{x:1.5,y:-.3,w:5.6},{x:6,y:1.8,w:4},{x:-3.3,y:1.6,w:6},{x:-5.5,y:3.5,w:5}],spawns:[{kind:"spitter",x:-4.2,y:3.5,facing:1},{kind:"walker",x:-4,y:1.6,facing:1},{kind:"walker",x:6,y:1.8,facing:-1},{kind:"walker",x:1.5,y:-.3,facing:-1},{kind:"jumper",x:6,y:-2.9,facing:-1}]},{id:23,name:"Macaron Isles",theme:"candy",floor:[[-8,-4.2],[-1.6,1.6],[4.2,8]],subtitle:"Choose a well on either side of the small center island.",ledges:[{x:0,y:-2.8,w:5.6},{x:-6,y:-2.6,w:4},{x:6,y:-2.6,w:4},{x:0,y:-.2,w:10},{x:-3.6,y:2.4,w:5},{x:3.6,y:2.4,w:5}],spawns:[{kind:"walker",x:-5,y:2.4,facing:1},{kind:"walker",x:5,y:2.4,facing:-1},{kind:"spitter",x:-3,y:-.2,facing:1},{kind:"walker",x:3,y:-.2,facing:-1},{kind:"jumper",x:6,y:-2.6,facing:-1},{kind:"walker",x:-6,y:-2.6,facing:1}]},{id:24,name:"Taffy Twist",theme:"candy",floor:[[-8,1.5],[4.5,8]],startX:-3,subtitle:"Drop through the well and kick left down the long ramp.",ledges:[{x:-1,y:-2.8,w:8},{x:6,y:-2.8,w:4},{x:-6,y:-1,w:4},{x:4.2,y:-.2,w:7.6},{x:-2.6,y:.7,w:5.2},{x:2.5,y:3.2,w:9,slope:1.2}],spawns:[{kind:"spitter",x:4,y:3.4,facing:-1},{kind:"walker",x:-.5,y:2.8,facing:1},{kind:"jumper",x:-2.6,y:.7,facing:1},{kind:"walker",x:-6,y:-1,facing:1},{kind:"walker",x:4.2,y:-.2,facing:-1},{kind:"bat",x:-5.2,y:3.8,facing:1}]},{id:25,name:"Marzipan Throne",theme:"candy",floor:Vl,startX:-6.4,subtitle:"Jump to the center step when the King sends out a wave.",ledges:[{x:0,y:-2.8,w:5.6},{x:-6,y:-2.6,w:4},{x:6,y:-2.6,w:4},{x:-4,y:-.1,w:5.6},{x:4,y:-.1,w:5.6},{x:0,y:2.4,w:9}],spawns:[{kind:"walker",x:-4,y:-.1,facing:1,wait:2},{kind:"walker",x:4,y:-.1,facing:-1,wait:1}],boss:{kind:"yeti",hp:9,x:0,y:-5.4}},{id:26,name:"Gumdrop Bypass",theme:"candy",floor:[[-5.4,5.4]],subtitle:"Both outside shafts lead up to the spitter patrols.",ledges:[{x:-2.8,y:-2.8,w:4.6},{x:2.8,y:-2.8,w:4.6},{x:0,y:-.3,w:6},{x:-5.8,y:.1,w:4.4},{x:5.8,y:.1,w:4.4},{x:-5,y:2.9,w:6},{x:5,y:2.9,w:6}],spawns:[{kind:"spitter",x:-4.4,y:2.9,facing:1},{kind:"spitter",x:4.4,y:2.9,facing:-1},{kind:"walker",x:-5.8,y:.1,facing:1},{kind:"walker",x:5.8,y:.1,facing:-1},{kind:"jumper",x:0,y:-.3,facing:1,wait:1.5},{kind:"walker",x:2.8,y:-2.8,facing:-1}]},{id:27,name:"Rock Candy Steps",theme:"candy",floor:[[-8,-3.5],[-1.5,8]],startX:4,subtitle:"Slip down the narrow well to skip the stairs.",ledges:[{x:4.6,y:-3,w:6.8},{x:-1.9,y:-2.4,w:4.6},{x:-6.2,y:-.1,w:3.6},{x:3,y:-.5,w:5.6},{x:6.4,y:1.8,w:3.2},{x:-2.8,y:2.5,w:8}],spawns:[{kind:"walker",x:-5.5,y:2.5,facing:1},{kind:"jumper",x:-.5,y:2.5,facing:1},{kind:"spitter",x:6.4,y:1.8,facing:-1},{kind:"walker",x:-6.2,y:-.1,facing:1},{kind:"walker",x:3,y:-.5,facing:-1},{kind:"walker",x:-1.9,y:-2.4,facing:1},{kind:"bat",x:3,y:3.6,facing:-1}]},{id:28,name:"Licorice Loops",theme:"candy",floor:[[-8,-6],[-3.5,2],[4.6,8]],startX:-2,subtitle:"Two wells loop back to different heights under the bats.",ledges:[{x:-5,y:-2.8,w:6},{x:3,y:-2.8,w:7.2},{x:.5,y:-.2,w:5.8},{x:-5.5,y:1.1,w:5},{x:5,y:2,w:5.6},{x:0,y:2.9,w:3.2}],spawns:[{kind:"bat",x:-4,y:3.8,facing:1},{kind:"bat",x:4,y:3.8,facing:-1},{kind:"spitter",x:-5.5,y:1.1,facing:1},{kind:"walker",x:0,y:2.9,facing:1},{kind:"walker",x:5,y:2,facing:-1},{kind:"jumper",x:.5,y:-.2,facing:-1},{kind:"walker",x:3,y:-2.8,facing:-1}]},{id:29,name:"Sherbet Falls",theme:"candy",floor:[[-5.8,-1.2],[1.2,5.8]],startX:-3.6,subtitle:"The middle well leads to the jumper above the two spitters.",ledges:[{x:-4,y:-2.9,w:6.4},{x:4,y:-2.9,w:6.4},{x:0,y:-.3,w:8},{x:-4.5,y:2.5,w:7,slope:-1.2},{x:4.5,y:2.5,w:7,slope:1.2},{x:0,y:3.8,w:4}],spawns:[{kind:"spitter",x:-5.5,y:2.7,facing:1},{kind:"spitter",x:5.5,y:2.7,facing:-1},{kind:"jumper",x:0,y:3.8,facing:1},{kind:"walker",x:-4,y:-2.9,facing:1,wait:2},{kind:"bat",x:0,y:1.2,facing:1},{kind:"walker",x:4,y:-2.9,facing:-1},{kind:"walker",x:1.5,y:-.3,facing:-1}]},{id:30,name:"Caramel Cauldron",theme:"candy",floor:[[-5.8,5.8]],startX:-4.8,subtitle:"Use the side wells to get above the dragon and its bombs.",ledges:[{x:0,y:-2.8,w:9.8},{x:-5.1,y:-.5,w:5.8},{x:5.1,y:-.5,w:5.8},{x:-6.3,y:2,w:3.4},{x:6.3,y:2,w:3.4}],spawns:[{kind:"bombminion",x:-5.8,y:-.5,facing:1},{kind:"bombminion",x:5.8,y:-.5,facing:-1},{kind:"walker",x:3,y:-5.4,facing:-1}],boss:{kind:"dragon",hp:12,x:0,y:.6}}],ye=[[-8,8]],Jl=[{id:31,name:"First Spark",theme:"forge",floor:ye,startX:-5.6,subtitle:"Freeze the first bomb on the ground before it gets close.",ledges:[{x:-4,y:-2.8,w:8},{x:4.8,y:-2.4,w:6.4},{x:0,y:.2,w:8.4},{x:4,y:2.8,w:8}],spawns:[{kind:"bombminion",x:1.4,y:-5.4,facing:-1},{kind:"walker",x:6,y:-5.4,facing:-1,wait:2.5},{kind:"walker",x:5,y:-2.4,facing:-1},{kind:"walker",x:-2,y:.2,facing:1},{kind:"spitter",x:5,y:2.8,facing:-1}]},{id:32,name:"Casting Line",theme:"forge",floor:ye,subtitle:"Two bombs chase you across the long casting floor.",ledges:[{x:0,y:-2.8,w:12.6},{x:-5,y:.1,w:6},{x:5,y:.1,w:6},{x:-1,y:2.6,w:7.6}],spawns:[{kind:"bombminion",x:-5,y:-2.8,facing:1},{kind:"bombminion",x:5,y:-2.8,facing:-1},{kind:"walker",x:-5,y:.1,facing:1},{kind:"spitter",x:5,y:.1,facing:-1},{kind:"jumper",x:1,y:2.6,facing:-1},{kind:"walker",x:-3.5,y:2.6,facing:1}]},{id:33,name:"Boiler Stairs",theme:"forge",floor:ye,startX:-3,subtitle:"Keep climbing to stay ahead of the bomb on the bottom step.",ledges:[{x:-5.6,y:-2.8,w:4.8},{x:1.4,y:-2.3,w:6},{x:6.4,y:-.2,w:3.2},{x:-3.6,y:-.1,w:6.4},{x:1.6,y:1.9,w:4.8},{x:-4.8,y:2.9,w:6.4}],spawns:[{kind:"bombminion",x:-6,y:-2.8,facing:1},{kind:"walker",x:3,y:-2.3,facing:-1},{kind:"spitter",x:6.4,y:-.2,facing:-1},{kind:"walker",x:-3.6,y:-.1,facing:1},{kind:"bombminion",x:1.6,y:1.9,facing:-1},{kind:"walker",x:-4.8,y:2.9,facing:1}]},{id:34,name:"Rivet Crossing",theme:"forge",floor:[[-8,-2],[2,8]],startX:-5.4,subtitle:"Two bombs guard the bridge above the shaft.",ledges:[{x:-5.2,y:-3,w:5.6},{x:5.2,y:-3,w:5.6},{x:0,y:-1,w:11.2},{x:-5,y:2.1,w:6,slope:1.2},{x:5,y:2.1,w:6,slope:-1.2},{x:0,y:3.5,w:3.4}],spawns:[{kind:"bombminion",x:-4,y:-1,facing:1},{kind:"bombminion",x:4,y:-1,facing:-1},{kind:"spitter",x:-5,y:2.1,facing:1},{kind:"walker",x:5,y:2.1,facing:-1},{kind:"jumper",x:0,y:3.5,facing:1},{kind:"walker",x:5.2,y:-3,facing:-1},{kind:"walker",x:4,y:-5.4,facing:-1}]},{id:35,name:"Anvil Arena",theme:"forge",floor:ye,startX:-6.5,subtitle:"A bomb joins the King beneath the twin balconies.",ledges:[{x:-5.2,y:-2.7,w:5.6},{x:5.2,y:-2.7,w:5.6},{x:-3.9,y:-.1,w:7.8},{x:4.8,y:.1,w:6.4},{x:-5,y:2.6,w:4.8},{x:3.5,y:2.6,w:7.6}],spawns:[{kind:"walker",x:-4,y:-.1,facing:1,wait:1},{kind:"bombminion",x:5.2,y:-2.7,facing:-1}],boss:{kind:"yeti",hp:10,x:0,y:-5.4}},{id:36,name:"Chimney Sweep",theme:"forge",floor:[[-5.5,8]],startX:2,subtitle:"Take the left chimney past the bombs to the bat roost.",ledges:[{x:1.8,y:-2.9,w:10.4},{x:-5.2,y:-1.2,w:5.6},{x:4.8,y:-.3,w:6.4},{x:-.6,y:1.3,w:3.6},{x:-5.6,y:2.1,w:4.8},{x:4,y:2.4,w:5}],spawns:[{kind:"bat",x:-6,y:3.7,facing:1},{kind:"bat",x:-3.5,y:3.7,facing:1},{kind:"bombminion",x:-5.2,y:-1.2,facing:1},{kind:"bombminion",x:5,y:-2.9,facing:-1},{kind:"walker",x:-.6,y:1.3,facing:1},{kind:"spitter",x:4,y:2.4,facing:-1},{kind:"walker",x:4.8,y:-.3,facing:-1}]},{id:37,name:"Bellows Bend",theme:"forge",floor:ye,startX:5.2,subtitle:"Send a ball down the long slope toward the bomb on the left.",ledges:[{x:-5.5,y:-2.9,w:5},{x:4.4,y:-2.9,w:7.2},{x:.8,y:-.2,w:10.4,slope:1.4},{x:-5.7,y:1.6,w:4.6},{x:.4,y:2.5,w:5},{x:6,y:3,w:4}],spawns:[{kind:"bombminion",x:-5.5,y:-2.9,facing:1},{kind:"walker",x:4,y:.25,facing:-1},{kind:"spitter",x:-1.2,y:-.5,facing:1},{kind:"bombminion",x:.4,y:2.5,facing:-1},{kind:"walker",x:6,y:3,facing:-1},{kind:"jumper",x:-5.7,y:1.6,facing:1},{kind:"walker",x:-4,y:-5.4,facing:1}]},{id:38,name:"Kiln Divide",theme:"forge",floor:[[-8,-1],[1,8]],startX:-4,subtitle:"A narrow well splits the two stacks of kiln shelves.",ledges:[{x:-4,y:-2.9,w:7.2},{x:4,y:-2.9,w:7.2},{x:-5.5,y:-.3,w:5},{x:5.5,y:-.3,w:5},{x:-4.6,y:2.2,w:5},{x:4.6,y:2.2,w:5},{x:0,y:2.2,w:3.4},{x:0,y:-.3,w:4.2}],spawns:[{kind:"bombminion",x:-6,y:-2.9,facing:1},{kind:"bombminion",x:6,y:-2.9,facing:-1},{kind:"walker",x:-5.5,y:-.3,facing:1},{kind:"walker",x:5.5,y:-.3,facing:-1},{kind:"spitter",x:-4.8,y:2.2,facing:1},{kind:"spitter",x:4.8,y:2.2,facing:-1},{kind:"jumper",x:0,y:2.2,facing:1},{kind:"bat",x:0,y:.6,facing:1}]},{id:39,name:"Powder Kegs",theme:"forge",floor:ye,subtitle:"Three bombs close in while the spitters cover the high deck.",ledges:[{x:-5.9,y:-2.8,w:4.2},{x:0,y:-2.7,w:5.6},{x:5.9,y:-2.8,w:4.2},{x:-4.4,y:-.3,w:7.2},{x:4.4,y:-.3,w:7.2},{x:0,y:2.3,w:12.4,slope:1.2}],spawns:[{kind:"bombminion",x:-5.9,y:-2.8,facing:1},{kind:"bombminion",x:5.9,y:-2.8,facing:-1},{kind:"bombminion",x:0,y:2.3,facing:1},{kind:"spitter",x:-4,y:1.9,facing:1},{kind:"spitter",x:4,y:2.7,facing:-1},{kind:"walker",x:-4.4,y:-.3,facing:1},{kind:"walker",x:4.4,y:-.3,facing:-1},{kind:"bat",x:.4,y:3.8,facing:-1}]},{id:40,name:"Blast Furnace",theme:"forge",floor:ye,startX:-6,subtitle:"Kick bombs from the lower deck when the dragon opens its core.",ledges:[{x:0,y:-2.8,w:10.4},{x:-4.8,y:-.4,w:6.4},{x:4.8,y:-.4,w:6.4},{x:-5.8,y:2.2,w:4.4},{x:5.8,y:2.2,w:4.4}],spawns:[{kind:"bombminion",x:-3.4,y:-2.8,facing:1},{kind:"bombminion",x:3.4,y:-2.8,facing:-1},{kind:"walker",x:2,y:-5.4,facing:1}],boss:{kind:"dragon",hp:13,x:0,y:.6}}],be=[[-8,8]],Zl=[{id:41,name:"First Chime",theme:"castle",floor:be,startX:-4,subtitle:"Watch the lone bat pause before it dives.",ledges:[{x:-2.6,y:-2.8,w:10.8},{x:6,y:-2.8,w:4},{x:2.6,y:-.2,w:10.8},{x:-3.5,y:2.4,w:6.6}],spawns:[{kind:"bat",x:4,y:2.6,facing:-1},{kind:"walker",x:-4,y:2.4,facing:1},{kind:"walker",x:1,y:-2.8,facing:-1},{kind:"walker",x:4,y:-5.4,facing:-1,wait:2}]},{id:42,name:"Echo Stair",theme:"castle",floor:be,startX:-5,subtitle:"Follow the steps up to the bat above the spitter.",ledges:[{x:-5,y:-2.9,w:6},{x:.8,y:-1.2,w:4.4},{x:5.8,y:.6,w:4.4},{x:-1,y:2.7,w:7.6}],spawns:[{kind:"bat",x:5.4,y:3.7,facing:-1},{kind:"spitter",x:6,y:.6,facing:-1},{kind:"walker",x:-3,y:2.7,facing:1},{kind:"walker",x:1,y:-1.2,facing:-1},{kind:"walker",x:4,y:-5.4,facing:-1,wait:1.8}]},{id:43,name:"Vesper Roost",theme:"castle",floor:be,subtitle:"Two bats sweep across the open arch.",ledges:[{x:-4,y:-2.8,w:5},{x:4,y:-2.8,w:5},{x:-6,y:-.3,w:4},{x:6,y:-.3,w:4},{x:0,y:2.3,w:13}],spawns:[{kind:"bat",x:-3,y:.4,facing:1},{kind:"bat",x:5,y:3.6,facing:-1},{kind:"jumper",x:0,y:2.3,facing:1},{kind:"walker",x:-5,y:2.3,facing:1},{kind:"walker",x:6,y:-.3,facing:-1},{kind:"walker",x:-4,y:-2.8,facing:1}]},{id:44,name:"Broken Parapet",theme:"castle",floor:[[-5.4,8]],startX:-2,subtitle:"Slip through the left gap to land above the patrol.",ledges:[{x:-1.4,y:-2.8,w:7.6},{x:6,y:-2.8,w:4},{x:-5.4,y:-.2,w:5.2},{x:3,y:-.2,w:6},{x:-4.8,y:2.4,w:6.4},{x:5.5,y:2.4,w:5}],spawns:[{kind:"bat",x:2,y:3.5,facing:-1},{kind:"bat",x:-5,y:1,facing:1},{kind:"spitter",x:-4,y:2.4,facing:1},{kind:"walker",x:6,y:2.4,facing:-1},{kind:"walker",x:4,y:-.2,facing:-1},{kind:"walker",x:1,y:-2.8,facing:-1},{kind:"walker",x:6,y:-5.4,facing:-1,wait:2}]},{id:45,name:"Belfry Guard",theme:"castle",floor:be,startX:-6.6,subtitle:"Use the low balconies to dodge the shockwaves.",ledges:[{x:-5,y:-2.7,w:6},{x:5,y:-2.7,w:6},{x:-4.5,y:0,w:4},{x:4.5,y:0,w:4},{x:-5.4,y:2.5,w:5.2},{x:5.4,y:2.5,w:5.2}],spawns:[{kind:"walker",x:-4.5,y:0,facing:1},{kind:"walker",x:4.5,y:0,facing:-1}],boss:{kind:"yeti",hp:10,x:0,y:-5.4}},{id:46,name:"Night Flight",theme:"castle",floor:be,subtitle:"Catch the diving bats from the long middle walk.",ledges:[{x:-6.2,y:-2.8,w:3.6},{x:0,y:-2.8,w:6.4},{x:6.2,y:-2.8,w:3.6},{x:0,y:-.2,w:13},{x:-4,y:2.4,w:4},{x:4,y:2.4,w:4}],spawns:[{kind:"bat",x:-6,y:1,facing:1},{kind:"bat",x:6,y:3.3,facing:-1},{kind:"jumper",x:-4,y:2.4,facing:1},{kind:"walker",x:4,y:2.4,facing:-1},{kind:"walker",x:-4,y:-.2,facing:1},{kind:"walker",x:3,y:-.2,facing:-1},{kind:"walker",x:6,y:-2.8,facing:-1}]},{id:47,name:"Bell Rope",theme:"castle",floor:[[-8,-1.5],[1.5,8]],startX:-5,subtitle:"Drop through the gap to reach the highest spitter.",ledges:[{x:-5.7,y:-2.8,w:4.6},{x:0,y:-2.8,w:3.6},{x:5.7,y:-2.8,w:4.6},{x:0,y:-.3,w:4.8},{x:-5.2,y:1.5,w:5.6},{x:5.2,y:1.5,w:5.6},{x:0,y:2.4,w:4.2}],spawns:[{kind:"bat",x:-3,y:3.4,facing:1},{kind:"bat",x:5,y:-.4,facing:-1},{kind:"spitter",x:0,y:2.4,facing:1},{kind:"walker",x:-5,y:1.5,facing:1},{kind:"jumper",x:5,y:1.5,facing:-1},{kind:"walker",x:0,y:-.3,facing:1},{kind:"walker",x:6,y:-2.8,facing:-1}]},{id:48,name:"Rafter Rush",theme:"castle",floor:be,startX:-4,subtitle:"Roll down the rafters while the bats fly overhead.",ledges:[{x:-4.5,y:-2.8,w:7},{x:5.5,y:-2.8,w:5},{x:-1,y:-.3,w:7},{x:6,y:-.3,w:4},{x:-3.8,y:2.4,w:8.4,slope:-1.2},{x:5.2,y:2.4,w:5.6,slope:1}],spawns:[{kind:"bat",x:-2,y:3.8,facing:1},{kind:"bat",x:6,y:3.8,facing:-1},{kind:"bombminion",x:-6,y:2.7,facing:1},{kind:"walker",x:-2,y:2.1,facing:1},{kind:"spitter",x:5,y:2.4,facing:-1},{kind:"walker",x:1,y:-.3,facing:-1},{kind:"walker",x:6,y:-2.8,facing:-1},{kind:"walker",x:5,y:-5.4,facing:-1,wait:2}]},{id:49,name:"Midnight Choir",theme:"castle",floor:[[-6,6]],subtitle:"Three bats dive through the galleries.",ledges:[{x:0,y:-2.9,w:11},{x:-5.5,y:-.5,w:5},{x:2,y:-.5,w:5.2},{x:6,y:1.5,w:4},{x:-5,y:2.1,w:5},{x:.4,y:3.1,w:4.4}],spawns:[{kind:"bat",x:-6.5,y:3.5,facing:1},{kind:"bat",x:5,y:3.8,facing:-1},{kind:"bat",x:-1,y:.7,facing:1},{kind:"jumper",x:6,y:1.5,facing:-1},{kind:"walker",x:-5,y:2.1,facing:1},{kind:"walker",x:.4,y:3.1,facing:-1},{kind:"spitter",x:3,y:-.5,facing:-1},{kind:"walker",x:-4,y:-2.9,facing:1}]},{id:50,name:"The Last Toll",theme:"castle",floor:be,startX:-6.5,subtitle:"Kick bomb minions up at the dragon from the wide step.",ledges:[{x:0,y:-2.8,w:9.8},{x:-6,y:-.5,w:4},{x:6,y:-.5,w:4}],spawns:[{kind:"bombminion",x:-6,y:-.5,facing:1},{kind:"bombminion",x:6,y:-.5,facing:-1},{kind:"walker",x:2,y:-5.4,facing:1}],boss:{kind:"dragon",hp:13,x:0,y:.6}}],Ds=[[-8,8]],Ql=[{id:51,name:"Slipstream",theme:"ice",floor:[[-8,5.2]],startX:-3,subtitle:"Drop through the right gap to start a downhill roll.",ledges:[{x:-3,y:-2.8,w:10,slope:-1},{x:2,y:-.3,w:8,slope:1},{x:4,y:2.4,w:8,slope:1.3}],spawns:[{kind:"walker",x:6,y:2.7,facing:-1},{kind:"walker",x:2,y:2.1,facing:-1},{kind:"walker",x:3,y:-.2,facing:-1},{kind:"walker",x:-5,y:-2.6,facing:1},{kind:"walker",x:3,y:-5.4,facing:-1,wait:2}]},{id:52,name:"Split Floe",theme:"ice",floor:[[-8,-1.7],[1.7,8]],startX:-5,subtitle:"Both slopes lead to the crack in the ice.",ledges:[{x:-4.8,y:-2.9,w:6.4,slope:-.9},{x:4.8,y:-2.9,w:6.4,slope:.9},{x:0,y:-.4,w:11},{x:0,y:2.3,w:6}],spawns:[{kind:"walker",x:1.5,y:2.3,facing:-1},{kind:"walker",x:-1.5,y:2.3,facing:1},{kind:"spitter",x:-4,y:-.4,facing:1},{kind:"walker",x:3,y:-.4,facing:-1},{kind:"walker",x:5,y:-2.9,facing:-1}]},{id:53,name:"Blue Switchback",theme:"ice",floor:[[-6.2,6.2]],startX:-3,subtitle:"Roll left, then right, down the three ramps.",ledges:[{x:1,y:-2.9,w:10,slope:1},{x:-1,y:-.3,w:10,slope:-1},{x:1,y:2.3,w:10,slope:1}],spawns:[{kind:"jumper",x:4,y:2.7,facing:-1},{kind:"walker",x:-2,y:1.9,facing:1},{kind:"spitter",x:-4,y:0,facing:1},{kind:"walker",x:2,y:-.7,facing:-1},{kind:"walker",x:5,y:-2.4,facing:-1},{kind:"walker",x:4,y:-5.4,facing:-1,wait:2}]},{id:54,name:"Shattered Shelf",theme:"ice",floor:[[-8,-4.9],[-2.4,2.4],[4.9,8]],subtitle:"Jump between the three low shelves or fall back in from above.",ledges:[{x:-6.2,y:-2.8,w:3.6,slope:-.8},{x:0,y:-2.8,w:4},{x:6.2,y:-2.8,w:3.6,slope:.8},{x:-3.6,y:-.3,w:5.2},{x:3.6,y:-.3,w:5.2},{x:0,y:2.3,w:11.6,slope:-1}],spawns:[{kind:"spitter",x:-4,y:2.6,facing:1},{kind:"walker",x:3,y:2,facing:-1},{kind:"walker",x:-4,y:-.3,facing:1},{kind:"jumper",x:4,y:-.3,facing:-1},{kind:"walker",x:-6,y:-2.8,facing:1},{kind:"walker",x:6,y:-2.8,facing:-1}]},{id:55,name:"King of the Rift",theme:"ice",floor:Ds,startX:-6.6,subtitle:"Send a ball down either ramp toward the Yeti.",ledges:[{x:-5.6,y:-2.8,w:4.8,slope:-1},{x:5.6,y:-2.8,w:4.8,slope:1},{x:-5.2,y:-.2,w:5.6},{x:5.2,y:-.2,w:5.6},{x:0,y:2.4,w:9.4}],spawns:[{kind:"walker",x:-4.8,y:-.2,facing:1},{kind:"walker",x:4.8,y:-.2,facing:-1}],boss:{kind:"yeti",hp:10,x:0,y:-5.4}},{id:56,name:"Glacial Fan",theme:"ice",floor:[[-8,-2],[1,8]],startX:4,subtitle:"The upper slopes send snowballs toward the outer walls.",ledges:[{x:-4.8,y:-2.9,w:6.4},{x:3,y:-2.9,w:8},{x:0,y:-.4,w:8},{x:-4.6,y:2.2,w:6.8,slope:1.6},{x:4.6,y:2.2,w:6.8,slope:-1.6}],spawns:[{kind:"spitter",x:-5,y:2.1,facing:1},{kind:"jumper",x:5,y:2.1,facing:-1},{kind:"walker",x:-2,y:-.4,facing:1},{kind:"walker",x:2,y:-.4,facing:-1},{kind:"bombminion",x:-5,y:-2.9,facing:1},{kind:"walker",x:2,y:-2.9,facing:-1},{kind:"walker",x:-5,y:-5.4,facing:1,wait:2}]},{id:57,name:"Icefall Bend",theme:"ice",floor:[[-5.5,8]],startX:-1,subtitle:"A long slope leads down to the right wall.",ledges:[{x:1.5,y:-2.8,w:13,slope:-1.4},{x:-5.5,y:-.1,w:5},{x:3,y:-.4,w:6,slope:1},{x:-3.8,y:2.4,w:8.4,slope:-.9},{x:5.5,y:2.4,w:5}],spawns:[{kind:"bat",x:-6,y:3.7,facing:1},{kind:"walker",x:-5,y:2.5,facing:1},{kind:"jumper",x:5,y:2.4,facing:-1},{kind:"spitter",x:-6,y:-.1,facing:1},{kind:"walker",x:4,y:-.2,facing:-1},{kind:"bombminion",x:6,y:-3.3,facing:-1},{kind:"walker",x:-3,y:-2.3,facing:1},{kind:"walker",x:6,y:-5.4,facing:-1,wait:1.8}]},{id:58,name:"Twin Crevasses",theme:"ice",floor:[[-8,-5.5],[-3.2,3.2],[5.5,8]],subtitle:"Slip through either crack to land on a high shelf.",ledges:[{x:0,y:-3,w:7.8},{x:-5.5,y:-1.6,w:4.8,slope:1},{x:5.5,y:-1.6,w:4.8,slope:-1},{x:0,y:-.2,w:4.8},{x:-5.2,y:1.1,w:5},{x:5.2,y:1.1,w:5},{x:0,y:3.4,w:8.2}],spawns:[{kind:"jumper",x:-3,y:3.4,facing:1},{kind:"walker",x:2,y:3.4,facing:-1},{kind:"spitter",x:-5,y:1.1,facing:1},{kind:"walker",x:4,y:1.1,facing:-1},{kind:"bombminion",x:0,y:-.2,facing:1},{kind:"walker",x:6,y:-1.7,facing:-1},{kind:"walker",x:-6,y:-1.7,facing:1},{kind:"bat",x:0,y:2.5,facing:1}]},{id:59,name:"Prism Cascade",theme:"ice",floor:[[-8,-1.3],[1.3,8]],startX:-5,subtitle:"Six ramps feed a narrow gap in the middle.",ledges:[{x:-4.2,y:-2.8,w:6.2,slope:-1},{x:4.2,y:-2.8,w:6.2,slope:1},{x:-5,y:-.2,w:6,slope:-1},{x:5,y:-.2,w:6,slope:1},{x:-4.2,y:2.4,w:6.2,slope:-1.3},{x:4.2,y:2.4,w:6.2,slope:1.3}],spawns:[{kind:"bat",x:5,y:3.9,facing:-1},{kind:"jumper",x:-5,y:2.6,facing:1},{kind:"walker",x:4,y:2.4,facing:-1},{kind:"spitter",x:-6,y:0,facing:1},{kind:"bombminion",x:5,y:-.2,facing:-1},{kind:"walker",x:-3,y:-3,facing:1},{kind:"walker",x:5,y:-2.7,facing:-1}]},{id:60,name:"Frostfire Basin",theme:"ice",floor:Ds,startX:-6.5,subtitle:"Launch balls at the dragon from the flat central shelf.",ledges:[{x:0,y:-2.8,w:7.6},{x:-5,y:-.5,w:6,slope:-1},{x:5,y:-.5,w:6,slope:1},{x:-5.5,y:2.3,w:3.6,slope:-.9},{x:5.5,y:2.3,w:3.6,slope:.9}],spawns:[{kind:"bombminion",x:-5,y:-.5,facing:1},{kind:"bombminion",x:5,y:-.5,facing:-1},{kind:"walker",x:-2,y:-5.4,facing:1}],boss:{kind:"dragon",hp:13,x:0,y:.6}}],hn=[[-8,8]],tc=[{id:61,name:"Toffee Ladder",theme:"candy",floor:[[-8,.6],[3.4,8]],startX:-4,subtitle:"Climb the left tower or take the well straight to the top.",ledges:[{x:-4,y:-2.8,w:5.2},{x:6,y:-2.8,w:4},{x:-4,y:-.2,w:5.2},{x:-4,y:2.4,w:5.2},{x:2,y:2.4,w:4.4}],spawns:[{kind:"walker",x:2,y:2.4,facing:-1},{kind:"walker",x:-5,y:-.2,facing:1},{kind:"walker",x:6,y:-2.8,facing:-1},{kind:"walker",x:6,y:-5.4,facing:-1,wait:2}]},{id:62,name:"Wafer Gate",theme:"candy",floor:hn,subtitle:"Jump up either pillar to reach the long wafer bridge.",ledges:[{x:-4.6,y:-2.8,w:3.8},{x:4.6,y:-2.8,w:3.8},{x:-4.6,y:-.3,w:3.8},{x:4.6,y:-.3,w:3.8},{x:0,y:2.2,w:10.6}],spawns:[{kind:"spitter",x:4,y:2.2,facing:-1},{kind:"walker",x:-4,y:2.2,facing:1},{kind:"jumper",x:-4.6,y:-.3,facing:1},{kind:"walker",x:4.6,y:-.3,facing:-1},{kind:"walker",x:-4.6,y:-2.8,facing:1},{kind:"walker",x:4.6,y:-2.8,facing:-1}]},{id:63,name:"Fudge Chimney",theme:"candy",floor:[[-8,5.9]],startX:-3,subtitle:"Fall beside the wall to reach the tallest stack.",ledges:[{x:-5.4,y:-3,w:5.2},{x:.6,y:-3,w:4},{x:6,y:-3,w:4},{x:-5.4,y:-.6,w:5.2},{x:6,y:-.6,w:4},{x:.6,y:1.3,w:4},{x:6,y:1.6,w:4},{x:6,y:3.8,w:4}],spawns:[{kind:"walker",x:6,y:3.8,facing:-1},{kind:"spitter",x:6,y:1.6,facing:-1},{kind:"walker",x:.6,y:1.3,facing:-1},{kind:"walker",x:-6,y:-.6,facing:1},{kind:"jumper",x:6,y:-.6,facing:-1},{kind:"walker",x:1,y:-3,facing:-1}]},{id:64,name:"Caramel Drawbridge",theme:"candy",floor:[[-8,-2],[2,8]],startX:-6,subtitle:"The low bridge spans a well beneath the two towers.",ledges:[{x:-6,y:-2.9,w:4},{x:0,y:-2.9,w:6},{x:6,y:-2.9,w:4},{x:-6,y:-.4,w:4},{x:6,y:-.4,w:4},{x:-6,y:2.2,w:4},{x:6,y:2.2,w:4},{x:0,y:2.8,w:5}],spawns:[{kind:"bat",x:0,y:-1.2,facing:1},{kind:"walker",x:0,y:2.8,facing:1},{kind:"walker",x:-6,y:2.2,facing:1},{kind:"walker",x:6,y:2.2,facing:-1},{kind:"jumper",x:6,y:-.4,facing:-1},{kind:"walker",x:-6,y:-.4,facing:1},{kind:"walker",x:1,y:-2.9,facing:-1}]},{id:65,name:"Nougat Throne",theme:"candy",floor:hn,startX:-7,subtitle:"Roll a frozen guard off a side ledge to hit the Yeti.",ledges:[{x:-5.8,y:-2.7,w:4.4},{x:5.8,y:-2.7,w:4.4},{x:-5.8,y:0,w:4.4},{x:0,y:0,w:4.8},{x:5.8,y:0,w:4.4},{x:0,y:2.6,w:4.8}],spawns:[{kind:"walker",x:-5.8,y:0,facing:1},{kind:"walker",x:5.8,y:0,facing:-1}],boss:{kind:"yeti",hp:11,x:0,y:-5.4}},{id:66,name:"Brittle Staircase",theme:"candy",floor:[[-5.4,8]],startX:1,subtitle:"The well drops you onto the highest step on the left.",ledges:[{x:-5.8,y:-2.8,w:4.4},{x:0,y:-2.8,w:4},{x:5.8,y:-2.8,w:4.4},{x:5.8,y:-.4,w:4.4},{x:-5.8,y:.1,w:4.4},{x:0,y:1,w:4},{x:-5.8,y:2.5,w:4.4}],spawns:[{kind:"spitter",x:-5.8,y:2.5,facing:1},{kind:"jumper",x:0,y:1,facing:1},{kind:"walker",x:-5.8,y:.1,facing:1},{kind:"walker",x:5.8,y:-.4,facing:-1},{kind:"bombminion",x:-5.8,y:-2.8,facing:1},{kind:"walker",x:5.8,y:-2.8,facing:-1},{kind:"walker",x:-4,y:-5.4,facing:1,wait:2}]},{id:67,name:"Sugar Spindle",theme:"candy",floor:[[-5.7,5.7]],subtitle:"Use the side wells to reach the flanks of the central tower.",ledges:[{x:0,y:-3,w:4.4},{x:-5.2,y:-1.7,w:4.6},{x:5.2,y:-1.7,w:4.6},{x:0,y:-.7,w:4.4},{x:-5.2,y:.8,w:4.6},{x:5.2,y:.8,w:4.6},{x:0,y:1.5,w:4.4},{x:0,y:3.7,w:4.4}],spawns:[{kind:"bat",x:-6.5,y:2.8,facing:1},{kind:"spitter",x:0,y:3.7,facing:1},{kind:"jumper",x:0,y:1.5,facing:1},{kind:"walker",x:5.2,y:.8,facing:-1},{kind:"walker",x:-5.2,y:.8,facing:1},{kind:"walker",x:0,y:-.7,facing:1},{kind:"bombminion",x:5.2,y:-1.7,facing:-1},{kind:"walker",x:-5.2,y:-1.7,facing:1}]},{id:68,name:"Honeycomb Halls",theme:"candy",floor:[[-8,-5.2],[-2.8,2.8],[5.2,8]],startX:-1,subtitle:"Two wells open beneath a pair of narrow towers.",ledges:[{x:-4,y:-2.9,w:3.6},{x:4,y:-2.9,w:3.6},{x:0,y:-1.4,w:3.6},{x:-4,y:-.3,w:3.6},{x:4,y:-.3,w:3.6},{x:0,y:1.2,w:3.6},{x:-4,y:2.2,w:3.6},{x:4,y:2.2,w:3.6},{x:0,y:3.6,w:3.6}],spawns:[{kind:"walker",x:0,y:3.6,facing:1},{kind:"walker",x:-4,y:2.2,facing:1},{kind:"walker",x:4,y:2.2,facing:-1},{kind:"jumper",x:0,y:1.2,facing:1},{kind:"bombminion",x:4,y:-.3,facing:-1},{kind:"walker",x:-4,y:-.3,facing:1},{kind:"walker",x:-4,y:-2.9,facing:1},{kind:"walker",x:4,y:-2.9,facing:-1}]},{id:69,name:"Taffy Skyline",theme:"candy",floor:[[-8,-3.7],[-1.7,1.7],[3.7,8]],subtitle:"Twin wells separate three towers of taffy.",ledges:[{x:-5.5,y:-3,w:4.8},{x:0,y:-3,w:3.6},{x:5.5,y:-3,w:4.8},{x:-5.5,y:-.6,w:4.8},{x:0,y:-.6,w:3.6},{x:5.5,y:-.6,w:4.8},{x:-5.5,y:1.8,w:4.8},{x:0,y:1.8,w:3.6},{x:5.5,y:1.8,w:4.8}],spawns:[{kind:"bat",x:-5,y:3.4,facing:1},{kind:"spitter",x:5.5,y:1.8,facing:-1},{kind:"jumper",x:-5.5,y:1.8,facing:1},{kind:"walker",x:0,y:-.6,facing:1},{kind:"bombminion",x:-5.5,y:-.6,facing:1},{kind:"walker",x:5.5,y:-.6,facing:-1},{kind:"walker",x:5.5,y:-3,facing:-1},{kind:"walker",x:-5.5,y:-3,facing:1}]},{id:70,name:"Candied Citadel",theme:"candy",floor:hn,startX:-6.5,subtitle:"Fight the dragon between two stacks of candy.",ledges:[{x:-6,y:-2.8,w:4},{x:0,y:-2.8,w:5.2},{x:6,y:-2.8,w:4},{x:-6,y:-.3,w:4},{x:6,y:-.3,w:4},{x:-6,y:2.2,w:4},{x:6,y:2.2,w:4}],spawns:[{kind:"bombminion",x:-6,y:-.3,facing:1},{kind:"bombminion",x:6,y:-.3,facing:-1},{kind:"walker",x:2,y:-5.4,facing:1}],boss:{kind:"dragon",hp:14,x:0,y:.6}}],ec=[{id:71,name:"Fuse School",theme:"forge",floor:[[-8,8]],startX:-3.6,subtitle:"Two snow hits put out a lit fuse.",ledges:[{x:-3,y:-2.9,w:8},{x:5.6,y:-2.9,w:4.8},{x:2,y:-.4,w:7.6},{x:-4.8,y:1.8,w:6.4}],spawns:[{kind:"bombminion",x:1,y:-5.4,facing:-1},{kind:"walker",x:6,y:-5.4,facing:-1,wait:1.4},{kind:"walker",x:5.4,y:-2.9,facing:-1},{kind:"bombminion",x:3,y:-.4,facing:-1},{kind:"walker",x:-5,y:1.8,facing:1}]},{id:72,name:"Coal Scuttle",theme:"forge",floor:[[-8,8]],startX:-5.5,subtitle:"Kick down the long ramp before the bombs reach you.",ledges:[{x:0,y:-2.8,w:12,slope:-1.4},{x:-5.7,y:.4,w:4.6},{x:4.8,y:-.6,w:6.4},{x:-.6,y:2.3,w:6.6}],spawns:[{kind:"walker",x:-1.5,y:-5.4,facing:1,wait:1.2},{kind:"bombminion",x:5,y:-5.4,facing:-1},{kind:"bombminion",x:4,y:-3.3,facing:-1},{kind:"walker",x:-4,y:-2.3,facing:1},{kind:"spitter",x:5,y:-.6,facing:-1},{kind:"walker",x:0,y:2.3,facing:1}]},{id:73,name:"Hoist Shaft",theme:"forge",floor:[[-8,5.2]],startX:-3,subtitle:"Drop through the right shaft to land above the spitter.",ledges:[{x:-5.6,y:-2.8,w:4.8},{x:1.2,y:-2.8,w:5.4},{x:-2,y:0,w:7.2},{x:5.8,y:0,w:4.4},{x:-5.7,y:2.5,w:4.6},{x:3.5,y:2.5,w:8.6}],spawns:[{kind:"bombminion",x:3,y:-5.4,facing:-1},{kind:"walker",x:-6,y:-2.8,facing:1},{kind:"walker",x:1,y:-2.8,facing:-1},{kind:"bombminion",x:-2,y:0,facing:1},{kind:"spitter",x:5.5,y:0,facing:-1},{kind:"walker",x:-6,y:2.5,facing:1}]},{id:74,name:"Blasting Caps",theme:"forge",floor:[[-8,8]],subtitle:"Three bombs hunt you across the split tracks.",ledges:[{x:-4,y:-2.9,w:5.2,slope:1},{x:4,y:-2.9,w:5.2,slope:-1},{x:0,y:0,w:5.4},{x:-6,y:0,w:4},{x:6,y:0,w:4},{x:-1,y:2.6,w:11}],spawns:[{kind:"bombminion",x:-6,y:-5.4,facing:1},{kind:"bombminion",x:6,y:-5.4,facing:-1},{kind:"walker",x:-4,y:-2.9,facing:1},{kind:"walker",x:4,y:-2.9,facing:-1},{kind:"bombminion",x:5.8,y:0,facing:-1},{kind:"spitter",x:-4,y:2.6,facing:1},{kind:"jumper",x:2.4,y:2.6,facing:-1}]},{id:75,name:"The Pit Foreman",theme:"forge",floor:[[-8,8]],startX:-6.5,subtitle:"Freeze the bomb and roll it into the Yeti.",ledges:[{x:-6.1,y:-2.8,w:3.8},{x:5,y:-2.8,w:6},{x:-4.8,y:-.1,w:6.4},{x:5.8,y:0,w:4.4},{x:-2.1,y:2.4,w:6.8},{x:5.4,y:2.4,w:5.2}],spawns:[{kind:"bombminion",x:-4.5,y:-.1,facing:1},{kind:"walker",x:2,y:-5.4,facing:1}],boss:{kind:"yeti",hp:11,x:0,y:-5.4}},{id:76,name:"Kiln Crossing",theme:"forge",floor:[[-8,-1.5],[1.5,8]],startX:-5,subtitle:"Use the center shaft to get above the two ramps.",ledges:[{x:-4.3,y:-3,w:7.4},{x:5.8,y:-3,w:4.4},{x:-5.2,y:-.4,w:5.6,slope:-1},{x:2.5,y:-.4,w:7,slope:1},{x:0,y:2.2,w:7.8}],spawns:[{kind:"bombminion",x:5,y:-5.4,facing:-1},{kind:"walker",x:-2,y:-3,facing:1},{kind:"spitter",x:6,y:-3,facing:-1},{kind:"bombminion",x:-5,y:-.4,facing:1},{kind:"bombminion",x:4,y:-.2,facing:-1},{kind:"walker",x:-2,y:2.2,facing:1},{kind:"walker",x:2,y:2.2,facing:-1}]},{id:77,name:"Ore Sorting",theme:"forge",floor:[[-8,8]],startX:2,subtitle:"A bat dives between the three loading bays.",ledges:[{x:-6.2,y:-2.7,w:3.6},{x:0,y:-2.7,w:5},{x:6.2,y:-2.7,w:3.6},{x:-4,y:-.2,w:7.6},{x:4.8,y:-.2,w:5.6},{x:-4.6,y:2.4,w:5.8},{x:4,y:2.4,w:4.8}],spawns:[{kind:"bombminion",x:-5,y:-5.4,facing:1},{kind:"walker",x:6,y:-2.7,facing:-1},{kind:"spitter",x:-6,y:-2.7,facing:1},{kind:"bombminion",x:-2,y:-.2,facing:1},{kind:"bombminion",x:5,y:-.2,facing:-1},{kind:"walker",x:-4,y:2.4,facing:1},{kind:"bat",x:1,y:3,facing:-1}]},{id:78,name:"Switchback Mine",theme:"forge",floor:[[-8,-4.6],[-2.2,8]],startX:4,subtitle:"Follow the zigzag up or take the shortcut on the left.",ledges:[{x:3.4,y:-3,w:9.2,slope:.8},{x:-3.7,y:-1,w:7.2,slope:-.8},{x:3,y:1,w:8.2,slope:.8},{x:-3.6,y:3,w:8.8,slope:-.8}],spawns:[{kind:"walker",x:0,y:-5.4,facing:-1,wait:1.5},{kind:"bombminion",x:6,y:-2.8,facing:-1},{kind:"spitter",x:1,y:-3.2,facing:-1},{kind:"walker",x:-5,y:-.9,facing:1},{kind:"bombminion",x:-2,y:-1.2,facing:1},{kind:"jumper",x:6,y:1.3,facing:-1},{kind:"bombminion",x:2,y:.9,facing:-1},{kind:"walker",x:-5,y:3.1,facing:1}]},{id:79,name:"Powder Magazine",theme:"forge",floor:[[-8,8]],subtitle:"Four bombs close in from the ends of the galleries.",ledges:[{x:-5,y:-2.7,w:6},{x:5,y:-2.7,w:6},{x:0,y:-.1,w:12.4},{x:-5.9,y:2.4,w:4.2},{x:0,y:2.4,w:4},{x:5.9,y:2.4,w:4.2}],spawns:[{kind:"bombminion",x:-7,y:-5.4,facing:1},{kind:"bombminion",x:7,y:-5.4,facing:-1},{kind:"walker",x:-4,y:-2.7,facing:1},{kind:"walker",x:4,y:-2.7,facing:-1},{kind:"bombminion",x:-5,y:-.1,facing:1},{kind:"bombminion",x:5,y:-.1,facing:-1},{kind:"spitter",x:-6,y:2.4,facing:1},{kind:"spitter",x:6,y:2.4,facing:-1},{kind:"jumper",x:0,y:2.4,facing:1}]},{id:80,name:"Heart of the Mine",theme:"forge",floor:[[-8,8]],startX:-6.5,subtitle:"Launch a frozen bomb at the dragon from the lower track.",ledges:[{x:0,y:-2.9,w:10.8},{x:-6,y:-.3,w:4},{x:6,y:-.3,w:4},{x:-5.5,y:2.5,w:3.4},{x:5.5,y:2.5,w:3.4}],spawns:[{kind:"bombminion",x:-6,y:-.3,facing:1},{kind:"bombminion",x:6,y:-.3,facing:-1},{kind:"walker",x:2,y:-5.4,facing:1}],boss:{kind:"dragon",hp:14,x:0,y:.6}}],ic=[{id:81,name:"Watchtower Duty",theme:"castle",floor:[[-8,8]],startX:-4.6,subtitle:"Jump the first ember and watch for a bat above the gate.",ledges:[{x:-4.8,y:-2.8,w:6.4},{x:4,y:-2.8,w:6.6},{x:-3,y:-.2,w:7.6},{x:-4.6,y:2.3,w:5.6}],spawns:[{kind:"spitter",x:2,y:-5.4,facing:-1},{kind:"walker",x:6,y:-5.4,facing:-1,wait:1.8},{kind:"walker",x:4,y:-2.8,facing:-1},{kind:"bat",x:3.2,y:1.6,facing:-1},{kind:"walker",x:-5,y:2.3,facing:1}]},{id:82,name:"Arrow Slits",theme:"castle",floor:[[-8,8]],startX:-4,subtitle:"Spitters on both sides can fire across the low bridge.",ledges:[{x:-6.2,y:-2.8,w:3.6},{x:0,y:-2.8,w:4.2},{x:6.2,y:-2.8,w:3.6},{x:-2.4,y:-.1,w:7.8},{x:4.8,y:2.2,w:6.4}],spawns:[{kind:"spitter",x:-6,y:-2.8,facing:1},{kind:"spitter",x:6,y:-2.8,facing:-1},{kind:"walker",x:5,y:-5.4,facing:-1,wait:1},{kind:"walker",x:-4,y:-.1,facing:1},{kind:"walker",x:1,y:-.1,facing:-1},{kind:"bat",x:6,y:3.5,facing:-1}]},{id:83,name:"Bell Ringers",theme:"castle",floor:[[-8,-1],[1,8]],startX:-3.4,subtitle:"Two bats patrol the gap between the bell towers.",ledges:[{x:-5.5,y:-3,w:5},{x:5.5,y:-3,w:5},{x:0,y:-2.4,w:4.6},{x:-5.5,y:-.5,w:5},{x:5.5,y:-.5,w:5},{x:-5.5,y:2,w:5},{x:5.5,y:2,w:5},{x:0,y:3.5,w:4.4}],spawns:[{kind:"walker",x:4,y:-5.4,facing:-1},{kind:"spitter",x:-5,y:-.5,facing:1},{kind:"spitter",x:5,y:-.5,facing:-1},{kind:"bat",x:-1.6,y:1.3,facing:1},{kind:"bat",x:1.6,y:1.3,facing:-1},{kind:"walker",x:0,y:3.5,facing:1}]},{id:84,name:"The Royal Stairs",theme:"castle",floor:[[-8,8]],startX:-4,subtitle:"Climb past three spitters to reach the top step.",ledges:[{x:-5.6,y:-3,w:4.8},{x:-1.4,y:-1.5,w:3.6},{x:3,y:0,w:4.4},{x:6.4,y:1.9,w:3.2},{x:0,y:3.1,w:7.2},{x:5.8,y:-2.9,w:4.4}],spawns:[{kind:"spitter",x:-6,y:-3,facing:1},{kind:"walker",x:-1.4,y:-1.5,facing:1},{kind:"spitter",x:3,y:0,facing:-1},{kind:"walker",x:6.5,y:1.9,facing:-1},{kind:"spitter",x:1,y:3.1,facing:-1},{kind:"walker",x:6,y:-2.9,facing:-1},{kind:"bat",x:-5,y:2.7,facing:1}]},{id:85,name:"Royal Audience",theme:"castle",floor:[[-8,8]],startX:-6.4,subtitle:"Leap to the side galleries when the Yeti slams the floor.",ledges:[{x:-5,y:-2.8,w:6},{x:5,y:-2.8,w:6},{x:0,y:-.3,w:9.2},{x:-5.4,y:2.2,w:5.2},{x:5.4,y:2.2,w:5.2}],spawns:[{kind:"spitter",x:0,y:-.3,facing:-1},{kind:"walker",x:-3,y:-.3,facing:1}],boss:{kind:"yeti",hp:11,x:0,y:-5.4}},{id:86,name:"The Long Hall",theme:"castle",floor:[[-8,8]],startX:-2,subtitle:"Roll along the long middle ledge to sweep up three guards.",ledges:[{x:-5.9,y:-2.9,w:4.2},{x:3.2,y:-2.9,w:8.4},{x:0,y:-.3,w:14},{x:-5,y:2.4,w:5.2},{x:2.3,y:2.4,w:7.4}],spawns:[{kind:"spitter",x:-5,y:-.3,facing:1},{kind:"walker",x:0,y:-.3,facing:1},{kind:"spitter",x:5,y:-.3,facing:-1},{kind:"walker",x:3,y:-2.9,facing:-1},{kind:"bat",x:6,y:3.6,facing:-1},{kind:"bat",x:-2,y:1.1,facing:1},{kind:"jumper",x:-5,y:2.4,facing:1}]},{id:87,name:"Drawbridge Drop",theme:"castle",floor:[[-8,-4.6],[-1.6,8]],startX:4,subtitle:"The moat leads straight to the high bridge.",ledges:[{x:3.9,y:-3,w:8.2},{x:-6.3,y:-2.5,w:3.4},{x:0,y:-.4,w:6.6},{x:6.2,y:-.4,w:3.6},{x:-2,y:2.1,w:11.4}],spawns:[{kind:"walker",x:-6,y:-5.4,facing:1},{kind:"spitter",x:2,y:-3,facing:-1},{kind:"walker",x:6,y:-3,facing:-1},{kind:"spitter",x:6,y:-.4,facing:-1},{kind:"jumper",x:-2,y:-.4,facing:1},{kind:"spitter",x:0,y:2.1,facing:1},{kind:"walker",x:-5,y:2.1,facing:1},{kind:"bat",x:3,y:3.6,facing:-1}]},{id:88,name:"Midnight Council",theme:"castle",floor:[[-5.6,5.6]],startX:1.8,subtitle:"Three bats swoop through the split throne room.",ledges:[{x:0,y:-3.2,w:6.4},{x:-5.2,y:-1.3,w:4.8},{x:5.2,y:-1.3,w:4.8},{x:-2,y:.9,w:4.8},{x:4.6,y:1.3,w:5.2},{x:-5,y:3.2,w:4.8}],spawns:[{kind:"spitter",x:-5,y:-1.3,facing:1},{kind:"spitter",x:5,y:-1.3,facing:-1},{kind:"bat",x:2,y:3,facing:-1},{kind:"bat",x:-4,y:1.3,facing:1},{kind:"bat",x:5,y:-3.6,facing:-1},{kind:"walker",x:-2,y:.9,facing:1},{kind:"walker",x:5,y:1.3,facing:-1},{kind:"walker",x:-5,y:3.2,facing:1}]},{id:89,name:"Crown Guard",theme:"castle",floor:[[-8,8]],startX:-2,subtitle:"Four spitters guard two pairs of balconies.",ledges:[{x:-5.9,y:-3,w:4.2},{x:5.9,y:-3,w:4.2},{x:-2.6,y:-.6,w:4.4},{x:2.6,y:-.6,w:4.4},{x:-5.8,y:1.8,w:4.4},{x:5.8,y:1.8,w:4.4},{x:0,y:3.4,w:5.6}],spawns:[{kind:"spitter",x:-6,y:-3,facing:1},{kind:"spitter",x:6,y:-3,facing:-1},{kind:"spitter",x:-6,y:1.8,facing:1},{kind:"spitter",x:6,y:1.8,facing:-1},{kind:"walker",x:-2.6,y:-.6,facing:1},{kind:"walker",x:2.6,y:-.6,facing:-1},{kind:"jumper",x:0,y:3.4,facing:1},{kind:"bat",x:4,y:3.7,facing:-1},{kind:"bat",x:-4,y:3.7,facing:1}]},{id:90,name:"Dragon Regent",theme:"castle",floor:[[-8,8]],startX:-6.2,subtitle:"Freeze the spitters and strike when the dragon rests.",ledges:[{x:-3.8,y:-2.8,w:7.4},{x:4,y:-2.8,w:5.6},{x:-6,y:-.2,w:4},{x:6,y:-.2,w:4},{x:-5.4,y:2.4,w:3.4},{x:5.4,y:2.4,w:3.4}],spawns:[{kind:"spitter",x:-6,y:-.2,facing:1},{kind:"spitter",x:6,y:-.2,facing:-1},{kind:"walker",x:2,y:-5.4,facing:1}],boss:{kind:"dragon",hp:14,x:0,y:.6}}],nc=[{id:91,name:"Base Camp",theme:"ice",floor:[[-5.2,8]],startX:-3.2,subtitle:"Drop down the left shaft to start a downhill roll.",ledges:[{x:2.5,y:-2.9,w:10.2,slope:1},{x:-3.8,y:-.3,w:6.4},{x:4.4,y:-.3,w:7.2},{x:-3,y:2.4,w:10,slope:-1.6}],spawns:[{kind:"walker",x:6,y:-5.4,facing:-1,wait:1.8},{kind:"walker",x:-3,y:-.3,facing:1},{kind:"spitter",x:5,y:-.3,facing:-1},{kind:"walker",x:-6,y:2.9,facing:1},{kind:"walker",x:0,y:1.9,facing:1}]},{id:92,name:"Snow Bowl",theme:"ice",floor:[[-8,8]],subtitle:"Twin slopes feed rolling balls into the bowl.",ledges:[{x:0,y:-2.9,w:12},{x:-5,y:-.2,w:6,slope:-1.4},{x:5,y:-.2,w:6,slope:1.4},{x:0,y:1.8,w:4.8},{x:-5.8,y:3.1,w:4.4},{x:5.8,y:3.1,w:4.4}],spawns:[{kind:"walker",x:3,y:-5.4,facing:-1,wait:1.4},{kind:"bombminion",x:-4,y:-2.9,facing:1},{kind:"spitter",x:-5,y:-.2,facing:1},{kind:"walker",x:5,y:-.2,facing:-1},{kind:"jumper",x:0,y:1.8,facing:1},{kind:"bat",x:4,y:2,facing:-1}]},{id:93,name:"Split Glacier",theme:"ice",floor:[[-8,-1.2],[1.2,8]],startX:4,subtitle:"The crack in the ice leads to a pair of high ramps.",ledges:[{x:-4.2,y:-2.9,w:7.6},{x:4.2,y:-2.9,w:7.6},{x:0,y:-.3,w:10},{x:-4.1,y:2.3,w:7.6,slope:1.2},{x:4.1,y:2.3,w:7.6,slope:-1.2}],spawns:[{kind:"spitter",x:-5,y:-5.4,facing:1},{kind:"walker",x:4,y:-2.9,facing:-1},{kind:"jumper",x:-5,y:-2.9,facing:1},{kind:"bombminion",x:2,y:-.3,facing:-1},{kind:"walker",x:-2,y:-.3,facing:1},{kind:"walker",x:4,y:2.3,facing:-1},{kind:"walker",x:-4,y:2.3,facing:1}]},{id:94,name:"Icefall Traverse",theme:"ice",floor:[[-8,5.8]],startX:-2.2,subtitle:"Kick down the slopes on your way across the icefall.",ledges:[{x:-4.6,y:-3,w:6.8},{x:3.6,y:-2.5,w:7.6,slope:-1.2},{x:-2.4,y:.4,w:7.8,slope:-1.2},{x:4.8,y:1.2,w:5.8},{x:-3.6,y:3,w:8.8,slope:-1.4}],spawns:[{kind:"walker",x:-5,y:-5.4,facing:1},{kind:"spitter",x:-4,y:-3,facing:1},{kind:"walker",x:4,y:-2.6,facing:-1},{kind:"bombminion",x:0,y:0,facing:1},{kind:"spitter",x:5,y:1.2,facing:-1},{kind:"walker",x:-6,y:3.4,facing:1},{kind:"bat",x:5,y:3.4,facing:-1}]},{id:95,name:"Yeti of the Pass",theme:"ice",floor:[[-8,8]],startX:-5.8,subtitle:"Kick down the side slopes as the Yeti crosses the pass.",ledges:[{x:-5.6,y:-2.9,w:4.8,slope:-1.1},{x:5.6,y:-2.9,w:4.8,slope:1.1},{x:-5.3,y:-.2,w:5.4},{x:5.3,y:-.2,w:5.4},{x:-2.7,y:2.2,w:4.6},{x:2.7,y:2.2,w:4.6}],spawns:[{kind:"walker",x:-5,y:-.2,facing:1},{kind:"bombminion",x:5,y:-.2,facing:-1}],boss:{kind:"yeti",hp:12,x:0,y:-5.4}},{id:96,name:"Wind Gap",theme:"ice",floor:[[-5.6,5.6]],subtitle:"Both outer shafts lead to the long sloping ridge.",ledges:[{x:-3.8,y:-3.1,w:4},{x:3.8,y:-3.1,w:4},{x:0,y:-.6,w:7.8},{x:-6,y:.6,w:3.6},{x:6,y:.6,w:3.6},{x:0,y:3,w:14.8,slope:-1.2}],spawns:[{kind:"walker",x:4,y:-5.4,facing:-1,wait:1.4},{kind:"spitter",x:-4,y:-3.1,facing:1},{kind:"walker",x:3.8,y:-3.1,facing:-1},{kind:"bombminion",x:0,y:-.6,facing:1},{kind:"walker",x:6,y:.6,facing:-1},{kind:"bat",x:-5,y:1.6,facing:1},{kind:"walker",x:-4,y:3.3,facing:1},{kind:"spitter",x:4,y:2.7,facing:-1}]},{id:97,name:"Needle Ridge",theme:"ice",floor:[[-8,.8],[3.4,8]],startX:-4.4,subtitle:"Two jumpers guard the narrow steps up the middle.",ledges:[{x:-5.4,y:-2.8,w:5.2,slope:1},{x:0,y:-2.8,w:3.4},{x:5.6,y:-2.8,w:4.8},{x:0,y:-.4,w:3.4},{x:-5.6,y:0,w:4.8},{x:5.6,y:0,w:4.8,slope:-1},{x:0,y:2,w:3.4},{x:5.4,y:2.8,w:5.2}],spawns:[{kind:"walker",x:5,y:-5.4,facing:-1},{kind:"spitter",x:-5,y:-2.7,facing:1},{kind:"jumper",x:0,y:-2.8,facing:1},{kind:"walker",x:5,y:-2.8,facing:-1},{kind:"bombminion",x:-6,y:0,facing:1},{kind:"walker",x:6,y:-.1,facing:-1},{kind:"jumper",x:0,y:2,facing:1},{kind:"bat",x:-4,y:3,facing:1}]},{id:98,name:"North Face",theme:"ice",floor:[[-8,8]],subtitle:"Freeze the bombs before they reach the foot of the climb.",ledges:[{x:-1,y:-3,w:12.8,slope:1},{x:-5.8,y:-.7,w:4.4},{x:2.8,y:-.2,w:10.4,slope:1},{x:-3.6,y:2,w:8.8,slope:1},{x:5.3,y:2.6,w:5.4,slope:1}],spawns:[{kind:"bombminion",x:6,y:-5.4,facing:-1},{kind:"bombminion",x:-6,y:-5.4,facing:1},{kind:"walker",x:-4,y:-3.2,facing:1},{kind:"walker",x:2,y:-2.8,facing:-1},{kind:"spitter",x:-6,y:-.7,facing:1},{kind:"bombminion",x:6,y:.1,facing:-1},{kind:"jumper",x:-2,y:2.2,facing:1},{kind:"bat",x:3,y:3.8,facing:-1},{kind:"spitter",x:5,y:2.5,facing:-1}]},{id:99,name:"Aurora Divide",theme:"ice",floor:[[-8,-5],[-2.6,2.6],[5,8]],subtitle:"Choose a shaft to flank the nine guards on the summit.",ledges:[{x:-5.2,y:-2.9,w:5.6,slope:-.8},{x:0,y:-2.9,w:3.6},{x:5.2,y:-2.9,w:5.6,slope:.8},{x:-3.6,y:-.2,w:6.4},{x:3.6,y:-.2,w:6.4},{x:0,y:2.6,w:12.4,slope:1.6}],spawns:[{kind:"bombminion",x:-6,y:-5.4,facing:1},{kind:"bombminion",x:6,y:-5.4,facing:-1},{kind:"spitter",x:-5,y:-2.9,facing:1},{kind:"spitter",x:5,y:-2.9,facing:-1},{kind:"walker",x:-4,y:-.2,facing:1},{kind:"walker",x:4,y:-.2,facing:-1},{kind:"jumper",x:0,y:2.6,facing:1},{kind:"bat",x:-5,y:3.6,facing:1},{kind:"bat",x:5,y:3.8,facing:-1}]},{id:100,name:"The Last Ascent",theme:"ice",floor:[[-8,8]],startX:-5.5,subtitle:"Kick high from the twin ramps to hit the final dragon.",ledges:[{x:-4.6,y:-2.9,w:6.8,slope:-1},{x:4.6,y:-2.9,w:6.8,slope:1},{x:-5.7,y:-.3,w:4.6},{x:5.7,y:-.3,w:4.6},{x:-5.8,y:2.2,w:4.4},{x:5.8,y:2.2,w:4.4}],spawns:[{kind:"bombminion",x:-5.6,y:-.3,facing:1},{kind:"bombminion",x:5.6,y:-.3,facing:-1},{kind:"walker",x:2,y:-5.4,facing:1}],boss:{kind:"dragon",hp:15,x:0,y:.6}}],G=8,Y=-5.4,fs=6,cr=-7.4,hr=6.6,Oi=10,Hs=[{name:"Winter Keep",theme:"castle"},{name:"Glacier Run",theme:"ice"},{name:"Sugar Wells",theme:"candy"},{name:"Ember Works",theme:"forge"},{name:"Belfry Heights",theme:"castle"},{name:"Crystal Rift",theme:"ice"},{name:"Toffee Towers",theme:"candy"},{name:"Cinder Mines",theme:"forge"},{name:"Crown Citadel",theme:"castle"},{name:"Polar Summit",theme:"ice"}],Tt=[...Yl,...Kl,...ql,...Jl,...Zl,...Ql,...tc,...ec,...ic,...nc],$e=3*Tt.length,sc={id:0,name:"Practice Yard",theme:"castle",floor:[[-8,8]],subtitle:"Nothing here can hurt you.",ledges:[{x:-4.6,y:-2.8,w:4.6},{x:4.6,y:-2.8,w:4.6}],spawns:[]};function Vt(i,t){const e=Math.max(0,Math.min(1,(t-(i.x-i.w/2))/i.w));return i.y+(e-.5)*(i.slope??0)}function ps(i){return i.id===1?2:i.id<=3?3:Math.min(4,i.spawns.length)}const di="../art/frost-roll/",Fs=[["speed",T.potionTime],["power",T.potionTime],["range",T.potionTime],["giant",T.giantTime]];function ot(i,t,e){const n=document.createElement(i);return t&&(n.className=t),e.appendChild(n),n}function dn(i,t){const e=document.createElement("img");return e.src=`${di}ic-${i}.webp`,e.alt="",t.appendChild(e),e}function ac(i){return i>=5?"AVALANCHE!":i===4?"SUPER!":i===3?"TRIPLE!":"DOUBLE!"}class oc{hearts=[];score;stage;rings;chain;chainText;callout;calloutWordEl;calloutNumEl;boss;bossPic;bossName;bossFill;bossGhost;bossMarks;seen={};shown=0;scoreStart=0;scoreTarget=0;scoreElapsed=0;prevLives=-1;chainPulse;chainT=0;calloutT1=0;calloutT2=0;constructor(t,e){const n=document.createElement("style");n.textContent=e,document.head.appendChild(n);const s=ot("div","fr-left",t),a=ot("div","fr-hearts",s);for(let p=0;p<T.maxLives;p++)this.hearts.push(dn("heart",a));const o=ot("div","fr-num is-stage",s);ot("small","",o).textContent="FLOOR",this.stage=o.appendChild(document.createTextNode("1"));const r=ot("div","fr-num is-score",s),l=document.createElement("img");l.src=new URL(`${di}ui/star-full.webp`,document.baseURI).href,l.alt="",r.appendChild(l),this.score=r.appendChild(document.createTextNode("0"));const h=ot("div","fr-potions",t);this.rings={};for(const[p]of Fs){const m=ot("div","fr-potion",h);dn(p,ot("span","",m));const x=ot("em","",m).appendChild(document.createTextNode(""));this.rings[p]={box:m,time:x}}this.chain=ot("div","fr-chain",t),dn("chain",this.chain),this.chainText=ot("b","",this.chain).appendChild(document.createTextNode("x2")),this.callout=ot("div","fr-callout",t),this.calloutWordEl=ot("strong","",this.callout),this.calloutNumEl=ot("span","",this.callout),this.boss=ot("div","fr-boss",t);const c=ot("div","fr-boss-row",this.boss);this.bossPic=document.createElement("img"),this.bossPic.className="fr-boss-pic",this.bossPic.alt="",c.appendChild(this.bossPic);const d=ot("div","fr-boss-body",c),f=ot("i","",d);this.bossGhost=ot("s","",f),this.bossFill=ot("u","",f),this.bossMarks=[ot("em","",f),ot("em","",f)],this.bossName=ot("b","",d)}changed(t,e){return this.seen[t]===e?!1:(this.seen[t]=e,!0)}events(t){let e=0;for(const n of t)(n.type==="sweep"||n.type==="chain_link")&&n.combo&&n.combo>=2&&n.combo>e&&(e=n.combo);e>=2&&this.showCallout(e)}showCallout(t){window.clearTimeout(this.calloutT1),window.clearTimeout(this.calloutT2),this.calloutWordEl.textContent=ac(t),this.calloutNumEl.textContent=`×${t}`,this.callout.dataset.tier=t>=5?"5":String(t),this.callout.classList.remove("is-in","is-out"),this.callout.offsetWidth,this.callout.classList.add("is-in"),this.calloutT1=window.setTimeout(()=>{this.callout.classList.remove("is-in"),this.callout.classList.add("is-out"),this.calloutT2=window.setTimeout(()=>{this.callout.classList.remove("is-out")},210)},720)}hitChain(t){t<2||(this.chainText.data=`x${t}`,this.chainT=1.8,this.chain.classList.add("is-on"),this.chain.classList.remove("fr-record"),this.chainPulse?(this.chainPulse.currentTime=0,this.chainPulse.play()):(this.chain.classList.add("is-hit"),this.chainPulse=this.chainText.parentElement?.getAnimations()[0]))}reset(){this.chainT=0,this.seen.record=-1,delete this.seen.boss,delete this.seen.bossStatus,this.prevLives=-1,this.chain.classList.remove("is-on","fr-record"),window.clearTimeout(this.calloutT1),window.clearTimeout(this.calloutT2),this.callout.classList.remove("is-in","is-out")}frame(t,e){if(this.changed("lives",t.lives)){const a=this.prevLives>=0&&t.lives<this.prevLives,o=this.prevLives>=0&&t.lives>this.prevLives;this.hearts.forEach((r,l)=>{const h=l>=t.lives;r.style.display=l<Math.max(3,t.lives)?"":"none",a&&l===t.lives?(r.classList.remove("is-gain","is-hurt"),r.offsetWidth,r.classList.add("is-hurt"),window.setTimeout(()=>{r.classList.remove("is-hurt"),r.classList.toggle("is-gone",l>=this.seen.lives)},240)):(r.classList.toggle("is-gone",h),o&&l===t.lives-1&&(r.classList.remove("is-gain"),r.offsetWidth,r.classList.add("is-gain")))}),this.prevLives=t.lives}if(this.changed("stage",t.stage)&&(this.stage.data=String(t.stage)),t.score!==this.scoreTarget&&(t.score<this.shown?(this.shown=this.scoreStart=this.scoreTarget=t.score,this.scoreElapsed=.4):(this.scoreStart=this.shown,this.scoreTarget=t.score,this.scoreElapsed=0)),this.shown!==this.scoreTarget){this.scoreElapsed+=e;const a=Math.min(1,this.scoreElapsed/.4),o=1-Math.pow(1-a,3);this.shown=a>=1?this.scoreTarget:this.scoreStart+(this.scoreTarget-this.scoreStart)*o}const n=Math.round(this.shown);this.changed("score",n)&&(this.score.data=n.toLocaleString("en-US"));for(const[a,o]of Fs){const r=t.potions[a],l=Math.ceil(r/o*60);if(!this.changed(a,l))continue;const h=this.rings[a];h.box.classList.toggle("is-on",l>0),h.box.classList.toggle("is-low",l>0&&r<3),h.box.style.setProperty("--t",`${l/60*100}%`);const c=Math.ceil(r);h.time.data=c>0?`0:${c<10?"0":""}${c}`:""}if(this.chainT>0&&(this.chainT-=e)<=0&&(this.chain.classList.remove("is-on"),this.seen.record=-1),t.stage&&this.chainT<=0&&!t.boss&&this.changed("record",t.best)){const a=ps(Tt[t.stage-1]);this.chainText.data="BEST "+t.best+"/"+a,this.chain.classList.add("is-on","fr-record"),this.chain.classList.toggle("fr-met",t.best>=a)}const s=t.boss;if(this.changed("boss",s?s.name:"")&&(this.boss.classList.toggle("is-on",!!s),s)){this.bossName.textContent=s.name;const a=s.kind??(s.name.includes("YETI")?"yeti":"dragon");this.bossPic.src=new URL(`${di}ui/boss-${a}.webp`,document.baseURI).href,this.bossMarks.forEach((o,r)=>{o.style.display=s.marks[r]?"":"none",o.style.left=`${(s.marks[r]??0)*100}%`})}if(s&&this.changed("bossHp",s.hp/s.max)&&(this.bossFill.style.transform=this.bossGhost.style.transform=`scaleX(${s.hp/s.max})`),s){const a=s.hp?s.safe?"GUARDED":s.open&&s.max===20?"DOUBLE HIT":s.name:"DEFEATED",o=this.changed("bossStatus",a);(this.changed("chip",s.chip)||o)&&(this.bossName.textContent=a+(s.hp&&!s.safe?`
SNOW `+s.chip+"/5":"")),this.changed("bossOpen",s.open?1:0)&&this.boss.classList.toggle("is-open",s.open)}}}const Q=i=>new URL(`${di}ui/${i}`,document.baseURI).href;function te(){return dt.calm||typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches}let Gs=!1;function rc(){if(Gs)return;Gs=!0;const i=document.documentElement,t={"--fr-btn-orange":`url("${Q("btn-orange.webp")}")`,"--fr-btn-white":`url("${Q("btn-white.webp")}")`,"--fr-btn-round":`url("${Q("btn-round.webp")}")`,"--fr-btn-round-gold":`url("${Q("btn-round-gold.webp")}")`,"--fr-ribbon-red":`url("${Q("ribbon-red.webp")}")`,"--fr-ribbon-gold":`url("${Q("ribbon-gold.webp")}")`,"--fr-ribbon-blue":`url("${Q("ribbon-blue.webp")}")`,"--fr-snowcap":`url("${Q("snowcap.webp")}")`};for(const[n,s]of Object.entries(t))i.style.setProperty(n,s);const e=()=>i.classList.toggle("fr-calm",te());e(),ds(e)}function dr(i,t){if(document.getElementById(i))return;const e=document.createElement("style");e.id=i,e.textContent=t,document.head.appendChild(e)}const rt=(i,t="0 0 24 24")=>`<svg class="fr-ico" viewBox="${t}" fill="none" aria-hidden="true">${i}</svg>`,z={play:rt('<path d="M6.5 4.8a1.4 1.4 0 0 1 2.1-1.2l11.6 7.2a1.4 1.4 0 0 1 0 2.4L8.6 20.4a1.4 1.4 0 0 1-2.1-1.2V4.8Z" fill="currentColor"/>'),pause:rt('<rect x="5" y="4" width="5" height="16" rx="2" fill="currentColor"/><rect x="14" y="4" width="5" height="16" rx="2" fill="currentColor"/>'),sound:rt('<path d="M4 9.5h4.2L14 4.8v14.4l-5.8-4.7H4a1.5 1.5 0 0 1-1.5-1.5v-2A1.5 1.5 0 0 1 4 9.5Z" fill="currentColor"/><path d="M17.5 8.5a5 5 0 0 1 0 7M19.8 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'),mute:rt('<path d="M4 9.5h4.2L14 4.8v14.4l-5.8-4.7H4a1.5 1.5 0 0 1-1.5-1.5v-2A1.5 1.5 0 0 1 4 9.5Z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6" stroke="#e8432e" stroke-width="2.6" stroke-linecap="round"/>'),music:rt('<path d="M9 18.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm11-2a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z" fill="currentColor"/><path d="M9 18V6.2l11-2.2v12" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'),gear:rt('<circle cx="12" cy="12" r="3.4" stroke="currentColor" stroke-width="2.6"/><path d="M12 2.5v2.4m0 14.2v2.4M4.9 4.9l1.7 1.7m10.8 10.8 1.7 1.7M2.5 12h2.4m14.2 0h2.4M4.9 19.1l1.7-1.7m10.8-10.8 1.7-1.7" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'),map:rt('<path d="M3.5 6.2 9 4l6 2.2L20.5 4v13.8L15 20l-6-2.2L3.5 20V6.2Z" fill="#ffd84f" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M9 4v13.8M15 6.2V20" stroke="currentColor" stroke-width="2"/>'),retry:rt('<path d="M20 12a8 8 0 1 1-2.3-5.7" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M20 4.5v4.8h-4.8" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>'),next:rt('<path d="M5 5.2a1.3 1.3 0 0 1 2-1.1l9.2 6.8a1.3 1.3 0 0 1 0 2.2L7 19.9a1.3 1.3 0 0 1-2-1.1V5.2Z" fill="currentColor"/><rect x="17" y="4.5" width="3" height="15" rx="1.4" fill="currentColor"/>'),back:rt('<path d="M15.5 5 8.5 12l7 7" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'),question:rt('<path d="M9.1 9a3.2 3.2 0 1 1 5.1 2.6c-.9.7-1.7 1.3-1.7 2.6v.4" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="12.5" cy="18.6" r="1.8" fill="currentColor"/>'),star:rt('<path d="m12 2.4 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3 6.1 20.4l1.2-6.5L2.5 9.3l6.6-.9L12 2.4Z" fill="#ffd84f" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'),home:rt('<path d="M3.5 11.2 12 4l8.5 7.2V20a1.5 1.5 0 0 1-1.5 1.5h-4.5V15h-5v6.5H5A1.5 1.5 0 0 1 3.5 20v-8.8Z" fill="currentColor"/>'),check:rt('<path d="M5 12.5 9.8 17.3 19.5 7" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'),shake:rt('<rect x="7" y="4" width="10" height="16" rx="2.2" stroke="currentColor" stroke-width="2.2" fill="#e6f4ff"/><path d="M3.5 8.5v7M20.5 8.5v7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),auto:rt('<circle cx="12" cy="12" r="6.5" fill="#bfe3ff" stroke="currentColor" stroke-width="2.2"/><path d="M2 9h3.5M1.5 12h4M2 15h3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),clock:rt('<circle cx="12" cy="13" r="7.5" fill="#fff3c4" stroke="currentColor" stroke-width="2.2"/><path d="M12 9v4l2.8 1.8M9.5 3h5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),chain:rt('<path d="M9.5 14.5 14.5 9.5M7.5 12.5l-1.8 1.8a3.2 3.2 0 0 0 4.5 4.5l1.8-1.8M16.5 11.5l1.8-1.8a3.2 3.2 0 0 0-4.5-4.5L12 7" stroke="#ff9a1f" stroke-width="2.8" stroke-linecap="round"/>'),heart:rt('<path d="M12 20.5s-7.5-4.8-9.2-9.2C1.6 8 4 4.5 7.4 4.5c2 0 3.6 1.1 4.6 2.6 1-1.5 2.6-2.6 4.6-2.6 3.4 0 5.8 3.5 4.6 6.8-1.7 4.4-9.2 9.2-9.2 9.2Z" fill="#e8432e" stroke="currentColor" stroke-width="1.8"/>'),snowball:rt('<circle cx="12" cy="12" r="8" fill="#e6f5ff" stroke="currentColor" stroke-width="2.2"/><path d="M9.5 10.5c1.2-1.8 4.2-1.5 4.5.8.3 2-2.2 3.2-3.8 2" stroke="#2f7fc1" stroke-width="2" stroke-linecap="round"/>'),fist:rt('<path d="M5 14.5c0-3 2-5.5 5-5.5h4c3 0 5 2.5 5 5.5 0 2.5-2 4.5-5 4.5h-4c-3 0-5-2-5-4.5Z" fill="#d9e4ff" stroke="currentColor" stroke-width="2.2"/><path d="M9 12v3M12 11.5v3.5M15 12v3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),fire:rt('<path d="M12.5 3c2.5 3.2 5.5 5.8 5.5 10a6 6 0 1 1-12 0c0-2.5 1.3-4.8 2.8-6.4.2 1.8 1.2 2.8 2 2.8 0-2.4.7-4.5 1.7-6.4Z" fill="#ff8a3c" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'),trophy:rt('<path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" fill="#ffd84f" stroke="currentColor" stroke-width="2"/><path d="M7 6H4.5a2 2 0 0 0 0 4H7M17 6h2.5a2 2 0 0 1 0 4H17M12 14v4M8.5 20h7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>')},lc=`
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
`;class cc{constructor(t,e,n){this.root=t,this.deck=e;const s=document.createElement("style");s.textContent=lc,document.head.appendChild(s);const a=document.createElement("div"),o=document.createElement("div");o.className="fr-coach-top",this.dots.className="fr-coach-dots",o.append(this.step,this.dots),a.append(o,this.say);const r=document.createElement("button");r.type="button",r.textContent="Skip",r.onclick=()=>{_.ui("tap"),n()},this.strip.className="fr-coach",this.strip.setAttribute("role","status"),this.strip.append(a,r),window.addEventListener("keydown",l=>{!this.go||l.repeat||l.code!=="Enter"&&l.code!=="Space"||performance.now()-this.opened<400||(l.preventDefault(),this.go())})}strip=document.createElement("div");step=document.createElement("small");dots=document.createElement("span");say=document.createElement("b");card=null;go=null;opened=0;lesson(t,e,n,s,a){this.step.innerHTML=s?`${z.check} NICE!`:`PRACTICE ${t} OF ${e}`,this.dots.innerHTML="";for(let o=1;o<=e;o++){const r=document.createElement("i");o<t||s&&o===t?r.className="is-done":o===t&&(r.className="is-now"),this.dots.appendChild(r)}this.say.textContent=n,this.strip.classList.toggle("is-praise",s),this.strip.isConnected||this.root.appendChild(this.strip),this.glow(s?[]:a)}show(t,e,n){this.hide();const s=document.createElement("div");if(s.className="fr-card",this.go=()=>{_.ui("tap"),this.hide(),e()},n){_.ui("boss_intro");const a=document.createElement("div");a.className="fr-card-slash";const o=document.createElement("div");o.className="fr-boss-intro";const r=document.createElement("div");r.className="fr-boss-badge",r.textContent="BOSS BATTLE";const l=document.createElement("div");l.className="fr-boss-grid";const h=document.createElement("img");h.className="fr-boss-portrait",h.src=Q(n==="yeti"?"boss-yeti.webp":"boss-dragon.webp"),h.alt=t.title;const c=document.createElement("div");c.className="fr-boss-info";const d=document.createElement("h2");d.className="fr-boss-name",d.textContent=t.title.toUpperCase();const f=n==="yeti"?[z.snowball,z.chain,z.fist]:[z.snowball,z.star,z.fire],p=document.createElement("ul");p.className="fr-boss-tips",t.lines.forEach((x,u)=>{const g=document.createElement("li");g.innerHTML=`${f[u%f.length]}<span></span>`,g.querySelector("span").textContent=x,p.appendChild(g)}),c.append(d,p),l.append(h,c);const m=document.createElement("button");m.type="button",m.className="fr-btn fr-btn-orange fr-boss-fight",m.innerHTML=`${z.play}<span>FIGHT!</span>`,m.onclick=()=>this.go?.(),o.append(r,l,m),s.append(a,o)}else{const a=document.createElement("section");a.className="fr-tip-panel",a.innerHTML='<div class="fr-snowcap" aria-hidden="true"></div>';const o=document.createElement("h2");o.textContent=t.title;const r=document.createElement("ul");for(const h of t.lines)r.appendChild(document.createElement("li")).textContent=h;const l=document.createElement("button");l.type="button",l.className="fr-btn fr-btn-orange",l.textContent=t.button,l.onclick=()=>this.go?.(),a.append(o,r,l),s.appendChild(a)}this.root.appendChild(s),this.card=s,this.opened=performance.now()}get open(){return!!this.card}hide(){this.card?.remove(),this.card=this.go=null,this.strip.remove(),this.glow([])}glow(t){for(const e of this.deck.querySelectorAll(".r5-tbtn")){const n=e.classList.contains("r5-tbtn-a")?"Snow":e.getAttribute("aria-label")??"";e.classList.toggle("fr-glow",t.some(s=>s.toUpperCase()===n.toUpperCase()))}}}const js=1.8,Xs=6.5,Ws=.7,Us=5.8,$s=.75,qe=4.2,hc=.22,dc=1.5,fc=.6,pc=2.2,Ys=1.4,uc=2.2,Ks=Y+.3;function xc(i,t,e,n){const s=i.player,a=t.x,o=t.y,r=G-t.hw,l=fs-t.h;if(t.onGround=!1,t.act==="move"){t.vx=t.facing*js*n,t.x+=t.vx*e,t.x>=r?(t.x=r,t.facing=-1):t.x<=-r&&(t.x=-r,t.facing=1);const f=Math.max(Ks,Math.min(l,t.homeY+Math.sin(t.walked*dc+t.id)*hc)),p=f-t.y,m=qe*n*e;if(Math.abs(p)<=m)t.y=f,t.vy=e>0?p/e:0;else{const x=p>0?1:-1;t.y+=x*m,t.vy=x*qe*n}if(t.walked+=Math.hypot(t.x-a,t.y-o),t.frost<2&&t.actT<=0&&s.state!=="dead"){const x=s.x-t.x,u=s.y+s.h*.5-(t.y+t.h*.5);x*x+u*u<=Xs*Xs&&(x!==0&&(t.facing=x>0?1:-1),t.act="windup",t.actLen=Ws,t.actT=Ws,t.vx=0,t.vy=0,i.emit("windup",t.x,t.y,{value:t.id,kind:t.kind}))}return}if(t.act==="windup"){if(t.vx=0,t.vy=0,t.actT<=0){const f=s.x-t.x,p=s.y+s.h*.5-(t.y+t.h*.5),m=Math.hypot(f,p),x=Us*n;m>.001?(t.vx=f/m*x,t.vy=p/m*x,t.facing=f>=0?1:-1):(t.vx=t.facing*x,t.vy=0),t.act="attack",t.actLen=$s,t.actT=$s}return}if(t.act==="attack"){const f=Math.hypot(t.vx,t.vy),p=Us*n;if(f>.001){const m=p/f;t.vx*=m,t.vy*=m}if(t.x+=t.vx*e,t.y+=t.vy*e,t.x>=r?(t.x=r,t.vx=0):t.x<=-r&&(t.x=-r,t.vx=0),t.y<Y?(t.y=Y,t.vy=0):t.y>l&&(t.y=l,t.vy=0),t.walked+=Math.hypot(t.x-a,t.y-o),t.actT<=0){const m=Math.max(fc,Math.min(pc,Math.abs(t.homeY-t.y)/qe+.15));t.act="recover",t.actLen=m,t.actT=m}return}t.vx=t.facing*js*.5*n,t.x+=t.vx*e,t.x>=r?(t.x=r,t.facing=-1):t.x<=-r&&(t.x=-r,t.facing=1);const h=Math.max(Ks,Math.min(l,t.homeY)),c=h-t.y,d=qe*n*e;if(Math.abs(c)<=d)t.y=h,t.vy=0;else{const f=c>0?1:-1;t.y+=f*d,t.vy=f*qe*n}if(t.walked+=Math.hypot(t.x-a,t.y-o),t.actT<=0){const f=Ys+i.random()*(uc-Ys);t.act="move",t.actLen=f,t.actT=f}}const Vs=.05,fn=.25,mc=.01,gc=.8,qs=-8,wc=.05,yc=.35,wt={wall:0,landed:!1,left:!1,wrapped:!1,impact:0,ledge:null};function ft(i,t,e,n){const s=n?.gravityUp??T.gravityUp,a=n?.gravityDown??T.gravityDown,o=n?.maxFall??T.maxFall,r=n?.drop??!1;wt.wall=0,wt.landed=!1,wt.left=!1,wt.wrapped=!1,wt.impact=0,wt.ledge=null;const l=t.onGround,h=t.x,c=t.y,d=t.vy;let f=null;if(l&&!r&&d<=0)for(let g=0;g<i.ledges.length;g++){const b=i.ledges[g],w=b.w*.5+t.hw*fn;if(h>=b.x-w&&h<=b.x+w&&Math.abs(c-Vt(b,h))<=Vs){f=b;break}}const p=t.vy>0?s:a;t.vy-=p*e,t.vy<-o&&(t.vy=-o),t.x+=t.vx*e,t.y+=t.vy*e;const m=-G+t.hw,x=G-t.hw;if(t.x<m?(t.x=m,wt.wall=-1):t.x>x&&(t.x=x,wt.wall=1),t.onGround=!1,f!==null){const g=f.w*.5+t.hw*fn;t.x>=f.x-g&&t.x<=f.x+g&&(t.y=Vt(f,t.x),t.vy=0,t.onGround=!0,wt.ledge=f)}if(!t.onGround&&!r&&t.vy<=0){let g=null,b=-1/0;for(let w=0;w<i.ledges.length;w++){const y=i.ledges[w],A=y.w*.5+t.hw*fn;if(t.x<y.x-A||t.x>y.x+A)continue;const M=Vt(y,h),E=Vt(y,t.x),P=Math.abs(E-M);c>=M-Vs-P&&t.y<=E&&E>b&&(b=E,g=y)}g!==null&&(wt.impact=-t.vy,t.y=b,t.vy=0,t.onGround=!0,wt.ledge=g)}if(!t.onGround&&t.vy<=0&&c>=Y-mc&&t.y<=Y)for(let g=0;g<i.floor.length;g++){const b=i.floor[g];if(t.x+t.hw>b[0]&&t.x-t.hw<b[1]){wt.impact=-t.vy,t.y=Y,t.vy=0,t.onGround=!0,wt.ledge=null;break}}if(!t.onGround&&t.y<Y)for(let g=0;g<i.floor.length;g++){const b=i.floor[g],w=b[0],y=b[1];if(t.x+t.hw>w&&t.x-t.hw<y){const A=w>-G;y<G&&(!A||h>=y||Math.abs(h-y)<=Math.abs(h-w))?(t.x=y+t.hw,wt.wall=-1):A&&(t.x=w-t.hw,wt.wall=1)}}const u=fs+gc-t.h;return t.vy>0&&t.y>u&&(t.y=u,t.vy=0),t.onGround&&!l?wt.landed=!0:!t.onGround&&l&&d<=0&&!r&&(wt.left=!0),t.y<cr&&(t.y=hr,t.vy<qs&&(t.vy=qs),t.px=t.x,t.py=t.y,t.onGround=!1,wt.wrapped=!0),wt}function he(i,t,e){let n=-1/0;const s=e+wc;for(let a=0;a<i.ledges.length;a++){const o=i.ledges[a];if(t>=o.x-o.w*.5&&t<=o.x+o.w*.5){const r=Vt(o,t);r<=s&&r>n&&(n=r)}}if(Y<=s&&Y>n)for(let a=0;a<i.floor.length;a++){const o=i.floor[a];if(t>=o[0]&&t<=o[1]){n=Y;break}}return n>-1/0?n:null}function Yi(i,t,e,n){const s=t+n;if(s<-G||s>G)return!1;if(Math.abs(e-Y)<=.1){for(let a=0;a<i.floor.length;a++){const o=i.floor[a];if(s>=o[0]&&s<=o[1])return!0}return!1}for(let a=0;a<i.ledges.length;a++){const o=i.ledges[a];if(s<o.x-o.w*.5||s>o.x+o.w*.5)continue;const r=Math.abs((o.slope??0)*n)/o.w;if(Math.abs(Vt(o,s)-e)<=yc+r)return!0}return!1}function ee(i,t,e=0){const n=e*2;return Math.abs(i.x-t.x)<i.hw+t.hw+n&&i.y<t.y+t.h+n&&t.y<i.y+i.h+n}const pn=.35,bc=.8,Js=18,kc=14,vc=6,Mc=2.5,Tc=3.5,Ec=3,Sc=.45,Qn=11,Ac=.15,Lc=.12,Pc=.24,_c=.34,Cc=.39,Rc=400,Ic=5e3,Nc=800,zc=500,Bc={gravityUp:Js,gravityDown:Js,maxFall:kc},Zs=1.3,Qs=4.6,ta=.8,ea=.8,ia=new WeakMap;function Oc(i){const t=i.random();return t<Lc?"speed":t<Pc?"power":t<_c?"range":t<Cc?"giant":"candy"}function Dc(i){return i==="candy"?Rc:i==="ticket"?Ic:i==="giant"?Nc:zc}function Ki(i,t,e,n){const s=n??Oc(i),a=Math.max(-G+pn,Math.min(G-pn,t)),o=(i.random()*2-1)*Mc,r={id:i.newId(),kind:s,points:Dc(s),life:Qn,alive:!0,x:a,y:e,px:a,py:e,vx:o,vy:vc,hw:pn,h:bc,facing:1,onGround:!1};i.loot.push(r)}function Hc(i,t){const e=i.loot,n=i.player,s=n.state==="normal"||n.state==="ride";for(let o=0;o<e.length;o++){const r=e[o];if(!r.alive)continue;if(r.px=r.x,r.py=r.y,r.life-=t,r.life<=0){r.alive=!1;continue}if(r.kind==="ticket"&&r.life<=Qn-.24){const h=.6+r.id%4*.1-(Qn-r.life),c=h<=t?1:t/h;r.x+=(n.x-r.x)*c,r.y+=(n.y+.4-r.y)*c,c===1&&na(i,r);continue}const l=ft(i.stage,r,t,Bc);l.wrapped&&(r.px=r.x,r.py=r.y,i.emit("wrap",r.x,r.y,{value:r.id,kind:r.kind})),l.wall!==0&&(r.vx=-r.vx*.5),l.landed?l.impact>Tc?(r.vy=Ec,r.vx*=Sc,r.onGround=!1):(r.vx=0,r.vy=0):r.onGround&&(r.vx=0),s&&ee(n,r,Ac)&&na(i,r)}let a=0;for(let o=0;o<e.length;o++){const r=e[o];r.alive&&(a!==o&&(e[a]=r),a++)}e.length=a}function na(i,t){t.alive=!1,i.score+=t.points;const e=i.player;t.kind==="speed"?e.speedT=T.potionTime:t.kind==="power"?e.powerT=T.potionTime:t.kind==="range"?e.rangeT=T.potionTime:t.kind==="giant"&&(e.giantT=T.giantTime),i.emit("loot",t.x,t.y,{kind:t.kind,value:t.points})}function sa(i){const t=i.wraith,e=i.player.x>=0?-G+ta:G-ta;t.x=e,t.y=Qs,t.px=e,t.py=Qs}function Fc(i,t){const e=i.wraith,n=i.player,s=ia.get(i)??!1,a=n.state==="hurt";if(ia.set(i,a),!e.active){!i.boss&&i.time>=T.wraithTime&&(e.active=!0,sa(i),i.emit("wraith_spawn",e.x,e.y));return}if(s&&n.state==="normal"||!s&&n.state==="normal"&&n.stateT<=t*.5&&n.invuln>=T.invuln-t*1.5){sa(i);return}if(e.px=e.x,e.py=e.y,n.state==="dead")return;const r=n.y+n.h*.5,l=e.y+Zs*.5,h=n.x-e.x,c=r-l,d=Math.hypot(h,c);if(d>.001){const m=Math.min(d,T.wraithSpeed*t);e.x+=h/d*m,e.y+=c/d*m}const f=n.x-e.x,p=r-(e.y+Zs*.5);f*f+p*p<ea*ea&&me(i,"wraith",f>=0?1:-1)}const Gc=3,jc=4.6,aa=[-4.8,-1.6,1.6,4.8];function fr(i){let t=0;for(let n=0;n<i.enemies.length;n++)i.enemies[n].state!=="dead"&&t++;const e={id:i.newId(),count:0,balls:0,startAlive:t};return i.chains.push(e),e}function Vi(i,t,e,n){const s=Xc(i,t);if(!s)return;s.count+=1;const a=Math.min(T.chainMax,T.chainBase*Math.pow(2,s.count-1));i.score+=a,s.count>i.bestChain&&(i.bestChain=s.count),i.emit(n,e.x,e.y,{combo:s.count,value:a,kind:e.kind,dir:e.facing})}function pr(i,t,e,n){let s=-1;for(let r=0;r<i.chains.length;r++)if(i.chains[r].id===t){s=r;break}if(s<0)return;const a=i.chains[s];if(a.balls>0&&(a.balls-=1),a.balls>0)return;if(i.emit("chain_end",e,n,{combo:a.count}),!i.boss&&a.startAlive>=Gc&&a.count>=a.startAlive){let r=!1;for(let l=0;l<i.enemies.length;l++)if(i.enemies[l].state!=="dead"){r=!0;break}if(!r){i.emit("all_clear",e,n,{combo:a.count});for(let l=0;l<aa.length;l++)Ki(i,aa[l],jc,"ticket")}}const o=i.chains.length-1;s!==o&&(i.chains[s]=i.chains[o]),i.chains.length=o}function Xc(i,t){for(let e=0;e<i.chains.length;e++)if(i.chains[e].id===t)return i.chains[e];return null}const ur={gravityUp:T.rollGravity,gravityDown:T.rollGravity};function xr(i,t,e){i.facing=t,i.vx=t*T.rollSpeed,i.vy=Math.max(i.vy,e?T.highKick:T.kickHop)}function mr(i,t,e){const n=ft(i,t,e,ur);if(t.onGround){const s=t.vx>=0?1:-1;let a=Math.abs(t.vx);const o=n.ledge?.slope;if(o)a-=s*Math.sign(o)*T.slopeAccel*e;else{const r=T.rollReturn*e;a+=Math.max(-r,Math.min(r,T.rollSpeed-a))}t.vx=s*Math.max(T.rollMin,Math.min(T.rollMax,a))}return n.wall&&(t.vx=-n.wall*Math.max(T.rollMin,Math.abs(t.vx))),t.facing=t.vx>=0?1:-1,n}const Wc=6.5,Uc=6,$c=3,Yc=9,Kc=.6;function Vc(i,t,e){if(t.state==="ball"){t.frostT=T.ballTime,t.hitT=0,i.emit("freeze",t.x,t.y,{value:3,kind:t.kind});return}t.state==="active"&&(t.hitT=0,t.fuse=-1,t.frost=Math.min(3,t.frost+e),t.frost>=3?(t.state="ball",t.act="move",t.actT=0,t.frostT=T.ballTime,t.vx=0,t.hw=T.ballR,t.h=T.ballR*2,t.x=Math.max(-G+t.hw,Math.min(G-t.hw,t.x)),t.spin=0,t.pspin=0,t.bounces=0,t.wraps=0,t.load=0,t.chainId=0,t.rollT=0,i.score+=T.ballPts,i.emit("ball_ready",t.x,t.y,{value:T.ballPts,kind:t.kind})):(t.frostT=T.thawTime,t.frost>=2&&t.act==="windup"&&(t.act="move",t.actT=0),i.score+=T.freezePts,i.emit("freeze",t.x,t.y,{value:t.frost,kind:t.kind})))}function ts(i,t,e,n=0,s=!1){if(t.state==="ball")if(t.state="rolling",xr(t,e,s),t.rollT=T.rollTime,t.bounces=0,t.wraps=0,t.load=0,n===0){const a=fr(i);t.chainId=a.id,a.balls+=1,Vi(i,a.id,t,"kick")}else{t.chainId=n;for(let a=0;a<i.chains.length;a++)if(i.chains[a].id===n){i.chains[a].balls+=1;break}Vi(i,n,t,"chain_link")}}function qc(i,t,e){if(t.hitT+=e,t.state==="carried"){let f=!1;for(let p=0;p<i.enemies.length;p++){const m=i.enemies[p];if(m.id===t.ballId&&m.state==="rolling"){f=!0;break}}f||(t.state="dead");return}if(t.px=t.x,t.py=t.y,t.pspin=t.spin,t.state==="ball"){const f=t.x,p=ft(i.stage,t,e,ur);t.spin+=(t.x-f)/T.ballR,p.wall!==0&&(t.vx=0),p.wrapped&&i.emit("wrap",t.x,t.y,{kind:"ball"}),t.onGround?t.vx=0:t.vx*=Math.max(0,1-Uc*e),t.frostT-=e,t.frostT<=0&&(t.state="active",t.frost=0,t.frostT=0,t.angry=!0,t.act="move",t.actT=0,t.hw=hi[t.kind][0],t.h=hi[t.kind][1],t.vy=Wc,t.onGround=!1,i.emit("thaw",t.x,t.y,{kind:t.kind}));return}if(t.state!=="rolling")return;if(t.rollT-=e,t.rollT<=0){bi(i,t);return}const n=t.x,s=mr(i.stage,t,e);if(t.spin+=(t.x-n)/T.ballR,s.left&&i.emit("ball_drop",t.x,t.y,{dir:t.facing}),s.wrapped&&(t.wraps+=1,i.emit("wrap",t.x,t.y,{kind:"ball"}),t.wraps>T.maxWraps)){bi(i,t);return}if(s.wall!==0){if(t.bounces+=1,t.bounces>=T.maxBounces){bi(i,t);return}i.emit("ball_bounce",t.x,t.y,{dir:t.facing})}const a=t.y+T.ballR;for(let f=0;f<i.enemies.length;f++){const p=i.enemies[f];p.state==="carried"&&p.ballId===t.id&&(p.px=p.x,p.py=p.y,p.pspin=p.spin,p.x=t.x,p.y=a,p.spin=t.spin,s.wrapped&&(p.px=p.x,p.py=p.y))}const o=i.player;o.state==="ride"&&o.rideId===t.id&&(o.x=t.x,o.y=t.y+T.ballR*2,o.vx=t.vx,o.vy=t.vy,o.facing=t.facing,s.wrapped&&(o.px=o.x,o.py=o.y));const r=Math.min(n,t.x)-t.hw,l=Math.max(n,t.x)+t.hw,h=Math.min(t.py,t.y),c=Math.max(t.py,t.y)+t.h;for(let f=0;f<i.enemies.length;f++){const p=i.enemies[f];p!==t&&(p.state!=="active"&&p.state!=="ball"||p.x+p.hw<=r||p.x-p.hw>=l||p.y+p.h<=h||p.y>=c||(p.state==="active"?(p.state="carried",p.ballId=t.id,p.slot=t.load,t.load+=1,p.vx=0,p.vy=0,p.fuse=-1,p.x=p.px=t.x,p.y=p.py=a,p.spin=t.spin,Vi(i,t.chainId,p,"sweep")):ts(i,p,t.facing,t.chainId)))}const d=i.boss;d&&d.alive&&d.x+d.hw>r&&d.x-d.hw<l&&d.y+d.h>h&&d.y<c&&Cr(i,$c+t.load,t.x,a,!1)&&bi(i,t)}function bi(i,t){if(t.state==="dead")return;const e=t.chainId,n=t.x,s=t.y+T.ballR,a=t.load,o=i.player;o.state==="ride"&&o.rideId===t.id&&(o.state="normal",o.stateT=0,o.rideId=0,o.vy=Yc,o.invuln=Math.max(o.invuln,Kc),o.onGround=!1),t.state="dead",Ki(i,n,s);for(let l=0;l<i.enemies.length;l++){const h=i.enemies[l];h.state==="carried"&&h.ballId===t.id&&(h.state="dead",Ki(i,n,s))}let r=1+a;for(let l=0;l<i.chains.length;l++)if(i.chains[l].id===e){r=i.chains[l].count;break}i.emit("ball_burst",n,s,{combo:r,value:a}),pr(i,e,n,s)}const Jc=1.5,un=9,Zc=4.2,Qc=7.5,th=10,eh=.25,oa=.12,gr=.15,Di=.1,wr=.15,ih=.75,nh=.35,ra=9,la=.6,ki=.4,sh={drop:!0},Qt=new WeakMap;function ca(i,t){return{x:i,y:Y,px:i,py:Y,vx:0,vy:0,hw:T.playerHw,h:T.playerH,facing:1,onGround:!0,state:"normal",stateT:0,lives:t,invuln:Jc,coyote:0,jumpBuf:0,dropT:0,shotCooldown:0,shotT:un,kickT:un,landT:un,pushing:!1,pushT:0,rideId:0,walked:0,speedT:0,powerT:0,rangeT:0,giantT:0}}function ah(i,t){const e=i.player;if(e.px=e.x,e.py=e.y,e.stateT+=t,e.shotT+=t,e.kickT+=t,e.landT+=t,e.invuln>0&&(e.invuln=Math.max(0,e.invuln-t)),e.shotCooldown>0&&(e.shotCooldown=Math.max(0,e.shotCooldown-t)),e.dropT>0&&(e.dropT=Math.max(0,e.dropT-t)),oh(i,e,t),e.state==="dead"){ha(i,e,t);return}if(e.state==="hurt"){if(ha(i,e,t),e.stateT>=T.hurtTime){const n=i.stage.startX??0,s=he(i.stage,n,Y+.1)??Y;e.x=n,e.y=s,e.px=n,e.py=s,e.vx=0,e.vy=0,e.onGround=!0,e.state="normal",e.stateT=0,e.invuln=T.invuln,Qt.set(e,!1),i.emit("respawn",e.x,e.y)}return}if(e.state==="ride"){rh(i,e,t);return}lh(i,e,t)}function me(i,t,e){const n=i.player;if(i.practice||n.state!=="normal"||n.invuln>0||n.giantT>0)return!1;n.lives-=1,i.livesLost+=1,n.pushing=!1,n.pushT=0,n.rideId=0,n.dropT=0,n.jumpBuf=0,n.coyote=0,n.speedT=0,n.powerT=0,n.rangeT=0,n.giantT=0;const s=e===0?-n.facing:e>0?1:-1;return n.vx=s*Zc,n.vy=Qc,n.onGround=!1,i.emit("player_hurt",n.x,n.y,{label:t,dir:s}),n.lives<=0?(n.state="dead",n.stateT=0,i.loseReason=t):(n.state="hurt",n.stateT=0),!0}function oh(i,t,e){t.speedT>0&&(t.speedT-=e,t.speedT<=0&&(t.speedT=0,i.emit("potion_end",t.x,t.y,{kind:"speed"}))),t.powerT>0&&(t.powerT-=e,t.powerT<=0&&(t.powerT=0,i.emit("potion_end",t.x,t.y,{kind:"power"}))),t.rangeT>0&&(t.rangeT-=e,t.rangeT<=0&&(t.rangeT=0,i.emit("potion_end",t.x,t.y,{kind:"range"}))),t.giantT>0&&(t.giantT-=e,t.giantT<=0&&(t.giantT=0,i.emit("potion_end",t.x,t.y,{kind:"giant"})))}function ha(i,t,e){const n=ft(i.stage,t,e);n.wall!==0&&t.vx*n.wall>0&&(t.vx=0),t.onGround&&(t.vx*=Math.max(0,1-th*e)),n.wrapped&&i.emit("wrap",t.x,t.y,{kind:"player"})}function rh(i,t,e){let n=null;for(let a=0;a<i.enemies.length;a++){const o=i.enemies[a];if(o.id===t.rideId&&o.state==="rolling"){n=o;break}}if(!n){t.state="normal",t.stateT=0,t.rideId=0,t.vy=ra,t.invuln=Math.max(t.invuln,la),t.onGround=!1;return}const s=i.input;if(s.jumpPressed){t.state="normal",t.stateT=0,t.rideId=0,t.vy=T.jumpV*T.rideJump,Math.abs(s.moveX)>.05?(t.facing=s.moveX>0?1:-1,t.vx=t.facing*T.runSpeed):t.vx=n.vx*.4,t.onGround=!1,t.coyote=0,t.jumpBuf=0,Qt.set(t,!1),i.emit("jump",t.x,t.y);const a=ft(i.stage,t,e);a.wall!==0&&t.vx*a.wall>0&&(t.vx=0);return}if(t.stateT>=T.rideMax){t.state="normal",t.stateT=0,t.rideId=0,t.vy=ra,t.vx=n.vx*.4,t.invuln=Math.max(t.invuln,la),t.onGround=!1,Qt.set(t,!1);const a=ft(i.stage,t,e);a.wall!==0&&t.vx*a.wall>0&&(t.vx=0);return}t.x=n.x,t.y=n.y+T.ballR*2,t.vx=n.vx,t.vy=n.vy,t.facing=n.facing,t.onGround=!0}function lh(i,t,e){const n=i.input,s=Math.abs(n.moveX)>.05?Math.max(-1,Math.min(1,n.moveX)):0;s>0?t.facing=1:s<0&&(t.facing=-1);const a=t.onGround,o=t.x,r=t.y;let l=null;if(a&&t.dropT<=0)for(let x=0;x<i.enemies.length;x++){const u=i.enemies[x];if(u.state!=="ball")continue;const g=u.y+T.ballR*2;if(Math.abs(o-u.x)<=u.hw+t.hw*.5&&Math.abs(r-g)<=Di){l=u;break}}t.onGround?t.coyote=T.coyote:t.coyote>0&&(t.coyote=Math.max(0,t.coyote-e)),n.jumpPressed?t.jumpBuf=T.jumpBuffer:t.jumpBuf>0&&(t.jumpBuf=Math.max(0,t.jumpBuf-e));let h=!1;n.down&&n.jumpPressed&&t.onGround&&(ch(i,t)||l!==null)?(t.dropT=T.dropTime,t.jumpBuf=0,t.coyote=0,t.onGround=!1,t.y-=.06,t.vy=0,l=null):t.jumpBuf>0&&t.coyote>0&&(t.vy=T.jumpV,t.onGround=!1,t.coyote=0,t.jumpBuf=0,t.dropT=0,t.pushing=!1,t.pushT=0,l=null,h=!0,Qt.set(t,!1),i.emit("jump",t.x,t.y)),!h&&!n.jumpHeld&&t.vy>0&&!Qt.get(t)&&(t.vy*=T.jumpCut,Qt.set(t,!0));const c=T.runSpeed*(t.speedT>0?T.speedMul:1);if(t.onGround){const x=s*c,u=s!==0&&t.vx!==0&&s>0!=t.vx>0,g=s===0||u?T.groundBrake:T.groundAccel,b=x-t.vx,w=g*e;Math.abs(b)<=w?t.vx=x:t.vx+=b>0?w:-w}else if(s!==0){const x=s*c,u=x-t.vx,g=T.airAccel*e;Math.abs(u)<=g?t.vx=x:t.vx+=u>0?g:-g}else if(t.vx!==0){const x=T.airAccel*eh*e;Math.abs(t.vx)<=x?t.vx=0:t.vx-=t.vx>0?x:-x}let d=null;if(t.onGround&&s!==0){const x=s>0?1:-1;if(d=hh(i,t,x),d){t.pushing=!0,t.pushT+=e;const u=x*T.pushSpeed;t.vx=u,d.vx=u,d.facing=x,i.autoFrost&&t.pushT>=T.autoKickPush&&(ts(i,d,x,0,n.down),t.kickT=0,t.pushing=!1,t.pushT=0,d=null)}else t.pushing=!1,t.pushT=0}else t.pushing=!1,t.pushT=0;const f=t.vy,p=ft(i.stage,t,e,t.dropT>0?sh:void 0);p.wall!==0&&t.vx*p.wall>0&&(t.vx=0),p.wrapped&&i.emit("wrap",t.x,t.y,{kind:"player"});let m=!1;if(!t.onGround&&t.dropT<=0&&t.vy<=0)for(let x=0;x<i.enemies.length;x++){const u=i.enemies[x];if(u.state!=="ball")continue;const g=u.y+T.ballR*2;if(!(Math.abs(t.x-u.x)>u.hw+t.hw*.5)&&(l===u&&f<=0||r>=g-Di&&t.y<=g+.05)){t.y=g,t.vy=0,t.onGround=!0,a||(m=!0);break}}for(let x=0;x<i.enemies.length;x++){const u=i.enemies[x];if(u.state!=="ball"||t.y>=u.y+u.h-gr||u.y>=t.y+t.h)continue;const g=Math.max(-G+u.hw,Math.min(G-u.hw,u.x+u.vx*e));t.x+t.hw>g-u.hw&&t.x-t.hw<g+u.hw&&(o<=u.x?(t.x=g-u.hw-t.hw,(u!==d||g===u.x)&&t.vx>0&&(t.vx=0)):(t.x=g+u.hw+t.hw,(u!==d||g===u.x)&&t.vx<0&&(t.vx=0)),t.x<-G+t.hw?t.x=-G+t.hw:t.x>G-t.hw&&(t.x=G-t.hw))}if((p.landed||m)&&(t.landT=0,Qt.set(t,!1),i.emit("land",t.x,t.y,{value:p.impact})),t.onGround&&(Qt.set(t,!1),t.walked+=Math.abs(t.x-o)),t.vy<=0&&!t.onGround)for(let x=0;x<i.enemies.length;x++){const u=i.enemies[x];if(u.state!=="rolling")continue;const g=u.y+T.ballR,b=u.y+T.ballR*2;if(r>=g&&t.y<=b+Di&&Math.abs(t.x-u.x)<=u.hw+t.hw){t.state="ride",t.stateT=0,t.rideId=u.id,t.x=u.x,t.y=b,t.vx=u.vx,t.vy=u.vy,t.facing=u.facing,t.onGround=!0,t.pushing=!1,t.pushT=0,Qt.set(t,!1),i.emit("ride",t.x,t.y);return}}if(t.giantT>0)for(let x=0;x<i.enemies.length;x++){const u=i.enemies[x];if(u.state!=="active"||!ee(t,u))continue;const g=fr(i);u.state="dead",Vi(i,g.id,u,"sweep"),pr(i,g.id,u.x,u.y),Ki(i,u.x,u.y+u.h*.5)}if(n.actionAPressed){const x=us(i,t);x?(ts(i,x,t.facing,0,n.down&&!n.jumpPressed),t.kickT=0,t.pushing=!1,t.pushT=0,t.shotCooldown=T.shotCooldown):t.shotCooldown<=0&&xn(i,t)}else n.actionAHeld?t.shotCooldown<=0&&xn(i,t):i.autoFrost&&t.shotCooldown<=0&&dh(i,t)&&xn(i,t)}function ch(i,t){for(let e=0;e<i.stage.ledges.length;e++){const n=i.stage.ledges[e],s=n.w*.5+t.hw*.25;if(t.x>=n.x-s&&t.x<=n.x+s&&Math.abs(t.y-Vt(n,t.x))<=.06)return!0}return!1}function hh(i,t,e){let n=null,s=1/0;for(let a=0;a<i.enemies.length;a++){const o=i.enemies[a];if(o.state==="ball"&&!(t.y>=o.y+o.h-gr||o.y>=t.y+t.h))if(e===1){if(o.x<=t.x)continue;const r=o.x-o.hw-(t.x+t.hw);r<=oa&&r<s&&(s=r,n=o)}else{if(o.x>=t.x)continue;const r=t.x-t.hw-(o.x+o.hw);r<=oa&&r<s&&(s=r,n=o)}}return n}function us(i,t){let e=null,n=1/0;for(let s=0;s<i.enemies.length;s++){const a=i.enemies[s];if(a.state!=="ball")continue;const o=a.y+T.ballR*2;if(Math.abs(t.y-o)<=Di&&Math.abs(t.x-a.x)<=a.hw+t.hw*.5){const c=Math.abs(t.x-a.x);c<n&&(n=c,e=a);continue}if(t.y>=a.y+a.h||a.y>=t.y+t.h)continue;const r=Math.abs(t.x-a.x)<t.hw+a.hw,l=t.facing===1?a.x-a.hw-(t.x+t.hw):t.x-t.hw-(a.x+a.hw),h=t.facing===1?a.x>=t.x:a.x<=t.x;if(r||h&&l<=T.kickReach){const c=Math.abs(a.x-t.x);c<n&&(n=c,e=a)}}return e}function dh(i,t){const e=t.rangeT>0?T.shotLifeFar:T.shotLife,n=T.shotSpeed*e+t.hw+wr;for(let a=0;a<i.enemies.length;a++){const o=i.enemies[a];if(o.state!=="active")continue;const r=(o.x-t.x)*t.facing;if(!(r<=0||r>n+o.hw)&&o.y<t.y+t.h+ki&&o.y+o.h>t.y-ki)return!0}const s=i.boss;if(s&&s.alive){const a=(s.x-t.x)*t.facing;if(a>0&&a<=n+s.hw&&s.y<t.y+t.h+ki&&s.y+s.h>t.y-ki)return!0}return!1}function xn(i,t){const e=t.x+t.facing*(t.hw+wr),n=t.y+ih,s=t.facing*T.shotSpeed+nh*t.vx,a=T.shotLift,o=t.rangeT>0?T.shotLifeFar:T.shotLife,r=t.powerT>0?2:1;tn(i,"snow",e,n,s,a,o,r),t.shotCooldown=T.shotCooldown,t.shotT=0,i.emit("shot",e,n,{dir:t.facing,kind:"snow"})}const da=.35,fh=.8,ph=4,uh=.6,xh=9,mn=1e-6,Je={x:0,y:0,hw:0,h:0};function mh(i,t){for(let e=0;e<i.floor.length;e++){const n=i.floor[e];if(t>=n[0]&&t<=n[1])return!0}return!1}function fa(i,t,e,n,s){return Je.x=t,Je.y=e,Je.hw=n,Je.h=s,ee(i.player,Je)}function pa(i,t,e,n,s){const a={id:i.newId(),kind:"wave",x:t,px:t,y:e,vx:n*s,warn:0,life:ph,alive:!0};return i.hazards.push(a),a}function gh(i,t,e,n,s){const a={id:i.newId(),kind:"column",x:t,px:t,y:e,vx:0,warn:n,life:s,alive:!0};return i.hazards.push(a),a}function wh(i,t){let e=0;for(let n=0;n<i.hazards.length;n++){const s=i.hazards[n];if(s.alive){if(s.px=s.x,s.warn>0){s.warn-=t,s.warn<=mn&&(s.warn=0),i.hazards[e++]=s;continue}if(s.kind==="wave"){if(s.x+=s.vx*t,Math.abs(s.x)+da>=G||!mh(i.stage,s.x)){s.alive=!1;continue}if(s.life-=t,fa(i,s.x,s.y,da,fh)&&me(i,"wave",s.vx>=0?1:-1),s.life<=mn){s.alive=!1;continue}}else if(s.life-=t,fa(i,s.x,s.y,uh,xh)&&me(i,"fire",i.player.x>=s.x?1:-1),s.life<=mn){s.alive=!1;continue}i.hazards[e++]=s}}i.hazards.length=e}const oe=3,yh=1.8,bh=.7,ua=.5,gn=1.8,je=5.2,Ze=1.6,kh=1,vi=1,vh=.45,xa=4.2,Mh=4,Th=.36,Eh=1.3,Sh=1.8,es=6,wn=8,yr=1.2,ma=7.5,Ah=1.2,is=1.25,br=.5,Ee=3,yn=2.4,Mi=.6,Ti=-2.8,Ei=0,Si=.8,kr=4.2,Lh=2,vr=3,Ph=2,_h=1.2,ga=.6,Ch=.3,Rh=.75,Ih=.35,Nh=.55,zh=4,Bh=40,Nt=1e-6,wa=[-6.5,-5.2,-3.9,-2.6,-1.3,0,1.3,2.6,3.9,5.2,6.5],Oh=[-3.9,-2.6,1.3,2.6],ze=[0,1,2,3,4,5,6,7,8,9,10],Yt=[0,0,0,0];function re(i,t){t.facing=i.player.x>=t.x?1:-1}function ke(i,t,e){t.hoverT+=e;const n=bh+ua*Math.sin(t.hoverT*gn),s=n-i.y,a=je*e;if(Math.abs(s)<=a)i.y=n,i.vy=ua*gn*Math.cos(t.hoverT*gn);else{const o=s>0?1:-1;i.vy=o*je,i.y+=i.vy*e}}function Dh(i,t,e){if(i.x>oe){const n=je*e;i.x=Math.max(oe,i.x-n),i.vx=-je,t.patrolDir=-1;return}if(i.x<-oe){const n=je*e;i.x=Math.min(-oe,i.x+n),i.vx=je,t.patrolDir=1;return}i.vx=t.patrolDir*yh,i.x+=i.vx*e,i.x>=oe?(i.x=oe,t.patrolDir=-1):i.x<=-oe&&(i.x=-oe,t.patrolDir=1)}function Hh(i,t){const e=t.x+t.facing*Eh,n=t.y+Sh,s=i.player.x,a=i.player.y+i.player.h*.5,o=Math.atan2(a-n,s-e);for(let r=-1;r<=1;r++){const l=o+r*Th,h=Math.cos(l)*xa,c=Math.sin(l)*xa;tn(i,"fireball",e,n,h,c,Mh,1)}}function ya(i,t){let e=!1,n=xi(i);for(let s=0;s<Ph&&!(n>=vr);s++){const a=s===0?-1:1,o=ge(t.x+a*_h,-G+ga,G-ga);he(i.stage,o,t.y)!==null&&(en(i,"bombminion",o,t.y,a,!0),n++,e=!0)}return e}function Fh(i){let t=0;i[0]-Mi- -G>=yn&&t++;for(let e=0;e<Ee-1;e++)i[e+1]-Mi-(i[e]+Mi)>=yn&&t++;return G-(i[Ee-1]+Mi)>=yn&&t++,t>=2}function ba(i){let t=!1;const e=wa.length;for(let n=0;n<Bh;n++){for(let a=0;a<e;a++)ze[a]=a;for(let a=0;a<Ee;a++){const o=a+Math.floor(i.random()*(e-a)),r=ze[a];ze[a]=ze[o],ze[o]=r,Yt[a]=wa[ze[a]]}for(let a=1;a<Ee;a++){const o=Yt[a];let r=a-1;for(;r>=0&&Yt[r]>o;)Yt[r+1]=Yt[r],r--;Yt[r+1]=o}if(!Fh(Yt))continue;let s=!0;for(let a=0;a<Ee;a++)if(he(i.stage,Yt[a],0)===null){s=!1;break}if(s){t=!0;break}}if(!t)for(let n=0;n<Ee;n++)Yt[n]=Oh[n];for(let n=0;n<Ee;n++){const s=Yt[n],a=he(i.stage,s,0);gh(i,s,a===null?Y:a,is,br)}}function bn(i,t,e){t.x<0?e.diveSide=-1:t.x>0?e.diveSide=1:e.diveSide=i.random()<.5?-1:1,t.aimX=-e.diveSide*es,t.aimY=ge(i.player.y,Y,Ah),e.diveArrived=!1,e.lastAttack="dive_windup",j(i,t,"dive_windup",yr)}function Gh(i,t,e){if(e.lowEnemyT>=zh&&(ya(i,t),e.lowEnemyT=0),e.attacksSinceRest>=Lh){e.attacksSinceRest=0,e.restLanded=!1,e.restStartX=t.x,e.restStartY=t.y,e.restElapsed=0,t.onGround=!1,j(i,t,"rest",kr);return}if(xi(i)<vr&&i.random()<Ch&&ya(i,t),t.phase===1){e.lastAttack="breath_windup",j(i,t,"breath_windup",vi);return}if(t.phase===2){(e.lastAttack==="breath_windup"?i.random()<Rh:i.random()<Ih)?bn(i,t,e):(e.lastAttack="breath_windup",j(i,t,"breath_windup",vi));return}const n=i.random();e.lastAttack==="rain_windup"?n<.5?(e.lastAttack="breath_windup",j(i,t,"breath_windup",vi)):bn(i,t,e):e.lastAttack==="dive_windup"?n<.5?(e.lastAttack="rain_windup",ba(i),j(i,t,"rain_windup",is)):(e.lastAttack="breath_windup",j(i,t,"breath_windup",vi)):n<Nh?(e.lastAttack="rain_windup",ba(i),j(i,t,"rain_windup",is)):bn(i,t,e)}function jh(i,t,e,n){switch(t.act){case"enter":{t.vx=0,t.onGround=!1,re(i,t),ke(t,e,n),t.actT-=n,t.actT<=Nt&&j(i,t,"idle",Ze);return}case"roar":{t.vx=0,t.onGround=!1,re(i,t),ke(t,e,n),t.actT-=n,t.actT<=Nt&&j(i,t,"idle",Ze);return}case"idle":{t.onGround=!1,re(i,t),Dh(t,e,n),ke(t,e,n),t.actT-=n,t.actT<=Nt&&Gh(i,t,e);return}case"breath_windup":{t.vx=0,t.onGround=!1,re(i,t),ke(t,e,n),t.actT-=n,t.actT<=Nt&&(Hh(i,t),e.attacksSinceRest+=1,j(i,t,"breath",vh));return}case"breath":{t.vx=0,t.onGround=!1,re(i,t),ke(t,e,n),t.actT-=n,t.actT<=Nt&&j(i,t,"idle",Ze);return}case"dive_windup":{t.onGround=!1;const s=e.diveSide*es;if(t.facing=-e.diveSide,!e.diveArrived){const a=s-t.x,o=t.aimY-t.y,r=Math.hypot(a,o),l=wn*n;r<=l||r<=Nt?(t.x=s,t.y=t.aimY,t.vx=0,t.vy=0,e.diveArrived=!0):(t.vx=a/r*wn,t.vy=o/r*wn,t.x+=t.vx*n,t.y+=t.vy*n),t.actT=yr;return}t.x=s,t.y=t.aimY,t.vx=0,t.vy=0,t.actT-=n,t.actT<=Nt&&j(i,t,"dive",2*es/ma);return}case"dive":{t.onGround=!1;const s=t.aimX>=t.x?1:-1;t.facing=s,t.vx=s*ma,t.vy=0,t.y=t.aimY,t.x+=t.vx*n,t.actT-=n,(s>0&&t.x>=t.aimX||s<0&&t.x<=t.aimX||t.actT<=Nt)&&(t.x=t.aimX,t.vx=0,e.attacksSinceRest+=1,j(i,t,"idle",kh));return}case"rain_windup":{t.vx=0,t.onGround=!1,re(i,t),ke(t,e,n),t.actT-=n,t.actT<=Nt&&(e.attacksSinceRest+=1,j(i,t,"rain",br));return}case"rain":{t.vx=0,t.onGround=!1,re(i,t),ke(t,e,n),t.actT-=n,t.actT<=Nt&&j(i,t,"idle",Ze);return}case"rest":{if(re(i,t),!e.restLanded){e.restElapsed+=n;const s=e.restElapsed>=Si-Nt?1:e.restElapsed/Si;t.x=e.restStartX+(Ei-e.restStartX)*s,t.y=e.restStartY+(Ti-e.restStartY)*s,t.vx=(Ei-e.restStartX)/Si,t.vy=(Ti-e.restStartY)/Si,t.actT=kr,s>=1&&(e.restLanded=!0,t.x=Ei,t.y=Ti,t.vx=0,t.vy=0,t.onGround=!0);return}t.x=Ei,t.y=Ti,t.vx=0,t.vy=0,t.onGround=!0,t.actT-=n,t.actT<=Nt&&(t.onGround=!1,j(i,t,"idle",Ze));return}default:return}}const de=2.6,ka=.4,Xh=.6,Wh=.25,Uh=.1,$h=.25,Yh=1.3,Kh=1.7,Mr=1.12,Vh=2,va=1.05,qh=.45,Ma=5,kn=.8,Jh=.4,Tr=4,vn=2,Ta=3,Zh=6,Qh=9,t0=.8,e0=3,i0=.6,n0=2.4,Ea=6.8,s0=1.1,Be=.9,Sa=4.5,qi=5,a0=2.6,Oe=1,o0=1.1,r0=2.5,l0=.45,c0=.3,h0=.65,d0=36,Ft=1e-6;function Qe(i,t){t.facing=i.player.x>=t.x?1:-1}function Ut(i,t){return i.phase>=2?t/Mr:t}function Er(i){return i.phase>=2?Kh:Yh}function Aa(i,t,e){const n=t.phase>=2?Ma*Mr:Ma;pa(i,t.x,e,-1,n),pa(i,t.x,e,1,n),i.emit("boss_slam",t.x,e)}function f0(i,t){const e=Tr-(xi(i)+_r(i)),n=e>=vn?vn:e===1?1:0;for(let s=0;s<n;s++){const a=n===vn?s===0?-1:1:i.random()<.5?-1:1,o=Ta+i.random()*(Zh-Ta),r=t.x+a*i0,h=(ge(t.x+a*o,-Ea,Ea)-r)/t0;tn(i,"boulder",r,t.y+n0,h,Qh,e0,1)}}function ns(i,t,e){e.walkTargetX=ge(t.x,-de+ka,de-ka);const n=Math.abs(e.walkTargetX-t.x),s=Math.max(Wh,n/Er(t)+Uh);j(i,t,"walk",s)}function p0(i,t,e){if(Math.abs(t.x)>de){ns(i,t,e);return}if(e.attacksSinceRest>=Vh){e.attacksSinceRest=0,e.walkedThisCycle=!1,j(i,t,"rest",Ut(t,a0));return}const n=xi(i)+_r(i)<Tr;if(e.lowEnemyT>=r0&&n){e.lowEnemyT=0,e.walkedThisCycle=!1,e.lastAttack="throw_windup",j(i,t,"throw_windup",kn);return}if(!e.walkedThisCycle){e.walkedThisCycle=!0;let s=ge(i.player.x,-de,de);Math.abs(s-t.x)<Xh&&(s=(i.random()*2-1)*de),e.walkTargetX=s,j(i,t,"walk",Ut(t,o0));return}if(e.walkedThisCycle=!1,t.phase>=2){const s=i.random();n&&e.lastAttack!=="throw_windup"&&s<c0?(e.lastAttack="throw_windup",j(i,t,"throw_windup",kn)):e.lastAttack==="slam_windup"||e.lastAttack!=="leap_windup"&&s<h0?(t.aimX=ge(i.player.x,-qi,qi),e.lastAttack="leap_windup",j(i,t,"leap_windup",s0)):(e.lastAttack="slam_windup",j(i,t,"slam_windup",va));return}n&&(e.lastAttack==="slam_windup"||i.random()<l0)?(e.lastAttack="throw_windup",j(i,t,"throw_windup",kn)):(e.lastAttack="slam_windup",j(i,t,"slam_windup",va))}function u0(i,t,e,n){switch(t.act){case"enter":{t.vx=0,t.vy=0,t.y=e.floorY,t.onGround=!0,Qe(i,t),t.actT-=n,t.actT<=Ft&&j(i,t,"idle",Ut(t,Oe));return}case"roar":{t.vx=0,t.y>e.floorY?(t.vy-=d0*n,t.y+=t.vy*n,t.y<=e.floorY&&(t.y=e.floorY,t.vy=0,t.onGround=!0)):(t.y=e.floorY,t.vy=0,t.onGround=!0),t.actT-=n,t.actT<=Ft&&(t.y=e.floorY,t.vy=0,t.onGround=!0,j(i,t,"idle",Ut(t,Oe)));return}case"idle":{t.vx=0,t.vy=0,t.y=e.floorY,t.onGround=!0,Qe(i,t),t.actT-=n,t.actT<=Ft&&p0(i,t,e);return}case"walk":{t.y=e.floorY,t.vy=0,t.onGround=!0,Qe(i,t);const s=Er(t),a=e.walkTargetX-t.x,o=s*n;Math.abs(a)<=o?(t.x=e.walkTargetX,t.vx=0,t.actT=0):(t.vx=a>0?s:-s,t.x+=t.vx*n,t.actT-=n),t.x=ge(t.x,-qi,qi),t.actT<=Ft&&(t.vx=0,Math.abs(t.x)>de?ns(i,t,e):j(i,t,"idle",Ut(t,$h)));return}case"slam_windup":{t.vx=0,t.vy=0,t.y=e.floorY,t.onGround=!0,Qe(i,t),t.actT-=n,t.actT<=Ft&&(Aa(i,t,e.floorY),e.attacksSinceRest+=1,j(i,t,"slam",Ut(t,qh)));return}case"slam":{t.vx=0,t.vy=0,t.y=e.floorY,t.onGround=!0,t.actT-=n,t.actT<=Ft&&j(i,t,"idle",Ut(t,Oe));return}case"throw_windup":{t.vx=0,t.vy=0,t.y=e.floorY,t.onGround=!0,Qe(i,t),t.actT-=n,t.actT<=Ft&&(f0(i,t),e.attacksSinceRest+=1,j(i,t,"throw",Ut(t,Jh)));return}case"throw":{t.vx=0,t.vy=0,t.y=e.floorY,t.onGround=!0,t.actT-=n,t.actT<=Ft&&j(i,t,"idle",Ut(t,Oe));return}case"leap_windup":{t.vx=0,t.vy=0,t.y=e.floorY,t.onGround=!0,t.facing=t.aimX>=t.x?1:-1,t.actT-=n,t.actT<=Ft&&(e.leapStartX=t.x,e.leapElapsed=0,t.onGround=!1,j(i,t,"leap",Be));return}case"leap":{e.leapElapsed+=n;const s=e.leapElapsed>=Be-Ft?1:e.leapElapsed/Be;t.x=e.leapStartX+(t.aimX-e.leapStartX)*s,t.y=e.floorY+4*Sa*s*(1-s),t.vx=(t.aimX-e.leapStartX)/Be,t.vy=4*Sa*(1-2*s)/Be,t.actT=Math.max(0,Be-e.leapElapsed),s>=1&&(t.x=t.aimX,t.y=e.floorY,t.vx=0,t.vy=0,t.onGround=!0,Aa(i,t,e.floorY),e.attacksSinceRest+=1,Math.abs(t.x)>de?ns(i,t,e):j(i,t,"idle",Ut(t,Oe)));return}case"rest":{t.vx=0,t.vy=0,t.y=e.floorY,t.onGround=!0,t.actT-=n,t.actT<=Ft&&j(i,t,"idle",Ut(t,Oe));return}default:return}}const La=1.2,x0=1.2,m0=.6,g0=.55,w0=.75,y0=.6,b0=.8,k0=.7,v0=.9,M0=.9,T0=9,E0=4,S0=2,A0=100,L0=1e4,P0=-.2,Sr=4,Ar=8,Lr=4,_0=2,C0=.7,R0=.5,I0=1.8,ss=new WeakMap;function Pr(i,t,e){let n=0;if(i==="dragon"){const s=ge((e-C0)/R0,-1,1);n=Math.asin(s)/I0}return{floorY:e,attacksSinceRest:0,lowEnemyT:0,walkedThisCycle:!1,walkTargetX:t,leapStartX:t,leapElapsed:0,hoverT:n,patrolDir:1,diveSide:-1,diveArrived:!1,restLanded:!1,restStartX:t,restStartY:e,restElapsed:0,lastAttack:"idle"}}function N0(i){let t=ss.get(i);return t||(t=Pr(i.kind,i.x,i.y),ss.set(i,t)),t}function ge(i,t,e){return i<t?t:i>e?e:i}function xi(i){let t=0;for(let e=0;e<i.enemies.length;e++)i.enemies[e].state!=="dead"&&t++;return t}function _r(i){let t=0;for(let e=0;e<i.shots.length;e++){const n=i.shots[e];n.alive&&n.kind==="boulder"&&t++}return t}function z0(i){switch(i){case"slam_windup":return w0;case"throw_windup":return y0;case"leap_windup":return b0;case"breath_windup":return k0;case"dive_windup":return v0;case"rain_windup":return M0;default:return 0}}function j(i,t,e,n){const s=z0(e),a=s>0?Math.max(g0,s,n):n;t.act=e,t.actT=a,t.actLen=a,i.emit("boss_act",t.x,t.y,{label:e})}function B0(i){const[t,e]=hi[i.kind],n={kind:i.kind,x:i.x,y:i.y,px:i.x,py:i.y,vx:0,vy:0,hw:t,h:e,facing:-1,onGround:i.kind==="yeti",hp:i.hp,maxHp:i.hp,phase:1,act:"enter",actT:La,actLen:La,hurtT:T0,chip:0,aimX:i.x,aimY:i.y,alive:!0};return ss.set(n,Pr(i.kind,i.x,i.y)),n}function O0(i,t){const e=i.boss;if(!e||!e.alive||e.act==="dead")return;e.px=e.x,e.py=e.y,e.hurtT+=t;const n=N0(e);e.act!=="enter"&&(xi(i)<_0?n.lowEnemyT+=t:n.lowEnemyT=0),e.kind==="yeti"?u0(i,e,n,t):jh(i,e,n,t),e.alive&&e.act!=="rest"&&e.act!=="enter"&&e.act!=="roar"&&ee(i.player,e,P0)&&me(i,e.kind,i.player.x>=e.x?1:-1)}function D0(i){return i.kind==="yeti"?i.hp<=Sr?2:1:i.hp<=Lr?3:i.hp<=Ar?2:1}function Cr(i,t,e,n,s){const a=i.boss;if(!a||!a.alive||a.act==="enter"||a.act==="roar"||a.act==="dead")return!1;let o=t;if(s){if(a.chip+=1,a.chip<E0)return i.emit("freeze",e,n),!0;a.chip=0,o=1}if(a.kind==="dragon"&&a.act==="rest"&&(o*=S0),a.hp=Math.max(0,a.hp-o),a.hurtT=0,i.score+=A0*o,i.emit("boss_hit",e,n,{value:o}),a.hp<=0){i.score+=L0,a.alive=!1,a.vx=0,a.vy=0,j(i,a,"dead",0);for(let l=0;l<i.enemies.length;l++)i.enemies[l].state="dead";for(let l=0;l<i.shots.length;l++)i.shots[l].alive=!1;for(let l=0;l<i.hazards.length;l++)i.hazards[l].alive=!1;return i.emit("boss_defeat",a.x,a.y,{kind:a.kind}),!0}const r=D0(a);return r>a.phase?(a.phase=r,a.vx=0,a.vy=0,a.kind==="dragon"&&(a.onGround=!1),j(i,a,"roar",x0),i.emit("boss_phase",a.x,a.y,{value:a.phase}),!0):(!s&&(a.act==="slam_windup"||a.act==="throw_windup"||a.act==="breath_windup")&&(a.vx=0,a.vy=0,j(i,a,"idle",m0)),!0)}const H0=.24,F0=.28,G0=.48,Pa=16,j0=4,X0={gravityUp:T.shotGravity,gravityDown:T.shotGravity,drop:!0},W0={gravityUp:Pa,gravityDown:Pa};function tn(i,t,e,n,s,a,o,r=1){const l=t==="snow"?T.shotR:t==="ember"?H0:t==="fireball"?F0:G0,h={id:i.newId(),kind:t,x:e,y:n,px:e,py:n,vx:s,vy:a,hw:l,h:l*2,facing:s<0?-1:1,onGround:!1,power:r,life:o,alive:!0};return i.shots.push(h),h}function U0(i,t){let e=0;for(let n=0;n<i.shots.length;n++){const s=i.shots[n];s.alive&&(i.shots[e++]=s)}i.shots.length=e;for(let n=0;n<i.shots.length;n++){const s=i.shots[n];if(s.px=s.x,s.py=s.y,s.life-=t,s.life<=0){s.alive=!1;continue}s.kind==="snow"?$0(i,s,t):s.kind==="boulder"?K0(i,s,t):Y0(i,s,t)}}function $0(i,t,e){const n=ft(i.stage,t,e,X0);for(let s=0;s<i.enemies.length;s++){const a=i.enemies[s];if((a.state==="active"||a.state==="ball")&&ee(t,a)){Vc(i,a,t.power),t.alive=!1;return}}if(i.boss&&i.boss.alive&&ee(t,i.boss)){Cr(i,t.power,t.x,t.y+t.h*.5,!0),t.alive=!1;return}(n.wall!==0||t.onGround)&&(t.alive=!1)}function Y0(i,t,e){if(t.x+=t.vx*e,t.y+=t.vy*e,t.x-t.hw<-G||t.x+t.hw>G||t.y<cr||t.y>hr){t.alive=!1;return}if(ee(t,i.player)){const n=t.vx>=0?1:-1;(me(i,t.kind,n)||i.player.giantT>0)&&(t.alive=!1)}}function K0(i,t,e){const n=ft(i.stage,t,e,W0);if(n.wall!==0&&(t.vx=0),ee(t,i.player)&&me(i,"boulder",t.vx>=0?1:-1),n.landed||t.onGround){t.alive=!1,i.emit("explode",t.x,t.y,{kind:"boulder"});let s=0;for(let a=0;a<i.enemies.length;a++)i.enemies[a].state!=="dead"&&s++;if(s<j0){const a=i.player.x>=t.x?1:-1;en(i,"walker",t.x,t.y,a,!0)}}}const fe={gravityUp:T.gravityUp,gravityDown:T.gravityDown,maxFall:T.maxFall},V0=1.5,q0=.14,J0=1.6,_a=.75,Ca=.15,Ra=.4,Ia=1.2,Z0=2,Q0=.55,td=.5,ed=4.8,id=2.2,Na=.6,za=12,nd=14,Ba=3.4,sd=1.1,Oa=2.2,Da=.5,ad=.9;function pe(i,t,e){e&&(t.px=t.x,t.py=t.y,i.emit("wrap",t.x,t.y,{value:t.id,kind:t.kind}))}function od(i,t,e,n){const s=i.player,a=t.x,o=t.y;if(t.act==="move"){const l=t.onGround,h=V0*n;if(l){const d=t.hw+h*e+q0;if(Yi(i.stage,t.x,t.y,t.facing*d))t.vx=t.facing*h;else{const f=t.facing===1?-1:1;Yi(i.stage,t.x,t.y,f*d)?(t.facing=f,t.vx=t.facing*h):t.vx=0}}else t.vx=t.facing*h;const c=ft(i.stage,t,e,fe);pe(i,t,c.wrapped),c.wall!==0?t.facing=c.wall===1?-1:1:l&&c.left&&(t.x=a,t.y=o,t.vy=0,t.onGround=!0,t.facing=t.facing===1?-1:1),t.onGround&&!c.wrapped&&(t.walked+=Math.hypot(t.x-a,t.y-o)),t.onGround&&t.frost<2&&t.actT<=0&&s.state!=="dead"&&Math.abs(s.y-t.y)<=J0&&(s.x!==t.x&&(t.facing=s.x>t.x?1:-1),t.act="windup",t.actLen=_a,t.actT=_a,t.vx=0,i.emit("windup",t.x,t.y,{value:t.id,kind:t.kind}));return}if(t.act==="windup"){t.vx=0;const l=ft(i.stage,t,e,fe);if(pe(i,t,l.wrapped),t.actT<=0){const h=t.x+t.facing*Q0,c=t.y+td;tn(i,"ember",h,c,t.facing*ed,0,id),i.emit("ember",h,c,{value:t.id,dir:t.facing}),t.act="attack",t.actLen=Ca,t.actT=Ca}return}if(t.act==="attack"){t.vx=0;const l=ft(i.stage,t,e,fe);pe(i,t,l.wrapped),t.actT<=0&&(t.act="recover",t.actLen=Ra,t.actT=Ra);return}t.vx=0;const r=ft(i.stage,t,e,fe);if(pe(i,t,r.wrapped),t.actT<=0){const l=Ia+i.random()*(Z0-Ia);t.act="move",t.actLen=l,t.actT=l}}function rd(i,t,e,n){const s=i.player,a=t.x,o=t.y;if(t.act==="move"){t.onGround&&(t.vx=0);const l=ft(i.stage,t,e,fe);pe(i,t,l.wrapped),t.onGround&&!l.wrapped&&(t.walked+=Math.hypot(t.x-a,t.y-o)),t.onGround&&t.frost<2&&t.actT<=0&&(s.x!==t.x&&(t.facing=s.x>t.x?1:-1),t.act="windup",t.actLen=Na,t.actT=Na,t.vx=0,i.emit("windup",t.x,t.y,{value:t.id,kind:t.kind}));return}if(t.act==="windup"){t.vx=0;const l=ft(i.stage,t,e,fe);if(pe(i,t,l.wrapped),t.actT<=0){const h=s.x-t.x;h!==0&&(t.facing=h>0?1:-1);const c=Math.max(-Ba,Math.min(Ba,h*sd));t.vx=c*n,t.vy=za+i.random()*(nd-za),t.onGround=!1,t.act="attack",t.actLen=Oa,t.actT=Oa}return}if(t.act==="attack"){const l=ft(i.stage,t,e,fe);if(pe(i,t,l.wrapped),l.wrapped&&t.actT<1&&(t.actT=1),l.wall!==0&&(t.vx=-t.vx*.5,t.facing=l.wall===1?-1:1),l.landed||t.onGround&&t.vy<=0||t.actT<=0){t.vx=0;const h=Da+i.random()*(ad-Da);t.act="recover",t.actLen=h,t.actT=h}return}t.onGround&&(t.vx=0);const r=ft(i.stage,t,e,fe);pe(i,t,r.wrapped),t.actT<=0&&(t.act="move",t.actLen=.05,t.actT=0)}const Xe={gravityUp:T.gravityUp,gravityDown:T.gravityDown,maxFall:T.maxFall},Mn=2.2,Ha=4.6,ld=5,cd=1.2,Fa=.65,Ga=.7,ja=.6,Tn=.4,En=1.4,Sn=.35,hd=13.2,Rr=.6,dd=3,fd=2.8,pd=.55,Xa=3.5,ud=.15,xd=2,Wa=2.2,An=1.7,Ua=1.6,md=.15;function $a(i,t){const e=i.ledges;let n=NaN,s=1/0;for(let a=0;a<e.length;a++){const o=e[a],r=o.w*.5,l=o.x-r+t.hw,h=o.x+r-t.hw,c=l<=h?Math.max(l,Math.min(h,t.x)):o.x,f=Vt(o,c)-t.y,p=Math.abs(c-t.x);f>Rr&&f<=dd&&p<=fd&&p<s&&(s=p,n=c)}return n}function We(i,t,e){e&&(t.px=t.x,t.py=t.y,i.emit("wrap",t.x,t.y,{value:t.id,kind:t.kind}))}function gd(i,t,e,n){const s=i.player,a=t.x,o=t.y,r=t.facing*(t.hw+ud),l=t.onGround&&Yi(i.stage,t.x,t.y,r);if(t.act==="move"){t.vx=t.facing*Mn*n;const c=ft(i.stage,t,e,Xe);if(We(i,t,c.wrapped),c.wall!==0?t.facing=c.wall===1?-1:1:l&&t.onGround&&!Yi(i.stage,t.x,t.y,r)&&i.random()<.5&&(t.facing=t.facing===1?-1:1,t.vx=t.facing*Mn*n),t.onGround&&!c.wrapped&&(t.walked+=Math.hypot(t.x-a,t.y-o)),t.onGround&&t.frost<2&&t.actT<=0&&s.state!=="dead"){const d=s.x-t.x,f=s.y-t.y;if(Math.abs(f)<=cd&&Math.abs(d)<=ld)d!==0&&(t.facing=d>0?1:-1),t.act="windup",t.actLen=Fa,t.actT=Fa,t.vx=0,i.emit("windup",t.x,t.y,{value:t.id,kind:t.kind});else if(f>Rr){const p=$a(i.stage,t);if(!Number.isNaN(p)){const m=p-t.x;Math.abs(m)>.1?t.facing=m>0?1:-1:d!==0&&(t.facing=d>0?1:-1),t.act="windup",t.actLen=Tn,t.actT=Tn,t.vx=0,i.emit("windup",t.x,t.y,{value:t.id,kind:t.kind})}}}return}if(t.act==="windup"){t.vx=0;const c=ft(i.stage,t,e,Xe);if(We(i,t,c.wrapped),t.actT<=0)if(t.actLen===Tn){const d=$a(i.stage,t),f=Number.isNaN(d)?t.facing*Mn*n:Math.max(-Xa,Math.min(Xa,(d-t.x)/pd))*n;t.vx=f,t.vy=hd,t.onGround=!1,t.act="attack",t.actLen=En,t.actT=En}else t.vx=t.facing*Ha*n,t.act="attack",t.actLen=Ga,t.actT=Ga;return}if(t.act==="attack"){const c=t.actLen===En;c||(t.vx=t.facing*Ha*n);const d=ft(i.stage,t,e,Xe);We(i,t,d.wrapped),t.onGround&&!d.wrapped&&(t.walked+=Math.hypot(t.x-a,t.y-o)),c?(d.wall!==0&&(t.vx=0),(d.landed||t.onGround&&t.vy<=0||t.actT<=0)&&(t.vx=0,t.act="recover",t.actLen=Sn,t.actT=Sn)):(d.wall!==0||t.actT<=0)&&(d.wall!==0&&(t.facing=d.wall===1?-1:1),t.vx=0,t.act="recover",t.actLen=ja,t.actT=ja);return}t.vx=0;const h=ft(i.stage,t,e,Xe);if(We(i,t,h.wrapped),t.actT<=0){const d=t.actLen===Sn?3+i.random()*2:.6+i.random()*.8;t.act="move",t.actLen=d,t.actT=d}}function wd(i,t,e,n){const s=i.player,a=t.x,o=t.y;if(t.act==="move"){t.fuse=-1;const r=s.x-t.x;Math.abs(r)>md&&(t.facing=r>0?1:-1),t.vx=t.facing*xd*n;const l=ft(i.stage,t,e,Xe);if(We(i,t,l.wrapped),l.wall!==0&&(t.facing=l.wall===1?-1:1),t.onGround&&!l.wrapped&&(t.walked+=Math.hypot(t.x-a,t.y-o)),t.frost<2&&s.state!=="dead"){const h=s.x-t.x,c=s.y+s.h*.5-(t.y+t.h*.5);h*h+c*c<Wa*Wa&&(t.act="windup",t.actLen=An,t.actT=An,t.fuse=An,t.vx=0,i.emit("windup",t.x,t.y,{value:t.id,kind:t.kind}))}return}if(t.act==="windup"){t.vx=0;const r=ft(i.stage,t,e,Xe);if(We(i,t,r.wrapped),t.fuse=Math.max(0,t.actT),t.actT<=0){t.act="attack",t.fuse=0;const l=t.y+t.h*.5;if(i.emit("explode",t.x,l,{value:t.id,kind:"bomb"}),s.giantT<=0&&s.state!=="dead"){const h=s.x-t.x,c=s.y+s.h*.5-l;h*h+c*c<=Ua*Ua&&me(i,"bomb",h>=0?1:-1)}t.state="dead"}return}t.fuse=-1,t.act="move",t.actLen=.5,t.actT=.5}const yd=.6,Ya=.2,bd=1,kd=1.5,vd=9,Md=.5,Td=.2,Ed=1.15,Sd=-.12,Ai=.6;function en(i,t,e,n,s,a){const[o,r]=hi[t],l=-G+o,h=G-o;let c=Math.max(l,Math.min(h,e));const d=Math.max(n,Y)+yd;let f=he(i.stage,c,d);if(f===null){let g=!1;const b=o*.5;for(let w=0;w<2&&!g;w++){const y=w===0?d:fs;for(let A=Ya;A<=G*2&&!g;A+=Ya)for(let M=1;M>=-1;M-=2){const E=c+M*A;if(E<l||E>h)continue;const P=he(i.stage,E,y);if(P!==null&&!(w===0&&(he(i.stage,E-b,y)===null||he(i.stage,E+b,y)===null))){c=E,f=P,g=!0;break}}}}const p=t==="bat",m=p?n:f!==null?f:Y,x=bd+i.random()*kd,u={id:i.newId(),kind:t,x:c,y:m,px:c,py:m,vx:0,vy:0,hw:o,h:r,facing:s,onGround:!p,state:"active",act:"move",actT:x,actLen:x,frost:0,frostT:0,hitT:vd,angry:!1,fuse:-1,homeY:p?m:0,walked:0,minion:a,chainId:0,spin:0,pspin:0,bounces:0,wraps:0,rollT:0,load:0,ballId:0,slot:0};return i.enemies.push(u),u}function Ad(i,t){const e=i.enemies;let n=0;for(let s=0;s<e.length;s++){const a=e[s];a.state!=="dead"&&(n!==s&&(e[n]=a),n++)}e.length=n;for(let s=0;s<e.length;s++){const a=e[s];if(a.state==="dead")continue;if(a.state==="ball"||a.state==="rolling"||a.state==="carried"){a.fuse>=0&&(a.fuse=-1),a.act!=="move"&&(a.act="move",a.actLen=Ai,a.actT=Ai),i.practice&&a.state==="ball"&&(a.frostT=T.ballTime),qc(i,a,t);continue}if(a.px=a.x,a.py=a.y,a.pspin=a.spin,a.hitT+=t,a.frost>0&&(a.frostT-=t,a.frostT<=0&&(a.frost=Math.max(0,a.frost-1),a.frostT=a.frost>0?T.thawTime:0,i.emit("thaw",a.x,a.y,{value:a.id,kind:a.kind}))),a.frost>=2&&a.act==="windup"&&(a.act="move",a.actLen=Ai,a.actT=Ai,a.fuse=-1),i.practice)continue;const o=a.frost>=2?Td:a.frost===1?Md:1,r=o*(a.angry?Ed:1);switch(a.actT=Math.max(0,a.actT-t*o),a.kind){case"walker":gd(i,a,t,r);break;case"bombminion":wd(i,a,t,r);break;case"spitter":od(i,a,t,r);break;case"jumper":rd(i,a,t,r);break;case"bat":xc(i,a,t,r);break}a.state==="active"&&a.frost===0&&i.player.giantT<=0&&ee(i.player,a,Sd)&&me(i,a.kind,i.player.x>=a.x?1:-1)}}const ai=[{id:"move",glow:["Left","Right"],keys:"Run with ← and →",touch:"Run with ◀ and ▶"},{id:"jump",glow:["Jump"],keys:"Press Space or ↑ to jump up onto a ledge",touch:"Stand under a ledge and tap JUMP"},{id:"snow",glow:["Snow"],keys:"Hop down, face the grumble and hold J or the mouse button until it is a snowball",touch:"Hop down, face the grumble and hold SNOW until it is a snowball"},{id:"kick",glow:["Snow"],keys:"Walk up to the snowball and tap J or click to kick it",touch:"Walk up to the snowball and tap KICK"},{id:"chain",glow:["Snow"],keys:"A rolling ball takes everyone with it. Freeze one and kick it at the others!",touch:"A rolling ball takes everyone with it. Freeze one and kick it at the others!"}],Ld={title:"You are ready!",lines:["A critter that touches you costs a heart","↓ + Jump drops through a ledge","↓ + Kick launches a snowball high"],button:"▶ Play Floor 1"},Pd={yeti:{title:"Yeti King",lines:["Freeze his grumbles into snowballs","Kick them into the King: three hits win","Jump when his fists hit the floor"],button:"▶ Fight!"},dragon:{title:"Clockwork Dragon",lines:["Roll snowballs into it, plain snow chips it too","When it lands, hits count double","Slip between the flames, leave its row when it aims"],button:"▶ Fight!"}},_d=3,Cd=.9,Ir="frost-roll-tutorial";function Rd(){try{return localStorage.getItem(Ir)==="1"}catch{return!0}}function Nr(){try{localStorage.setItem(Ir,"1")}catch{}}class Id{constructor(t){this.sim=t,this.x=t.player.x}index=0;praise=0;run=0;x;spawned=!1;get done(){return this.index>=ai.length}update(t){return this.done?!1:this.praise>0?(this.praise-=t,this.praise>0?!1:(this.praise=0,this.index++,this.spawned=!1,!0)):this.learnt()?(this.praise=Cd,!0):!1}learnt(){const t=this.sim,e=t.player;switch(ai[this.index].id){case"move":return this.run+=Math.min(.2,Math.abs(e.x-this.x)),this.x=e.x,this.run>=_d;case"jump":return e.onGround&&e.y>Y+1;case"snow":return this.spawned||this.call([3.5]),!t.enemies.some(n=>n.state==="active");case"kick":return!t.enemies.some(n=>n.state==="active"||n.state==="ball");case"chain":return this.spawned?t.enemies.every(n=>n.state==="dead"||n.state==="rolling"||n.state==="carried"):(t.enemies.length||this.call([2.4,3.9,5.4]),!1)}}call(t){const e=this.sim.player.x<=0?1:-1;for(const n of t)en(this.sim,"walker",e*n,Y,e>0?-1:1,!1);this.spawned=!0}}const ti=1/60,Ka=4;class Nd{rafId=null;lastTime=0;accumulator=0;running=!1;paused=!1;hitStopTimer=0;callbacks;boundVisibility;boundBlur;fps=60;frameMs=16.6;fpsAccum=0;fpsFrames=0;constructor(t){this.callbacks=t,this.boundVisibility=()=>{document.hidden&&!this.paused&&this.setPaused(!0)},this.boundBlur=()=>{this.lastTime=0}}start(){if(this.running)return;this.running=!0,this.lastTime=performance.now(),this.accumulator=0,document.addEventListener("visibilitychange",this.boundVisibility),window.addEventListener("blur",this.boundBlur);const t=e=>{if(!this.running)return;if(this.rafId=requestAnimationFrame(t),this.lastTime===0){this.lastTime=e;return}let n=(e-this.lastTime)/1e3;if(this.lastTime=e,n<0&&(n=0),n>.1&&(n=.1),this.frameMs=this.frameMs*.9+n*1e3*.1,this.fpsAccum+=n,this.fpsFrames+=1,this.fpsAccum>=.5&&(this.fps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsAccum=0,this.fpsFrames=0),this.paused){this.callbacks.render(0,n);return}if(this.hitStopTimer>0){this.hitStopTimer-=n,this.hitStopTimer<0&&(this.hitStopTimer=0),this.callbacks.render(this.accumulator/ti,n);return}this.accumulator+=n;let s=0;for(;this.accumulator>=ti&&s<Ka;)this.callbacks.fixedUpdate(ti),this.accumulator-=ti,s+=1;s>=Ka&&(this.accumulator=0);const a=Math.max(0,Math.min(1,this.accumulator/ti));this.callbacks.render(a,n)};this.rafId=requestAnimationFrame(t)}stop(){this.running=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),document.removeEventListener("visibilitychange",this.boundVisibility),window.removeEventListener("blur",this.boundBlur)}setPaused(t){this.paused!==t&&(this.paused=t,this.lastTime=0,this.accumulator=0,this.callbacks.onPauseChange?.(t))}isPaused(){return this.paused}hitStop(t){const e=Math.min(.09,Math.max(0,t/1e3));e>this.hitStopTimer&&(this.hitStopTimer=e)}isInHitStop(){return this.hitStopTimer>0}}let Va=!1;function zd(){if(Va)return;Va=!0;const i=document.createElement("style");i.textContent=`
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
  `,document.head.appendChild(i)}class Bd{appEl;stageWrap;canvasMount;extraHud;cfg;scoreEl;stageEl;livesEl;comboEl;toastEl;flashEl;modalBackdrop;modalEl;toastTimer=null;flashTimer=null;muteBtn;autoBtn=null;tierBtn=null;constructor(t){zd(),this.cfg=t,document.documentElement.style.setProperty("--r5-accent",t.accentColor),document.title=`${t.title} · Retro5 2026`,this.appEl=document.createElement("div"),this.appEl.className="r5-app";const e=document.createElement("header");e.className="r5-topbar";const n=document.createElement("div");n.className="r5-bar-group",this.stageEl=this.makeChip("STAGE","1"),this.scoreEl=this.makeChip("SCORE","0"),this.livesEl=this.makeChip("HP","3"),this.comboEl=this.makeChip("COMBO","x1"),this.comboEl.style.display="none",n.append(this.stageEl,this.scoreEl,this.livesEl,this.comboEl);const s=document.createElement("div");if(s.className="r5-bar-group",t.autoActionLabel){const l=ct.getSettings().autoAction[t.gameId],h=document.createElement("button");h.type="button",h.className=`r5-icon-btn ${l?"is-on":""}`,h.textContent=`${t.autoActionLabel}: ${l?"ON":"OFF"}`,h.onclick=()=>{lt.unlock();const c=!ct.getSettings().autoAction[t.gameId];ct.setAutoAction(t.gameId,c),h.classList.toggle("is-on",c),h.textContent=`${t.autoActionLabel}: ${c?"ON":"OFF"}`,t.onAutoActionToggle?.(c)},this.autoBtn=h,s.append(h)}if(t.extraTopButton){const r=document.createElement("button");r.type="button",r.className="r5-icon-btn",r.textContent=t.extraTopButton.label,r.onclick=()=>{lt.unlock(),t.extraTopButton?.onClick()},s.append(r)}if(t.onVisualTierToggle){const r=ct.getSettings().visualTier??"ultra",l=document.createElement("button");l.type="button",l.className=`r5-icon-btn ${r==="ultra"?"is-on":""}`,l.textContent=r==="ultra"?"✨ 2026":"🕹 BASE",l.title="Toggle between APK+Original baseline lighting and 2026 Ultra VFX",l.onclick=()=>{lt.unlock();const h=(ct.getSettings().visualTier??"ultra")==="ultra"?"classic":"ultra";ct.updateSettings({visualTier:h}),l.classList.toggle("is-on",h==="ultra"),l.textContent=h==="ultra"?"✨ 2026":"🕹 BASE",t.onVisualTierToggle?.(h)},this.tierBtn=l,s.append(l)}this.muteBtn=document.createElement("button"),this.muteBtn.type="button",this.muteBtn.className="r5-icon-btn",this.muteBtn.textContent=lt.isMuted()?"🔇":"🔊",this.muteBtn.setAttribute("aria-label","Toggle audio"),this.muteBtn.onclick=()=>{lt.unlock();const r=lt.toggleMute();this.muteBtn.textContent=r?"🔇":"🔊"};const a=document.createElement("button");a.type="button",a.className="r5-icon-btn",a.textContent="⏸",a.setAttribute("aria-label","Pause"),a.onclick=()=>{lt.unlock(),t.onPauseToggle(!0)},s.append(this.muteBtn,a),e.append(n,s),this.stageWrap=document.createElement("div"),this.stageWrap.className="r5-stage-wrap",this.canvasMount=document.createElement("div"),this.canvasMount.className="r5-canvas-mount",this.flashEl=document.createElement("div"),this.flashEl.className="r5-screen-flash",this.extraHud=document.createElement("div"),this.extraHud.className="r5-extra-hud",this.toastEl=document.createElement("div"),this.toastEl.className="r5-banner-toast is-hidden";const o=document.createElement("div");o.className="r5-controls-hint",o.textContent=t.controlsHint,this.modalBackdrop=document.createElement("div"),this.modalBackdrop.className="r5-modal-backdrop",this.modalEl=document.createElement("div"),this.modalEl.className="r5-modal",this.modalBackdrop.appendChild(this.modalEl),this.stageWrap.append(this.canvasMount,this.flashEl,this.extraHud,this.toastEl,o,this.modalBackdrop),this.appEl.append(e,this.stageWrap),document.body.innerHTML="",document.body.appendChild(this.appEl)}makeChip(t,e){const n=document.createElement("div");return n.className="r5-chip",n.innerHTML=`<span>${t}</span> <b>${e}</b>`,n}setHud(t){t.stage!==void 0&&(this.stageEl.querySelector("b").textContent=t.stage),t.score!==void 0&&(this.scoreEl.querySelector("b").textContent=t.score.toLocaleString("en-US")),t.lives!==void 0&&(t.hpLabel&&(this.livesEl.querySelector("span").textContent=t.hpLabel),this.livesEl.querySelector("b").textContent=String(t.lives)),t.combo!==void 0&&(this.comboEl.style.display=t.combo?"inline-flex":"none",this.comboEl.querySelector("b").textContent=t.combo)}showToast(t,e=2400){this.toastEl.textContent=t,this.toastEl.classList.remove("is-hidden"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.add("is-hidden"),e)}flashScreen(t,e=.28){this.flashEl.style.background=`radial-gradient(circle at 50% 50%, transparent 48%, ${t} 100%)`,this.flashEl.style.transition="none",this.flashEl.style.opacity=String(Math.max(0,Math.min(.85,e))),this.flashEl.offsetWidth,this.flashEl.style.transition="opacity 0.3s ease-out",this.flashEl.style.opacity="0",this.flashTimer!==null&&window.clearTimeout(this.flashTimer),this.flashTimer=window.setTimeout(()=>{this.flashEl.style.opacity="0"},340)}hideModal(){this.modalBackdrop.classList.add("is-hidden")}isModalOpen(){return!this.modalBackdrop.classList.contains("is-hidden")}showTitleScreen(t){const e=ct.getProgress(this.cfg.gameId),n=new Set(this.cfg.bossStages??[]);let s="";for(let o=0;o<this.cfg.stageCount;o++){const r=this.cfg.stageLabels?.[o]??`${o+1}`,l=e.starsByStage[o]??0,h=l>0?"★".repeat(l)+"☆".repeat(3-l):n.has(o)?"BOSS":"PLAY";s+=`<button type="button" class="r5-stage-pill ${n.has(o)?"is-boss":""}" data-stage="${o}"><span>${r}</span><small>${h}</small></button>`}this.modalEl.innerHTML=`
      <span class="r5-eyebrow">${this.cfg.eyebrow}</span>
      <h1>${this.cfg.title}</h1>
      <p>${this.cfg.subtitle}</p>
      <div class="r5-stat-grid">
        <div class="r5-stat-box"><b>${e.highScore.toLocaleString("en-US")}</b><span>HIGH SCORE</span></div>
        <div class="r5-stat-box"><b>${Object.keys(e.starsByStage).length}/${this.cfg.stageCount}</b><span>CLEARED</span></div>
        <div class="r5-stat-box"><b>${Object.values(e.starsByStage).reduce((o,r)=>o+r,0)}</b><span>STARS</span></div>
      </div>
      <div class="r5-stage-grid">${s}</div>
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
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-resume-btn")?.addEventListener("click",()=>{this.hideModal(),this.cfg.onPauseToggle(!1)});const t=e=>{const n=this.modalEl.querySelector("#r5-resume-btn");!n||!this.isModalOpen()?window.removeEventListener("keydown",t,!0):!e.repeat&&(e.code==="KeyP"||e.code==="Escape")&&(window.removeEventListener("keydown",t,!0),e.stopImmediatePropagation(),n.click())};window.setTimeout(()=>window.addEventListener("keydown",t,!0)),this.modalEl.querySelector("#r5-retry-btn")?.addEventListener("click",()=>{this.hideModal(),this.cfg.onPauseToggle(!1),this.cfg.onRetry()}),this.modalEl.querySelector("#r5-stages-btn")?.addEventListener("click",()=>{this.cfg.onPauseToggle(!1),this.showTitleScreen()})}showWinModal(t){const e="★".repeat(t.stars)+"☆".repeat(3-t.stars),n=(t.stats??[["SCORE",t.score.toLocaleString("en-US")],["RATING",e]]).map(([s,a])=>`<div class="r5-stat-box"><b>${a}</b><span>${s}</span></div>`).join("");this.modalEl.innerHTML=`
      <span class="r5-eyebrow" style="color:#6ee7b7;border-color:#34d399;">STAGE CLEAR</span>
      <h2>${t.title}</h2>
      <p>${t.subtitle}</p>
      <div class="r5-stat-grid" style="grid-template-columns:repeat(${Math.min(3,t.stats?.length??2)},1fr)">${n}</div>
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
        <div class="r5-stat-box"><b>${ct.getProgress(this.cfg.gameId).highScore.toLocaleString("en-US")}</b><span>BEST</span></div>
      </div>
      <div class="r5-btn-row" id="r5-lose-actions">
        <button type="button" class="r5-btn r5-btn-primary" id="r5-retry-btn">↻ Instant Retry</button>
        <button type="button" class="r5-btn r5-btn-ghost" id="r5-stages-btn">☰ Stages</button>
      </div>
    `,this.modalBackdrop.classList.remove("is-hidden"),this.modalEl.querySelector("#r5-retry-btn")?.addEventListener("click",()=>{lt.unlock(),this.hideModal(),this.cfg.onRetry()}),this.modalEl.querySelector("#r5-stages-btn")?.addEventListener("click",()=>{this.showTitleScreen()}),t.extraLabel&&t.onExtra){const e=document.createElement("button");e.type="button",e.className="r5-btn r5-btn-ok",e.textContent=t.extraLabel,e.onclick=()=>{lt.unlock(),this.hideModal(),t.onExtra?.()},this.modalEl.querySelector("#r5-lose-actions")?.prepend(e)}}}function Ji(i,t,e,n){const s=document.createElement("div");s.className="fr-ctrl-row";const a=document.createElement("label");a.className="fr-ctrl-label",a.innerHTML=`${t}<span>${i}</span>`;const o=document.createElement("div");o.className="fr-slider-wrap";const r=document.createElement("input");r.type="range",r.min="0",r.max="100",r.value=String(Math.round(e*100)),r.className="fr-range",r.setAttribute("aria-label",i),r.style.setProperty("--val",r.value+"%");const l=document.createElement("span");return l.className="fr-val-pct",l.textContent=r.value+"%",r.oninput=()=>{const h=Number(r.value);r.style.setProperty("--val",h+"%"),l.textContent=h+"%",n(h/100)},r.onchange=()=>_.ui("tap"),o.append(r,l),s.append(a,o),s}function oi(i,t,e,n){const s=document.createElement("div");s.className="fr-ctrl-row";const a=document.createElement("span");a.className="fr-ctrl-label",a.innerHTML=`${t}<span>${i}</span>`;const o=document.createElement("button");return o.type="button",o.className="fr-toggle",o.setAttribute("role","switch"),o.setAttribute("aria-label",i),o.setAttribute("aria-checked",String(e)),o.innerHTML='<span class="fr-toggle-track"><span class="fr-toggle-knob"></span></span>',o.onclick=()=>{const r=o.getAttribute("aria-checked")!=="true";o.setAttribute("aria-checked",String(r)),_.ui("toggle"),n(r)},s.append(a,o),s}function Ln(i,t){const e=document.createElement("div");e.className=`fr-goal${t==="done"?" is-done":t==="miss"?" is-miss":""}`;const n=t==="done"?z.check:t==="miss"?"✕":"";return e.innerHTML=`<img src="${Q("star-full.webp")}" alt=""><span>${i}</span><span class="fr-goal-box">${n}</span>`,e}function Od(i,t,e){i.innerHTML="",i.innerHTML=`
    <div class="fr-snowcap" aria-hidden="true"></div>
    <div class="fr-ribbon fr-ribbon-gold fr-panel-ribbon">PAUSED</div>
  `;const n=document.createElement("h2");if(n.className="fr-pause-sub",n.textContent=t?t.stage.name:"Frost Roll",i.appendChild(n),t&&!t.practice){const u=document.createElement("div");u.className="fr-goals";const g=ps(t.stage);u.append(Ln("Clear the floor",t.state==="clear"?"done":"pending"),Ln("Keep every heart",t.livesLost===0?"done":"miss"),Ln(`Chain ${g} critters`,t.bestChain>=g?"done":"pending")),i.appendChild(u)}const s=document.createElement("div");s.className="fr-ctrl-grid";const a=document.createElement("div");a.className="fr-ctrl-card",a.append(Ji("Music",z.music,dt.music,u=>{Ae({music:u}),_.sync()}),Ji("Sound",z.sound,dt.sfx,u=>{Ae({sfx:u}),_.sync()}));const o=document.createElement("div");o.className="fr-ctrl-card";const r=ct.getSettings().autoAction["frost-roll"];o.append(oi("Screen shake",z.shake,dt.shake,u=>Ae({shake:u})),oi("Auto throw",z.auto,r,u=>e.onAutoToggle(u))),s.append(a,o),i.appendChild(s);const l=matchMedia("(max-width: 900px), (pointer: coarse)").matches,h=document.createElement("p");h.className="fr-controls-line",h.textContent=l?"Hold SNOW to freeze · Tap KICK to roll · ↓ + KICK high · ↓ + JUMP drop":"← → Move · Space/↑ Jump · J/Click Freeze/Kick · ↓+J High kick · ↓+Space Drop",i.appendChild(h);const c=document.createElement("div");c.className="fr-btn-row";const d=document.createElement("button");d.type="button",d.id="r5-resume-btn",d.className="fr-btn fr-btn-orange",d.innerHTML=`${z.play}<span>RESUME</span>`,d.onclick=()=>{_.ui("close"),e.onResume()};const f=document.createElement("button");f.type="button",f.id="r5-retry-btn",f.className="fr-btn fr-btn-white",f.innerHTML=`${z.retry}<span>RESTART</span>`,f.onclick=()=>{_.ui("tap"),e.onRestart()};const p=document.createElement("button");p.type="button",p.id="r5-stages-btn",p.className="fr-btn fr-btn-white",p.innerHTML=`${z.map}<span>MAP</span>`,p.onclick=()=>{_.ui("back"),e.onMap()},c.append(d,f,p),i.appendChild(c),_.ui("open");const m=u=>{if(!d.isConnected){window.removeEventListener("keydown",m,!0);return}!u.repeat&&(u.code==="KeyP"||u.code==="Escape")&&(window.removeEventListener("keydown",m,!0),u.preventDefault(),u.stopImmediatePropagation(),d.click())},x=window.setTimeout(()=>window.addEventListener("keydown",m,!0),0);return()=>{window.clearTimeout(x),window.removeEventListener("keydown",m,!0)}}function Dd(i,t){i.innerHTML=`
    <div class="fr-snowcap" aria-hidden="true"></div>
    <div class="fr-ribbon fr-ribbon-blue fr-panel-ribbon">SETTINGS</div>
  `;const e=document.createElement("div");e.className="fr-settings-list";const n=ct.getSettings().autoAction["frost-roll"];e.append(Ji("Music",z.music,dt.music,c=>{Ae({music:c}),_.sync()}),Ji("Sound",z.sound,dt.sfx,c=>{Ae({sfx:c}),_.sync()}),oi("Screen shake",z.shake,dt.shake,c=>Ae({shake:c})),oi("Calm motion",z.snowball,dt.calm,c=>Ae({calm:c})),oi("Auto throw",z.auto,n,c=>t.onAutoToggle(c))),i.appendChild(e);const s=document.createElement("div");s.className="fr-btn-row";const a=document.createElement("button");a.type="button",a.className="fr-btn fr-btn-white fr-practice-btn",a.innerHTML=`${z.question}<span>Practice again</span>`,a.onclick=()=>{_.ui("tap"),t.onPractice()};const o=document.createElement("button");o.type="button",o.className="fr-btn fr-btn-orange",o.innerHTML=`${z.check}<span>DONE</span>`,o.onclick=()=>{_.ui("close"),t.onClose()},s.append(a,o),i.appendChild(s);const r=document.createElement("p");r.className="fr-credits",r.textContent="Frost Roll · Retro5",i.appendChild(r);const l=c=>{if(!o.isConnected){window.removeEventListener("keydown",l,!0);return}!c.repeat&&c.code==="Escape"&&(window.removeEventListener("keydown",l,!0),c.preventDefault(),o.click())},h=window.setTimeout(()=>window.addEventListener("keydown",l,!0),0);return()=>{window.clearTimeout(h),window.removeEventListener("keydown",l,!0)}}function nn(i){const t=Tt.map((o,r)=>i[r]??0),e=t.indexOf(0),n=e<0,s=n?Math.max(0,t.findIndex(o=>o<3)):e,a=Math.floor(s/Oi);return{next:s,world:a,complete:n,totalStars:t.reduce((o,r)=>o+r,0)}}const Hd=i=>(i/1e3).toFixed(1)+"s";function Fd(i){if(!te())for(let t=0;t<8;t++){const e=t/8*Math.PI*2,n=36+t%2*14,s=document.createElement("span");s.className="fr-spark",s.style.setProperty("--sx",Math.round(Math.cos(e)*n)+"px"),s.style.setProperty("--sy",Math.round(Math.sin(e)*n)+"px"),i.appendChild(s),window.setTimeout(()=>s.remove(),460)}}function Gd(i,t,e){i.innerHTML="";const n=[];let s=0,a=!1;const o=document.createElement("div");o.className="fr-result-wrap";const r=document.createElement("img");r.className="fr-result-hero",r.src=Q("hero-win.webp"),r.alt="";const l=document.createElement("div");l.className="r5-modal fr-panel",l.innerHTML=`
    <div class="fr-snowcap" aria-hidden="true"></div>
    <div class="fr-ribbon fr-ribbon-red fr-panel-ribbon">FLOOR CLEAR!</div>
  `;const h=document.createElement("div");h.className="fr-clear-stars";const c=[];for(let L=0;L<3;L++){const B=document.createElement("div");B.className="fr-star-slot";const W=document.createElement("img");W.src=Q("star-empty.webp"),W.alt="",B.appendChild(W),h.appendChild(B),c.push({el:B,img:W,earned:L<t.stars})}if(l.appendChild(h),t.sweep){const L=document.createElement("div");L.className="fr-sweep-tag",L.textContent="★ PERFECT SWEEP · +20,000",l.appendChild(L)}const d=document.createElement("div");d.className="fr-stat-pills";const f=t.timeMs!==void 0?Hd(t.timeMs):"—",p=t.bestChain!==void 0&&t.starChain!==void 0?`×${t.bestChain} / ${t.starChain}`:t.stats?.[1]?.[1]??"—",m=t.hearts!==void 0?`${t.hearts}/${t.maxHearts??3}`:"3/3";d.innerHTML=`
    <div class="fr-stat-pill">
      ${t.isNewBest?'<span class="fr-new-best">NEW BEST!</span>':`<span>${z.clock} TIME</span>`}
      <b>${f}</b>
    </div>
    <div class="fr-stat-pill"><span>${z.chain} BEST CHAIN</span><b>${p}</b></div>
    <div class="fr-stat-pill"><span>${z.heart} HEARTS</span><b>${m}</b></div>
  `,l.appendChild(d);const x=document.createElement("div");x.className="fr-score-plaque";const u=document.createElement("b");u.textContent=te()?t.score.toLocaleString("en-US"):"0";const g=document.createElement("span"),{totalStars:b}=nn(ct.getProgress("frost-roll").starsByStage);if(g.innerHTML=`${z.star} ${b}/${$e}`,x.append(u,g),l.appendChild(x),t.goalHint){const L=document.createElement("p");L.className="fr-hint-line",L.textContent=t.goalHint,l.appendChild(L)}const w=document.createElement("div");w.className="fr-btn-row";const y=!!t.isFinalFloor||!t.hasNext,A=document.createElement("button");A.type="button",A.id="r5-next-btn",A.className="fr-btn fr-btn-orange",A.innerHTML=y?`${z.trophy}<span>SEE THE ENDING</span>`:`<span>NEXT</span>${z.next}`,A.onclick=()=>{_.ui("tap"),y?e.onEnding():e.onNext()};const M=document.createElement("button");M.type="button",M.id="r5-retry-btn",M.className="fr-btn fr-btn-white",M.innerHTML=`${z.retry}<span>REPLAY</span>`,M.onclick=()=>{_.ui("tap"),e.onReplay()};const E=document.createElement("button");E.type="button",E.id="r5-stages-btn",E.className="fr-btn fr-btn-white",E.innerHTML=`${z.map}<span>MAP</span>`,E.onclick=()=>{_.ui("back"),e.onMap()},w.append(A,M,E),l.appendChild(w),o.append(r,l),i.appendChild(o),_.ui("win");const P=()=>{a||(a=!0,n.forEach(L=>window.clearTimeout(L)),cancelAnimationFrame(s),u.textContent=t.score.toLocaleString("en-US"),c.forEach(L=>{L.earned&&(L.img.src=Q("star-full.webp"))}))};if(l.addEventListener("click",L=>{L.target.closest("button")||P()}),te())P();else{const L=[300,700,1100],B=["star1","star2","star3"];c.forEach((q,$)=>{q.earned&&n.push(window.setTimeout(()=>{a||(q.img.src=Q("star-full.webp"),q.el.classList.add("is-stamp"),Fd(q.el),_.ui(B[$]))},L[$]))});const W=performance.now();let D=0;const X=q=>{if(a)return;const $=Math.min(1,(q-W)/800),yt=1-Math.pow(1-$,3);u.textContent=Math.round(t.score*yt).toLocaleString("en-US"),t.score>0&&q-D>=65&&$<1&&(D=q,_.ui("count")),$<1&&(s=requestAnimationFrame(X))};s=requestAnimationFrame(X)}return()=>{a=!0,n.forEach(L=>window.clearTimeout(L)),cancelAnimationFrame(s)}}function jd(i,t,e){const n=Math.max(t.score,ct.getProgress("frost-roll").highScore);i.innerHTML=`
    <div class="fr-snowcap" aria-hidden="true"></div>
    <div class="fr-ribbon fr-ribbon-red fr-panel-ribbon">OH NO!</div>
  `;const s=document.createElement("div");s.className="fr-over-body";const a=document.createElement("img");a.className="fr-over-hero",a.src=Q("hero-lose.webp"),a.alt="";const o=document.createElement("div");o.className="fr-over-info";const r=document.createElement("p");r.className="fr-over-tip",r.textContent=t.reason;const l=document.createElement("div");l.className="fr-stat-pills cols-2",l.innerHTML=`
    <div class="fr-stat-pill"><span>SCORE</span><b>${t.score.toLocaleString("en-US")}</b></div>
    <div class="fr-stat-pill"><span>${z.trophy} BEST</span><b>${n.toLocaleString("en-US")}</b></div>
  `,o.append(r,l),s.append(a,o),i.appendChild(s);const h=document.createElement("div");h.className="fr-btn-row";const c=document.createElement("button");c.type="button",c.id="r5-retry-btn",c.className="fr-btn fr-btn-orange",c.innerHTML=`${z.retry}<span>TRY AGAIN</span>`,c.onclick=()=>{_.ui("tap"),e.onRetry()};const d=document.createElement("button");return d.type="button",d.id="r5-stages-btn",d.className="fr-btn fr-btn-white",d.innerHTML=`${z.map}<span>MAP</span>`,d.onclick=()=>{_.ui("back"),e.onMap()},h.append(c,d),i.appendChild(h),_.ui("lose"),()=>{}}function Xd(i,t,e){const n=ct.getProgress("frost-roll"),{totalStars:s}=nn(n.starsByStage),a=Math.max(t,n.highScore);i.innerHTML="";const o=document.createElement("div");o.className="fr-ending";const r=document.createElement("picture");if(r.className="fr-bg-pic",r.innerHTML=`
    <source media="(orientation: portrait)" srcset="${Q("ending-port.webp")}">
    <img src="${Q("ending-land.webp")}" alt="" decoding="async">
  `,o.appendChild(r),!te()){const w=document.createElement("div");w.className="fr-confetti",w.setAttribute("aria-hidden","true");const y=["#ffd84f","#ff8a3c","#5bc0ff","#ff6b9d","#7ee8a2","#ffffff"];for(let A=0;A<52;A++){const M=document.createElement("span");M.className="fr-conf",M.style.left=A*29%100+"%",M.style.background=y[A%y.length],M.style.setProperty("--dur",3.4+A*11%30/10+"s"),M.style.setProperty("--del",-(A*17%45)/10+"s"),M.style.setProperty("--drift",(A%2?1:-1)*(20+A*7%40)+"px"),w.appendChild(M)}o.appendChild(w)}const l=document.createElement("div");l.className="fr-ending-panel",l.innerHTML='<div class="fr-snowcap" aria-hidden="true"></div><h1 class="fr-ending-title">THE CASTLE IS SAVED!</h1>';const h=document.createElement("div");h.className="fr-stat-pills cols-2";const c=document.createElement("div");c.className="fr-stat-pill",c.innerHTML=`<span>${z.trophy} SCORE</span><b>0</b>`;const d=document.createElement("div");d.className="fr-stat-pill",d.innerHTML=`<span>${z.star} STARS</span><b>0/${$e}</b>`,h.append(c,d),l.appendChild(h);const f=document.createElement("div");f.className="fr-btn-row";const p=document.createElement("button");p.type="button",p.id="r5-play-btn",p.className="fr-btn fr-btn-orange",p.innerHTML=`${z.play}<span>PLAY AGAIN</span>`,p.onclick=()=>{_.ui("tap"),e.onPlayAgain()};const m=document.createElement("button");m.type="button",m.id="r5-stages-btn",m.className="fr-btn fr-btn-white",m.innerHTML=`${z.map}<span>MAP</span>`,m.onclick=()=>{_.ui("back"),e.onMap()},f.append(p,m),l.appendChild(f);const x=document.createElement("p");x.className="fr-credits",x.textContent="Frost Roll · Retro5",l.appendChild(x),o.appendChild(l),i.appendChild(o),_.ui("ending");const u=c.querySelector("b"),g=d.querySelector("b");let b=0;if(te())u.textContent=a.toLocaleString("en-US"),g.textContent=`${s}/${$e}`;else{const w=performance.now(),y=A=>{const M=Math.min(1,(A-w)/900),E=1-Math.pow(1-M,3);u.textContent=Math.round(a*E).toLocaleString("en-US"),g.textContent=`${Math.round(s*E)}/${$e}`,M<1&&(b=requestAnimationFrame(y))};b=requestAnimationFrame(y)}return()=>cancelAnimationFrame(b)}const Wd=`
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
    width: max-content; max-width: 96%;
    max-height: 90px; transform: translate3d(-140vw, 0, 0); opacity: 0;
    will-change: transform, opacity;
  }
  .fr-floor-banner .fr-ribbon {
    flex-direction: column; gap: 1px; height: 88px; padding: 12px 66px 2px;
    max-width: 100%; text-align: center; white-space: normal; overflow-wrap: anywhere;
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
    .fr-floor-banner b { font-size: min(4vw, 17px); }
  }
  @media (max-width: 440px) {
    .fr-floor-banner { top: max(18%, calc(134px + env(safe-area-inset-top))); }
    .fr-floor-banner .fr-ribbon { padding-inline: 32px; border-image-width: 18px 32px 16px; }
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
`;function Ud(){dr("fr-ui-core",Wd)}const $d=`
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
    font-size: 12px; font-weight: 900; color: var(--fr-ink);
    max-width: min(100%, 78vw); white-space: normal; overflow-wrap: anywhere;
  }
  @keyframes frPlayPulse {
    from { transform: scale(1); }
    to { transform: scale(1.04); }
  }
  .fr-title-actions { display: flex; align-items: center; justify-content: center; gap: 18px; }
  .fr-title-actions .fr-round { width: 68px; height: 74px; }
  .fr-title-actions .fr-round .fr-ico { width: 30px; height: 30px; }

  @media (orientation: portrait) {
    .fr-title-logo-wrap { top: max(84px, 10%); }
    .fr-title-chips { gap: 4px; }
    .fr-title-chips .fr-chip { gap: 4px; padding: 4px 8px; font-size: 13px; }
    .fr-title-logo { width: min(76vw, 390px); max-height: 30vh; }
    .fr-title-cta { gap: 14px; margin-bottom: 12px; }
    .fr-play-cta { width: min(340px, 88vw); min-width: 0; min-height: 80px; padding-inline: 18px; }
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
    width: 100%; aspect-ratio: 3/2;
  }
  .fr-map-stage > picture img { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
  .fr-map-top {
    position: absolute; inset: 0 0 auto 0; z-index: 12; pointer-events: none;
    display: grid; grid-template-columns: 1fr auto 1fr; align-items: start; gap: 8px;
    padding: max(10px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) 0 max(12px, env(safe-area-inset-left));
  }
  .fr-map-top > * { pointer-events: auto; }
  .fr-map-nav { display: flex; align-items: center; gap: 6px; margin-top: -6px; }
  .fr-map-next .fr-ico { transform: translateY(2px) scaleX(-1); }
  .fr-map-nav button:disabled { opacity: .55; filter: grayscale(.7); cursor: default; transform: none; }
  .fr-map-top .fr-chip { justify-self: end; }
  .fr-map-title.fr-ribbon { min-width: 360px; flex-direction: column; gap: 4px; font-size: 23px; }
  .fr-map-title small { font-size: .65em; color: #ffe787; -webkit-text-stroke-width: 3px; }

  .fr-node {
    position: absolute; left: var(--land-x); top: var(--land-y); transform: translate(-50%, -50%);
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
  @media (orientation: portrait) {
    .fr-map-bar { display: none; }
    .fr-map-stage { width: max(100%, 66.6667vh); height: 100%; aspect-ratio: auto; }
    .fr-node { left: var(--port-x); top: var(--port-y); }
  }
  @media (max-width: 900px), (max-height: 460px) {
    .fr-node { width: 56px; height: 62px; }
    .fr-node-num { font-size: 20px; }
    .fr-node-stars img { width: 13px; height: 13px; }
    .fr-node.is-boss { width: 78px; height: 86px; }
    .fr-node.is-boss .fr-node-num { font-size: 22px; }
    .fr-node.is-boss .fr-node-stars img { width: 18px; height: 18px; }
    .fr-node-boss { width: 58px; height: 58px; bottom: 72%; }
    .fr-node-hero { width: 42px; height: 42px; }
    .fr-map-top .fr-round { width: 48px; height: 52px; }
    .fr-map-title.fr-ribbon { min-width: 264px; font-size: 17px; gap: 3px; }
  }
  @media (max-width: 600px) {
    .fr-map-top {
      grid-template-columns: auto 1fr auto; align-items: center; gap: 4px;
      padding: max(4px, env(safe-area-inset-top)) 6px 0;
    }
    .fr-map-top .fr-round { width: 46px; height: 50px; }
    .fr-map-top .fr-chip { flex-direction: column; gap: 0; padding: 2px 5px; font-size: 11px; border-width: 2px; }
    .fr-map-top .fr-chip img { width: 19px; height: 19px; }
    .fr-map-nav { gap: 4px; margin: 0; justify-content: center; }
    .fr-map-title.fr-ribbon {
      width: min(210px, 100%); min-width: 0; height: 56px; padding: 6px 4px 0;
      border-image-width: 12px 16px; font-size: clamp(12px, 3.4vw, 16px); -webkit-text-stroke-width: 3px;
    }
    .fr-map-title small { font-size: 11px; -webkit-text-stroke-width: 2px; }
    .fr-node-boss { width: 44px; height: 44px; }
    .fr-node-hero { width: 30px; height: 30px; }
  }

  /* ===== 2.5 PAUSE & SETTINGS ===== */
  .r5-modal h2.fr-pause-sub { margin: 2px 0 12px; font-size: 24px; font-weight: 900; color: var(--fr-ink); overflow-wrap: anywhere; }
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
    .r5-modal h2.fr-pause-sub { font-size: 17px; margin: 14px 0 6px; }
    .fr-goals { padding: 6px 10px; gap: 3px; margin-bottom: 6px; }
    .fr-goal { font-size: 12px; }
    .fr-goal img { width: 18px; height: 18px; }
    .fr-goal-box { flex-basis: 18px; width: 18px; height: 18px; }
    .fr-ctrl-card .fr-ctrl-row { padding-block: 0; }
    .fr-ctrl-grid { margin-bottom: 6px; gap: 6px; }
    .fr-ctrl-card { padding: 2px 8px; }
    .fr-controls-line { display: none; }
    .fr-settings-list { display: grid; grid-template-columns: 1fr 1fr; gap: 2px 12px; padding: 6px 10px; margin: 2px 0 8px; }
    .fr-btn-orange { min-height: 46px; font-size: 15px; }
    .fr-btn-white { min-height: 44px; font-size: 14px; }
  }

  /* Smallest phones: fit the pause panel at 360×640. */
  @media (orientation: portrait) and (max-height: 700px) {
    .r5-modal.fr-panel { padding: 34px 14px 10px; }
    .r5-modal h2.fr-pause-sub { font-size: 18px; margin: 4px 0 6px; }
    .fr-goals { padding: 6px 10px; gap: 3px; margin-bottom: 6px; }
    .fr-goal { font-size: 13px; }
    .fr-goal img { width: 18px; height: 18px; }
    .fr-ctrl-grid { gap: 6px; margin-bottom: 6px; }
    .fr-ctrl-card { padding: 0 10px; }
    .fr-controls-line { display: none; }
  }

  /* ===== 2.6 FLOOR CLEAR & 2.7 GAME OVER ===== */
  .fr-result-wrap {
    position: relative; display: flex; align-items: flex-end; justify-content: center; gap: 0;
    width: min(740px, 100%); max-height: 92vh;
  }
  .fr-result-hero {
    width: 176px; height: 176px; object-fit: contain; pointer-events: none; flex: none;
    margin-right: -22px; margin-bottom: 8px; z-index: 6;
    filter: drop-shadow(0 8px 14px rgba(30, 24, 60, .42));
  }
  .fr-clear-stars {
    display: flex; align-items: center; justify-content: center; gap: 12px;
    margin: 12px auto 10px; position: relative; z-index: 5;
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
    display: inline-flex; align-items: center; justify-content: center; gap: 12px;
    min-width: min(290px, 86%); max-width: 100%;
  }
  .fr-score-plaque span {
    display: inline-flex; align-items: center; gap: 3px;
    font-weight: 900; font-size: 16px; white-space: nowrap;
  }
  .fr-score-plaque b {
    font-size: 44px; font-weight: 900; line-height: 1.05;
    color: var(--fr-ink); font-variant-numeric: tabular-nums;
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
  .fr-stat-pill .fr-new-best { color: #b72b19; font-weight: 900; }
  .r5-modal p.fr-hint-line { margin: 4px 0 12px; font-size: 14px; font-weight: 800; color: #3f3a63; opacity: 1; overflow-wrap: anywhere; }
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
    .fr-result-hero { width: min(108px, 11vh); height: min(108px, 11vh); margin: 0 0 36px; }
    .fr-result-wrap .fr-panel { max-width: 100%; padding: 40px 14px 12px; }
    .fr-score-plaque { gap: 8px; padding: 8px 12px; }
    .fr-score-plaque span { font-size: 13px; }
    .fr-star-slot { width: 60px; height: 60px; }
    .fr-score-plaque b { font-size: min(7.8vw, 32px); }
    .fr-result-wrap .fr-stat-pill { padding: 6px 2px; }
    .fr-result-wrap .fr-stat-pill span { font-size: 10px; letter-spacing: 0; }
    .fr-stat-pill b { font-size: 17px; }
    .fr-over-body { flex-direction: column; text-align: center; gap: 8px; }
    .fr-over-hero { width: 100px; height: 100px; }
  }
  @media (orientation: landscape) and (max-height: 460px) {
    .fr-result-hero { width: 96px; height: 96px; margin-right: -18px; }
    .fr-star-slot { width: 48px; height: 48px; }
    .fr-clear-stars { margin: 26px auto 4px; }
    .fr-result-wrap .fr-stat-pills { margin: 4px 0; }
    .fr-result-wrap .fr-btn-row { margin-top: 4px; }
    .fr-score-plaque { margin: 0 auto; padding: 4px 16px; }
    .fr-score-plaque b { font-size: 24px; }
    .fr-stat-pill { padding: 4px 4px; }
    .fr-stat-pill b { font-size: 15px; }
    .r5-modal p.fr-hint-line { font-size: 12px; margin: 2px 0 6px; }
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
  .r5-modal .fr-ending-title {
    margin: -8px 0 12px; font-size: clamp(24px, 4.2vw, 36px); font-weight: 900;
    color: #ffd84f; -webkit-text-stroke: 5px var(--fr-ink); paint-order: stroke fill;
    letter-spacing: .02em;
  }
  @media (orientation: landscape) and (max-height: 460px) {
    .fr-ending { padding-bottom: 6px; }
    .fr-ending-panel { padding: 24px 16px 8px; }
    .r5-modal .fr-ending-title { font-size: 19px; margin: 0 0 4px; -webkit-text-stroke: 4px var(--fr-ink); }
    .fr-ending-panel .fr-stat-pills { margin: 2px 0 4px; gap: 6px; }
    .fr-ending-panel .fr-stat-pill { padding: 3px 6px; }
    .fr-ending-panel .fr-stat-pill b { font-size: 16px; }
    .fr-ending-panel .fr-btn-row { margin-top: 4px; }
    .fr-ending-panel .fr-credits { margin-top: 4px; font-size: 11px; }
  }
`;function Yd(){dr("fr-ui-screens",$d)}function Kd(i){const t=document.createElement("div");if(t.className="fr-flakes",t.setAttribute("aria-hidden","true"),te())return t;for(let e=0;e<i;e++){const n=document.createElement("span");n.className="fr-flake";const s=4+e*7%7;n.style.width=s+"px",n.style.height=s+"px",n.style.left=e*37%100+"%",n.style.setProperty("--dur",5.2+e*13%48/10+"s"),n.style.setProperty("--del",-(e*19%70)/10+"s"),n.style.setProperty("--drift",(e%2?1:-1)*(14+e*11%28)+"px"),t.appendChild(n)}return t}function Vd(i,t){const e=ct.getProgress("frost-roll"),{next:n,complete:s,totalStars:a}=nn(e.starsByStage),o=Tt[n],r=s?"REPLAY":n>0?"CONTINUE":"PLAY";i.innerHTML="";const l=document.createElement("div");l.className="fr-title";const h=document.createElement("picture");h.className="fr-bg-pic",h.innerHTML=`
    <source media="(orientation: portrait)" srcset="${Q("title-port.webp")}">
    <img src="${Q("title-land.webp")}" alt="" decoding="async">
  `,l.appendChild(h),l.appendChild(Kd(36));const c=document.createElement("div");c.className="fr-title-top";const d=document.createElement("div");d.className="fr-title-chips";const f=document.createElement("div");if(f.className="fr-chip",f.innerHTML=`<img src="${Q("star-full.webp")}" alt=""><span>${a}/${$e}</span>`,d.appendChild(f),e.highScore>0){const E=document.createElement("div");E.className="fr-chip",E.innerHTML=`${z.trophy}<span>${e.highScore.toLocaleString("en-US")}</span>`,d.appendChild(E)}const p=document.createElement("button");p.type="button",p.className="fr-round";const m=()=>{const E=lt.isMuted();p.innerHTML=E?z.mute:z.sound,p.setAttribute("aria-label",E?"Unmute audio":"Mute audio")};m(),p.onclick=()=>{lt.unlock(),lt.toggleMute(),m(),t.onMuteSync(),_.ui("toggle")},c.append(d,p),l.appendChild(c);const x=document.createElement("div");x.className="fr-title-logo-wrap",x.innerHTML=`
    <picture>
      <source media="(orientation: portrait)" srcset="${Q("logo-stack.webp")}">
      <img class="fr-title-logo" src="${Q("logo.webp")}" alt="Frost Roll">
    </picture>
  `,l.appendChild(x);const u=document.createElement("div");u.className="fr-title-cta";const g=document.createElement("button");g.type="button",g.id="r5-play-btn",g.className="fr-btn fr-btn-orange fr-play-cta",g.innerHTML=`
    <span class="fr-play-main">${z.play}<span>${r}</span></span>
    <span class="fr-play-sub">Floor ${o.id} · ${o.name}</span>
  `,g.onclick=()=>{_.ui("tap"),t.onPlay(n)};const b=document.createElement("div");b.className="fr-title-actions";const w=document.createElement("button");w.type="button",w.className="fr-round fr-map-btn",w.setAttribute("aria-label","World Map"),w.title="World Map (M)",w.innerHTML=z.map,w.onclick=()=>{_.ui("open"),t.onMap()};const y=document.createElement("button");y.type="button",y.className="fr-round fr-how",y.setAttribute("aria-label","How to play"),y.title="How to play (H)",y.innerHTML=z.question,y.onclick=()=>{_.ui("tap"),t.onHow()};const A=document.createElement("button");A.type="button",A.className="fr-round fr-settings-btn",A.setAttribute("aria-label","Settings"),A.title="Settings (S)",A.innerHTML=z.gear,A.onclick=()=>{_.ui("open"),t.onSettings()},b.append(w,y,A),u.append(g,b),l.appendChild(u),i.appendChild(l),_.menu("title");const M=E=>{E.repeat||E.metaKey||E.ctrlKey||E.altKey||l.isConnected&&(E.code==="Enter"?(E.preventDefault(),g.click()):E.code==="KeyM"?(E.preventDefault(),w.click()):E.code==="KeyH"?(E.preventDefault(),y.click()):E.code==="KeyS"&&(E.preventDefault(),A.click()))};return window.addEventListener("keydown",M),()=>window.removeEventListener("keydown",M)}let le=null,Pn=0;function qd(){return le&&le.isConnected||(le=document.createElement("div"),le.className="fr-wipe",le.innerHTML='<div class="fr-wipe-disc"></div>',document.body.appendChild(le)),le}function Gt(i){if(window.clearTimeout(Pn),te()){i();return}const t=qd();t.className="fr-wipe",t.offsetWidth,t.classList.add("is-closing"),Pn=window.setTimeout(()=>{i(),t.className="fr-wipe is-opening",Pn=window.setTimeout(()=>{t.className="fr-wipe"},260)},220)}let ri=null,zr=0,Br=0;function Hi(){window.clearTimeout(zr),window.clearTimeout(Br),ri?.remove(),ri=null}function Jd(i,t){if(Hi(),t.id<=0||t.boss)return;const e=document.createElement("div");e.className="fr-floor-banner",e.setAttribute("role","status"),e.innerHTML=`<div class="fr-ribbon fr-ribbon-blue"><small>FLOOR ${t.id}</small><b>${t.name}</b></div>`,i.appendChild(e),ri=e,_.ui("banner"),e.offsetWidth,e.classList.add("is-in"),zr=window.setTimeout(()=>{e.classList.remove("is-in"),e.classList.add("is-out"),Br=window.setTimeout(()=>{e.remove(),ri===e&&(ri=null)},220)},960)}const qa=[[7.2,55.3],[15.5,50.8],[24.2,53.7],[32.9,60.4],[43,64],[52.4,60.4],[60.2,53.5],[68.2,51.8],[77.5,59.1],[89.3,57.6]],Ja=[[29.3,92.6],[57.1,87.6],[75.2,83.5],[23.9,68],[46.9,61.5],[77.1,58.1],[33.2,46.7],[67.4,36.5],[32.2,26.4],[64.9,20.3]],Za=i=>(i/1e3).toFixed(2)+"s";function Zd(i,t){const e=ct.getProgress("frost-roll"),{next:n,world:s,totalStars:a}=nn(e.starsByStage);let o=s;i.innerHTML="";const r=document.createElement("div");r.className="fr-map";const l=document.createElement("div");l.className="fr-map-top";const h=document.createElement("button");h.type="button",h.className="fr-round is-gold fr-map-back",h.setAttribute("aria-label","Back to Title"),h.innerHTML=z.home,h.onclick=()=>{_.ui("back"),t.onBack()};const c=document.createElement("nav");c.className="fr-map-nav",c.setAttribute("aria-label","World Map");const d=P=>{const L=document.createElement("button");return L.type="button",L.className="fr-round "+(P<0?"fr-map-prev":"fr-map-next"),L.setAttribute("aria-label",P<0?"Previous world":"Next world"),L.innerHTML=z.back,L.onclick=()=>{_.ui("tap"),M(o+P)},L},f=d(-1),p=d(1),m=document.createElement("div");m.className="fr-map-title fr-ribbon fr-ribbon-blue",m.setAttribute("aria-live","polite"),m.setAttribute("aria-atomic","true"),c.append(f,m,p);const x=document.createElement("div");x.className="fr-chip",x.innerHTML=`<img src="${Q("star-full.webp")}" alt=""><span>${a}/${$e}</span>`,l.append(h,c,x),r.appendChild(l);const u=document.createElement("div");u.className="fr-map-stage";const g=document.createElement("picture");g.innerHTML=`
    <source media="(orientation: portrait)" srcset="${Q("map-port.webp")}">
    <img src="${Q("map-land.webp")}" alt="" decoding="async">
  `;const b=document.createElement("div");b.className="fr-map-bar";const w=P=>{const L=Tt[P],B=e.bestTimesMs[P],W=e.starsByStage[P]||0;b.innerHTML=`<b>Floor ${L.id}</b> · ${L.name}${B?" · Best "+Za(B):""} · ${"★".repeat(W)}${"☆".repeat(3-W)}`},y=te(),A=(P,L)=>{const B=Tt[P],W=e.starsByStage[P]||0,D=e.bestTimesMs[P],X=!!B.boss,q=P===n,$=document.createElement("button");$.type="button",$.dataset.stage=String(P),$.style.setProperty("--land-x",qa[L][0]+"%"),$.style.setProperty("--land-y",qa[L][1]+"%"),$.style.setProperty("--port-x",Ja[L][0]+"%"),$.style.setProperty("--port-y",Ja[L][1]+"%"),$.className=`fr-node${X?" is-boss":""}${W>0?" is-cleared":""}${q?" fr-next":""}`;const yt=`Floor ${B.id}: ${B.name}${D?" · Best "+Za(D):""} · ${W} of 3 stars`;if($.title=yt,$.setAttribute("aria-label",yt),q){const H=document.createElement("span");H.className="fr-node-ring",$.appendChild(H)}if(X){const H=document.createElement("img");H.className="fr-node-boss",H.src=Q(B.boss.kind==="yeti"?"boss-yeti.webp":"boss-dragon.webp"),H.alt="",$.appendChild(H)}if(q&&!X){const H=document.createElement("img");H.className="fr-node-hero",H.src=Q("hero-win.webp"),H.alt="",$.appendChild(H)}const J=document.createElement("span");J.className="fr-node-face",J.style.setProperty("--stagger",y?"0ms":`${L*40}ms`);const tt=document.createElement("span");tt.className="fr-node-num",tt.textContent=String(B.id);const C=document.createElement("span");C.className="fr-node-stars";for(let H=0;H<3;H++){const pt=document.createElement("img");pt.src=Q(H<W?"star-full.webp":"star-empty.webp"),pt.alt="",C.appendChild(pt)}return J.append(tt,C),$.appendChild(J),$.onmouseenter=()=>w(P),$.onfocus=()=>w(P),$.onclick=()=>{_.ui("tap"),t.onSelect(P)},$};function M(P){o=P;const L=o*Oi,B=L+Oi;m.innerHTML=`<small>WORLD ${o+1} · ${L+1}–${B}</small><span>${Hs[o].name}</span>`,f.disabled=o===0,p.disabled=o===Hs.length-1;const W=Array.from({length:Oi},(D,X)=>A(L+X,X));u.replaceChildren(g,...W),w(n>=L&&n<B?n:L)}M(o),r.append(u,b),i.appendChild(r),_.menu("map");const E=P=>{if(P.repeat||P.metaKey||P.ctrlKey||P.altKey||!r.isConnected)return;const L=P.key||P.code;L==="Escape"&&(P.preventDefault(),h.click()),(L==="ArrowLeft"||L==="ArrowRight")&&(P.preventDefault(),(L==="ArrowLeft"?f:p).click())};return window.addEventListener("keydown",E),()=>window.removeEventListener("keydown",E)}const Qa=i=>(i/1e3).toFixed(2)+" s";class Qd extends Bd{constructor(t){super(t),this.options=t,rc(),Ud(),Yd(),this.styleTopbar()}onTutorial=()=>{};onLeaveFloor=()=>{};cleanup=null;lastSim=null;lastScore=0;get backdrop(){return this.stageWrap.querySelector(".r5-modal-backdrop")}get modal(){return this.stageWrap.querySelector(".r5-modal")}styleTopbar(){const t=this.appEl.querySelector(".r5-topbar a.r5-icon-btn");t&&(t.innerHTML=`${z.home}<span>Hub</span>`);const e=this.appEl.querySelector('.r5-topbar [aria-label="Toggle audio"]');if(e){e.classList.add("is-round-top");const s=()=>{e.innerHTML=lt.isMuted()?z.mute:z.sound};s();const a=e.onclick;e.onclick=o=>{a?.call(e,o),s()}}const n=this.appEl.querySelector('.r5-topbar [aria-label="Pause"]');n&&(n.classList.add("is-round-top"),n.innerHTML=z.pause)}syncMuteTopbar(){const t=this.appEl.querySelector('.r5-topbar [aria-label="Toggle audio"]');t&&(t.innerHTML=lt.isMuted()?z.mute:z.sound)}setAutoThrow(t){ct.setAutoAction("frost-roll",t);const e=this.appEl.querySelector(".r5-topbar .r5-bar-group:last-child button:first-child");e&&this.options.autoActionLabel&&(e.classList.toggle("is-on",t),e.textContent=`${this.options.autoActionLabel}: ${t?"ON":"OFF"}`),this.options.onAutoActionToggle?.(t)}clearActive(){this.cleanup?.(),this.cleanup=null}openModal(t){this.clearActive(),this.appEl.classList.toggle("fr-modal-full",t==="full"),this.backdrop.classList.toggle("fr-full-bg",t==="full"),this.modal.className=t==="full"?"r5-modal fr-full":t==="result"?"r5-modal fr-result-shell":"r5-modal fr-panel fr-panel-scroll",this.backdrop.classList.remove("is-hidden")}hideModal(){this.clearActive(),this.appEl.classList.remove("fr-modal-full"),this.backdrop.classList.remove("fr-full-bg"),super.hideModal()}showTitleScreen(){Hi(),this.openModal("full"),this.cleanup=Vd(this.modal,{onPlay:t=>Gt(()=>{this.hideModal(),this.options.onStartStage(t)}),onMap:()=>Gt(()=>this.showWorldMap()),onHow:()=>Gt(()=>{this.hideModal(),this.onTutorial()}),onSettings:()=>this.showSettingsModal(),onMuteSync:()=>this.syncMuteTopbar()})}showWorldMap(){Hi(),this.openModal("full"),this.cleanup=Zd(this.modal,{onSelect:t=>Gt(()=>{this.hideModal(),this.options.onStartStage(t)}),onBack:()=>Gt(()=>this.showTitleScreen())})}showSettingsModal(){this.clearActive(),this.appEl.classList.add("fr-modal-full"),this.backdrop.classList.remove("fr-full-bg"),this.modal.className="r5-modal fr-panel fr-panel-scroll",this.backdrop.classList.remove("is-hidden"),this.cleanup=Dd(this.modal,{onClose:()=>this.showTitleScreen(),onPractice:()=>Gt(()=>{this.hideModal(),this.onTutorial()}),onAutoToggle:t=>this.setAutoThrow(t)})}showPauseModal(){this.openModal("panel"),this.cleanup=Od(this.modal,this.lastSim,{onResume:()=>{this.hideModal(),this.options.onPauseToggle(!1)},onRestart:()=>{this.hideModal(),this.options.onPauseToggle(!1),this.options.onRetry()},onMap:()=>{this.onLeaveFloor(),this.showWorldMap()},onAutoToggle:t=>this.setAutoThrow(t)})}pauseFloor(t){this.lastSim=t,this.showPauseModal()}showWinModal(t){this.lastScore=t.score,this.openModal("result"),this.cleanup=Gd(this.modal,t,{onNext:()=>{this.hideModal(),this.options.onNext()},onEnding:()=>Gt(()=>this.showEndingScreen(this.lastScore)),onReplay:()=>{this.hideModal(),this.options.onRetry()},onMap:()=>Gt(()=>this.showWorldMap())})}showLoseModal(t){this.openModal("panel"),this.cleanup=jd(this.modal,t,{onRetry:()=>{this.hideModal(),this.options.onRetry()},onMap:()=>Gt(()=>this.showWorldMap())})}showEndingScreen(t){Hi(),this.openModal("full"),this.cleanup=Xd(this.modal,t,{onPlayAgain:()=>Gt(()=>{this.hideModal(),this.options.onStartStage(0)}),onMap:()=>Gt(()=>this.showWorldMap())})}showFloorBanner(t){Jd(this.stageWrap,t)}}function tf(i,t,e){const n=i.result(),s=i.stageIndex<Tt.length-1,a=Math.round(i.time*1e3),o=!!t&&a<t,r=Qa(a)+(o?"  ·  New best!":t?"  ·  Best "+Qa(t):"  ·  First clear!"),l=n.noHit?n.stars===2?"Chain "+n.starChain+" critters without losing a heart for three stars.":s?"All three stars! Next up, "+Tt[i.stageIndex+1].name+".":"All three stars on the final floor!":"Keep every heart for a second star.";return{title:s?i.stage.name+" cleared!":"Clockwork Dragon defeated!",subtitle:(e?`Perfect sweep  ·  +20,000
`:"")+r+`
`+l,score:i.score,stars:n.stars,stats:[["SCORE",i.score.toLocaleString("en-US")],["BEST CHAIN","×"+n.bestChain+" / "+n.starChain],["STARS","★".repeat(n.stars)+"☆".repeat(3-n.stars)]],hasNext:s,timeMs:a,isNewBest:o,bestChain:n.bestChain,starChain:n.starChain,hearts:i.player.lives,maxHearts:Math.max(3,i.player.lives),goalHint:l,sweep:e,isFinalFloor:!s}}const ef=`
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
    transition: opacity .15s; overflow-wrap: anywhere;
  }
  .r5-banner-toast.is-hidden { transform: translateX(-50%); opacity: 0; }
  #fr-loading.fr-crossing { background: linear-gradient(#c0cced, var(--tint)); }
  #fr-loading.fr-crossing section { animation: frWait .16s ease .42s backwards; overflow-wrap: anywhere; }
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
`;class nf extends oc{constructor(t){super(t,ef),document.documentElement.style.setProperty("--fr-cover",`url(${new URL(`${di}cover.webp`,document.baseURI).href})`)}}const K=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),S=(i,t,e)=>i+(t-i)*e,xt=(i,t)=>-Math.expm1(-t*i);function v(i,t=0,e=1){const n=K((i-t)/(e-t));return n*n*(3-2*n)}class li{value=0;velocity=0;reset(t=0){this.value=t,this.velocity=0}step(t,e,n,s){if(!t)return this.value;const a=this.value-e,o=this.velocity,r=Math.exp(-n*t),l=r*Math.cos(s*t),h=r*Math.sin(s*t)/s;return this.velocity=o*l-(n*o+(s*s+n*n)*a)*h,this.value=e+a*l+(o+n*a)*h}}const to={x:0,y:0},eo={x:0,y:0};function sf(i,t,e,n,s=1){if(i.practice)return"";const a=i.player;if(a.state==="ride")return t?"Tap Jump to hop off":"Press Space to hop off";if(a.state!=="normal")return"";if(e)return i.input.actionAHeld?t?"Lift your thumb, then tap to kick":"Let go, then press J or click to kick":i.input.down?t?"Tap High to launch up":"J or click to launch high":i.stageIndex>0?t?"Kick to roll   ·   ↓ + Kick to launch high":"J or click to roll   ·   ↓ + J to launch high":t?"Tap Kick to send it rolling":"Tap J or click to kick";if(i.stageIndex!==0)return"";let o=null,r=1/0,l=!1;for(const h of i.enemies){if(h.state==="active"&&(l=!0),h.state!=="ball")continue;const c=Math.abs(h.x-a.x)+Math.abs(h.y-a.y);c<r&&(o=h,r=c)}if(o){if(o.y>a.y+1.2)return"Jump to reach the ball";if(o.y<a.y-1.4)return t?"↓ + Jump to drop through":"↓ + Space to drop through";let h=o.x>a.x;return n?.portrait&&(n.project(S(a.px,a.x,s),S(a.py,a.y,s),.35,to),n.project(S(o.px,o.x,s),S(o.py,o.y,s),.35,eo),h=eo.x>to.x),h?"Move right to the ball  →":"←  Move left to the ball"}return l?i.bestChain===0?i.autoFrost?"Face a critter to throw snow automatically":t?"Hold Snow for three hits":"Hold J or the mouse for three snow hits":a.y<-4&&i.time<18?t?"Jump under a ledge to climb":"← → Move   ·   Space or ↑ under a ledge to climb":"":""}class af{touch=matchMedia("(max-width: 900px), (pointer: coarse)");action;banner;hint;intro="";last="";label="SNOW";keys=!1;constructor(t){this.action=t.querySelector(".r5-tbtn-a"),this.banner=t.querySelector(".r5-banner-toast"),this.hint=t.querySelector(".r5-controls-hint"),this.hint.classList.add("is-off")}start(t){this.intro=t.stage.name+"  ·  "+t.stage.subtitle,this.frame(t)}frame(t,e,n=1){const s=t.player.state==="normal"?us(t,t.player):null,a=s?t.input.down?"HIGH":"KICK":"SNOW";a!==this.label&&(this.action.textContent=this.label=a,this.action.setAttribute("aria-label",a),this.action.classList.toggle("fr-ready",!!s));const r=sf(t,this.touch.matches,s,e,n)||(t.stageIndex>0&&t.time<3.4?this.intro:""),l=!r&&!t.practice&&t.time<8&&t.time>3.4;l!==this.keys&&(this.keys=l,this.hint.classList.toggle("is-off",!l)),r!==this.last&&(this.banner.textContent=this.last=r,this.banner.classList.toggle("is-hidden",!r))}}function of(i,t){const e=t.x-i.x,n=Math.max(0,-Math.sign(e)*t.vx);if(i.state==="ball")return i.frostT<1.5&&Math.abs(e)<4+n*1.5;if(i.act==="windup"||i.act==="attack"||i.fuse>=0)return!0;const s=Math.max(0,Math.sign(e)*i.vx);return Math.abs(e)<1.4+(s+Math.max(2.5,n))*1.5&&Math.abs(t.y-i.y)<1.7}function Or(i,t){const e=document.createElement("b");return e.className="fr-pointer"+(t?" right":"")+(i?" hot":""),e.textContent=i?"!":"•",e.setAttribute("aria-hidden","true"),e}class rf{constructor(t,e){this.screen=e;for(let n=0;n<this.lanes*4;n++){const s=Or(n%4>=2,n%2===1);s.style.opacity="0",t.append(s),this.pool.push({el:s,dx:0,x:-1,y:-1,used:!1})}}pool=[];point={x:0,y:0};count=new Uint8Array(4);lanes=12;place(t,e,n){const{screen:s,point:a,count:o,pool:r}=this;if(s.project(t,e,.35,a),a.x>=6&&a.x<=s.width-6)return;const l=a.x>6?1:0,h=l+(n?2:0);if(o[h]>=this.lanes)return;const c=Math.round(Math.max(s.edgeTop,Math.min(s.edgeBottom,a.y)));let d=14;for(let m=l;m<r.length;m+=2){const x=r[m];x.used&&Math.abs(x.y-c)<21&&(d=Math.max(d,x.x+21))}const f=r[h+4*o[h]++];f.x<0&&(f.el.style.opacity="1"),f.used=!0;const p=l?s.width-d:d;(f.x!==d||f.y!==c||f.dx!==p)&&(f.el.style.transform="translate("+p+"px,"+c+"px)",f.dx=p,f.x=d,f.y=c)}frame(t,e){if(!(!this.screen.portrait&&!this.count.some(Boolean))){this.count.fill(0);for(const n of this.pool)n.used=!1;if(this.screen.portrait){for(const a of t.shots)a.alive&&a.kind!=="snow"&&this.place(S(a.px,a.x,e),S(a.py,a.y,e)+a.h/2,!0);for(const a of t.hazards)a.alive&&this.place(S(a.px,a.x,e),a.y+.5,!0);const n=t.boss;(n?.act==="leap_windup"||n?.act==="leap")&&this.place(n.aimX,-5,!0);const s=t.wraith;s.active&&this.place(S(s.px,s.x,e),S(s.py,s.y,e)+.6,!0);for(let a=1;a>=0;a--)for(const o of t.enemies){if(o.state!=="active"&&o.state!=="ball")continue;const r=of(o,t.player);r===!!a&&this.place(S(o.px,o.x,e),S(o.py,o.y,e)+o.h/2,r)}}for(const n of this.pool)!n.used&&n.x>=0&&(n.el.style.opacity="0",n.x=-1)}}}const lf=["","gold","hot","mint","ice"];function cf(i){const t=document.createElement("div");t.className="fr-rehearsal",t.setAttribute("aria-hidden","true");const e=l=>{const h=i.querySelector(l)?.cloneNode(!0);return h&&t.append(h),h},n=e(".r5-extra-hud");for(const l of n?.querySelectorAll(".fr-boss, .fr-chain, .fr-potion")??[])l.classList.add("is-on");for(const l of n?.querySelectorAll(".fr-potion")??[])l.style.setProperty("--t","65%");n?.querySelector(".fr-potion")?.classList.add("is-low"),n?.querySelector(".fr-chain")?.classList.add("is-hit");const s=n?.querySelector(".fr-boss b");s&&(s.textContent=`CLOCKWORK DRAGON
SNOW 3/5`),n?.querySelector(".fr-hearts img")?.classList.add("is-gone");const a=e(".r5-banner-toast");a&&(a.textContent=`Courtyard Gates
Pack them, kick them`),a?.classList.remove("is-hidden");const o=e(".r5-controls-hint");o?.classList.remove("is-off");const r=document.createElement("div");r.className="fr-pops",lf.forEach((l,h)=>{const c=document.createElement("b");c.className=l,c.textContent="0123456789 x+-!",c.style.fontSize=`${20+h*7}px`,c.style.transform=`translate(${20+h*9}px, ${90+h*60}px) scale(${.8+h*.1})`,r.append(c)});for(let l=0;l<4;l++){const h=Or(l>=2,!!(l%2));h.style.transform="translate(25px, "+(60+l*30)+"px)",r.append(h)}t.append(r),i.append(t),window.setTimeout(()=>{a?.classList.add("is-hidden"),o?.classList.add("is-off"),n?.querySelector(".fr-chain")?.classList.remove("is-on"),n?.querySelector(".fr-chain")?.classList.add("fr-record","fr-met"),n?.querySelector(".fr-boss")?.classList.add("is-open");for(const l of n?.querySelectorAll(".fr-boss u, .fr-boss s")??[])l.style.transform="scaleX(.7)";for(const l of n?.querySelectorAll(".fr-hearts img")??[])l.classList.toggle("is-gone");for(const l of r.children)l.style.opacity="0.5"},450),window.setTimeout(()=>t.remove(),1300)}function io(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const _n={moveX:0,down:!1,jumpPressed:!1,jumpHeld:!1,actionAPressed:!1,actionAHeld:!1},hf=5;class df{constructor(t=0,e=1){this.seed=e,this.load(t,{score:0,lives:3,potions:[0,0,0]})}stage=Tt[0];stageIndex=0;practice=!1;time=0;autoFrost=!1;input=_n;player=ca(0,3);enemies=[];shots=[];loot=[];hazards=[];boss=null;wraith={active:!1,x:0,y:0,px:0,py:0};chains=[];score=0;bestChain=0;livesLost=0;loseReason="";state="playing";events=[];spare=[];rng=io(1);ids=1;endT=0;attempt=0;checkpoint={score:0,lives:3,potions:[0,0,0]};startPractice(){this.attempt=0,this.load(0,{score:0,lives:3,potions:[0,0,0]},sc)}startRun(t){this.attempt=0,this.load(t,{score:0,lives:3,potions:[0,0,0]})}nextStage(){const t=this.player;this.attempt=0,this.load(this.stageIndex+1,{score:this.score,lives:Math.max(3,t.lives),potions:[t.speedT,t.powerT,t.rangeT]})}retry(){if(this.practice)return this.startPractice();this.attempt++,this.load(this.stageIndex,this.checkpoint)}random(){return this.rng()}newId(){return this.ids++}emit(t,e,n,s){this.events.push({type:t,x:e,y:n,...s})}drain(){const t=this.events;return this.events=this.spare,this.events.length=0,this.spare=t,t}result(){const t=ps(this.stage),e=this.livesLost===0;return{stars:e?this.bestChain>=t?3:2:1,noHit:e,bestChain:this.bestChain,starChain:t}}step(t,e){if(this.state!=="playing")return;this.time+=t,this.input=this.endT>0&&this.player.state==="dead"?_n:e,ah(this,t),Ad(this,t);const n=!this.practice&&!this.boss&&this.finishRolls();U0(this,t),O0(this,t),wh(this,t),Hc(this,t),!this.practice&&(n||Fc(this,t),this.checkEnd(t))}load(t,e,n){this.checkpoint={...e,potions:[...e.potions]},this.stageIndex=(t%Tt.length+Tt.length)%Tt.length,this.stage=n??Tt[this.stageIndex],this.practice=!!n,this.rng=io(this.seed*7919+this.stageIndex*104729+this.attempt*15485863),this.ids=1,this.time=0,this.input=_n,this.endT=0,this.score=e.score,this.bestChain=0,this.livesLost=0,this.loseReason="",this.state="playing",this.enemies=[],this.shots=[],this.loot=[],this.hazards=[],this.chains=[],this.events.length=0,this.wraith={active:!1,x:0,y:0,px:0,py:0},this.player=ca(this.stage.startX??0,this.stage.boss?Math.max(hf,e.lives):e.lives),[this.player.speedT,this.player.powerT,this.player.rangeT]=e.potions,this.boss=this.stage.boss?B0(this.stage.boss):null;for(const s of this.stage.spawns){const a=en(this,s.kind,s.x,s.y,s.facing??1,!1);s.wait&&(a.act="recover",a.actLen=a.actT=s.wait)}}finishRolls(){for(const t of this.enemies)if(t.state==="active"||t.state==="ball")return!1;this.wraith.active=!1;for(const t of this.shots)t.kind!=="snow"&&(t.alive=!1);for(const t of this.enemies)t.state==="rolling"&&(t.rollT=Math.min(t.rollT,T.finishRoll));return!0}checkEnd(t){const e=this.player;if(e.state==="dead"){this.endT+=t,this.endT>=.9&&(this.state="lose",this.emit("game_over",e.x,e.y,{label:this.loseReason}));return}const n=(this.boss?.alive??!1)||this.enemies.some(s=>s.state!=="dead");this.endT=n?0:this.endT+t,this.endT>=(this.boss?1.6:T.clearDelay)&&(this.state="clear",this.emit("stage_clear",e.x,e.y,{value:this.score}))}}const no=new URLSearchParams(globalThis.location?.search??""),so=globalThis.matchMedia?.("(pointer: coarse)").matches??!1,ao=(i,t)=>no.has(i)?no.get(i)!=="0":t,ff=[-.45,1,.75],Bt={sun:16774108,sunPower:1.1,sky:13162228,skyPower:.5,bounce:10129308,bouncePower:.38},pf=1511695,kt={touch:so,lite:ao("lite",so),shadows:ao("shadow",!0)},uf={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},mf={NORMAL:"normal",COLOR_0:"aColor",_MAT:"aMat",_SMOOTH:"aSmooth",_PIVOT:"aPivot"};function gf(i){const t=new DataView(i);if(t.getUint32(0,!0)!==1179937895)throw new Error("not a GLB file");const e=t.getUint32(12,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,20,e))),s=20+e+8,a=r=>{const l=n.accessors[r],h=n.bufferViews[l.bufferView],c=uf[l.componentType],d=h.byteStride?h.byteStride/c.BYTES_PER_ELEMENT:xf[l.type];return{array:new c(i,s+(h.byteOffset??0)+(l.byteOffset??0),l.count*d),size:d,normalized:!!l.normalized}},o={};for(const r of n.nodes){const l=n.meshes[r.mesh],{attributes:h,indices:c}=l.primitives[0],d=new Ye,f=a(h.POSITION),p=r.scale?.[0]??1,m=new Float32Array(f.array.length/f.size*3);for(let x=0,u=0;x<f.array.length;x+=f.size,u+=3)m[u]=f.array[x]*p,m[u+1]=f.array[x+1]*p,m[u+2]=f.array[x+2]*p;d.setAttribute("position",new ue(m,3));for(const[x,u]of Object.entries(mf)){const g=a(h[x]);d.setAttribute(u,new ue(g.array,g.size,g.normalized))}d.setIndex(new ue(a(c).array,1)),d.userData=l.extras??{},d.computeBoundingSphere(),o[l.name]=d}return o}Ps.tonemapping_pars_fragment=Ps.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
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
  }`);const ci=kt.touch?4:8,De=i=>new cs(i),Et={uTime:{value:0},uNoise:{value:null},uSunDir:{value:new Un(...ff).normalize()},uSunColor:{value:De(Bt.sun).multiplyScalar(Bt.sunPower)},uSky:{value:De(Bt.sky).multiplyScalar(Bt.skyPower)},uBounce:{value:De(Bt.bounce).multiplyScalar(Bt.bouncePower)},uInkWidth:{value:.03},uCloud:{value:0},uMirrorLow:{value:De(3818070)},uMirrorMid:{value:De(15986922)},uMirrorHigh:{value:De(6262736)},uPoolPos:{value:Array.from({length:ci},()=>new Xo(0,-1e4,0,1))},uPoolCol:{value:Array.from({length:ci},()=>new Un)}};function wf({sun:i=Bt.sun,sunPower:t=Bt.sunPower,sky:e=Bt.sky,skyPower:n=Bt.skyPower,bounce:s=Bt.bounce,bouncePower:a=Bt.bouncePower,dir:o,mirror:r}={}){o&&Et.uSunDir.value.set(...o).normalize(),r&&["uMirrorLow","uMirrorMid","uMirrorHigh"].forEach((l,h)=>Et[l].value.set(r[h])),Et.uSunColor.value.set(i).multiplyScalar(t),Et.uSky.value.set(e).multiplyScalar(n),Et.uBounce.value.set(s).multiplyScalar(a)}function oo(i,t){Et.uInkWidth.value=i*t}function yf(i){i.toneMapping=rl,i.toneMappingExposure=1,i.shadowMap.enabled=kt.shadows,i.shadowMap.type=ll,i.info.autoReset=!1}const Dr=`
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
  uniform vec4 uPoolPos[${ci}];
  uniform vec3 uPoolCol[${ci}];

  /** Moving lights at p for a surface facing n. */
  vec3 poolLight(vec3 p, vec3 n) {
    vec3 sum = vec3(0.0);
    for (int i = 0; i < ${ci}; i++) {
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
`,bf=`
  #include <common>
  #include <shadowmap_pars_vertex>
  void projectShadow(vec4 worldPosition, vec3 worldNormal) {
    vec3 transformedNormal = (viewMatrix * vec4(worldNormal, 0.0)).xyz;
    #include <shadowmap_vertex>
  }
`,kf=`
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
`;function vf({uniforms:i={},...t}){return new Le({lights:!0,uniforms:{...cl.clone(hl.lights),...Et,...i},...t})}const Mf={SPIN_X:10},Tf=6.5,xs=`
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
`,Ef=`
  ${bf}
  ${Dr}
  ${xs}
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
    vFx = vec4(iAnim.w, iMore.z, part == 8.0 ? (aPivot.x / 64.0 - iAnim.x) / ${Tf.toFixed(2)} : -9999.0, cloudShade(world.xz));
    vPool = poolLight(world.xyz, normalize(vNormalW));
    projectShadow(world, normalize(vNormalW));
    gl_Position = projectionMatrix * viewMatrix * world;
  }`,Sf=`
  ${kf}
  ${Dr}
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
  }`;function Hr(i={}){return vf({vertexShader:Ef,fragmentShader:Sf,...i})}function Fr({color:i=pf,width:t=1,...e}={}){return new Le({...e,side:$n,shadowSide:$n,uniforms:{...Et,uInk:{value:new cs(i)},uWidth:{value:t}},vertexShader:`
      uniform float uTime;
      uniform float uWidth;
      uniform float uInkWidth;
      attribute vec4 aSmooth;
      attribute vec4 aColor;
      varying vec3 vTone;
      ${xs}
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
      }`})}let ro=null;function Af(){return ro??=new Le({side:$n,uniforms:{uTime:Et.uTime},vertexShader:`
      uniform float uTime;
      ${xs}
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
      }`}),ro}function Gr(i,t=0,e=1/0){const n=new Ye;for(const[s,a]of Object.entries(i.attributes))n.setAttribute(s,a);return n.setIndex(i.index),n.boundingSphere=i.boundingSphere,n.userData=i.userData,n.setDrawRange(t,e),n}const Lf=i=>Gr(i,i.userData.skip??0),Pf=i=>Gr(i,0,i.userData.inkCount??1/0),lo=Object.freeze({});class ms{constructor(t,e,n,{cap:s=48,outline:a=null,shadow:o=!0,order:r=0}={}){const l=Lf(e);this.cap=s,this.count=0;const h=d=>new Wo(new Float32Array(s*d),d).setUsage(Kn);this.anim=h(4),this.more=h(4),l.setAttribute("iAnim",this.anim),l.setAttribute("iMore",this.more),this.mesh=new Yn(l,n,s),this.mesh.instanceMatrix.setUsage(Kn),this.mesh.instanceColor=h(3),this.mesh.receiveShadow=!0,this.meshes=[this.mesh];let c=this.mesh;a&&(c=new Yn(Pf(l),a,s),c.instanceMatrix=this.mesh.instanceMatrix,this.meshes.push(c)),c.customDepthMaterial=Af(),c.castShadow=o;for(const d of this.meshes)d.frustumCulled=!1,d.visible=!1,d.matrixAutoUpdate=!1,d.renderOrder=r,t.add(d)}begin(){this.count=0}add(t,e,n,s,a=lo){if(this.count>=this.cap)return;const{tilt:o=0,roll:r=0}=a,l=a.scale??1,h=a.sx??l,c=a.sy??l,d=this.mesh.instanceMatrix.array,f=this.count*16,p=Math.cos(s),m=Math.sin(s),x=Math.cos(o),u=Math.sin(o),g=Math.cos(r),b=Math.sin(r),w=-p*u,y=-m*u;d[f]=p*x*h,d[f+1]=u*h,d[f+2]=m*x*h,d[f+3]=0,d[f+4]=(w*g-m*b)*c,d[f+5]=x*g*c,d[f+6]=(y*g+p*b)*c,d[f+7]=0,d[f+8]=(-m*g-w*b)*l,d[f+9]=-x*b*l,d[f+10]=(p*g-y*b)*l,d[f+11]=0,d[f+12]=t,d[f+13]=e,d[f+14]=n,d[f+15]=1,this.fill(a)}addTurned(t,e,n,s,a=lo){if(this.count>=this.cap)return;const{scale:o=1}=a,r=this.mesh.instanceMatrix.array,l=this.count*16,{x:h,y:c,z:d,w:f}=s;r[l]=(1-2*(c*c+d*d))*o,r[l+1]=2*(h*c+d*f)*o,r[l+2]=2*(h*d-c*f)*o,r[l+3]=0,r[l+4]=2*(h*c-d*f)*o,r[l+5]=(1-2*(h*h+d*d))*o,r[l+6]=2*(c*d+h*f)*o,r[l+7]=0,r[l+8]=2*(h*d+c*f)*o,r[l+9]=2*(c*d-h*f)*o,r[l+10]=(1-2*(h*h+c*c))*o,r[l+11]=0,r[l+12]=t,r[l+13]=e,r[l+14]=n,r[l+15]=1,this.fill(a)}fill({phase:t=0,stride:e=0,recoil:n=0,flash:s=0,spin:a=0,steer:o=0,char:r=0,open:l=0,tint:h=null}){const c=this.count++,d=this.anim.array;d[c*4]=t,d[c*4+1]=e,d[c*4+2]=n,d[c*4+3]=s;const f=this.more.array;f[c*4]=a,f[c*4+1]=o,f[c*4+2]=r,f[c*4+3]=l;const p=this.mesh.instanceColor.array;p[c*3]=h?h[0]:1,p[c*3+1]=h?h[1]:1,p[c*3+2]=h?h[2]:1}end(){const t=this.count;for(const e of this.meshes)e.count=t,e.visible=t>0;t&&(Li(this.mesh.instanceMatrix,t),Li(this.mesh.instanceColor,t),Li(this.anim,t),Li(this.more,t))}}function Li(i,t){const e=i.live??={start:0,count:0};e.count=t*i.itemSize,i.clearUpdateRanges(),i.updateRanges.push(e),i.needsUpdate=!0}function as(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,2147483647);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function Pi(i,t,e,n,s){const a=i/t,o=new Float32Array(t*t),r=new Float32Array(t*t);for(let l=0;l<o.length;l++){const h=as(l%t,Math.floor(l/t),e)*Math.PI*2;o[l]=Math.cos(h),r[l]=Math.sin(h)}for(let l=0;l<i;l++){const h=l/a,c=Math.floor(h),d=h-c,f=d*d*d*(d*(d*6-15)+10),p=c%t*t,m=(c+1)%t*t;for(let x=0;x<i;x++){const u=x/a,g=Math.floor(u),b=u-g,w=b*b*b*(b*(b*6-15)+10),y=g%t,A=(g+1)%t,M=o[p+y]*b+r[p+y]*d,E=o[p+A]*(b-1)+r[p+A]*d,P=o[m+y]*b+r[m+y]*(d-1),L=o[m+A]*(b-1)+r[m+A]*(d-1);n[l*i+x]+=s*(M+(E-M)*w+(P+(L-P)*w-M-(E-M)*w)*f)}}}function co(i,t,e,n,s){const a=i/t;for(let o=0;o<i;o++){const r=o/a,l=Math.floor(r);for(let h=0;h<i;h++){const c=h/a,d=Math.floor(c);let f=9,p=9;for(let m=-1;m<=1;m++)for(let x=-1;x<=1;x++){const u=(d+x+t)%t,g=(l+m+t)%t,b=d+x+as(u,g,e)-c,w=l+m+as(u,g,e+1)-r,y=b*b+w*w;y<f?(p=f,f=y):y<p&&(p=y)}n[o*i+h]=s?Math.sqrt(p)-Math.sqrt(f):-Math.sqrt(f)}}}function _i(i,t,e){let n=1/0,s=-1/0;for(const a of i)a<n&&(n=a),a>s&&(s=a);for(let a=0;a<i.length;a++)t[a*4+e]=Math.round((i[a]-n)/(s-n)*255)}function _f(i=256,t=7){const e=new Uint8Array(i*i*4),n=()=>new Float32Array(i*i),s=n();[4,8,16,32,64].forEach((h,c)=>Pi(i,h,t+c,s,.55**c)),_i(s,e,0);const a=n();Pi(i,32,t+11,a,.7),Pi(i,64,t+12,a,.8),Pi(i,128,t+13,a,1),_i(a,e,1);const o=n();co(i,8,t+21,o,!1),_i(o,e,2);const r=n();co(i,7,t+31,r,!0),_i(r,e,3);const l=new Uo(e,i,i);return l.wrapS=l.wrapT=$o,l.magFilter=hs,l.minFilter=Yo,l.generateMipmaps=!0,l.needsUpdate=!0,l}const ho="../art/frost-roll/",fo=["hero","enemies","snow","potions"],po=i=>["stage_"+i.theme,...i.boss?[i.boss.kind]:[]],uo=i=>[ho+i+".webp",ho+"fg-"+i+".webp"],xo=i=>"../models/frost-roll/"+i+(kt.lite?".lite":"")+".glb",mo=i=>typeof DecompressionStream=="function"?i+".frpack":i,go=15e3;async function Cf(i,t){const e=new AbortController;let n=setTimeout(()=>e.abort(),go);try{const s=await fetch(i,{signal:e.signal,cache:t?"reload":"default"});if(!s.ok||s.headers.get("content-type")?.includes("text/html"))throw Error(i);const a=[],o=s.body.getReader();for(;;){clearTimeout(n),n=setTimeout(()=>e.abort(),go);const{done:r,value:l}=await o.read();if(r)break;a.push(l)}if(!a.length)throw Error(i);return new Blob(a,{type:s.headers.get("content-type")??""})}finally{clearTimeout(n)}}async function wo(i){for(let t=0;;t++)try{return await i(t)}catch(e){if(t===2)throw e;await new Promise(n=>setTimeout(n,250*(t+1)))}}class Rf{files=new Map;bytes(t,e=!1){const n=this.files.get(t);if(n&&!e)return n;const s=Cf(t,e).catch(a=>{throw this.files.get(t)===s&&this.files.delete(t),a});return this.files.set(t,s),s}family(t){return wo(async e=>{const n=xo(t),s=e===2?n:mo(n),a=await this.bytes(s,e>0);try{const o=s===n?await a.arrayBuffer():await new Response(a.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),r=gf(o),l=t.replace(/^stage_/,"")+".",h=Object.keys(r);if(!h.length||h.some(c=>!c.startsWith(l)))throw Error(s);return fo.includes(t)&&this.files.delete(s),r}catch(o){throw this.files.delete(s),o}})}image(t){return wo(async e=>{const n=await this.bytes(t,e>0);if(typeof createImageBitmap=="function")try{return await createImageBitmap(n,{imageOrientation:"flipY",premultiplyAlpha:"none"})}catch{}const s=URL.createObjectURL(n);try{const a=new Image;return a.src=s,await a.decode(),a}catch(a){throw this.files.delete(t),a}finally{URL.revokeObjectURL(s)}})}common(){return Promise.all(fo.map(t=>this.family(t)))}async floor(t,e,n){const s=po(t).filter((r,l)=>l?n:e),[a,o]=await Promise.all([Promise.all(s.map(r=>this.family(r))),e?Promise.all(uo(t.theme).map(r=>this.image(r))):void 0]);return{sets:a,paint:o}}async prefetch(){const t=new Set;for(const e of Tt){for(const n of po(e))t.add(mo(xo(n)));for(const n of uo(e.theme))t.add(n)}for(const e of t)this.files.has(e)||await this.bytes(e).catch(()=>{})}}async function If(){let i,t;try{const e=await new Promise((s,a)=>{i=new Worker(new URL(""+new URL("noise-worker-BCJML1vI.js",import.meta.url).href,import.meta.url),{type:"module"}),i.onmessage=o=>s(o.data),i.onerror=a,t=setTimeout(a,8e3)}),n=new Uo(e,256,256);return n.wrapS=n.wrapT=$o,n.magFilter=hs,n.minFilter=Yo,n.generateMipmaps=!0,n.needsUpdate=!0,n}catch{return _f()}finally{clearTimeout(t),i?.terminate()}}class yo{x=0;y=0;z=0;color=[0,0,0];power=0;level=0;radius=0;born=0;life=0;rise=0;flicker=0;rank=0;set(t,e,n,s,a,o){this.x=t,this.y=e,this.z=n,this.color=s,this.power=this.level=a,this.radius=o}}class Nf{held=Array.from({length:48},()=>new yo);flashes=Array.from({length:64},()=>new yo);best=new Array(Et.uPoolPos.value.length);used=0;next=0;now=0;count=0;clear(){this.used=this.next=0;for(const t of this.flashes)t.life=0}hold(t,e,n,s,a,o){this.used<this.held.length&&this.held[this.used++].set(t,e,n,s,a,o)}flash(t,e,n,s,a){const o=this.flashes[this.next];this.next=(this.next+1)%this.flashes.length,o.set(t,e,n,s,a?.power??2,a?.radius??4),o.born=this.now+(a?.delay??0),o.life=a?.life??.25,o.rise=a?.rise??.02,o.flicker=a?.flicker??0}consider(t,e,n){t.rank=t.level*t.radius/(9+Math.hypot(t.x-e,t.z-n));let s=this.count;for(;s>0&&this.best[s-1].rank<t.rank;)s<this.best.length&&(this.best[s]=this.best[s-1]),s--;s<this.best.length&&(this.best[s]=t),this.count<this.best.length&&this.count++}frame(t,e){this.now=t,this.count=0;for(let n=0;n<this.used;n++)this.consider(this.held[n],e.x,e.z);this.used=0;for(const n of this.flashes){const s=t-n.born;if(s<0||s>=n.life)continue;const a=1-n.flicker*(.5+.5*Math.sin(s*71+n.x));n.level=n.power*Math.min(1,s/Math.max(.001,n.rise)+.35)*(1-s/n.life)**2*a,this.consider(n,e.x,e.z)}for(let n=0;n<this.best.length;n++){const s=Et.uPoolCol.value[n];if(n>=this.count){s.set(0,0,0);continue}const a=this.best[n];Et.uPoolPos.value[n].set(a.x,a.y,a.z,1/(a.radius*a.radius)),s.set(a.color[0]*a.level,a.color[1]*a.level,a.color[2]*a.level)}}}function jr(i,t,e){for(const n of i.ledges)if(n.slope&&Math.abs(t-n.x)<=n.w/2+.2&&Math.abs(Vt(n,t)-e)<.12)return Math.atan2(n.slope,n.w);return 0}const zf=`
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
`,Z=0,ht=1,bo=2,mt=3,Se=4,Xr=5,Bf=6,Wr=7,Of=8,Df=9,Hf=10,Ff=11,Ci=144;let si=dt.calm?.42:1;ds(i=>{si=i.calm?.42:1});function Ot(i,t,e,n=0){return Math.floor(i*e+n)-Math.floor((i-t)*e+n)}const He=kt.lite?320:700,Cn=20,ko=()=>{const i=new xl;return i.setAttribute("position",new ue(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),i.setIndex([0,1,2,0,2,3]),i},ei=(i,t)=>new Wo(new Float32Array(i*t),t).setUsage(Kn);let Rn=1;function k(){return Rn=Math.imul(Rn,1664525)+1013904223>>>0,Rn/4294967296}class Gf{constructor(t,e){this.models=e;const n=this.geometry;n.setAttribute("iPlace",this.place),n.setAttribute("iTone",this.tone),n.setAttribute("iForm",this.form),n.instanceCount=0,this.mesh=new Xi(n,new Le({uniforms:{uClock:this.clock},transparent:!0,depthWrite:!1,blending:pl,blendSrc:fl,blendDst:dl,vertexShader:`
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
        ${zf}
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
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20,t.add(this.mesh);const s=ko();s.setAttribute("iPlace",this.trackPlace),s.setAttribute("iForm",this.trackForm),this.trackMesh=new Xi(s,new Le({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,vertexShader:`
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
        }`})),this.trackMesh.frustumCulled=!1,this.trackMesh.renderOrder=5,this.trackMesh.geometry.instanceCount=this.trackCap,t.add(this.trackMesh);const a=kt.lite?110:260,o=new Float32Array(a*3),r=new Float32Array(a*2);for(let h=0;h<a;h++){const c=h%5===0;o.set([(k()-.5)*30,(k()-.5)*18,c?3+k()*2:-4-k()*5],h*3),r.set([c?.1+k()*.07:.045+k()*.05,c?1.5+k():.7+k()*.6],h*2)}const l=new Ye;l.setAttribute("position",new ue(o,3)),l.setAttribute("aKind",new ue(r,2)),this.snow=new ul(l,new Le({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uScale:{value:1},uTall:{value:9}},vertexShader:`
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
        }`,fragmentShader:"varying float vA; void main() { float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(1.0, 1.0, 1.0, vA * smoothstep(1.0, 0.45, r)); }"})),this.snow.frustumCulled=!1,this.snow.renderOrder=30,t.add(this.snow)}p=new Float32Array(He*Cn);next=0;fraction=.99;marks=0;place=ei(He+Ci,4);tone=ei(He+Ci,4);form=ei(He+Ci,4);geometry=ko();clock={value:0};mesh;bits=new Float32Array(648);nextBit=0;trackCap=kt.lite?90:200;trackData=new Float32Array(this.trackCap*7);nextTrack=0;trackCount=0;moved=!1;trackPlace=ei(this.trackCap,4);trackForm=ei(this.trackCap,3);trackMesh;snow;mark(t,e,n,s,a,o,r,l,h,c=0,d=0,f=a){if(this.marks>=Ci)return;const p=this.marks++;this.place.setXYZW(p,e,n,s,a),this.tone.setXYZW(p,o,r,l,h),this.form.setXYZW(p,d,t,c,f/a-1)}emit(t,e,n,s,a,o,r,l,h,c,d,f,p,m=0,x=0,u=0,g=0,b=0){if(t!==bo&&!(t===ht&&l>=1)&&(kt.lite||si<1)){if(this.fraction+=si*(kt.lite?.6:1),this.fraction<1)return;this.fraction--}const w=this.p,y=this.next*Cn;this.next=(this.next+1)%He,w[y]=e,w[y+1]=n,w[y+2]=s,w[y+3]=a,w[y+4]=o,w[y+5]=0,w[y+6]=0,w[y+7]=r,w[y+8]=l,w[y+9]=h,w[y+10]=c,w[y+11]=d,w[y+12]=f,w[y+13]=p,w[y+14]=x,w[y+15]=u,w[y+16]=g,w[y+17]=b,w[y+18]=t,w[y+19]=m}spray(t,e,n){const{shape:s=Z,count:a=6,speed:o=3,life:r=.4,size:l=.12,grow:h=.4,color:c=ut,alpha:d=.95,add:f=0,gravity:p=5,drag:m=2.5,dir:x=Math.PI/2,spread:u=Math.PI,z:g=.5,spin:b=0}=n;for(let w=0;w<a;w++){const y=x+(k()*2-1)*u,A=o*(.45+.75*k()),M=l*(.6+.8*k());this.emit(s,t+Math.cos(y)*l,e+Math.sin(y)*l,g+(k()-.5)*.7,Math.cos(y)*A,Math.sin(y)*A,r*(.65+.7*k()),M,M*h,c[0],c[1],c[2],d,f,p,m,s===mt?y:k()*6.28,b*(k()*2-1))}}ring(t,e,n,s,a,o=.9){this.emit(bo,t,e,.6,0,0,s,n*.25,n,a[0],a[1],a[2],o)}frostRing(t,e,n){this.ring(t,e,n,.21,It,.64);const s=k()*Math.PI;for(let a=0;a<12;a++){const o=s+a*Math.PI/6,r=Math.cos(o)*n,l=Math.sin(o)*n;this.emit(Z,t+r*.48,e+l*.48,.69,3.5*r,3.5*l,.25+.11*k(),.075,.14+k()*.1,.86,.96,1,.56,.16,-.45,3)}}glow(t,e,n,s,a,o=.8,r=.7){this.emit(ht,t,e,r,0,0,s,n,n*1.25,a[0],a[1],a[2],o,1)}chunks(t,e,n,s,a=0){const o=this.bits,r=Math.ceil(n*si*(kt.lite?.5:1));for(let l=0;l<r;l++){const h=this.nextBit*9;this.nextBit=(this.nextBit+1)%72;const c=k()*Math.PI*1.2-.3,d=s*(.4+.8*k());o[h]=t+Math.cos(c)*.3,o[h+1]=e+Math.sin(c)*.3,o[h+2]=k()*1.2-.3,o[h+3]=Math.cos(c)*d+a,o[h+4]=Math.sin(c)*d+1.5,o[h+5]=.6+k()*.5,o[h+6]=k()*6,o[h+7]=(k()-.5)*16,o[h+8]=.5+k()*1.1}}track(t,e,n,s,a,o,r){const l=this.trackData,h=this.nextTrack;this.nextTrack=(h+1)%this.trackCap;const c=h*7;l[c+3]=a,l[c+4]=o,l[c+5]=r,l[c+6]=0,this.trackPlace.setXYZW(h,t,e,s,n),this.trackCount=Math.max(this.trackCount,h+1),this.moved=!0}clear(){this.fraction=.99,this.p.fill(0),this.bits.fill(0),this.trackData.fill(0),this.nextTrack=this.trackCount=0}frame(t,e,n,s){const a=this.p,o=this.place.array,r=this.tone.array,l=this.form.array;this.clock.value=e;let h=this.marks;this.marks=0;for(let m=0,x=0;m<He;m++,x+=Cn){const u=a[x+7];if(u<=0)continue;const g=a[x+6]+=t;if(g>=u){a[x+7]=0;continue}const b=g/u,w=a[x+15],y=a[x+14],A=w?-Math.expm1(-w*t)/w:t,M=1-w*A;a[x]+=a[x+3]*A,a[x+1]+=a[x+4]*A-y*(w?(t-A)/w:t*t*.5),a[x+3]*=M,a[x+4]=a[x+4]*M-y*A,a[x+16]+=a[x+17]*t;const E=a[x+18],P=h*4,L=1-(1-b)*(1-b);o[P]=a[x],o[P+1]=a[x+1],o[P+2]=a[x+2],o[P+3]=a[x+8]+(a[x+9]-a[x+8])*L,r[P]=a[x+10],r[P+1]=a[x+11],r[P+2]=a[x+12],r[P+3]=a[x+13]*Math.min(1,(1-b)*(E===Z?2.5:1.4)),l[P]=E===mt?Math.atan2(a[x+4],a[x+3]):a[x+16],l[P+1]=E,l[P+2]=a[x+19],l[P+3]=E===mt?2.6:0,h++}this.geometry.instanceCount=h,this.mesh.visible=h>0,h&&(ii(this.place,h),ii(this.tone,h),ii(this.form,h));const c=this.bits;for(let m=0;m<c.length;m+=9)c[m+5]<=0||(c[m+5]-=t,!(c[m+5]<=0)&&(c[m+4]-=16*t,c[m]+=c[m+3]*t,c[m+1]+=(c[m+4]+8*t)*t,c[m+6]+=c[m+7]*t,vo.scale=O*c[m+8]*Math.min(1,c[m+5]*4),this.models.turned("snow.chunk",c[m],c[m+1],c[m+2],c[m+6]*.7,c[m+6],vo)));const d=this.trackData;let f=!1;for(let m=0,x=0;m<this.trackCount;m++,x+=7){const u=d[x+6]+=t;u<7&&(f=!0),this.trackForm.setXYZ(m,d[x+3],d[x+4],d[x+5]*Math.max(0,1-u/7))}f||(this.nextTrack=this.trackCount=0),this.trackMesh.geometry.instanceCount=this.trackCount,f&&(t||this.moved)&&ii(this.trackForm,this.trackCount),this.moved&&ii(this.trackPlace,this.trackCount),this.moved=!1,this.snow.geometry.setDrawRange(0,Math.round(this.snow.geometry.attributes.position.count*si));const p=this.snow.material.uniforms;p.uTime.value=e,p.uScale.value=n,p.uTall.value=s}}const ut=[.95,.98,1],It=[.55,.84,1],zt=[1,.82,.3],Fi=[1,.5,.14],Gi=[1,.36,.34],vo={scale:1};function ii(i,t){i.clearUpdateRanges();const e=i.live??={start:0,count:0};e.count=t*i.itemSize,i.updateRanges.push(e),i.needsUpdate=!0}class jf{ghost={x:0,y:0,px:0,py:0,vx:0,vy:0,facing:1,onGround:!1,hw:T.ballR,h:2*T.ballR};draw(t,e,n){const s=t.player;if(s.state!=="normal"||t.state!=="playing")return;const a=us(t,s);if(!a)return;const o=t.input.down,r=this.ghost;r.x=r.px=S(a.px,a.x,n),r.y=r.py=S(a.py,a.y,n),r.onGround=a.onGround,r.vy=a.vy,xr(r,s.facing,o);const l=o?48:26;for(let h=1;h<=l;h++){const c=mr(t.stage,r,rr);if(c.wrapped||c.wall&&!o)break;if(h<6||(h-6)%4)continue;const d=r.y+T.ballR,f=1-.48*h/l;e.mark(Z,r.x,d,.08,.146,.12,.1,.24,f),e.mark(Z,r.x,d,.09,.096,1,o?.83:1,o?.22:1,f)}}}const In={speed:"potions.speed",power:"potions.power",range:"potions.range",candy:"potions.candy",giant:"potions.giant",ticket:"potions.ticket"};class Xf{constructor(t,e){this.models=t,this.fx=e}flights=Array.from({length:14},()=>({model:"",x:0,y:0,age:1}));next=0;pose={scale:O,flash:0};reset(){for(const t of this.flights)t.age=1}collect(t,e,n){if(!t||!In[t]||t==="ticket")return;const s=this.flights[this.next];this.next=(this.next+1)%this.flights.length,s.model=In[t],s.x=e,s.y=n,s.age=0}draw(t,e,n,s){const{pose:a,fx:o}=this;for(const l of t.loot){if(!l.alive)continue;const h=S(l.px,l.x,e),c=S(l.py,l.y,e),d=11-l.life,f=dt.calm?0:.21*(1-v(d,.09,.23))-.68*(1-v(d,0,.09));a.scale=O*(.78+.27*v(l.life,0,.28)+f),a.flash=(1-v(l.life,0,3))*(.29+.29*Math.sin(l.life*(30-3*l.life)));const p=l.onGround&&!dt.calm?v(d,.88,1.3)*(.08+.08*Math.sin(s*3+l.id)):0,m=Math.PI/2+Math.sin(s*1.8+l.id)*.5+Math.sin(d*9)*(1-v(d,0,1));this.models.get(In[l.kind]).add(h,c+p,.2,m,a);const x=(d+l.id*.17)%.8;if(x<.22){const u=Math.sin(Math.PI*x/.22),g=h+(l.id%2?-.24:.24),b=c+p+.65+x*.4;o.mark(ht,g,b,.64,.32,1,.82,.31,u,1),o.mark(mt,g,b,.66,.16,1,1,.87,u,.4,x,.046),o.mark(mt,g,b,.66,.12,1,1,.87,u,.4,x+Math.PI/2,.04)}}const r=t.player;for(const l of this.flights){if(l.age>=.1||(l.age+=n,l.age>=.1))continue;const h=v(l.age,0,.1),c=S(l.x,S(r.px,r.x,e),h),d=S(l.y,S(r.py,r.y,e)+(r.giantT>0?1.1:.7),h);a.scale=O*(1-h*.92),a.flash=h,this.models.get(l.model).add(c,d+.19*Math.sin(Math.PI*h),.25+1.8*h,Math.PI/2+h,a)}}}const Nn={walker:"enemies.walker",spitter:"enemies.spitter",jumper:"enemies.jumper",bat:"enemies.bat",bombminion:"enemies.bomb"},Wf=[.4,1,.8],Uf=[1,.4,.1],zn={count:5,speed:2.4,size:.11,life:.33,spread:1.5},Ri=[1,1,1],Ur=.2;function $f(i,t){const e=i.spawns[t-1];if(!e)return 0;const n=i.startX??0;let s=0;for(let a=0;a<i.spawns.length;a++){const o=i.spawns[a];(o.y-e.y||Math.abs(o.x-n)-Math.abs(e.x-n)||a-(t-1))<0&&s++}return Ur+Math.min(7,s)*.09}const Yf=T.ballR,I={scale:O,sx:O,sy:O,tilt:0,roll:0,phase:0,stride:0,flash:0,spin:0,open:0,tint:null},Ii={scale:O,flash:0},Lt={scale:O,spin:0,flash:0,phase:0,open:0};class Kf{constructor(t,e){this.models=t,this.fx=e,this.items=new Xf(t,e);for(const n of[...Object.values(Nn),"enemies.spring","enemies.wraith","snow.ball1","snow.ball2"])this.left[n]=t.facing(n,Math.PI)}memos=Array.from({length:24},()=>({id:0,yaw:0,spring:new li,tilt:0,stride:0,beat:0,frozen:0,ground:!0,trackX:0,drop:0,bounces:0,wallT:1,hitAt:0,popT:1}));items;opening=0;tumbles=Array.from({length:14},()=>({kind:"walker",x:0,y:0,z:0,vx:0,vy:0,vz:0,turn:0,spin:0,life:0}));ghostYaw=0;nextTumble=0;left={};facing(t,e){return Math.cos(e)<0?this.left[t]:this.models.get(t)}reset(){this.opening=0,this.items.reset(),this.ghostYaw=0;for(const t of this.memos)t.id=0;for(const t of this.tumbles)t.life=0}tumble(t,e,n,s){const a=this.tumbles[this.nextTumble];this.nextTumble=(this.nextTumble+1)%this.tumbles.length,a.kind=t,a.x=e,a.y=n,a.z=.4,a.vx=s*(1.5+k()*3)+(k()-.5)*3,a.vy=8.5+k()*3.5,a.vz=3.4+k()*2,a.turn=k()*6,a.spin=(k()<.5?-1:1)*(7+k()*5),a.life=1.5}memo(t,e){let n=null;for(const a of this.memos){if(a.id===t.id)return a;a.id||(n??=a)}const s=n??this.memos[t.id%this.memos.length];return s.id=t.id,s.yaw=t.facing>0?.45:Math.PI-.45,s.spring.reset(),s.tilt=s.stride=0,s.beat=t.id,s.frozen=t.frost,s.ground=t.onGround,s.trackX=t.x,s.drop=t.minion?0:$f(e,t.id),s.bounces=0,s.wallT=s.popT=1,s.hitAt=-1/0,s}draw(t,e,n,s,a,o=n){t.time>0&&(this.opening+=o);for(const r of this.memos){if(!r.id)continue;let l=!1;for(const h of t.enemies)if(h.id===r.id){l=!0;break}l||(r.id=0)}for(const r of t.enemies){if(r.state==="carried"){this.carried(r,t,e);continue}if(r.state==="dead")continue;const l=this.memo(r,t.stage);r.frost&&t.time-r.hitT>l.hitAt+.001?(l.hitAt=t.time-r.hitT,l.popT=r.hitT):l.popT+=o,r.state==="active"?this.critter(r,l,t,e,n,s):this.snowball(r,l,e,n,s,o)}if(this.shots(t.shots,e,n,s,a),this.items.draw(t,e,o,s),this.flying(n),t.wraith.active){const r=t.wraith,l=r.px+(r.x-r.px)*e,h=r.py+(r.y-r.py)*e;I.scale=I.sx=O,I.sy=O*(1+.046*Math.sin(s*5)),I.tilt=.09*Math.sin(s*3),I.roll=I.phase=I.stride=I.flash=I.spin=0,I.open=Math.sin(s*4-.6)*.6;const c=t.player.x>r.x?.5:Math.PI-.5,d=this.ghostYaw=S(this.ghostYaw,c,xt(n,12));this.facing("enemies.wraith",d).add(l,h,.5,d,I),a.hold(l,h+.6,.9,Wf,1.1,3),n>0&&k()<n*16&&this.fx.emit(ht,l+(k()-.5)*.8,h+k(),.2,0,.5,.7,.16,.04,.5,1,.85,.7,1)}}critter(t,e,n,s,a,o){const{fx:r}=this,l=S(t.px,t.x,s),h=S(t.py,t.y,s);let c=h;if(e.drop>0)if(t.frost||t.act==="windup")e.drop=0;else if(this.opening<e.drop){const J=K(1-(e.drop-this.opening)/Ur);c+=1.5*(1-J*J)}else e.drop=0,e.spring.velocity+=5,r.spray(l,c+.04,zn),e.ground=t.onGround;const d=t.kind==="bat",f=t.kind==="jumper",p=e.drop?1.75*v(c-h,0,1.1):0,m=t.onGround?jr(n.stage,l,h):0,x=d?.82:f?.58:.43;e.yaw=S(e.yaw,t.facing>0?x:Math.PI-x,xt(a,17));const u=t.actLen>0?K(1-t.actT/t.actLen):0,g=t.act==="windup"&&(t.kind!=="bombminion"||t.fuse>=0),b=g?v(u,0,.74):0,w=t.act==="attack",y=t.act==="recover",A=Math.abs(t.vx),M=t.frost/2;a>0&&(!e.drop&&t.onGround&&!e.ground&&(e.spring.velocity+=f?5.4:3.7,r.spray(l,c+.04,zn)),e.frozen&&t.frost<e.frozen&&(e.spring.velocity-=e.frozen===3?5:2),e.frozen=t.frost,e.ground=t.onGround);const E=Math.sin(o*38+t.id),P=.5+.5*Math.cos(u*(10+10*u));let L=e.spring.step(a,0,12,19),B=0,W=t.onGround&&A>.1?K(.55+A/7):0;const D=t.walked-(t.onGround?Math.abs(t.x-t.px)*(1-s):0);I.phase=D*7.4,I.roll=0,I.spin=I.open=0,I.flash=g?.06+.22*P:0;const X=g?v(u,.91,1):0;if(g&&(L=.15*b-.26*X),w&&(L-=.11*(1-v(t.actLen-t.actT,.025,.16))),t.kind==="walker"){const J=g&&t.actLen<.43,tt=y?Math.sin(Math.PI*v(u,0,.54)):0,C=w&&t.onGround;B=g?(J?.19:.095-.27*v(u,.66,1))*b:C?-.17:tt*.19+K(t.vy*.016,-.16,.17),L+=.09*tt,I.open=w?1:b*.84+(y?.8*(1-v(u,0,.48)):.11+.08*Math.sin(o*3+t.id)),C&&a>0&&k()<a*26&&r.emit(Z,l-t.facing*.32,c+.08,.22,-t.facing*2,k()*2,.35,.1,.025,.88,.96,1,.9,0,7)}else if(t.kind==="spitter"){W=0;const J=Math.sin(D*7.2),tt=g?v(u,.08,.88):w?1-.78*v(u,.1,1):y?.22*(1-v(u,0,.45)):0;I.open=S(.066+.05*Math.sin(o*4+t.id),1,tt),L+=g?0:w?.12*v(u,.24,1):y?.12*(1-v(u,0,.46)):.089*J,B=g?.095*Math.sin(u*Math.PI):w?.09*Math.sin(u*Math.PI):0,g&&(r.mark(ht,l+t.facing*.37,c+.42,.59,.16+tt*.47,1,.42,.06,tt,1),a>0&&k()<a*23*tt&&r.emit(ht,l+t.facing*.5,c+.52,.6,-t.facing,.6,.23,.11,.03,1,.55,.07,.9,1))}else if(t.kind==="bombminion"){if(e.beat+=a*(g?1.2:5.7)*(1-.72*M),I.spin=e.beat,t.fuse>=0){const J=.5+.5*Math.cos(16*u+18*u*u);I.open=.68+.32*J,I.flash=.08+.48*J,r.mark(Wr,l,c+t.h/2,.46,1.6,1,.25+.4*J,.04,.6+.36*u,0,u);const tt=l+Math.cos(e.yaw)*.27,C=c+1.11*(1-L);r.mark(ht,tt,C,.66,.34+.27*J,1,.43,.04,1,1);for(let H=Ot(o,a,38);H>0;H--)r.emit(mt,tt,C,.35,(k()-.5)*3,1+k()*2,.24,.046,.01,1,.68,.08,1,.3,8)}}else if(d){e.beat+=a*(g?21+10*u:y?19:13)*(1-M*.5);const J=w?1:g?v(u,.55,1):y?1-v(u,0,.18):0;I.spin=S(Math.sin(e.beat)*.85,1.05+.065*Math.sin(e.beat*2),J),B=w?K(t.vy*.075,-.55,.4):g?-b*.21:K(t.vy*.043,-.15,.19),!g&&!w&&(L+=.025*Math.sin(e.beat))}if(e.stride=S(e.stride,W,xt(a,25)),e.tilt=S(e.tilt,B,xt(a,26)),I.tilt=e.tilt+m*Math.cos(e.yaw)+E*(.024*b+.012*M),I.stride=e.stride,L=K(L,-.17,.22),I.scale=I.sx=O*(1+L*.47),I.sy=O*(1-L),t.angry){const J=.5+.5*Math.cos(o*4*Math.PI);Ri[0]=1+2.6*J,Ri[1]=Ri[2]=1-.94*J,I.tint=Ri}let q=c;if(f){const J=K(t.vy*.031,-.23,.39),tt=K(1-L*1.78-.32*b*(1-X)+(t.onGround?S(.07*Math.sin(o*6+t.id),.38,X):J),.36,1.4),C=I.sx,H=I.sy;I.tilt=I.stride=0,I.sy=O*tt,I.sx=I.scale=O,this.facing("enemies.spring",e.yaw).add(l,c,p,e.yaw,I),I.sy=H,I.sx=I.scale=C,q+=13.6*O*tt,I.phase=Math.PI/2,I.stride=.055*(1+Math.sin(o*8))+b*.11}const $=d||f?60*I.sy:0,yt=Math.sin(I.tilt)*$;this.facing(Nn[t.kind],e.yaw).add(l+Math.cos(e.yaw)*yt,q-Math.cos(I.tilt)*$,p+(d?.15:0)+Math.sin(e.yaw)*yt,e.yaw,I),I.tint=null,t.frost>=1&&this.frost(t,l,q,e.yaw,o,a,e.popT),t.angry&&a>0&&k()<a*6&&r.emit(Z,l,c+hi[t.kind][1],.3,k()-.5,1.4,.5,.09,.16,1,.63,.57,.7)}frost(t,e,n,s,a,o,r){const l=t.frost>=2,h=1+.15*(1-v(r,0,.12)),c=1+.025*(1-v(t.frostT,0,.8))*(1+Math.sin(a*31));I.stride=I.flash=I.open=I.spin=0;const d=I.sx*h*c;I.sx=d*(t.kind==="spitter"?1.22:t.kind==="bat"?.85:t.kind==="jumper"?1.02:1.05),I.scale=d*(t.kind==="jumper"?1.28:t.kind==="bat"?.88:1.04),I.sy*=h*c*(t.kind==="jumper"?.775:t.kind==="bat"?.74:t.kind==="spitter"?1.08:1),this.facing(l?"snow.ball2":"snow.ball1",s).add(e,n,t.kind==="bat"?.15:0,s,I),o>0&&k()<o*6*t.frost&&this.fx.emit(Z,e+(k()-.5)*t.hw*2,n+k()*.85,.6,k()*.4-.2,-.35,1,.07,.2,.86,.95,1,.35)}snowball(t,e,n,s,a,o){const{models:r,fx:l}=this,h=t.px+(t.x-t.px)*n,c=S(t.py,t.y,n);s&&t.onGround&&!e.ground&&(e.spring.velocity+=2,l.spray(h,c+.06,zn)),s&&(e.ground=t.onGround,e.frozen=3);const d=.15*(1-v(e.popT,0,.12));Ii.scale=O*(1+d+e.spring.step(s,0,17,25)*.5),e.wallT=t.bounces>e.bounces?0:e.wallT+o,e.bounces=t.bounces;const f=c+Yf,p=t.pspin+(t.spin-t.pspin)*n;let m=0;if(Ii.flash=0,t.state==="ball"&&t.frostT<T.ballShake){const M=1-t.frostT/T.ballShake;m=Math.sin(M*(39+19.5*M))*(.06+.12*M),Ii.flash=M>.5?.14+.14*Math.sin(a*40):0,s>0&&k()<s*18*M&&l.emit(Z,h+k()-.5,f,.6,k()-.5,1.4,.35,.08,.02,.86,.95,1,.8,0,6)}const x=1-v(e.wallT,0,.1);if(r.turned("snow.ball3",h,f,.06,0,-p+m,Ii,60,1-.2*x,1+.09*x),t.state==="ball"&&s>0&&k()<s*3&&l.emit(Z,h+(k()-.5)*1.2,f-.2,.7,0,-.2,1.1,.1,.26,.86,.95,1,.28),t.state!=="rolling")return;const u=-Math.sign(t.vx),g=K((Math.abs(t.vx)-T.rollMin)/(T.rollMax-T.rollMin)),b=Math.atan((t.y-t.py)/(t.x-t.px||1)),w=Math.cos(b),y=Math.sin(b),A=dt.calm?1:kt.lite?2:3;for(let M=0;M<A;M++){const E=M===0?.1:M===1?-.28:.41,P=.47+g*.39-M*.075+.08*Math.sin(a*32+M*2),L=u*(.42+P),B=h+L*w-E*y,W=f+L*y+E*w,D=.042-M*.006;l.mark(Xr,B,W,-.13,D*1.75,.28,.64,1,.42,0,b,P),l.mark(mt,B,W,-.12,D,.93,.99,1,.96,.24,b,P*1.1)}if(t.onGround){if(s&&Math.abs(h-e.trackX)>.22)if(Math.abs(h-e.trackX)<.85)for(;Math.abs(h-e.trackX)>=.22;)e.trackX+=Math.sign(h-e.trackX)*.22,l.track(e.trackX,c+(e.trackX-h)*Math.tan(b),.06,b,.21,.21+.26*g,.42+.32*g);else e.trackX=h;for(let M=Ot(a,s,48);M>0;M--)l.emit(Z,h+u*(.36+k()*.24),c+.1,.4+k()*.4,u*(1+k()*2.4),1+k()*2.6,.37,.095+k()*.07,.05,ut[0],ut[1],ut[2],.95,0,7,1.5)}for(let M=Ot(a,s,28);M>0;M--)l.emit(Z,h+u*(.3+k()*.5),f+(k()-.5)*1.1,-.2,u*1.2,.2,.5,.2,.06,.88,.95,1,.5,0,0,2)}carried(t,e,n){let s;for(const c of e.enemies)if(c.id===t.ballId){s=c;break}if(!s)return;const a=S(s.pspin,s.spin,n),o=2.4*t.slot+.4-a,r=S(t.px,t.x,n)+Math.cos(o)*.231,l=S(t.py,t.y,n)+Math.sin(o)*.231,h=s.load>2?.55:.69;this.floating(t.kind,r,l,.44+.04*(t.slot%2),o-Math.PI/2,O*h,0)}floating(t,e,n,s,a,o,r){Lt.scale=o,Lt.flash=r,Lt.open=t==="bombminion"?0:.8,Lt.spin=.5;const l=t==="bat"||t==="jumper";this.models.turned(Nn[t],e,n,s,.7,a,Lt,(l?60:0)+15)}flying(t){for(const e of this.tumbles)e.life<=0||(e.life-=t,!(e.life<=0)&&(e.vy-=21*t,e.x+=e.vx*t,e.y+=(e.vy+t*10.5)*t,e.z+=e.vz*t,e.turn+=e.spin*t,this.floating(e.kind,e.x,e.y,e.z,e.turn,O*Math.min(1,e.life*5),0),t>0&&k()<t*20&&this.fx.emit(Z,e.x,e.y,e.z-.2,0,0,.45,.14,.04,ut[0],ut[1],ut[2],.8)))}shots(t,e,n,s,a){const{models:o,fx:r}=this;for(const l of t){if(!l.alive)continue;const h=l.px+(l.x-l.px)*e,c=l.py+(l.y-l.py)*e+l.h/2;if(Lt.flash=0,Lt.open=1,Lt.spin=0,l.kind==="snow"){Lt.scale=O*(l.power>1?1.19:1.05),o.turned("snow.shot",h,c,.15,0,-s*14*Math.sign(l.vx),Lt);for(let d=Ot(s,n,55);d>0;d--)r.emit(Z,h,c,.1,l.vx*.12,0,.26,.12,.03,ut[0],ut[1],ut[2],.85)}else if(l.kind==="boulder"){Lt.scale=O,o.turned("snow.boulder",h,c,.3,0,-s*6*Math.sign(l.vx),Lt);for(let d=Ot(s,n,40);d>0;d--)r.emit(Z,h,c,0,0,0,.5,.2,.06,ut[0],ut[1],ut[2],.7)}else{const d=l.kind==="fireball"?1.17:1;Lt.open=0,Lt.scale=O*d*(1+.08*Math.sin(s*38)),o.turned("snow.ember",h,c,.2,0,Math.atan2(l.vy,l.vx)+Math.sin(s*21)*.08,Lt),a.hold(h,c-.3,2,Uf,.5,2.4),r.mark(ht,h,c,-.5,.8*d,1,.4,.08,.3,1);for(let f=Ot(s,n,50);f>0;f--){const p=k();r.emit(Z,h,c+(k()-.5)*.2,0,-l.vx*.1+(k()-.5)*.8,.3+k()*1.2,.15,.114*d,.015,1,.24+p*.42,.06,.95)}}}}}function Vf(i){const t=new Ye;for(const[n,s]of Object.entries(i.attributes)){if(n==="aColor"||n==="aMat"){t.setAttribute(n,s);continue}const a=s.array.slice(),o=a instanceof Float32Array?-1/0:a instanceof Int8Array?-127:-32767;for(let r=2;r<a.length;r+=s.itemSize)a[r]=-Math.max(o,a[r]);n==="aPivot"&&qf(a,s.itemSize,i.attributes.aMat),t.setAttribute(n,new ue(a,s.itemSize,s.normalized))}const e=i.index.array.slice();for(let n=0;n<e.length;n+=3){const s=e[n+1];e[n+1]=e[n+2],e[n+2]=s}return t.setIndex(new ue(e,1)),t.userData=i.userData,t.computeBoundingSphere(),t}function qf(i,t,e){for(let n=0;n<e.count;n++)Math.round(e.normalized?e.array[n*e.itemSize]:e.getX(n))===Mf.SPIN_X&&(i[n*t+3]*=-1)}class Jf{sent=new Map;add(t){const{anim:e,more:n}=t;this.sent.set(t,[t.mesh.instanceMatrix,t.mesh.instanceColor,e,n].map(s=>({attr:s,copy:new Float32Array(s.array.length),length:0,version:s.version})))}remove(t){this.sent.delete(t)}trim(t){const e=t.mesh.visible?t.mesh.count:0;if(e)for(const n of this.sent.get(t)){const s=n.attr.array,a=e*n.attr.itemSize;let o=a<=n.length;for(let r=0;o&&r<a;r++)o=s[r]===n.copy[r];if(o){n.attr.version=n.version;continue}for(let r=0;r<a;r++)n.copy[r]=s[r];n.length=a,n.version=n.attr.version}}forget(){for(const t of this.sent.values())for(const e of t)e.length=0}}function Mo(i,t,e){i.uniforms.uBones=t,i.uniforms.uSide=e;const n=i.vertexShader.replace("m = m * instanceMatrix;",`
      if (uSide == 0.0) m = m * instanceMatrix;
      else {
        float z = aPivot.z * uSide;
        int joint = z == 0.0 ? 0 : (abs(z) > 320.0 ? 1 : 3) + (z < 0.0 ? 1 : 0);
        m = uBones[joint];
      }`).replaceAll("iMore.w","(uSide == 0.0 || aPivot.z == 0.0 ? iMore.w : 0.0)");i.vertexShader=`uniform mat4 uBones[5]; uniform float uSide;
`+n}function To(i=!1){const t={value:0},e={value:i?1:0},n={value:new Float32Array(80)},s=Hr(),a=Fr({color:2760758});for(const l of[s,a])Mo(l,n,e),l.uniforms.uFront=t,l.uniforms.uHero={value:i?1.45:0},l.vertexShader=`#define main poseMesh
${l.vertexShader}
#undef main
uniform float uFront;
uniform float uHero;
void main() {
  poseMesh();
  float y = (instanceMatrix * vec4(position, 1.0)).y;
  float lift = uHero + uFront * smoothstep(-4.65, -3.65, y);
  gl_Position.z += projectionMatrix[3].z * lift / (gl_Position.w - lift);
}`;let o;function r(l){const h=l.meshes[1];o||(o=h.customDepthMaterial.clone(),o.uniforms.uTime=Et.uTime,Mo(o,n,e)),h.customDepthMaterial=o}return{lit:s,ink:a,front:t,bones:n,side:e,bindShadow:r}}const fi=60,Eo={hero:5,enemies:20,snow:24,potions:14,yeti:2,dragon:3},So="~",ni={x:0,y:0,z:0,w:1};class Zf{constructor(t){this.scene=t}batches=new Map;live=[];uploads=new Jf;fixed=[];lit=Hr();ink=Fr({color:2760758});hero=To(!0);boss=To();install(t){const e=[];for(const n of t)for(const[s,a]of Object.entries(n)){const[o,r]=s.split("."),l=!Eo[o],h=l?r==="mid"?40:16:r==="chunk"?72:Eo[o],c=!l||["left","mid","right","lamp"].includes(r),d=r==="chunk"||r==="shot",f=o==="yeti"||o==="dragon",p=o==="hero"?this.hero.lit:f?this.boss.lit:this.lit,m=o==="hero"?this.hero.ink:f?this.boss.ink:this.ink,x={cap:h,outline:d&&kt.lite?null:m,shadow:c},u=(g,b)=>{const w=new ms(this.scene,b,p,x);o==="hero"?this.batches.set(g,w):this.register(g,w,l),e.push(w)};u(s,a),(o==="hero"||o==="enemies"||r==="ball1"||r==="ball2")&&u(s+So,Vf(a))}return e}register(t,e,n=!1){this.batches.set(t,e);for(const s of e.meshes)s.matrixWorldAutoUpdate=!1;(n?this.fixed:this.live).push(e),n||this.uploads.add(e)}replaceHero(t,e){for(const[n,s]of this.batches)if(s===t){for(const a of s.meshes)a.removeFromParent();this.batches.delete(n),e.forEach((a,o)=>{this.hero.bindShadow(a),this.register(n+"."+o,a)});return}}remove(t){const e=[];for(const[n,s]of this.batches)if(n.startsWith(t+".")){this.batches.delete(n),this.uploads.remove(s);const a=this.fixed.includes(s)?this.fixed:this.live;a.splice(a.indexOf(s),1);for(const o of s.meshes)o.removeFromParent();e.push(s)}return e}all(){return[...this.fixed,...this.live]}get(t){const e=this.batches.get(t);if(!e)throw new Error(`no model ${t}; have ${[...this.batches.keys()].join(", ")}`);return e}facing(t,e){return this.get(Math.cos(e)<0?t+So:t)}has(t){return this.batches.has(t)}begin(){for(const t of this.live)t.begin()}end(){for(const t of this.live)!t.count&&!t.mesh.visible||(t.end(),t.count&&this.uploads.trim(t))}resend(){this.uploads.forget()}beginStage(){for(const t of this.fixed)t.begin()}endStage(){for(const t of this.fixed)t.end()}turned(t,e,n,s,a,o,r,l=fi,h=1,c=1){const d=r.scale??O,f=Math.cos(o/2),p=Math.sin(o/2),m=Math.cos(-a/2),x=Math.sin(-a/2);ni.x=-p*x,ni.y=f*x,ni.z=p*m,ni.w=f*m;const u=l*d,g=this.get(t),b=g.count;if(g.addTurned(e+Math.sin(o)*u*h,n-Math.cos(o)*u*c,s,ni,r),g.count!==b&&(h!==1||c!==1)){const w=g.mesh.instanceMatrix.array;for(let y=b*16;y<b*16+12;y+=4)w[y]*=h,w[y+1]*=c}}}const Qf={count:24,shape:mt,speed:9,color:zt,size:.12,life:.37,gravity:8,add:.42},tp={count:10,shape:mt,speed:6,color:zt,size:.09,life:.23,gravity:4,add:.52,z:2.35},Bn=[0,.19,.38,.58,.82],ep={count:29,speed:7.4,spread:1.55,size:.2,life:.5,gravity:11},ve={scale:1,tilt:0};function ip(i){const t=i.get("forge.decor1"),e=t.mesh,n=e.geometry,s=n.getAttribute("position"),a=n.index.array,o=new Ye;for(const c in n.attributes)o.setAttribute(c,n.attributes[c]);const r=[];let l=0,h=0;for(let c=0;c<a.length;c+=3){const d=a[c],f=a[c+1],p=a[c+2];Math.min(s.getY(d),s.getY(f),s.getY(p))<68||Math.max(s.getZ(d),s.getZ(f),s.getZ(p))<-.1||(r.push(d,f,p),c<n.userData.skip&&(l+=3),c<n.userData.inkCount&&(h+=3))}return o.setIndex(r),o.userData={skip:l,inkCount:h},new ms(e.parent,o,e.material,{cap:7,outline:t.meshes[1].material,shadow:!0})}class np{constructor(t){this.fx=t}wheels;time=0;impact=!1;x=0;y=0;bounce=0;crush=0;fall=0;after=0;startX=0;startY=0;landing=0;duration=0;beat=0;prepare(t){this.wheels=t.has("dragon.body")&&t.has("forge.decor1")?ip(t):void 0,this.wheels&&t.register("dragon.wheels",this.wheels)}reset(){this.beat=0,this.time=this.fall=this.after=this.bounce=this.crush=0,this.impact=!1}step(t,e,n,s){const a=t.kind==="dragon";if(!this.time){this.startX=e,this.startY=n,this.landing=e+(a?t.facing*.21:0);const f=Math.max(0,n-Y);this.duration=a?.24+Math.sqrt((f+.42)/16):.72+f*.032}const o=this.time,r=this.time+=s,l=K((r-.21)/(this.duration-.21));this.after=r-this.duration,this.impact=this.after>=0&&o<this.duration;const h=K(this.after/.3);this.bounce=4*h*(1-h),this.crush=Math.sin(Math.PI*K(this.after/.14)),this.fall=l*l,this.x=S(this.startX,this.landing,v(l)),this.y=S(this.startY,Y,this.fall)+this.bounce*(a?.22:.14),a&&(this.y+=.21*v(r,0,.23)*(1-this.fall));const c=this.fx;for(;s>0&&this.beat<Bn.length&&r>=Bn[this.beat];){const f=this.beat++,p=f===Bn.length-1,m=f%2?-1:1,x=this.x+(p?0:m*(.5+.12*f)),u=this.y+(p?.84:1.52+.57*m),g=p?2.35:1.12+.095*f;c.glow(x,u,g,.18,a?Fi:It,.94,2.38),c.ring(x,u,g,p?.33:.21,a?zt:It,.78),c.spray(x,u,p?Qf:tp)}if(this.impact){c.spray(this.x,Y+.15,ep),c.chunks(this.x,Y+.15,a?9:22,5.2);for(let f=0;f<22;f++){const p=f%2?1:-1;c.emit(Z,this.x+p*(.6+k()*.6),Y+.14,.68,p*(4+k()*7),.4+k()*2,.37+k()*.25,.14,.43,.85,.95,1,.92,0,4,3.3)}}if(!a||(this.wheels&&this.parts(this.wheels),this.after>=0))return;const d=Math.sin(r*42)>0?1:.22;c.mark(ht,this.x,this.y+1.36,3.96,1.26,1,.46,.04,d,1);for(let f=Ot(r,s,51);f>0;f--)c.emit(mt,this.x,this.y+1.24,3.95,k()*11-5,2+k()*6,.31,.09,.01,1,.64,.07,d,.3,8);for(let f=Ot(r,s,48);f>0;f--)c.emit(Z,this.x+(k()-.5)*.72,this.y+2.25,.16,k()*1.6-.8,1.4+k(),.51,.21,.34+k()*.21,.33,.28,.36,.54,0,-2)}parts(t){const e=this.after;if(e>=0&&this.time<1.59)for(let n=0;n<7;n++){const s=n%2?-1:1,a=(.14+n*.07%.2)*(1-v(this.time,1.38,1.59)),o=4.1+n*2.9%5,r=(o+Math.sqrt(o*o+32))/32,l=e<r?.5+e*(o-16*e):Math.max(0,(e-r)*(o*.36-16*(e-r))),h=this.landing+s*(.28+e*(3.3+n*1.52%4.1)),c=Math.sin(e*8+n)*.75;ve.scale=a/24,ve.tilt=n-s*e*14;const d=93*ve.scale;t.add(h+Math.cos(c)*Math.sin(ve.tilt)*d,Y+l+a-Math.cos(ve.tilt)*d,1.04+Math.sin(c)*Math.sin(ve.tilt)*d,c,ve)}}}const Ao=[1,.5,.15],Lo={scale:O,sx:O*.82,sy:O,tilt:-.06};function sp(i,t,e,n,s,a,o){for(const l of i.hazards){if(!l.alive)continue;const h=S(l.px,l.x,t);if(l.kind==="wave"){const c=Math.sign(l.vx);Lo.sy=O*(.94+.035*Math.sin(n*27)),a.get("snow.wave").add(h,l.y,.35,c>0?.18:Math.PI-.18,Lo);for(let d=Ot(n,e,41);d>0;d--)o.emit(Z,h-c*.22,l.y+.06,k()*.5,-c*k()*2,1+k()*2,.35,.11,.03,.89,.97,1,.9,0,8)}else{const c=l.id*1.713,d=1-l.warn/.9,f=.5+.5*Math.cos(d*(10+13*d)),p=.5-l.life,m=1-v(p,.02,.14),x=l.warn>0?.31+d*.53+f*.2:1.1+m;if(s.hold(h,l.y+.42,.9,Ao,1.7*x,2.7),o.mark(ht,h,l.y+.1,.84,.86+x*.58,1,.36,.015,x,1),o.mark(Df,h,l.y+.12,.85,.105+.064*x,d,0,0,1,0,0,.6),l.warn>0){o.mark(Of,h,l.y+4.5,.12,4.5,d,c,0,1,0,0,.6);continue}o.mark(Bf,h,l.y+4.5,.19,4.75,p,c,0,1,0,0,.888),s.hold(h,l.y+3,1.6,Ao,1.7,4);for(let u=Ot(n,e,57,c);u>0;u--){const g=k()<.5?-1:1,b=k()<.55;o.emit(mt,h+g*.41,l.y+(b?.22:k()*8.5),.71,g*(b?1+k()*1.8:k()),1+k()*4,.24,.068,.017,1,.68,.1,1,.15,6)}for(let u=Ot(n,e,45,c);u>0;u--){const g=k()<.5?-1:1,b=l.life<.1;o.emit(Z,h+g*.39,l.y+.13,.84,g*(1.7+m*3.8),k()*2,b?.5:.29,.12+.15*m,b?.36:.16,.98,.96,1,.84,0,b?-2:1.9,3.3),m>0&&o.emit(mt,h,l.y+.14,.91,g*(2.5+k()*3),1+k()*4,.24,.12,.015,1,.67,.1,1,.24,14,3),b&&o.emit(Z,h+k()-.5,l.y+k()*8,.37,g*.2,2,.44,.21,.42,.74,.69,.73,.72)}}}const r=i.boss;if(r?.alive){if(r.act==="leap_windup"||r.act==="leap"){const l=r.act==="leap"?1:1-r.actT/r.actLen;o.mark(Wr,r.aimX,Y+.19,.86,1.25,.18,.68,1,1,0,-n*2),o.mark(Xr,r.aimX,Y+.14,.84,.085,.16,.46,1,.95,0,0,1.3),o.mark(ht,r.aimX,Y+.11,.8,1.42,.3,.8,1,l*.82,1)}if(r.act==="dive_windup"){const l=v(1-r.actT/r.actLen),h=Math.sign(r.aimX),c=r.aimY+r.h/2;o.mark(Hf,0,c,.01,r.h/2-.2,h,l,0,1,0,0,7.52)}}}const ap=[1,.48,.14],Po={count:15,speed:3,life:.4,spread:1.54,size:.14},_o={scale:O},R={scale:O,sx:O,sy:O,tilt:0,roll:0,phase:0,stride:0,flash:0,spin:0,open:0,tint:null};class op{constructor(t,e){this.models=t,this.fx=e,this.front=t.boss.front,this.ko=new np(e)}arrival=!1;entryT=0;hitT=1;phaseT=1;yaw=.6;squash=0;spring=new li;tilt=0;load=0;stride=0;flap=0;tail=0;iris=0;landed=!1;crownYaw=0;armL=0;armR=0;jaw=0;neck=0;core=0;walk=0;crownT=-1;crownX=0;crownY=0;front;ko;reset(){this.arrival=!1,this.entryT=0,this.hitT=this.phaseT=1,this.spring.reset(),this.landed=!1,this.tilt=this.load=this.stride=this.flap=this.tail=this.iris=0,this.squash=this.armL=this.armR=this.jaw=this.neck=this.core=this.walk=0,this.ko.reset(),this.crownT=-1,this.yaw=.6}kick(t){this.spring.velocity+=t}hit(){this.hitT=0}phase(){this.phaseT=0}loseCrown(t,e){this.crownT=0,this.crownYaw=this.yaw;const n=110*O*(1-this.squash-this.load);this.crownX=t-Math.cos(this.yaw)*Math.sin(this.tilt)*n,this.crownY=e+Math.cos(this.tilt)*n}draw(t,e,n,s,a){sp(t,e,n,s,a,this.models,this.fx);const o=t.boss;if(this.arrival=!1,!o)return;let r=S(o.px,o.x,e),l=S(o.py,o.y,e);if(o.act==="enter"&&this.entryT<.42){t.time>0&&(this.entryT+=n);const p=K(this.entryT/.42);l+=(o.kind==="yeti"?2.8:1.9)*(1-p*p),p===1&&(this.arrival=!0,this.kick(5.6),this.fx.spray(r,l+.06,Po),this.fx.ring(r,l+.3,2.45,.31,It,.62))}this.hitT+=n;const h=1-v(this.hitT,.022,.09),c=this.phaseT+=n,d=c<.6?Math.sin(c*Math.PI*6/.6)*(1-v(c,0,.6)):0;c-n<.22&&c>=.22&&this.fx.ring(r,l+1.8,3,.37,Gi,.54),this.squash=K(this.spring.step(n,0,11,16)+.15*h+.085*d,-.16,.18),o.alive||(this.ko.step(o,r,l,n),r=this.ko.x,l=this.ko.y),this.front.value=o.alive?o.kind==="yeti"&&o.act==="leap"&&o.phase>1?3.1*v(l,-5.4,-4.1):0:3.7*v(this.ko.time,.08,.34);const f=o.actLen>0?K(1-o.actT/o.actLen):0;R.flash=1.6*h,o.act.endsWith("_windup")&&(R.flash=Math.max(R.flash,.12+.12*Math.sin(s*26))),o.act==="roar"&&(R.flash=Math.max(R.flash,.2+.2*Math.sin(s*40))),o.kind==="yeti"?this.yeti(o,r,l,f,n,s):this.dragon(o,r,l,f,n,s,a)}yeti(t,e,n,s,a,o){const{models:r,fx:l}=this,h=t.act,c=h==="slam_windup",d=h==="throw_windup",f=h==="leap",p=Math.abs(t.vx),m=h==="walk"&&p>0;this.walk+=m?p*a*3.9*Math.sign(t.vx)*t.facing:0,this.stride=S(this.stride,m?.62:0,xt(a,16));const x=Math.sin(o*2.6);let u=.09*x,g=-u,b=.12+.07*x,w=0,y=0,A=0;const M=t.phase>1?1.085:.78;let E=t.facing>0?M:Math.PI-M,P=!1;if(h==="walk")u=-Math.sin(this.walk)*.43,g=-u,w=-.058;else if(c){const C=Math.sin(Math.PI*v(s,0,.28)),H=v(s,.09,.62),pt=v(s,.76,1);u=(2.76*H-.24*C)*(1-pt),g=(2.72*v(s,.14,.64)-.27*C)*(1-pt),w=.11*H-.22*pt,y=.09*C-.052*H+.06*pt,b=H,E=S(E,1.53,H),P=s>.17}else if(h==="slam")u=g=.22*Math.sin(Math.PI*v(s,.06,.63)),w=-.12*(1-v(s,.39,1)),b=1-.9*v(s,.26,1),E=S(1.53,E,v(s,.18,1)),P=!0;else if(d||h==="throw"){const C=d?v(s,0,.59):1-v(s,.24,1),H=d?v(s,.65,1):1-v(s,.2,1);A=C,E=S(E,Math.PI/2,C),u=g=-.39*C+H*1.97+(d?0:.66*Math.sin(Math.PI*v(s,0,.61))),w=-.09*C+.16*H,y=.14*(C-H)-.04*H,b=.1+H*.77,P=!d||s>.24}else if(h==="leap_windup"){const C=v(s,0,.74);u=g=-.92*C+1.38*v(s,.82,1),w=-.12*C,y=.19*C-.16*v(s,.89,1),P=s>.3}else if(f)u=g=(.46+2.11*v(s,0,.3))*(1-v(s,.68,1)),w=-.12+.21*Math.sin(Math.PI*s),b=1,y=-.07*Math.sin(Math.PI*s),P=!0;else if(h==="roar"||h==="enter"){const C=v(s,0,.26)*(1-v(s,.69,1));u=C*(1.54+.19*Math.sin(o*19)),g=C*(1.29+.21*Math.cos(o*19)),b=.15+.85*C,w=.12*C,y=.12*Math.sin(Math.PI*v(s,0,.3))-C*.05}else if(h==="rest"){const C=Math.sin(o*6);w=-.17+.035*C,y=.09+.035*C,u=g=.23,b=.55+.35*C,a>0&&k()<a*9&&l.emit(Z,e+t.facing*.98,n+2.22,1,t.facing*1.3,.1,.75,.11,.35,1,1,1,.55,0,0,1.5)}else if(!t.alive){const{time:C,fall:H,after:pt,bounce:Dt,crush:st}=this.ko,N=v(C,0,.27),et=.123*v(pt,.17,.3);u=1.58*N-1.86*v(C,.27,.77)+.43*Dt+et,g=1.25*N-1.53*v(C,.35,.84)+.27*Dt+et,w=.21*N+1.19*H-.22*Dt,b=1-v(pt,.13,.45)*.72,y=.13*st,E=t.facing>0?.69:Math.PI-.69,P=C>.26,n+=.65*v(w,.61,1.4)-.08*st+.11*v(w,.2,.72)*(1-v(w,.72,1))}const L=P&&a>0?1:xt(a,13);this.armL=S(this.armL,u,L),this.armR=S(this.armR,g,L),this.tilt=S(this.tilt,w,L),this.load=S(this.load,y,L),this.jaw=S(this.jaw,b,xt(a,16)),this.yaw=S(this.yaw,E,xt(a,10));const B=this.tilt,W=O,D=this.load+this.squash;if(R.scale=R.sx=W*(1+D*.38),R.sy=W*(1-D+x*.01),R.tilt=B,R.phase=this.walk,R.stride=this.stride,R.open=this.jaw,r.get("yeti.body").add(e,n,-.5,this.yaw,R),this.crownT>=0&&(this.crownT+=a),this.crownT<0)r.get("yeti.crown").add(e,n,-.5,this.yaw,R);else if(this.crownT<1.45){const C=this.crownT;_o.scale=O*(1-v(C,1.05,1.45)),r.turned("yeti.crown",this.crownX+C*3.2,this.crownY+C*6-C*C*9,.44+C,this.crownYaw,-C*7,_o,110)}const X=Math.sin(this.walk)*.13*this.stride,q=Math.cos(this.yaw),$=Math.sin(this.yaw),yt=Math.cos(B),J=Math.sin(B),tt=(74+Math.abs(Math.cos(this.walk))*1.7*this.stride)*R.sy;R.stride=0;for(let C=1;C>=-1;C-=2){const H=(7.4399999999999995*this.stride-C*Math.sin(X)*30)*R.sx,pt=C*Math.cos(X)*30*R.scale,Dt=yt*H-J*tt,st=e+q*Dt-$*pt,N=n+J*H+yt*tt,et=-.5+$*Dt+q*pt,vt=B+(C>0?this.armL:this.armR),gt=this.yaw-C*.43*A;if(this.limb(C>0?"yeti.arm_l":"yeti.arm_r",st,N,et,gt,vt),c||d){const St=60*R.sy*Math.sin(vt),Ht=st+Math.cos(gt)*St-C*Math.sin(gt)*15*R.scale,At=N-60*R.sy*Math.cos(vt);l.mark(ht,Ht,At,et+1,.9,.21,.68,1,s*.85,1),a>0&&k()<a*21*s&&l.emit(Se,Ht+k()-.5,At,et+.67,0,1.6,.43,.13,.03,.4,.86,1,1)}}}limb(t,e,n,s,a,o){const r=fi*R.sy,l=R.tilt;R.tilt=o,this.models.get(t).add(e+Math.cos(a)*Math.sin(o)*r,n-Math.cos(o)*r,s+Math.sin(a)*Math.sin(o)*r,a,R),R.tilt=l}dragon(t,e,n,s,a,o,r){const{fx:l,models:h}=this,c=t.act==="rest",d=c&&t.onGround;a&&d&&!this.landed&&(this.spring.velocity+=3.5,l.spray(e,n,Po)),a&&(this.landed=d);const f=t.act==="breath_windup",p=t.act==="breath",m=t.act==="dive",x=t.act==="dive_windup",u=t.act==="enter"||t.act==="roar";this.walk+=a*(x?10+6*s:u?11:7.6);const g=Math.sin(this.walk)-.14*Math.sin(this.walk*2);let b=g*.66,w=-.08+.065*Math.sin(o*2.3),y=.12,A=K(t.vy*.023,-.13,.14),M=.31+.1*Math.sin(o*4),E=0;if(f||p){const N=f?Math.sin(Math.PI*v(s,0,.96)):0,et=f?v(s,.53,.94):1-v(s,.29,1);w=-.08+.45*N-.62*et,y=.14+(f?v(s,.1,.75):1-v(s,.2,1))*.86,A=.08*N-.064*et,E=f?v(s,.1,.88):1-v(s,0,.27),M+=.61*E}else if(x||m){const N=m?1:v(s,.82,1);A=.12*(1-N)-.12*N,w=-.23+N*.33,b=S(b,.97,N),y=.46+.29*N}else if(t.act==="rain_windup"||t.act==="rain")w=.62,y=1,A=.16,M=.8+.2*Math.sin(o*26);else if(c)w=-.48+Math.sin(o*4)*.06,y=.4,M=1,b=d?.82+Math.sin(o*3)*.055:g*.36;else if(u)w=.38*Math.sin(s*Math.PI)+Math.sin(o*29)*.04,y=1,M=1;else if(!t.alive){const{time:N,fall:et,after:vt,bounce:gt,crush:St}=this.ko,Ht=1-v(N,.23,.68),At=Math.sin(N*41)*Ht;A=.32*Ht+.09*At-1.03*Math.sqrt(et)-.06*St+.25*gt,w=.32*At+.74*v(et,.3,1)-.13*gt,y=.68+.28*At-.5*v(vt,.12,.39),b=.93*Math.sin(31*N)*Ht+1.28*v(N,.22,.65)+.41*gt+1.48*v(vt,.14,.51),M=(1-v(N,.13,.69))*(.61+.39*Math.sin(N*43))}const P=xt(a,13);this.jaw=S(this.jaw,y,P),this.neck=S(this.neck,w,xt(a,f||p?27:12)),this.core=S(this.core,M,P),this.tilt=S(this.tilt,A,P),this.flap=S(this.flap,b,xt(a,18));const L=t.alive?-this.neck*.35+.13*Math.sin(o*3):1.63*v(this.ko.after,0,.44)-.42*this.ko.bounce;if(this.tail=S(this.tail,L,xt(a,7)),!t.alive&&a>0){const N=v(this.ko.time,.2,.38);this.tilt=S(this.tilt,A,N),this.neck=S(this.neck,w,N)}const B=c?.72:.43+.38*E;this.yaw=S(this.yaw,t.facing>0?B:Math.PI-B,xt(a,10));const W=O,D=this.squash+this.ko.crush*.14;R.scale=R.sx=W*(1+D*.4),R.sy=W*(1-D),R.tilt=this.tilt,R.phase=R.stride=0,R.open=this.core;const X=Math.cos(this.yaw),q=Math.sin(this.yaw),$=t.alive?0:40*R.sy*Math.sin(this.tilt),yt=-.3+q*$;e+=X*$,t.alive||(n+=40*R.sy*(1-Math.cos(this.tilt))),this.originZ=yt,h.get("dragon.body").add(e,n,yt,this.yaw,R),R.tint=rp,R.open=this.core*.45,h.get("dragon.core").add(e,n,yt,this.yaw,R),R.tint=null,this.at(e,n,30,40),t.alive&&r.hold(V.x,V.y,V.z+1,ap,.45+this.core*.65,3.6);const J=c||!t.alive;if(this.iris=S(this.iris,J?1:0,xt(a,22)),this.iris<.99){const N=R.scale,et=R.sy,vt=1-this.iris;R.scale=R.sx=N*vt,R.sy=et*vt,h.get("dragon.shutter").add(S(e,V.x,this.iris),S(n,V.y,this.iris),S(yt,V.z,this.iris),this.yaw,R),R.scale=R.sx=N,R.sy=et}if(c&&a>0&&k()<a*18&&l.emit(ht,V.x+k()-.5,V.y+k()-.5,V.z+.58,0,1.6,.46,.14,.03,1,.66,.1,1,1),!t.alive&&this.ko.after>=0&&this.ko.time<1.55){const N=1-v(this.ko.after,.13,.7);for(let et=Ot(this.ko.time,a,38);et>0;et--){const vt=1.9+k()*1.6+2.4*N;l.emit(Z,V.x+X*.23,V.y+.21,1.96,X*(1.7+k()*2.8),vt,.49,.08,.27+.14*N,.92,.98,1,.61*N,0,-1.1,1.7),l.emit(Z,V.x-X*1.14,V.y+1.34,4.9,-X*(.9+k()*2),vt,.53,.09,.32,.94,.98,1,N*.79,0,-2.1,2.7)}}this.at(e,n,38,72);const tt=this.tilt+this.neck,C=Math.cos(tt),H=Math.sin(tt);this.limb("dragon.head",V.x,V.y,V.z,this.yaw,tt);const pt=Ni[0]*C*R.sx-Ni[1]*H*R.sy,Dt=Ni[0]*H*R.sx+Ni[1]*C*R.sy;if(this.limb("dragon.jaw",V.x+X*pt,V.y+Dt,V.z+q*pt,this.yaw,tt-this.jaw*.5),E>0){const N=(26*C+9*H)*W;l.mark(ht,V.x+X*N,V.y+(26*H-9*C)*W,V.z+q*N+.32,.2+E*.72,1,.35,.05,E,1)}this.at(e,n,-34,34),this.limb("dragon.tail",V.x,V.y,V.z,this.yaw,this.tilt+this.tail),this.at(e,n,-8,66);const st=18*R.scale;R.scale=R.sx=R.sy=W*1.46;for(let N=1;N>=-1;N-=2)this.limb("dragon.wing",V.x-q*N*st,V.y,V.z+X*N*st,this.yaw+N*(.36+this.flap*.13),this.tilt+this.flap*.7);t.alive&&a>0&&k()<a*(5+this.core*9)&&l.emit(Z,e-X*.45,n+2.24,-.6,-t.facing*.5,1.25,.93,.1,.34,.76,.7,.73,.36,0,-.4,1)}originZ=-.3;at(t,e,n,s){const a=Math.cos(this.tilt),o=Math.sin(this.tilt),r=n*a*R.sx-s*o*R.sy;V.y=e+n*o*R.sx+s*a*R.sy,V.x=t+Math.cos(this.yaw)*r,V.z=this.originZ+Math.sin(this.yaw)*r}}const V={x:0,y:0,z:0},rp=[1,.62,.28],Ni=[8,-6];function On(i,t,e){const n=i.mesh,s=n.geometry,a=s.getAttribute("aPivot"),o=s.index.array,r=new Ye;for(const d in s.attributes)r.setAttribute(d,s.attributes[d]);const l=[];let h=0,c=0;for(let d=0;d<o.length;d+=3){const f=a.getZ(o[d])/64*t,p=Math.sign(f)*(Math.abs(f)>5?2:1);e(p)&&(l.push(o[d],o[d+1],o[d+2]),d<s.userData.skip&&(h+=3),d<s.userData.inkCount&&(c+=3))}return r.setIndex(l),r.userData={skip:h,inkCount:c},new ms(n.parent,r,n.material,{cap:1,outline:i.meshes[1].material,shadow:!0})}const Ue=0,Co=1,$r=2,Zi=3,lp=4,Yr=5,Kr=6,cp=7,Ro=["hero.run","hero.throw","hero.push","hero.kick","hero.jump","hero.ride","hero.hurt","hero.show"],Dn=[0,0,-1.1,0,0,0,-8,0],Hn=[12.5,12.5,12.5,12.5,10.96,10.12,13.4,12.5],Fn=[0,4,-20,7,-6,-8,24,0].map(i=>i*Math.PI/180),hp=[.17,4.102,1.637,-1.645,.075,-1.974,1.413,.125],dp=[.17,1.486,1.637,1.645,.075,1.974,2.211,2.149];class fp{constructor(t){this.models=t,this.transforms=t.get("hero.run"),t.hero.bones.value=this.transforms.mesh.instanceMatrix.array;for(const e of[1,-1])for(const n of Ro){const s=t.facing(n,e>0?0:Math.PI),a=n==="hero.run"||n==="hero.ride"||n==="hero.hurt",o=On(s,e,l=>a||Math.abs(l)!==1||n==="hero.kick"&&l===1),r=[o];if(n==="hero.run"){const l=On(s,e,c=>Math.abs(c)===1),h=On(s,e,c=>c===-1);this.boots.push(l,h),r.push(l,h)}t.replaceHero(s,r),this.sets.push(o)}}sets=[];boots=[];transforms;tint={flash:0,open:0};pose={scale:1,sx:1,sy:1,tilt:0,flash:0,open:0};x=0;y=0;yaw=0;slope=0;side=1;size=1;width=1;height=1;set=0;shoulderX=0;shoulderY=0;hip=12.5;hipShift=0;begin(t,e,n,s,a,o,r,l){this.x=t,this.y=e,this.yaw=n,this.side=Math.cos(n)<0?-1:1,this.models.hero.side.value=this.side,this.set=this.side>0?0:Ro.length,this.slope=s,this.size=a,this.width=r,this.height=l,this.pose.flash=o}place(t,e,n,s,a,o,r,l,h,c,d=0){const f=this.transforms;f.count=e;const p=this.pose,m=this.size;p.scale=m,p.sx=m*l,p.sy=m*h,p.tilt=r+this.slope,e===0&&(this.tint.flash=p.flash,this.tint.open=d,this.sets[this.set+t].add(0,0,0,0,this.tint),t!==Ue&&t!==Yr&&t!==Kr&&this.boots[(this.side>0?0:2)+(t===Zi?1:0)].add(0,0,0,0,this.tint));const x=Math.cos(p.tilt),u=Math.sin(p.tilt),g=m*(a*Math.cos(this.slope)-o*Math.sin(this.slope))-x*n*p.sx+u*s*p.sy,b=m*(o*Math.cos(this.slope)+a*Math.sin(this.slope))-u*n*p.sx-x*s*p.sy,w=this.width,y=this.height;if(f.add(this.x+w*(g*Math.cos(this.yaw)-c*m*this.side*Math.sin(this.yaw)),this.y+y*b,.12+w*(g*Math.sin(this.yaw)+c*m*this.side*Math.cos(this.yaw)),this.yaw,p),w!==1||y!==1){const A=this.models.hero.bones.value;for(let M=e*16;M<e*16+12;M+=4)A[M]*=w,A[M+1]*=y,A[M+2]*=w}}body(t,e,n,s){this.shoulderX=this.hipShift-Math.sin(e)*7.84*(1-n),this.shoulderY=this.hip+Math.cos(e)*7.84*(1-n);const a=t===Ue?.646:t===$r?.89:.541,o=e-Fn[t];this.place(t,0,Dn[t],Hn[t],this.hipShift,this.hip,o,1+n*.48,1-n,0,(s+o-a)/(Math.PI/2-a))}arm(t,e,n,s=1,a=0){const o=Dn[t]-Math.sin(Fn[t])*7.84,r=Hn[t]+Math.cos(Fn[t])*7.84;this.place(t,e?1:2,o,r,this.shoulderX,this.shoulderY,n-(e?hp:dp)[t],s,s,a)}leg(t,e,n,s,a=1){this.place(t,e?3:4,Dn[t],Hn[t],this.hipShift,this.hip+s,n+(t===Zi&&e?.82:0),1,a,0)}}const pp=4.55,up=Math.PI/2,Io=Math.PI*8/180,xp={count:7,speed:2.9,size:.105,life:.3,spread:1.38,gravity:8};class mp{squash=new li;scarf=new li;lean=new li;rig;yaw=.42;stride=0;air=0;idle=0;breathT=0;stepSide=1;lastStep=0;jumpT=1;landT=1;force=0;lastFacing=1;dizzy=0;lost=!1;size=1;near=.17;far=.17;kickReach=1;stomp=!1;kickDir=1;shotDir=1;skid=0;push=0;stance=0;phase=0;constructor(t){this.rig=new fp(t)}kick(t){this.squash.velocity+=t}jump(){this.jumpT=0,this.landT=1}land(t){this.landT=0,this.jumpT=1,this.force=.3+.7*K(t/T.maxFall)}defeat(){this.lost=!0}contact(t,e,n){this.kickDir=t.facing,this.stomp=n<t.y-.44,this.kickReach=this.stomp?1:K((Math.abs(e-t.x)-.48)/.4,1,1.39)}release(t){this.shotDir=t}reset(){this.squash.reset(),this.scarf.reset(),this.lean.reset(),this.idle=this.dizzy=this.lastStep=this.stride=this.air=this.breathT=this.skid=this.push=this.stance=this.phase=0,this.lost=!1,this.jumpT=this.landT=this.lastFacing=1,this.yaw=.42,this.near=this.far=.17,this.size=this.stepSide=this.kickReach=this.kickDir=this.shotDir=1,this.stomp=!1}draw(t,e,n,s,a,o,r,l,h=n){const c=S(t.px,t.x,e),d=S(t.py,t.y,e),f=Math.abs(t.vx),p=a>=0,m=this.lost||t.state==="dead",x=!p&&t.state==="ride",u=!p&&(t.state==="hurt"||m),g=!p&&t.state==="normal",b=g&&t.onGround&&f>.15,w=(1-e)*rr,y=Math.max(0,t.shotT-w),A=Math.max(0,t.kickT-w),M=g&&A<.31&&A<=y,E=g&&y<.255&&y<A&&!M,P=g&&t.pushing&&!M&&(!E||y>.09),L=b&&t.vx*t.facing<-.25,B=this.rig;this.phase=(t.walked-(b?Math.abs(t.x-t.px)*(1-e):0))*pp,this.idle=b||!t.onGround||!g||y<.4||A<.4||P?0:this.idle+n,h>0&&(g&&t.onGround&&t.facing!==this.lastFacing&&r.spray(c-t.facing*.15,d+.04,xp),this.lastFacing=t.facing,m&&(this.dizzy+=h),this.jumpT+=h,this.landT+=h),this.size=1+Math.min(.55*v(t.giantT,0,.24),S(this.size-1,.55,xt(n,18))),this.skid=S(this.skid,L?1:0,xt(n,L?35:14)),this.push=S(this.push,P?1:0,xt(n,P?50:21)),this.air=S(this.air,g&&!t.onGround?1:0,xt(n,t.onGround?38:23)),this.stride=S(this.stride,b&&!L?P?.73:K(.48+f*.09):0,xt(n,25)),this.stance=S(this.stance,E&&!b&&t.onGround?1:0,xt(n,24));const W=M&&A<.1||E&&y<.07||P,D=M&&A<.1?this.kickDir:E&&y<.07?this.shotDir:t.facing,X=W?.045:x?.78:.38+v(this.idle,.15,1.25)*.4,q=this.idle>4?v(this.idle,4,4.55)*(.54+.9*Math.sin((this.idle-4)*2.7)):0,$=p?1.25:D>0?X+q:Math.PI-X-q;this.yaw=S(this.yaw,$,xt(n,L?12:23)),W&&n>0&&(this.yaw=D>0?Math.min(.07,this.yaw):Math.max(Math.PI-.07,this.yaw));const yt=K(f/6+Math.max(0,-t.vy)/14+(x?.85:0)+this.push*.45),J=this.scarf.step(n,yt,7,11),tt=.63+(E?.22*Math.sin(Math.PI*K(y/.234)):0)+K(J,-.08,1.15)*.97+.056*Math.sin(s*18)*yt+.04*Math.sin(s*3),C=this.phase,H=Math.sin(C)*this.stride,pt=v(-t.vy,-5,6),Dt=v(t.vy,6,13);let st=Ue,N=Io*(this.skid-this.stride),et=K(this.squash.step(n,0,14,19),-.17,.19)+this.skid*.09,vt=0,gt=.17-H*1.28,St=.17+H*1.28,Ht=1,At=0;if(p){const U=Math.min(1,a);st=cp;const Ct=K((U-.105)/.38),ne=K((U-.59)/.29);vt=dt.calm?0:4*(.26*Ct*(1-Ct)+.14*ne*(1-ne)),et+=.14*Math.sin(Math.PI*K(U/.15))+.115*Math.sin(Math.PI*K((U-.46)/.13))+.06*Math.sin(Math.PI*K((U-.86)/.14))-vt*.36,gt=.16-2.51*v(U,.05,.22)+.26*Math.sin(14*U),St=2.34+Math.sin(13*U)*.34,N=.05*Math.sin(U*6)}else if(u){st=Kr;const U=m?this.dizzy:t.stateT;N=.37+v(U,0,.34)*.37-.27*v(U,.38,.57),m&&(N+=(.14+.095*Math.sin(U*6))*v(U,.4,.79),this.stars(r,c,d,U)),et+=.16*Math.sin(Math.PI*v(U,.42,.62)),gt=1.22+.48*Math.sin(U*9),St=2.5-.32*Math.sin(U*10)}else if(x)st=Yr,N=-.14+.12*Math.sin(s*8),gt=-1.98+Math.sin(s*8-.6)*.31,St=2+Math.sin(s*8-.6)*.31,et+=Math.sin(s*16)*.024;else if(M)st=Zi,At=1-v(A,.125,.31),N=(this.stomp?-.18:.26)*At,gt=S(gt,-1.53,At),St=S(St,1.75,At);else if(P){st=$r,N=-.36,gt=St=1.62,et*=.34;for(const U of o){if(U.state!=="ball")continue;const Ct=(S(U.px,U.x,e)-c)*D,ne=S(U.py,U.y,e)-d;if(Ct<0||Ct>1.25||ne<-1.2||ne>1.2)continue;const mi=(Ct-.61)/(O*this.size)-1.65;gt=St=up+Math.atan2((ne+.66)/(O*this.size)-19.7,mi),Ht=K(mi/11.5,.72,1.34);break}}else if(E){st=Co;const U=1-v(y,.038,.196),Ct=v(y,.107,.218)*(1-v(y,.218,.255));gt=S(gt,1.89-.72*v(y,0,.084),U)-.64*Ct,St=S(St,1.24,U),N=-.19*U+.14*Ct,Ht=1+.32*U}else t.onGround||(st=lp,N=.1*Dt-.13*pt-Math.min(f/55,.11),gt=-.69-1.54*pt,St=1.68+.68*pt);const Ms=st===Ue?Io:1.2,an=K(this.lean.step(n,N,22,25),-Math.min(.52,Ms),Ms),Ts=(W||u)&&n>0?1:xt(n,st===Ue?47:29);this.near=S(this.near,gt,Ts),this.far=S(this.far,St,Ts);const nl=t.invuln>0&&g?.16+.15*Math.sin(s*20):0,sl=t.giantT>0?.1+.1*Math.cos(7*t.giantT-4.5*Math.max(0,2-t.giantT)**2):0,Es=g?v(this.jumpT,0,.09)*(1-v(this.jumpT,.09,.25)):0,Ss=g?this.force*v(this.landT,0,.035)*(1-v(this.landT,.035,.14)):0,al=this.idle>0?.02*Math.sin(this.idle*Math.PI*2/2.2)*v(this.landT,.14,.26):0,As=E?v(y,0,.026)*(1-v(y,.026,.095)):0;B.begin(c-this.shotDir*As*.09,d+vt,this.yaw,x?0:l*Math.cos(this.yaw),O*this.size,Math.max(nl,sl),1-.08*Es+.15*Ss,1+.12*Es-.2*Ss+al),B.hip=(x?9.65:u?13.4:12.5-1.6*this.air)*(1-et*.6)-this.stride*(1-Math.abs(Math.sin(C)))*1.18;const Ls=u&&t.onGround?v(t.stateT,.39,.68):0;B.hip-=Ls*1.8,B.hipShift=u?-6.6:-1.1*this.push,B.body(st,P?N:E?S(an,-.13,1-v(y,0,.06))+.23*As:an,et,tt),B.arm(st,!0,this.near,Ht,st===Co?-4.2:0),B.arm(st,!1,this.far,P?Ht:1);for(let U=1;U>=-1;U-=2){const Ct=U===1;if(u||x){B.leg(st,Ct,u?(an-.42)*.6*(1-Ls):0,0,1-et*.6);continue}const ne=Math.cos(C)*U,mi=(this.push>.1?.65:.82)*H*U;let Ce=S(mi-.36*U*this.stance,U*(-.56-Dt*.29)+.18*pt,this.air);const ol=this.stride*Math.max(0,ne)*3.6+this.air*(Ct?2.8:1.1);if(M&&Ct){const gi=v(A,.025,.125);Ce=S(Ce,this.stomp?.15+gi*.75:1.53+.56*gi,At),B.leg(Zi,!0,Ce,0,S(1,this.kickReach,At))}else{Ce*=1-At;const gi=K((B.hip-ol*(1-At))/(12.5*Math.cos(Ce)),.73,1.09);B.leg(Ue,Ct,Ce,0,gi)}}n>0&&!p&&this.trail(t,c,d,n,r,l)}stars(t,e,n,s){const a=v(s,.12,.31);if(!a)return;const o=e-Math.cos(this.yaw)*.6;for(let r=0;r<3;r++){const l=s*(dt.calm?2:5.5)+r*Math.PI*2/3,h=Math.sin(l),c=o+.65*Math.cos(l),d=n+1.72+.11*h;t.mark(ht,c,d,1.42,.32,1,.67,.13,.7*a,1),t.mark(Ff,c,d,1.44,.155+h*.03,1,.93,.38,a,0,l*.5)}}trail(t,e,n,s,a,o){const r=Math.floor(this.phase/Math.PI);if(t.onGround&&t.state==="normal"&&r!==this.lastStep&&(this.lastStep=r,this.stepSide=-this.stepSide,this.stride>.3)){a.track(e-t.facing*.05,n,.12+this.stepSide*.13,o,.17,.085,.75);for(let l=0;l<3;l++)a.emit(Z,e-t.facing*.17,n+.05,.25,-t.facing*(1+k()),k()*1.4,.28,.08,.02,.88,.94,1,.9,0,6)}if(this.idle>.8&&(this.breathT-=s,this.breathT<=0)){this.breathT=2.4+k();for(let l=0;l<4;l++)a.emit(Z,e+t.facing*(.42+l*.05),n+.88*this.size,.7,t.facing*(.5+l*.12),.18,.9+l*.12,.05,.17,1,1,1,.42,0,-.2,1.4)}t.speedT>0&&this.stride>.5&&k()<s*22&&a.emit(ht,e-t.facing*.3,n+.3+k()*.8,-.1,-t.facing,0,.35,.16,.05,1,.45,.35,.7,1),t.rangeT>0&&k()<s*6&&a.emit(ht,e+t.facing*.3,n+.62,.55,t.facing*.8,.35,.46,.11,.025,1,.79,.31,.9,1),t.powerT>0&&k()<s*7&&a.emit(Se,e+(k()-.5)*.9,n+k()*1.4,.4,0,.5,.8,.11,.03,It[0],It[1],It[2],.9,0,0,0,k()*6,2),t.giantT>0&&k()<s*14&&a.emit(ht,e+(k()-.5)*1.4,n+k()*2,.4,0,1.2,.6,.16,.04,.5,1,.4,.8,1),t.state==="hurt"&&k()<s*30&&a.emit(Z,e,n+.6,.2,(k()-.5)*2,k()*2,.4,.1,.03,ut[0],ut[1],ut[2],.9,0,5),this.skid>.25&&k()<s*28&&a.emit(Z,e-t.facing*.24,n+.05,.45,-t.facing*2,k()*2,.32,.12,.04,.86,.94,1,.8,0,6)}}class gp{finished=!1;remaining=0;punchT=1;zoom=1;reset(){this.finished=!1,this.remaining=0,this.punchT=this.zoom=1}lastTarget(t){if(this.finished||t.practice||t.boss||t.state!=="playing"||t.player.state==="dead")return!1;for(const e of t.enemies)if(e.state==="active"||e.state==="ball")return!1;return this.finished=!0,dt.calm||(this.remaining=.5),!0}burst(t){t>=3&&!dt.calm&&(this.punchT=0)}advance(t){dt.calm&&(this.remaining=0,this.punchT=1);const e=this.punchT+=t;this.zoom=e>=.16?1:1+.04*v(e,0,.04)*(1-v(e,.04,.16));const n=Math.min(t,this.remaining);return this.remaining-=n,t-n*.65}}const Me=fi*O,No=2.1,zi=12.6,wp={castle:[1,.62,.24],ice:[.45,.85,1],candy:[1,.68,.42],forge:[1,.46,.14]};class yp{constructor(t){this.models=t}lamps=[];theme="castle";build(t){const{models:e}=this,n=this.theme=t.theme;this.lamps.length=0,e.beginStage();for(const c of t.ledges){const d=Math.atan2(c.slope??0,c.w),f=c.w/Math.cos(d),p=Math.cos(d),m=Math.sin(d),x=(b,w,y=O)=>e.get(`${n}.${b}`).add(c.x+p*w+m*Me,c.y+m*w-p*Me,0,0,{scale:O,sx:y,tilt:d});x("left",-f/2+1),x("right",f/2-1);const u=f-2,g=Math.max(1,Math.round(u/2));for(let b=0;b<g;b++)x("mid",-u/2+u*(b+.5)/g,u/g/60)}const s=(c,d,f=O)=>e.get(`${n}.${c}`).add(d,Y-Me,1-No,0,{scale:O*No,sx:f,sy:O}),a=(c,d,f,p)=>{f&&(s("floor_l",c+.5),c+=.5),p&&(s("floor_r",d-.5),d-=.5);const m=Math.max(1,Math.round((d-c)/2));for(let x=0;x<m;x++)s("floor",c+(d-c)*(x+.5)/m,(d-c)/m/60)},o=t.floor[0][0],r=t.floor[t.floor.length-1][1];o>-G&&a(-zi,-G,!1,!0),r<G&&a(G,zi,!0,!1);for(const[c,d]of t.floor)a(c<=-G?-zi:c,d>=G?zi:d,c>-G,d<G);for(const c of[-1,1]){const d=c*(G+1.2);for(let f=0;f<5;f++)e.get(`${n}.wall`).add(d,Y+f*3-Me,-.25,0,{scale:O});if(e.has(`${n}.cap`)){e.get(`${n}.cap`).add(d,Y+15-Me,-.25,0,{scale:O});for(const f of[-2.9,2.5])e.get(`${n}.banner`).add(d,f-Me,.62,0,{scale:O})}}const l=(c,d,f)=>{e.get(`${n}.lamp`).add(c,d-Me,f,.4,{scale:O}),this.lamps.push({x:c,y:d+.8})};for(const c of t.ledges)if(Math.abs(c.x)+c.w/2>=G-.1&&this.lamps.length<4){const f=Math.sign(c.x)*(G-.55);l(f,Vt(c,f),-.42)}if(t.floor.flatMap(([c,d])=>{const f=[];for(let p=c+1.1;p<d-.8;p+=2.3+((p*7.3+t.id*3.1)%1+1)%1*1.5)f.push(p);return f}).forEach((c,d)=>{const f=(d+t.id)%3!==1,p=O*(f?.92+d*37%10/28:1.25);e.get(`${n}.${f?"decor1":"decor2"}`).add(c,Y-fi*p-.08,f?-2.3:-1.45,Math.sin(d*2.4+t.id)*.45,{scale:p})}),e.has(`${n}.mound`))for(const[c,d]of t.floor)for(let f=c+1.9,p=0;f<d-1.8;f+=1.5+p*53%10/9,p++){const m=O*(.85+(p*29+t.id*7)%10/14);e.get(`${n}.mound`).add(f,Y-fi*m-.06,-3.1+p*17%10/22,p%2?.2:Math.PI+.1,{scale:m,sx:m*1.15})}e.endStage()}frame(t,e,n,s){const a=wp[this.theme];for(let o=0;o<this.lamps.length;o++){const r=this.lamps[o],l=.88+.12*Math.sin(e*9+o*2.1)*Math.sin(e*5.3+o);n.hold(r.x,r.y,.35,a,.95*l,3.6),s.mark(ht,r.x,r.y-.22,.5,1.7*l,a[0],a[1],a[2],.42,1),s.mark(ht,r.x,r.y-.22,.5,.4,a[0],a[1],a[2],.75*l,1),this.theme!=="ice"&&t>0&&k()<t*1.4&&s.emit(ht,r.x+k()*.3-.15,r.y,.2,(k()-.5)*.3,.5+k()*.4,1.1,.06,.03,a[0],a[1],a[2],.9,1)}}}const Fe=(i,t,e)=>Math.min(e,Math.max(t,i)),jt=8.5,zo=8,bp=10,kp=3,Bo=220;class vp{x=0;half=jt;lead=0;anchor=0;hold=0;fresh=!0;pan=0;zoom=0;reset(){this.fresh=!0,this.pan=this.zoom=0,this.x=this.anchor=this.lead=this.hold=0}follow(t,e,n,s){const a=t.player,o=S(a.px,a.x,e);this.fresh&&(this.anchor=o),this.anchor=Fe(this.anchor,o-.95,o+.95),this.lead+=(a.facing*1.22-this.lead)*-Math.expm1(-n*3.6);let r=this.anchor+this.lead,l=o-.86,h=o+.86,c=l,d=h;const f=t.boss;if(f){const M=S(f.px,f.x,e),E=f.kind==="dragon"?2.46:2.04;l=Math.min(l,M-E),h=Math.max(h,M+E),c=Math.min(l,M-E+f.vx*.24),d=Math.max(h,M+E+f.vx*.24),r=.38*r+.62*(l+h)/2}for(const M of t.enemies){if(M.state==="ball"&&a.state==="normal"){const P=S(M.px,M.x,e),L=(P-o)*a.facing;if(L>=0&&L<3.1&&Math.abs(S(M.py,M.y,e)-S(a.py,a.y,e))<1.4){const B=P+a.facing*(t.input.down?8:5);c=Math.min(c,B),d=Math.max(d,B)}}if(M.state!=="rolling")continue;const E=S(M.px,M.x,e);l=Math.min(l,E-.92),h=Math.max(h,E+.92),c=Math.min(c,l,E+M.vx*.38-1.1),d=Math.max(d,h,E+M.vx*.38+1.1)}(a.state==="hurt"||f?.act==="dive_windup"||f?.act==="dive")&&(c=-jt,d=jt),l=Math.max(-jt,l),h=Math.min(jt,h),c=Math.max(-jt,c),d=Math.min(jt,d);const p=Fe((d-c)/2+.55,s,jt);this.fresh&&(this.half=p),p>this.half+.01?this.hold=.42:this.hold=Math.max(0,this.hold-n);const m=p>this.half?bp:kp,x=p>this.half||!this.hold?p:this.half;this.zoom+=((x-this.half)*m-2*this.zoom)*m*n,this.half+=this.zoom*n;const u=Math.max(s,(h-l)/2);this.half<u&&(this.half=u,this.zoom=Math.max(0,this.zoom)),this.half>jt&&(this.half=jt,this.zoom=0);const g=this.half,b=jt-g,w=(c+d)/2,y=Math.max(0,g-(d-c)/2-.65);r=Fe(Fe(r,w-y,w+y),-b,b),this.fresh&&(this.x=r),this.pan+=Fe(((r-this.x)*zo-2*this.pan)*zo,-Bo,Bo)*n;const A=this.x;this.x=Fe(A+this.pan*n,Math.max(-b,h-g),Math.min(b,l+g)),n&&(this.pan=(this.x-A)/n),this.fresh=!1}}function Mp(i,t,e,n,s){const a=i<=t,o=Math.min(162,Math.max(112,i*.16))+e,r=a?i:Math.max(i*.48,i-2*o),l=a?n+(t<=760?169:214):0,h=a?s+(t<=760?138:192):0,c=Math.max(t*.44,t-l-h),d=Math.max(13/c,17/r);return{tall:a,unit:d,midY:-.15+(l-h)*d/2}}function Oo(i,t,e,n,s){const a=t<=760,o=Math.max(10,e)+(a?s?163:128:s?207:145),r=a?Math.max(135,n+122):Math.max(t*.17+52,n+145),l=Math.max(t*.44,t-o-r);return{half:Math.min(8.5,Math.max(6.1,i*6.9/l)),offset:(o-r)/2,head:o,foot:r}}const Do=20,Tp=.0215,Ep=.3;class Sp{constructor(t){this.last=t}level=0;frames=0;slow=0;sum=0;before=0;settle=0;closed=!1;quiet=0;probed=!1;frame(t){if(this.closed||t<=0||t>=.1)return!1;if(this.settle>0)return this.settle--,!1;if(this.sum+=t,t>Tp&&this.slow++,++this.frames<Do)return!1;const e=this.sum/this.frames,n=this.slow/this.frames;return this.frames=this.slow=this.sum=0,n<Ep?(this.before=0,this.quiet=n<=.05?this.quiet+Do:0,!1):(this.quiet=0,this.before&&e>this.before*.93&&this.level===this.last?(this.closed=!0,this.level=0,!0):this.level>=this.last?!1:(this.before||=e,this.level++,this.settle=10,!0))}stage(){this.frames=this.slow=this.sum=this.before=0,this.settle=6;const t=this.quiet>=360;return this.quiet=0,this.closed||!this.level||this.probed||!t?!1:(this.probed=!0,this.level--,!0)}}const Gn=20,Ho=.122,Ap={bottom:-6.65},jn=[.8,.64,.52],Lp={castle:{sun:16769720,sunPower:1.12,sky:12372991,skyPower:.62,bounce:12166084,bouncePower:.42,mirror:[5525626,16771542,9348846],deep:5919880},ice:{sun:16643814,sunPower:1.05,sky:11853055,skyPower:.66,bounce:8828114,bouncePower:.46,mirror:[3894418,15924479,8832754],deep:4161448},candy:{sun:16773340,sunPower:1.08,sky:14275327,skyPower:.6,bounce:14723260,bouncePower:.46,mirror:[10117760,16774378,13025522],deep:10119824},forge:{sun:16768180,sunPower:1.1,sky:12763374,skyPower:.56,bounce:13799534,bouncePower:.46,mirror:[7093818,16771280,10985174],deep:7161168}};class Pp{constructor(t){this.mount=t,this.renderer=new ml({antialias:!0,powerPreference:"high-performance"}),yf(this.renderer),this.renderer.setPixelRatio(this.sharp),this.renderer.autoClear=!0,t.appendChild(this.renderer.domElement),this.renderer.domElement.style.display="block";const e=this.sun;e.castShadow=!0,e.shadow.mapSize.setScalar(kt.lite?1024:2048),e.shadow.bias=-.0012,e.shadow.normalBias=.03,e.position.copy(Et.uSunDir.value).multiplyScalar(30),Object.assign(e.shadow.camera,{left:-11.5,right:11.5,top:9.5,bottom:-9.5,near:8,far:52}),e.shadow.camera.updateProjectionMatrix(),this.scene.add(e,e.target),this.back=new Xi(new _s(2,2),new Le({depthTest:!1,depthWrite:!1,uniforms:{uPlate:{value:null},uFit:{value:new Xo(1,1,0,0)},uDeep:{value:new cs},uFloor:{value:-2},uGround:{value:!1}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:`
        uniform sampler2D uPlate; uniform vec4 uFit; uniform vec3 uDeep; uniform float uFloor; uniform bool uGround;
        varying vec2 vUv;
        void main() {
          vec3 c = texture2D(uPlate, (vUv - 0.5) * uFit.xy + 0.5 + uFit.zw).rgb;
          float d = uFloor - vUv.y; // tall phones look below the floor
          vec3 deep = mix(uDeep, uDeep * 0.55, clamp(d * 2.4, 0.0, 1.0));
          float shade = smoothstep(-.04, .045, d) * (.48 + .32 * smoothstep(0., .32, d));
          c = uGround ? mix(c, deep, shade) : (d > 0.0 ? deep : c);
          gl_FragColor = vec4(c, 1.0);
        }`})),this.back.frustumCulled=!1,this.back.renderOrder=-100,this.scene.add(this.back);for(const n of[-1,1]){const s=new Xi(new _s(1,1),new gl({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));s.scale.set(-n*5.4,5.4,1),s.material.side=wl,s.material.forceSinglePass=!0,s.renderOrder=28,this.front.push(s),this.scene.add(s)}this.resize()}renderer;scene=new yl;camera=new bl(Gn,1,1,200);unit=.02;width=1;height=1;tall=!1;sun=new kl(16777215,1);back;plates=new Map;fronts=new Map;front=[];track=new vp;portrait=!1;edgeTop=0;edgeBottom=0;layout=Oo(1,1,0,0,!1);boss=!1;distance=40;midY=0;shakePower=0;shakeT=0;leanX=0;point2=new vl;point=new Un;quality=new Sp(jn.length);sharp=Math.min(kt.lite?1.6:2,devicePixelRatio);even=!1;async setTheme(t,e,n){const s=async(r,l,h)=>{await n();for(const d of r.values())d.dispose(),d.image.close?.();r.clear();const c=new Ml(l);c.colorSpace=h,c.generateMipmaps=!1,c.minFilter=hs,c.needsUpdate=!0,this.renderer.initTexture(c),r.set(t,c)};await s(this.plates,e[0],Tl),await s(this.fronts,e[1],El);const a=Lp[t];wf(a);const o=this.back.material.uniforms;o.uPlate.value=this.plates.get(t)??null,o.uDeep.value.set(a.deep).convertLinearToSRGB();for(const r of this.front){const l=this.fronts.get(t)??null;!r.material.map!=!l&&(r.material.needsUpdate=!0),r.material.map=l}}resize(){this.width=Math.max(1,this.mount.clientWidth),this.height=Math.max(1,this.mount.clientHeight);const t=this.renderer.getSize(this.point2);(t.x!==this.width||t.y!==this.height)&&this.renderer.setSize(this.width,this.height);const e=this.width/this.height,n=getComputedStyle(this.mount),s=Mp(this.width,this.height,Math.max(parseFloat(n.paddingLeft),parseFloat(n.paddingRight)),parseFloat(n.paddingTop),parseFloat(n.paddingBottom)),a=s.tall&&kt.touch;a!==this.portrait&&this.track.reset(),this.portrait=a,this.back.material.uniforms.uGround.value=a,this.layout=Oo(this.width,this.height,parseFloat(n.paddingTop),parseFloat(n.paddingBottom),this.boss),this.edgeTop=this.layout.head+9,this.edgeBottom=this.height-this.layout.foot-9,this.tall=s.tall,this.camera.aspect=e,this.camera.updateProjectionMatrix(),this.unit=s.unit,this.midY=s.midY,this.distance=this.unit*this.height/2/Math.tan(Gn*Math.PI/360),oo(kt.lite?1.2:1.5,this.unit)}async warm(t,e,n){const{renderer:s,scene:a,camera:o}=this,r=a.children.filter(h=>h.visible&&h instanceof Yn);for(const h of r)h.visible=!1;const l=s.shadowMap.autoUpdate;s.shadowMap.autoUpdate=!0,s.setScissor(0,0,2,2),s.setScissorTest(!0);try{if(n){await e();for(const c of[...this.plates.values(),...this.fronts.values()])s.initTexture(c),await e();await s.compileAsync(a,o),await e(),this.draw(0,0)}const h=n?10:4;for(let c=0;c<t.length;c+=h){await e();const d=t.slice(c,c+h);for(const f of d)for(const p of f.meshes)p.visible=!0,p.count=1;this.draw(0,0);for(const f of d)for(const p of f.meshes)p.visible=!1,p.count=f.count}}finally{for(const h of r)h.visible=!0;s.shadowMap.autoUpdate=l,s.shadowMap.needsUpdate=!0,s.setScissorTest(!1)}}pace(t){this.quality.frame(t)&&this.applyQuality()}follow(t,e,n){this.portrait&&(this.track.follow(t,e,n,this.layout.half),this.unit=2*this.track.half/this.width,this.midY=.08+this.layout.offset*this.unit,this.distance=this.unit*this.height/2/Math.tan(Gn*Math.PI/360),oo(kt.lite?1.2:1.5,this.unit))}newStage(t){this.track.reset(),this.shakePower=this.leanX=0,this.boss!==t&&(this.boss=t,this.resize()),this.quality.stage()&&this.applyQuality()}applyQuality(){const t=this.quality.level,e=this.sharp*(t?jn[t-1]:1);this.renderer.setPixelRatio(Math.max(Math.min(1,this.sharp)*.75,e)),this.renderer.shadowMap.autoUpdate=t<jn.length}shake(t){dt.shake&&(this.shakePower=Math.min(.205,Math.max(this.shakePower,t*.75)))}project(t,e,n,s){const a=this.point.set(t,e,n).project(this.camera);s.x=(a.x*.5+.5)*this.width,s.y=(.5-a.y*.5)*this.height}draw(t,e,n=1){this.shakeT+=t,this.shakePower=dt.shake?this.shakePower*Math.exp(-t*9):0,this.leanX+=(e*.03-this.leanX)*-Math.expm1(-t*3);const s=Math.sin(this.shakeT*61)*this.shakePower,a=Math.sin(this.shakeT*47+1.3)*this.shakePower,o=this.camera;o.zoom!==n&&(o.zoom=n,o.updateProjectionMatrix());const r=this.tall?0:this.leanX,l=this.portrait?this.track.x:0;o.position.set(l+r*3+s,this.midY+Math.sin(Ho)*this.distance+a,Math.cos(Ho)*this.distance),o.lookAt(l+r+s,this.midY+a,0),o.updateMatrixWorld();const c=this.back.material.uniforms.uPlate.value?.image,d=c?c.width/c.height:1.5,f=this.width/this.height,p=.94/n;this.back.material.uniforms.uFit.value.set(p*Math.min(1,f/d),p*Math.min(1,d/f),(this.portrait?l*.017:this.leanX*.05)+s*.01,a*.01),this.back.material.uniforms.uFloor.value=.5+n*(-6.72-this.midY)/(this.unit*this.height);const x=this.width*this.unit/2;for(let u=0;u<this.front.length;u++){const g=this.front[u],b=u?1:-1;if(this.portrait){const y=this.height*this.unit/2-this.midY-6.5;g.visible=y>0,g.scale.set(-b*x*1.14,y+.65,1),g.position.set(l+b*x*.51,-6.42-y/2,0);continue}g.scale.y=5.4,g.visible=!this.tall&&x>10.9;const w=Math.max(0,x-12.4);g.scale.x=-b*(5.4+w),g.position.set(b*(x-2.35-w/2)+r*.6,Ap.bottom+2.35,2.6)}this.renderer.shadowMap.autoUpdate||(this.even=!this.even,this.even&&(this.renderer.shadowMap.needsUpdate=!0)),this.renderer.info.reset(),this.renderer.render(this.scene,o)}}const Fo=Array.from({length:151},(i,t)=>String(t/100)),Te=[],Bi=256;class _p{constructor(t,e,n=14){this.screen=e;const s=document.createElement("div");s.className="fr-pops",this.pointers=new rf(s,e);for(let a=0;a<n;a++){const o=document.createElement("b");o.style.opacity="0",o.style.transform="translate(var(--x), var(--y)) translate(-50%, -50%) scale(var(--s))",s.appendChild(o),this.pops.push({el:o,x:0,y:0,t:0,life:1,size:20,half:0,left:0,top:0,on:!1,warning:0})}t.appendChild(s)}pops=[];pointers;next=0;hero={x:0,y:0};at={x:0,y:0};show(t,e,n,s=20,a="",o=.85,r=0){const l=this.pops[this.next];if(this.next=(this.next+1)%this.pops.length,l.warning=r,!r&&s<50)for(const c of this.pops)!c.on||c===l||c.warning||c.t>.36||Math.abs(c.x-e)>1.24||Math.abs(c.y-n)<.78&&(n=c.y+.84);const h=Math.max(.54,Math.min(1,1/(50*this.screen.unit)));s=Math.max(r?20:13,Math.round(s*h)),l.half=s*t.length*.43,l.el.textContent=t,l.el.className=a,l.el.style.fontSize=`${s}px`,l.x=e,l.y=n,l.t=0,l.life=o,l.size=s,l.on=!0}clear(){for(const t of this.pops)t.on=!1,t.el.style.opacity="0"}frame(t,e,n){const{enemies:s,player:a}=e;this.pointers.frame(e,n),this.screen.project(S(a.px,a.x,n),S(a.py,a.y,n),.35,this.hero);const o=a.giantT>0,r=(o?1.25:.8)/this.screen.unit,l=this.hero.y-(o?2.85:1.8)/this.screen.unit,h=Math.ceil(Math.max(this.screen.width,this.screen.height)+2*Bi)*2;for(;Te.length<=h;)Te.push(`${Te.length/2-Bi}px`);for(const c of this.pops){if(!c.on)continue;c.t+=t;let d=c.t/c.life;if(c.warning){d=1;for(const u of s)if(!(u.id!==c.warning||u.state!=="active"||u.act!=="windup"||u.actT<=0)){if(u.kind==="bombminion"&&u.fuse<0)break;c.x=S(u.px,u.x,n),c.y=S(u.py,u.y,n)+u.h+.42,d=1-u.actT/u.actLen;break}}if(d>=1){c.on=!1,c.el.style.opacity="0";continue}if(this.screen.project(c.x,c.y+(c.warning?.05*Math.sin(d*13):.76*(1-(1-d)**3)),.5,this.at),c.warning&&this.screen.portrait&&(this.at.x<6||this.at.x>this.screen.width-6)){c.left=-1/0,c.el.style.opacity="0";continue}const f=c.warning?.84+.22*Math.sin(d*8)**2+.17*d:.52+.67*v(d,0,.13)-.19*v(d,.13,.27),p=Math.min(this.screen.width/2,c.half);this.at.x=Math.max(p,Math.min(this.screen.width-p,this.at.x));const m=c.size*.7;if(this.at.y=Math.max(m,this.at.y),Math.abs(this.at.x-this.hero.x)<p+r&&this.at.y>l-m&&this.at.y<this.hero.y+m){const u=l-m,g=this.hero.y+m;this.at.y=u>=m&&(this.at.y-u<g-this.at.y||g+m>this.screen.height)?u:g}for(const u of this.pops){if(u===c)break;if(!u.on||Math.abs(u.left-this.at.x)>(u.half+p)*.9)continue;const g=(u.size+c.size)*.55;Math.abs(u.top-this.at.y)<g&&(this.at.y=Math.max(m,u.top-g))}this.screen.portrait&&(this.at.y=Math.min(this.screen.edgeBottom-m,Math.max(this.screen.edgeTop+m,this.at.y))),c.left=this.at.x,c.top=this.at.y;const x=c.el.style;x.setProperty("--x",Te[Math.round((this.at.x+Bi)*2)]??Te[0]),x.setProperty("--y",Te[Math.round((this.at.y+Bi)*2)]??Te[h]),x.setProperty("--s",Fo[Math.round(f*100)]),x.opacity=c.warning?"1":Fo[Math.min(100,Math.round((1-d)*300))]}}}const Go={speed:["QUICK FEET",[1,.5,.4]],power:["BIG SNOW",It],range:["LONG THROW",zt],giant:["GIANT!",[.5,1,.45]],candy:["",[1,.6,.8]],ticket:["GOLDEN TICKET",zt]},Xn={x:0,z:0},Cp=new Set(["freeze","ball_ready","thaw","kick","chain_link"]);class gs{constructor(t,e,n,s,a){this.models=e,this.hud=s,this.assets=a,this.screen=t,this.hero=new mp(e),this.fx=new Gf(t.scene,e),this.actors=new Kf(e,this.fx),this.boss=new op(e,this.fx),this.scenery=new yp(e),this.text=new _p(n,t)}screen;fx;aim=new jf;hero;actors;boss;scenery;lights=new Nf;impact=new gp;loop;text;time=0;wonT=-1;cpu=0;stage;static async create(t,e,n,s,a){const o=new Rf,r=Promise.all([o.common(),o.floor(s,!0,!1),If()]),l=new Pp(t),[h,c,d]=await r;Et.uNoise.value=d;const f=()=>new Promise(x=>requestAnimationFrame(()=>x()));a("Preparing the castle..."),await f();const p=new Zf(l.scene);for(const x of[...h,...c.sets])p.install([x]),await f();const m=new gs(l,p,e,n,o);return await l.setTheme(s.theme,c.paint,f),m.stage=s,a("Getting the snow ready..."),m.fx.spray(0,0,{count:1}),await m.reheat(f),m.fx.clear(),m.scenery.build(s),m}prefetch(){this.assets.prefetch()}async reheat(t){this.models.resend(),this.fx.frame(0,this.time,40,9),await this.screen.warm(this.models.all(),t,!0)}activate(t){return this.stage?.theme!==t.theme||this.stage.boss?.kind!==t.boss?.kind?!1:(this.stage!==t&&this.scenery.build(t),this.stage=t,!0)}ready(t){return this.stage===t}async prepare(t,e){const{models:n,screen:s,stage:a}=this,o=a?.theme!==t.theme,r=a?.theme==="forge"!=(t.theme==="forge"),l=a?.boss?.kind!==t.boss?.kind||t.boss?.kind==="dragon"&&r;if(o||l){const{sets:h,paint:c}=await this.assets.floor(t,o,l);await e();const d=o&&a?n.remove(a.theme):[];for(l&&a?.boss&&d.push(...n.remove(a.boss.kind));d.length;){for(const p of d.splice(0,4))for(const m of p.meshes)m.dispose(),m.geometry.dispose();await e()}c&&await s.setTheme(t.theme,c,e),await e();const f=n.install(h);l&&(this.boss.ko.prepare(n),n.has("dragon.wheels")&&f.push(n.get("dragon.wheels"))),await s.warm(f,e,!1)}await e(),this.scenery.build(t),this.stage=t}setStage(){this.screen.newStage(!!this.stage?.boss),this.fx.clear(),this.hero.reset(),this.actors.reset(),this.boss.reset(),this.text.clear(),this.lights.clear(),this.impact.reset(),this.wonT=-1}draw(t,e,n){const s=performance.now();t.state!=="playing"&&(e=1);const a=this.loop?.isInHitStop?.()?n*4:n,o=this.impact.advance(a);this.time+=o;const{time:r,models:l,lights:h,fx:c}=this;this.wonT>=0&&a>0&&(this.wonT+=a,k()<n*14&&c.emit(k()<.5?mt:Se,(k()-.5)*15,6.4,1,(k()-.5)*2,-2-k()*2,2.6,.12,.1,.6+k()*.4,.6+k()*.4,.5+k()*.5,1,0,.6,.2,k()*6,5)),Et.uTime.value=r;const d=t.player;this.screen.follow(t,e,n),l.begin(),this.scenery.frame(o,r,h,c),this.actors.draw(t,e,o,r,h,a),this.boss.draw(t,e,a,r,h),this.boss.arrival&&this.screen.shake(.27),this.boss.ko.impact&&(this.screen.shake(.32),this.text.show("KNOCKOUT!",0,2.5,48,"hot",.92)),this.aim.draw(t,c,e),this.hero.draw(d,e,o,r,this.wonT,t.enemies,c,d.onGround?jr(t.stage,d.x,d.y):0,a),c.frame(o,r,this.screen.renderer.getPixelRatio()/this.screen.unit,Math.max(9,this.screen.unit*this.screen.height/2+1)),l.end(),Xn.x=d.px+(d.x-d.px)*e,h.frame(r,Xn);let f=0;for(const p of t.enemies)p.state==="rolling"&&p.onGround&&f++;n>0&&_.roll(n,f),this.screen.draw(a,Xn.x,this.impact.zoom),this.text.frame(n,t,e),this.cpu=performance.now()-s}events(t,e,n){this.loop=n;for(const s of t)this.event(s,e,n);if(t.length&&this.impact.lastTarget(e))for(let s=0;s<38;s++)this.fx.emit(Se,(k()-.5)*16,6-k()*10,.8+k(),k()-.5,-2.2-k()*2,1.5,.11+k()*.11,.065,.84,.96,1,.92,0,.6,0,k()*6,k()*5-2.5)}event(t,e,n){const{fx:s,screen:a,hero:o,text:r,lights:l}=this,h=t.x,c=t.y+(Cp.has(t.type)&&t.kind?.62:0),d=e.player;switch(t.type){case"jump":o.jump(),_.jump(),s.spray(h,c+.05,{count:7,speed:2.6,size:.13,life:.34,spread:1.4});break;case"land":{const f=t.value??6;o.land(f),_.land(f),s.spray(h,c+.05,{count:Math.round(3+f*.5),speed:1.5+f*.14,size:.13,life:.36,spread:1.5,gravity:6});break}case"shot":_.shot(),o.release(t.dir??d.facing),s.spray(h,c+.22,{count:4,speed:2.8,size:.09,life:.2,dir:d.facing>0?.2:2.94,spread:.5});break;case"freeze":!t.kind&&e.boss&&this.boss.hit(),_.freeze(t.value??1),s.frostRing(h,c,.75),s.spray(h,c,{shape:Se,count:3,speed:1.6,size:.13,life:.7,color:It,gravity:1.4,spin:5});break;case"ball_ready":_.ballReady(),n.hitStop(40),s.frostRing(h,c,1.03),s.spray(h,c,{shape:Se,count:5,speed:2.8,size:.115,life:.55,color:It,gravity:1.2,spin:6}),s.glow(h,c,1.1,.17,It,.29,-.35);break;case"thaw":_.thaw(),s.chunks(h,c,t.value?3:10,t.value?2.4:5),s.spray(h,c,{count:t.value?5:14,speed:4,size:.13,life:.4});break;case"kick":_.kick(),n.hitStop(60),a.shake(.11),o.contact(d,h,c),o.kick(3),s.ring(h,c,.86,.19,ut,.68),s.spray(h-(t.dir??1)*.5,c,{count:14,speed:6.8,size:.13,life:.34,dir:(t.dir??1)>0?.28:Math.PI-.28,spread:.62,z:.71}),s.spray(h-(t.dir??1)*.6,c,{shape:mt,count:6,speed:6,size:.085,life:.16,color:zt,add:.6,gravity:0});break;case"ride":o.kick(6),r.show("WHEE!",h,c+1.6,22,"ice");break;case"chain_link":case"sweep":{const f=t.combo??1;_.sweep(f),n.hitStop(Math.min(70,38+f*8)),a.shake(.07+Math.min(.16,f*.022)),this.hud.hitChain(f),r.show(`${t.value??0}`,h,c+.7,Math.min(46,20+f*4),f>=4?"hot":f>=2?"gold":""),s.spray(h,c,{count:7+f,speed:5,size:.14,life:.36,z:-.12}),s.spray(h,c,{shape:mt,count:5+f,speed:8,size:.1,life:.24,color:zt,add:.7,gravity:0}),s.ring(h,c,.9+f*.14,.26,zt),l.flash(h,c,1.2,[1,.8,.4],{power:1.5,radius:3.4,life:.24});break}case"ball_bounce":_.bounce(),a.shake(.1),s.spray(h+Math.sign(h)*.5,c+.62,{count:14,speed:5,size:.18,life:.42,dir:h>0?Math.PI:0,spread:1.2}),s.chunks(h,c+.56,4,3.4,(t.dir??0)*1.6);break;case"ball_drop":s.spray(h,c,{count:5,speed:2,size:.14,life:.4});break;case"ball_burst":{this.impact.burst(t.combo??1);const f=t.value??0;for(const p of e.enemies)p.state==="dead"&&(p.chainId||p.ballId)&&Math.abs(p.x-h)<.4&&Math.abs(p.y-c)<1.6&&this.actors.tumble(p.kind,h,c,-Math.sign(h));_.burst(f),n.hitStop(60),a.shake(.15+Math.min(.17,f*.035)),s.chunks(h,c,14+f*4,7.5),s.spray(h,c,{count:21+f*3,speed:7,size:.22,grow:.42,life:.48,gravity:4,drag:3.4}),s.spray(h,c,{shape:Se,count:10,speed:5,size:.2,life:1,color:It,gravity:2,spin:7}),s.ring(h,c,2.3,.34,ut),s.glow(h,c,2,.22,ut,.7),l.flash(h,c,1.5,[.7,.88,1],{power:2.6,radius:5,life:.3});break}case"wrap":_.wrap(),s.spray(h,5.9,{count:10,speed:2.4,size:.16,life:.5,dir:-Math.PI/2,spread:1.2,gravity:2});break;case"loot":{this.actors.items.collect(t.kind,h,c);const[f,p]=Go[t.kind??"candy"]??Go.candy;if(f?_.potion():_.loot(),t.kind!=="ticket"){const m=Math.max(c+1.5,d.y+(d.giantT>0?3.3:2.2));r.show(f||`${t.value}`,h,m,f?24:19,f?"mint":"",f?1.2:.8)}s.spray(h,c+.4,{shape:mt,count:9,speed:4,size:.12,life:.36,color:p,add:.5,gravity:0}),s.ring(h,c+.4,.9,.26,p),t.kind==="giant"&&o.kick(-9);break}case"potion_end":s.spray(d.x,d.y+.7,{count:8,speed:2,size:.12,life:.4});break;case"windup":_.windup(t.kind??""),r.show("!",h,c+1.3,30,"hot",.45,t.value);break;case"ember":_.ember(),s.spray(h,c+.24,{shape:ht,count:8,speed:3.4,size:.2,life:.22,color:Fi,add:1,gravity:0}),l.flash(h,c,1,[1,.5,.15],{power:1.8,radius:3,life:.2});break;case"explode":t.kind==="boulder"?(_.bounce(),s.chunks(h,c+.3,10,5),s.spray(h,c+.3,{count:16,speed:4.6,size:.22,life:.46})):(_.boom(),n.hitStop(50),a.shake(.24),s.glow(h,c,2.2,.2,[1,.8,.45],1),s.spray(h,c,{shape:ht,count:20,speed:6.4,size:.55,life:.42,color:Fi,add:1,gravity:-1}),s.spray(h,c,{count:14,speed:4,size:.4,grow:1.6,life:.8,color:[.42,.38,.46],alpha:.6,gravity:-1.4}),s.ring(h,c,1.9,.26,zt),l.flash(h,c,1.4,[1,.6,.2],{power:4,radius:6,life:.4}));break;case"boss_act":t.label==="roar"?(_.roar(),a.shake(.3)):t.label?.endsWith("_windup")?_.windup("boss"):t.label==="breath"?_.ember():t.label==="rest"&&r.show(e.boss?.kind==="dragon"?"CORE OPEN!":"NOW!",h,c+3.8,26,"mint",1.2);break;case"boss_hit":{const f=t.value??1;if(_.bossHit(f),n.hitStop(f>1?80:40),a.shake(f>1?.27:.1),this.boss.hit(),!e.boss?.alive)break;r.show(`-${f}`,h,c+.8,24+f*3,"hot",1),s.spray(h,c,{shape:mt,count:14,speed:9,size:.18,life:.3,color:zt,add:.7,gravity:0}),s.spray(h,c,{count:14,speed:5,size:.24,life:.5,color:e.boss?.kind==="dragon"?Fi:ut}),s.ring(h,c,1.7,.28,ut);break}case"boss_slam":_.boom(),n.hitStop(60),a.shake(.32),this.boss.kick(5),s.chunks(h,c+.2,16,7),s.spray(h,c+.1,{count:23,speed:6,size:.19,life:.42,spread:1.5,z:-.35}),s.ring(h,c+.3,2.6,.3,ut);break;case"boss_phase":this.boss.phase(),s.ring(h,c+1.8,4,.5,Gi),e.boss?.kind==="yeti"&&this.boss.loseCrown(h,c);break;case"boss_defeat":_.boom(),n.hitStop(90),a.shake(.18),r.clear();break;case"player_hurt":_.hurt(),n.hitStop(80),a.shake(.3),o.kick(-8),s.spray(h,c+.7,{shape:mt,count:12,speed:8,size:.17,life:.3,color:Gi,add:.4,gravity:0}),s.spray(h,c+.7,{count:9,speed:4.4,size:.115,life:.36,z:-.22}),s.ring(h,c+.7,1.1,.215,Gi,.76);break;case"respawn":o.reset(),o.kick(4),s.spray(h,c+.6,{count:12,speed:3.4,size:.11,life:.5,z:-.16}),s.ring(h,c+.6,1.3,.32,It);break;case"wraith_spawn":_.hurry(),r.show("HURRY!",0,2,48,"mint",1.8);break;case"all_clear":_.clear(),a.shake(.2),r.show("PERFECT SWEEP!",0,1.4,50,"gold",2),r.show("+20,000",0,0,34,"gold",1.8);for(let f=0;f<5;f++)s.spray(-6+f*3,2.5,{shape:mt,count:12,speed:8,size:.16,life:.7,color:zt,add:.5});break;case"stage_clear":_.clear(),this.wonT=0,s.spray(d.x,d.y+1,{shape:mt,count:16,speed:7,size:.115,life:.65,z:-.35,color:zt,add:.4});break;case"game_over":o.defeat(),_.lose();break}}stats(){const t=this.screen.renderer.info.render;return{calls:t.calls,triangles:t.triangles,cpu:this.cpu}}}const Rp={walker:"A grumble rammed you. It crouches before it charges: jump then.",spitter:"Too close to a spitter. Throw snow from a distance.",jumper:"A spring-head landed on you. Keep moving while it is in the air.",bat:"A bat swooped in. It aims at where you stand: step aside.",bombminion:"You touched a live bomb. Three snow hits put it out.",bomb:"The bomb went off. Snow puts the fuse out.",ember:"An ember caught you. Jump when the mouth opens.",fireball:"The dragon’s fire got you. There is a gap between the flames.",boulder:"A boulder hit you. Watch where it comes down.",wave:"The shockwave got you. Jump when the King’s fists land.",fire:"You stood in the fire. Leave the glowing spot in time.",yeti:"The Yeti King is too heavy to wrestle. Roll balls at him.",dragon:"The dragon flew into you. Leave its row when it takes aim.",wraith:"Too slow! The wind wraith comes when a stage takes long."};_.listen();const F=new df(0);F.autoFrost=ct.getSettings().autoAction["frost-roll"];let Pt=!1,Wn=!1,os=!1,ws=0,xe=null;const jo=new Set,nt=new Qd({gameId:"frost-roll",title:"Frost Roll",eyebrow:"01 · SNOW CASTLE",subtitle:"Three snow hits make a ball. Move up to it and tap to kick.",accentColor:"#2f7fc1",stageCount:Tt.length,bossStages:Tt.flatMap((i,t)=>i.boss?[t]:[]),controlsHint:"← → Move · Space or ↑ Jump · J or Click Throw / Kick · ↓ + J High kick · ↓ + Jump Drop down · P Pause",autoActionLabel:"AUTO THROW",onStartStage:i=>{i===0&&!Rd()?tl():bs(i)},onRetry:()=>{F.retry(),pi()},onNext:()=>{F.nextStage(),pi()},onPauseToggle:i=>{i&&!Pt||bt.setPaused(i)},onAutoActionToggle:i=>{F.autoFrost=i}});Pe("Loading Snow Castle...");const ys=new Ul($l),Vr=ys.mountTouchControls(nt.appEl,{actionALabel:"SNOW",jumpLabel:"JUMP",accentColor:"#2f7fc1",layout:"platform",showUpDown:!0}),qr=new Gl(Vr),Jr=new Xl(nt.appEl,()=>Pt&&!_e&&!we&&!bt.isPaused()),ie=()=>{ys.clear(),qr.clear(),Jr.clear()};window.addEventListener("orientationchange",ie);const Ke=new cc(nt.stageWrap,Vr,()=>{Nr(),bs(0)});nt.onTutorial=tl;nt.onLeaveFloor=()=>{Pt=!1,xe=null,Ke.hide(),window.clearTimeout(ws),ie(),_.pause(!0),bt.setPaused(!1)};const sn=new nf(nt.extraHud),Zr=new af(nt.appEl),Kt={stage:1,lives:3,score:0,best:0,potions:{speed:0,power:0,range:0,giant:0},boss:null},Jt={name:"",hp:1,max:1,marks:[],open:!1,chip:0,safe:!1,kind:"yeti"};let _t,_e=!0,rs=!1;function Qr(){rs&&(rs=!1,_t.screen.resize())}let we=!1,ce=!1,ls,Qi=!1;const qt=()=>new Promise(i=>{ls=i});nt.stageWrap.addEventListener("click",i=>{i.target.closest("#r5-stages-btn")&&(Pt=!1,xe=null,Ke.hide(),ie())},!0);function bs(i){F.startRun(i),pi()}function tl(){F.startPractice(),pi()}function el(){const i=xe,t=ai[Math.min(i.index,ai.length-1)],e=matchMedia("(max-width: 900px), (pointer: coarse)").matches;Ke.lesson(i.index+1,ai.length,e?t.touch:t.keys,i.praise>0,t.glow)}function Ip(i){if(xe?.update(i)){if(!xe.done)return el();Nr(),xe=null,Pt=!1,ie(),Ke.show(Ld,()=>bs(0))}}function pi(){if(window.clearTimeout(ws),os=!1,ie(),nt.hideModal(),xe=null,Ke.hide(),we||ce||!_t.activate(F.stage)){Pt=!1,_.pause(!0),ui(!0);return}il(),ks()}async function ui(i){_e=!0,Qi=document.hidden;const t=F.stage;try{i&&!we?await _l(t,qt):Pe("Restoring the picture..."),await qt(),i&&!_t.ready(t)&&await _t.prepare(t,qt);do ce&&(ce=!1,await _t.reheat(qt)),await qt(),Qr(),i&&il(),_t.draw(F,i?1:ji,0),vs(0),await qt(),ce||(await Cl(qt),ce||Vo(),await qt());while(ce);_e=!1,i&&(ks(),(Qi||document.hidden)&&bt.setPaused(!0))}catch(e){if(we)return await qt(),ui(i);Jo(e,()=>{ui(i)})}}function il(){nt.stageWrap.classList.toggle("fr-practice",F.practice);const i=F.boss;i&&(Jt.marks=i.kind==="yeti"?[Sr/i.maxHp]:[Ar/i.maxHp,Lr/i.maxHp]),_t.setStage(),sn.reset(),Zr.start(F)}function ks(){ie();const i=F.boss?.kind;if(i&&!jo.has(i)){Pt=!1,_.pause(!0),Ke.show(Pd[i],()=>{jo.add(i),ks()},i);return}Pt=!0,bt.setPaused(!1),_.start(F.stage.boss?"boss":F.stage.theme),F.practice?(xe=new Id(F),el()):nt.showFloorBanner(F.stage);const t="frost-floor-"+F.stage.id;performance.clearMarks(t),performance.mark(t)}function Np(i){for(const t of i)if(t.type==="all_clear"&&(os=!0),t.type==="stage_clear"){Pt=!1;const e=ct.getProgress("frost-roll").bestTimesMs[F.stageIndex],n=tf(F,e,os);ct.recordStageClear("frost-roll",F.stageIndex,F.score,n.stars,F.time*1e3),ws=window.setTimeout(()=>nt.showWinModal(n),1050)}else t.type==="game_over"&&(Pt=!1,ct.updateHighScore("frost-roll",F.score),nt.showLoseModal({reason:Rp[t.label??""]??"The castle won this one.",score:F.score}))}const bt=new Nd({fixedUpdate:i=>{if(!Pt||_e||we||bt.isPaused())return;const t=Jr.sample(qr.sample(ys.sample(i)));if(t.pausePressed){bt.setPaused(!0);return}if(t.rewindPressed){F.retry(),pi();return}F.step(i,t);const e=F.drain();_.prepare(e,F.player,F.enemies),_t.events(e,F,bt),sn.events(e),_.flush(),Np(e),Ip(i)},render:(i,t)=>{if(we)return;if(_e){const n=ls;ls=void 0,n?.();return}Qr(),bt.isPaused()||(ji=i);const e=bt.isPaused()?0:bt.isInHitStop()?t*.25:t;Pt&&!bt.isPaused()&&_t.screen.pace(t),_t.draw(F,ji,e),Pt&&!bt.isPaused()&&Zr.frame(F,_t.screen,ji),vs(bt.isPaused()?0:t)},onPauseChange:i=>{i&&ie(),Pt&&_.pause(i),i&&Pt&&!nt.isModalOpen()&&nt.pauseFloor(F)}});function vs(i){const t=F.player;Wn!==t.y<-5.5&&(Wn=t.y<-5.5,nt.stageWrap.classList.toggle("fr-wrapping",Wn)),Kt.stage=F.stage.id,Kt.lives=t.lives,Kt.score=F.score,Kt.best=F.bestChain,Kt.potions.speed=t.speedT,Kt.potions.power=t.powerT,Kt.potions.range=t.rangeT,Kt.potions.giant=t.giantT;const e=F.boss;Kt.boss=e?Jt:null,e&&(Jt.kind=e.kind,Jt.name=e.kind==="yeti"?"YETI KING":"CLOCKWORK DRAGON",Jt.hp=e.hp,Jt.max=e.maxHp,Jt.open=e.act==="rest",Jt.chip=e.chip,Jt.safe=e.act==="roar"||e.act==="enter"),sn.frame(Kt,i)}let ji=1;async function zp(){let i=0,t=!1;nt.hideModal(),document.addEventListener("visibilitychange",()=>{document.hidden&&(Qi=!0)}),window.addEventListener("pagehide",()=>{Qi=!0,ie(),bt.setPaused(!0)}),nt.canvasMount.addEventListener("webglcontextlost",e=>{e.preventDefault(),we=ce=!0,ie(),bt.setPaused(!0),Pe("Restoring the picture..."),i=window.setTimeout(()=>{Pe("The picture could not be restored. Reload the game to try again.",()=>location.reload())},12e3)},!0),nt.canvasMount.addEventListener("webglcontextrestored",()=>{clearTimeout(i),we=!1,t&&!_e&&ui(!1)},!0),cf(nt.stageWrap),_t=await gs.create(nt.canvasMount,nt.stageWrap,sn,F.stage,Pe),new ResizeObserver(()=>{rs=!0}).observe(nt.canvasMount),_t.setStage(),_t.draw(F,1,0),vs(0),t=!0,bt.start(),ce&&await ui(!1),_e=!1,nt.showTitleScreen(),Vo(),performance.mark("frost-play-ready"),_t.prefetch()}zp().catch(i=>Jo(i));
