// Light theme before/after (2026-12-31 late): printer stuck in queue.
const fs = require('fs'); const TR = 0.3;
const css = `<style>
body{background:#F4F6FB;color:#141A2E}
.bgL{position:absolute;inset:0;z-index:0;background:radial-gradient(circle at 85% 5%,#DDE8FF,transparent 45%),radial-gradient(circle at 10% 95%,#D9F6EA,transparent 45%),#F4F6FB}
.dots{position:absolute;inset:0;z-index:0;background-image:radial-gradient(#C9D1E3 3px,transparent 3px);background-size:60px 60px;opacity:.5;animation:dm 5s linear infinite}
@keyframes dm{to{background-position:0 60px}}
.gbar{position:absolute;top:0;left:0;right:0;height:12px;background:#E3E8F2;z-index:10}
.gbar i{position:absolute;right:0;top:0;bottom:0;background:linear-gradient(270deg,#0E9F6E,#2F7CF6);width:var(--a);animation:gb var(--dur) linear both}
@keyframes gb{to{width:var(--b)}}
.hk{position:absolute;top:150px;left:60px;right:60px;text-align:center;z-index:5}
.hk .t{white-space:nowrap;font-size:100px;font-weight:900;line-height:1.15}
.hk .t span{color:#E5484D}
.hk .s{display:inline-block;margin-top:24px;background:#FFD84D;border-radius:30px;padding:10px 36px;font-size:54px;font-weight:900}
.ba{position:absolute;top:720px;left:60px;right:60px;display:flex;gap:30px;z-index:4}
.bx{flex:1;border-radius:44px;background:#fff;box-shadow:0 30px 70px rgba(20,26,46,.12);padding:40px 26px;text-align:center;border:5px solid #FFD0D2}
.bx.ok{border-color:#9BE3C6}
.bx .tg{display:inline-block;border-radius:24px;padding:6px 26px;font-size:42px;font-weight:900;background:#FFE5E6;color:#E5484D}
.bx.ok .tg{background:#DDF7EC;color:#0E9F6E}
.bx .pr{font-size:190px;margin:20px 0 10px}
.bx .st{font-size:50px;font-weight:900}
.bx .st small{display:block;font-size:36px;color:#6B7489;font-weight:800;margin-top:6px}
.spin{display:inline-block;animation:sp 1s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}
.paper{position:absolute;left:50%;top:150px;width:150px;height:0;margin-left:-75px;background:#fff;border:4px solid #C9D1E3;border-radius:8px;animation:pp 1.2s ease-out infinite}
@keyframes pp{0%{height:0;top:200px}100%{height:150px;top:250px}}
.stp{position:absolute;top:130px;right:70px;left:70px;z-index:5;display:flex;align-items:center;gap:26px}
.stp b{width:120px;height:120px;border-radius:36px;background:#141A2E;color:#fff;display:flex;align-items:center;justify-content:center;font-size:76px;font-weight:900;flex:none;animation:capin .35s both}
.stp div{font-size:80px;font-weight:900;line-height:1.15}
.stp div span{color:#0E9F6E}
.crp{position:absolute;top:340px;right:70px;left:70px;z-index:5;display:flex;flex-wrap:wrap;gap:14px;align-items:center}
.crp i{font-style:normal;background:#fff;border:3px solid #DDE3EE;border-radius:24px;padding:12px 26px;font-size:44px;font-weight:900;box-shadow:0 10px 24px rgba(20,26,46,.07);animation:capin .3s both;animation-delay:var(--d)}
.crp u{text-decoration:none;color:#0E9F6E;font-size:44px;font-weight:900}
.win{position:absolute;right:60px;left:60px;z-index:4;background:#fff;border-radius:36px;box-shadow:0 30px 80px rgba(20,26,46,.16);overflow:hidden;animation:inz .45s cubic-bezier(.2,.9,.3,1.15) both;animation-delay:var(--d,0s)}
@keyframes inz{from{opacity:0;transform:translateY(80px) scale(.92)}to{opacity:1;transform:none}}
.win .hd{height:96px;background:#EEF2F8;display:flex;align-items:center;padding:0 34px;font-size:42px;font-weight:900;color:#3B4560;gap:16px}
.win .rw{display:flex;align-items:center;justify-content:space-between;height:130px;padding:0 34px;font-size:46px;font-weight:900;border-top:2px solid #EEF2F8}
.win .rw small{font-size:38px;font-weight:900}
.err{color:#E5484D}.okc{color:#0E9F6E}
.gone{animation:gone .3s both;animation-delay:var(--d)}@keyframes gone{to{opacity:0;transform:translateX(-120px)}}
.menu{position:absolute;z-index:6;background:#fff;border-radius:26px;box-shadow:0 24px 60px rgba(20,26,46,.25);overflow:hidden;animation:capin .3s both;animation-delay:var(--d)}
.menu div{height:100px;display:flex;align-items:center;padding:0 40px;font-size:44px;font-weight:900;color:#3B4560;border-bottom:2px solid #EEF2F8}
.menu .hi{animation:hiq .25s both;animation-delay:var(--d2)}@keyframes hiq{to{background:#FFE5E6;color:#E5484D}}
.btn2{display:inline-block;background:#EEF2F8;border-radius:24px;padding:12px 30px;font-size:40px;font-weight:900;animation:bt .3s both;animation-delay:var(--d)}
@keyframes bt{50%{transform:scale(.9)}100%{background:#0E9F6E;color:#fff}}
.run{font-family:Cairo,'DejaVu Sans',monospace;direction:ltr;text-align:left;font-size:56px;padding:30px 40px;font-weight:900}
.run i{font-style:normal;display:inline-block;overflow:hidden;white-space:nowrap;width:0;vertical-align:bottom;animation:ty .7s steps(12,end) both;animation-delay:var(--d)}@keyframes ty{to{width:12ch}}
.cnt{position:absolute;top:500px;left:0;right:0;text-align:center;z-index:4}
.cnt .ring{width:460px;height:460px;margin:0 auto;border-radius:50%;background:conic-gradient(#0E9F6E var(--p,0%),#E3E8F2 0);display:flex;align-items:center;justify-content:center;animation:pr 2s linear both}
@property --p{syntax:'<percentage>';inherits:false;initial-value:0%}
@keyframes pr{to{--p:100%}}
.cnt .in{width:380px;height:380px;border-radius:50%;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:150px;font-weight:900;line-height:1}
.cnt .in small{font-size:44px;color:#6B7489}
.note{position:absolute;right:70px;left:70px;text-align:center;font-size:48px;font-weight:900;color:#3B4560;z-index:5;animation:up .4s both;animation-delay:var(--d)}
@keyframes up{from{opacity:0;transform:translateY(50px)}to{opacity:1;transform:none}}
.okb{position:absolute;right:120px;left:120px;z-index:5;background:#DDF7EC;border:5px solid #0E9F6E;color:#0E9F6E;border-radius:36px;text-align:center;font-size:62px;font-weight:900;padding:24px;animation:capin .4s cubic-bezier(.2,.9,.3,1.4) both;animation-delay:var(--d)}
.tapc{position:absolute;font-size:120px;z-index:8;animation:tapc .6s cubic-bezier(.3,.8,.3,1) both;animation-delay:var(--d)}
@keyframes tapc{0%{opacity:0;transform:translate(160px,220px)}70%{opacity:1;transform:none}85%{transform:scale(.85)}100%{opacity:1;transform:none}}
.ripple{position:absolute;width:70px;height:70px;border-radius:50%;border:7px solid #0E9F6E;z-index:8;opacity:0;animation:rip .6s ease-out both;animation-delay:var(--d)}
@keyframes rip{0%{opacity:.9;transform:scale(.3)}100%{opacity:0;transform:scale(3.2)}}
@keyframes capin{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
.hnd{position:absolute;bottom:80px;left:0;right:0;text-align:center;direction:ltr;font-size:36px;color:#8D97B0;font-weight:800;z-index:9}
.end{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;text-align:center;padding:0 70px}
.end .pin{font-size:170px;animation:capin .4s both}
.end .big{font-size:92px;font-weight:900;line-height:1.2;animation:capin .4s both .1s}
.end .big span{background:#FFD84D;border-radius:20px;padding:0 18px}
.end .s1{font-size:50px;font-weight:900;color:#3B4560;animation:capin .4s both .3s}
.end .h{direction:ltr;font-size:86px;font-weight:900;color:#0E9F6E;animation:capin .4s both .45s}
.end .s2{font-size:46px;font-weight:800;color:#6B7489;animation:capin .4s both .55s}
.end .fb{background:#141A2E;color:#fff;border-radius:80px;padding:22px 100px;font-size:66px;font-weight:900;animation:capin .4s both .7s}
</style>`;
const hnd = `<div class="hnd">@eng.tasneem.sadi</div>`;
function build(sc) { const total = sc.reduce((a, s) => a + s.dur, 0) - TR * (sc.length - 1); let t = 0;
  return { total, scenes: sc.map(s => { const a = (t / total * 100).toFixed(2), b = (Math.min(total, t + s.dur) / total * 100).toFixed(2); t += s.dur - TR;
    return { dur: s.dur, raw: true, noHandle: true, html: `${css}<div class="bgL"></div><div class="dots"></div><div class="gbar"><i style="--a:${a}%;--b:${b}%;--dur:${s.dur}s"></i></div>${s.html}` }; }) }; }
