import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: [number, number, number];
  pulseOffset: number;
}

interface Comet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  alpha: number;
  width: number;
  color: [number, number, number];
  life: number;
  maxLife: number;
}

const PALETTE: [number, number, number][] = [
  [99, 102, 241],   // indigo
  [139, 92, 246],   // violet
  [34, 211, 238],   // cyan
  [168, 85, 247],   // purple
  [96, 165, 250],   // blue
];

function randColor(): [number, number, number] {
  return PALETTE[Math.floor(Math.random() * PALETTE.length)];
}

function dist(a: Particle, b: Particle): number {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
}

export function AnimatedCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;

    let animId: number;
    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    const COUNT = Math.min(Math.floor((W * H) / 18000), 70);
    const MAX_DIST = 160;
    const COMET_INTERVAL = 2800;

    // Build particles
    const particles: Particle[] = Array.from({ length: COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: 1.5 + Math.random() * 2,
      alpha: 0.3 + Math.random() * 0.5,
      color: randColor(),
      pulseOffset: Math.random() * Math.PI * 2,
    }));

    const comets: Comet[] = [];

    function spawnComet() {
      const fromLeft = Math.random() > 0.5;
      const angle = fromLeft
        ? (-Math.PI / 6) + (Math.random() * Math.PI) / 8
        : (Math.PI + Math.PI / 6) - (Math.random() * Math.PI) / 8;
      const speed = 6 + Math.random() * 5;
      comets.push({
        x: fromLeft ? -60 : W + 60,
        y: Math.random() * H * 0.7,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed + Math.random() * 1.5,
        len: 80 + Math.random() * 120,
        alpha: 0.9,
        width: 1.5 + Math.random() * 1.5,
        color: randColor(),
        life: 0,
        maxLife: 90 + Math.random() * 60,
      });
    }

    let lastComet = 0;
    let time = 0;

    function draw(ts: number) {
      animId = requestAnimationFrame(draw);
      time = ts * 0.001;

      ctx.clearRect(0, 0, W, H);

      // Spawn comets on interval
      if (ts - lastComet > COMET_INTERVAL) {
        spawnComet();
        lastComet = ts;
        // Occasionally spawn a second one slightly later
        if (Math.random() > 0.6) {
          setTimeout(spawnComet, 400 + Math.random() * 600);
        }
      }

      // Draw connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const d = dist(particles[i], particles[j]);
          if (d < MAX_DIST) {
            const fade = 1 - d / MAX_DIST;
            const [r, g, b] = particles[i].color;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(${r},${g},${b},${fade * 0.18})`;
            ctx.lineWidth = fade * 1.2;
            ctx.stroke();
          }
        }
      }

      // Draw & update particles
      for (const p of particles) {
        const pulse = Math.sin(time * 1.4 + p.pulseOffset) * 0.25;
        const a = Math.max(0.1, Math.min(1, p.alpha + pulse));
        const [r, g, b] = p.color;

        // Glow halo
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 4);
        grad.addColorStop(0, `rgba(${r},${g},${b},${a * 0.5})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 4, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
        ctx.fill();

        // Move
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10;
        if (p.y > H + 10) p.y = -10;
      }

      // Draw & update comets
      for (let i = comets.length - 1; i >= 0; i--) {
        const c = comets[i];
        c.life++;

        const progress = c.life / c.maxLife;
        // Fade in then out
        const fade = progress < 0.15
          ? progress / 0.15
          : progress > 0.75
          ? 1 - (progress - 0.75) / 0.25
          : 1;
        const alpha = c.alpha * fade;

        const [r, g, b] = c.color;

        // Tail gradient
        const tailX = c.x - c.vx * (c.len / Math.sqrt(c.vx ** 2 + c.vy ** 2));
        const tailY = c.y - c.vy * (c.len / Math.sqrt(c.vx ** 2 + c.vy ** 2));

        const grad = ctx.createLinearGradient(tailX, tailY, c.x, c.y);
        grad.addColorStop(0, `rgba(${r},${g},${b},0)`);
        grad.addColorStop(0.7, `rgba(${r},${g},${b},${alpha * 0.3})`);
        grad.addColorStop(1, `rgba(255,255,255,${alpha})`);

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(c.x, c.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = c.width;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Head glow
        const headGrad = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, 8);
        headGrad.addColorStop(0, `rgba(255,255,255,${alpha})`);
        headGrad.addColorStop(0.4, `rgba(${r},${g},${b},${alpha * 0.6})`);
        headGrad.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.beginPath();
        ctx.arc(c.x, c.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = headGrad;
        ctx.fill();

        // Move
        c.x += c.vx;
        c.y += c.vy;

        if (c.life >= c.maxLife || c.x < -200 || c.x > W + 200 || c.y > H + 200) {
          comets.splice(i, 1);
        }
      }
    }

    animId = requestAnimationFrame(draw);

    const onResize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
