// NEW STYLE (2026-12-31): full-screen phone POV, night/purple palette, one big caption per scene, short.
const fs = require('fs'); const TR = 0.3;
const css = `<style>
body{background:#140B26}
.bgN{position:absolute;inset:0;z-index:0;background:radial-gradient(ellipse at 50% 0%,#3B1D6E,#140B26 60%)}
.wa{position:absolute;inset:0;z-index:1;background:#0B141A}
.wa .top{position:absolute;top:0;left:0;right:0;height:230px;background:#1F2C34;display:flex;align-items:center;gap:26px;padding:70px 50px 0;font-size:54px;font-weight:900;z-index:3}
.wa .av{width:104px;height:104px;border-radius:50%;background:#FFD27A;display:flex;align-items:center;justify-content:center;font-size:60px}
.wa .top small{display:block;font-size:34px;color:#8D97B0;font-weight:700}
.wa .msgs{position:absolute;left:40px;right:40px;bottom:250px;display:flex;flex-direction:column;gap:20px;z-index:2}
.bub{align-self:flex-start;background:#202C33;border-radius:30px;padding:16px 30px;font-size:50px;font-weight:800;max-width:86%;animation:bin .25s cubic-bezier(.2,.9,.3,1.3) both;animation-delay:var(--d,0s)}
.bub i{display:block;font-style:normal;font-size:32px;font-weight:900}
.bub.me{align-self:flex-end;background:#005C4B}
@keyframes grow{from{max-height:0;padding-top:0;padding-bottom:0;margin-top:-20px;opacity:0}to{max-height:200px;opacity:1}}
.bub.nb{animation:grow .3s ease-out both;animation-delay:var(--d)}
@keyframes bin{from{opacity:0;transform:translateY(60px) scale(.9)}to{opacity:1;transform:none}}
.wa .bar{position:absolute;bottom:0;left:0;right:0;height:160px;background:#1F2C34;display:flex;align-items:center;padding:0 34px 30px;gap:22px;z-index:3}
.wa .inp{flex:1;height:100px;border-radius:50px;background:#2A3942;color:#8D97B0;font-size:44px;display:flex;align-items:center;padding:0 36px}
.wa .snd{width:100px;height:100px;border-radius:50%;background:#00A884;display:flex;align-items:center;justify-content:center;font-size:48px}
.cap{position:absolute;left:60px;right:60px;z-index:9;text-align:center}
.cap b{display:inline-block;background:#fff;color:#140B26;border-radius:34px;padding:16px 40px;font-size:80px;line-height:1.3;font-weight:900;box-shadow:0 20px 60px rgba(0,0,0,.5);animation:capin .35s cubic-bezier(.2,.9,.3,1.3) both;animation-delay:var(--d,0s)}
.cap b.y{background:#FFD27A}.cap b.g{background:#7CF0C2}
.cap b.still{animation:none}
@keyframes capin{from{opacity:0;transform:scale(.6) rotate(-4deg)}to{opacity:1;transform:none}}
.badge{position:absolute;top:300px;right:60px;z-index:9;background:#FF4D6D;color:#fff;border-radius:50px;padding:8px 32px;font-size:44px;font-weight:900;animation:pulse .8s ease-in-out infinite}
.dim{position:absolute;inset:0;background:rgba(0,0,0,.45);z-index:5;opacity:0;animation:on .2s both;animation-delay:var(--d)}
.sel{position:absolute;left:40px;right:180px;z-index:6;opacity:0;animation:on .2s both;animation-delay:var(--d)}
.tray{position:absolute;left:40px;right:40px;z-index:7;background:#233138;border-radius:80px;padding:18px 24px;display:flex;justify-content:space-around;font-size:96px;animation:bin .3s both;animation-delay:var(--d)}
.tray span{border-radius:50%;padding:4px 14px}
.tray .pk{animation:pk .3s both;animation-delay:var(--d2)}
@keyframes pk{to{background:rgba(124,240,194,.4);transform:scale(1.35)}}
.tapc{position:absolute;font-size:130px;z-index:8;animation:tapc .6s cubic-bezier(.3,.8,.3,1) both;animation-delay:var(--d)}
@keyframes tapc{0%{opacity:0;transform:translate(160px,220px)}70%{opacity:1;transform:none}85%{transform:scale(.85)}100%{opacity:1;transform:none}}
.ripple{position:absolute;width:70px;height:70px;border-radius:50%;border:7px solid #7CF0C2;z-index:8;opacity:0;animation:rip .6s ease-out both;animation-delay:var(--d)}
@keyframes rip{0%{opacity:.9;transform:scale(.3)}100%{opacity:0;transform:scale(3.2)}}
@keyframes on{to{opacity:1}}
.disco{position:absolute;left:50%;top:330px;width:440px;height:440px;margin-left:-220px;border-radius:50%;z-index:6;
 background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.95),rgba(255,255,255,0) 22%),repeating-linear-gradient(0deg,rgba(14,20,36,.55) 0 4px,transparent 4px 40px),repeating-linear-gradient(90deg,rgba(14,20,36,.55) 0 4px,transparent 4px 40px),radial-gradient(circle,#E9EEF8,#8D97B0 70%,#4A5576);
 box-shadow:0 0 140px rgba(201,209,227,.6);animation:dball .8s cubic-bezier(.2,.9,.3,1.2) both, dsh 1s ease-in-out .8s infinite alternate;animation-delay:var(--d,0s),calc(var(--d,0s) + .8s)}
.disco:before{content:"";position:absolute;left:50%;top:-500px;width:8px;height:500px;margin-left:-4px;background:#8D97B0}
@keyframes dball{from{transform:translateY(-900px)}to{transform:none}}
@keyframes dsh{to{filter:hue-rotate(50deg) brightness(1.3)}}
.beams{position:absolute;inset:0;z-index:5;opacity:0;animation:on .3s both, spin 6s linear infinite;animation-delay:var(--d,0s),0s;transform-origin:50% 28%;
 background:repeating-conic-gradient(from 0deg at 50% 28%,rgba(124,240,194,.20) 0 5deg,transparent 5deg 24deg,rgba(255,122,156,.18) 24deg 29deg,transparent 29deg 48deg,rgba(255,210,122,.18) 48deg 53deg,transparent 53deg 72deg)}
@keyframes spin{to{transform:rotate(360deg)}}
.rain{position:absolute;inset:0;z-index:7;overflow:hidden;opacity:0;animation:on .2s both;animation-delay:var(--d,0s)}
.rain b{position:absolute;top:-60px;width:26px;height:44px;border-radius:6px;animation:fall linear infinite}
@keyframes fall{to{transform:translateY(2050px) rotate(540deg)}}
.yr{position:absolute;left:0;right:0;top:790px;text-align:center;font-size:230px;font-weight:900;color:#7CF0C2;z-index:8;direction:ltr;text-shadow:0 0 40px #7CF0C2,0 0 100px rgba(124,240,194,.6);animation:capin .4s both, pulse 1s ease-in-out infinite;animation-delay:var(--d,0s),calc(var(--d,0s) + .4s)}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.end{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:40px;text-align:center;padding:0 70px}
.end .big{font-size:96px;font-weight:900;line-height:1.25;animation:capin .4s both}
.end .big span{color:#FFD27A}
.end .h{direction:ltr;font-size:88px;font-weight:900;color:#7CF0C2;animation:capin .4s both .25s}
.end .s{font-size:50px;color:#C9D1E3;font-weight:800;animation:capin .4s both .4s}
.end .btn{background:#FFD27A;color:#140B26;border-radius:80px;padding:22px 90px;font-size:70px;font-weight:900;animation:capin .4s both .6s, pulse 1s ease-in-out 1.1s infinite}
.fw{position:absolute;font-size:110px;z-index:1;animation:capin .5s both, pulse 1.2s ease-in-out infinite;animation-delay:var(--d),calc(var(--d) + .5s)}
.hnd{position:absolute;bottom:182px;left:0;right:0;text-align:center;direction:ltr;font-size:36px;color:rgba(255,255,255,.55);font-weight:800;z-index:9}
.gbar{position:absolute;top:0;left:0;right:0;height:12px;background:rgba(255,255,255,.08);z-index:10}
.gbar i{position:absolute;right:0;top:0;bottom:0;background:linear-gradient(270deg,#FFD27A,#FF7A9C);width:var(--a);animation:gb var(--dur) linear both}
@keyframes gb{to{width:var(--b)}}
</style>`;
const rain = (n, seed) => { let s = seed, o = ''; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280; const cols = ['#7CF0C2', '#FFD27A', '#FF7A9C', '#7AB8FF', '#C79BFF'];
  for (let i = 0; i < n; i++) { const du = 2 + r() * 1.6; o += `<b style="left:${Math.round(r() * 1060)}px;background:${cols[i % 5]};animation-duration:${du.toFixed(2)}s;animation-delay:-${(r() * du).toFixed(2)}s"></b>`; } return o; };
