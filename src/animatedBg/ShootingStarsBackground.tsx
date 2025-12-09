import { useEffect, useRef } from "react";

type Props = {
  starCount?: number;
  shootingChance?: number;
  maxShooting?: number;
  color?: string;
};

type Star = {
  x: number;
  y: number;
  r: number;
  alpha: number;
  twinkleSpeed: number;
};

type Shooting = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  maxLife: number;
  alpha: number;
};

export default function ShootingStarsBackground({
  starCount = 140,
  shootingChance = 0.02,
  maxShooting = 2,
  color = "#ffffff",
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | any>(null);
  const rafRef = useRef<number | null>(null);
  const starsRef = useRef<Star[]>([]);
  const shootsRef = useRef<Shooting[]>([]);
  const lastTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return; // 🔒 guard

    const ctx = canvas.getContext("2d");
    if (!ctx) return; // 🔒 guard

    let dpr = window.devicePixelRatio || 1;

    function rand(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    function initStars() {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      const arr: Star[] = [];

      for (let i = 0; i < starCount; i++) {
        arr.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.4 + 0.2,
          alpha: Math.random() * 0.9 + 0.1,
          twinkleSpeed: Math.random() * 0.02 + 0.003,
        });
      }
      starsRef.current = arr;
    }

    function resize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      dpr = window.devicePixelRatio || 1;

      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStars();
    }

    function spawnShooting() {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;

      const fromLeft = Math.random() > 0.5;
      const startX = fromLeft ? rand(-0.2 * w, 0) : rand(w, w + 0.2 * w);
      const startY = rand(0.05 * h, 0.4 * h);
      const angle = fromLeft ? rand(0.2, 0.5) : rand(2.6, 3.1);
      const speed = rand(800, 1600) / 1000;
      const vx = Math.cos(angle) * speed;
      const vy = Math.sin(angle) * speed;

      shootsRef.current.push({
        x: startX,
        y: startY,
        vx,
        vy,
        len: rand(60, 180),
        life: 0,
        maxLife: rand(700, 1200),
        alpha: rand(0.6, 1),
      });

      if (shootsRef.current.length > maxShooting) shootsRef.current.shift();
    }

    function draw(timestamp: number) {
      // agar canvas/ctx kisi reason se null ho gaye (unmount etc) to stop
      if (!canvasRef.current) return;

      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const dt = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;

      const w = canvas.width / dpr;
      const h = canvas.height / dpr;

      ctx.clearRect(0, 0, w, h);

      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "rgba(6,10,20,1)");
      g.addColorStop(1, "rgba(2,4,10,1)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      for (const s of starsRef.current) {
        s.alpha += Math.sin(timestamp * s.twinkleSpeed + s.x) * 0.0025;
        if (s.alpha < 0.08) s.alpha = 0.08;
        if (s.alpha > 1) s.alpha = 1;

        ctx.beginPath();
        ctx.globalAlpha = s.alpha * 0.9;
        ctx.fillStyle = color;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (Math.random() < shootingChance * (dt / 16.67)) {
        spawnShooting();
      }

      ctx.lineWidth = 1.2;
      for (let i = shootsRef.current.length - 1; i >= 0; i--) {
        const sh = shootsRef.current[i];
        sh.life += dt;
        const progress = sh.life / sh.maxLife;

        if (sh.life >= sh.maxLife) {
          shootsRef.current.splice(i, 1);
          continue;
        }

        sh.x += sh.vx * dt;
        sh.y += sh.vy * dt;

        const tx = sh.x - sh.vx * (sh.len / 2);
        const ty = sh.y - sh.vy * (sh.len / 2);

        ctx.beginPath();
        ctx.globalAlpha = sh.alpha * (1 - progress);
        ctx.fillStyle = "#ffffff";
        ctx.arc(sh.x, sh.y, 1.6, 0, Math.PI * 2);
        ctx.fill();

        const grad = ctx.createLinearGradient(sh.x, sh.y, tx, ty);
        grad.addColorStop(0, `rgba(255,255,255,${0.95 * (1 - progress)})`);
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.max(0.6, 2 * (1 - progress));
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      rafRef.current = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [starCount, shootingChance, maxShooting, color]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0, // background visible above page root
        pointerEvents: "none",
        width: "100%",
        height: "100%",
      }}
      aria-hidden
    />
  );
}

