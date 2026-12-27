// Text + UI-mockup reels, no character. Pro motion: animated bg, kinetic text, progress bar, xfade transitions (see xfade.py).
const fs = require('fs');
const d = s => `style="--d:${s}s"`;
const TR = 0.3; // transition overlap (xfade)

const css = `<style>
.bg1{animation:drift1 6s ease-in-out infinite alternate}.bg2{animation:drift2 7s ease-in-out infinite alternate}
@keyframes drift1{to{transform:translate(220px,160px) scale(1.15)}}@keyframes drift2{to{transform:translate(-200px,-140px) scale(1.1)}}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.035) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.035) 2px,transparent 2px);background-size:90px 90px;
 -webkit-mask-image:radial-gradient(ellipse 70% 60% at 50% 45%,#000 30%,transparent 80%);animation:gmove 4s linear infinite}
@keyframes gmove{to{background-position:0 90px,90px 0}}
.gbar{position:absolute;top:0;left:0;right:0;height:12px;background:rgba(255,255,255,.07);z-index:9}
.gbar i{position:absolute;right:0;top:0;bottom:0;background:linear-gradient(270deg,#7CF0C2,#5BD6FF);width:var(--a);animation:gb var(--dur) linear both}
@keyframes gb{to{width:var(--b)}}
.lbl{position:absolute;top:80px;left:50%;transform:translateX(-50%);background:rgba(124,240,194,.12);border:3px solid #7CF0C2;color:#7CF0C2;border-radius:50px;padding:6px 34px;font-size:40px;font-weight:900;z-index:5;white-space:nowrap}
.hookt{position:absolute;top:190px;left:60px;right:60px;text-align:center;z-index:5}
.hookt .t{font-size:124px;line-height:1.15;font-weight:900;text-shadow:0 10px 40px rgba(0,0,0,.5)}
.hookt .t .m{color:#7CF0C2}.hookt .t .r{color:#FF7A7A}
.hookt .s{margin-top:22px;font-size:54px;font-weight:800;color:#C9D1E3}
.hl-under{position:relative;display:inline-block}
.hl-under:after{content:"";position:absolute;left:0;right:0;bottom:6px;height:22px;background:rgba(124,240,194,.28);border-radius:10px;z-index:-1;transform-origin:right;animation:ul .5s ease-out both;animation-delay:var(--d,.2s)}
@keyframes ul{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.step{position:absolute;top:110px;right:80px;display:flex;align-items:center;gap:20px;z-index:5;animation:side .35s both}
.step b{width:96px;height:96px;border-radius:28px;background:#7CF0C2;color:#0E1424;display:flex;align-items:center;justify-content:center;font-size:64px;font-weight:900}
.step span{font-size:42px;color:#8D97B0;font-weight:800}
.ttl{position:absolute;top:240px;right:80px;left:80px;font-size:80px;font-weight:900;line-height:1.2;z-index:5}
.ttl .m{color:#7CF0C2}
.w{display:inline-block;animation:wup .4s cubic-bezier(.2,.9,.3,1.2) both;animation-delay:var(--d)}
@keyframes wup{from{opacity:0;transform:translateY(50px) scale(.9);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}
.card{position:absolute;background:#151D33;border:3px solid #2C3858;border-radius:40px;z-index:4;box-shadow:0 30px 80px rgba(0,0,0,.45)}
.inz{animation:inz .45s cubic-bezier(.2,.9,.3,1.15) both;animation-delay:var(--d,0s)}
@keyframes inz{from{opacity:0;transform:translateY(80px) scale(.92)}to{opacity:1;transform:none}}
.check{position:absolute;top:470px;right:80px;left:80px;display:flex;flex-direction:column;gap:26px;z-index:4}
.ck{background:#151D33;border:3px solid #2C3858;border-radius:32px;padding:30px 36px;font-size:58px;font-weight:800;display:flex;align-items:center;gap:26px;animation:side .4s cubic-bezier(.2,.8,.3,1) both;animation-delay:var(--d)}
.ck.bad{border-color:#7A3A4A;color:#FFB3B3;background:#24182A}
.box{width:72px;height:72px;border-radius:18px;border:5px solid #8D97B0;flex:none;position:relative}
.box i{position:absolute;inset:-5px;border-radius:18px;background:#7CF0C2;display:flex;align-items:center;justify-content:center;color:#0E1424;font-style:normal;font-size:52px;font-weight:900;opacity:0;transform:scale(.3);animation:tick .25s cubic-bezier(.2,.9,.3,1.4) both;animation-delay:var(--d2)}
.box.x i{background:#FF6B6B;color:#fff}
@keyframes tick{to{opacity:1;transform:none}}
.crumbs{position:absolute;top:470px;right:80px;left:80px;display:flex;flex-wrap:wrap;gap:16px;align-items:center;z-index:4}
.crumb{background:#151D33;border:3px solid #33406A;border-radius:28px;padding:16px 30px;font-size:50px;font-weight:900;animation:pop .35s cubic-bezier(.2,.9,.3,1.3) both;animation-delay:var(--d)}
.arr{font-size:50px;color:#7CF0C2;font-weight:900;animation:pop .3s both;animation-delay:var(--d)}
.menu{top:720px;right:80px;left:80px;padding:34px}
.menu h4{font-size:46px;color:#C9D1E3;margin:0 14px 16px}
.rows{position:relative}
.it{position:relative;z-index:1;height:120px;display:flex;align-items:center;gap:24px;padding:0 30px;font-size:58px;font-weight:800}
.hlr{position:absolute;right:0;left:0;top:240px;height:120px;border-radius:28px;background:rgba(255,107,107,.16);border:4px solid #FF6B6B;animation:mvr .35s ease both;animation-delay:var(--d)}
@keyframes mvr{to{top:120px;background:rgba(124,240,194,.16);border-color:#7CF0C2}}
.tapc{position:absolute;font-size:110px;z-index:7;animation:tapc .7s cubic-bezier(.3,.8,.3,1) both;animation-delay:var(--d)}
@keyframes tapc{0%{opacity:0;transform:translate(160px,220px)}70%{opacity:1;transform:none}85%{transform:scale(.85)}100%{opacity:1;transform:none}}
.ripple{position:absolute;width:60px;height:60px;border-radius:50%;border:6px solid #7CF0C2;z-index:6;opacity:0;animation:rip .6s ease-out both;animation-delay:var(--d)}
@keyframes rip{0%{opacity:.9;transform:scale(.3)}100%{opacity:0;transform:scale(3)}}
.tm{top:470px;right:80px;left:80px;padding:34px 36px}
.tm h4{font-size:44px;color:#C9D1E3;margin-bottom:18px}
.tr{display:flex;justify-content:space-between;align-items:center;height:116px;padding:0 28px;border-radius:24px;font-size:54px;font-weight:800}
.tr b{direction:ltr;font-weight:900}
.tr.hot{background:rgba(255,107,107,.16);border:4px solid #FF6B6B;animation:gone .3s both;animation-delay:var(--d3)}
.tr.hot b{color:#FF8A8A}
@keyframes gone{to{opacity:.12;transform:translateX(-80px)}}
.endbtn{margin-top:24px;text-align:center;background:#7CF0C2;color:#0E1424;border-radius:28px;padding:20px;font-size:56px;font-weight:900;opacity:0;animation:pop .35s both, tapb .3s both;animation-delay:var(--d2),calc(var(--d2) + .45s)}
@keyframes tapb{50%{transform:scale(.92)}100%{transform:none}}
.meter{position:absolute;top:1130px;right:80px;left:80px;z-index:4}
.meter .lb{display:flex;justify-content:space-between;font-size:50px;font-weight:900;margin-bottom:18px;height:70px;position:relative}
.meter .lb span{position:absolute;right:0}
.meter .bar{height:36px;border-radius:20px;background:#26314F;overflow:hidden}
.meter .bar i{display:block;height:100%;width:92%;background:linear-gradient(90deg,#FFB86B,#FF5E5E);animation:cool .8s ease-in-out both;animation-delay:var(--d)}
@keyframes cool{to{width:38%;background:linear-gradient(90deg,#7CF0C2,#5BD6FF)}}
.h0{color:#FF8A8A;animation:offx .2s both;animation-delay:var(--d)}.h1{opacity:0;color:#7CF0C2;animation:on .2s both;animation-delay:var(--d)}
@keyframes on{to{opacity:1}}@keyframes offx{to{opacity:0}}
.note{position:absolute;right:80px;left:80px;text-align:center;font-size:44px;color:#C9D1E3;font-weight:800;z-index:4;animation:up .4s both;animation-delay:var(--d)}
/* laptop hook */
.laptop{position:absolute;left:170px;right:170px;top:820px;z-index:3;animation:shakeL .18s linear infinite}
@keyframes shakeL{0%,100%{transform:translateX(0)}50%{transform:translateX(3px)}}
.scr{height:470px;border:16px solid #2E3A5E;border-radius:34px 34px 0 0;background:radial-gradient(circle at 50% 60%,#3A1420,#0B1020 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px}
.scr .deg{font-size:150px;font-weight:900;color:#FF6B6B;direction:ltr;text-shadow:0 0 50px rgba(255,80,80,.6);animation:pulse .7s ease-in-out infinite}
.scr .wr{font-size:44px;color:#FFB3B3;font-weight:900}
.base{height:46px;background:linear-gradient(#56628C,#3A4670);border-radius:0 0 50px 50px;margin:0 -70px}
.heat{position:absolute;top:640px;width:40px;height:200px;border-radius:30px;background:linear-gradient(to top,rgba(255,120,90,.0),rgba(255,120,90,.55),rgba(255,120,90,0));filter:blur(8px);z-index:2;animation:rise 1.2s ease-in infinite}
@keyframes rise{0%{transform:translateY(80px) scaleY(.6);opacity:0}40%{opacity:1}100%{transform:translateY(-180px) scaleY(1.2);opacity:0}}
.fire{position:absolute;font-size:110px;z-index:4;animation:flick .45s ease-in-out infinite alternate}
@keyframes flick{from{transform:translateY(0) scale(1) rotate(-5deg)}to{transform:translateY(-16px) scale(1.12) rotate(5deg)}}
/* calendar hook */
.cal{position:absolute;top:840px;left:150px;right:150px;display:grid;grid-template-columns:repeat(6,1fr);gap:18px;z-index:3;direction:rtl}
.cal i{height:110px;border-radius:24px;background:#1A2340;border:3px solid #2C3858;font-style:normal;font-size:40px;font-weight:900;color:#8D97B0;display:flex;align-items:center;justify-content:center;animation:fillc .2s both;animation-delay:var(--d)}
@keyframes fillc{to{background:#7CF0C2;border-color:#7CF0C2;color:#0E1424}}
.trophy{position:absolute;top:1530px;left:0;right:0;text-align:center;font-size:120px;z-index:4;opacity:0;animation:pop .35s cubic-bezier(.2,.9,.3,1.5) both;animation-delay:2.15s}
/* prompt */
.pwin{top:330px;right:50px;left:50px;padding:0;overflow:hidden;border:5px solid #7CF0C2;box-shadow:0 0 70px rgba(124,240,194,.25)}
.pwin .hd{height:96px;background:#0F2A2A;display:flex;align-items:center;gap:16px;padding:0 34px;font-size:40px;color:#7CF0C2;font-weight:900;direction:ltr}
.pwin .hd i{width:22px;height:22px;border-radius:50%;background:#33406A;display:inline-block}
.pwin .bd{padding:38px 44px;font-size:52px;line-height:1.62;font-weight:700;color:#fff}
.pwin .phd{color:#7CF0C2;font-weight:900}
.stop{position:absolute;top:1330px;left:0;right:0;margin:auto;width:max-content;background:#7CF0C2;color:#0E1424;border-radius:60px;padding:18px 50px;font-size:52px;font-weight:900;z-index:5;animation:pop .4s both, pulse 1.1s ease-in-out infinite;animation-delay:.4s,.8s}
.copy{position:absolute;top:1480px;left:0;right:0;text-align:center;font-size:44px;color:#8D97B0;font-weight:800;z-index:5}
.list{position:absolute;top:470px;right:80px;left:80px;display:flex;flex-direction:column;gap:26px;z-index:4}
.li{background:#151D33;border:3px solid #2C3858;border-radius:32px;padding:30px 36px;font-size:62px;font-weight:900;display:flex;align-items:center;gap:26px;animation:side .4s cubic-bezier(.2,.8,.3,1) both;animation-delay:var(--d)}
.li em{font-style:normal;width:100px;height:100px;border-radius:28px;background:rgba(124,240,194,.14);display:flex;align-items:center;justify-content:center;font-size:58px;flex:none}
.li .m{color:#7CF0C2}
/* comment keyword */
.cmt{top:760px;right:80px;left:80px;padding:34px 38px;display:flex;gap:28px;align-items:flex-start}
.cmt .av{width:110px;height:110px;border-radius:50%;background:linear-gradient(135deg,#7CF0C2,#5BD6FF);flex:none}
.cmt .nm{font-size:40px;color:#8D97B0;font-weight:800;direction:ltr;text-align:right}
.cmt .tx{font-size:84px;font-weight:900;color:#fff;margin-top:6px;overflow:hidden;white-space:nowrap;width:0;animation:typeA .6s steps(6,end) both;animation-delay:var(--d)}
@keyframes typeA{to{width:5.2ch}}
.cmt .hr{margin-right:auto;font-size:64px;align-self:center;animation:pop .3s cubic-bezier(.2,.9,.3,1.6) both;animation-delay:var(--d2)}
.dm{top:1120px;right:80px;left:80px;padding:30px 36px;font-size:52px;font-weight:900;display:flex;align-items:center;gap:22px;border-color:#7CF0C2}
.kwbig{position:absolute;top:470px;left:0;right:0;text-align:center;z-index:5}
.kwbig b{display:inline-block;background:#7CF0C2;color:#0E1424;border-radius:40px;padding:12px 70px;font-size:120px;font-weight:900;animation:pop .4s cubic-bezier(.2,.9,.3,1.4) both, pulse 1.2s ease-in-out .8s infinite}
/* whatsapp phone */
.ph{position:absolute;top:620px;left:200px;width:680px;height:1120px;border-radius:80px;background:#0B141A;border:12px solid #2A3456;overflow:hidden;z-index:3;box-shadow:0 40px 100px rgba(0,0,0,.55)}
.ph .top{height:140px;background:#1F2C34;display:flex;align-items:center;gap:22px;padding:30px 36px 0;font-size:46px;font-weight:800}
.ph .av{width:80px;height:80px;border-radius:50%;background:#7CF0C2;color:#0E1424;display:flex;align-items:center;justify-content:center;font-size:44px;font-weight:900}
.ph .msgs{position:absolute;top:180px;left:30px;right:30px;display:flex;flex-direction:column;gap:22px}
.ph .m1{align-self:flex-end;background:#202C33;border-radius:28px;padding:18px 28px;font-size:44px;max-width:85%}
.ph .m2{align-self:flex-start;background:#005C4B;border-radius:28px;padding:10px 30px;font-size:110px;animation:pop .35s cubic-bezier(.2,.9,.3,1.4) both;animation-delay:var(--d,0s)}
.ph .bar2{position:absolute;bottom:0;left:0;right:0;height:130px;background:#1F2C34;display:flex;align-items:center;padding:0 26px;gap:20px}
.ph .inp{flex:1;height:84px;border-radius:42px;background:#2A3942;color:#8D97B0;font-size:40px;display:flex;align-items:center;padding:0 30px}
.ph .snd{width:88px;height:88px;border-radius:50%;background:#00A884;display:flex;align-items:center;justify-content:center;font-size:44px}
.snow{position:absolute;inset:0;z-index:6;overflow:hidden;opacity:0;animation:on .3s both;animation-delay:var(--s,0s)}
.snow i{position:absolute;top:-70px;color:#fff;font-style:normal;animation:fall linear infinite;text-shadow:0 0 14px rgba(255,255,255,.7)}
@keyframes fall{from{transform:translateY(0) rotate(0)}to{transform:translateY(1250px) rotate(360deg)}}
.tray{position:absolute;left:36px;right:36px;background:#233138;border-radius:70px;padding:16px 20px;display:flex;justify-content:space-around;font-size:80px;z-index:7;animation:pop .35s cubic-bezier(.2,.9,.3,1.3) both;animation-delay:var(--d)}
.tray span{border-radius:50%;padding:4px 12px}
.tray .sel{animation:sel .3s both;animation-delay:var(--d2)}
@keyframes sel{to{background:rgba(124,240,194,.35);transform:scale(1.3)}}
.conf{position:absolute;z-index:8}
.conf b{position:absolute;width:24px;height:40px;border-radius:6px;opacity:0;animation:cf 1.2s ease-out both;animation-delay:var(--d)}
@keyframes cf{0%{opacity:0;transform:translate(0,0)}5%{opacity:1}100%{opacity:0;transform:translate(var(--x),var(--y)) rotate(540deg)}}
.react{position:absolute;font-size:64px;z-index:8;opacity:0;animation:pop .3s both;animation-delay:var(--d)}
.big3{position:absolute;top:470px;right:80px;left:80px;display:flex;flex-direction:column;gap:30px;z-index:4}
.b3{background:#151D33;border:3px solid #2C3858;border-radius:36px;padding:34px 38px;display:flex;align-items:center;gap:30px;font-size:58px;font-weight:900;line-height:1.3;animation:side .4s cubic-bezier(.2,.8,.3,1) both;animation-delay:var(--d)}
.b3 b{width:110px;height:110px;border-radius:30px;background:#7CF0C2;color:#0E1424;display:flex;align-items:center;justify-content:center;font-size:66px;flex:none}
.b3 small{display:block;font-size:42px;color:#8D97B0;font-weight:800}
/* CTA */
.logo{position:absolute;top:240px;left:50%;width:340px;height:340px;margin-left:-170px;z-index:4;animation:pop .45s cubic-bezier(.2,.9,.3,1.4) both}
.logo:before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(#7CF0C2,#5BD6FF,#7CF0C2 60%,transparent 60%);animation:spin 2.4s linear infinite;-webkit-mask:radial-gradient(circle,transparent 58%,#000 60%)}
@keyframes spin{to{transform:rotate(360deg)}}
.logo span{position:absolute;inset:40px;border-radius:50%;background:#151D33;display:flex;align-items:center;justify-content:center;font-size:150px}
.ctaw{position:absolute;top:640px;left:70px;right:70px;display:flex;flex-direction:column;gap:30px;align-items:center;z-index:5;text-align:center}
.ctaw .h2{font-size:76px}
.fbtn{position:relative;background:#7CF0C2;color:#0E1424;border-radius:80px;font-size:72px;font-weight:900;width:560px;height:140px;animation:pop .4s both .55s, tapb .3s ease 1.6s both}
.fbtn span{position:absolute;left:0;right:0;top:0;line-height:140px}
.f0{animation:offx .15s both;animation-delay:1.75s}.f1{opacity:0;animation:on .15s both;animation-delay:1.75s}
.fbtn.done{animation:pop .4s both .55s, tapb .3s ease 1.6s both, toW .2s 1.75s both}
@keyframes toW{to{background:#E9EEF8}}
.spark{position:absolute;font-size:60px;animation:tw 1s ease-in-out infinite;z-index:3}
@keyframes tw{0%,100%{transform:scale(.6) rotate(0);opacity:.4}50%{transform:scale(1.2) rotate(30deg);opacity:1}}
.handle{z-index:9}
</style>`;

