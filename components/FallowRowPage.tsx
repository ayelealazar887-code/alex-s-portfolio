"use client";

import React, { useEffect, useRef } from "react";

interface Variety {
  id: string;
  name: string;
  botanical: string;
  type: string;
  weight: string;
  lot: string;
  price: string;
  plateKind: number;
}

const VARIETIES: Variety[] = [
  {
    id: "crimson-flint",
    name: "Crimson Flint",
    botanical: "Zea mays indurata",
    type: "105D · Dry Corn",
    weight: "12.0 G",
    lot: "FR-26-041",
    price: "$5.50",
    plateKind: 0,
  },
  {
    id: "painted-runner",
    name: "Painted Runner",
    botanical: "Phaseolus coccineus",
    type: "75D · Pole Bean",
    weight: "18.0 G",
    lot: "FR-26-048",
    price: "$6.00",
    plateKind: 1,
  },
  {
    id: "bulls-blood",
    name: "Bull’s Blood",
    botanical: "Beta vulgaris",
    type: "55D · Root Beet",
    weight: "4.5 G",
    lot: "FR-26-052",
    price: "$4.75",
    plateKind: 2,
  },
  {
    id: "black-spanish",
    name: "Black Spanish",
    botanical: "Raphanus sativus",
    type: "58D · Winter Radish",
    weight: "5.0 G",
    lot: "FR-26-059",
    price: "$4.50",
    plateKind: 3,
  },
  {
    id: "resin-calendula",
    name: "Resin Calendula",
    botanical: "Calendula officinalis",
    type: "50D · Field Flower",
    weight: "2.5 G",
    lot: "FR-26-063",
    price: "$4.25",
    plateKind: 4,
  },
  {
    id: "dankowski-rye",
    name: "Dankowski Rye",
    botanical: "Secale cereale",
    type: "110D · Cover Grain",
    weight: "45.0 G",
    lot: "FR-26-071",
    price: "$7.00",
    plateKind: 5,
  },
];

const TABLE_ROWS: Variety[] = [
  ...VARIETIES,
  {
    id: "oxheart-carrot",
    name: "Oxheart Carrot",
    botanical: "Daucus carota",
    type: "72D · Storage Root",
    weight: "2.0 G",
    lot: "FR-26-077",
    price: "$4.50",
    plateKind: 3,
  },
  {
    id: "greasy-cutshort",
    name: "Greasy Cutshort",
    botanical: "Phaseolus vulgaris",
    type: "68D · Snap Bean",
    weight: "16.0 G",
    lot: "FR-26-084",
    price: "$5.25",
    plateKind: 1,
  },
];

const PACKET_PHASES = [
  {
    status: "01 · PACKET DRAWN FROM PRESS",
    lot: "FR-26-041",
    germ: "PENDING",
    sow: "PENDING",
  },
  {
    status: "02 · GERMINATION ASSAY LOGGED",
    lot: "FR-26-041",
    germ: "94% · 7 DAYS",
    sow: "PENDING",
  },
  {
    status: "03 · SOWING WINDOW STAMPED",
    lot: "FR-26-041",
    germ: "94% · 7 DAYS",
    sow: "MAY 05 – JUN 10",
  },
  {
    status: "04 · PERFORATION SCORED & READY",
    lot: "FR-26-041",
    germ: "94% · 7 DAYS",
    sow: "MAY 05 – JUN 10",
  },
];

const CUES = [
  { code: "01", label: "Draw lot & variety stamp" },
  { code: "02", label: "Record bench germination test" },
  { code: "03", label: "Imprint frost-free sow window" },
  { code: "04", label: "Score tear perforation" },
];

const CHAPTERS = [
  {
    label: "CHAPTER 01 · THAW",
    title: "Cold Frame & Bench",
    body: "Seed lots leave the cedar vault in February for warm-towel germination trials before a single packet is printed.",
  },
  {
    label: "CHAPTER 02 · FURROW",
    title: "Isolation & Rogueing",
    body: "Each open-pollinated line holds a quarter-mile isolation buffer across the valley floor, rogued twice before tassel.",
  },
  {
    label: "CHAPTER 03 · THRESH",
    title: "Screen, Winnow & Seal",
    body: "Dry stalks are flailed on canvas, winnowed in autumn wind, and packed into heavy cotton-rag envelopes.",
  },
];