// import { useEffect, useRef } from "react";

// type StarPreset = "calm" | "meteor" | "ultra" | "insane";

// type Props = {
//   preset?: StarPreset;
//   starCount?: number;
//   shootingChance?: number;
//   maxShooting?: number;
//   color?: string;
// };

// type Star = {
//   x: number;
//   y: number;
//   r: number;
//   alpha: number;
//   twinkleSpeed: number;
// };

// type Shooting = {
//   x: number;
//   y: number;
//   vx: number;
//   vy: number;
//   len: number;
//   life: number;
//   maxLife: number;
//   alpha: number;
// };

// export default function ShootingStarsBackground({
//   preset = "ultra",
//   starCount,
//   shootingChance,
//   maxShooting,
//   color,
// }: Props) {
//   const canvasRef = useRef<HTMLCanvasElement |any>(null);
//   const rafRef = useRef<number | null>(null);
//   const starsRef = useRef<Star[]>([]);
//   const shootsRef = useRef<Shooting[]>([]);
//   const lastTimeRef = useRef<number | null>(null);

//   // 🔥 preset config
//   const presetConfig: Record<StarPreset, Required<Omit<Props, "preset">>> = {
//     calm: {
//       starCount: 120,
//       shootingChance: 0.015,
//       maxShooting: 1,
//       color: "#ffffff",
//     },
//     meteor: {
//       starCount: 220,
//       shootingChance: 0.045,
//       maxShooting: 3,
//       color: "#d9d9ff",
//     },
//     ultra: {
//       starCount: 520,
//       shootingChance: 0.12,
//       maxShooting: 6,
//       color: "#ffffff",
//     },
//     insane: {
//       starCount: 800,
//       shootingChance: 0.15,
//       maxShooting: 8,
//       color: "#e8e8ff",
//     },
//   };

//   // final config = preset → props → fallback
//   const base = presetConfig[preset];

//   const effectiveStarCount = starCount ?? base.starCount ?? 140;
//   const effectiveShootingChance =
//     shootingChance ?? base.shootingChance ?? 0.02;
//   const effectiveMaxShooting = maxShooting ?? base.maxShooting ?? 2;
//   const effectiveColor = color ?? base.color ?? "#ffffff";

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;

//     const ctx = canvas.getContext("2d");
//     if (!ctx) return;

//     let dpr = window.devicePixelRatio || 1;

//     function rand(min: number, max: number) {
//       return Math.random() * (max - min) + min;
//     }

//     function initStars() {
//       const w = canvas.width / dpr;
//       const h = canvas.height / dpr;
//       const arr: Star[] = [];

//       for (let i = 0; i < effectiveStarCount; i++) {
//         arr.push({
//           x: Math.random() * w,
//           y: Math.random() * h,
//           r: Math.random() * 1.4 + 0.2,
//           alpha: Math.random() * 0.9 + 0.1,
//           twinkleSpeed: Math.random() * 0.02 + 0.003,
//         });
//       }
//       starsRef.current = arr;
//     }

//     function resize() {
//       const w = window.innerWidth;
//       const h = window.innerHeight;
//       dpr = window.devicePixelRatio || 1;

//       canvas.width = Math.floor(w * dpr);
//       canvas.height = Math.floor(h * dpr);
//       canvas.style.width = `${w}px`;
//       canvas.style.height = `${h}px`;

//       ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
//       initStars();
//     }

//     function spawnShooting() {
//       const w = canvas.width / dpr;
//       const h = canvas.height / dpr;

//       const fromLeft = Math.random() > 0.5;
//       const startX = fromLeft ? rand(-0.2 * w, 0) : rand(w, w + 0.2 * w);
//       const startY = rand(0.05 * h, 0.4 * h);
//       const angle = fromLeft ? rand(0.2, 0.5) : rand(2.6, 3.1);
//       const speed = rand(800, 1600) / 1000;
//       const vx = Math.cos(angle) * speed;
//       const vy = Math.sin(angle) * speed;

