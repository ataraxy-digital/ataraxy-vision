// Reuse the server-rendered links, including the current language and page.
(() => {
  const links = document.querySelector("nav .nav-links");
  const nav = links?.closest("nav");
  const actions = nav?.querySelector(".nav-right");
  if (!actions || nav.classList.contains("has-service-menu")) return;
  const toggle = document.createElement("button");
  const labels = { en: "Menu", es: "Menú", pt: "Menu", zh: "菜单" };
  const mobile = window.matchMedia("(max-width: 860px)");
  links.id ||= "site-navigation";
  toggle.type = "button";
  toggle.className = "service-toggle";
  toggle.setAttribute("aria-label", labels[document.documentElement.lang.split("-")[0]] || labels.en);
  toggle.setAttribute("aria-controls", links.id);
  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    links.classList.toggle("menu-open", open);
    if (open) {
      links.scrollTop = 0;
      links.querySelector("a")?.focus({ preventScroll: true });
    }
  }
  setOpen(false);
  actions.append(toggle);
  nav.classList.add("has-service-menu");
  toggle.addEventListener("click", () => setOpen(!links.classList.contains("menu-open")));
  links.addEventListener("click", event => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("click", event => {
    if (!nav.contains(event.target)) setOpen(false);
  });
  nav.addEventListener("focusout", event => {
    if (event.relatedTarget && !nav.contains(event.relatedTarget)) setOpen(false);
  });
  nav.addEventListener("keydown", event => {
    if (event.key === "Escape" && links.classList.contains("menu-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  mobile.addEventListener("change", () => setOpen(false));
})();