const names = [['خالتي سعاد', '#FF7A9C'], ['أبو أحمد', '#7AB8FF'], ['ابن عمي', '#FFD27A'], ['أختي', '#C79BFF'], ['جدّتي', '#7CF0C2']];
const spam = (start, step, cls = '') => names.map(([n, c], i) => `<div class="bub ${cls}" style="--d:${(start + i * step).toFixed(2)}s"><i style="color:${c}">${n}</i>كل عام وأنتم بخير 🎉</div>`).join('');
const top = `<div class="top"><div class="av">👨‍👩‍👧‍👦</div><div>العائلة الكبيرة<small>47 مشاركًا</small></div></div>`;
const bar = `<div class="bar"><div class="inp">مراسلة</div><div class="snd">➤</div></div>`;
const hnd = `<div class="hnd">@eng.tasneem.sadi</div>`;
function build(scenes) {
  const total = scenes.reduce((a, s) => a + s.dur, 0) - TR * (scenes.length - 1); let t = 0;
  return { total, scenes: scenes.map(s => { const a = (t / total * 100).toFixed(2), b = (Math.min(total, t + s.dur) / total * 100).toFixed(2); t += s.dur - TR;
    return { dur: s.dur, raw: true, noHandle: true, html: `${css}<div class="bgN"></div><div class="gbar"><i style="--a:${a}%;--b:${b}%;--dur:${s.dur}s"></i></div>${s.html}` }; }) };
}
const r = build([
  { dur: 3.0, html: `<div class="wa">${top}<div class="msgs">${spam(-1, 0).replace(/--d:-1\.00s/g, '--d:-1s')}${spam(0.4, 0.4, 'nb')}</div>${bar}</div>
<div class="badge">+238 رسالة 🔔</div>
<div class="cap" style="top:430px"><b class="still">الساعة 12:00 في<br>مجموعة العائلة 😅</b></div>${hnd}` },
  { dur: 3.2, html: `<div class="wa">${top}<div class="msgs">${spam(-1, 0)}</div>${bar}</div>
<div class="dim" style="--d:.3s"></div>
<div class="tray" style="--d:.5s;--d2:1.3s;top:860px"><span>❤️</span><span>😂</span><span>😮</span><span class="pk">🎉</span><span>🙏</span></div>
<div class="ripple" style="--d:1.3s;left:470px;top:900px"></div><div class="tapc" style="--d:.8s;left:430px;top:900px">👆</div>
<div class="cap" style="top:420px"><b class="y" style="--d:.1s">اضغط مطوّلًا على أي رسالة<br>واختر 🎉</b></div>${hnd}` },
  { dur: 3.4, html: `<div class="wa">${top}<div class="msgs">${spam(-1, 0)}</div>${bar}</div>
<div class="beams" style="--d:.1s"></div><div class="disco" style="--d:0s"></div><div class="rain" style="--d:.2s">${rain(60, 3)}</div><div class="yr" style="--d:.6s">2027</div>
<div class="cap" style="top:1110px"><b class="g" style="--d:1.0s">كرة ديسكو 2027 🪩<br>ويراها الجميع!</b></div>
<div class="cap" style="top:1400px"><b style="--d:1.6s;font-size:42px;padding:10px 30px">لم تظهر؟ حدّث واتساب ✅</b></div>${hnd}` },
  { dur: 2.6, html: `<div class="fw" style="--d:.1s;left:90px;top:200px">🎆</div><div class="fw" style="--d:.3s;right:90px;top:230px">🎇</div><div class="fw" style="--d:.5s;left:140px;top:1450px">✨</div>
<div class="end"><div class="big">أرسله للمجموعة<br><span>قبل الساعة 12</span> 🎉</div><div class="h">@eng.tasneem.sadi</div><div class="s">حيلة تقنية كل يوم ✨</div><div class="btn">تابِع</div></div>` },
]);
fs.writeFileSync('/home/claude/build/p_r4.json', JSON.stringify(r)); console.log(r.total.toFixed(2));
