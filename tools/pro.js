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

// ---------- REEL 1 ----------
const r1 = build([
  { dur: 2.8, html: `
<div class="lbl">سلسلة «كمبيوترك…» 💻</div>
<div class="hookt"><div class="t">اللابتوب <span class="r">يسخن؟</span></div><div class="s">لا تتركه يتلف 👇 3 حلول في ويندوز</div></div>
<div class="heat" style="left:330px"></div><div class="heat" style="left:520px;animation-delay:-.4s"></div><div class="heat" style="left:710px;animation-delay:-.8s"></div>
<div class="laptop"><div class="scr"><div class="deg">95°C</div><div class="wr">⚠️ حرارة عالية</div></div><div class="base"></div></div>
<div class="fire" style="left:90px;top:1180px">🔥</div><div class="fire" style="left:880px;top:1150px;animation-delay:-.2s">🔥</div>` },
  { dur: 3.2, html: `
<div class="step"><b>1</b><span>الحل 1 من 3</span></div>
<div class="ttl">${words('ضعه على *سطح صلب*')}</div>
<div class="check">
 <div class="ck bad" style="--d:.2s;--d2:.65s"><span class="box x"><i>✕</i></span>السرير أو الوسادة أو الحِضن</div>
 <div class="ck" style="--d:.35s;--d2:1.05s"><span class="box"><i>✓</i></span>طاولة أو حامل لابتوب</div>
 <div class="ck" style="--d:.5s;--d2:1.45s"><span class="box"><i>✓</i></span>فتحات التهوية مكشوفة</div>
 <div class="ck" style="--d:.65s;--d2:1.85s"><span class="box"><i>✓</i></span>أزِل الغبار منها بلطف</div>
</div>` },
  { dur: 3.4, html: `
<div class="step"><b>2</b><span>الحل 2 من 3</span></div>
<div class="ttl">${words('غيّر *«وضع الطاقة»*')}</div>
<div class="crumbs"><span class="crumb" ${d(.2)}>⚙️ الإعدادات</span><span class="arr" ${d(.3)}>←</span><span class="crumb" ${d(.4)}>النظام</span><span class="arr" ${d(.5)}>←</span><span class="crumb" ${d(.6)}>الطاقة والبطارية</span></div>
<div class="card menu inz" style="--d:.75s"><h4>وضع الطاقة</h4><div class="rows"><div class="hlr" style="--d:1.65s"></div>
 <div class="it">🍃 أفضل كفاءة للطاقة</div><div class="it">⚖️ متوازن</div><div class="it">🔥 أفضل أداء</div></div></div>
<div class="ripple" style="--d:1.6s;left:520px;top:975px"></div>
<div class="tapc" style="--d:1.05s;left:470px;top:960px">👆</div>` },
  { dur: 3.4, html: `
<div class="step"><b>3</b><span>الحل 3 من 3</span></div>
<div class="ttl">${words('أغلق *البرنامج الثقيل*')}</div>
<div class="card tm inz" style="--d:.2s;--d2:.95s;--d3:1.6s">
 <h4>مدير المهام ← العمليات ← رتّب حسب CPU</h4>
 <div class="tr hot"><span>🌐 متصفح بـ 30 تبويبًا</span><b>78%</b></div>
 <div class="tr"><span>📝 Word</span><b>3%</b></div>
 <div class="endbtn">إنهاء المهمة</div>
</div>
<div class="meter" style="--d:1.75s"><div class="lb"><span class="h0">🌡️ ساخن جدًا</span><span class="h1">❄️ برد اللابتوب ✅</span></div><div class="bar"><i></i></div></div>
<div class="note" style="--d:.6s;top:1330px">افتح مدير المهام: زر الفأرة الأيمن على «ابدأ»</div>` },
  cta('💻', 'أرسله لصديق لابتوبه يسخن 🔥', 'تابع حتى لا يفوتك الجزء القادم من «كمبيوترك…»'),
]);

