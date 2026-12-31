import { useEffect, useRef } from 'react';

type P = { x: number; y: number; vx: number; vy: number; life: number; color: string; size: number; flat: boolean };
const colors = ['#e8c37a', '#f4f1ff', '#c9d1e0', '#e87f9a', '#8fb4ff'];
export const celebrate = () => window.dispatchEvent(new Event('celebrate'));

const Fireworks = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    let parts: P[] = [];
    let frame = 0;
    const timers: number[] = [];
    const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      parts = parts.filter(p => (p.life -= 0.012) > 0);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy; p.vx *= 0.98; p.vy = p.vy * 0.98 + 0.05;
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.flat ? p.size * 2.5 * Math.abs(Math.sin(p.life * 20)) : p.size);
      }
      frame = parts.length ? requestAnimationFrame(tick) : 0;
    };
    const burst = () => {
      const x = canvas.width * (0.15 + Math.random() * 0.7);
      const y = canvas.height * (0.15 + Math.random() * 0.4);
      const color = colors[Math.floor(Math.random() * colors.length)];
      const power = 3 + Math.random() * 4;
      for (let i = 0; i < 80; i++) {
        const a = Math.random() * Math.PI * 2, v = Math.random() * power;
        const flat = i % 8 === 0;
        parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, color: flat ? colors[i % 5] : color, size: flat ? 5 : 2.5, flat });
      }
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const show = () => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      timers.forEach(clearTimeout);
      timers.length = 0;
      for (let i = 0; i < 7; i++) timers.push(window.setTimeout(burst, i * 350));
    };
    resize();
    addEventListener('resize', resize);
    addEventListener('celebrate', show);
    return () => {
      removeEventListener('resize', resize);
      removeEventListener('celebrate', show);
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="fireworks" />;
};
export default Fireworks;
