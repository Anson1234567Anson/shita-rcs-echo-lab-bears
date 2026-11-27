/* Bubu & Dudu live mascots. Decorative only: every bear is aria-hidden and the app works without this file
   (the static CSS-background bears in index.html stay as the fallback).
   Motion is off when the OS asks for reduced motion or the footer toggle is off; reactions then change
   expression without moving. Only transform/opacity are animated. */
(function(){
"use strict";
const doc=document,root=doc.documentElement;
const $=(s,r=doc)=>r.querySelector(s),$$=(s,r=doc)=>[...r.querySelectorAll(s)];
const INK="#3b2a24",DARK="#2b211d";
const ART={
 bubu:{ex:[28,92],ear:DARK,inner:null,head:"#fff",cheek:"#ffb7c3",paw:DARK,eyes:"open"},
 dudu:{ex:[26,94],ear:"#b98463",inner:"#8a5a3c",head:"#c99573",cheek:"#f6c86a",paw:"#b98463",eyes:"happy"}};
const HEART='<svg viewBox="0 0 24 22" aria-hidden="true" focusable="false"><path d="M12 21C5 15 1 11 1 6.5A5.5 5.5 0 0 1 12 4a5.5 5.5 0 0 1 11 2.5C23 11 19 15 12 21z" fill="#f47f95"/></svg>';

function bearSVG(who){const a=ART[who]||ART.bubu;
 const ear=(x,side)=>`<g class="b-ear b-ear-${side}"><circle cx="${x}" cy="26" r="14" fill="${a.ear}" stroke="${INK}" stroke-width="4"/>${a.inner?`<circle cx="${x}" cy="26" r="6" fill="${a.inner}"/>`:""}</g>`;
 const paw=(x,side)=>`<g class="b-paw b-paw-${side}"><ellipse cx="${x}" cy="100" rx="11" ry="9" fill="${a.paw}" stroke="${INK}" stroke-width="4"/></g>`;
 return `<svg class="bear bear-${who}" data-eyes="${a.eyes}" viewBox="-8 -6 136 124" aria-hidden="true" focusable="false"><g class="b-all">${ear(a.ex[0],"l")}${ear(a.ex[1],"r")}
<ellipse cx="60" cy="62" rx="48" ry="42" fill="${a.head}" stroke="${INK}" stroke-width="4"/>
<g class="b-eyes b-open" fill="${DARK}"><circle cx="44" cy="60" r="5"/><circle cx="76" cy="60" r="5"/></g>
<path class="b-eyes b-happy" d="M38 61q6-7 12 0M70 61q6-7 12 0" fill="none" stroke="${DARK}" stroke-width="3.5" stroke-linecap="round"/>
<g class="b-cheeks" fill="${a.cheek}"><ellipse cx="32" cy="74" rx="9" ry="6"/><ellipse cx="88" cy="74" rx="9" ry="6"/></g>
<path class="b-mouth" d="M53 70q3.5 5 7 0q3.5 5 7 0" fill="none" stroke="${DARK}" stroke-width="3" stroke-linecap="round"/>
<ellipse class="b-mouth-o" cx="60" cy="74" rx="4.5" ry="5.5" fill="#b23a55" stroke="${DARK}" stroke-width="2.5"/>
<path class="b-drop" d="M103 30q6 9 0 12q-6-3 0-12z" fill="#8fd3f4" stroke="${INK}" stroke-width="2"/>
${paw(24,"l")}${paw(96,"r")}</g></svg>`}

const CSS=`
.bears-live .view-head::after,.bears-live .bear-hero::after,.bears-live .brand-name::before,.bears-live .srs::before,.bears-live .q::before{content:none}
.bears-live .bear-foot .pair{background:none;width:auto;height:auto;display:flex;justify-content:center;margin-bottom:8px}
.bear-pair,.bear-solo,.bear-peek,.bear-react{position:relative;display:inline-flex;align-items:flex-end;line-height:0;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
.bear-pair,.bear-solo{cursor:pointer;touch-action:manipulation}
.bear-wrap{position:relative;display:inline-flex}
.bear-pair{gap:4px;--bw:42px}
.bear-slot{display:inline-block;width:var(--bw,42px);transform-origin:50% 100%;will-change:transform}
.bear{display:block;width:100%;height:auto;overflow:visible}
.bear-mid{position:absolute;left:50%;top:-4px;width:16px;margin-left:-8px;transform-origin:50% 60%}
.bear-mid svg,.bear-fx svg{display:block;width:100%;height:auto}
.bear-fx{position:absolute;left:50%;top:6px;width:0;height:0;pointer-events:none}
.bear-fx i{position:absolute;left:-7px;top:-7px;width:14px;opacity:0;animation:bear-heart-up 1.1s ease-out forwards}
.bear-zzz{position:absolute;right:-4px;top:-10px;font:700 12px/1 var(--f-display,system-ui);color:var(--muted,#7a6457);display:none;pointer-events:none}
.bear-zzz b{display:inline-block;opacity:0}
.view-head>.bear-pair{position:absolute;right:0;top:0}
.bear-hero>.bear-pair{position:absolute;right:16px;bottom:12px;--bw:36px}
.bear-foot .bear-pair{--bw:46px;gap:14px}
.bear-solo{--bw:27px;align-self:center;margin-right:6px;vertical-align:-3px}
.bears-live .brand-name .bear-solo{display:inline-flex;font-size:inherit}
.bears-live .brand-name .bear-slot{display:inline-block;font-size:inherit}
.bears-live .bear-hero p{padding-right:88px}
.bear-peek{position:absolute;top:-28px;right:18px;--bw:30px;pointer-events:none;gap:2px;align-items:flex-start}
.bear-peek .bear-mid{position:static;margin:0;width:13px}
.bear-peek .bear-slot{animation:bear-peek .55s cubic-bezier(.3,1.5,.5,1) both}
.explain.has-bear{position:relative;margin-top:30px}
.bear-react{position:absolute;right:12px;bottom:calc(100% - 9px);--bw:46px;gap:8px;align-items:center;pointer-events:none}
.bear-say{font:600 .8rem/1.2 var(--f-display,system-ui);color:var(--ink,#3b2a24);background:var(--butter,#ffe1a8);border:2px solid var(--ink,#3b2a24);border-radius:999px;padding:4px 10px;margin-bottom:10px;white-space:nowrap;animation:bear-pop .35s cubic-bezier(.3,1.6,.5,1) both}
:root[data-theme="dark"] .bear-say{color:#2b1f1a}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]) .bear-say{color:#2b1f1a}}
.bear-say .zh{color:inherit;font-size:1em}
body.show-zh .bear-say .en{display:none}
.sim-tutor>.bear-slot{--bw:46px;flex:none}
.bear-toggle{display:inline-flex;align-items:center;gap:6px;margin-top:10px;font:600 .8rem/1 var(--f-display,system-ui);color:var(--muted,#6b5548);background:var(--panel,#fff);border:2px solid var(--line,#e6c3ba);border-radius:999px;padding:8px 14px;min-height:36px;cursor:pointer}
.bear-toggle[aria-pressed="true"]{border-color:var(--cocoa,#8a5a3c);color:var(--fg,#3b2a24)}

/* part set-up */
.bear .b-ear,.bear .b-eyes,.bear .b-paw,.bear .b-mouth-o,.bear .b-drop,.bear .b-cheeks{transform-box:fill-box;transform-origin:50% 50%}
.bear .b-ear-l{transform-origin:75% 90%}.bear .b-ear-r{transform-origin:25% 90%}
.bear .b-paw{transform-origin:50% 100%}
.bear .b-mouth-o,.bear .b-drop{opacity:0}
.bear[data-eyes="open"] .b-happy,.bear[data-eyes="happy"] .b-open{opacity:0}
.is-happy .bear .b-open{opacity:0}.is-happy .bear .b-happy{opacity:1}
.is-wide .bear .b-open{opacity:1}.is-wide .bear .b-happy{opacity:0}
.is-open-mouth .bear .b-mouth{opacity:0}.is-open-mouth .bear .b-mouth-o{opacity:1}
.is-oops .bear .b-drop{opacity:1}

/* idle life: breathing bob, blinks, ear flicks and a lub-dub heart */
.bear{animation:bear-bob 3.4s ease-in-out infinite}
.bear-dudu{animation-duration:3.9s;animation-delay:-1.3s}
.bear .b-eyes{animation:bear-blink 4.7s linear infinite}
.bear-dudu .b-eyes{animation-duration:6.1s;animation-delay:-2s}
.bear .b-ear-l{animation:bear-ear-l 7.3s ease-in-out infinite}
.bear-dudu .b-ear-r{animation:bear-ear-r 9.1s ease-in-out infinite;animation-delay:-4s}
.bear-mid{animation:bear-beat 1s ease-in-out infinite}
@keyframes bear-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.5px)}}
@keyframes bear-blink{0%,93%,100%{transform:scaleY(1)}95.5%,97%{transform:scaleY(.1)}}
@keyframes bear-ear-l{0%,84%,100%{transform:rotate(0)}87%{transform:rotate(-14deg)}90%{transform:rotate(5deg)}93%{transform:rotate(-9deg)}96%{transform:rotate(0)}}
@keyframes bear-ear-r{0%,84%,100%{transform:rotate(0)}87%{transform:rotate(14deg)}90%{transform:rotate(-5deg)}93%{transform:rotate(9deg)}96%{transform:rotate(0)}}
@keyframes bear-beat{0%,40%,100%{transform:scale(1)}8%{transform:scale(1.3)}16%{transform:scale(1)}26%{transform:scale(1.18)}}

/* reactions (class goes on the slot or pair, removed by a timer) */
.is-cheer{animation:bear-jump .95s cubic-bezier(.3,.6,.4,1) both}
.is-cheer .b-paw-l{animation:bear-paw-up-l .95s ease-out both}.is-cheer .b-paw-r{animation:bear-paw-up-r .95s ease-out both}
.is-hop{animation:bear-hop .5s ease-out both}
.is-wave .bear-bubu .b-paw-l,.is-wave .bear-dudu .b-paw-r{animation:bear-wave-l 1.5s ease-in-out both}
.is-wave .bear-dudu .b-paw-r{animation-name:bear-wave-r}
.is-wave{animation:bear-tilt-in 1.5s ease-in-out both}
.is-oops{animation:bear-oops 1.5s ease-in-out both}
.is-oops .b-drop{animation:bear-drop 1.5s ease-in both}
.is-nod{animation:bear-nod .7s ease-in-out both}
.is-talk .b-mouth-o{animation:bear-talk 1.1s steps(1) both}.is-talk .b-mouth{animation:bear-talk-m 1.1s steps(1) both}
.is-talk{animation:bear-nod .55s ease-in-out 2 both}
.is-lean-r{animation:bear-lean-r 1.6s ease-in-out both}.is-lean-l{animation:bear-lean-l 1.6s ease-in-out both}
.is-nuzzle .bear-mid{animation:bear-swell 1.6s ease-in-out both}
.is-nuzzle .b-cheeks{animation:bear-blush 1.6s ease-in-out both}
@keyframes bear-jump{0%{transform:none}12%{transform:translateY(2px) scale(1.1,.88)}36%{transform:translateY(-17px) scale(.94,1.07)}56%{transform:translateY(0) scale(1.08,.92)}72%{transform:translateY(-7px) scale(.98,1.03)}88%{transform:translateY(0) scale(1.03,.97)}100%{transform:none}}
@keyframes bear-hop{0%,100%{transform:none}20%{transform:scale(1.07,.92)}55%{transform:translateY(-8px) scale(.97,1.04)}80%{transform:scale(1.04,.96)}}
@keyframes bear-paw-up-l{0%,100%{transform:none}25%,80%{transform:translate(-12px,-44px) rotate(-28deg)}52%{transform:translate(-13px,-50px) rotate(-10deg)}}
@keyframes bear-paw-up-r{0%,100%{transform:none}25%,80%{transform:translate(12px,-44px) rotate(28deg)}52%{transform:translate(13px,-50px) rotate(10deg)}}
@keyframes bear-wave-l{0%,100%{transform:none}14%{transform:translate(-14px,-40px) rotate(-30deg)}28%{transform:translate(-14px,-40px) rotate(12deg)}42%{transform:translate(-14px,-40px) rotate(-30deg)}56%{transform:translate(-14px,-40px) rotate(12deg)}70%{transform:translate(-14px,-40px) rotate(-30deg)}84%{transform:translate(-14px,-40px) rotate(0)}}
@keyframes bear-wave-r{0%,100%{transform:none}14%{transform:translate(14px,-40px) rotate(30deg)}28%{transform:translate(14px,-40px) rotate(-12deg)}42%{transform:translate(14px,-40px) rotate(30deg)}56%{transform:translate(14px,-40px) rotate(-12deg)}70%{transform:translate(14px,-40px) rotate(30deg)}84%{transform:translate(14px,-40px) rotate(0)}}
@keyframes bear-tilt-in{0%,100%{transform:none}14%,84%{transform:rotate(4deg)}}
@keyframes bear-oops{0%,100%{transform:none}18%{transform:rotate(-10deg)}34%{transform:rotate(-7deg)}50%{transform:rotate(-10deg)}70%{transform:rotate(-8deg) translateY(2px)}86%{transform:rotate(-8deg)}}
@keyframes bear-drop{0%,10%{opacity:0;transform:translateY(-4px)}25%,60%{opacity:1;transform:none}100%{opacity:0;transform:translateY(12px)}}
@keyframes bear-nod{0%,100%{transform:none}35%{transform:rotate(7deg) translateY(1px)}70%{transform:rotate(-3deg)}}
@keyframes bear-talk{0%,36%,72%{opacity:1}18%,54%,90%,100%{opacity:0}}
@keyframes bear-talk-m{0%,36%,72%{opacity:0}18%,54%,90%,100%{opacity:1}}
@keyframes bear-lean-r{0%,100%{transform:none}30%,70%{transform:translateX(6px) rotate(11deg)}50%{transform:translateX(7px) rotate(13deg) translateY(-1px)}}
@keyframes bear-lean-l{0%,100%{transform:none}30%,70%{transform:translateX(-6px) rotate(-11deg)}50%{transform:translateX(-7px) rotate(-13deg) translateY(-1px)}}
@keyframes bear-swell{0%,100%{transform:scale(1)}30%,70%{transform:translateY(-7px) scale(1.5)}50%{transform:translateY(-9px) scale(1.7)}}
@keyframes bear-blush{0%,100%{transform:scale(1)}40%,70%{transform:scale(1.25)}}
@keyframes bear-heart-up{0%{opacity:0;transform:translate(0,0) scale(.3)}18%{opacity:1}70%{opacity:1}100%{opacity:0;transform:translate(var(--dx,0px),var(--dy,-40px)) scale(1) rotate(var(--rot,0deg))}}
@keyframes bear-peek{0%{transform:translateY(70%) scale(.9);opacity:0}100%{transform:none;opacity:1}}
@keyframes bear-pop{0%{transform:scale(.4);opacity:0}100%{transform:none;opacity:1}}

/* nap time after a quiet minute */
.bears-sleepy .bear-pair .bear{animation:bear-breathe 4.4s ease-in-out infinite}
.bears-sleepy .bear-pair .b-eyes,.bears-sleepy .bear-pair .b-ear{animation:none}
.bears-sleepy .bear-pair .b-eyes{transform:scaleY(.12)}
.bears-sleepy .bear-pair .bear-mid{animation-duration:1.6s}
.bears-sleepy .bear-zzz{display:block}
.bears-sleepy .bear-zzz b{animation:bear-zzz 3s ease-out infinite}
.bears-sleepy .bear-zzz b:nth-child(2){animation-delay:1s}.bears-sleepy .bear-zzz b:nth-child(3){animation-delay:2s}
@keyframes bear-breathe{0%,100%{transform:scale(1,1)}50%{transform:scale(1.03,.96) translateY(1px)}}
@keyframes bear-zzz{0%{opacity:0;transform:translate(0,4px) scale(.6)}25%{opacity:1}100%{opacity:0;transform:translate(9px,-16px) scale(1.15)}}

/* motion off: OS reduced-motion or the footer toggle */
.bears-still .bear,.bears-still .bear *,.bears-still .bear-slot,.bears-still .bear-mid,.bears-still .bear-say,.bears-still .bear-zzz b{animation:none!important}
.bears-still .bear-zzz,.bears-still .bear-fx{display:none!important}
`;

/* ---------- state ---------- */
const mq=window.matchMedia?matchMedia("(prefers-reduced-motion: reduce)"):{matches:false};
const KEY="rcs-bears";
let pref=null;try{pref=localStorage.getItem(KEY)}catch(e){}
const motionOK=()=>pref==="1"||(pref!=="0"&&!mq.matches);
function applyMotion(){root.classList.toggle("bears-still",!motionOK());if(!motionOK())root.classList.remove("bears-sleepy");
 const b=$(".bear-toggle");if(b){const on=motionOK();b.setAttribute("aria-pressed",on);b.querySelector("span").textContent=on?"on":"off"}}

/* ---------- builders ---------- */
const el=(cls,html)=>{const s=doc.createElement("span");s.className=cls;s.setAttribute("aria-hidden","true");if(html!=null)s.innerHTML=html;return s};
const slot=who=>`<span class="bear-slot" data-bear="${who}">${bearSVG(who)}</span>`;
const pairHTML=()=>`${slot("bubu")}<span class="bear-mid">${HEART}</span>${slot("dudu")}<span class="bear-fx"></span><span class="bear-zzz"><b>z</b><b>z</b><b>Z</b></span>`;
const pair=()=>el("bear-pair",pairHTML());

/* ---------- playing reactions ---------- */
const timers=new WeakMap();
function play(node,cls,ms){if(!node)return;const all=cls.split(" ");clearTimeout(timers.get(node));
 node.className=node.className.split(" ").filter(c=>!c.startsWith("is-")).join(" ");void node.offsetWidth;node.classList.add(...all);
 timers.set(node,setTimeout(()=>node.classList.remove(...all),ms))}
function hearts(host,n){if(!host||!motionOK())return;let fx=host.querySelector(":scope>.bear-fx");if(!fx){fx=el("bear-fx");host.appendChild(fx)}
 for(let i=0;i<n;i++){const h=doc.createElement("i");const spread=n>1?(i/(n-1)-.5):0;
  h.style.setProperty("--dx",Math.round(spread*70+(Math.random()-.5)*14)+"px");h.style.setProperty("--dy",-(34+Math.round(Math.random()*26))+"px");
  h.style.setProperty("--rot",Math.round((Math.random()-.5)*50)+"deg");h.style.animationDelay=(i*70)+"ms";h.innerHTML=HEART;
  h.addEventListener("animationend",()=>h.remove());fx.appendChild(h);setTimeout(()=>h.remove(),2200)}}
const slots=p=>p?[p.querySelector('[data-bear="bubu"]'),p.querySelector('[data-bear="dudu"]')]:[];
function cheerPair(p,n){const [b,d]=slots(p);play(b,"is-cheer is-happy is-open-mouth",950);setTimeout(()=>play(d,"is-cheer is-happy is-open-mouth",950),140);hearts(p,n||5)}
function nuzzle(p){const [b,d]=slots(p);if(!b||!d)return;play(p,"is-nuzzle",1600);play(b,"is-lean-r is-happy",1600);play(d,"is-lean-l is-happy",1600);setTimeout(()=>hearts(p,3),500)}
function wavePair(p){const [b,d]=slots(p);play(b,"is-wave is-happy",1500);setTimeout(()=>play(d,"is-hop",500),350);setTimeout(()=>play(d,"is-wave",1500),900)}
const headPair=()=>$("#main .view-head .bear-pair")||$("#main .bear-hero .bear-pair")||$(".bear-foot .bear-pair");

function say(en,zh){return `<span class="bear-say"><span class="en">${en}</span><span class="zh">${zh}</span></span>`}
function reactIn(host,who,cls,ms,en,zh,n){if(!host)return;const old=host.querySelector(":scope>.bear-react");if(old)old.remove();
 host.classList.add("has-bear");const r=el("bear-react",say(en,zh)+`<span class="bear-wrap">${slot(who)}<span class="bear-fx"></span></span>`);host.appendChild(r);
 play(r.querySelector(".bear-slot"),cls,ms);if(n)hearts(r.querySelector(".bear-wrap"),n)}

/* Public reactions. Every call is safe to ignore: unknown types and missing elements do nothing. */
function react(type,target,n){decorate();const p=headPair();
 switch(type){
  case"correct":reactIn(target,"bubu","is-cheer is-happy is-open-mouth",950,n>=3?n+" in a row!":"Yay!",n>=3?n+" 連中！":"好叻！",n>=3?7:4);break;
  case"wrong":reactIn(target,"dudu","is-oops is-wide",1500,"Keep going!","加油！",0);break;
  case"party":cheerPair(p,9);setTimeout(()=>cheerPair(p,7),1000);break;
  case"hug":nuzzle(p);break;
  case"good":{const [b,d]=slots(p);const s=Math.random()<.5?b:d;play(s,"is-hop is-happy",600);hearts(p,2);break}
  case"again":{const [,d]=slots(p);play(d,"is-nod is-wide",700);break}
  case"tick":{const [b,d]=slots(p);play(b,"is-nod is-happy",700);play(d,"is-nod is-happy",700);hearts(p,3);break}
  case"wave":wavePair(p);break;
  case"talk":{const t=target&&target.closest?target.closest(".sim-tutor")||target:null;const s=t&&t.querySelector(".bear-slot");const txt=t&&t.textContent;
   if(s&&t._bearTxt!==txt){if(t._bearTxt!==undefined)play(s,"is-talk",1150);t._bearTxt=txt}break}
 }}

/* ---------- placing bears in the page ---------- */
function decorate(){
 $$("#main .view-head").forEach(h=>{if(!h.querySelector(":scope>.bear-pair"))h.appendChild(pair())});
 $$("#main .bear-hero").forEach(h=>{if(!h.querySelector(":scope>.bear-pair")){const p=pair();h.appendChild(p);setTimeout(()=>wavePair(p),500)}});
 const fp=$(".bear-foot .pair");if(fp&&!fp.firstChild)fp.appendChild(pair());
 const bn=$(".topbar .brand-name");if(bn&&!bn.querySelector(".bear-solo"))bn.insertBefore(el("bear-solo",slot("dudu")),bn.firstChild);
 $$("#main .face:not(.back)>.q,#main .srs").forEach(q=>{if(!q.querySelector(":scope>.bear-peek"))q.appendChild(el("bear-peek",slot("bubu")+`<span class="bear-mid">${HEART}</span>`))});
 $$("#main .sim-tutor>img").forEach(img=>{const who=/dudu/.test(img.getAttribute("src")||"")?"dudu":"bubu";const s=el("bear-slot",bearSVG(who));s.dataset.bear=who;img.replaceWith(s)});
 const ft=$(".bear-foot");if(ft&&!ft.querySelector(".bear-toggle")){const b=doc.createElement("button");b.type="button";b.className="bear-toggle";
  b.innerHTML='Bear animations <i class="zh" style="font-style:normal">熊仔動畫</i>: <span>on</span>';ft.appendChild(doc.createElement("br"));ft.appendChild(b);
  b.addEventListener("click",()=>{pref=motionOK()?"0":"1";try{localStorage.setItem(KEY,pref)}catch(e){}applyMotion();if(motionOK())react("wave")});applyMotion()}
}

/* ---------- taps, idle gestures and naps ---------- */
function onTap(e){const s=e.target.closest&&e.target.closest(".bear-pair .bear-slot,.bear-solo .bear-slot");if(!s)return;
 const p=s.closest(".bear-pair");const r=Math.random();
 if(p&&r<.34)nuzzle(p);else if(r<.67){play(s,"is-cheer is-happy is-open-mouth",950);if(p)hearts(p,3)}else play(s,"is-wave is-happy",1500)}
let lastInput=Date.now(),idleN=0;
function awake(){lastInput=Date.now();if(root.classList.contains("bears-sleepy")){root.classList.remove("bears-sleepy");$$(".bear-pair .bear-slot").forEach(s=>play(s,"is-hop is-wide",600))}}
function tick(){if(!motionOK()||doc.hidden)return;const quiet=Date.now()-lastInput;
 if(quiet>60e3){root.classList.add("bears-sleepy");return}
 if(++idleN%3)return;                                   // an idle gesture roughly every 18 s
 const vis=$$(".bear-pair").filter(p=>{const r=p.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&r.width>0});
 const p=vis[Math.floor(Math.random()*vis.length)];if(!p)return;const [b,d]=slots(p);const r=Math.random();
 if(r<.3)nuzzle(p);else if(r<.55)play(b,"is-wave is-happy",1500);else if(r<.8)play(d,"is-hop",500);else{play(b,"is-nod",700);play(d,"is-nod",700)}}

function init(){if(root.classList.contains("bears-live"))return;
 const st=doc.createElement("style");st.id="bear-css";st.textContent=CSS;doc.head.appendChild(st);root.classList.add("bears-live");applyMotion();decorate();
 const main=$("#main");let raf=0;
 if(main&&window.MutationObserver)new MutationObserver(()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;decorate()})}).observe(main,{childList:true,subtree:true});
 doc.addEventListener("click",onTap);
 ["pointerdown","keydown","scroll","touchstart"].forEach(t=>addEventListener(t,awake,{passive:true,capture:true}));
 if(mq.addEventListener)mq.addEventListener("change",applyMotion);
 setInterval(tick,6000)}

window.RCSBear={react,decorate,svg:bearSVG,motionOK};
if(doc.readyState==="loading")doc.addEventListener("DOMContentLoaded",init);else init();
})();