const r = build([
  { dur: 2.8, html: `<div class="hk"><div class="t">الطابعة <span>لا تطبع؟</span> 🖨️</div><div class="s">3 خطوات قبل أن تتصل بالفني 👇</div></div>
<div class="ba"><div class="bx"><span class="tg">قبل ❌</span><div class="pr">🖨️</div><div class="st"><span class="spin">⏳</span> قيد الانتظار<small>منذ 20 دقيقة…</small></div></div>
<div class="bx ok"><span class="tg">بعد ✅</span><div class="pr" style="position:relative">🖨️</div><div class="st">تمت الطباعة<small>في دقيقة واحدة</small></div></div></div>${hnd}` },
  { dur: 3.1, html: `<div class="stp"><b>1</b><div>ألغِ <span>المهام العالقة</span></div></div>
<div class="crp"><i style="--d:.15s">الإعدادات</i><u>←</u><i style="--d:.3s">الطابعات والماسحات</i><u>←</u><i style="--d:.45s">فتح قائمة انتظار الطباعة</i></div>
<div class="win" style="--d:.5s;top:720px"><div class="hd">🖨️ قائمة انتظار الطباعة</div>
 <div class="rw gone" style="--d:2.1s">📄 مشروع_التخرج.pdf<small class="err">خطأ</small></div>
 <div class="rw gone" style="--d:2.2s">📄 السيرة_الذاتية.docx<small class="err">قيد الانتظار</small></div></div>
<div class="menu" style="--d:1.2s;--d2:1.7s;animation:capin .3s both,gone .3s both;animation-delay:1.2s,2.0s;top:900px;left:120px"><div>إيقاف مؤقت</div><div class="hi">✖ إلغاء</div></div>
<div class="ripple" style="--d:1.7s;left:250px;top:1010px"></div><div class="tapc" style="--d:1.2s;left:210px;top:1000px">👆</div>
<div class="note" style="--d:2.3s;top:1300px">ألغِ كل ملف عالق في القائمة</div>${hnd}` },
  { dur: 3.1, html: `<div class="stp"><b>2</b><div>أعد تشغيل <span>خدمة الطباعة</span></div></div>
<div class="crp"><i style="--d:.15s" dir="ltr">Win + R</i><u>←</u><i style="--d:.3s" dir="ltr">services.msc</i></div>
<div class="win" style="--d:.3s;top:600px"><div class="hd">▶ تشغيل</div><div class="run">&gt; <i style="--d:.6s">services.msc</i></div></div>
<div class="win" style="--d:1.2s;top:960px"><div class="hd">⚙️ الخدمات</div><div class="rw"><span dir="ltr">🖨️ Print Spooler</span><span class="btn2" style="--d:2.0s">إعادة التشغيل</span></div></div>
<div class="ripple" style="--d:2.0s;left:230px;top:1110px"></div><div class="tapc" style="--d:1.5s;left:190px;top:1100px">👆</div>
<div class="note" style="--d:2.2s;top:1340px">زر أيمن على Print Spooler ← إعادة التشغيل</div>${hnd}` },
  { dur: 2.7, html: `<div class="stp"><b>3</b><div>أطفئ الطابعة <span>60 ثانية</span></div></div>
<div class="cnt"><div class="ring"><div class="in">60<small>ثانية</small></div></div></div>
<div class="note" style="--d:.6s;top:1030px">ثم شغّلها وأعد تشغيل الكمبيوتر 🔄</div>
<div class="okb" style="--d:1.6s;top:1220px">🖨️ تمت الطباعة ✅</div>${hnd}` },
  { dur: 2.5, html: `<div class="end"><div class="pin">📌</div><div class="big">احفظه <span>قبل أن تحتاجه</span></div>
<div class="s1">وأرسله لصديق يطبع مشروعه الليلة 🎓</div><div class="h">@eng.tasneem.sadi</div><div class="s2">حيلة تقنية مفيدة كل يوم ✨</div><div class="fb">تابِع</div></div>` },
]);
fs.writeFileSync('/home/claude/build/p_r5.json', JSON.stringify(r)); console.log(r.total.toFixed(2));