//       shootsRef.current.push({
//         x: startX,
//         y: startY,
//         vx,
//         vy,
//         len: rand(60, 180),
//         life: 0,
//         maxLife: rand(700, 1200),
//         alpha: rand(0.6, 1),
//       });

//       if (shootsRef.current.length > effectiveMaxShooting)
//         shootsRef.current.shift();
//     }

//     function draw(timestamp: number) {
//       if (!lastTimeRef.current) lastTimeRef.current = timestamp;
//       const dt = timestamp - lastTimeRef.current;
//       lastTimeRef.current = timestamp;

//       const w = canvas.width / dpr;
//       const h = canvas.height / dpr;

//       ctx.clearRect(0, 0, w, h);

//       const g = ctx.createLinearGradient(0, 0, 0, h);
//       g.addColorStop(0, "rgba(6,10,20,1)");
//       g.addColorStop(1, "rgba(2,4,10,1)");
//       ctx.fillStyle = g;
//       ctx.fillRect(0, 0, w, h);

//       // stars
//       for (const s of starsRef.current) {
//         s.alpha += Math.sin(timestamp * s.twinkleSpeed + s.x) * 0.0025;
//         if (s.alpha < 0.08) s.alpha = 0.08;
//         if (s.alpha > 1) s.alpha = 1;

//         ctx.beginPath();
//         ctx.globalAlpha = s.alpha * 0.9;
//         ctx.fillStyle = effectiveColor;
//         ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
//         ctx.fill();
//       }

//       // shooting spawn
//       if (Math.random() < effectiveShootingChance * (dt / 16.67)) {
//         spawnShooting();
//       }

//       // shooting stars
//       ctx.lineWidth = 1.2;
//       for (let i = shootsRef.current.length - 1; i >= 0; i--) {
//         const sh = shootsRef.current[i];
//         sh.life += dt;
//         const progress = sh.life / sh.maxLife;

//         if (sh.life >= sh.maxLife) {
//           shootsRef.current.splice(i, 1);
//           continue;
//         }

//         sh.x += sh.vx * dt;
//         sh.y += sh.vy * dt;

//         const tx = sh.x - sh.vx * (sh.len / 2);
//         const ty = sh.y - sh.vy * (sh.len / 2);

//         ctx.beginPath();
//         ctx.globalAlpha = sh.alpha * (1 - progress);
//         ctx.fillStyle = "#ffffff";
//         ctx.arc(sh.x, sh.y, 1.6, 0, Math.PI * 2);
//         ctx.fill();

//         const grad = ctx.createLinearGradient(sh.x, sh.y, tx, ty);
//         grad.addColorStop(0, `rgba(255,255,255,${0.95 * (1 - progress)})`);
//         grad.addColorStop(1, "rgba(255,255,255,0)");
//         ctx.strokeStyle = grad;
//         ctx.lineWidth = Math.max(0.6, 2 * (1 - progress));
//         ctx.beginPath();
//         ctx.moveTo(sh.x, sh.y);
//         ctx.lineTo(tx, ty);
//         ctx.stroke();
//       }

//       ctx.globalAlpha = 1;
//       rafRef.current = requestAnimationFrame(draw);
//     }

//     resize();
//     window.addEventListener("resize", resize);
//     rafRef.current = requestAnimationFrame(draw);

//     return () => {
//       window.removeEventListener("resize", resize);
//       if (rafRef.current) cancelAnimationFrame(rafRef.current);
//     };
//   }, [effectiveStarCount, effectiveShootingChance, effectiveMaxShooting, effectiveColor]);

//   return (
//     <canvas
//       ref={canvasRef}
//       style={{
//         position: "fixed",
//         inset: 0,
//         zIndex: 0,
//         pointerEvents: "none",
//         width: "100%",
//         height: "100%",
//       }}
//       aria-hidden
//     />
//   );
// }