const words = (txt, start = 0.05, step = 0.08) => { let m = false, k = 0; return txt.split(' ').map(w => { if (w === '<br>') return '<br>';
  let st = m; if (w.startsWith('*')) { st = true; m = true; w = w.slice(1); } const end = w.endsWith('*'); if (end) { w = w.slice(0, -1); m = false; }
  return `<span class="w${st ? ' m' : ''}" style="--d:${(start + (k++) * step).toFixed(2)}s">${w}</span>`; }).join(' '); };

function build(scenes) {
  const total = scenes.reduce((a, s) => a + s.dur, 0) - TR * (scenes.length - 1);
  let t = 0;
  return { total, scenes: scenes.map((s, i) => {
    const a = (t / total * 100).toFixed(2), b = (Math.min(total, t + s.dur) / total * 100).toFixed(2);
    t += s.dur - TR;
    return { dur: s.dur, raw: true, noHandle: s.noHandle, html: `${css}<div class="grid"></div><div class="gbar"><i style="--a:${a}%;--b:${b}%;--dur:${s.dur}s"></i></div>${s.html}` };
  }) };
}

const cta = (emoji, send, extra = '') => ({ dur: 3.2, noHandle: true, html: `
<div class="logo"><span>${emoji}</span></div>
<div class="spark" style="left:160px;top:300px">✨</div><div class="spark" style="left:860px;top:420px;animation-delay:-.5s">⭐</div>
<div class="ctaw">
 <div class="h2 a-pop">${send}</div>
 <div class="bighandle a-up" ${d(0.2)} >@eng.tasneem.sadi</div>
 <div class="sub a-up" ${d(0.35)}>حيلة ذكاء اصطناعي وتقنية كل يوم ✨</div>
 ${extra ? `<div class="muted a-up" ${d(0.45)}>${extra}</div>` : ''}
 <div class="fbtn done"><span class="f0">تابِع الآن</span><span class="f1">✓ تتابع</span></div>
</div>
<div class="tapc" style="--d:1s;left:640px;top:${extra ? 1240 : 1170}px">👆</div>` });


