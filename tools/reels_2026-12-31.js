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

// ======== 2026-12-28 ========
const y = `<style>
.dlg{top:860px;right:80px;left:80px;padding:44px 46px;text-align:center}
.dlg .ic{font-size:110px;animation:spin2 1.4s linear infinite;display:inline-block}
@keyframes spin2{to{transform:rotate(-360deg)}}
.dlg .t1{font-size:56px;font-weight:900;margin-top:10px}
.dlg .cd{position:relative;height:150px;margin-top:16px}
.dlg .cd span{position:absolute;left:0;right:0;font-size:96px;font-weight:900}
.dlg .cd .h0{direction:ltr}
.dlg .t2{font-size:40px;color:#FFB3B3;font-weight:800;margin-top:6px}
.swn{width:190px;height:100px;border-radius:60px;background:#3A4566;position:relative;direction:ltr;flex:none;animation:swon .3s both;animation-delay:var(--d)}
.swn i{position:absolute;top:12px;left:12px;width:76px;height:76px;border-radius:50%;background:#E9EEF8;animation:knon .3s both;animation-delay:var(--d)}
@keyframes swon{to{background:#7CF0C2}}@keyframes knon{to{left:102px;background:#0E1424}}
.hrs{top:760px;right:80px;left:80px;padding:30px 40px}
.hrs .r{display:flex;align-items:center;justify-content:space-between;height:150px;border-bottom:3px solid #26314F;font-size:54px;font-weight:900}
.hrs .r:last-child{border:none}
.hrs .v{background:#1B2440;border:3px solid #33406A;border-radius:24px;padding:10px 34px;font-size:52px;animation:selv .3s both;animation-delay:var(--d,9s)}
@keyframes selv{to{border-color:#7CF0C2;color:#7CF0C2;background:rgba(124,240,194,.12)}}
.pbtn{display:inline-block;background:#1B2440;border:3px solid #33406A;border-radius:24px;padding:14px 34px;font-size:48px;font-weight:900;animation:selv .3s both, tapb .3s both;animation-delay:var(--d),var(--d)}
.stt{position:relative;height:90px;margin-top:100px;font-size:48px;font-weight:900}
.stt span{position:absolute;right:0;left:0}
/* big task split */
.bigt{position:absolute;top:880px;right:110px;left:110px;height:260px;border-radius:40px;background:#2A1A2A;border:5px solid #FF6B6B;display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:4;animation:shrink2 .35s both;animation-delay:1.0s}
.bigt b{font-size:72px;font-weight:900}.bigt small{font-size:42px;color:#FFB3B3;font-weight:800}
@keyframes shrink2{to{opacity:0;transform:scale(.6)}}
.chips{position:absolute;top:880px;right:80px;left:80px;display:flex;flex-direction:column;gap:22px;z-index:5}
.chip{background:#151D33;border:4px solid #7CF0C2;border-radius:30px;padding:22px 34px;font-size:52px;font-weight:900;display:flex;justify-content:space-between;opacity:0;animation:pop .35s cubic-bezier(.2,.9,.3,1.3) both;animation-delay:var(--d)}
.chip i{font-style:normal;color:#7CF0C2;direction:rtl}
/* handshake */
.duo{position:absolute;top:800px;left:70px;right:70px;height:760px;display:flex;justify-content:space-between;z-index:4;direction:ltr}
.me{width:420px;height:700px;border-radius:44px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;font-weight:900;animation:inz .45s cubic-bezier(.2,.9,.3,1.15) both;animation-delay:var(--d)}
.me .em{font-size:190px}.me .yr{font-size:92px;direction:ltr}.me .ds{font-size:44px;color:#C9D1E3;direction:rtl}
.me.a{background:linear-gradient(160deg,#2B3350,#1A2036);border:4px solid #4A557A}
.me.b{background:linear-gradient(160deg,#1E4A43,#13262B);border:4px solid #7CF0C2;box-shadow:0 0 60px rgba(124,240,194,.3)}
.me.b .yr{color:#7CF0C2}
.shake{position:absolute;top:290px;left:0;right:0;margin:auto;width:220px;height:220px;border-radius:50%;background:#7CF0C2;display:flex;align-items:center;justify-content:center;font-size:130px;z-index:6;animation:pop .35s cubic-bezier(.2,.9,.3,1.6) both, wig .5s ease-in-out infinite;animation-delay:1.0s,1.4s}
@keyframes wig{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}
.gin{position:absolute;bottom:0;left:0;right:0;height:150px;background:#1E1F24;display:flex;align-items:center;gap:20px;padding:0 26px;z-index:2}
.gin .pl{width:96px;height:96px;border-radius:50%;background:#2F3036;display:flex;align-items:center;justify-content:center;font-size:66px;color:#fff;animation:selv .3s both;animation-delay:var(--d)}
.gin .ib{flex:1;height:96px;border-radius:48px;background:#2F3036;color:#9AA0AA;font-size:40px;display:flex;align-items:center;padding:0 30px}
.gth{position:absolute;bottom:180px;right:40px;width:220px;height:280px;border-radius:24px;background:linear-gradient(160deg,#3B5BA9,#2B3350);display:flex;align-items:center;justify-content:center;font-size:120px;z-index:3;animation:pop .35s both;animation-delay:var(--d)}
.ghello{position:absolute;top:260px;left:40px;right:40px;text-align:center;font-size:66px;font-weight:900;background:linear-gradient(90deg,#5BD6FF,#7CF0C2,#C59BFF);-webkit-background-clip:text;color:transparent}
.pwin .bd.en{direction:ltr;text-align:left;font-size:44px;line-height:1.55;padding:32px 40px}
.pwin .bd.en .phd{color:#7CF0C2}
</style>`;
const z = `<style>
.res{right:80px;left:80px;padding:30px 36px}
.res h4{font-size:46px;color:#C9D1E3;margin:0 6px 14px;font-weight:900}
.rr{display:flex;align-items:center;justify-content:space-between;height:118px;padding:0 28px;border-radius:24px;font-size:52px;font-weight:900;margin-top:14px;animation:side .4s cubic-bezier(.2,.8,.3,1) both;animation-delay:var(--d,0s)}
.rr.red{background:rgba(255,107,107,.14);border:4px solid #FF6B6B}.rr.red b{color:#FF8A8A}
.rr.yel{background:rgba(255,210,122,.10);border:4px solid #FFD27A}.rr.yel b{color:#FFD27A}
.rr b{font-size:62px;direction:ltr}
.rr .dots{direction:ltr;color:#8D97B0;letter-spacing:4px}
.chg{margin-top:22px;text-align:center;background:#7CF0C2;color:#0E1424;border-radius:28px;padding:18px;font-size:52px;font-weight:900;animation:pop .35s both, tapb .3s both;animation-delay:var(--d),calc(var(--d) + .45s)}
.alarm{animation:pulse .9s ease-in-out infinite}
</style>`;

