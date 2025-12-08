import  { useEffect, useRef } from "react";

type Props = {
  starCount?: number;        // number of static stars
  shootingChance?: number;   // chance per second that a shooting star is created (0-1)
  maxShooting?: number;      // max concurrent shooting stars
  color?: string;            // star color
};

type Star = { x: number; y: number; r: number; alpha: number; twinkleSpeed: number };
type Shooting = { x: number; y: number; vx: number; vy: number; len: number; life: number; maxLife: number; alpha: number };

export default function ShootingStarsBackground({
  starCount = 140,
  shootingChance = 0.02, // ~2% per frame cycle scaled to time
  maxShooting = 2,
  color = "#ffffff",
}: Props) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const starsRef = useRef<Star[]>([]);
  const shootsRef = useRef<Shooting[]>([]);
  const lastTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = ref.current!;
    if (!canvas) return;

    const ctx = canvas.getContext("2d")!;
    let dpr = window.devicePixelRatio || 1;

    function resize() {
      dpr = window.devicePixelRatio || 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStars();
    }

    function rand(min: number, max: number) { return Math.random() * (max - min) + min; }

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

    function spawnShooting() {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      // appear from random edge near top-left or top-right
      const fromLeft = Math.random() > 0.5;
      const startX = fromLeft ? rand(-0.2 * w, 0) : rand(w, w + 0.2 * w);
      const startY = rand(0.05 * h, 0.4 * h);
      const angle = fromLeft ? rand(0.2, 0.5) : rand(2.6, 3.1); // radians
      const speed = rand(800, 1600) / 1000; // px per ms
      const vx = Math.cos(angle) * speed;
      const vy = Math.sin(angle) * speed;
      shootsRef.current.push({
        x: startX,
        y: startY,
        vx,
        vy,
        len: rand(60, 180),
        life: 0,
        maxLife: rand(700, 1200), // ms
        alpha: rand(0.6, 1),
      });
      // limit concurrent
      if (shootsRef.current.length > maxShooting) shootsRef.current.shift();
    }

    function draw(timestamp: number) {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const dt = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;

      const w = canvas.width / dpr;
      const h = canvas.height / dpr;

      // fade background lightly to create trailing effect
      ctx.clearRect(0, 0, w, h);

      // draw subtle gradient background
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "rgba(6,10,20,1)");
      g.addColorStop(1, "rgba(2,4,10,1)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // draw stars
      for (const s of starsRef.current) {
        // twinkle
        s.alpha += Math.sin(timestamp * s.twinkleSpeed + s.x) * 0.0025;
        // clamp
        if (s.alpha < 0.08) s.alpha = 0.08;
        if (s.alpha > 1) s.alpha = 1;
        ctx.beginPath();
        ctx.globalAlpha = s.alpha * 0.9;
        ctx.fillStyle = color;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // occasionally spawn shooting star based on chance * dt
      if (Math.random() < shootingChance * (dt / 16.67)) {
        spawnShooting();
      }

      // draw shooting stars
      ctx.lineWidth = 1.2;
      for (let i = shootsRef.current.length - 1; i >= 0; i--) {
        const sh = shootsRef.current[i];
        sh.life += dt;
        const progress = sh.life / sh.maxLife;
        if (sh.life >= sh.maxLife) {
          shootsRef.current.splice(i, 1);
          continue;
        }
        // update position
        sh.x += sh.vx * dt;
        sh.y += sh.vy * dt;

        // tail
        const tx = sh.x - sh.vx * (sh.len / 2);
        const ty = sh.y - sh.vy * (sh.len / 2);

        // draw bright head
        ctx.beginPath();
        ctx.globalAlpha = sh.alpha * (1 - progress);
        ctx.fillStyle = "#ffffff";
        ctx.arc(sh.x, sh.y, 1.6, 0, Math.PI * 2);
        ctx.fill();

        // draw tail as gradient line
        const grad = ctx.createLinearGradient(sh.x, sh.y, tx, ty);
        grad.addColorStop(0, `rgba(255,255,255,${0.95 * (1 - progress)})`);
        grad.addColorStop(1, `rgba(255,255,255,0)`);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [starCount, shootingChance, maxShooting, color]);

  return (
    <canvas
      ref={ref}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -20,
        pointerEvents: "none",
        width: "100%",
        height: "100%",
      }}
      aria-hidden
    />
  );
}