// ======== 2026-12-27 ========
const x = `<style>
.tbox{position:absolute;right:80px;left:80px;background:#151D33;border:3px solid #2C3858;border-radius:36px;padding:30px 40px;z-index:4;box-shadow:0 30px 80px rgba(0,0,0,.45)}
.tbox .lb{font-size:40px;color:#8D97B0;font-weight:800;margin-bottom:10px}
.tbox .tx{position:relative;height:130px;font-size:100px;font-weight:900;direction:ltr;text-align:left}
.tbox .tx>span{position:absolute;left:0;top:-10px;direction:ltr;unicode-bidi:isolate}
.tbox .bad{color:#FF8A8A}.tbox .good{color:#7CF0C2}
.cur{display:inline-block;width:8px;height:96px;background:#7CF0C2;vertical-align:middle;margin-left:6px;animation:blink .8s steps(1) infinite}
@keyframes blink{50%{opacity:0}}
.kbx{position:absolute;left:0;right:0;z-index:5;display:flex;gap:26px;direction:ltr;justify-content:center;align-items:center;font-size:76px}
.kc{background:#1B2440;border:5px solid #7CF0C2;border-bottom-width:16px;border-radius:28px;padding:18px 48px;color:#fff;font-weight:900;animation:press .3s both;animation-delay:var(--d,9s)}
@keyframes press{50%{transform:translateY(10px);border-bottom-width:6px;background:#2B5A4E}100%{transform:none}}
.kbx .pl{color:#8D97B0}
.orx{position:absolute;left:0;right:0;text-align:center;font-size:46px;color:#C9D1E3;font-weight:800;z-index:5}
.orx b{direction:ltr;display:inline-block;color:#7CF0C2}
.npad{position:absolute;top:560px;left:250px;width:580px;display:grid;grid-template-columns:repeat(4,1fr);gap:18px;direction:ltr;z-index:4;animation:inz .45s cubic-bezier(.2,.9,.3,1.15) both;animation-delay:.15s}
.npad i{height:120px;border-radius:22px;background:#1B2440;border:3px solid #33406A;border-bottom-width:10px;font-style:normal;font-size:50px;font-weight:900;color:#C9D1E3;display:flex;align-items:center;justify-content:center}
.npad i.nl{font-size:30px;line-height:1.1;text-align:center;border-color:#7CF0C2;color:#fff;animation:press .3s both;animation-delay:1.1s}
.led{position:absolute;top:470px;left:250px;display:flex;align-items:center;gap:16px;font-size:36px;color:#8D97B0;font-weight:800;direction:ltr;z-index:4}
.led i{width:34px;height:34px;border-radius:50%;background:#33406A;animation:ledon .1s both;animation-delay:1.25s}
@keyframes ledon{to{background:#7CF0C2;box-shadow:0 0 24px #7CF0C2}}
.tgl{top:760px;right:80px;left:80px;padding:20px 40px}
.tg{display:flex;align-items:center;justify-content:space-between;height:170px;border-bottom:3px solid #26314F}
.tg:last-child{border:none}
.tg .nm{font-size:56px;font-weight:900}.tg .ds{font-size:36px;color:#8D97B0;font-weight:800;margin-top:4px}
.swo{width:190px;height:100px;border-radius:60px;background:#7CF0C2;position:relative;direction:ltr;flex:none;animation:swoff .3s both;animation-delay:var(--d)}
.swo i{position:absolute;top:12px;left:102px;width:76px;height:76px;border-radius:50%;background:#0E1424;animation:knoff .3s both;animation-delay:var(--d)}
@keyframes swoff{to{background:#3A4566}}@keyframes knoff{to{left:12px;background:#E9EEF8}}
.gal{position:absolute;top:170px;left:24px;right:24px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.gal i{height:200px;border-radius:14px;font-style:normal;display:flex;align-items:center;justify-content:center;font-size:70px}
.gal i.pv{filter:blur(0);position:relative}
.gal i.pv:after{content:"🔒";position:absolute;font-size:64px;filter:none}
.ctx{position:absolute;top:470px;left:60px;right:60px;background:#2A2F3D;border-radius:36px;overflow:hidden;z-index:7;animation:pop .3s cubic-bezier(.2,.9,.3,1.3) both;animation-delay:var(--d)}
.ctx div{height:104px;display:flex;align-items:center;justify-content:space-between;padding:0 36px;font-size:46px;font-weight:800;border-bottom:2px solid #3A4152}
.ctx .hi{animation:hiq .25s both;animation-delay:var(--d2)}
@keyframes hiq{to{background:rgba(124,240,194,.22);color:#7CF0C2}}
.bigph{position:absolute;top:150px;left:60px;right:60px;height:300px;border-radius:26px;display:flex;align-items:center;justify-content:center;font-size:150px;animation:shrink .35s both;animation-delay:var(--d3,9s)}
@keyframes shrink{to{opacity:0;transform:scale(.2) translateY(-200px)}}
.lockc{top:900px;right:80px;left:80px;padding:50px 46px;text-align:center}
.lockc .ic{font-size:130px;position:relative;height:160px}
.lockc .ic span{position:absolute;left:0;right:0}
.lockc .t1{font-size:58px;font-weight:900;margin-top:10px}
.lockc .t2{font-size:40px;color:#8D97B0;font-weight:800;margin-top:6px}
.fid{margin:30px auto 0;width:170px;height:170px;border-radius:40px;border:6px solid #7CF0C2;display:flex;align-items:center;justify-content:center;font-size:90px;animation:pulse .8s ease-in-out infinite}
.qa{position:absolute;right:80px;left:80px;display:flex;flex-direction:column;gap:24px;z-index:4}
.qa .q{align-self:flex-start;background:#1F2C44;border-radius:34px 34px 34px 8px;padding:24px 34px;font-size:54px;font-weight:900}
.qa .a{align-self:flex-end;background:#151D33;border:3px dashed #7A3A4A;border-radius:34px 34px 8px 34px;padding:24px 34px;font-size:50px;color:#FFB3B3;font-weight:800}
.qa .ok{align-self:flex-end;background:#7CF0C2;color:#0E1424;border-radius:34px 34px 8px 34px;padding:24px 34px;font-size:52px;font-weight:900}
.pwin .bd.sm{font-size:47px;line-height:1.58;padding:34px 42px}
</style>`;

