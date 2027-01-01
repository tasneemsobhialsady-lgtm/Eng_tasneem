// 2027-01-01 — three reels, three formats, three palettes (none used on 2026-12-31):
//  r1 (14:00) MISTAKE → FIX, warm cream/orange: "القرص C ممتلئ؟ توقّف عن حذف صورك" (Cleanup recommendations + Storage Sense)
//  r2 (18:00) PROMPT on lined paper, deep green: "لا توقّع أي عقد قبل هذا الأمر" (contract explainer prompt)
//  r3 (21:00) QUIZ / CHALLENGE, dark teal + lime: "من يستطيع إضافتك لمجموعة واتساب؟" (groups privacy)
// usage: node reels_2027-01-01.js  -> writes /home/claude/build/d_r1.json d_r2.json d_r3.json
const fs = require('fs'); const TR = 0.3;
const common = `
.gbar{position:absolute;top:0;left:0;right:0;height:12px;z-index:20}
.gbar i{position:absolute;right:0;top:0;bottom:0;width:var(--a);animation:gb var(--dur) linear both}
@keyframes gb{to{width:var(--b)}}
@keyframes zin{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes zup{from{opacity:0;transform:translateY(60px)}to{opacity:1;transform:none}}
@keyframes zon{to{opacity:1}}
@keyframes zoff{to{opacity:0}}
@keyframes zpulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
@keyframes zshake{0%,100%{transform:none}25%{transform:rotate(-3deg)}75%{transform:rotate(3deg)}}
.zi{animation:zin .35s cubic-bezier(.2,.9,.3,1.3) both;animation-delay:var(--d,0s)}
.zu{animation:zup .4s cubic-bezier(.2,.8,.3,1) both;animation-delay:var(--d,0s)}
.tapx{position:absolute;font-size:120px;z-index:18;animation:tapx .6s cubic-bezier(.3,.8,.3,1) both;animation-delay:var(--d)}
@keyframes tapx{0%{opacity:0;transform:translate(160px,220px)}70%{opacity:1;transform:none}85%{transform:scale(.85)}100%{opacity:1;transform:none}}
.ripx{position:absolute;width:70px;height:70px;border-radius:50%;border:7px solid var(--rc,#fff);z-index:18;opacity:0;animation:ripx .6s ease-out both;animation-delay:var(--d)}
@keyframes ripx{0%{opacity:0;transform:scale(.3)}1%{opacity:.9;transform:scale(.3)}100%{opacity:0;transform:scale(3.2)}}
.hndx{position:absolute;bottom:80px;left:0;right:0;text-align:center;direction:ltr;font-size:36px;font-weight:800;z-index:19}
.ltr{direction:ltr;unicode-bidi:isolate;display:inline-block}
`;
function build(css, bg, barColor, sc) {
  const total = sc.reduce((a, s) => a + s.dur, 0) - TR * (sc.length - 1); let t = 0;
  return { total, scenes: sc.map(s => { const a = (t / total * 100).toFixed(2), b = (Math.min(total, t + s.dur) / total * 100).toFixed(2); t += s.dur - TR;
    return { dur: s.dur, raw: true, noHandle: true, html: `<style>${common}${css}.gbar{background:${barColor[0]}}.gbar i{background:${barColor[1]}}</style>${bg}<div class="gbar"><i style="--a:${a}%;--b:${b}%;--dur:${s.dur}s"></i></div>${s.html}` }; }) };
}

