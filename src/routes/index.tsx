import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ABYSS Mark II — Rated for the dark." },
      {
        name: "description",
        content:
          "The ABYSS Mark II is a titanium dive watch rated to 3,000 meters. Descend with it — from sunlit turquoise to absolute black.",
      },
      { property: "og:title", content: "ABYSS Mark II — Rated for the dark." },
      {
        property: "og:description",
        content:
          "A titanium dive watch rated to 3,000 meters. Scroll to descend.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const FRAMES_PER_CLIP = 150;

function Index() {
  useEffect(() => {
    // Inject page-level CSS once (kept here to keep this a single-file cinematic).
    const styleEl = document.createElement("style");
    styleEl.textContent = CSS;
    document.head.appendChild(styleEl);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isMobile = window.matchMedia("(max-width: 820px)").matches;
    const fallbackMode = prefersReducedMotion || isMobile;

    let cleanup: (() => void) | null = null;

    if (fallbackMode) {
      cleanup = mountFallback();
    } else {
      cleanup = mountCinematic();
    }

    return () => {
      cleanup?.();
      styleEl.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div id="abyss-root">
      {/* Preloader */}
      <div id="preloader" aria-hidden="true">
        <div className="pl-inner">
          <div className="pl-brand">ABYSS</div>
          <div className="pl-bar">
            <div className="pl-fill" id="pl-fill" />
          </div>
          <div className="pl-pct" id="pl-pct">0%</div>
          <div className="pl-caption">Priming descent systems</div>
        </div>
      </div>

      {/* Pinned canvas layer for scroll-scrubbed frames */}
      <div id="stage" aria-hidden="true">
        <div id="bg-tint" />
        <div id="camera-rig">
          <canvas id="film" />
          <canvas id="particles" />
        </div>
        <div id="haze" />
        <div id="volumetric-light" />
        <div id="dial-glow" />
        <div id="film-dim" />
        <div id="vignette" />
      </div>

      {/* Fallback video layer for mobile / reduced motion */}
      <div id="fallback" aria-hidden="true">
        <video
          id="fb-video"
          playsInline
          muted
          loop
          autoPlay
          preload="auto"
          poster=""
        >
          <source src="/videos/descent.mp4" type="video/mp4" />
        </video>
      </div>

      {/* HUD: depth meter */}
      <div id="hud" className="hud">
        <div className="hud-label">DEPTH</div>
        <div className="hud-value">
          <span id="depth-value">0000</span>
          <span className="hud-unit"> M</span>
        </div>
        <div className="hud-tick" />
      </div>

      {/* Chapter 1 — HERO / THE DROP */}
      <section className="chapter" data-chapter="drop">
        <div className="chapter-scroll">
          <div className="stick">
            <div className="hero-copy">
              <div className="overline">MARK II · RATED FOR THE DARK</div>
              <h1 className="mega">ABYSS</h1>
              <div className="hero-sub">Titanium. 3,000 meters.</div>
            </div>
            <div className="scroll-hint">
              <span>SCROLL TO DESCEND</span>
              <div className="scroll-line" />
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 2 — THE DESCENT */}
      <section className="chapter" data-chapter="descent">
        <div className="chapter-scroll tall">
          <div className="stick">
            <div className="callouts">
              <Callout depth="200 M" title="Sunlight ends." tag="c-200" />
              <Callout depth="1,000 M" title="Twilight zone." tag="c-1000" />
              <Callout depth="3,000 M" title="Midnight zone." tag="c-3000" />
              <div className="ticking" id="c-ticking">
                <div className="ticking-line" />
                <div className="ticking-text">STILL TICKING.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 3 — THE LUME */}
      <section className="chapter" data-chapter="lume">
        <div className="chapter-scroll">
          <div className="stick lume-stick">
            <div className="lume-copy" id="lume-copy">
              <div className="overline lume-accent">LUMEGRADE C-9</div>
              <h2 className="mega-2">Ten hours of green.</h2>
              <p className="lume-body">
                Engineered to provide up to 10 hours of continuous
                luminosity, ensuring exceptional readability long after
                daylight disappears.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SPECS */}
      <section id="specs" className="specs">
        <div className="specs-inner">
          <div className="overline">SPECIFICATION</div>
          <h3 className="specs-title">Built for silence and pressure.</h3>
          <div className="specs-grid">
            <SpecCell k="Case" v="Grade 5 titanium, brushed" />
            <SpecCell k="Crystal" v="4.2 mm sapphire, AR-coated" />
            <SpecCell k="Depth rating" v="3,000 m / 9,842 ft" />
            <SpecCell k="Helium valve" v="Automatic, 6 o'clock" />
            <SpecCell k="Movement" v="COSC chronometer, 70 h reserve" />
            <SpecCell k="Lume" v="LumeGrade C-9, 10 h afterglow" />
            <SpecCell k="Weight" v="128 g on bracelet" />
            <SpecCell k="Warranty" v="Lifetime, transferable" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="cta">
        <div className="cta-inner">
          <div className="overline">RESERVE</div>
          <h3 className="cta-title">Reserve the Mark II</h3>
          <p className="cta-body">
            First allocation opens to reservation-holders. No deposit. No spam.
          </p>
          <form
            className="cta-form"
            onSubmit={(e) => {
              e.preventDefault();
              const input = (e.currentTarget.querySelector(
                "input[type=email]",
              ) as HTMLInputElement) ?? null;
              if (input) {
                input.value = "";
                input.blur();
              }
              const btn = e.currentTarget.querySelector(
                "button",
              ) as HTMLButtonElement | null;
              if (btn) {
                btn.textContent = "Reserved.";
                btn.disabled = true;
              }
            }}
          >
            <input
              type="email"
              required
              placeholder="you@depth.co"
              aria-label="Email"
            />
            <button type="submit">Reserve</button>
          </form>
          <div className="cta-fine">
            Reservations are non-binding. Allocations sent in the order
            received. One per person.
          </div>
        </div>
      </section>

      <footer className="foot">
        <div className="foot-inner">
          <div className="foot-brand">ABYSS · MARK II</div>
          <div className="foot-credit">
            Designed by{" "}
            <a
              href="https://www.lighthousewebdesign.xyz"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lighthouse Web Design
            </a>{" "}
            2025
          </div>
        </div>
      </footer>
    </div>
  );
}