// ======== 2026-12-29 ========
const q = `<style>
.meet{position:absolute;top:760px;left:90px;right:90px;height:760px;border-radius:44px;background:#11182B;border:4px solid #2C3858;overflow:hidden;z-index:3;box-shadow:0 40px 100px rgba(0,0,0,.55)}
.meet .hd{height:96px;background:#1A2340;display:flex;align-items:center;gap:16px;padding:0 34px;font-size:40px;color:#C9D1E3;font-weight:900}
.meet .hd .rec{width:24px;height:24px;border-radius:50%;background:#FF5E5E;animation:pulse .8s infinite}
.meet .tile{position:absolute;top:130px;left:40px;right:40px;height:440px;border-radius:30px;background:#05070D;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px}
.meet .tile .off{font-size:130px}.meet .tile .msg{font-size:46px;color:#FF8A8A;font-weight:900}
.meet .tile.on{background:radial-gradient(circle at 50% 45%,#2F6C5E,#11211F 75%)}
.meet .tile.on .face{font-size:200px}
.meet .tile.on .msg{color:#7CF0C2}
.meet .ctl{position:absolute;bottom:34px;left:0;right:0;display:flex;justify-content:center;gap:30px}
.meet .ctl i{width:110px;height:110px;border-radius:50%;background:#2A3456;font-style:normal;display:flex;align-items:center;justify-content:center;font-size:56px}
.meet .ctl i.r{background:#FF5E5E}
.flip{position:absolute;inset:130px 40px auto;height:440px}
.flip>div{position:absolute;inset:0}
.bez{position:absolute;top:560px;left:140px;right:140px;height:240px;border-radius:40px 40px 0 0;background:#1B2440;border:6px solid #33406A;border-bottom:none;z-index:3;display:flex;justify-content:center}
.lens{position:relative;margin-top:60px;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle,#4AA3FF 0 18%,#0B1020 20% 55%,#2A3456 57%);overflow:hidden}
.shut{position:absolute;top:0;bottom:0;left:-10px;width:170px;background:repeating-linear-gradient(90deg,#8D97B0 0 12px,#6E7896 12px 24px);animation:shutO .45s ease-in-out both;animation-delay:var(--d)}
@keyframes shutO{to{transform:translateX(165px)}}
.bez .lbl2{position:absolute;bottom:-90px;font-size:44px;color:#C9D1E3;font-weight:800}
.radar{position:absolute;top:820px;left:0;right:0;height:760px;z-index:2}
.radar .map{position:absolute;inset:0 60px;border-radius:44px;background:
 linear-gradient(90deg,transparent 48%,#26314F 48% 52%,transparent 52%),linear-gradient(0deg,transparent 30%,#26314F 30% 33%,transparent 33%),linear-gradient(0deg,transparent 70%,#26314F 70% 72%,transparent 72%),linear-gradient(90deg,transparent 18%,#26314F 18% 20%,transparent 20%),#141C30;border:4px solid #2C3858}
.radar .ring{position:absolute;left:50%;top:50%;width:200px;height:200px;margin:-100px;border-radius:50%;border:6px solid #7CF0C2;animation:ringo 1.6s ease-out infinite}
@keyframes ringo{from{transform:scale(.3);opacity:1}to{transform:scale(3.2);opacity:0}}
.radar .pin2{position:absolute;left:50%;top:50%;width:170px;height:280px;margin:-140px -85px;border-radius:30px;background:#0B141A;border:8px solid #7CF0C2;display:flex;align-items:center;justify-content:center;font-size:96px;animation:ringp .18s linear infinite}
@keyframes ringp{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
.radar .vol{position:absolute;left:62%;top:30%;font-size:100px;animation:pulse .5s ease-in-out infinite}
.devc{right:80px;left:80px;padding:30px 36px}
.devc .dv{display:flex;align-items:center;gap:24px;font-size:54px;font-weight:900;margin-bottom:18px}
.devc .dv small{display:block;font-size:36px;color:#8D97B0;font-weight:800}
.act{display:flex;align-items:center;gap:22px;height:118px;padding:0 28px;border-radius:26px;background:#1B2440;border:3px solid #33406A;font-size:50px;font-weight:900;margin-top:16px;animation:side .4s cubic-bezier(.2,.8,.3,1) both;animation-delay:var(--d,0s)}
.act.go{animation:side .4s cubic-bezier(.2,.8,.3,1) both, selv .3s both;animation-delay:var(--d,0s),var(--d2)}
.bub{position:absolute;right:90px;left:90px;border-radius:36px;padding:28px 36px;font-size:54px;font-weight:900;line-height:1.45;z-index:4}
.bub.b1{background:#202C33;border:4px solid #FF6B6B;color:#FFB3B3;animation:none}
.bub.b2{background:#005C4B;border:4px solid #7CF0C2;animation:pop .4s cubic-bezier(.2,.9,.3,1.3) both;animation-delay:var(--d)}
.bub .tg2{display:block;font-size:38px;margin-top:10px;font-weight:900}
.pwin .bd.pl{white-space:pre-line}
.xmark{position:absolute;font-size:120px;z-index:6;animation:pop .3s cubic-bezier(.2,.9,.3,1.6) both;animation-delay:var(--d)}
</style>`;

