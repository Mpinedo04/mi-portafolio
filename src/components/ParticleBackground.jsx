'use client';

import { useEffect, useRef } from 'react';
import styles from './ParticleBackground.module.css';

const INTERACTIVE = 'a, button, input, textarea, select, label, summary, [role="button"], [data-terminal-window], .fx-packet';

/*
 * Fondo: cuadrícula, red de nodos y partículas que reaccionan al puntero.
 * Por la red viajan paquetes de datos y un clic en una zona vacía (o la orden ping de la terminal)
 * lanza un sonar que ilumina los nodos al pasar.
 * Se pausa automáticamente cuando la pestaña está oculta y usa dt real para mantener la misma
 * velocidad en pantallas de 60 Hz, 120 Hz o 144 Hz.
 */
export default function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!context) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: window.innerWidth * 0.62, y: window.innerHeight * 0.38, oldX: 0, oldY: 0, speed: 0, active: false };
    let width = 0;
    let height = 0;
    let ratio = 1;
    let particles = [];
    let nodes = [];
    let edges = [];
    let packets = [];
    let sonars = [];
    let nextPacket = 0;
    let frameId = 0;
    let lastTime = performance.now();
    let radarAngle = 0;

    const resize = () => {
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const particleCount = width < 720 ? 44 : 92;
      const nodeCount = width < 720 ? 16 : 28;
      particles = Array.from({ length: particleCount }, () => {
        const x = Math.random() * width;
        const y = Math.random() * height;
        return { homeX: x, homeY: y, x, y, vx: 0, vy: 0, size: Math.random() * 1.2 + 0.45 };
      });
      nodes = Array.from({ length: nodeCount }, (_, index) => {
        const column = index % 7;
        const row = Math.floor(index / 7);
        return {
          x: (column + 0.6 + Math.random() * 0.6) * (width / 7),
          y: (row + 0.7 + Math.random() * 0.5) * (height / Math.ceil(nodeCount / 7)),
          flash: 0,
        };
      });
      edges = [];
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          if (Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y) < 215) {
            edges.push([nodes[i], nodes[j]]);
          }
        }
      }
      packets = [];
      if (reduceMotion) draw(performance.now());
    };

    const drawGrid = () => {
      const gap = 60;
      context.lineWidth = 1;
      for (let x = 0; x <= width + gap; x += gap) {
        const distance = Math.abs(pointer.x - x);
        const alpha = 0.045 + Math.max(0, 1 - distance / 170) * 0.06;
        context.strokeStyle = `rgba(204, 214, 246, ${alpha})`;
        context.beginPath(); context.moveTo(x, 0); context.lineTo(x, height); context.stroke();
      }
      for (let y = 0; y <= height + gap; y += gap) {
        const distance = Math.abs(pointer.y - y);
        const alpha = 0.045 + Math.max(0, 1 - distance / 170) * 0.06;
        context.strokeStyle = `rgba(204, 214, 246, ${alpha})`;
        context.beginPath(); context.moveTo(0, y); context.lineTo(width, y); context.stroke();
      }
      // Solo se evalúan las intersecciones cercanas al puntero en lugar de toda la pantalla.
      const radius = 185;
      const startX = Math.max(0, Math.floor((pointer.x - radius) / gap) * gap);
      const endX = Math.min(width + gap, Math.ceil((pointer.x + radius) / gap) * gap);
      const startY = Math.max(0, Math.floor((pointer.y - radius) / gap) * gap);
      const endY = Math.min(height + gap, Math.ceil((pointer.y + radius) / gap) * gap);
      for (let x = startX; x <= endX; x += gap) {
        for (let y = startY; y <= endY; y += gap) {
          const distance = Math.hypot(pointer.x - x, pointer.y - y);
          const glow = Math.max(0, 1 - distance / radius);
          if (glow <= 0.03) continue;
          context.fillStyle = `rgba(201, 168, 106, ${0.08 + glow * 0.42})`;
          context.beginPath(); context.arc(x, y, 1.2 + glow * 2.4, 0, Math.PI * 2); context.fill();
        }
      }
    };

    const drawNetwork = (now) => {
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        const flash = Math.max(0, (a.flash - now) / 600);
        const glow = Math.min(1, Math.max(0, 1 - Math.hypot(pointer.x - a.x, pointer.y - a.y) / 260) + flash);
        context.fillStyle = `rgba(201, 168, 106, ${0.09 + glow * 0.38})`;
        context.beginPath(); context.arc(a.x, a.y, 1.5 + glow * 1.2, 0, Math.PI * 2); context.fill();
      }
      for (let i = 0; i < edges.length; i += 1) {
        const [a, b] = edges[i];
        const midpointDistance = Math.hypot(pointer.x - (a.x + b.x) / 2, pointer.y - (a.y + b.y) / 2);
        const strength = Math.max(0, 1 - midpointDistance / 250);
        if (strength <= 0.03) continue;
        context.strokeStyle = `rgba(201, 168, 106, ${strength * 0.18})`;
        context.beginPath(); context.moveTo(a.x, a.y); context.lineTo(b.x, b.y); context.stroke();
      }
    };

    const drawParticles = (dt) => {
      const stepScale = dt * 60;
      const damp = 0.9 ** stepScale;
      particles.forEach((particle) => {
        const dx = particle.x - pointer.x;
        const dy = particle.y - pointer.y;
        const distance = Math.max(Math.hypot(dx, dy), 1);
        if (!reduceMotion && distance < 145) {
          const force = (1 - distance / 145) * 0.42 * stepScale;
          particle.vx += (dx / distance) * force;
          particle.vy += (dy / distance) * force;
        }
        if (!reduceMotion) {
          particle.vx += (particle.homeX - particle.x) * 0.006 * stepScale;
          particle.vy += (particle.homeY - particle.y) * 0.006 * stepScale;
          particle.vx *= damp;
          particle.vy *= damp;
          particle.x += particle.vx * stepScale;
          particle.y += particle.vy * stepScale;
        }
        const pulse = Math.max(0, 1 - distance / 180);
        context.fillStyle = `rgba(204, 214, 246, ${0.12 + pulse * 0.3})`;
        context.beginPath(); context.arc(particle.x, particle.y, particle.size + pulse * 0.7, 0, Math.PI * 2); context.fill();
      });
    };

    const drawRadar = (dt) => {
      if (!pointer.active || reduceMotion) return;
      radarAngle += 1.5 * dt;
      const radius = 185;
      const gradient = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, radius);
      gradient.addColorStop(0, 'rgba(201, 168, 106, 0.055)');
      gradient.addColorStop(0.58, 'rgba(201, 168, 106, 0.018)');
      gradient.addColorStop(1, 'rgba(201, 168, 106, 0)');
      context.fillStyle = gradient;
      context.beginPath(); context.arc(pointer.x, pointer.y, radius, 0, Math.PI * 2); context.fill();
      context.strokeStyle = 'rgba(201, 168, 106, 0.22)';
      context.beginPath(); context.moveTo(pointer.x, pointer.y); context.lineTo(pointer.x + Math.cos(radarAngle) * radius, pointer.y + Math.sin(radarAngle) * radius); context.stroke();
    };

    // Paquetes que viajan por las conexiones de la red, con una pequeña estela.
    const drawPackets = (now, dt) => {
      if (reduceMotion || !edges.length) return;
      if (now > nextPacket && packets.length < (width < 720 ? 4 : 9)) {
        const [from, to] = edges[Math.floor(Math.random() * edges.length)];
        const forward = Math.random() < 0.5;
        packets.push({ a: forward ? from : to, b: forward ? to : from, t: 0, speed: 0.35 + Math.random() * 0.45, sage: Math.random() < 0.25 });
        nextPacket = now + 260 + Math.random() * 520;
      }
      packets = packets.filter((packet) => {
        packet.t += packet.speed * dt;
        if (packet.t >= 1) { packet.b.flash = now + 380; return false; }
        const x = packet.a.x + (packet.b.x - packet.a.x) * packet.t;
        const y = packet.a.y + (packet.b.y - packet.a.y) * packet.t;
        const tail = Math.max(0, packet.t - 0.12);
        const tx = packet.a.x + (packet.b.x - packet.a.x) * tail;
        const ty = packet.a.y + (packet.b.y - packet.a.y) * tail;
        const near = Math.max(0, 1 - Math.hypot(pointer.x - x, pointer.y - y) / 300);
        const color = packet.sage ? '133, 189, 161' : '226, 200, 147';
        const gradient = context.createLinearGradient(tx, ty, x, y);
        gradient.addColorStop(0, `rgba(${color}, 0)`);
        gradient.addColorStop(1, `rgba(${color}, ${0.32 + near * 0.4})`);
        context.strokeStyle = gradient;
        context.lineWidth = 1.4;
        context.beginPath(); context.moveTo(tx, ty); context.lineTo(x, y); context.stroke();
        context.fillStyle = `rgba(${color}, ${0.55 + near * 0.4})`;
        context.beginPath(); context.arc(x, y, 1.7, 0, Math.PI * 2); context.fill();
        context.lineWidth = 1;
        return true;
      });
    };

    // Ondas de sonar: un anillo que crece y enciende los nodos por los que pasa.
    const drawSonars = (now) => {
      sonars = sonars.filter((sonar) => {
        const progress = (now - sonar.start) / 1300;
        if (progress >= 1) return false;
        const radius = 20 + progress * 360;
        const alpha = (1 - progress) ** 1.6;
        context.strokeStyle = `rgba(226, 200, 147, ${alpha * 0.55})`;
        context.lineWidth = 1.5;
        context.beginPath(); context.arc(sonar.x, sonar.y, radius, 0, Math.PI * 2); context.stroke();
        context.strokeStyle = `rgba(133, 189, 161, ${alpha * 0.25})`;
        context.beginPath(); context.arc(sonar.x, sonar.y, radius * 0.72, 0, Math.PI * 2); context.stroke();
        context.lineWidth = 1;
        nodes.forEach((node) => {
          if (Math.abs(Math.hypot(node.x - sonar.x, node.y - sonar.y) - radius) < 14) node.flash = now + 600;
        });
        particles.forEach((particle) => {
          const dx = particle.x - sonar.x;
          const dy = particle.y - sonar.y;
          const distance = Math.hypot(dx, dy) || 1;
          if (Math.abs(distance - radius) < 10) { particle.vx += (dx / distance) * 1.6; particle.vy += (dy / distance) * 1.6; }
        });
        return true;
      });
    };

    const drawGlitch = () => {
      if (pointer.speed < 28 || reduceMotion) return;
      const strips = Math.min(7, Math.floor(pointer.speed / 12));
      for (let index = 0; index < strips; index += 1) {
        context.fillStyle = `rgba(201, 168, 106, ${Math.min(0.22, pointer.speed / 420)})`;
        context.fillRect(pointer.x + (Math.random() - 0.5) * 120, pointer.y + (Math.random() - 0.5) * 92, 18 + Math.random() * 64, 1);
      }
    };

    function draw(now = performance.now()) {
      frameId = 0;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      context.clearRect(0, 0, width, height);
      drawGrid();
      drawNetwork(now);
      drawPackets(now, dt);
      drawSonars(now);
      drawParticles(dt);
      drawRadar(dt);
      drawGlitch();
      pointer.speed *= 0.88 ** (dt * 60);
      if (!reduceMotion && !document.hidden) frameId = window.requestAnimationFrame(draw);
    }

    const startLoop = () => {
      if (reduceMotion || frameId || document.hidden) return;
      lastTime = performance.now();
      frameId = window.requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      } else {
        startLoop();
      }
    };

    const onPointerMove = (event) => {
      pointer.active = true;
      pointer.oldX = pointer.x; pointer.oldY = pointer.y;
      pointer.x = event.clientX; pointer.y = event.clientY;
      pointer.speed = Math.hypot(pointer.x - pointer.oldX, pointer.y - pointer.oldY);
    };
    const onPointerLeave = () => { pointer.active = false; };
    const ping = (x, y) => {
      if (reduceMotion) return;
      sonars.push({ x, y, start: performance.now() });
      if (sonars.length > 4) sonars.shift();
    };
    const onPointerDown = (event) => {
      if (event.button !== 0 || event.target.closest?.(INTERACTIVE) || window.getSelection?.()?.toString()) return;
      ping(event.clientX, event.clientY);
    };
    const onPing = (event) => { if (event.detail) ping(event.detail.x, event.detail.y); };

    resize();
    startLoop();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('portfolio:ping', onPing);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('portfolio:ping', onPing);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} id="cyber-bg" className={styles.canvas} aria-hidden="true" data-no-print/>;
}