function Callout({
  depth,
  title,
  tag,
}: {
  depth: string;
  title: string;
  tag: string;
}) {
  return (
    <div className={`callout ${tag}`} id={tag}>
      <div className="c-line" />
      <div className="c-inner">
        <div className="c-depth">{depth}</div>
        <div className="c-title">{title}</div>
      </div>
    </div>
  );
}

function SpecCell({ k, v }: { k: string; v: string }) {
  return (
    <div className="spec-cell">
      <div className="spec-k">{k}</div>
      <div className="spec-v">{v}</div>
    </div>
  );
}

// --------------------------------------------------------------------------
// Cinematic runtime
// --------------------------------------------------------------------------

type ClipDef = {
  name: "drop" | "descent" | "lume";
  chapter: "drop" | "descent" | "lume";
};

const CLIPS: ClipDef[] = [
  { name: "drop", chapter: "drop" },
  { name: "descent", chapter: "descent" },
  { name: "lume", chapter: "lume" },
];

function framePath(clip: string, i: number) {
  return `/frames/${clip}/frame_${String(i).padStart(4, "0")}.jpg`;
}

function mountFallback(): () => void {
  const pre = document.getElementById("preloader");
  const fb = document.getElementById("fallback");
  const stage = document.getElementById("stage");
  if (pre) pre.style.display = "none";
  if (stage) stage.style.display = "none";
  if (fb) fb.style.display = "block";
  document.documentElement.style.setProperty(
    "--page-bg",
    "linear-gradient(180deg,#071B30,#000)",
  );
  document.body.style.background = "var(--page-bg)";
  return () => {};
}