// ======== 2026-12-30 ========
const n = `<style>
.fx{right:80px;left:80px;padding:30px 36px}
.fx h4{font-size:46px;color:#C9D1E3;margin:0 6px 16px;font-weight:900}
.fr{display:flex;align-items:center;gap:24px;height:124px;padding:0 28px;border-radius:24px;font-size:54px;font-weight:900;margin-top:14px;background:#1B2440;border:3px solid #33406A;position:relative}
.fr small{font-size:38px;color:#8D97B0;font-weight:800;margin-right:auto}
.fr.miss{background:rgba(255,107,107,.10);border:4px dashed #FF6B6B;color:#FFB3B3}
.fr.ok{border:4px solid #7CF0C2;background:rgba(124,240,194,.12);color:#7CF0C2;animation:pop .4s cubic-bezier(.2,.9,.3,1.3) both;animation-delay:var(--d)}
.usb{position:absolute;top:1230px;left:0;right:0;margin:auto;width:210px;z-index:4;animation:plug 1.1s ease-in-out infinite alternate}
.usb .bd2{height:300px;border-radius:40px;background:linear-gradient(160deg,#5BD6FF,#3A64C8);display:flex;align-items:center;justify-content:center;font-size:90px}
.usb .cn{width:120px;height:110px;margin:0 auto;background:#C9D1E3;border-radius:12px 12px 0 0;display:flex;gap:22px;justify-content:center;align-items:center}
.usb .cn i{width:26px;height:26px;background:#5A6480;border-radius:4px}
@keyframes plug{to{transform:translateY(-40px)}}
.qm{position:absolute;top:1240px;left:690px;font-size:150px;font-weight:900;color:#FF7A7A;z-index:5;animation:pulse .7s ease-in-out infinite}
.port{display:flex;gap:40px;justify-content:center;position:absolute;top:700px;left:80px;right:80px;z-index:4}
.pc{flex:1;height:520px;border-radius:40px;background:#151D33;border:4px solid #2C3858;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;font-size:50px;font-weight:900;animation:inz .45s cubic-bezier(.2,.9,.3,1.15) both;animation-delay:var(--d)}
.pc .slot{width:200px;height:80px;border-radius:14px;background:#05070D;border:6px solid #5A6480}
.pc .big{font-size:120px}
.pc.g{border-color:#7CF0C2;box-shadow:0 0 60px rgba(124,240,194,.25)}
.dmw{right:60px;left:60px;padding:26px 30px}
.dmw h4{font-size:42px;color:#C9D1E3;margin:0 6px 14px;font-weight:900}
.dk{display:flex;gap:16px;height:150px;margin-top:12px}
.dk .l{width:250px;border-radius:18px;background:#1B2440;border:3px solid #33406A;font-size:38px;font-weight:900;display:flex;flex-direction:column;justify-content:center;padding:0 20px;color:#C9D1E3}
.dk .v{flex:1;border-radius:18px;background:#1B2440;border-top:16px solid #5BD6FF;font-size:44px;font-weight:900;display:flex;align-items:center;padding:0 26px;position:relative}
.dk .v.sel{border:4px solid #7CF0C2;border-top:16px solid #7CF0C2;animation:selv .3s both;animation-delay:var(--d)}
.dk .v span{position:absolute;right:26px}
.cm{position:absolute;right:100px;left:100px;background:#2A2F3D;border-radius:28px;overflow:hidden;z-index:7;box-shadow:0 30px 80px rgba(0,0,0,.6);animation:pop .3s cubic-bezier(.2,.9,.3,1.3) both;animation-delay:var(--d)}
.cm div{height:100px;display:flex;align-items:center;padding:0 34px;font-size:42px;white-space:nowrap;font-weight:800;border-bottom:2px solid #3A4152;color:#C9D1E3}
.cm .hi{animation:hiq .25s both;animation-delay:var(--d2)}
.cm .dg{color:#FF8A8A}
.warnb{position:absolute;right:80px;left:80px;background:rgba(255,210,122,.10);border:4px solid #FFD27A;border-radius:30px;padding:22px 30px;font-size:44px;color:#FFD27A;font-weight:900;text-align:center;z-index:4;animation:up .4s both;animation-delay:var(--d)}
/* email */
.mail{right:80px;left:80px;padding:28px 34px}
.mail .fr2{font-size:36px;color:#8D97B0;font-weight:800;direction:ltr;text-align:left}
.mail .sb{font-size:46px;font-weight:900;direction:ltr;text-align:left;margin-top:6px}
.mail .bd3{font-size:38px;color:#C9D1E3;font-weight:700;direction:ltr;text-align:left;margin-top:8px;line-height:1.45}
.mail.bad{border-color:#7A3A4A;background:#24182A}
.mail.good{border:4px solid #7CF0C2;box-shadow:0 0 60px rgba(124,240,194,.25)}
.tagx{display:inline-block;margin-top:14px;border-radius:20px;padding:6px 22px;font-size:38px;font-weight:900}
.tagx.r{background:rgba(255,107,107,.18);color:#FF8A8A}.tagx.g{background:rgba(124,240,194,.18);color:#7CF0C2}
.jz{top:560px;right:80px;left:80px;padding:40px 42px;border:5px solid #7CF0C2;box-shadow:0 0 70px rgba(124,240,194,.22)}
.jz .url{direction:ltr;text-align:center;font-size:70px;font-weight:900;color:#7CF0C2}
.jz .nm2{text-align:center;font-size:50px;font-weight:900;margin-bottom:10px}
.jz .li2{display:flex;align-items:center;gap:22px;font-size:50px;font-weight:900;height:116px;border-top:3px solid #26314F;animation:side .4s cubic-bezier(.2,.8,.3,1) both;animation-delay:var(--d)}
/* whatsapp */
.ph .grpn{font-size:44px}.ph .grpn small{display:block;font-size:30px;color:#8D97B0;font-weight:700}
.ph .out{align-self:flex-start;background:#005C4B;border-radius:28px;padding:18px 28px;font-size:46px;font-weight:800;max-width:88%;line-height:1.4;position:relative}
.ph .out small{display:block;font-size:28px;color:#9FD8C8;direction:ltr;text-align:left;margin-top:6px}
.ph .out.wrong{border:4px solid #FF6B6B;animation:shk .3s ease-in-out 3 both;animation-delay:.6s}
@keyframes shk{0%,100%{transform:none}25%{transform:translateX(-12px)}75%{transform:translateX(12px)}}
.ph .del{align-self:flex-start;background:#0F2A2A;border:3px dashed #5A6480;border-radius:28px;padding:18px 28px;font-size:42px;color:#8D97B0;font-style:italic}
.ph .ctxw{position:absolute;left:40px;right:40px;background:#233138;border-radius:30px;overflow:hidden;z-index:7;animation:pop .3s cubic-bezier(.2,.9,.3,1.3) both;animation-delay:var(--d)}
.ph .ctxw div{height:100px;display:flex;align-items:center;justify-content:space-between;padding:0 34px;font-size:44px;font-weight:800;border-bottom:2px solid #34434B}
.ph .ctxw .hi{animation:hiq .25s both;animation-delay:var(--d2)}
.ph .ctxw .dg{color:#FF8A8A}
.timer{position:absolute;top:470px;left:0;right:0;text-align:center;z-index:5}
.timer b{display:inline-block;background:rgba(124,240,194,.14);border:4px solid #7CF0C2;color:#7CF0C2;border-radius:40px;padding:8px 46px;font-size:66px;font-weight:900}
.snack{position:absolute;left:30px;right:30px;bottom:160px;height:120px;border-radius:24px;background:#E9EEF8;color:#0E1424;display:flex;align-items:center;justify-content:space-between;padding:0 34px;font-size:44px;font-weight:900;z-index:7;animation:up .35s both;animation-delay:var(--d)}
.snack b{color:#00A884}
.snack .bar3{position:absolute;bottom:0;right:0;height:10px;background:#00A884;width:100%;animation:shr 2s linear both;animation-delay:var(--d)}
@keyframes shr{to{width:0}}
</style>`;
const S = `${x}${y}${z}${q}${n}`;