const FAQS = [
  {
    q: "Are all Fallow Row varieties open-pollinated and untreated?",
    a: "Every lot in the catalogue is open-pollinated, grown without synthetic fungicides or pelleted coatings, and saved from our own valley plots.",
  },
  {
    q: "How recent are the germination figures printed on each packet?",
    a: "Bench tests are run within sixty days of dispatch. Packets are stamped with the exact percentage and day count from that lot's trial.",
  },
  {
    q: "Why are packets printed to order instead of pre-packed?",
    a: "Bulk seed stays cooler and drier in sealed glass jars. We draw, weigh, and stamp envelopes only when the weekly order list closes.",
  },
  {
    q: "Can I save seed from these lines for next season?",
    a: "Yes. Every variety is stable and non-hybrid. Check the isolation distance noted on the packet if you grow multiple lines of the same species.",
  },
  {
    q: "When does the spring dispatch window close?",
    a: "Spring orders ship every Tuesday through May 20. Fall cover grains and garlic bulbs open on the August list.",
  },
];

function SplitWords({
  text,
  className = "",
  baseDelay = 0,
}: {
  text: string;
  className?: string;
  baseDelay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className} data-rev-words="">
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className="w-wrap">
            <span
              className="w"
              style={{ "--wd": `${baseDelay + idx * 38}ms` } as React.CSSProperties}
            >
              {word}
            </span>
          </span>
          {idx < words.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </span>
  );
}