/* ---------------- REEL 1: mistake → fix, warm light ---------------- */
const c1 = `
body{background:#FFF4E6;color:#2B1608}
.w1bg{position:absolute;inset:0;z-index:0;background:radial-gradient(circle at 90% 8%,#FFD9B0,transparent 45%),radial-gradient(circle at 5% 92%,#FFE7C2,transparent 45%),#FFF4E6}
.w1str{position:absolute;inset:-200px;z-index:0;background:repeating-linear-gradient(135deg,rgba(255,107,44,.06) 0 40px,transparent 40px 80px);animation:w1m 6s linear infinite}
@keyframes w1m{to{transform:translate(113px,0)}}
.w1hk{position:absolute;top:140px;left:50px;right:50px;text-align:center;z-index:5}
.w1hk .t{font-size:98px;font-weight:900;line-height:1.18}
.w1hk .t span{color:#E8430F}
.w1hk .stop{display:inline-block;margin-top:26px;background:#E8430F;color:#fff;border-radius:30px;padding:10px 40px;font-size:66px;font-weight:900;transform:rotate(-3deg)}
.w1drv{position:absolute;top:720px;left:90px;right:90px;z-index:4;background:#fff;border-radius:40px;padding:36px 44px;box-shadow:0 30px 70px rgba(120,50,0,.15)}
.w1drv .nm{display:flex;justify-content:space-between;align-items:center;font-size:50px;font-weight:900}
.w1drv .nm b{color:#E8430F}
.w1bar{height:56px;border-radius:28px;background:#F3E3D3;margin-top:22px;overflow:hidden;position:relative}
.w1bar i{position:absolute;right:0;top:0;bottom:0;border-radius:28px;width:var(--w);background:linear-gradient(270deg,#E8430F,#FF9A3C)}
.w1bar i.go{animation:w1go .9s cubic-bezier(.3,.8,.3,1) both;animation-delay:var(--d)}
@keyframes w1go{to{width:var(--w2);background:linear-gradient(270deg,#16A34A,#4ADE80)}}
.w1files{position:absolute;top:1130px;left:90px;right:90px;display:flex;gap:28px;justify-content:center;z-index:4}
.w1files div{width:250px;height:250px;border-radius:36px;background:#fff;box-shadow:0 20px 50px rgba(120,50,0,.12);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:120px;position:relative}
.w1files div small{font-size:38px;font-weight:900;color:#7A5A44}
.w1files div:after{content:"✖";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:230px;color:#E8430F;opacity:0;animation:zin .3s both;animation-delay:var(--x)}
.w1cap{position:absolute;left:60px;right:60px;top:1470px;text-align:center;font-size:54px;font-weight:900;color:#7A3A10;z-index:5}
.w1step{position:absolute;top:130px;left:60px;right:60px;z-index:5;display:flex;align-items:center;gap:26px}
.w1step b{flex:none;width:130px;height:130px;border-radius:50%;background:#16A34A;color:#fff;display:flex;align-items:center;justify-content:center;font-size:74px;font-weight:900}
.w1step div{font-size:78px;font-weight:900;line-height:1.15}
.w1step div span{color:#16A34A}
.w1path{position:absolute;top:340px;left:60px;right:60px;z-index:5;display:flex;flex-wrap:wrap;gap:14px;align-items:center}
.w1path i{font-style:normal;background:#2B1608;color:#FFF4E6;border-radius:22px;padding:10px 26px;font-size:44px;font-weight:900;animation:zin .3s both;animation-delay:var(--d)}
.w1path u{text-decoration:none;color:#E8430F;font-size:46px;font-weight:900}
.w1win{position:absolute;left:60px;right:60px;z-index:4;background:#fff;border-radius:36px;box-shadow:0 30px 80px rgba(120,50,0,.18);overflow:hidden;animation:zup .45s both;animation-delay:var(--d,0s)}
.w1win .hd{height:100px;background:#FBEBDC;display:flex;align-items:center;padding:0 36px;font-size:44px;font-weight:900;color:#5B3A22;gap:14px}
.w1win .rw{display:flex;align-items:center;justify-content:space-between;min-height:124px;padding:0 36px;font-size:46px;font-weight:900;border-top:2px solid #FBEBDC}
.w1win .rw small{font-size:40px;color:#7A5A44;font-weight:900}
.w1chk{display:inline-flex;width:58px;height:58px;border-radius:14px;border:5px solid #C9B8A8;margin-left:20px;align-items:center;justify-content:center;font-size:40px;color:#fff;vertical-align:middle;animation:w1ck .2s both;animation-delay:var(--d)}
@keyframes w1ck{to{background:#16A34A;border-color:#16A34A}}
.w1btn{display:block;margin:26px 36px 34px;text-align:center;background:#F3E3D3;border-radius:26px;padding:18px;font-size:50px;font-weight:900;animation:w1bt .3s both;animation-delay:var(--d)}
@keyframes w1bt{50%{transform:scale(.94)}100%{background:#16A34A;color:#fff}}
.w1tg{width:190px;height:100px;border-radius:50px;background:#D8C8B8;position:relative;flex:none;animation:w1tgb .25s both;animation-delay:var(--d)}
.w1tg:after{content:"";position:absolute;top:12px;right:12px;width:76px;height:76px;border-radius:50%;background:#fff;box-shadow:0 4px 10px rgba(0,0,0,.2);animation:w1tgk .25s both;animation-delay:var(--d)}
@keyframes w1tgb{to{background:#16A34A}} @keyframes w1tgk{to{right:102px}}
.w1note{position:absolute;left:70px;right:70px;text-align:center;font-size:48px;font-weight:900;color:#5B3A22;z-index:5;animation:zup .4s both;animation-delay:var(--d)}
.w1warn{position:absolute;left:80px;right:80px;text-align:center;z-index:5;background:#FFE1D2;border:4px solid #E8430F;border-radius:30px;padding:18px 26px;font-size:44px;font-weight:900;color:#B2330A;animation:zin .35s both;animation-delay:var(--d)}
.w1big{position:absolute;top:1000px;left:0;right:0;text-align:center;font-size:118px;font-weight:900;color:#16A34A;z-index:5;animation:zin .4s cubic-bezier(.2,.9,.3,1.4) both, zpulse 1s ease-in-out infinite;animation-delay:var(--d),calc(var(--d) + .4s)}
.w1end{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:40px;text-align:center;padding:0 70px}
.w1end .q{font-size:86px;font-weight:900;line-height:1.2;animation:zin .4s both}
.w1end .q span{color:#E8430F}
.w1end .row{display:flex;align-items:center;gap:34px;background:#fff;border-radius:60px;padding:26px 50px;box-shadow:0 24px 60px rgba(120,50,0,.15);animation:zin .4s both .2s}
.w1end .row .lb{font-size:62px;font-weight:900}
.w1end .h{direction:ltr;font-size:80px;font-weight:900;color:#2B1608;animation:zin .4s both .4s}
.w1end .s{font-size:48px;font-weight:800;color:#7A5A44;animation:zin .4s both .55s}
.w1end .snd{background:#2B1608;color:#FFF4E6;border-radius:40px;padding:16px 50px;font-size:52px;font-weight:900;animation:zin .4s both .7s}
`;
const bg1 = `<div class="w1bg"></div><div class="w1str"></div>`;
const h1 = `<div class="hndx" style="color:#A07F66">@eng.tasneem.sadi</div>`;
const r1 = build(c1, bg1, ['#F3E3D3', '#E8430F'], [
  { dur: 2.8, html: `<div class="w1hk"><div class="t">القرص <span class="ltr">C:</span> <span>ممتلئ؟</span> 💻</div><div class="stop">توقّف عن حذف صورك ✋</div></div>
<div class="w1drv"><div class="nm"><span>القرص المحلي <span class="ltr">(C:)</span></span><b>بقي 1 جيجا!</b></div><div class="w1bar"><i style="--w:97%"></i></div></div>
<div class="w1files"><div style="--x:.5s">🖼️<small>صورك</small></div><div style="--x:.8s">🎓<small>مشاريعك</small></div><div style="--x:1.1s">📱<small>برامجك</small></div></div>
<div class="w1cap">المساحة الحقيقية مخبّأة هنا 👇</div>${h1}` },
  { dur: 3.2, html: `<div class="w1step"><b>1</b><div>احذف <span>الملفات المؤقتة</span></div></div>
<div class="w1path"><i class="ltr" style="--d:.1s">Win + I</i><u>←</u><i style="--d:.25s">النظام</i><u>←</u><i style="--d:.4s">التخزين</i><u>←</u><i style="--d:.55s">توصيات التنظيف</i></div>
<div class="w1win" style="--d:.5s;top:640px"><div class="hd">🧹 توصيات التنظيف</div>
 <div class="rw"><span><span class="w1chk" style="--d:1.2s">✓</span>الملفات المؤقتة</span><small class="ltr">6.4 GB</small></div>
 <div class="rw"><span><span class="w1chk" style="--d:1.35s">✓</span>سلة المحذوفات</span><small class="ltr">2.1 GB</small></div>
 <div class="rw"><span><span class="w1chk" style="animation:none"></span>التنزيلات</span><small>راجعها أولًا</small></div>
 <span class="w1btn" style="--d:2.0s">تنظيف</span></div>
<div class="ripx" style="--d:2.0s;--rc:#16A34A;left:500px;top:1230px"></div><div class="tapx" style="--d:1.5s;left:460px;top:1220px">👆</div>
<div class="w1warn" style="--d:2.3s;top:1420px">⚠️ لا تحدّد «التنزيلات» قبل أن تراجعها</div>${h1}` },
  { dur: 2.7, html: `<div class="w1step"><b>2</b><div>شغّل <span>استشعار التخزين</span></div></div>
<div class="w1path"><i style="--d:.1s">التخزين</i><u>←</u><i style="--d:.25s">استشعار التخزين</i></div>
<div class="w1win" style="--d:.3s;top:620px"><div class="hd">⚙️ إدارة التخزين</div>
 <div class="rw" style="min-height:170px"><span>استشعار التخزين<br><small>ينظّف الملفات المؤقتة وحده</small></span><span class="w1tg" style="--d:1.2s"></span></div></div>
<div class="ripx" style="--d:1.2s;--rc:#16A34A;left:190px;top:840px"></div><div class="tapx" style="--d:.7s;left:150px;top:830px">👆</div>
<div class="w1note" style="--d:1.5s;top:1000px">يحذف الملفات المؤقتة ومحتوى سلة المحذوفات القديم تلقائيًا 🔁</div>${h1}` },
  { dur: 2.4, html: `<div class="w1hk" style="top:200px"><div class="t">والنتيجة؟ 👀</div></div>
<div class="w1drv" style="top:560px"><div class="nm"><span>القرص المحلي <span class="ltr">(C:)</span></span><b style="color:#16A34A;animation:zin .3s both .9s">مساحة أكثر ✅</b></div><div class="w1bar"><i class="go" style="--w:97%;--w2:68%;--d:.3s"></i></div></div>
<div class="w1big" style="--d:1.0s">بلا حذف صورك 🖼️</div>
<div class="w1note" style="--d:1.4s;top:1500px">المساحة التي تتوفّر تختلف من جهاز لآخر</div>${h1}` },
  { dur: 2.4, html: `<div class="w1end"><div class="q">وفّرت مساحة؟<br><span>كم جيجا؟</span> 👇</div>
<div class="row"><span class="lb">تابِع للمزيد</span><span class="w1tg" style="--d:.9s"></span></div>
<div class="h">@eng.tasneem.sadi</div><div class="s">حلّ مشكلة تقنية كل يوم 🛠️</div><div class="snd">📤 أرسله لصاحب اللابتوب البطيء</div></div>` },
]);