// ======== 2026-12-31 ========
const t31 = `<style>
.lap2{position:absolute;top:760px;left:110px;right:110px;z-index:3}
.lap2 .scr2{height:420px;border:16px solid #2E3A5E;border-radius:34px 34px 0 0;background:#101A33;position:relative;overflow:hidden}
.lap2 .scr2 .mcur{position:absolute;top:130px;left:330px;width:70px;height:100px;background:#fff;clip-path:polygon(0 0,0 80%,22% 62%,40% 100%,55% 93%,38% 56%,70% 56%)}
.lap2 .scr2 .no{position:absolute;top:200px;left:400px;font-size:80px;animation:pulse .7s ease-in-out infinite}
.lap2 .deck{height:400px;background:linear-gradient(#56628C,#3A4670);border-radius:0 0 50px 50px;margin:0 -40px;position:relative}
.lap2 .tp{position:absolute;left:50%;top:70px;width:420px;height:270px;margin-left:-210px;border-radius:30px;background:#2C3760;border:4px solid #FF6B6B;box-shadow:inset 0 0 40px rgba(0,0,0,.35)}
.fing{position:absolute;top:120px;left:440px;font-size:120px;animation:swipe 1s ease-in-out infinite alternate;z-index:4}
@keyframes swipe{from{transform:translateX(-90px)}to{transform:translateX(90px)}}
.kb{position:absolute;top:620px;left:0;right:0;display:flex;gap:30px;justify-content:center;direction:ltr;z-index:4}
.kc{width:210px;height:200px;border-radius:34px;background:#1B2440;border:4px solid #33406A;border-bottom-width:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:64px;font-weight:900;gap:6px;animation:inz .4s cubic-bezier(.2,.9,.3,1.15) both;animation-delay:var(--d)}
.kc small{font-size:34px;color:#8D97B0;white-space:nowrap}
.kc .tpi{width:84px;height:56px;border:6px solid #C9D1E3;border-radius:10px;position:relative}
.kc .tpi:after{content:"";position:absolute;left:-12px;right:-12px;top:20px;height:6px;background:#FF6B6B;transform:rotate(-30deg)}
.kc.on{animation:inz .4s cubic-bezier(.2,.9,.3,1.15) both, selk .3s both;animation-delay:var(--d),var(--d2)}
@keyframes selk{to{border-color:#7CF0C2;background:rgba(124,240,194,.16);transform:translateY(8px)}}
.plus{font-size:80px;color:#7CF0C2;align-self:center;font-weight:900}
.setw{right:80px;left:80px;padding:30px 36px}
.setw h4{font-size:44px;color:#C9D1E3;margin:0 6px 16px;font-weight:900}
.srow{display:flex;align-items:center;justify-content:space-between;height:140px;padding:0 30px;border-radius:24px;background:#1B2440;border:3px solid #33406A;font-size:54px;font-weight:900;margin-top:14px}
.srow small{display:block;font-size:34px;color:#8D97B0;font-weight:800}
.tg{width:170px;height:90px;border-radius:50px;background:#3A4466;position:relative;flex:none;animation:tgon .25s both;animation-delay:var(--d)}
.tg:after{content:"";position:absolute;top:12px;left:12px;width:66px;height:66px;border-radius:50%;background:#C9D1E3;animation:tgk .25s both;animation-delay:var(--d)}
@keyframes tgon{to{background:#7CF0C2}}@keyframes tgk{to{left:92px;background:#0E1424}}
.tgl{font-size:38px;color:#8D97B0;margin-left:20px}
/* fridge */
.frg{position:absolute;top:760px;left:110px;width:400px;height:640px;border-radius:50px;background:linear-gradient(160deg,#DDE5F4,#AEB9D2);z-index:3;box-shadow:0 30px 80px rgba(0,0,0,.5)}
.frg:before{content:"";position:absolute;left:0;right:0;top:220px;height:8px;background:#8592B0}
.frg:after{content:"";position:absolute;right:30px;top:60px;width:16px;height:110px;border-radius:8px;background:#8592B0}
.frg .ing{position:absolute;inset:250px 30px 30px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;font-size:76px;text-align:center}
.frg .ing span{animation:pop .3s cubic-bezier(.2,.9,.3,1.5) both;animation-delay:var(--d)}
.arrow2{position:absolute;top:1010px;left:530px;font-size:100px;color:#7CF0C2;z-index:4;animation:pop .3s both, pulse .8s ease-in-out .6s infinite;animation-delay:var(--d)}
.dish{position:absolute;top:800px;left:640px;width:360px;padding:30px 24px;border-radius:40px;background:#151D33;border:5px solid #7CF0C2;box-shadow:0 0 70px rgba(124,240,194,.25);text-align:center;z-index:4;animation:inz .45s cubic-bezier(.2,.9,.3,1.15) both;animation-delay:var(--d)}
.dish .e{font-size:140px}
.dish .n{font-size:50px;font-weight:900;line-height:1.3}
.dish .tm2{display:inline-block;margin-top:14px;background:rgba(124,240,194,.16);color:#7CF0C2;border-radius:30px;padding:6px 24px;font-size:40px;font-weight:900}
.pwin .bd.sm{font-size:47px;line-height:1.6}
.pl{white-space:pre-line}
/* disco */
.disco{position:absolute;left:50%;width:300px;height:300px;margin-left:-150px;border-radius:50%;z-index:8;
 background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.95),rgba(255,255,255,0) 22%),repeating-linear-gradient(0deg,rgba(14,20,36,.55) 0 3px,transparent 3px 30px),repeating-linear-gradient(90deg,rgba(14,20,36,.55) 0 3px,transparent 3px 30px),radial-gradient(circle at 50% 50%,#E9EEF8,#8D97B0 70%,#4A5576);
 box-shadow:0 0 90px rgba(201,209,227,.55);animation:dball 0.8s cubic-bezier(.2,.9,.3,1.2) both, dspin 1.2s ease-in-out infinite alternate;animation-delay:var(--d,0s),calc(var(--d,0s) + .8s)}
.disco:before{content:"";position:absolute;left:50%;top:-420px;width:6px;height:420px;margin-left:-3px;background:#8D97B0}
@keyframes dball{from{transform:translateY(-700px)}to{transform:none}}
@keyframes dspin{from{filter:hue-rotate(0) brightness(1)}to{filter:hue-rotate(40deg) brightness(1.25)}}
.beams{position:absolute;inset:0;z-index:7;opacity:0;animation:on .3s both;animation-delay:var(--d,0s);
 background:conic-gradient(from 0deg at 50% 30%,rgba(124,240,194,.18) 0 6deg,transparent 6deg 30deg,rgba(255,122,156,.16) 30deg 36deg,transparent 36deg 60deg,rgba(255,210,122,.16) 60deg 66deg,transparent 66deg 90deg,rgba(122,184,255,.16) 90deg 96deg,transparent 96deg 120deg,rgba(124,240,194,.18) 120deg 126deg,transparent 126deg 150deg,rgba(199,155,255,.16) 150deg 156deg,transparent 156deg 180deg,rgba(255,122,156,.16) 180deg 186deg,transparent 186deg 210deg,rgba(255,210,122,.16) 210deg 216deg,transparent 216deg 240deg,rgba(122,184,255,.16) 240deg 246deg,transparent 246deg 270deg,rgba(124,240,194,.18) 270deg 276deg,transparent 276deg 300deg,rgba(199,155,255,.16) 300deg 306deg,transparent 306deg 330deg,rgba(255,122,156,.16) 330deg 336deg,transparent 336deg 360deg)}
.yr{position:absolute;left:0;right:0;text-align:center;font-size:150px;font-weight:900;color:#7CF0C2;z-index:8;direction:ltr;text-shadow:0 0 30px #7CF0C2,0 0 70px rgba(124,240,194,.6);animation:pop .4s cubic-bezier(.2,.9,.3,1.4) both, pulse 1s ease-in-out infinite;animation-delay:var(--d,0s),calc(var(--d,0s) + .4s)}
.rain{position:absolute;inset:0;z-index:8;overflow:hidden;opacity:0;animation:on .2s both;animation-delay:var(--d,0s)}
.rain b{position:absolute;top:-60px;width:20px;height:34px;border-radius:5px;animation:fall linear infinite}
</style>`;
const S2 = `${S}${t31}`;
const rain = (n, seed, W = 660) => { let s = seed, o = ''; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280; const cols = ['#7CF0C2', '#FFD27A', '#FF7A9C', '#7AB8FF', '#C79BFF'];
  for (let i = 0; i < n; i++) { const du = 1.8 + r() * 1.6; o += `<b style="left:${Math.round(r() * W)}px;background:${cols[i % 5]};animation-duration:${du.toFixed(2)}s;animation-delay:-${(r() * du).toFixed(2)}s"></b>`; } return o; };