// ---------- REEL 1: keyboard types wrong ----------
const k1 = build([
  { dur: 2.8, html: `${x}
<div class="lbl">مشكلة وحلّها في ويندوز ⌨️</div>
<div class="hookt"><div class="t">الكيبورد<br><span class="r">يكتب غلط؟</span></div><div class="s">3 حلول قبل أن تشتري واحدًا جديدًا 👇</div></div>
<div class="tbox" style="top:860px"><div class="lb">كتبتَ hello فظهر:</div><div class="tx"><span class="bad h0" style="--d:1.35s">اثممخ</span><span class="good h1" style="--d:1.35s">hello<span class="cur"></span></span></div></div>
<div class="kbx" style="top:1230px"><span class="kc" style="--d:1.1s">⊞ Win</span><span class="pl">+</span><span class="kc" style="--d:1.1s">Space</span></div>
<div class="ripple" style="--d:1.15s;left:500px;top:1260px"></div>` },
  { dur: 3.2, html: `${x}
<div class="step"><b>1</b><span>الحل 1 من 3</span></div>
<div class="ttl">${words('يكتب *عربي* بدل الإنجليزي؟')}</div>
<div class="kbx" style="top:560px"><span class="kc" style="--d:.9s">⊞ Win</span><span class="pl">+</span><span class="kc" style="--d:.9s">Space</span></div>
<div class="orx a-up" style="top:760px;--d:.4s">أو <b>Alt + Shift</b></div>
<div class="tbox inz" style="top:900px;--d:.3s"><div class="lb">لغة الكتابة:</div><div class="tx"><span class="bad h0" style="--d:1.15s">عربي ←</span><span class="good h1" style="--d:1.15s">English ✓</span></div></div>
<div class="note" style="--d:1.4s;top:1250px">يبدّل لغة الكتابة فورًا، بدون إعدادات</div>` },
  { dur: 3.0, html: `${x}
<div class="step"><b>2</b><span>الحل 2 من 3</span></div>
<div class="ttl">${words('الأرقام *لا تُكتب؟*')}</div>
<div class="led"><i></i>Num Lock</div>
<div class="npad"><i class="nl">Num<br>Lock</i><i>/</i><i>*</i><i>-</i><i>7</i><i>8</i><i>9</i><i>+</i><i>4</i><i>5</i><i>6</i><i>⏎</i><i>1</i><i>2</i><i>3</i><i>.</i></div>
<div class="ripple" style="--d:1.1s;left:290px;top:590px"></div>
<div class="tapc" style="--d:.5s;left:290px;top:600px">👆</div>
<div class="note" style="--d:1.4s;top:1260px">اضغط <b style="direction:ltr;display:inline-block;color:#7CF0C2">Num Lock</b> مرة واحدة<br>لتعمل أرقام الجهة اليمنى</div>` },
  { dur: 3.4, html: `${x}
<div class="step"><b>3</b><span>الحل 3 من 3</span></div>
<div class="ttl">${words('الأحرف *تتأخر* أو لا تظهر؟')}</div>
<div class="crumbs"><span class="crumb" ${d(.2)}>⚙️ الإعدادات</span><span class="arr" ${d(.3)}>←</span><span class="crumb" ${d(.4)}>إمكانية الوصول</span><span class="arr" ${d(.5)}>←</span><span class="crumb" ${d(.6)}>لوحة المفاتيح</span></div>
<div class="card tgl inz" style="--d:.75s">
 <div class="tg"><div><div class="nm">مفاتيح التصفية</div><div class="ds">Filter Keys</div></div><div class="swo" style="--d:1.6s"><i style="--d:1.6s"></i></div></div>
 <div class="tg"><div><div class="nm">المفاتيح الثابتة</div><div class="ds">Sticky Keys</div></div><div class="swo" style="--d:2.0s"><i style="--d:2.0s"></i></div></div>
</div>
<div class="ripple" style="--d:1.55s;left:180px;top:850px"></div><div class="ripple" style="--d:1.95s;left:180px;top:1020px"></div>
<div class="note" style="--d:.9s;top:1200px">أوقفهما. تشتغلان وحدهما إذا ضغطت Shift<br>5 مرات أو أبقيت Shift الأيمن 8 ثوانٍ</div>` },
  cta('⌨️', 'أرسله لصديق الكيبورد عنده يكتب غلط ⌨️', 'تابع لحلول سريعة لكمبيوترك وجوالك'),
]);

