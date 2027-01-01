// Sample reel for a future religious page: authentic hadith (متفق عليه) + original rain ambience, no music, no handle.
const fs = require('fs');
const A = '/home/claude/build/amiri/package/files/';
let s = 11, drops = '';
const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
for (let i = 0; i < 140; i++) {
  const du = 0.55 + r() * 0.45, len = 60 + r() * 90, op = (0.15 + r() * 0.35).toFixed(2);
  drops += `<i style="left:${Math.round(r() * 1120 - 20)}px;height:${len.toFixed(0)}px;opacity:${op};animation-duration:${du.toFixed(2)}s;animation-delay:-${(r() * du).toFixed(2)}s"></i>`;
}
let stars = '';
for (let i = 0; i < 40; i++) stars += `<b style="left:${Math.round(r() * 1080)}px;top:${Math.round(r() * 700)}px;animation-delay:-${(r() * 3).toFixed(2)}s"></b>`;
const css = `<style>
@font-face{font-family:Amiri;font-weight:400;src:url(file://${A}amiri-arabic-400-normal.woff2) format('woff2')}
@font-face{font-family:Amiri;font-weight:700;src:url(file://${A}amiri-arabic-700-normal.woff2) format('woff2')}
body{background:#070B1C}
.sky{position:absolute;inset:-60px;z-index:0;background:linear-gradient(180deg,#0A1030 0%,#18224A 45%,#2A2E5A 70%,#3A3560 100%);animation:kb 15s linear both}
@keyframes kb{from{transform:scale(1)}to{transform:scale(1.08)}}
.moon{position:absolute;top:110px;left:90px;width:120px;height:120px;border-radius:50%;background:radial-gradient(circle at 40% 40%,#FFF8E1,#F3DFA2);box-shadow:0 0 120px 40px rgba(243,223,162,.25);z-index:1;opacity:.85}
.stars b{position:absolute;width:5px;height:5px;border-radius:50%;background:#fff;opacity:.5;animation:tw 3s ease-in-out infinite;z-index:1}
@keyframes tw{50%{opacity:.1}}
.fog{position:absolute;left:-200px;right:-200px;bottom:250px;height:420px;z-index:3;background:radial-gradient(ellipse at center,rgba(170,160,210,.22),transparent 70%);animation:fg 15s linear both}
@keyframes fg{to{transform:translateX(160px)}}
.city{position:absolute;left:0;right:0;bottom:0;z-index:2}
.glow{position:absolute;bottom:420px;left:50%;width:700px;height:300px;margin-left:-350px;background:radial-gradient(ellipse,rgba(255,196,110,.25),transparent 70%);z-index:2}
.rain{position:absolute;inset:0;z-index:4;overflow:hidden;transform:rotate(8deg) scale(1.15)}
.rain i{position:absolute;top:-200px;width:3px;border-radius:2px;background:linear-gradient(180deg,transparent,rgba(200,215,255,.9));animation:fall linear infinite}
@keyframes fall{to{transform:translateY(2300px)}}
.vig{position:absolute;inset:0;z-index:5;background:radial-gradient(ellipse at 50% 45%,transparent 45%,rgba(3,5,15,.75))}
.txt{position:absolute;left:70px;right:70px;top:300px;z-index:8;text-align:center;font-family:Amiri,'DejaVu Serif',serif;color:#F5EEDC;direction:rtl}
.hk{font-family:Cairo,sans-serif;font-weight:900;font-size:76px;color:#fff;line-height:1.3}
.hk span{color:#F3C969}
.sep{width:220px;height:4px;margin:46px auto 40px;background:linear-gradient(90deg,transparent,#F3C969,transparent)}
.ln{font-size:82px;font-weight:700;line-height:1.55;opacity:0;animation:inl 1s ease-out both;animation-delay:var(--d);text-shadow:0 4px 30px rgba(0,0,0,.6)}
.ln.sm{font-size:58px;font-weight:400;color:#D9D2C0}
@keyframes inl{from{opacity:0;filter:blur(10px);transform:translateY(25px)}to{opacity:1;filter:none;transform:none}}
.gold{margin-top:40px;font-size:96px;font-weight:700;line-height:1.5;color:#F3C969;opacity:0;animation:inl 1.2s ease-out both, gl 2.5s ease-in-out infinite;animation-delay:var(--d),calc(var(--d) + 1.2s);text-shadow:0 0 40px rgba(243,201,105,.45)}
@keyframes gl{50%{text-shadow:0 0 70px rgba(243,201,105,.8)}}
.src{margin-top:26px;display:inline-block;border:2px solid rgba(243,201,105,.6);border-radius:40px;padding:6px 34px;font-family:Cairo,sans-serif;font-size:40px;font-weight:700;color:#F3C969;opacity:0;animation:inl .8s both;animation-delay:var(--d)}
.end{position:absolute;left:60px;right:60px;bottom:260px;z-index:8;text-align:center;font-family:Cairo,sans-serif;font-weight:800;font-size:52px;color:#fff;opacity:0;animation:inl 1s both;animation-delay:var(--d)}
.end small{display:block;font-size:40px;color:#C9C3E0;margin-top:10px;font-weight:700}
.prog{position:absolute;top:0;left:0;right:0;height:8px;background:rgba(255,255,255,.08);z-index:9}
.prog i{position:absolute;right:0;top:0;bottom:0;width:0;background:#F3C969;animation:pg 15s linear both}
@keyframes pg{to{width:100%}}
</style>`;
const city = `<svg class="city" viewBox="0 0 1080 700" width="1080" height="700" preserveAspectRatio="none">
<g fill="#0B0E22">
<rect x="0" y="470" width="1080" height="230"/>
<rect x="60" y="420" width="140" height="80"/><rect x="230" y="450" width="90" height="60"/><rect x="820" y="430" width="120" height="70"/><rect x="960" y="455" width="100" height="50"/>
<rect x="330" y="300" width="34" height="200"/><path d="M322 300 L347 235 L372 300Z"/><rect x="340" y="270" width="14" height="14"/>
<rect x="716" y="300" width="34" height="200"/><path d="M708 300 L733 235 L758 300Z"/>
<rect x="400" y="390" width="280" height="110"/>
<path d="M415 395 Q540 200 665 395Z"/><rect x="536" y="230" width="8" height="40"/><circle cx="540" cy="226" r="9"/>
<path d="M380 430 Q420 360 460 430Z"/><path d="M620 430 Q660 360 700 430Z"/>
</g>
<g fill="#F3C969" opacity=".55"><rect x="520" y="430" width="40" height="60" rx="20"/><rect x="470" y="440" width="22" height="34" rx="11"/><rect x="588" y="440" width="22" height="34" rx="11"/><rect x="90" y="440" width="14" height="18"/><rect x="150" y="445" width="14" height="18"/><rect x="860" y="450" width="14" height="18"/></g>
</svg>`;
const html = `${css}<div class="sky"></div><div class="stars">${stars}</div><div class="moon"></div><div class="glow"></div>${city}<div class="fog"></div><div class="rain">${drops}</div><div class="vig"></div>
<div class="prog"><i></i></div>
<div class="txt">
<div class="hk">كلمتان <span>تُثقِلان ميزانك</span> 🤍</div>
<div class="sep"></div>
<div class="ln sm" style="--d:1.2s">قال رسول الله ﷺ:</div>
<div class="ln" style="--d:2.4s">«كلمتانِ خفيفتانِ على اللسانِ،</div>
<div class="ln" style="--d:4.2s">ثقيلتانِ في الميزانِ،</div>
<div class="ln" style="--d:6.0s">حبيبتانِ إلى الرحمنِ:</div>
<div class="gold" style="--d:7.8s">سبحانَ اللهِ وبحمدِه،<br>سبحانَ اللهِ العظيمِ»</div>
<div class="src" style="--d:10.2s">متفق عليه</div>
</div>
<div class="end" style="--d:11.6s">قُلها الآن… وأرسلها لمن تحب 🤍<small>لعلّها تُثقِل ميزانك وميزانه</small></div>`;
fs.writeFileSync('/home/claude/build/deen/s.json', JSON.stringify({ scenes: [{ dur: 15, raw: true, noHandle: true, html }] }));
