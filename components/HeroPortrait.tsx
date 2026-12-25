"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

// The portrait is a picture of text: every character sits on a fixed grid (in
// pixels of the original file). That lets us cut it into single characters and
// move them, while an undisturbed portrait stays exactly the same picture.
const FILE = { width: 1048, height: 1389 };
const CELL = { width: 9.6, height: 19, left: 0, top: 2 };

// Room around the portrait for characters to fly into, relative to its size
const BLEED = { x: 0.5, y: 0.25 };

// Motion, per second. Distances are for a 640px wide portrait and scale with it.
const STEP = 1 / 120;
const SPRING = 170;
const FRICTION = 17;
const LOOSE_FRICTION = 4.5; // while a character is thrown and not yet called back
const WAND_RADIUS = 105;
const WAND_PUSH = 9000;
const WAND_SWIRL = 5000;
const WAND_DRAG = 7; // how much a fast swipe carries characters along
const RING_SPEED = 1500;

type Portrait = ReturnType<typeof createPortrait>;

function createPortrait(img: HTMLImageElement, canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  const box = img.parentElement!.getBoundingClientRect();
  if (!ctx || !box.width || !img.naturalWidth) return null;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.round(box.width * dpr);
  const h = Math.round(box.height * dpr);
  const padX = Math.round(w * BLEED.x);
  const padY = Math.round(h * BLEED.y);
  const unit = w / 640;

  canvas.width = w + padX * 2;
  canvas.height = h + padY * 2;
  canvas.style.width = `${canvas.width / dpr}px`;
  canvas.style.height = `${canvas.height / dpr}px`;
  canvas.style.left = `${-padX / dpr}px`;
  canvas.style.top = `${-padY / dpr}px`;

  // The whole portrait at its final size, cropped like object-fit: cover
  const scale = Math.max(w / FILE.width, h / FILE.height);
  const offX = (w - FILE.width * scale) / 2;
  const offY = (h - FILE.height * scale) / 2;
  const sheet = document.createElement("canvas");
  sheet.width = w;
  sheet.height = h;
  const sheetCtx = sheet.getContext("2d")!;
  sheetCtx.imageSmoothingQuality = "high";
  sheetCtx.drawImage(img, offX, offY, FILE.width * scale, FILE.height * scale);

  // Find the cells that have a character in them, on a tiny copy
  const cols = Math.ceil((FILE.width - CELL.left) / CELL.width);
  const rows = Math.ceil((FILE.height - CELL.top) / CELL.height);
  const probe = document.createElement("canvas");
  probe.width = cols * 4;
  probe.height = rows * 4;
  const probeCtx = probe.getContext("2d", { willReadFrequently: true })!;
  probeCtx.imageSmoothingQuality = "high";
  // Always place the whole image and let the canvas crop it. Picking out part
  // of it by pixels goes wrong with srcset: on high-density screens the image
  // reports a smaller natural size than its file has.
  const probeX = 4 / CELL.width;
  const probeY = 4 / CELL.height;
  probeCtx.drawImage(
    img,
    -CELL.left * probeX,
    -CELL.top * probeY,
    FILE.width * probeX,
    FILE.height * probeY
  );
  const alpha = probeCtx.getImageData(0, 0, probe.width, probe.height).data;
  const hasInk = (col: number, row: number) => {
    for (let y = row * 4; y < row * 4 + 4; y++) {
      for (let x = col * 4; x < col * 4 + 4; x++) {
        if (alpha[(y * probe.width + x) * 4 + 3] > 4) return true;
      }
    }
    return false;
  };

  // Whole-pixel cells that tile without gaps, so nothing blurs at rest
  const edgeX = (col: number) =>
    Math.min(w, Math.max(0, Math.round(offX + (CELL.left + col * CELL.width) * scale)));
  const edgeY = (row: number) =>
    Math.min(h, Math.max(0, Math.round(offY + (CELL.top + row * CELL.height) * scale)));
  const cells: number[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const cw = edgeX(col + 1) - edgeX(col);
      const ch = edgeY(row + 1) - edgeY(row);
      if (cw > 0 && ch > 0 && hasInk(col, row)) cells.push(edgeX(col), edgeY(row), cw, ch);
    }
  }

  const count = cells.length / 4;
  const cell = Float32Array.from(cells);
  // Offset from home, velocity, and how loose (1 = flying free, 0 = held)
  const dx = new Float32Array(count);
  const dy = new Float32Array(count);
  const vx = new Float32Array(count);
  const vy = new Float32Array(count);
  const loose = new Float32Array(count);
  const looseFor = new Float32Array(count).fill(1);
  const fade = new Uint8Array(count);
  const spin = Float32Array.from({ length: count }, () => (Math.random() - 0.5) * 0.02);

  const wand = { on: false, x: 0, y: 0, fromX: 0, fromY: 0 };
  let ring: { x: number; y: number; r: number; max: number } | null = null;

  // Viewport position to canvas pixels, relative to the portrait's corner
  const toLocal = (clientX: number, clientY: number) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (clientX - rect.left) * dpr - padX,
      y: (clientY - rect.top) * dpr - padY,
    };
  };

  /** Moves everything on by one step. Returns false once it has all settled. */
  function step() {
    const radius = WAND_RADIUS * unit;
    // The wand's path since the last step, so a fast swipe leaves no gaps
    const pathX = wand.x - wand.fromX;
    const pathY = wand.y - wand.fromY;
    const pathSq = pathX * pathX + pathY * pathY;
    const ringFrom = ring ? ring.r : 0;
    if (ring) ring.r += RING_SPEED * unit * STEP;
    let moving = ring !== null;

    for (let i = 0; i < count; i++) {
      const cx = cell[i * 4] + cell[i * 4 + 2] / 2;
      const cy = cell[i * 4 + 1] + cell[i * 4 + 3] / 2;
      let ax = 0;
      let ay = 0;

      if (wand.on) {
        const t = pathSq
          ? Math.min(1, Math.max(0, ((cx - wand.fromX) * pathX + (cy - wand.fromY) * pathY) / pathSq))
          : 1;
        const awayX = cx - (wand.fromX + pathX * t);
        const awayY = cy - (wand.fromY + pathY * t);
        const dist = Math.hypot(awayX, awayY) || 1;
        if (dist < radius) {
          const near = (1 - dist / radius) ** 2;
          const push = (WAND_PUSH * unit * near) / dist;
          const swirl = (WAND_SWIRL * unit * near) / dist;
          ax += awayX * push - awayY * swirl;
          ay += awayY * push + awayX * swirl;
          vx[i] += pathX * near * WAND_DRAG;
          vy[i] += pathY * near * WAND_DRAG;
        }
      }

      if (ring) {
        const awayX = cx - ring.x;
        const awayY = cy - ring.y;
        const dist = Math.hypot(awayX, awayY) || 1;
        if (dist >= ringFrom && dist < ring.r) {
          const speed = (700 + Math.random() * 1300) * unit;
          const angle = Math.atan2(awayY, awayX) + (Math.random() - 0.5) * 0.9;
          vx[i] += Math.cos(angle) * speed;
          vy[i] += Math.sin(angle) * speed;
          loose[i] = 1;
          looseFor[i] = 0.7 + Math.random() * 0.6;
        }
      }

      if (!ax && !ay && !dx[i] && !dy[i] && !vx[i] && !vy[i] && !loose[i]) continue;

      if (loose[i] > 0) loose[i] = Math.max(0, loose[i] - STEP / looseFor[i]);
      else fade[i] = 0;
      const held = 1 - loose[i];
      const spring = SPRING * held * held;
      const friction = LOOSE_FRICTION + (FRICTION - LOOSE_FRICTION) * held;
      vx[i] += (ax - dx[i] * spring - vx[i] * friction) * STEP;
      vy[i] += (ay - dy[i] * spring - vy[i] * friction) * STEP;
      dx[i] += vx[i] * STEP;
      dy[i] += vy[i] * STEP;

      if (loose[i] || Math.abs(vx[i]) + Math.abs(vy[i]) > 3) {
        moving = true;
      } else if (!ax && !ay) {
        if (Math.abs(dx[i]) + Math.abs(dy[i]) < 0.4) {
          dx[i] = dy[i] = vx[i] = vy[i] = 0;
        } else {
          moving = true;
        }
      }
    }

    wand.fromX = wand.x;
    wand.fromY = wand.y;
    if (ring && ring.r > ring.max) ring = null;
    return moving;
  }

  function draw() {
    const c = ctx!;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, canvas.width, canvas.height);

    let moved = 0;
    for (let i = 0; i < count; i++) if (dx[i] || dy[i]) moved++;

    // Mostly at rest: draw the picture once and lift out what has moved.
    // Mostly flying: draw every character on its own.
    const asPicture = moved < count / 2;
    if (asPicture) {
      c.drawImage(sheet, padX, padY);
      if (!moved) return;
      for (let i = 0; i < count; i++) {
        if (!dx[i] && !dy[i]) continue;
        c.clearRect(padX + cell[i * 4], padY + cell[i * 4 + 1], cell[i * 4 + 2], cell[i * 4 + 3]);
      }
    }

    for (let i = 0; i < count; i++) {
      if (asPicture && !dx[i] && !dy[i]) continue;
      const x = cell[i * 4];
      const y = cell[i * 4 + 1];
      const cw = cell[i * 4 + 2];
      const ch = cell[i * 4 + 3];
      const angle = ((dx[i] + dy[i]) / unit) * spin[i];
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      if (fade[i]) c.globalAlpha = Math.min(1, (1 - loose[i]) * 1.8);
      c.setTransform(cos, sin, -sin, cos, padX + x + cw / 2 + dx[i], padY + y + ch / 2 + dy[i]);
      c.drawImage(sheet, x, y, cw, ch, -cw / 2, -ch / 2, cw, ch);
      if (fade[i]) c.globalAlpha = 1;
    }

    if (ring) {
      c.setTransform(1, 0, 0, 1, padX, padY);
      c.globalAlpha = 0.4 * Math.max(0, 1 - ring.r / (h * 0.6));
      c.strokeStyle = getComputedStyle(canvas).color;
      c.lineWidth = 1.5 * dpr;
      c.beginPath();
      c.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
      c.stroke();
      c.globalAlpha = 1;
    }
  }

  return {
    step,
    draw,
    moveWand(clientX: number, clientY: number) {
      const { x, y } = toLocal(clientX, clientY);
      const inside = x > -padX && y > -padY && x < w + padX && y < h + padY;
      if (!wand.on) {
        wand.fromX = x;
        wand.fromY = y;
      }
      wand.x = x;
      wand.y = y;
      const changed = inside || wand.on;
      wand.on = inside;
      return changed;
    },
    dropWand() {
      wand.on = false;
    },
    burst(clientX: number, clientY: number) {
      const { x, y } = toLocal(clientX, clientY);
      if (x < 0 || y < 0 || x > w || y > h) return false;
      const max = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
      ring = { x, y, r: 0, max };
      return true;
    },
    /** Starts every character somewhere else, to drift home from the top down. */
    scatter() {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const far = (120 + Math.random() * 260) * unit;
        dx[i] = Math.cos(angle) * far;
        dy[i] = Math.sin(angle) * far;
        loose[i] = 1;
        looseFor[i] = 0.45 + (cell[i * 4 + 1] / h) * 0.5 + Math.random() * 0.35;
        fade[i] = 1;
      }
    },
  };
}