// ---------- REEL 2 ----------
const cells = Array.from({ length: 30 }, (_, i) => `<i style="--d:${(0.08 + i * 0.07).toFixed(2)}s">${i + 1}</i>`).join('');
const r2 = build([
  { dur: 2.8, html: `
<div class="lbl">أمر ChatGPT جاهز 📌</div>
<div class="hookt"><div class="t">تعلّم أي <span class="m">مهارة</span><br>في 30 يومًا</div><div class="s">بأمر واحد في ChatGPT 👇 احفظه</div></div>
<div class="cal">${cells}</div>
<div class="trophy">🏆</div>` },
  { dur: 5.2, html: `
<div class="ttl" style="top:150px;font-size:70px">${words('انسخ الأمر 👇 وغيّر ما بين القوسين')}</div>
<div class="card pwin inz" style="--d:.1s"><div class="hd"><i></i><i></i><i></i>&nbsp;ChatGPT</div><div class="bd">أريد تعلّم <span class="phd">[المهارة]</span> من الصفر خلال 30 يومًا، ولديّ <span class="phd">[ساعة]</span> يوميًا.
اعمل لي خطة يومًا بيوم: ماذا أتعلّم كل يوم، ومصدرًا مجانيًا لكل أسبوع، وتمرينًا عمليًا يوميًا، واختبارًا قصيرًا في نهاية كل أسبوع.
ابدأ بسؤالي عن مستواي الحالي.</div></div>
<div class="stop">⏸️ أوقف الفيديو وانسخ الأمر</div>
<div class="copy">الأمر كاملًا في الوصف أيضًا 📌</div>` },
  { dur: 3.2, html: `
<div class="ttl">${words('ستحصل على:')}</div>
<div class="list">
 <div class="li" style="--d:.15s"><em>📅</em>خطة لـ <span class="m">30 يومًا</span></div>
 <div class="li" style="--d:.35s"><em>🆓</em>مصادر <span class="m">مجانية</span></div>
 <div class="li" style="--d:.55s"><em>🛠️</em>تمرين عملي كل يوم</div>
 <div class="li" style="--d:.75s"><em>✅</em>اختبار كل أسبوع</div>
</div>
<div class="note" style="--d:1.1s;top:1300px">يعمل في ChatGPT و Gemini مجانًا</div>` },
  { dur: 3.0, html: `
<div class="ttl" style="text-align:center">${words('تريد *10 أوامر أخرى* <br> للتعلّم والدراسة؟')}</div>
<div class="card cmt inz" style="--d:.35s"><div class="av"></div><div><div class="nm">@you</div><div class="tx" style="--d:.8s">مهارة</div></div><div class="hr" style="--d:1.5s">❤️</div></div>
<div class="card dm inz" style="--d:1.75s">📩 تصلك الأوامر العشرة في الرسائل</div>
<div class="note" style="--d:.5s;top:1360px">اكتب «مهارة» في التعليقات 👇</div>` },
  cta('📌', 'احفظه وأرسله لصديق يريد مهارة جديدة في 2027'),
]);

// ---------- REEL 3 ----------
const flakes = (n, seed) => { let s = seed, o = ''; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < n; i++) { const du = 2.2 + r() * 2; o += `<i style="left:${Math.round(r() * 650)}px;font-size:${Math.round(30 + r() * 44)}px;animation-duration:${du.toFixed(2)}s;animation-delay:-${(r() * du).toFixed(2)}s">❄</i>`; } return o; };
const confetti = (n) => { const cols = ['#7CF0C2', '#FFD27A', '#FF7A9C', '#7AB8FF', '#C79BFF']; let o = '';
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; const R = 240 + (i % 4) * 80; o += `<b style="background:${cols[i % 5]};--x:${Math.round(Math.cos(a) * R)}px;--y:${Math.round(Math.sin(a) * R + 140)}px;--d:1.25s"></b>`; } return o; };
const phone = (snowDelay, msgDelay, top = 620) => `<div class="ph" style="top:${top}px"><div class="top"><div class="av">م</div>صديقي</div>
 <div class="msgs"><div class="m1">كل عام وأنت بخير 🎉</div><div class="m2" style="--d:${msgDelay}s${snowDelay < 0 ? ';animation:none' : ''}">❄️</div></div>
 <div class="snow" style="--s:${snowDelay}s${snowDelay < 0 ? ';animation:none;opacity:1' : ''}">${flakes(38, 11)}</div>
 <div class="bar2"><div class="inp">❄️</div><div class="snd">➤</div></div></div>`;