/* ---------------- REEL 2: prompt on paper, deep green ---------------- */
const c2 = `
body{background:#0D3B2E;color:#1D2A24}
.w2bg{position:absolute;inset:0;z-index:0;background:radial-gradient(circle at 50% 0%,#1C6B51,#0D3B2E 60%)}
.w2hk{position:absolute;top:150px;left:50px;right:50px;text-align:center;z-index:5;color:#fff}
.w2hk .t{font-size:104px;font-weight:900;line-height:1.18}
.w2hk .t span{color:#FFE27A}
.w2hk .s{margin-top:20px;font-size:54px;font-weight:800;color:#BDE8D6}
.w2doc{position:absolute;top:760px;left:170px;right:170px;height:760px;z-index:4;background:#FFFDF6;border-radius:24px;box-shadow:0 40px 90px rgba(0,0,0,.4);padding:60px 56px;transform:rotate(-2deg)}
.w2doc .tt{font-size:58px;font-weight:900;text-align:center;margin-bottom:30px}
.w2doc .ln{height:22px;border-radius:11px;background:#E3DED0;margin:22px 0}
.w2doc .ln.s{width:60%}
.w2doc .hl{background:linear-gradient(90deg,#FFD84D,#FFD84D);background-size:0 100%;background-repeat:no-repeat;background-position:right;animation:w2hl .6s both;animation-delay:var(--d)}
@keyframes w2hl{to{background-size:100% 100%}}
.w2doc .sig{position:absolute;bottom:60px;left:56px;right:56px;border-top:4px dashed #B7AF9C;padding-top:16px;font-size:40px;font-weight:800;color:#8A8270}
.w2stamp{position:absolute;top:1080px;left:0;right:0;text-align:center;z-index:6}
.w2stamp b{display:inline-block;border:10px solid #D93636;color:#D93636;border-radius:26px;padding:10px 40px;font-size:86px;font-weight:900;background:rgba(255,253,246,.85);transform:rotate(-10deg);animation:w2st .35s cubic-bezier(.3,1.6,.5,1) both;animation-delay:var(--d)}
@keyframes w2st{from{opacity:0;transform:rotate(-10deg) scale(2.4)}to{opacity:1;transform:rotate(-10deg) scale(1)}}
.w2top{position:absolute;top:110px;left:60px;right:60px;z-index:5;display:flex;justify-content:space-between;align-items:center}
.w2top .tg{white-space:nowrap;background:#FFE27A;color:#0D3B2E;border-radius:30px;padding:10px 34px;font-size:48px;font-weight:900;animation:zpulse 1s ease-in-out infinite}
.w2top .ai{white-space:nowrap;color:#BDE8D6;font-size:40px;font-weight:900;direction:ltr}
.w2pap{position:absolute;top:290px;left:50px;right:50px;z-index:4;background:#FFFDF6;border-radius:30px;box-shadow:0 40px 90px rgba(0,0,0,.4);padding:56px 56px 50px 50px;
 background-image:repeating-linear-gradient(180deg,transparent 0 89px,#D9E6F2 89px 92px);background-position:0 48px;border-right:14px solid #F08A8A;animation:zup .45s both}
.w2pap p{font-size:55px;line-height:92px;font-weight:800;color:#1D2A24}
.w2pap .ph{background:#FFE27A;border-radius:10px;padding:0 8px;font-weight:900}
.w2pap .ok{color:#0F7A55;font-weight:900}
.w2low{position:absolute;left:60px;right:60px;top:1620px;text-align:center;z-index:5;color:#fff;font-size:50px;font-weight:900;animation:zup .4s both;animation-delay:var(--d)}
.w2low span{color:#FFE27A}
.w2g{position:absolute;top:470px;left:70px;right:70px;z-index:5;display:flex;flex-direction:column;gap:30px}
.w2g div{background:#FFFDF6;border-radius:32px;padding:30px 40px;font-size:58px;font-weight:900;display:flex;align-items:center;gap:26px;box-shadow:0 18px 40px rgba(0,0,0,.25);animation:w2sl .4s cubic-bezier(.2,.8,.3,1.2) both;animation-delay:var(--d)}
@keyframes w2sl{from{opacity:0;transform:translateX(-120px)}to{opacity:1;transform:none}}
.w2g div i{font-style:normal;font-size:70px}
.w2t{position:absolute;top:200px;left:60px;right:60px;text-align:center;z-index:5;color:#fff;font-size:86px;font-weight:900;line-height:1.2}
.w2t span{color:#FFE27A}
.w2w{position:absolute;left:80px;right:80px;top:1400px;z-index:5;text-align:center;background:rgba(255,226,122,.14);border:4px solid #FFE27A;color:#FFE27A;border-radius:30px;padding:20px 30px;font-size:44px;font-weight:900;animation:zin .35s both;animation-delay:var(--d)}
.w2end{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:36px;text-align:center;padding:0 70px;color:#fff}
.w2end .card{background:#FFFDF6;color:#1D2A24;border-radius:40px;padding:50px 60px;box-shadow:0 40px 90px rgba(0,0,0,.4);position:relative;animation:zup .4s both}
.w2end .card .a{font-size:84px;font-weight:900;line-height:1.2}
.w2end .card .b{font-size:46px;font-weight:800;color:#56645D;margin-top:16px}
.w2end .card .st{position:absolute;top:-70px;left:-30px;border:9px solid #0F7A55;color:#0F7A55;border-radius:22px;padding:4px 26px;font-size:66px;font-weight:900;background:#FFFDF6;transform:rotate(-12deg);animation:w2st .35s cubic-bezier(.3,1.6,.5,1) both .5s}
.w2end .h{direction:ltr;font-size:84px;font-weight:900;color:#FFE27A;animation:zin .4s both .7s}
.w2end .s{font-size:48px;font-weight:800;color:#BDE8D6;animation:zin .4s both .85s}
`;
const bg2 = `<div class="w2bg"></div>`;
const h2 = `<div class="hndx" style="color:rgba(255,255,255,.55)">@eng.tasneem.sadi</div>`;
const r2 = build(c2, bg2, ['rgba(255,255,255,.1)', '#FFE27A'], [
  { dur: 2.6, html: `<div class="w2hk"><div class="t">لا توقّع <span>أي عقد</span><br>قبل هذا الأمر ✍️</div><div class="s">إيجار، عمل، اشتراك… ChatGPT يكشف البنود المخفية</div></div>
<div class="w2doc"><div class="tt">📄 عقد إيجار</div><div class="ln"></div><div class="ln"></div><div class="ln s"></div><div class="ln hl" style="--d:.5s"></div><div class="ln"></div><div class="ln hl s" style="--d:.8s"></div><div class="ln"></div><div class="sig">التوقيع: ............</div></div>
<div class="w2stamp"><b style="--d:1.2s">⚠️ بند مخفي</b></div>` },
  { dur: 5.4, html: `<div class="w2top"><span class="tg">✋ أوقف الفيديو وانسخ</span><span class="ai">ChatGPT · Gemini</span></div>
<div class="w2pap"><p>أنت مستشار يشرح العقود بلغة بسيطة. هذا نص <span class="ph">[عقد الإيجار / العمل / الاشتراك]</span>: <span class="ph">[الصق النص أو أرفق صورة]</span>.<br>
<span class="ok">1)</span> لخّصه في 5 نقاط.<br><span class="ok">2)</span> ما التزاماتي والمبالغ والمواعيد؟<br><span class="ok">3)</span> ما البنود التي قد تضرّني أو غير المعتادة؟<br><span class="ok">4)</span> اقترح 3 أسئلة أسألها قبل التوقيع.</p></div>
<div class="w2low" style="--d:.8s">📌 الأمر كاملًا <span>في الوصف</span></div>` },
  { dur: 2.6, html: `<div class="w2t">تحصل في ثوانٍ على 👇</div>
<div class="w2g"><div style="--d:.1s"><i>📝</i>ملخص في 5 نقاط</div><div style="--d:.35s"><i>💰</i>المبالغ والمواعيد</div><div style="--d:.6s"><i>⚠️</i>البنود الخطرة</div><div style="--d:.85s"><i>❓</i>أسئلة قبل التوقيع</div></div>
<div class="w2w" style="--d:1.3s">أخفِ رقم هويتك وحسابك قبل اللصق 🔒<br>وللعقود الكبيرة استشر محاميًا</div>${h2}` },
  { dur: 2.5, html: `<div class="w2end"><div class="card"><span class="st">احفظ 📌</span><div class="a">قبل عقدك القادم</div><div class="b">وأرسله لصديق سيستأجر بيتًا 🏠</div></div>
<div class="h">@eng.tasneem.sadi</div><div class="s">أوامر ذكاء اصطناعي مفيدة كل يوم 🤖</div></div>` },
]);