// ---------- REEL 1: laptop touchpad stopped working ----------
const r1 = build([
  { dur: 2.7, html: `${S2}
<div class="lbl">ويندوز 11: حل سريع 🖱️</div>
<div class="hookt" style="top:180px"><div class="t" style="font-size:112px">ماوس اللابتوب<br><span class="r">توقّف فجأة؟</span></div><div class="s">لا تشترِ ماوسًا! 👇 جرّب 3 حلول أولًا</div></div>
<div class="lap2"><div class="scr2"><div class="mcur"></div><div class="no">⛔</div></div><div class="deck"><div class="tp"></div></div></div>
<div class="fing" style="top:1320px;left:440px">👆</div>` },
  { dur: 2.9, html: `${S2}
<div class="step"><b>1</b><span>الحل 1 من 3</span></div>
<div class="ttl">${words('ربما أطفأتها *بزر بالخطأ*')}</div>
<div class="kb"><div class="kc" style="--d:.3s">Fn</div><div class="plus">+</div><div class="kc on" style="--d:.5s;--d2:1.1s;width:300px"><div class="tpi"></div><small>F6 / F8 / F10</small></div></div>
<div class="ripple" style="--d:1.1s;left:600px;top:690px"></div><div class="tapc" style="--d:.6s;left:600px;top:780px">👆</div>
<div class="note" style="--d:1.3s;top:960px">اضغط المفتاح الذي عليه رسم لوحة اللمس<br><span style="color:#8D97B0">(مكانه يختلف حسب نوع اللابتوب)</span></div>
<div class="card fx" style="top:1260px"><div class="fr ok" style="--d:1.8s">🖱️ لوحة اللمس <small style="color:#7CF0C2">تعمل ✅</small></div></div>` },
  { dur: 3.3, html: `${S2}
<div class="step"><b>2</b><span>الحل 2 من 3</span></div>
<div class="ttl" style="font-size:76px">${words('*شغّلها* من الإعدادات')}</div>
<div class="crumbs" style="top:400px"><span class="crumb" ${d(.2)} dir="ltr">Win + I</span><span class="arr" ${d(.3)}>←</span><span class="crumb" ${d(.4)}>Bluetooth والأجهزة</span><span class="arr" ${d(.5)}>←</span><span class="crumb" ${d(.6)}>لوحة اللمس</span></div>
<div class="card setw inz" style="--d:.7s;top:720px"><h4>⚙️ الإعدادات › لوحة اللمس</h4>
 <div class="srow"><div>لوحة اللمس<small><span class="h0" style="--d:1.6s;position:absolute">إيقاف</span><span class="h1" style="--d:1.6s">تشغيل ✅</span></small></div><div class="tg" style="--d:1.6s"></div></div></div>
<div class="ripple" style="--d:1.6s;left:200px;top:950px"></div><div class="tapc" style="--d:1.1s;left:160px;top:940px">👆</div>
<div class="note" style="--d:2.0s;top:1180px">بلا ماوس؟ تنقّل بـ Tab والأسهم<br>واضغط Space للتشغيل ⌨️</div>` },
  { dur: 3.1, html: `${S2}
<div class="step"><b>3</b><span>الحل 3 من 3</span></div>
<div class="ttl" style="font-size:74px">${words('أعد تثبيت *التعريف*')}</div>
<div class="crumbs" style="top:400px"><span class="crumb" ${d(.2)} dir="ltr">Win + X</span><span class="arr" ${d(.3)}>←</span><span class="crumb" ${d(.4)}>إدارة الأجهزة</span><span class="arr" ${d(.5)}>←</span><span class="crumb" ${d(.6)}>الماوس وأجهزة التأشير الأخرى</span></div>
<div class="card res inz" style="--d:.7s;top:800px"><div class="rr" style="--d:.9s;background:#1B2440;border:3px solid #33406A;font-size:44px"><span dir="ltr" style="white-space:nowrap">🖱️ HID touch pad</span><span class="pbtn" style="--d:1.4s;font-size:40px;white-space:nowrap">إلغاء تثبيت الجهاز</span></div></div>
<div class="ripple" style="--d:1.4s;left:250px;top:920px"></div>
<div class="note" style="--d:1.6s;top:1080px">ثم أعد تشغيل الكمبيوتر<br>وسيثبّت ويندوز التعريف تلقائيًا</div>
<div class="card fx" style="top:1300px"><div class="fr ok" style="--d:2.2s">🖱️ لوحة اللمس <small style="color:#7CF0C2">عادت ✅</small></div></div>` },
  cta('🖱️', 'أرسله لصديق ماوس لابتوبه «ميّت» 😅'),
]);