// ---------- REEL 2: interview "tell me about yourself" ----------
const k2 = build([
  { dur: 2.8, html: `${x}
<div class="lbl">أمر ChatGPT جاهز 📌</div>
<div class="hookt" style="top:180px"><div class="t" style="font-size:112px"><span class="m" style="white-space:nowrap">«حدّثنا عن نفسك»</span><br>يربكك؟</div><div class="s">أول سؤال في المقابلة 👇 جهّز إجابتك مع ChatGPT</div></div>
<div class="qa" style="top:880px">
 <div class="q">👔 حدّثنا عن نفسك…</div>
 <div class="a">😰 أممم… اسمي… درستُ…</div>
 <div class="ok a-pop" style="--d:1.2s">✅ إجابة واثقة في 60 ثانية</div>
</div>` },
  { dur: 5.2, html: `${x}
<div class="ttl" style="top:150px;font-size:66px">${words('انسخ الأمر 👇 وغيّر ما بين القوسين')}</div>
<div class="card pwin inz" style="--d:.1s;top:310px"><div class="hd"><i></i><i></i><i></i>&nbsp;ChatGPT</div><div class="bd sm">أنت مسؤول توظيف خبير. سأتقدّم لوظيفة <span class="phd">[اسم الوظيفة]</span>.
معلوماتي: <span class="phd">[دراستي، خبرتي، أهم إنجاز، 3 مهارات]</span>.
اكتب لي إجابة لسؤال «حدّثنا عن نفسك» مدتها 60 ثانية، بأسلوب واثق وبسيط، تربط خبرتي بالوظيفة.
ثم اسألني 3 أسئلة متابعة متوقّعة وقيّم إجاباتي.</div></div>
<div class="stop" style="top:1400px">⏸️ أوقف الفيديو وانسخ الأمر</div>
<div class="copy" style="top:1540px">الأمر كاملًا في الوصف أيضًا 📌</div>` },
  { dur: 3.0, html: `${x}
<div class="ttl">${words('ستحصل على:')}</div>
<div class="list">
 <div class="li" style="--d:.15s"><em>🎤</em>إجابة جاهزة لـ <span class="m">60 ثانية</span></div>
 <div class="li" style="--d:.35s"><em>🎯</em>تربط خبرتك <span class="m">بالوظيفة</span></div>
 <div class="li" style="--d:.55s"><em>❓</em>3 أسئلة متابعة متوقّعة</div>
 <div class="li" style="--d:.75s"><em>✅</em>تقييم لإجاباتك</div>
</div>
<div class="note" style="--d:1.1s;top:1300px">يعمل في ChatGPT و Gemini مجانًا</div>` },
  { dur: 2.9, html: `${x}
<div class="ttl" style="text-align:center">${words('تريد *9 أوامر أخرى* <br> لأصعب أسئلة المقابلة؟')}</div>
<div class="card cmt inz" style="--d:.35s"><div class="av"></div><div><div class="nm">@you</div><div class="tx" style="--d:.8s">مقابلة</div></div><div class="hr" style="--d:1.5s">❤️</div></div>
<div class="card dm inz" style="--d:1.7s">📩 تصلك الأوامر التسعة في الرسائل</div>
<div class="note" style="--d:.5s;top:1360px">اكتب «مقابلة» في التعليقات 👇</div>` },
  cta('💼', 'احفظه وأرسله لصديق عنده مقابلة عمل 💼'),
]);