/* ---------------- REEL 3: quiz / challenge, dark teal + lime ---------------- */
const c3 = `
body{background:#061C22;color:#fff}
.w3bg{position:absolute;inset:0;z-index:0;background:radial-gradient(circle at 50% 30%,#0E4B55,#061C22 65%)}
.w3grid{position:absolute;inset:0;z-index:0;background-image:linear-gradient(rgba(198,255,61,.06) 2px,transparent 2px),linear-gradient(90deg,rgba(198,255,61,.06) 2px,transparent 2px);background-size:90px 90px;animation:w3g 4s linear infinite}
@keyframes w3g{to{background-position:0 90px}}
.w3lab{position:absolute;top:120px;left:0;right:0;text-align:center;z-index:5}
.w3lab b{display:inline-block;background:#C6FF3D;color:#061C22;border-radius:30px;padding:8px 36px;font-size:46px;font-weight:900}
.w3q{position:absolute;top:230px;left:50px;right:50px;text-align:center;z-index:5;font-size:92px;font-weight:900;line-height:1.2}
.w3q span{color:#C6FF3D}
.w3opts{position:absolute;top:760px;left:80px;right:80px;display:flex;flex-direction:column;gap:30px;z-index:5}
.w3o{display:flex;align-items:center;gap:30px;background:rgba(255,255,255,.08);border:5px solid rgba(255,255,255,.18);border-radius:36px;padding:26px 36px;font-size:60px;font-weight:900}
.w3o b{flex:none;width:100px;height:100px;border-radius:50%;background:#fff;color:#061C22;display:flex;align-items:center;justify-content:center;font-size:60px;font-weight:900;direction:ltr}
.w3o.win{animation:w3win .3s both;animation-delay:var(--d)}
@keyframes w3win{to{background:rgba(198,255,61,.18);border-color:#C6FF3D;transform:scale(1.04)}}
.w3o.lose{animation:w3lose .3s both;animation-delay:var(--d)}
@keyframes w3lose{to{opacity:.35}}
.w3ring{position:absolute;top:1430px;left:50%;margin-left:-110px;width:220px;height:220px;border-radius:50%;z-index:5;background:conic-gradient(#C6FF3D var(--p,0%),rgba(255,255,255,.12) 0);display:flex;align-items:center;justify-content:center;animation:w3pr 2.4s linear both}
@property --p{syntax:'<percentage>';inherits:false;initial-value:0%}
@keyframes w3pr{to{--p:100%}}
.w3ring i{width:176px;height:176px;border-radius:50%;background:#061C22;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:90px;font-weight:900;color:#C6FF3D}
.w3num{position:absolute;opacity:0}
.w3num.n3{animation:w3a 2.8s linear both}.w3num.n2{animation:w3b 2.8s linear both}.w3num.n1{animation:w3c 2.8s linear both}
@keyframes w3a{0%,28.5%{opacity:1}28.6%,100%{opacity:0}}@keyframes w3b{0%,28.5%{opacity:0}28.6%,57%{opacity:1}57.1%,100%{opacity:0}}@keyframes w3c{0%,57%{opacity:0}57.1%,100%{opacity:1}}
.w3ans{position:absolute;top:1400px;left:70px;right:70px;text-align:center;z-index:6;background:#FF4D6D;border-radius:36px;padding:24px 30px;font-size:58px;font-weight:900;line-height:1.3;animation:zin .35s cubic-bezier(.2,.9,.3,1.4) both, zshake .4s ease-in-out .5s 2;animation-delay:var(--d),calc(var(--d) + .4s)}
.w3ph{position:absolute;top:470px;left:170px;right:170px;height:1130px;z-index:4;background:#111B21;border-radius:70px;border:14px solid #22313A;overflow:hidden;box-shadow:0 40px 100px rgba(0,0,0,.5);animation:zup .45s both}
.w3ph .hd{height:150px;background:#1F2C34;display:flex;align-items:flex-end;padding:0 40px 24px;font-size:46px;font-weight:900;gap:18px}
.w3ph .rw{padding:28px 40px;border-bottom:2px solid #1F2C34;font-size:44px;font-weight:800}
.w3ph .rw small{display:block;font-size:34px;color:#8696A0;font-weight:800;margin-top:4px}
.w3ph .rad{display:flex;align-items:center;gap:26px;padding:30px 40px;font-size:46px;font-weight:900}
.w3ph .rad i{flex:none;width:60px;height:60px;border-radius:50%;border:6px solid #8696A0;position:relative}
.w3ph .rad i.from{animation:w3off .2s both;animation-delay:var(--d)}
.w3ph .rad i.to{animation:w3on .2s both;animation-delay:var(--d)}
.w3ph .rad i:after{content:"";position:absolute;inset:8px;border-radius:50%;background:#00A884;opacity:var(--o,0)}
.w3ph .rad i.from:after{animation:zoff .2s both;animation-delay:var(--d);opacity:1}
.w3ph .rad i.to:after{animation:zon .2s both;animation-delay:var(--d)}
@keyframes w3on{to{border-color:#00A884}} @keyframes w3off{to{border-color:#8696A0}}
.w3ph .rad i.from{border-color:#00A884}
.w3path{position:absolute;top:150px;left:50px;right:50px;z-index:5;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:center}
.w3path i{font-style:normal;background:#C6FF3D;color:#061C22;border-radius:22px;padding:8px 24px;font-size:46px;font-weight:900;animation:zin .3s both;animation-delay:var(--d)}
.w3path u{text-decoration:none;color:#C6FF3D;font-size:46px;font-weight:900}
.w3t{position:absolute;top:150px;left:60px;right:60px;text-align:center;z-index:5;font-size:84px;font-weight:900;line-height:1.4}
.w3t span{color:#C6FF3D}
.w3inv{position:absolute;top:640px;left:110px;right:110px;z-index:5;background:#1F2C34;border-radius:40px;padding:40px;box-shadow:0 30px 80px rgba(0,0,0,.45);animation:zup .45s both;animation-delay:var(--d)}
.w3inv .g{display:flex;align-items:center;gap:24px;font-size:50px;font-weight:900}
.w3inv .g span{width:110px;height:110px;border-radius:50%;background:#2A3942;display:flex;align-items:center;justify-content:center;font-size:62px}
.w3inv .g small{display:block;font-size:36px;color:#8696A0}
.w3inv .bt{display:flex;gap:20px;margin-top:34px}
.w3inv .bt div{flex:1;text-align:center;border-radius:26px;padding:18px;font-size:46px;font-weight:900;background:#2A3942}
.w3inv .bt div.y{background:#00A884}
.w3inv .bt div.n{animation:w3pick .25s both;animation-delay:var(--d2)}
@keyframes w3pick{to{background:#FF4D6D;transform:scale(1.06)}}
.w3nt{position:absolute;left:70px;right:70px;text-align:center;z-index:5;font-size:50px;font-weight:900;color:#D6E4E8;animation:zup .4s both;animation-delay:var(--d)}
.w3nt span{color:#C6FF3D}
.w3end{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;text-align:center;padding:0 70px}
.w3end .sc{display:flex;gap:26px;animation:zin .4s both}
.w3end .sc div{width:190px;height:190px;border-radius:40px;background:rgba(255,255,255,.08);border:5px solid rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:96px;font-weight:900;direction:ltr}
.w3end .sc div.on{background:#C6FF3D;color:#061C22;border-color:#C6FF3D;animation:zpulse 1s ease-in-out infinite .6s}
.w3end .q{font-size:76px;font-weight:900;line-height:1.25;animation:zin .4s both .15s}
.w3end .q span{color:#C6FF3D}
.w3end .h{direction:ltr;font-size:82px;font-weight:900;color:#C6FF3D;animation:zin .4s both .35s}
.w3end .s{font-size:48px;font-weight:800;color:#D6E4E8;animation:zin .4s both .5s}
.w3end .sh{background:#fff;color:#061C22;border-radius:40px;padding:16px 50px;font-size:52px;font-weight:900;animation:zin .4s both .65s}
`;
const bg3 = `<div class="w3bg"></div><div class="w3grid"></div>`;
const h3 = `<div class="hndx" style="color:rgba(255,255,255,.5)">@eng.tasneem.sadi</div>`;
const opts = (winD, loseD) => `<div class="w3opts">
<div class="w3o ${winD ? 'win' : ''}" style="--d:${winD}s"><b>A</b>أي شخص معه رقمك</div>
<div class="w3o ${loseD ? 'lose' : ''}" style="--d:${loseD}s"><b>B</b>جهات اتصالك فقط</div>
<div class="w3o ${loseD ? 'lose' : ''}" style="--d:${loseD}s"><b>C</b>لا أحد دون موافقتك</div></div>`;
const r3 = build(c3, bg3, ['rgba(255,255,255,.08)', '#C6FF3D'], [
  { dur: 2.8, html: `<div class="w3lab"><b>اختبار واتساب 🧠</b></div>
<div class="w3q">مَن يستطيع <span>إضافتك</span><br>لمجموعة واتساب؟ 🤔</div>${opts(0, 0)}
<div class="w3ring"><i><span class="w3num n3">3</span><span class="w3num n2">2</span><span class="w3num n1">1</span></i></div>${h3}` },
  { dur: 2.4, html: `<div class="w3lab"><b>الإجابة 👇</b></div>
<div class="w3q">مَن يستطيع <span>إضافتك</span><br>لمجموعة واتساب؟ 🤔</div>${opts(0.2, 0.2)}
<div class="w3ans" style="--d:.6s">A 😱 هذا هو الإعداد الافتراضي!<br>أي شخص معه رقمك</div>${h3}` },
  { dur: 3.2, html: `<div class="w3path"><i style="--d:.1s">الإعدادات</i><u>←</u><i style="--d:.25s">الخصوصية</i><u>←</u><i style="--d:.4s">المجموعات</i></div>
<div class="w3ph"><div class="hd">← المجموعات</div><div class="rw">مَن يمكنه إضافتي إلى المجموعات<small>المشرفون الذين لا يمكنهم إضافتك سيرسلون لك دعوة</small></div>
<div class="rad"><i class="from" style="--d:1.5s"></i>الجميع</div>
<div class="rad"><i class="to" style="--d:1.5s"></i>جهات اتصالي</div>
<div class="rad"><i></i>جهات اتصالي باستثناء…</div></div>
<div class="ripx" style="--d:1.5s;--rc:#C6FF3D;left:790px;top:1010px"></div><div class="tapx" style="--d:1.0s;left:750px;top:1000px">👆</div>
<div class="w3nt" style="--d:1.9s;top:1650px">اختر <span>«جهات اتصالي»</span> ✅</div>${h3}` },
  { dur: 2.5, html: `<div class="w3t">الغريب يرسل <span>دعوة</span> فقط<br>وأنت تقرّر 🛡️</div>
<div class="w3inv" style="--d:.2s"><div class="g"><span>👥</span><div>دعوة للانضمام إلى مجموعة<small>تنتهي صلاحيتها بعد 3 أيام</small></div></div><div class="bt"><div class="y">انضمام</div><div class="n" style="--d2:1.3s">تجاهل</div></div></div>
<div class="ripx" style="--d:1.3s;--rc:#FF4D6D;left:290px;top:1020px"></div><div class="tapx" style="--d:.8s;left:250px;top:1010px">👆</div>
<div class="w3nt" style="--d:1.5s;top:1300px">وداعًا لمجموعات الإعلانات والاحتيال 👋</div>${h3}` },
  { dur: 2.4, html: `<div class="w3end"><div class="sc"><div class="on">A</div><div>B</div><div>C</div></div>
<div class="q">ماذا كانت إجابتك؟<br><span>اكتبها في التعليقات</span> 👇</div>
<div class="h">@eng.tasneem.sadi</div><div class="s">تابِع: اختبار تقني مفيد كل يوم 🧠</div><div class="sh">📤 أرسله لمجموعة العائلة</div></div>` },
]);

for (const [n, r] of [['d_r1', r1], ['d_r2', r2], ['d_r3', r3]]) { fs.writeFileSync(`/home/claude/build/${n}.json`, JSON.stringify(r)); console.log(n, r.total.toFixed(2)); }