export default function HeroPortrait() {
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    const canvas = canvasRef.current;
    const hero = img?.closest<HTMLElement>(".hero");
    if (!img || !canvas || !hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const controller = new AbortController();
    const opts = { passive: true, signal: controller.signal };
    let portrait: Portrait = null;
    let frame = 0;
    let last = 0;
    let owed = 0;

    // Runs only while something is moving
    const tick = (now: number) => {
      frame = 0;
      if (!portrait) return;
      // After a slow frame, slow down rather than jump
      owed = Math.min(owed + (now - last) / 1000, STEP * 4);
      last = now;
      let moving = true;
      while (owed >= STEP) {
        moving = portrait.step();
        owed -= STEP;
      }
      portrait.draw();
      if (moving) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (frame || !portrait) return;
      last = performance.now();
      owed = STEP;
      frame = requestAnimationFrame(tick);
    };

    // The image fades in after a short delay (globals.css). If we are ready
    // before that, or it is still loading, the portrait can assemble itself.
    // Otherwise it is already on screen, and hiding it again would flash.
    const unseen = () =>
      window.scrollY < window.innerHeight / 2 &&
      Number(getComputedStyle(img).opacity) < 0.05;
    const wasLoading = !img.complete;

    const build = () => {
      const first = !portrait;
      const assemble = first && (wasLoading || unseen()) && window.scrollY < window.innerHeight / 2;
      portrait = createPortrait(img, canvas);
      if (!portrait) return;
      if (assemble) portrait.scatter();
      portrait.draw();
      canvas.dataset.live = "";
      if (assemble) wake();
    };

    let width = 0;
    const observer = new ResizeObserver(([entry]) => {
      const changed = width && entry.contentRect.width !== width;
      width = entry.contentRect.width;
      if (changed) build();
    });

    const start = () => {
      if (controller.signal.aborted) return;
      build();
      if (!portrait) return;
      observer.observe(img.parentElement!);
      // A bigger window can load a sharper file
      img.addEventListener("load", build, opts);
      hero.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "touch" && portrait?.moveWand(e.clientX, e.clientY)) wake();
      }, opts);
      hero.addEventListener("pointerleave", () => { portrait?.dropWand(); wake(); }, opts);
      // A tap or click, never a scroll
      hero.addEventListener("click", (e) => {
        if (portrait?.burst(e.clientX, e.clientY)) wake();
      }, opts);
    };
    // If the image can't be decoded, the plain one simply stays
    img.decode().then(start, () => {});

    return () => {
      controller.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
      delete canvas.dataset.live;
    };
  }, []);

  return (
    <div className="hero-image">
      <canvas ref={canvasRef} className="hero-image-canvas" aria-hidden="true" />
      <div className="hero-image-placeholder">
        <Image
          ref={imgRef}
          src="/asciinator_20Aug_001.png"
          alt="Anusri Karmokar"
          fill
          sizes="(max-width: 768px) 100vw, 45vw"
          className="hero-image-img"
          draggable={false}
          preload
        />
      </div>
    </div>
  );
}
