export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    const yOffset = -84; // account for sticky navbar height
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
}
