/* Studio Browne — "Inquire" link, top centre, between the S and the B.
   Pages that already place their own #sbInq (home, studio) keep it; every other
   page gets one added here. Either way it fades out gradually as the visitor
   scrolls down, and fades back in on the way up. */
(function () {
  var script = document.currentScript;
  var inject = script && script.hasAttribute("data-inject");

  var css =
    ".sb-inq-fixed{position:fixed;z-index:51;left:50%;top:calc(40px + clamp(1.125rem,1.8vw,1.875rem));transform:translate(-50%,-50%);" +
    "font-family:var(--font-sans);font-size:0.88rem;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;line-height:1;white-space:nowrap;" +
    "color:var(--sb-corner-ink-tc,var(--sb-corner-ink,var(--sb-camel)));text-decoration:none;padding:0.5rem 0.3rem 0.5rem calc(0.3rem + 0.2em)}" +
    ".sb-inq-fixed:hover{color:var(--sb-corner-ink-tc,var(--sb-corner-ink,var(--sb-camel)))}" +
    "@media (max-width:720px){.sb-inq-fixed{top:calc(40px + 0.95rem);font-size:0.7rem;letter-spacing:0.16em}}" +
    "@media (max-width:640px){.sb-inq-fixed{top:calc(16px + 0.95rem)}}";

  function fade(el) {
    var queued = false;
    function update() {
      queued = false;
      // Home and studio may rebuild their link, so look it up fresh each time.
      var a = inject ? el : document.getElementById("sbInq");
      if (!a) return;
      var span = Math.max(240, window.innerHeight * 0.6);
      var o = 1 - (window.scrollY || window.pageYOffset || 0) / span;
      o = o < 0 ? 0 : o > 1 ? 1 : o;
      a.style.opacity = o.toFixed(3);
      a.style.visibility = o < 0.01 ? "hidden" : "";
      a.style.pointerEvents = o < 0.15 ? "none" : "";
    }
    window.addEventListener("scroll", function () {
      if (!queued) { queued = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  if (inject) {
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);
    var a = document.createElement("a");
    a.id = "sbInq";
    a.className = "sb-inq-fixed";
    a.href = "contact.html";
    a.textContent = "Inquire";
    document.body.appendChild(a);
    fade(a);
  } else {
    // Home and studio render their own link after the page builds: wait for it.
    var tries = 0;
    (function look() {
      var el = document.getElementById("sbInq");
      if (el) return fade(el);
      if (++tries < 100) setTimeout(look, 100);
    })();
  }
})();
