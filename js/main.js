/* Garage de Jong — motion layer (progressive enhancement)
   Zonder JS, met ?static=1 of met prefers-reduced-motion: alles blijft
   gewoon zichtbaar; GSAP zet zelf de initial states. */
(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var staticMode = params.get("static") === "1";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (staticMode || reduced) return;
  if (typeof gsap === "undefined") return;

  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  document.documentElement.classList.add("js");

  /* --- Hero: koplijnen en copy schuiven in (hiërarchie: eerst de boodschap) --- */
  var heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
  heroTl
    .from(".hero-title .line", { yPercent: 110, opacity: 0, duration: 0.9, stagger: 0.12 })
    .from(".hero-sub, .hero-ctas, .hero-note", { y: 24, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.45");

  /* --- Hero: auto tekent zichzelf (verhaal: vakwerk, lijn voor lijn) --- */
  var paths = document.querySelectorAll(".car-svg .draw");
  paths.forEach(function (p) {
    var len = p.getTotalLength();
    p.style.strokeDasharray = len;
    p.style.strokeDashoffset = len;
  });
  heroTl.to(".car-svg .draw", {
    strokeDashoffset: 0,
    duration: 1.6,
    ease: "power2.inOut",
    stagger: 0.06
  }, 0.3);

  if (typeof ScrollTrigger === "undefined") return;

  /* --- Scroll reveals (hiërarchie: secties komen rustig binnen) --- */
  gsap.utils.toArray(".reveal").forEach(function (el) {
    gsap.from(el, {
      y: 36,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        once: true
      }
    });
  });

  /* --- Occasions-teller (feedback: het getal is echt en telt op) --- */
  var counter = document.querySelector(".stat-number[data-count]");
  if (counter) {
    var target = parseInt(counter.getAttribute("data-count"), 10);
    var obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 1.4,
      ease: "power2.out",
      scrollTrigger: {
        trigger: counter,
        start: "top 85%",
        once: true
      },
      onUpdate: function () {
        counter.textContent = Math.round(obj.val);
      }
    });
  }
})();