const r3 = build([
  { dur: 3.0, html: `
<div class="lbl">واتساب: ميزة جديدة ❄️</div>
<div class="hookt" style="top:170px"><div class="t" style="font-size:108px">أرسل ❄️ في واتساب…<br><span class="m">وشاهد ماذا يحدث!</span></div></div>
${phone(-1, 0, 640)}` },
  { dur: 3.4, html: `
<div class="ttl" style="top:150px;text-align:center;font-size:72px">${words('الثلج *يتساقط على الشاشة* <br> لك ولصديقك ❄️')}</div>
${phone(0.95, 0.55, 600)}
<div class="ripple" style="--d:.4s;left:780px;top:1600px"></div>
<div class="tapc" style="--d:.0s;left:760px;top:1600px">👆</div>` },
  { dur: 3.2, html: `
<div class="ttl" style="top:150px;text-align:center;font-size:72px">${words('اضغط مطوّلًا على رسالة <br> واختر *🎉 للاحتفال*')}</div>
<div class="ph" style="top:600px"><div class="top"><div class="av">م</div>صديقي</div>
 <div class="msgs" style="top:520px"><div class="m1">نجحت في الامتحان! 🥳</div></div>
 <div class="tray" style="--d:.35s;--d2:1.0s;top:380px"><span>❤️</span><span>😂</span><span>😮</span><span class="sel">🎉</span><span>🙏</span></div>
 <div class="bar2"><div class="inp">رسالة</div><div class="snd">🎤</div></div></div>
<div class="conf" style="left:430px;top:960px">${confetti(28)}</div>
<div class="react" style="--d:1.35s;left:520px;top:1240px">🎉</div>` },
  { dur: 3.0, html: `
<div class="ttl">${words('لم يظهر لك؟ *لا تقلق*')}</div>
<div class="big3">
 <div class="b3" style="--d:.2s"><b>1</b><div>حدّث واتساب<small>من متجر التطبيقات</small></div></div>
 <div class="b3" style="--d:.4s"><b>2</b><div>تصل للحسابات تدريجيًا<small>ظهرت أولًا في النسخ التجريبية</small></div></div>
 <div class="b3" style="--d:.6s"><b>3</b><div>لموسم الأعياد فقط ⏳<small>جرّبها قبل أن تختفي</small></div></div>
</div>` },
  cta('❄️', 'أرسل ❄️ لصديقك الآن… ثم أرسل له الفيديو 😄'),
]);

for (const [n, r] of [['r1', r1], ['r2', r2], ['r3', r3]]) { fs.writeFileSync(`/home/claude/build/p_${n}.json`, JSON.stringify(r)); console.log(n, r.total.toFixed(2)); }