// ---------- REEL 3: hide private photos ----------
const tiles = (lock) => { const c = ['#3B5BA9', '#A9563B', '#3BA97A', '#8E3BA9', '#A9933B', '#3B95A9', '#A93B62', '#5A6B8E', '#6BA93B'];
  const em = ['🏖️', '🎂', '🌄', '👨‍👩‍👧', '📄', '🐱', '🌸', '🎓', '🍕'];
  return c.map((col, i) => `<i class="${lock.includes(i) ? 'pv' : ''}" style="background:${col}">${lock.includes(i) ? '' : em[i]}</i>`).join(''); };
const k3 = build([
  { dur: 2.8, html: `${x}
<div class="lbl">ميزة مخفية في جوالك 🔒</div>
<div class="hookt" style="top:170px"><div class="t" style="font-size:100px">لا تعطِ جوالك لأحد<br><span class="m">قبل هذه الخطوة!</span></div><div class="s">أخفِ صورك الخاصة بقفل 👇</div></div>
<div class="ph" style="top:760px;height:980px"><div class="top">🖼️ الصور</div><div class="gal">${tiles([1, 3, 7])}</div></div>` },
  { dur: 3.4, html: `${x}
<div class="ttl" style="top:140px;font-size:70px">${words('📱 آيفون: *اضغط مطوّلًا* <br> على الصورة ← «إخفاء»')}</div>
<div class="ph" style="top:560px;height:1180px"><div class="top">🖼️ الصور</div>
 <div class="bigph" style="background:#3B5BA9;--d3:2.1s">👨‍👩‍👧</div>
 <div class="ctx" style="--d:.9s;--d2:1.6s"><div>مشاركة <span>⬆️</span></div><div>نسخ <span>📋</span></div><div>إضافة إلى ألبوم <span>➕</span></div><div class="hi">إخفاء <span>🙈</span></div><div style="color:#FF8A8A;border:none">حذف <span>🗑️</span></div></div>
</div>
<div class="ripple" style="--d:.55s;left:520px;top:850px"></div><div class="tapc" style="--d:.0s;left:500px;top:860px">👆</div>
<div class="ripple" style="--d:1.6s;left:520px;top:1400px"></div>` },
  { dur: 3.0, html: `${x}
<div class="ttl">${words('تجدها في ألبوم *«المخفية»*')}</div>
<div class="crumbs"><span class="crumb" ${d(.2)}>🖼️ الصور</span><span class="arr" ${d(.3)}>←</span><span class="crumb" ${d(.4)}>المجموعات</span><span class="arr" ${d(.5)}>←</span><span class="crumb" ${d(.6)}>المخفية</span></div>
<div class="card lockc inz" style="--d:.7s"><div class="ic"><span class="h0" style="--d:1.9s">🔒</span><span class="h1" style="--d:1.9s">🔓</span></div><div class="t1">الألبوم مقفل تلقائيًا</div><div class="t2">لا يُفتح إلا بـ Face ID أو رمزك</div><div class="fid">🙂</div></div>` },
  { dur: 3.4, html: `${x}
<div class="ttl" style="font-size:66px">${words('🤖 أندرويد: *المجلد المقفل* <br> في صور Google')}</div>
<div class="crumbs" style="top:500px"><span class="crumb" ${d(.2)}>حدّد الصورة</span><span class="arr" ${d(.3)}>←</span><span class="crumb" ${d(.4)}>إضافة إلى</span><span class="arr" ${d(.5)}>←</span><span class="crumb" ${d(.6)}>نقل إلى المجلد المقفل</span></div>
<div class="card menu inz" style="--d:.8s;top:780px"><h4>📁 المجلد المقفل</h4><div class="rows">
 <div class="it">🔐 يُفتح بقفل شاشتك فقط</div><div class="it">🙈 لا يظهر في المعرض</div><div class="it">📵 يمنع لقطات الشاشة</div></div></div>
<div class="note" style="--d:1.5s;top:1330px;color:#FFD27A">⚠️ فعّل النسخ الاحتياطي للمجلد المقفل<br>حتى لا تفقد الصور إذا حذفت التطبيق</div>` },
  cta('🔒', 'أرسله لصديق يعطي جواله للجميع 😅'),
]);

for (const [n, r] of [['k1', k1], ['k2', k2], ['k3', k3]]) { fs.writeFileSync(`/home/claude/build/p_${n}.json`, JSON.stringify(r)); console.log(n, r.total.toFixed(2)); }
