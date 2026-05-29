function scrollPageToTop() {
  const instant = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: instant ? "auto" : "smooth" });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export function Brand() {
  return (
    <a
      href="#main"
      className="brand"
      onClick={(e) => {
        e.preventDefault();
        scrollPageToTop();
      }}
      aria-label="Rivlet: return to top"
    >
      <img src="/favicon.svg" alt="" className="brand-mark" width={56} height={56} decoding="async" />
      <img src="/Name.svg" alt="Rivlet" className="brand-wordmark" decoding="async" />
    </a>
  );
}
