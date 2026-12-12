(function () {
  const items = [...document.querySelectorAll(".reveal-item")];
  if (!items.length || !("IntersectionObserver" in window)) return;

  const order = new Map(items.map((item, index) => [item, index]));
  const cardInterval = 230;
  let nextCardTime = 0;

  const observer = new IntersectionObserver((entries) => {
    const now = performance.now();
    const entering = entries
      .filter((entry) => entry.isIntersecting || entry.boundingClientRect.bottom <= 0)
      .sort((first, second) => order.get(first.target) - order.get(second.target));

    for (const entry of entering) {
      const item = entry.target;
      let delay = 0;

      if (entry.isIntersecting && item.matches(".poster-card, .work-card")) {
        // Keep a single cadence even when cards enter in separate observer callbacks.
        const start = Math.max(now, nextCardTime);
        delay = start - now;
        nextCardTime = start + cardInterval;
      }

      item.style.setProperty("--reveal-delay", `${delay}ms`);
      item.classList.add("is-visible");
      observer.unobserve(item);
    }
  }, { rootMargin: "0px 0px -36px 0px" });

  document.documentElement.classList.add("js-ready");
  items.forEach((item) => observer.observe(item));
})();