// ---------- REEL 3b: WhatsApp two-step verification ----------
const x3 = `<style>
.scam{position:absolute;top:240px;left:30px;right:30px;display:flex;flex-direction:column;gap:20px}
.scam .in{align-self:flex-end;background:#202C33;border-radius:28px;padding:20px 28px;font-size:44px;line-height:1.45;max-width:92%}
.scam .num{font-size:34px;color:#FF8A8A;font-weight:900;direction:ltr;text-align:right;margin-bottom:4px}
.warnb{position:absolute;left:0;right:0;margin:auto;width:max-content;top:1250px;background:#FF5E5E;color:#fff;border-radius:40px;padding:14px 40px;font-size:50px;font-weight:900;white-space:nowrap;z-index:8;animation:pulse .8s ease-in-out infinite}
.lock{position:absolute;font-size:120px;z-index:8;animation:flick .5s ease-in-out infinite alternate}
.togc{top:820px;right:80px;left:80px;padding:44px 46px;display:flex;align-items:center;justify-content:space-between}
.togc .nm{font-size:62px;font-weight:900}.togc .ds{font-size:40px;color:#8D97B0;font-weight:800;margin-top:6px}
.sw{width:200px;height:104px;border-radius:60px;background:#3A4566;position:relative;direction:ltr;flex:none;animation:swon .3s both;animation-delay:var(--d)}
.sw i{position:absolute;top:12px;left:12px;width:80px;height:80px;border-radius:50%;background:#E9EEF8;animation:kn .3s both;animation-delay:var(--d)}
@keyframes swon{to{background:#7CF0C2}}@keyframes kn{to{left:108px;background:#0E1424}}
.pin{position:absolute;top:500px;left:0;right:0;display:flex;justify-content:center;gap:22px;direction:ltr;z-index:4}
.pin i{width:128px;height:160px;border-radius:30px;background:#151D33;border:4px solid #33406A;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:80px;color:#7CF0C2;position:relative}
.pin i:after{content:"●";opacity:0;animation:on .1s both;animation-delay:var(--d)}
.pin i{animation:pbord .1s both;animation-delay:var(--d)}@keyframes pbord{to{border-color:#7CF0C2}}
.mail{top:900px;right:80px;left:80px;padding:34px 40px}
.mail .lb{font-size:44px;color:#C9D1E3;font-weight:800;margin-bottom:16px}
.mail .f{height:110px;border-radius:26px;background:#0E1424;border:3px solid #33406A;display:flex;align-items:center;padding:0 30px;font-size:50px;direction:ltr;color:#fff;overflow:hidden;white-space:nowrap}
.mail .f span{display:inline-block;overflow:hidden;width:0;animation:typeM .8s steps(14,end) both;animation-delay:var(--d)}
@keyframes typeM{to{width:14ch}}
.savebtn{position:absolute;top:1220px;right:80px;left:80px;text-align:center;background:#7CF0C2;color:#0E1424;border-radius:30px;padding:22px;font-size:58px;font-weight:900;z-index:4;opacity:0;animation:pop .35s both, tapb .3s both;animation-delay:var(--d),calc(var(--d) + .4s)}
.b3.red b{background:#FF5E5E;color:#fff}
</style>`;
const r3b = build([
  { dur: 3.0, html: `${x3}
<div class="lbl">واتساب: احمِ حسابك 🔐</div>
<div class="hookt" style="top:170px"><div class="t" style="font-size:104px">حسابك في واتساب<br><span class="r">قد يُسرق برسالة!</span></div><div class="s">فعّل هذه الحماية الآن 👇</div></div>
<div class="ph" style="top:700px;height:1040px"><div class="top"><div class="av" style="background:#FF8A8A">؟</div>رقم غريب</div>
 <div class="scam"><div class="in">أرسلتُ لك رمزًا من 6 أرقام بالخطأ، أرسله لي من فضلك 🙏</div></div>
 <div class="bar2"><div class="inp">رسالة</div><div class="snd">🎤</div></div></div>
<div class="warnb">⚠️ احتيال لسرقة حسابك</div>` },
  { dur: 3.2, html: `${x3}
<div class="step"><b>1</b><span>الخطوة 1 من 2</span></div>
<div class="ttl">${words('فعّل *التحقق بخطوتين*')}</div>
<div class="crumbs"><span class="crumb" ${d(.2)}>⚙️ الإعدادات</span><span class="arr" ${d(.3)}>←</span><span class="crumb" ${d(.4)}>الحساب</span><span class="arr" ${d(.5)}>←</span><span class="crumb" ${d(.6)}>التحقق بخطوتين</span></div>
<div class="card togc inz" style="--d:.8s"><div><div class="nm">التحقق بخطوتين</div><div class="ds">اضغط «تفعيل»</div></div><div class="sw" style="--d:1.7s"><i style="--d:1.7s"></i></div></div>
<div class="ripple" style="--d:1.65s;left:260px;top:905px"></div>
<div class="tapc" style="--d:1.0s;left:220px;top:900px">👆</div>` },
  { dur: 3.4, html: `${x3}
<div class="step"><b>2</b><span>الخطوة 2 من 2</span></div>
<div class="ttl">${words('أنشئ رمزًا من *6 أرقام*')}</div>
<div class="pin">${[0,1,2,3,4,5].map(i => `<i style="--d:${(0.5 + i * 0.14).toFixed(2)}s"></i>`).join('')}</div>
<div class="card mail inz" style="--d:1.3s"><div class="lb">📧 أضف بريدك لاسترجاع الرمز إذا نسيته</div><div class="f"><span style="--d:1.7s">name@gmail.com</span></div></div>
<div class="savebtn" style="--d:2.6s">حفظ ✓</div>` },
  { dur: 3.2, html: `${x3}
<div class="ttl">${words('⚠️ *لا ترسل أي رمز* لأحد')}</div>
<div class="big3">
 <div class="b3 red" style="--d:.2s"><b>✕</b><div>رمز الـ 6 أرقام في الرسائل<small>لا ترسله لأحد، حتى لو كان صديقك</small></div></div>
 <div class="b3" style="--d:.45s"><b>🔐</b><div>رمز PIN يحميك<small>لا يدخل أحد حسابك بدونه، حتى لو أخذ رمز الرسائل</small></div></div>
 <div class="b3" style="--d:.7s"><b>🔔</b><div>سيسألك عنه واتساب أحيانًا<small>حتى لا تنساه</small></div></div>
</div>` },
  cta('🔐', 'أرسله لأهلك وأصدقائك قبل أن يُسرق حساب أحدهم'),
]);
fs.writeFileSync('/home/claude/build/p_r3b.json', JSON.stringify(r3b)); console.log('r3b', r3b.total.toFixed(2));