function mountCinematic(): () => void {
  // 1. Preload frames per clip.
  const loadedImages: Record<string, HTMLImageElement[]> = {
    drop: [],
    descent: [],
    lume: [],
  };

  const total = CLIPS.length * FRAMES_PER_CLIP;
  let loaded = 0;
  const plFill = document.getElementById("pl-fill") as HTMLElement | null;
  const plPct = document.getElementById("pl-pct") as HTMLElement | null;
  const preloader = document.getElementById("preloader");

  const bump = () => {
    loaded += 1;
    const pct = Math.round((loaded / total) * 100);
    if (plFill) plFill.style.width = `${pct}%`;
    if (plPct) plPct.textContent = `${pct}%`;
    if (loaded === total) {
      // Give the last paint a beat, then reveal.
      setTimeout(() => {
        if (preloader) {
          preloader.classList.add("done");
          setTimeout(() => {
            if (preloader) preloader.style.display = "none";
          }, 900);
        }
        startScrub();
      }, 150);
    }
  };

  for (const c of CLIPS) {
    for (let i = 1; i <= FRAMES_PER_CLIP; i++) {
      const img = new Image();
      img.decoding = "async";
      img.onload = bump;
      img.onerror = bump;
      img.src = framePath(c.name, i);
      loadedImages[c.name].push(img);
    }
  }

  // 2. Lenis via CDN.
  const lenisScript = document.createElement("script");
  lenisScript.src =
    "https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js";
  lenisScript.async = true;
  document.head.appendChild(lenisScript);

  let rafId = 0;
  let lenisInstance: any = null;

  const canvas = document.getElementById("film") as HTMLCanvasElement | null;
  const ctx = canvas?.getContext("2d", { alpha: false }) ?? null;
  const bgTint = document.getElementById("bg-tint");
  const filmDim = document.getElementById("film-dim");
  const depthEl = document.getElementById("depth-value");
  const cameraRig = document.getElementById("camera-rig");
  const hazeEl = document.getElementById("haze");
  const volumetricEl = document.getElementById("volumetric-light");
  const dialGlowEl = document.getElementById("dial-glow");
  const lumeCopyEl = document.getElementById("lume-copy");
  const particlesCanvas = document.getElementById(
    "particles",
  ) as HTMLCanvasElement | null;
  const pctx = particlesCanvas?.getContext("2d") ?? null;

  // Floating particle field — marine snow while descending, fine bubbles
  // once we're in the lume chapter. Shared system, behavior swaps by clip.
  type Particle = {
    x: number; y: number; r: number; vx: number; vy: number;
    alpha: number; phase: number;
  };
  const PARTICLE_COUNT = 70;
  const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.6 + Math.random() * 1.8,
    vx: (Math.random() - 0.5) * 0.02,
    vy: 0.01 + Math.random() * 0.03,
    alpha: 0.2 + Math.random() * 0.5,
    phase: Math.random() * Math.PI * 2,
  }));

  // Callout elements
  const callouts = [
    { el: document.getElementById("c-200"), at: 0.2 },
    { el: document.getElementById("c-1000"), at: 0.55 },
    { el: document.getElementById("c-3000"), at: 0.88 },
    { el: document.getElementById("c-ticking"), at: 0.94 },
  ];

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas) {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      if (ctx) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
      }
    }
    if (particlesCanvas) {
      particlesCanvas.width = Math.floor(window.innerWidth * dpr);
      particlesCanvas.height = Math.floor(window.innerHeight * dpr);
      particlesCanvas.style.width = `${window.innerWidth}px`;
      particlesCanvas.style.height = `${window.innerHeight}px`;
    }
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function clamp01(v: number) {
    return Math.max(0, Math.min(1, v));
  }

  function smoothstep(edge0: number, edge1: number, x: number) {
    const t = clamp01((x - edge0) / (edge1 - edge0));
    return t * t * (3 - 2 * t);
  }

  function drawParticles(depthP: number, lumeP: number, isLume: boolean) {
    if (!pctx || !particlesCanvas) return;
    const w = particlesCanvas.width;
    const h = particlesCanvas.height;
    pctx.clearRect(0, 0, w, h);

    // Marine snow gets a little denser/brighter with depth; bubbles in the
    // lume chapter rise faster and drift less.
    const t = performance.now() * 0.001;
    for (const p of particles) {
      if (isLume) {
        p.y -= p.vy * 1.8;
        p.x += Math.sin(t * 0.6 + p.phase) * 0.0006;
      } else {
        p.y += p.vy * 0.5;
        p.x += p.vx * 0.02 + Math.sin(t * 0.3 + p.phase) * 0.0003;
      }
      if (p.y < -0.02) p.y = 1.02;
      if (p.y > 1.02) p.y = -0.02;
      if (p.x < -0.02) p.x = 1.02;
      if (p.x > 1.02) p.x = -0.02;

      const brightness = isLume
        ? 0.35 + 0.5 * lumeP
        : 0.15 + 0.45 * depthP;
      const a = p.alpha * brightness * (0.7 + 0.3 * Math.sin(t + p.phase));
      pctx.beginPath();
      pctx.fillStyle = isLume
        ? `rgba(200,255,220,${Math.max(0, a)})`
        : `rgba(200,225,255,${Math.max(0, a)})`;
      const r = p.r * (w / 1600);
      pctx.arc(p.x * w, p.y * h, Math.max(0.6, r), 0, Math.PI * 2);
      pctx.fill();
    }
  }

  // Track current frame to avoid needless redraws.
  const state = {
    activeClip: "drop" as "drop" | "descent" | "lume",
    frameIdx: 0,
    smoothProgress: 0,
    targetProgress: 0,
    depth: 0,
    smoothDepth: 0,
  };

  function drawFrame() {
    if (!ctx || !canvas) return;
    const img = loadedImages[state.activeClip][state.frameIdx];
    if (!img || !img.complete || img.naturalWidth === 0) return;
    // Cover fit.
    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) / 2;
    const dy = (ch - dh) / 2;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  function lerp(a: number, b: number, t: number) {
    return a + (b - a) * t;
  }

  function mixHex(a: string, b: string, t: number) {
    const pa = parseInt(a.slice(1), 16);
    const pb = parseInt(b.slice(1), 16);
    const ar = (pa >> 16) & 255;
    const ag = (pa >> 8) & 255;
    const ab = pa & 255;
    const br = (pb >> 16) & 255;
    const bg = (pb >> 8) & 255;
    const bb = pb & 255;
    const r = Math.round(lerp(ar, br, t));
    const g = Math.round(lerp(ag, bg, t));
    const b2 = Math.round(lerp(ab, bb, t));
    return `rgb(${r},${g},${b2})`;
  }

  function computeBackground(progressAll: number) {
    // progressAll: 0 at hero top, 1 at end of descent, > 1 in lume+specs.
    // Interpolate #0E3A5C -> #071B30 -> #04101C across [0, 1]; clamp beyond.
    // The midnight-zone endpoint is a deep navy, never pure black, so the
    // environment stays readable instead of crushing to a solid void.
    const p = Math.max(0, Math.min(1, progressAll));
    if (p < 0.5) {
      return mixHex("#0E3A5C", "#071B30", p / 0.5);
    }
    return mixHex("#071B30", "#04101C", (p - 0.5) / 0.5);
  }

  let lastDrawnFrame = -1;
  let lastDrawnClip: string | null = null;

  function tick() {
    // Smooth progress toward target (lerp scrub).
    state.smoothProgress = lerp(
      state.smoothProgress,
      state.targetProgress,
      0.12,
    );
    state.smoothDepth = lerp(state.smoothDepth, state.depth, 0.14);

    // Which chapter is active + local progress inside it.
    updateActiveChapter();

    // Paint frame if it changed.
    if (
      state.frameIdx !== lastDrawnFrame ||
      state.activeClip !== lastDrawnClip
    ) {
      drawFrame();
      lastDrawnFrame = state.frameIdx;
      lastDrawnClip = state.activeClip;
    }

    // Meter.
    if (depthEl) {
      const shown = Math.round(state.smoothDepth);
      depthEl.textContent = String(shown).padStart(4, "0");
    }

    // Background tint synced to overall descent progress.
    if (bgTint) {
      const bg = computeBackground(state.targetProgress);
      bgTint.style.background = bg;
    }

    const depthP = state.targetProgress; // 0..1 across drop + descent
    const lumeP = getLumeLocalProgress(); // 0..1 within the lume chapter
    const isLume = state.activeClip === "lume";

    // Midnight zone: dim toward a deep-navy tint rather than solid black,
    // so the water column and the watch stay visible throughout.
    if (filmDim) {
      const dim = Math.min(0.58, Math.max(0, depthP * 0.62));
      filmDim.style.opacity = String(dim);
    }

    // Camera rig: slow push-in as we descend (watch reads larger in frame),
    // with a gentle continuous drift standing in for a slow orbit. A final
    // dedicated push happens across the lume chapter, climaxing at 3,000 m.
    if (cameraRig) {
      const descentZoom = lerp(1.0, 1.6, smoothstep(0.12, 1.0, depthP));
      const finalZoom = isLume
        ? lerp(0, 0.65, smoothstep(0.15, 1.0, lumeP))
        : 0;
      const scale = descentZoom + finalZoom;
      const t = performance.now() * 0.0002;
      const driftX = Math.sin(t) * 10 * Math.min(1, depthP + (isLume ? 1 : 0));
      const driftY = Math.cos(t * 0.8) * 6 * Math.min(1, depthP + (isLume ? 1 : 0));
      cameraRig.style.transform =
        `scale(${scale.toFixed(4)}) translate(${driftX.toFixed(2)}px, ${driftY.toFixed(2)}px)`;
    }

    // Atmospheric layers: blue haze + faint volumetric shafts thicken with
    // depth; the dial glow brightens gradually as ambient light fades,
    // becoming the visual focal point of the midnight zone and the lume
    // chapter's emotional climax.
    if (hazeEl) {
      hazeEl.style.opacity = String(lerp(0.08, 0.42, smoothstep(0, 1, depthP)));
    }
    if (volumetricEl) {
      volumetricEl.style.opacity = String(
        lerp(0.22, 0.1, smoothstep(0, 1, depthP)),
      );
    }
    if (dialGlowEl) {
      const baseGlow = smoothstep(0.55, 1, depthP);
      const climaxGlow = isLume ? smoothstep(0.5, 1, lumeP) : 0;
      const glow = clamp01(0.08 + baseGlow * 0.42 + climaxGlow * 0.5);
      dialGlowEl.style.opacity = String(glow);
    }

    // Particle field: marine snow while descending, fine bubbles + caustic
    // shimmer once we reach the lume chapter (replaces the old smoke look).
    drawParticles(depthP, lumeP, isLume);

    // Lume copy: fades in beside the watch (never over it), then fades
    // back out so the final push-in on the dial is completely unobstructed.
    if (lumeCopyEl) {
      const fadeIn = lumeP > 0.04;
      const climax = lumeP > 0.8;
      lumeCopyEl.classList.toggle("in-view", fadeIn && !climax);
      lumeCopyEl.classList.toggle("climax-fade", climax);
    }

    // Callout fades.
    const descP = getDescentLocalProgress();
    for (const c of callouts) {
      if (!c.el) continue;
      const dist = Math.abs(descP - c.at);
      // Full opacity within ±0.05 of trigger, fade out by ±0.14.
      const op = Math.max(0, 1 - Math.max(0, dist - 0.05) / 0.09);
      c.el.style.opacity = String(op);
      c.el.style.transform = `translateY(${(1 - op) * 24}px)`;
    }

    rafId = requestAnimationFrame(tick);
  }

  function updateActiveChapter() {
    const chapters = ["drop", "descent", "lume"] as const;
    let active: "drop" | "descent" | "lume" = "drop";
    let localP = 0;
    for (const name of chapters) {
      const el = document.querySelector(
        `.chapter[data-chapter="${name}"]`,
      ) as HTMLElement | null;
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const top = rect.top;
      const height = rect.height;
      const vh = window.innerHeight;
      // Chapter is "active" while some part of it fills the viewport.
      if (top <= 0 && top + height > vh) {
        active = name;
        const scrolled = -top;
        const scrollable = height - vh;
        localP = scrollable > 0 ? scrolled / scrollable : 0;
        break;
      }
      // If we're above the first chapter's active window.
      if (top > 0 && name === "drop") {
        active = "drop";
        localP = 0;
        break;
      }
      // If we've fully passed a chapter, keep looking.
    }
    // Fallback: if we're past all pinned chapters, use lume end.
    if (window.scrollY + window.innerHeight >= document.body.scrollHeight - 2) {
      // near bottom
    }
    state.activeClip = active;
    const frame = Math.min(
      FRAMES_PER_CLIP - 1,
      Math.max(0, Math.floor(localP * (FRAMES_PER_CLIP - 1))),
    );
    state.frameIdx = frame;

    // Depth: 0 at top of drop, 3000 at end of descent, held after.
    const descentProgress = getOverallDescentProgress();
    state.depth = descentProgress * 3000;
    state.targetProgress = descentProgress;
  }

  function getDescentLocalProgress() {
    const el = document.querySelector(
      '.chapter[data-chapter="descent"]',
    ) as HTMLElement | null;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const scrolled = -rect.top;
    const scrollable = rect.height - window.innerHeight;
    return Math.max(0, Math.min(1, scrollable > 0 ? scrolled / scrollable : 0));
  }

  function getLumeLocalProgress() {
    const el = document.querySelector(
      '.chapter[data-chapter="lume"]',
    ) as HTMLElement | null;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const scrolled = -rect.top;
    const scrollable = rect.height - window.innerHeight;
    return Math.max(0, Math.min(1, scrollable > 0 ? scrolled / scrollable : 0));
  }

  function getOverallDescentProgress() {
    // 0..1 across drop + descent. drop = 0..0.2, descent = 0.2..1.
    const drop = document.querySelector(
      '.chapter[data-chapter="drop"]',
    ) as HTMLElement | null;
    const desc = document.querySelector(
      '.chapter[data-chapter="descent"]',
    ) as HTMLElement | null;
    if (!drop || !desc) return 0;
    const dropRect = drop.getBoundingClientRect();
    const descRect = desc.getBoundingClientRect();
    const vh = window.innerHeight;

    let p = 0;
    if (dropRect.top > 0) {
      p = 0;
    } else if (dropRect.top + dropRect.height > vh) {
      const scrolled = -dropRect.top;
      const scrollable = dropRect.height - vh;
      p = scrollable > 0 ? (scrolled / scrollable) * 0.2 : 0;
    } else {
      // In or past descent.
      if (descRect.top + descRect.height <= vh) {
        p = 1;
      } else {
        const scrolled = Math.max(0, -descRect.top);
        const scrollable = descRect.height - vh;
        const lp = scrollable > 0 ? scrolled / scrollable : 0;
        p = 0.2 + Math.min(1, Math.max(0, lp)) * 0.8;
      }
    }
    return Math.max(0, Math.min(1, p));
  }

  function startScrub() {
    // Init Lenis if available.
    const L: any = (window as any).Lenis;
    if (L) {
      lenisInstance = new L({
        duration: 1.15,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
      });
      const raf = (time: number) => {
        lenisInstance.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(tick);
  }

  // If Lenis is slow, we still want tick to start even if the script
  // is late — startScrub is called from the preloader completion above.

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resizeCanvas);
    if (lenisInstance && lenisInstance.destroy) lenisInstance.destroy();
    lenisScript.remove();
  };
}