function sizeCanvasToBox(canvas: HTMLCanvasElement): {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
} | null {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(1, Math.round(rect.width));
  const h = Math.max(1, Math.round(rect.height));
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

function drawSeedPlate(canvas: HTMLCanvasElement, kind: number) {
  const sized = sizeCanvasToBox(canvas);
  if (!sized) return;
  const { ctx, w, h } = sized;
  ctx.clearRect(0, 0, w, h);

  // Cream ground + hairline register frame
  ctx.fillStyle = "#e7e2d8";
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(23,23,23,0.18)";
  ctx.lineWidth = 1;
  ctx.strokeRect(14, 14, w - 28, h - 28);

  const cx = w / 2;
  const cy = h / 2;
  const unit = Math.min(w, h) * 0.34;

  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "#171717";
  ctx.fillStyle = "#fffdf8";

  if (kind === 0) {
    // Crimson Flint: vertical ear silhouette + staggered kernel rows
    const ew = unit * 0.62;
    const eh = unit * 1.65;
    ctx.fillRect(cx - ew / 2, cy - eh / 2, ew, eh);
    ctx.strokeRect(cx - ew / 2, cy - eh / 2, ew, eh);
    const cols = 4;
    const rows = 9;
    const kw = ew / cols;
    const kh = eh / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if ((r + c) % 4 === 0) {
          ctx.fillStyle = "#ef493c";
          ctx.fillRect(cx - ew / 2 + c * kw + 2, cy - eh / 2 + r * kh + 2, kw - 4, kh - 4);
        }
        ctx.strokeRect(cx - ew / 2 + c * kw, cy - eh / 2 + r * kh, kw, kh);
      }
    }
  } else if (kind === 1) {
    // Painted Runner: curved pod + 4 bold beans
    ctx.beginPath();
    ctx.moveTo(cx - unit * 0.55, cy - unit * 0.85);
    ctx.quadraticCurveTo(cx + unit * 0.45, cy, cx - unit * 0.25, cy + unit * 0.88);
    ctx.quadraticCurveTo(cx - unit * 0.65, cy + unit * 0.1, cx - unit * 0.55, cy - unit * 0.85);
    ctx.fill();
    ctx.stroke();

    for (let i = 0; i < 4; i++) {
      const by = cy - unit * 0.48 + i * (unit * 0.32);
      const bx = cx - unit * 0.24 + (i === 1 || i === 2 ? unit * 0.12 : 0);
      ctx.beginPath();
      ctx.ellipse(bx, by, unit * 0.14, unit * 0.1, 0.2, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? "#ef493c" : "#171717";
      ctx.fill();
    }
  } else if (kind === 2) {
    // Bull's Blood Beet: concentric cut rings + taproot
    for (let r = 5; r >= 1; r--) {
      ctx.beginPath();
      ctx.arc(cx, cy + unit * 0.08, (unit * 0.72 * r) / 5, 0, Math.PI * 2);
      ctx.fillStyle = r % 2 === 0 ? "#ef493c" : "#fffdf8";
      ctx.fill();
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(cx, cy - unit * 0.64);
    ctx.lineTo(cx - unit * 0.18, cy - unit * 0.96);
    ctx.moveTo(cx, cy - unit * 0.64);
    ctx.lineTo(cx + unit * 0.16, cy - unit * 0.94);
    ctx.stroke();
  } else if (kind === 3) {
    // Black Spanish Radish: tapered root + fine lateral hairs
    ctx.beginPath();
    ctx.moveTo(cx - unit * 0.42, cy - unit * 0.45);
    ctx.lineTo(cx + unit * 0.42, cy - unit * 0.45);
    ctx.lineTo(cx, cy + unit * 0.92);
    ctx.closePath();
    ctx.fillStyle = "#171717";
    ctx.fill();

    ctx.strokeStyle = "#ef493c";
    for (let i = 0; i < 5; i++) {
      const y = cy - unit * 0.2 + i * unit * 0.22;
      ctx.beginPath();
      ctx.moveTo(cx - unit * 0.35, y);
      ctx.lineTo(cx + unit * 0.35, y);
      ctx.stroke();
    }
  } else if (kind === 4) {
    // Resin Calendula: radial florets
    const petals = 14;
    for (let i = 0; i < petals; i++) {
      const a = (i / petals) * Math.PI * 2;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(a);
      ctx.fillStyle = i % 3 === 0 ? "#ef493c" : "#fffdf8";
      ctx.fillRect(-5, -unit * 0.8, 10, unit * 0.55);
      ctx.strokeRect(-5, -unit * 0.8, 10, unit * 0.55);
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(cx, cy, unit * 0.24, 0, Math.PI * 2);
    ctx.fillStyle = "#171717";
    ctx.fill();
  } else {
    // Dankowski Rye: central rachis + angled awns
    ctx.beginPath();
    ctx.moveTo(cx, cy + unit * 0.95);
    ctx.lineTo(cx, cy - unit * 0.85);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const y = cy + unit * 0.55 - i * unit * 0.16;
      const dir = i % 2 === 0 ? 1 : -1;
      ctx.strokeStyle = i % 4 === 0 ? "#ef493c" : "#171717";
      ctx.beginPath();
      ctx.moveTo(cx, y);
      ctx.lineTo(cx + dir * unit * 0.32, y - unit * 0.35);
      ctx.stroke();
    }
  }

  // Plate index stamp
  ctx.fillStyle = "#171717";
  ctx.font = '10px "Martian Mono", monospace';
  ctx.fillText(`PLATE 0${kind + 1}`, 22, h - 22);
}

export function FallowRowPage() {
  const heroStageRef = useRef<HTMLElement>(null);
  const manifestoStageRef = useRef<HTMLElement>(null);
  const railStageRef = useRef<HTMLElement>(null);
  const railTrackRef = useRef<HTMLDivElement>(null);
  const artifactStageRef = useRef<HTMLElement>(null);
  const seasonStageRef = useRef<HTMLElement>(null);

  const heroCanvasRef = useRef<HTMLCanvasElement>(null);
  const seasonCanvasRef = useRef<HTMLCanvasElement>(null);
  const artifactCanvasRef = useRef<HTMLCanvasElement>(null);
  const plateCanvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);

  const cueRefs = useRef<(HTMLDivElement | null)[]>([]);
  const statusRef = useRef<HTMLDivElement>(null);
  const lotRef = useRef<HTMLSpanElement>(null);
  const germRef = useRef<HTMLSpanElement>(null);
  const sowRef = useRef<HTMLSpanElement>(null);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);

  // 1. IntersectionObserver for per-word & per-atom reveals
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = document.querySelectorAll<HTMLElement>("[data-rev], [data-rev-words]");

    if (reduced) {
      targets.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // 2. Single scroll listener throttled through rAF writing CSS custom properties on :root
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafPending = false;
    let lastPacketIdx = -1;
    let lastChapterIdx = -1;

    const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const stageProgress = (el: HTMLElement | null): number => {
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      if (span <= 0) return 0;
      return clamp(-rect.top / span, 0, 1);
    };

    const syncScroll = () => {
      rafPending = false;

      // Stage 1: Hero (3 independent variables + metadata alpha)
      const p1 = stageProgress(heroStageRef.current);
      const heroY = -90 * easeOutCubic(p1);
      const heroScale = 1 - 0.26 * p1;
      const heroAlpha = clamp(1 - p1 * 1.35, 0, 1);
      const metaAlpha = clamp(1 - p1 * 2.1, 0, 1);
      root.style.setProperty("--hero-type-y", `${heroY.toFixed(2)}px`);
      root.style.setProperty("--hero-type-scale", heroScale.toFixed(4));
      root.style.setProperty("--hero-type-alpha", heroAlpha.toFixed(4));
      root.style.setProperty("--hero-meta-alpha", metaAlpha.toFixed(4));

      // Stage 2: Manifesto clip-wipe
      const p2 = stageProgress(manifestoStageRef.current);
      const wipePct = p2 * 100;
      const manifestoScale = 1 + 0.05 * p2;
      root.style.setProperty("--manifesto-wipe", `${wipePct.toFixed(2)}%`);
      root.style.setProperty("--manifesto-scale", manifestoScale.toFixed(4));

      // Stage 3: Horizontal rail (measured overflowWidth at sync time)
      const p3 = stageProgress(railStageRef.current);
      const track = railTrackRef.current;
      const overflowWidth = track ? Math.max(0, track.scrollWidth - window.innerWidth) : 0;
      root.style.setProperty("--rail-x", `${(p3 * overflowWidth).toFixed(2)}px`);
      root.style.setProperty("--rail-progress", p3.toFixed(4));

      // Stage 4: Printed Artifact (6 properties + index-gated DOM updates)
      const p4 = stageProgress(artifactStageRef.current);
      const enterP = clamp(p4 / 0.24, 0, 1);
      const packetAlpha = clamp(p4 / 0.16, 0, 1);
      const packetEnter = 38 * (1 - easeOutCubic(enterP));
      const packetScale = 0.78 + 0.22 * easeOutCubic(enterP);
      const packetCut = clamp((p4 - 0.72) / 0.24, 0, 1);
      const packetCopyX = 18 - 36 * p4;

      root.style.setProperty("--packet-alpha", packetAlpha.toFixed(4));
      root.style.setProperty("--packet-enter", `${packetEnter.toFixed(2)}px`);
      root.style.setProperty("--packet-scale", packetScale.toFixed(4));
      root.style.setProperty("--packet-cut", packetCut.toFixed(4));
      root.style.setProperty("--packet-meter", p4.toFixed(4));
      root.style.setProperty("--packet-copy-x", `${packetCopyX.toFixed(2)}px`);

      const packetIdx = Math.min(3, Math.floor(p4 * 4));
      if (packetIdx !== lastPacketIdx) {
        lastPacketIdx = packetIdx;
        const phase = PACKET_PHASES[packetIdx];
        cueRefs.current.forEach((cue, i) => {
          if (!cue) return;
          cue.classList.toggle("is-lit", i <= packetIdx);
          cue.classList.toggle("is-active", i === packetIdx);
        });
        if (statusRef.current) statusRef.current.textContent = phase.status;
        if (lotRef.current) lotRef.current.textContent = phase.lot;
        if (germRef.current) germRef.current.textContent = phase.germ;
        if (sowRef.current) sowRef.current.textContent = phase.sow;
      }

      // Stage 5: Season Band (parallax + index-gated chapter swap)
      const p5 = stageProgress(seasonStageRef.current);
      const seasonY = -4 + 8 * p5;
      const seasonScale = 1.1 - 0.045 * p5;
      root.style.setProperty("--season-y", `${seasonY.toFixed(3)}%`);
      root.style.setProperty("--season-scale", seasonScale.toFixed(4));

      const chapIdx = Math.min(2, Math.floor(p5 * 3));
      if (chapIdx !== lastChapterIdx) {
        lastChapterIdx = chapIdx;
        chapterRefs.current.forEach((chap, i) => {
          if (!chap) return;
          chap.classList.toggle("is-active", i === chapIdx);
        });
      }
    };

    const onScrollOrResize = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(syncScroll);
      }
    };

    syncScroll();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  // 3. Static botanical plates + animated hero tilled-soil & season contour canvases
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const drawStaticPlates = () => {
      plateCanvasRefs.current.forEach((canvas, idx) => {
        if (canvas) drawSeedPlate(canvas, idx);
      });
      if (artifactCanvasRef.current) {
        drawSeedPlate(artifactCanvasRef.current, 0);
      }
    };

    drawStaticPlates();
    window.addEventListener("resize", drawStaticPlates, { passive: true });

    let animId = 0;
    const start = performance.now();

    const renderFrame = (now: number) => {
      const t = (now - start) * 0.001;

      // Hero tilled-soil canvas
      const hc = heroCanvasRef.current;
      if (hc) {
        const sized = sizeCanvasToBox(hc);
        if (sized) {
          const { ctx, w, h } = sized;
          ctx.clearRect(0, 0, w, h);
          const cols = 22;
          const rows = 14;
          const cellW = w / cols;
          const cellH = h / rows;
          ctx.lineWidth = 1.2;

          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const idx = r * cols + c;
              const dx = Math.sin(t * 0.75 + idx * 0.37) * 6;
              const dy = Math.cos(t * 0.55 + idx * 0.23) * 4;
              const alpha = 0.05 + ((Math.sin(t * 0.6 + idx * 0.5) + 1) * 0.5) * 0.14;
              const x = (c + 0.5) * cellW + dx;
              const y = (r + 0.5) * cellH + dy;

              ctx.strokeStyle = `rgba(239, 73, 60, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(x - 7, y + 3);
              ctx.lineTo(x + 7, y - 3);
              ctx.stroke();
            }
          }
        }
      }

      // Season 22-line contour canvas
      const sc = seasonCanvasRef.current;
      if (sc) {
        const sized = sizeCanvasToBox(sc);
        if (sized) {
          const { ctx, w, h } = sized;
          ctx.clearRect(0, 0, w, h);
          const lines = 22;
          const stepY = h / (lines + 3);

          for (let i = 0; i < lines; i++) {
            const baseY = stepY * (i + 1.5);
            const isRed = i % 5 === 0;
            ctx.strokeStyle = isRed ? "#ef493c" : "rgba(23, 23, 23, 0.22)";
            ctx.lineWidth = isRed ? 1.4 : 1;
            ctx.beginPath();

            for (let x = 0; x <= w; x += 18) {
              const y =
                baseY +
                Math.sin(x * 0.008 + t * 0.55 + i * 0.42) * 18 +
                Math.sin(x * 0.0034 - t * 0.32 + i * 0.9) * 10;
              if (x === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.stroke();
          }
        }
      }

      if (!reduced) {
        animId = requestAnimationFrame(renderFrame);
      }
    };

    animId = requestAnimationFrame(renderFrame);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", drawStaticPlates);
    };
  }, []);

  return (
    <>
      <header className="site-header">
        <a href="#top" className="wordmark" data-rev="" style={{ "--d": "40ms" } as React.CSSProperties}>
          FALLOW <span className="mark-red">ROW</span>
        </a>
        <nav className="header-nav" aria-label="Primary">
          <a href="#varieties" className="mono" data-rev="" style={{ "--d": "90ms" } as React.CSSProperties}>
            Varieties
          </a>
          <a href="#packet" className="mono" data-rev="" style={{ "--d": "140ms" } as React.CSSProperties}>
            Packet
          </a>
          <a href="#catalogue" className="mono" data-rev="" style={{ "--d": "190ms" } as React.CSSProperties}>
            Catalogue
          </a>
          <a href="#catalogue" className="btn-ink mono" data-rev="" style={{ "--d": "240ms" } as React.CSSProperties}>
            Request List
          </a>
        </nav>
      </header>

      <main id="top">
        {/* STAGE 1: POSTER HERO ON THREE VARIABLES */}
        <section ref={heroStageRef} className="stage stage-hero" aria-label="Hero">
          <div className="stage-pin hero-pin">
            <canvas ref={heroCanvasRef} className="stage-canvas" aria-hidden="true" />
            <div className="hero-lockup">
              <div
                className="poster-line poster-kicker"
                style={{ "--chars": 31 } as React.CSSProperties}
              >
                <SplitWords text="HEIRLOOM SEED HOUSE · EST. 1984" />
              </div>
              <h1
                className="poster-line poster-brand"
                style={{ "--chars": 10 } as React.CSSProperties}
              >
                <SplitWords text="FALLOW ROW" baseDelay={140} />
              </h1>
            </div>

            <div className="hero-meta-bar mono">
              <div className="hero-meta-item" data-rev="" style={{ "--d": "60ms" } as React.CSSProperties}>
                42°18&apos;N · DRIFTLESS VALLEY
              </div>
              <div className="hero-meta-item" data-rev="" style={{ "--d": "120ms" } as React.CSSProperties}>
                HARVEST LOT 2026
              </div>
              <div className="hero-meta-item" data-rev="" style={{ "--d": "180ms" } as React.CSSProperties}>
                64 OPEN-POLLINATED LINES
              </div>
              <div className="hero-meta-item" data-rev="" style={{ "--d": "240ms" } as React.CSSProperties}>
                SCROLL TO WALK THE ROW
              </div>
            </div>
          </div>
        </section>

        {/* STAGE 2: CLIP-WIPE MANIFESTO */}
        <section ref={manifestoStageRef} className="stage stage-manifesto" aria-label="Manifesto">
          <div className="stage-pin manifesto-pin">
            <div className="manifesto-inner">
              <span className="mono" data-rev="" style={{ "--d": "40ms" } as React.CSSProperties}>
                01 · THE FIELD STANDARD
              </span>
              <div className="manifesto-box">
                <p className="manifesto-sentence manifesto-base">
                  <SplitWords text="Every packet begins as a single saved stalk, threshed by hand before frost." />
                </p>
                <p className="manifesto-sentence manifesto-fill" aria-hidden="true">
                  <SplitWords text="Every packet begins as a single saved stalk, threshed by hand before frost." />
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* STAGE 3: HORIZONTAL CARD RAIL */}
        <section
          ref={railStageRef}
          id="varieties"
          className="stage stage-rail"
          aria-label="Spring Varieties"
        >
          <div className="stage-pin rail-pin">
            <div className="rail-head">
              <h2 className="display">
                <SplitWords text="Six varieties for spring sowing" />
              </h2>
              <span className="mono" data-rev="" style={{ "--d": "80ms" } as React.CSSProperties}>
                01 — 06 · SCROLL TO TRAVERSE
              </span>
            </div>

            <div className="rail-viewport">
              <div ref={railTrackRef} className="rail-track">
                {VARIETIES.map((v, idx) => (
                  <article
                    key={v.id}
                    className="seed-card"
                    data-rev=""
                    style={{ "--d": `${idx * 65}ms` } as React.CSSProperties}
                  >
                    <div className="seed-plate-wrap">
                      <canvas
                        ref={(el) => {
                          plateCanvasRefs.current[idx] = el;
                        }}
                        className="seed-plate"
                        aria-label={`${v.name} botanical plate`}
                      />
                    </div>
                    <div className="seed-card-body">
                      <h3 className="display seed-card-title">
                        <SplitWords text={v.name} baseDelay={idx * 45} />
                      </h3>
                      <div className="seed-card-meta mono">
                        <span
                          className="seed-card-type"
                          data-rev=""
                          style={{ "--d": `${idx * 65 + 60}ms` } as React.CSSProperties}
                        >
                          {v.type}
                        </span>
                        <span
                          className="seed-card-price"
                          data-rev=""
                          style={{ "--d": `${idx * 65 + 110}ms` } as React.CSSProperties}
                        >
                          {v.price}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="rail-meter-wrap">
              <div className="rail-meter-track">
                <div className="rail-meter-fill" />
              </div>
            </div>
          </div>
        </section>

        {/* STAGE 4: THE PRINTED ARTIFACT */}
        <section
          ref={artifactStageRef}
          id="packet"
          className="stage stage-artifact"
          aria-label="Printed Packet Specimen"
        >
          <div className="stage-pin artifact-pin">
            <div className="artifact-copy">
              <span className="mono" data-rev="" style={{ "--d": "40ms" } as React.CSSProperties}>
                04 · FROM BULK JAR TO PAPER
              </span>
              <h2 className="display">
                <SplitWords text="Printed when the order closes" />
              </h2>
              <p className="artifact-lede">
                <SplitWords
                  text="Each envelope carries the exact harvest lot, bench germination rate, and frost-free sowing window stamped in red ink."
                  baseDelay={90}
                />
              </p>

              <div className="artifact-meter-track">
                <div className="artifact-meter-fill" />
              </div>

              <div className="cue-list">
                {CUES.map((cue, idx) => (
                  <div
                    key={cue.code}
                    ref={(el) => {
                      cueRefs.current[idx] = el;
                    }}
                    className={`cue-item mono${idx === 0 ? " is-lit is-active" : ""}`}
                    data-rev=""
                    style={{ "--d": `${idx * 75}ms` } as React.CSSProperties}
                  >
                    <span>{cue.code}</span>
                    <span>{cue.label}</span>
                  </div>
                ))}
              </div>

              <div
                ref={statusRef}
                className="artifact-status mono"
                data-rev=""
                style={{ "--d": "180ms" } as React.CSSProperties}
              >
                {PACKET_PHASES[0].status}
              </div>
            </div>

            <div className="artifact-stage">
              <div className="packet-card">
                <div className="packet-perforation" aria-hidden="true" />
                <div className="packet-header">
                  <div className="packet-header-top mono">
                    <span>FALLOW ROW · LOT SHEET</span>
                    <span>12.0 G</span>
                  </div>
                  <div className="display packet-name">CRIMSON FLINT</div>
                </div>

                <div className="packet-plate-box">
                  <canvas
                    ref={artifactCanvasRef}
                    className="packet-plate-canvas"
                    aria-label="Crimson Flint packet specimen plate"
                  />
                </div>

                <div className="packet-rows mono">
                  <div className="packet-row" data-rev="" style={{ "--d": "50ms" } as React.CSSProperties}>
                    <span className="packet-row-label">LOT</span>
                    <span ref={lotRef} className="packet-row-val">
                      {PACKET_PHASES[0].lot}
                    </span>
                  </div>
                  <div className="packet-row" data-rev="" style={{ "--d": "110ms" } as React.CSSProperties}>
                    <span className="packet-row-label">GERM TEST</span>
                    <span ref={germRef} className="packet-row-val">
                      {PACKET_PHASES[0].germ}
                    </span>
                  </div>
                  <div className="packet-row" data-rev="" style={{ "--d": "170ms" } as React.CSSProperties}>
                    <span className="packet-row-label">SOW WINDOW</span>
                    <span ref={sowRef} className="packet-row-val">
                      {PACKET_PHASES[0].sow}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STAGE 5: PARALLAX SEASON BAND */}
        <section
          ref={seasonStageRef}
          id="seasons"
          className="stage stage-season"
          aria-label="Season Ledger"
        >
          <div className="stage-pin season-pin">
            <div className="season-canvas-wrap">
              <canvas ref={seasonCanvasRef} className="season-canvas" aria-hidden="true" />
            </div>

            <div className="season-content">
              <span className="mono" data-rev="" style={{ "--d": "40ms" } as React.CSSProperties}>
                05 · THREE TURNS OF THE VALLEY
              </span>
              <h2 className="display">
                <SplitWords text="One season per variety" />
              </h2>

              <div className="season-chapters">
                {CHAPTERS.map((ch, idx) => (
                  <article
                    key={ch.label}
                    ref={(el) => {
                      chapterRefs.current[idx] = el;
                    }}
                    className={`chapter${idx === 0 ? " is-active" : ""}`}
                    data-rev=""
                    style={{ "--d": `${idx * 80}ms` } as React.CSSProperties}
                  >
                    <span
                      className="mono chapter-label"
                      data-rev=""
                      style={{ "--d": `${idx * 80 + 40}ms` } as React.CSSProperties}
                    >
                      {ch.label}
                    </span>
                    <h3 className="display chapter-title">
                      <SplitWords text={ch.title} baseDelay={idx * 60} />
                    </h3>
                    <p className="chapter-body">
                      <SplitWords text={ch.body} baseDelay={idx * 60 + 80} />
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* BAND 6: RULED PRICE TABLE */}
        <section id="catalogue" className="band" aria-label="Spring Price List">
          <div className="band-inner">
            <div className="band-head">
              <h2 className="display">
                <SplitWords text="2026 Spring Price List" />
              </h2>
              <span className="mono" data-rev="" style={{ "--d": "60ms" } as React.CSSProperties}>
                ALL PACKETS · COTTON RAG 120GSM
              </span>
            </div>

            <table className="price-table">
              <thead>
                <tr className="mono">
                  <th>Variety</th>
                  <th>Botanical</th>
                  <th>Weight</th>
                  <th>Lot</th>
                  <th className="col-price">Packet</th>
                </tr>
              </thead>
              <tbody>
                {TABLE_ROWS.map((row, rIdx) => (
                  <tr
                    key={row.id}
                    data-rev=""
                    style={{ "--d": `${rIdx * 45}ms` } as React.CSSProperties}
                  >
                    <td
                      className="col-variety"
                      data-rev=""
                      style={{ "--d": `${rIdx * 45 + 20}ms` } as React.CSSProperties}
                    >
                      {row.name}
                    </td>
                    <td
                      data-rev=""
                      style={{ "--d": `${rIdx * 45 + 40}ms` } as React.CSSProperties}
                    >
                      {row.botanical}
                    </td>
                    <td
                      className="mono"
                      data-rev=""
                      style={{ "--d": `${rIdx * 45 + 60}ms` } as React.CSSProperties}
                    >
                      {row.weight}
                    </td>
                    <td
                      className="mono"
                      data-rev=""
                      style={{ "--d": `${rIdx * 45 + 80}ms` } as React.CSSProperties}
                    >
                      {row.lot}
                    </td>
                    <td
                      className="mono col-price"
                      data-rev=""
                      style={{ "--d": `${rIdx * 45 + 100}ms` } as React.CSSProperties}
                    >
                      {row.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* BAND 7: NATIVE DETAILS FAQ */}
        <section className="band" aria-label="Frequently Asked Questions">
          <div className="band-inner">
            <div className="band-head">
              <h2 className="display">
                <SplitWords text="Field & Dispatch Notes" />
              </h2>
              <span className="mono" data-rev="" style={{ "--d": "60ms" } as React.CSSProperties}>
                05 QUESTIONS
              </span>
            </div>

            <div className="faq-list">
              {FAQS.map((item, idx) => (
                <details key={item.q} className="faq-item">
                  <summary
                    className="faq-summary"
                    data-rev=""
                    style={{ "--d": `${idx * 65}ms` } as React.CSSProperties}
                  >
                    <span>{item.q}</span>
                    <span className="mono faq-indicator" aria-hidden="true" />
                  </summary>
                  <p className="faq-answer">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* BAND 8: DARK FOOTER */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-grid">
            <div className="footer-brand">
              <div
                className="display footer-wordmark"
                data-rev=""
                style={{ "--d": "40ms" } as React.CSSProperties}
              >
                FALLOW <span className="mark-red">ROW</span>
              </div>
              <p className="footer-line">
                <SplitWords text="Open-pollinated seed grown, threshed, and printed in the Driftless Valley." />
              </p>
            </div>

            <div className="footer-col">
              <div
                className="mono footer-col-title"
                data-rev=""
                style={{ "--d": "60ms" } as React.CSSProperties}
              >
                SEED HOUSE
              </div>
              <a href="#varieties" className="footer-line" data-rev="" style={{ "--d": "110ms" } as React.CSSProperties}>
                Spring Varieties
              </a>
              <a href="#packet" className="footer-line" data-rev="" style={{ "--d": "160ms" } as React.CSSProperties}>
                Lot Specimen
              </a>
              <a href="#seasons" className="footer-line" data-rev="" style={{ "--d": "210ms" } as React.CSSProperties}>
                Season Ledger
              </a>
            </div>

            <div className="footer-col">
              <div
                className="mono footer-col-title"
                data-rev=""
                style={{ "--d": "80ms" } as React.CSSProperties}
              >
                DISPATCH
              </div>
              <span className="footer-line" data-rev="" style={{ "--d": "130ms" } as React.CSSProperties}>
                Tuesday Mailings
              </span>
              <span className="footer-line" data-rev="" style={{ "--d": "180ms" } as React.CSSProperties}>
                Cotton-Rag Packets
              </span>
              <span className="footer-line" data-rev="" style={{ "--d": "230ms" } as React.CSSProperties}>
                Box 114, Viroqua WI
              </span>
            </div>

            <div className="footer-col">
              <div
                className="mono footer-col-title"
                data-rev=""
                style={{ "--d": "100ms" } as React.CSSProperties}
              >
                COLOPHON
              </div>
              <span className="footer-line" data-rev="" style={{ "--d": "150ms" } as React.CSSProperties}>
                Anton / Inter / Martian Mono
              </span>
              <span className="footer-line" data-rev="" style={{ "--d": "200ms" } as React.CSSProperties}>
                Canvas Plates · No Photography
              </span>
              <span className="footer-line" data-rev="" style={{ "--d": "250ms" } as React.CSSProperties}>
                desk@fallowrow.example
              </span>
            </div>
          </div>

          <div className="footer-bottom mono">
            <span data-rev="" style={{ "--d": "80ms" } as React.CSSProperties}>
              © 2026 FALLOW ROW SEED HOUSE
            </span>
            <span data-rev="" style={{ "--d": "140ms" } as React.CSSProperties}>
              LOT REGISTER 2026 · ALL LINES OPEN-POLLINATED
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
