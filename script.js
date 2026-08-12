// Aaya Na Kar — behavior layer
// 1) The moon phases as the page scrolls, echoing the idea that
//    the person keeps returning on a rhythm that isn't yours to control.
// 2) Lyric stanzas fade in line by line as they enter the viewport.

(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Moon phase on scroll ---------- */
  var shadow = document.getElementById("phase-shadow");

  function updateMoonPhase() {
    if (!shadow) return;

    var doc = document.documentElement;
    var scrollable = doc.scrollHeight - doc.clientHeight;
    var progress = scrollable > 0 ? window.scrollY / scrollable : 0;

    // Cycle the shadow across the moon twice over the page's length,
    // so the "return" happens more than once, like the feeling does.
    var cycle = (progress * 2) % 1;
    // Map 0..1 -> shadow x position from +70 (new moon, hidden) to -10 (full moon)
    var x = 70 - cycle * 80;

    shadow.setAttribute("cx", x.toFixed(1));
  }

  if (!reduceMotion) {
    window.addEventListener("scroll", updateMoonPhase, { passive: true });
  }
  updateMoonPhase();

  /* ---------- Lyric stanza reveal ---------- */
  var stanzas = document.querySelectorAll("[data-stanza]");

  if ("IntersectionObserver" in window && stanzas.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    stanzas.forEach(function (stanza) {
      observer.observe(stanza);
    });
  } else {
    // Fallback: just show everything.
    stanzas.forEach(function (stanza) {
      stanza.classList.add("is-visible");
    });
  }
})();