// ---------- REEL 2: what to cook - ChatGPT recipe prompt ----------
const r2 = build([
  { dur: 2.8, html: `${S2}
<div class="lbl">أمر ChatGPT 🍳</div>
<div class="hookt" style="top:180px"><div class="t" style="font-size:118px">ماذا نطبخ<br><span class="r">اليوم؟</span> 🤔</div><div class="s">ChatGPT يجيبك من الموجود في ثلاجتك 👇 احفظه</div></div>
<div class="frg"><div class="ing"><span style="--d:0s">🥚</span><span style="--d:0s">🍅</span><span style="--d:0s">🧅</span><span style="--d:0s">🥔</span><span style="--d:0s">🧀</span><span style="--d:0s">🫑</span></div></div>
<div class="arrow2" style="--d:.5s">←</div>
<div class="dish" style="--d:.7s"><div class="e">🍳</div><div class="n">شكشوكة بالبطاطا</div><span class="tm2">⏱️ 15 دقيقة</span></div>` },
  { dur: 5.3, html: `${S2}
<div class="ttl" style="top:150px;font-size:60px">${words('انسخ الأمر 👇 وغيّر ما بين القوسين')}</div>
<div class="card pwin inz" style="--d:.1s;top:300px"><div class="hd"><i></i><i></i><i></i>&nbsp;ChatGPT</div><div class="bd sm pl">عندي في المطبخ: <span class="phd">[اكتب المكونات أو أرفق صورة الثلاجة]</span>.
اقترح 3 وصفات سهلة لا تأخذ أكثر من <span class="phd">[20 دقيقة]</span>، ولا تحتاج شيئًا غير هذه المكونات مع الملح والزيت والبهارات.
لكل وصفة: الاسم، والمقادير لـ <span class="phd">[عدد الأشخاص]</span>، والخطوات مرقّمة باختصار.
ابدأ بالوصفة الأسرع.</div></div>
<div class="stop" style="top:1400px">⏸️ أوقف الفيديو وانسخ الأمر</div>
<div class="copy" style="top:1540px">الأمر كاملًا في الوصف أيضًا 📌</div>` },
  { dur: 2.9, html: `${S2}
<div class="ttl">${words('ستحصل على:')}</div>
<div class="list">
 <div class="li" style="--d:.15s"><em>⏱️</em><span>3 وصفات في <span class="m">20 دقيقة</span></span></div>
 <div class="li" style="--d:.35s"><em>🛒</em>بلا شراء أي شيء جديد</div>
 <div class="li" style="--d:.55s"><em>📋</em>مقادير وخطوات مرقّمة</div>
</div>
<div class="note" style="--d:.9s;top:1250px">📸 صوّر ثلاجتك وأرسل الصورة مع الأمر<br>يعمل في ChatGPT و Gemini مجانًا</div>` },
  cta('🍳', 'احفظه وأرسله لمن يسأل كل يوم: ماذا نطبخ؟ 😅'),
]);