// --------------------------------------------------------------------------
// Styles (injected once at mount)
// --------------------------------------------------------------------------

const CSS = /* css */ `
  :root {
    --bone: #E9EDEA;
    --bone-dim: rgba(233, 237, 234, 0.62);
    --bone-faint: rgba(233, 237, 234, 0.28);
    --lume: #B8FF9E;
    --lume-glow: rgba(184, 255, 158, 0.55);
    --hair: rgba(233, 237, 234, 0.16);
    --page-bg: #0E3A5C;
    --serif: "Cormorant Garamond", "Playfair Display", Georgia, "Times New Roman", serif;
    --mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    --sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  }

  html, body { background: #000; }
  body {
    color: var(--bone);
    font-family: var(--sans);
    -webkit-font-smoothing: antialiased;
    text-rendering: geometricPrecision;
  }

  #abyss-root {
    position: relative;
    overflow-x: clip;
  }

  /* Preloader */
  #preloader {
    position: fixed; inset: 0; z-index: 100;
    background: #000;
    display: flex; align-items: center; justify-content: center;
    transition: opacity 700ms ease;
  }
  #preloader.done { opacity: 0; pointer-events: none; }
  .pl-inner { width: min(420px, 78vw); text-align: left; }
  .pl-brand {
    font-family: var(--serif);
    font-weight: 500;
    font-size: clamp(38px, 5vw, 56px);
    letter-spacing: 0.28em;
    color: var(--bone);
    margin-bottom: 28px;
  }
  .pl-bar {
    height: 1px; width: 100%;
    background: rgba(233,237,234,0.12);
    overflow: hidden;
  }
  .pl-fill {
    height: 100%; width: 0%;
    background: var(--bone);
    transition: width 120ms linear;
  }
  .pl-pct {
    margin-top: 12px;
    font-family: var(--mono);
    font-size: 12px;
    letter-spacing: 0.18em;
    color: var(--bone-dim);
  }
  .pl-caption {
    margin-top: 6px;
    font-family: var(--mono);
    font-size: 10.5px;
    letter-spacing: 0.24em;
    color: var(--bone-faint);
    text-transform: uppercase;
  }

  /* Pinned stage */
  #stage {
    position: fixed; inset: 0; z-index: 0;
    background: #000;
  }
  #bg-tint {
    position: absolute; inset: 0;
    background: var(--page-bg);
    z-index: 0;
    transition: background 40ms linear;
  }
  /* Camera rig: the "lens" — film + in-water particles zoom/drift together
     to simulate the camera moving closer and slowly orbiting the watch. */
  #camera-rig {
    position: absolute; inset: 0;
    z-index: 1;
    will-change: transform;
    transform-origin: 50% 46%;
  }
  #film {
    position: absolute; inset: 0;
    width: 100%; height: 100%;
    display: block;
    filter: saturate(1.28) contrast(1.1) brightness(1.05);
  }
  #particles {
    position: absolute; inset: 0;
    width: 100%; height: 100%;
    mix-blend-mode: screen;
    opacity: 0.85;
  }
  /* Atmospheric blue haze — reads as deep-water density rather than fog. */
  #haze {
    position: absolute; inset: 0; z-index: 2;
    pointer-events: none;
    background: radial-gradient(ellipse at 50% 45%, rgba(10,40,70,0) 30%, rgba(4,18,34,0.6) 100%);
    opacity: 0.08;
    transition: opacity 60ms linear;
  }
  /* Faint volumetric light shafts from above, fading as depth increases. */
  #volumetric-light {
    position: absolute; inset: 0; z-index: 3;
    pointer-events: none;
    background:
      radial-gradient(ellipse 70% 55% at 46% -8%, rgba(190,225,255,0.4), transparent 62%),
      radial-gradient(ellipse 40% 60% at 62% -4%, rgba(190,225,255,0.22), transparent 55%);
    mix-blend-mode: screen;
    opacity: 0.22;
    transition: opacity 60ms linear;
  }
  /* Lume-green dial glow — brightens gradually so the illuminated dial
     becomes the focal point once ambient light fades. */
  #dial-glow {
    position: absolute; inset: 0; z-index: 4;
    pointer-events: none;
    background: radial-gradient(circle at 50% 46%, var(--lume-glow) 0%, rgba(184,255,158,0.12) 30%, transparent 60%);
    mix-blend-mode: screen;
    opacity: 0;
    transition: opacity 80ms linear;
  }
  #film-dim {
    position: absolute; inset: 0; z-index: 5;
    pointer-events: none;
    background: #04101c;
    opacity: 0;
    transition: opacity 40ms linear;
  }
  #vignette {
    position: absolute; inset: 0; z-index: 6;
    pointer-events: none;
    background:
      radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.7) 100%);
  }

  /* Fallback video (mobile / reduced motion) */
  #fallback {
    display: none;
    position: fixed; inset: 0; z-index: 0;
    background: #071B30;
  }
  #fallback video {
    width: 100%; height: 100%; object-fit: cover;
  }

  /* HUD depth meter */
  .hud {
    position: fixed;
    top: 24px; right: 28px;
    z-index: 20;
    font-family: var(--mono);
    color: var(--lume);
    text-shadow: 0 0 12px var(--lume-glow);
    text-align: right;
    pointer-events: none;
  }
  .hud-label {
    font-size: 10px;
    letter-spacing: 0.32em;
    color: var(--bone-dim);
    text-shadow: none;
    margin-bottom: 4px;
  }
  .hud-value {
    font-size: clamp(28px, 3.4vw, 42px);
    font-weight: 500;
    letter-spacing: 0.06em;
    font-variant-numeric: tabular-nums;
    line-height: 1;
  }
  .hud-unit {
    font-size: 0.5em;
    color: var(--bone);
    text-shadow: none;
    letter-spacing: 0.24em;
    margin-left: 4px;
  }
  .hud-tick {
    margin-top: 8px;
    width: 74px;
    height: 1px;
    background: var(--lume);
    margin-left: auto;
    box-shadow: 0 0 8px var(--lume-glow);
  }

  /* Chapters */
  .chapter { position: relative; z-index: 2; }
  .chapter-scroll { position: relative; height: 300vh; }
  .chapter-scroll.tall { height: 500vh; }
  .stick {
    position: sticky; top: 0;
    height: 100vh;
    width: 100%;
    display: flex; align-items: center; justify-content: center;
    padding: 0 6vw;
  }

  /* Hero copy */
  .hero-copy {
    text-align: center;
    position: relative;
    z-index: 3;
    max-width: 1200px;
  }
  .overline {
    font-family: var(--mono);
    font-size: 11px;
    letter-spacing: 0.36em;
    color: var(--bone-dim);
    text-transform: uppercase;
    margin-bottom: 24px;
  }
  .lume-accent { color: var(--lume); text-shadow: 0 0 10px var(--lume-glow); }
  .mega {
    font-family: var(--serif);
    font-weight: 400;
    font-size: clamp(96px, 22vw, 320px);
    line-height: 0.86;
    letter-spacing: -0.02em;
    color: var(--bone);
    margin: 0;
    text-shadow:
      0 6px 60px rgba(0,0,0,0.85),
      0 2px 20px rgba(0,0,0,0.6);
    mix-blend-mode: screen;
  }
  .hero-sub {
    margin-top: 22px;
    font-family: var(--mono);
    font-size: 12px;
    letter-spacing: 0.32em;
    color: var(--bone);
    text-transform: uppercase;
  }
  .scroll-hint {
    position: absolute;
    bottom: 40px; left: 50%;
    transform: translateX(-50%);
    text-align: center;
    z-index: 4;
  }
  .scroll-hint span {
    display: block;
    font-family: var(--mono);
    font-size: 10px;
    letter-spacing: 0.34em;
    color: var(--bone-dim);
    margin-bottom: 12px;
  }
  .scroll-line {
    width: 1px; height: 44px;
    margin: 0 auto;
    background: linear-gradient(180deg, var(--bone-dim), transparent);
  }

  /* Descent callouts */
  .callouts {
    position: relative;
    width: 100%;
    max-width: 1200px;
    height: 100vh;
    pointer-events: none;
  }
  .callout {
    position: absolute;
    display: flex; align-items: center;
    gap: 20px;
    opacity: 0;
    transition: none;
  }
  .callout .c-line {
    width: 120px;
    height: 1px;
    background: var(--lume);
    box-shadow: 0 0 8px var(--lume-glow);
  }
  .callout .c-inner {
    color: var(--bone);
  }
  .callout .c-depth {
    font-family: var(--mono);
    font-size: 11px;
    letter-spacing: 0.28em;
    color: var(--lume);
    margin-bottom: 6px;
    text-shadow: 0 0 8px var(--lume-glow);
  }
  .callout .c-title {
    font-family: var(--serif);
    font-size: clamp(28px, 3.4vw, 46px);
    font-weight: 400;
    letter-spacing: 0.005em;
  }
  .c-200 { top: 22vh; left: 8vw; }
  .c-1000 { top: 44vh; right: 8vw; flex-direction: row-reverse; }
  .c-3000 { top: 66vh; left: 12vw; }
  .ticking {
    position: absolute;
    bottom: 12vh;
    left: 50%;
    transform: translateX(-50%);
    text-align: center;
    display: flex; align-items: center; gap: 18px;
    opacity: 0;
  }
  .ticking-line { width: 60px; height: 1px; background: var(--lume); box-shadow: 0 0 10px var(--lume-glow); }
  .ticking-text {
    font-family: var(--mono);
    font-size: 12px;
    letter-spacing: 0.5em;
    color: var(--lume);
    text-shadow: 0 0 12px var(--lume-glow);
  }

  /* Lume chapter — text sits to one side so the illuminated dial,
     centered in the frame, is never obstructed. */
  .stick.lume-stick {
    justify-content: flex-start;
  }
  .lume-copy {
    max-width: 440px;
    text-align: left;
    padding: 32px 34px 32px 28px;
    background: linear-gradient(100deg, rgba(2,8,16,0.65) 0%, rgba(2,8,16,0.38) 60%, rgba(2,8,16,0) 100%);
    border-radius: 6px;
    opacity: 0;
    transform: translateY(18px);
    transition: opacity 600ms ease, transform 600ms ease;
  }
  .lume-copy.in-view {
    opacity: 1;
    transform: translateY(0);
  }
  .lume-copy.climax-fade {
    opacity: 0;
    transform: translateY(-10px);
  }
  @media (max-width: 900px) {
    .stick.lume-stick { justify-content: center; }
    .lume-copy { text-align: center; max-width: 90vw; background: linear-gradient(180deg, rgba(2,8,16,0.6), rgba(2,8,16,0) 90%); }
  }
  .mega-2 {
    font-family: var(--serif);
    font-weight: 400;
    font-size: clamp(44px, 6.4vw, 96px);
    line-height: 1.02;
    letter-spacing: -0.01em;
    color: var(--bone);
    margin: 12px 0 20px;
    text-shadow: 0 4px 32px rgba(0,0,0,0.75);
  }
  .lume-body {
    font-size: 15px;
    line-height: 1.6;
    color: var(--bone);
    max-width: 460px;
    margin: 0 auto;
    text-shadow: 0 2px 18px rgba(0,0,0,0.9);
  }

  /* Specs */
  .specs {
    position: relative; z-index: 2;
    background: #000;
    padding: 160px 6vw 140px;
  }
  .specs-inner { max-width: 1200px; margin: 0 auto; }
  .specs-title {
    font-family: var(--serif);
    font-weight: 400;
    font-size: clamp(36px, 4.6vw, 68px);
    letter-spacing: -0.01em;
    margin: 12px 0 64px;
    color: var(--bone);
    max-width: 720px;
  }
  .specs-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0;
    border-top: 1px solid var(--hair);
  }
  @media (min-width: 900px) {
    .specs-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  }
  .spec-cell {
    padding: 28px 24px 28px 0;
    border-bottom: 1px solid var(--hair);
    border-right: 1px solid var(--hair);
  }
  .spec-cell:last-child { border-right: 1px solid var(--hair); }
  .spec-k {
    font-family: var(--mono);
    font-size: 10.5px;
    letter-spacing: 0.28em;
    color: var(--bone-faint);
    text-transform: uppercase;
    margin-bottom: 12px;
  }
  .spec-v {
    font-family: var(--serif);
    font-size: 22px;
    line-height: 1.25;
    color: var(--bone);
  }

  /* CTA */
  .cta {
    position: relative; z-index: 2;
    background: #000;
    padding: 120px 6vw 140px;
    border-top: 1px solid var(--hair);
  }
  .cta-inner { max-width: 720px; margin: 0 auto; text-align: center; }
  .cta-title {
    font-family: var(--serif);
    font-weight: 400;
    font-size: clamp(40px, 5.4vw, 78px);
    letter-spacing: -0.01em;
    color: var(--bone);
    margin: 14px 0 18px;
  }
  .cta-body {
    color: var(--bone-dim);
    font-size: 15px;
    line-height: 1.6;
    margin-bottom: 36px;
  }
  .cta-form {
    display: flex;
    gap: 8px;
    max-width: 480px;
    margin: 0 auto 18px;
    border-bottom: 1px solid var(--bone-faint);
    padding-bottom: 6px;
  }
  .cta-form input {
    flex: 1;
    background: transparent;
    border: 0;
    outline: 0;
    color: var(--bone);
    font-family: var(--sans);
    font-size: 15px;
    padding: 10px 4px;
  }
  .cta-form input::placeholder { color: var(--bone-faint); }
  .cta-form button {
    background: transparent;
    border: 0;
    color: var(--lume);
    font-family: var(--mono);
    font-size: 12px;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    cursor: pointer;
    padding: 10px 6px;
    text-shadow: 0 0 8px var(--lume-glow);
  }
  .cta-form button:disabled { color: var(--bone-dim); text-shadow: none; cursor: default; }
  .cta-fine {
    font-family: var(--mono);
    font-size: 10.5px;
    letter-spacing: 0.14em;
    color: var(--bone-faint);
    text-transform: uppercase;
  }

  /* Footer */
  .foot {
    position: relative; z-index: 2;
    background: #000;
    padding: 40px 6vw 56px;
    border-top: 1px solid var(--hair);
  }
  .foot-inner {
    max-width: 1200px; margin: 0 auto;
    display: flex; justify-content: space-between; align-items: center;
    gap: 24px; flex-wrap: wrap;
    font-family: var(--mono);
    font-size: 11px;
    letter-spacing: 0.22em;
    color: var(--bone-faint);
    text-transform: uppercase;
  }
  .foot-credit a {
    color: var(--bone);
    text-decoration: none;
    border-bottom: 1px solid var(--bone-faint);
  }
  .foot-credit a:hover { color: var(--lume); border-color: var(--lume); }
`;
