// منع القائمة اليمنى والتحديد والسحب
document.addEventListener("contextmenu", e => e.preventDefault());
document.addEventListener("selectstart", e => e.preventDefault());
document.addEventListener("dragstart", e => e.preventDefault());

// منع اختصارات النسخ والحفظ والطباعة والتصوير
document.addEventListener("keydown", e => {
  const ctrl = e.ctrlKey || e.metaKey;
  const blockedCombos = [
    // نسخ / قص / لصق / حفظ / طباعة
    {key: "c", ctrl: true}, {key: "x", ctrl: true}, {key: "v", ctrl: true},
    {key: "s", ctrl: true}, {key: "p", ctrl: true},
    // تحديد الكل
    {key: "a", ctrl: true},
  ];
  const isBlocked = blockedCombos.some(b => b.ctrl === ctrl && e.key.toLowerCase() === b.key);
  if (isBlocked) {
    e.preventDefault();
    showCaptureBlockerTemp();
  }

  // محاولة اعتراض زر PrintScreen
  if (e.key === "PrintScreen") {
    e.preventDefault();
    obscureScreen();
  }
});

// إخفاء المحتوى مؤقتاً عند محاولة الالتقاط
function showCaptureBlockerTemp() {
  const blocker = document.getElementById("capture-blocker");
  blocker.classList.remove("hidden");
  setTimeout(() => blocker.classList.add("hidden"), 1800);
}

// تشويش المحتوى عند محاولة التصوير
let obscureTimer;
function obscureScreen() {
  const blocker = document.getElementById("capture-blocker");
  blocker.classList.remove("hidden");
  clearTimeout(obscureTimer);
  obscureTimer = setTimeout(() => blocker.classList.add("hidden"), 2200);
}

// إضافة مؤشر حماية في العنوان
document.title = "🔒 " + document.title;

// تعطيل سحب الصور والروابط
document.querySelectorAll("img, a").forEach(el => {
  el.setAttribute("draggable", "false");
});

// منع فتح الروابط الخارجية في نفس النافذة (قابل للتعديل لاحقاً)
document.querySelectorAll('a[href^="http"]').forEach(a => {
  a.setAttribute("target", "_blank");
  a.setAttribute("rel", "noopener noreferrer");
});

// تنبيه بسيط عند محاولة الطباعة
window.addEventListener("beforeprint", () => {
  showCaptureBlockerTemp();
});

// حماية إضافية: ملاحظة أن الحماية تقنية ومحدودة على مستوى المتصفح
console.log("Content protection active: selection/contextmenu/shortcuts blocked, watermark enabled.");