// ---------- REEL 3: WhatsApp 2027 disco ball ----------
const ph3 = (inner, extra = '') => `<div class="ph"><div class="top"><div class="av">👨‍👩‍👧</div><div class="grpn">العائلة<small>أمي، أبي، أنت…</small></div></div><div class="msgs">${inner}</div>${extra}<div class="bar2"><div class="inp">مراسلة</div><div class="snd">➤</div></div></div>`;
const party = (dd) => `<div class="beams" style="--d:${dd}s"></div><div class="disco" style="--d:${dd}s;top:240px"></div><div class="rain" style="--d:${dd}s">${rain(34, 5)}</div><div class="yr" style="--d:${dd + .5}s;top:560px">2027</div>`;
const r3 = build([
  { dur: 2.8, html: `${S2}
<div class="lbl">واتساب 💬 ليلة رأس السنة</div>
<div class="hookt" style="top:170px"><div class="t" style="font-size:100px">اضغط 🎉 على رسالة<br><span class="m">الليلة…</span></div><div class="s">وشاهد ماذا يحدث في المحادثة! 👇</div></div>
${ph3(`<div class="m1" style="margin-top:700px">كل عام وأنتم بخير 🎉</div>`, party(0).replace('--d:0s;top:240px', '--d:0s;top:200px;animation:dspin 1.2s ease-in-out infinite alternate').replace('class="yr" style="--d:0.5s', 'class="yr" style="--d:0s;animation:pulse 1s ease-in-out infinite').replace('class="beams" style="--d:0s"', 'class="beams" style="opacity:1;animation:none"').replace('class="rain" style="--d:0s"', 'class="rain" style="opacity:1;animation:none"'))}` },
  { dur: 3.0, html: `${S2}
<div class="step"><b>1</b><span>الخطوة 1</span></div>
<div class="ttl" style="font-size:76px">${words('اضغط *مطوّلًا* على أي رسالة')}</div>
<div class="ph" style="top:600px"><div class="top"><div class="av">👨‍👩‍👧</div><div class="grpn">العائلة<small>أمي، أبي، أنت…</small></div></div>
 <div class="msgs" style="top:520px"><div class="m1">كل عام وأنتم بخير 🎉</div></div>
 <div class="tray" style="--d:.5s;--d2:1.2s;top:380px"><span>❤️</span><span>😂</span><span>😮</span><span class="sel">🎉</span><span>🙏</span></div>
 <div class="bar2"><div class="inp">مراسلة</div><div class="snd">➤</div></div></div>
<div class="ripple" style="--d:1.2s;left:470px;top:1060px"></div><div class="tapc" style="--d:.7s;left:430px;top:1050px">👆</div>
<div class="note" style="--d:1.5s;top:470px">واختر 🎉 من التفاعلات</div>` },
  { dur: 3.2, html: `${S2}
<div class="step"><b>2</b><span>النتيجة</span></div>
<div class="ttl" style="font-size:72px">${words('*كرة ديسكو 2027* تملأ الشاشة 🪩')}</div>
${ph3(`<div class="m1" style="margin-top:700px">كل عام وأنتم بخير 🎉</div>`, party(0.3))}
<div class="note" style="--d:1.6s;top:470px">ويراها كل مَن في المحادثة 👀</div>` },
  { dur: 2.8, html: `${S2}
<div class="ttl">${words('لم تظهر عندك؟ *لا تقلق*')}</div>
<div class="big3">
 <div class="b3" style="--d:.2s"><b>1</b><div>حدّث واتساب<small>من متجر التطبيقات</small></div></div>
 <div class="b3" style="--d:.4s"><b>2</b><div>تصل للحسابات تدريجيًا<small>في أندرويد وآيفون</small></div></div>
 <div class="b3" style="--d:.6s"><b>3</b><div>مؤقّتة لأيام رأس السنة ⏳<small>جرّبها الليلة قبل أن تختفي</small></div></div>
</div>` },
  cta('🎉', 'أرسله لمجموعة العائلة قبل منتصف الليل 🎆'),
]);

for (const [n2, r] of [['r1', r1], ['r2', r2], ['r3', r3]]) { fs.writeFileSync(`/home/claude/build/p_${n2}.json`, JSON.stringify(r)); console.log(n2, r.total.toFixed(2)); }
