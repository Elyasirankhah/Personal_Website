import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { StarfieldHandle } from "@/art/starfield";

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let sculpture: StarfieldHandle | undefined;
let cleanups: (() => void)[] = [];
let firstLoad = true;

function onCleanup(fn: () => void) {
  cleanups.push(fn);
}

/* ---------- Entrance and reveals ---------- */

function entrance() {
  const root = document.documentElement;
  const items = gsap.utils.toArray<HTMLElement>("[data-enter]");
  if (!root.classList.contains("entering") || reduceMotion() || !items.length) {
    root.classList.remove("entering");
    return;
  }
  gsap.set(items, { opacity: 0, y: 18 });
  root.classList.remove("entering");
  gsap.to(items, {
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: "power3.out",
    stagger: 0.06,
    delay: 0.05,
    clearProps: "transform,opacity",
  });
}

function reveals() {
  if (reduceMotion()) return;
  const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
  for (const item of items) {
    gsap.from(item, {
      opacity: 0,
      y: 16,
      duration: 0.9,
      ease: "power3.out",
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: item, start: "top 88%", once: true },
    });
  }
  onCleanup(() => ScrollTrigger.getAll().forEach((trigger) => trigger.kill()));
}

/* ---------- Sculpture ---------- */

function sculptureHost() {
  const host = document.querySelector<HTMLElement>("[data-sculpture]");
  const root = document.documentElement;
  if (!host || !root.classList.contains("gl")) return;

  const load = () => {
    import("@/art/starfield")
      .then(({ mountStarfield }) => {
        if (!host.isConnected) return;
        sculpture = mountStarfield(host);
      })
      .catch(() => {
        root.classList.remove("gl");
        root.classList.add("gl-failed");
      });
  };

  const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 120));
  idle(load, { timeout: 600 });

  onCleanup(() => {
    sculpture?.dispose();
    sculpture = undefined;
  });
}

/* ---------- Mobile menu ---------- */

function menu() {
  const dialog = document.querySelector<HTMLDialogElement>("#site-menu");
  const open = document.querySelector<HTMLButtonElement>("[data-menu-open]");
  if (!dialog || !open) return;

  const close = () => dialog.open && dialog.close();
  const onOpen = () => {
    dialog.showModal();
    open.setAttribute("aria-expanded", "true");
  };
  const onClosed = () => {
    open.setAttribute("aria-expanded", "false");
    open.focus();
  };
  const onClick = (event: MouseEvent) => {
    const target = event.target as HTMLElement;
    if (target.closest("[data-menu-close]") || target.closest("a")) close();
  };

  open.setAttribute("aria-expanded", "false");
  open.addEventListener("click", onOpen);
  dialog.addEventListener("close", onClosed);
  dialog.addEventListener("click", onClick);
  onCleanup(() => {
    open.removeEventListener("click", onOpen);
    dialog.removeEventListener("close", onClosed);
    dialog.removeEventListener("click", onClick);
    close();
  });
}

/* ---------- Video facades ---------- */

function videos() {
  const frames = document.querySelectorAll<HTMLElement>("[data-video]");
  frames.forEach((frame) => {
    const id = frame.dataset.video;
    const button = frame.querySelector<HTMLButtonElement>(".video-play");
    if (!id || !button) return;
    button.addEventListener(
      "click",
      () => {
        const iframe = document.createElement("iframe");
        iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
        iframe.title = frame.dataset.videoTitle ?? "Video";
        iframe.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        frame.replaceChildren(iframe);
        iframe.focus();
      },
      { once: true },
    );
  });
}

/* ---------- Publications ---------- */

function publications() {
  const root = document.querySelector<HTMLElement>("[data-publications]");
  if (!root) return;

  const onCopy = async (event: MouseEvent) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-copy]");
    if (!button) return;
    const source = document.getElementById(button.dataset.copy ?? "");
    if (!source) return;
    const label = button.querySelector("[data-copy-label]");
    try {
      await navigator.clipboard.writeText(source.textContent ?? "");
      if (label) label.textContent = "Copied";
    } catch {
      if (label) label.textContent = "Select and copy";
    }
    window.setTimeout(() => {
      if (label) label.textContent = "Copy BibTeX";
    }, 1800);
  };

  root.addEventListener("click", onCopy);
  onCleanup(() => {
    root.removeEventListener("click", onCopy);
  });
}

/* ---------- Theme ---------- */

const THEME_KEY = "ei-theme";

function currentTheme(): "light" | "night" {
  return document.documentElement.dataset.theme === "light" ? "light" : "night";
}

function applyTheme(theme: "light" | "night", persist = true) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "light" ? "#ffffff" : "#101216");
  if (persist) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* private mode */
    }
  }
  for (const button of document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]")) {
    button.setAttribute("aria-label", theme === "light" ? "Switch to night appearance" : "Switch to light appearance");
  }
  document.dispatchEvent(new CustomEvent("ei:theme"));
}

function theme() {
  applyTheme(currentTheme(), false);
  const onClick = () => applyTheme(currentTheme() === "light" ? "night" : "light");
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]"));
  for (const button of buttons) button.addEventListener("click", onClick);
  onCleanup(() => {
    for (const button of buttons) button.removeEventListener("click", onClick);
  });
}

/* ---------- Selected work slider ---------- */

function slider() {
  const root = document.querySelector<HTMLElement>("[data-slider]");
  const track = root?.querySelector<HTMLElement>("[data-slider-track]");
  if (!root || !track) return;

  const slides = Array.from(root.querySelectorAll<HTMLElement>("[data-slide]"));
  const dots = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-dot]"));
  const prev = root.querySelector<HTMLButtonElement>("[data-slider-prev]");
  const next = root.querySelector<HTMLButtonElement>("[data-slider-next]");
  if (slides.length < 2) return;

  let index = 0;
  let timer = 0;
  const delay = 2800;

  const metrics = () => {
    const perView = window.matchMedia("(max-width: 999px)").matches ? 1 : 2;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const viewport = root.clientWidth;
    const slideWidth = viewport > 0 ? (viewport - gap * (perView - 1)) / perView : 0;
    const pages = Math.max(1, Math.ceil(slides.length / perView));
    return { perView, gap, slideWidth, pages };
  };

  const paint = () => {
    const { perView, gap, slideWidth, pages } = metrics();
    if (!slideWidth) return;
    index = ((index % pages) + pages) % pages;
    slides.forEach((slide) => {
      slide.style.flexBasis = `${slideWidth}px`;
    });
    track.style.transform = `translate3d(-${index * perView * (slideWidth + gap)}px, 0, 0)`;
    slides.forEach((slide, i) => {
      const active = i >= index * perView && i < (index + 1) * perView;
      slide.setAttribute("aria-hidden", String(!active));
      slide.querySelectorAll<HTMLElement>("a, button").forEach((el) => {
        if (el.getAttribute("aria-hidden") === "true") return;
        if (active) el.removeAttribute("tabindex");
        else el.setAttribute("tabindex", "-1");
      });
    });
    dots.forEach((dot, i) => {
      dot.hidden = i >= pages;
      dot.setAttribute("aria-current", String(i === index));
    });
  };

  const go = (nextIndex: number) => {
    const { pages } = metrics();
    index = (nextIndex + pages) % pages;
    paint();
  };

  const stop = () => window.clearInterval(timer);
  const start = () => {
    stop();
    if (reduceMotion() || metrics().pages < 2) return;
    timer = window.setInterval(() => go(index + 1), delay);
  };

  const onPrev = () => {
    go(index - 1);
    start();
  };
  const onNext = () => {
    go(index + 1);
    start();
  };
  const onDot = (event: Event) => {
    const dot = event.currentTarget as HTMLButtonElement;
    go(dots.indexOf(dot));
    start();
  };
  const onFocusOut = (event: FocusEvent) => {
    if (!root.contains(event.relatedTarget as Node | null)) start();
  };
  const onVisibility = () => (document.hidden ? stop() : start());
  const observer = new ResizeObserver(() => paint());

  prev?.addEventListener("click", onPrev);
  next?.addEventListener("click", onNext);
  dots.forEach((dot) => dot.addEventListener("click", onDot));
  root.addEventListener("focusin", stop);
  root.addEventListener("focusout", onFocusOut);
  document.addEventListener("visibilitychange", onVisibility);
  observer.observe(root);
  paint();
  start();

  onCleanup(() => {
    stop();
    observer.disconnect();
    prev?.removeEventListener("click", onPrev);
    next?.removeEventListener("click", onNext);
    dots.forEach((dot) => dot.removeEventListener("click", onDot));
    root.removeEventListener("focusin", stop);
    root.removeEventListener("focusout", onFocusOut);
    document.removeEventListener("visibilitychange", onVisibility);
  });
}

/* ---------- Contact form ---------- */

function contactForm() {
  const form = document.querySelector<HTMLFormElement>("[data-contact-form]");
  if (!form) return;
  const onSubmit = (event: Event) => {
    event.preventDefault();
    const to = form.dataset.mailto ?? "";
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim().slice(0, 120);
    const email = String(data.get("email") ?? "").trim().slice(0, 160);
    const message = String(data.get("message") ?? "").trim().slice(0, 4000);
    if (!to || !name || !email || !message) return;
    const subject = encodeURIComponent(`Note from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  };
  form.addEventListener("submit", onSubmit);
  onCleanup(() => form.removeEventListener("submit", onSubmit));
}

/* ---------- Lifecycle ---------- */

document.addEventListener("astro:page-load", () => {
  if (!firstLoad) document.documentElement.classList.remove("entering");
  entrance();
  firstLoad = false;
  reveals();
  sculptureHost();
  menu();
  theme();
  videos();
  publications();
  slider();
  contactForm();
});

document.addEventListener("astro:before-swap", (event) => {
  cleanups.forEach((fn) => fn());
  cleanups = [];
  event.newDocument.documentElement.dataset.theme = currentTheme();
});
