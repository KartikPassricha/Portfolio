import { useEffect, useRef } from 'react';
import { useState } from 'react';

const NODES = [
  { id: 'agent', label: 'AGENT', role: 'Orchestration & planning', x: 0.5, y: 0.48, radius: 13, group: 'core' },
  { id: 'rag', label: 'RAG', role: 'MiniLM + BM25 + rerank', x: 0.25, y: 0.29, radius: 9.5, group: 'primary' },
  { id: 'llm', label: 'LLM', role: 'Reasoning & generation', x: 0.75, y: 0.27, radius: 10, group: 'secondary' },
  { id: 'ml', label: 'ML', role: '7-day peak forecasting', x: 0.22, y: 0.66, radius: 9, group: 'primary' },
  { id: 'nlp', label: 'NLP', role: 'DistilBERT classification', x: 0.77, y: 0.67, radius: 9, group: 'secondary' },
  { id: 'data', label: 'DATA', role: 'CPCB & historical feeds', x: 0.5, y: 0.16, radius: 7.5, group: 'primary' },
  { id: 'api', label: 'API', role: 'FastAPI inference layer', x: 0.5, y: 0.81, radius: 8, group: 'secondary' },
  { id: 'embed', label: 'VEC', role: 'Dense vector embeddings', x: 0.14, y: 0.46, radius: 6.5, group: 'primary' },
  { id: 'eval', label: 'EVAL', role: 'Precision · Recall · F1', x: 0.86, y: 0.47, radius: 6.5, group: 'secondary' },
];

const EDGES = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6],
  [1, 5], [2, 5], [1, 7], [3, 7], [2, 8], [4, 8],
  [3, 6], [4, 6], [1, 2], [3, 1], [4, 2],
];

const PACKETS = EDGES.slice(0, 10).map((edge, idx) => ({
  edgeIndex: idx,
  progress: (idx * 0.19) % 1,
  speed: 0.0022 + (idx % 4) * 0.00055,
  reverse: idx % 2 === 1,
}));

export function NeuralCanvas({ theme, reducedMotion }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -999, y: -999, active: false });
  const hoveredRef = useRef(null);
  const [hoveredNode, setHoveredNode] = useState(NODES[0]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const isLight = theme === 'light';
    const colors = isLight
      ? {
          primary: '2, 132, 199',
          secondary: '109, 40, 217',
          text: '#0F172A',
          muted: 'rgba(15, 23, 42, 0.46)',
          ring: 'rgba(15, 23, 42, 0.07)',
          edge: 'rgba(15, 23, 42, 0.12)',
          coreBg: '#FFFFFF',
        }
      : {
          primary: '56, 189, 248',
          secondary: '139, 92, 246',
          text: '#F5F7FA',
          muted: 'rgba(156, 163, 175, 0.72)',
          ring: 'rgba(245, 247, 250, 0.06)',
          edge: 'rgba(148, 163, 184, 0.18)',
          coreBg: '#0B101B',
        };

    let width = 0;
    let height = 0;
    let rafId = null;
    let inView = true;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const getPositions = (t) =>
      NODES.map((n, i) => {
        const wobbleX = reducedMotion ? 0 : Math.sin(t * 0.0008 + i * 1.7) * 5.5;
        const wobbleY = reducedMotion ? 0 : Math.cos(t * 0.00095 + i * 2.1) * 5.5;
        let px = n.x * width + wobbleX;
        let py = n.y * height + wobbleY;

        if (!reducedMotion && pointerRef.current.active) {
          const dx = pointerRef.current.x - px;
          const dy = pointerRef.current.y - py;
          const dist = Math.hypot(dx, dy);
          if (dist < 130 && dist > 1) {
            const pull = ((130 - dist) / 130) * 9;
            px += (dx / dist) * pull;
            py += (dy / dist) * pull;
          }
        }
        return { ...n, px, py };
      });

    const drawFrame = (t) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.48;
      const minDim = Math.min(width, height);

      // Soft central ambient glow
      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, minDim * 0.46);
      glow.addColorStop(0, `rgba(${colors.primary}, ${isLight ? 0.1 : 0.14})`);
      glow.addColorStop(0.55, `rgba(${colors.secondary}, ${isLight ? 0.05 : 0.08})`);
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, minDim * 0.46, 0, Math.PI * 2);
      ctx.fill();

      // Delicate orbital rings
      [0.24, 0.36, 0.44].forEach((scale, idx) => {
        ctx.save();
        ctx.strokeStyle = colors.ring;
        ctx.lineWidth = 1;
        if (idx === 1) ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.ellipse(
          cx,
          cy,
          minDim * scale,
          minDim * scale * (idx === 2 ? 0.88 : 1),
          (idx === 2 ? 0.18 : 0) + (reducedMotion ? 0 : t * 0.00004 * (idx % 2 === 0 ? 1 : -1)),
          0,
          Math.PI * 2
        );
        ctx.stroke();
        ctx.restore();
      });

      const pos = getPositions(t);
      const activeIdx = hoveredRef.current;

      // Edges
      EDGES.forEach(([a, b]) => {
        const na = pos[a];
        const nb = pos[b];
        const isHighlighted = activeIdx === a || activeIdx === b;
        ctx.beginPath();
        ctx.moveTo(na.px, na.py);
        ctx.lineTo(nb.px, nb.py);
        ctx.strokeStyle = isHighlighted
          ? `rgba(${na.group === 'secondary' ? colors.secondary : colors.primary}, 0.58)`
          : colors.edge;
        ctx.lineWidth = isHighlighted ? 1.5 : 1;
        ctx.stroke();
      });

      // Travelling signal packets
      if (!reducedMotion) {
        PACKETS.forEach((p) => {
          const [a, b] = EDGES[p.edgeIndex];
          const na = pos[a];
          const nb = pos[b];
          const ratio = p.reverse ? 1 - p.progress : p.progress;
          const x = na.px + (nb.px - na.px) * ratio;
          const y = na.py + (nb.py - na.py) * ratio;
          const rgb = na.group === 'secondary' ? colors.secondary : colors.primary;

          ctx.beginPath();
          ctx.arc(x, y, 2.3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, 0.95)`;
          ctx.shadowColor = `rgba(${rgb}, 0.8)`;
          ctx.shadowBlur = 8;
          ctx.fill();
          ctx.shadowBlur = 0;

          p.progress = (p.progress + p.speed) % 1;
        });
      }

      // Nodes
      pos.forEach((n, idx) => {
        const rgb = n.group === 'secondary' ? colors.secondary : colors.primary;
        const isHovered = activeIdx === idx;
        const isCore = n.group === 'core';
        const r = n.radius + (isHovered ? 3 : 0);

        // Outer halo
        if (isCore || isHovered) {
          ctx.beginPath();
          ctx.arc(n.px, n.py, r + 9, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${isHovered ? 0.18 : 0.12})`;
          ctx.fill();
        }

        // Core circle
        ctx.beginPath();
        ctx.arc(n.px, n.py, r, 0, Math.PI * 2);
        ctx.fillStyle = colors.coreBg;
        ctx.fill();
        ctx.lineWidth = isCore || isHovered ? 2 : 1.4;
        ctx.strokeStyle = `rgba(${rgb}, ${isCore || isHovered ? 0.98 : 0.72})`;
        ctx.stroke();

        // Inner dot
        ctx.beginPath();
        ctx.arc(n.px, n.py, isCore ? 4.2 : 2.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, 1)`;
        ctx.fill();

        // Mono label with subtle backing pill so orbital lines never obscure text
        const labelFont = `600 ${isCore ? 10.5 : 9.5}px "JetBrains Mono", ui-monospace, monospace`;
        ctx.font = labelFont;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const labelY = n.py + r + 12;
        const textW = ctx.measureText(n.label).width;
        const pillW = textW + 10;
        const pillH = 15;
        ctx.fillStyle = isLight ? 'rgba(255, 255, 255, 0.9)' : 'rgba(8, 11, 18, 0.84)';
        ctx.beginPath();
        ctx.roundRect(n.px - pillW / 2, labelY - pillH / 2, pillW, pillH, 4);
        ctx.fill();
        ctx.fillStyle = isHovered || isCore ? colors.text : colors.muted;
        ctx.fillText(n.label, n.px, labelY + 0.5);
      });
    };

    const tick = () => {
      if (!inView) {
        rafId = null;
        return;
      }
      time += 16.6;
      drawFrame(time);
      rafId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (reducedMotion) {
        drawFrame(0);
        return;
      }
      if (!rafId && inView) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      pointerRef.current = { x: mx, y: my, active: true };

      const pos = getPositions(time);
      let found = null;
      let best = 30;
      pos.forEach((n, idx) => {
        const d = Math.hypot(mx - n.px, my - n.py);
        if (d < best) {
          best = d;
          found = idx;
        }
      });

      if (hoveredRef.current !== found) {
        hoveredRef.current = found;
        setHoveredNode(found !== null ? NODES[found] : NODES[0]);
      }
      if (reducedMotion) drawFrame(0);
    };

    const handleLeave = () => {
      pointerRef.current.active = false;
      hoveredRef.current = null;
      setHoveredNode(NODES[0]);
      if (reducedMotion) drawFrame(0);
    };

    const ro = new ResizeObserver(() => {
      resize();
      drawFrame(time);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) start();
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    resize();
    drawFrame(0);
    start();

    canvas.addEventListener('pointermove', handleMove);
    canvas.addEventListener('pointerleave', handleLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', handleMove);
      canvas.removeEventListener('pointerleave', handleLeave);
    };
  }, [theme, reducedMotion]);

  return (
    <div className="neural-panel" aria-label="Interactive Agentic AI system topology">
      <div className="neural-panel__header">
        <div className="neural-panel__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span>agentic_topology.sys</span>
      </div>

      <div className="neural-panel__canvas-wrap">
        <canvas ref={canvasRef} className="neural-panel__canvas" />
      </div>

      <div className="neural-panel__footer">
        <span className="neural-panel__node-info">
          <span className="neural-panel__live-dot" aria-hidden="true" />
          <strong>{hoveredNode.label}</strong>
          <span aria-hidden="true">→</span>
          <span className="neural-panel__node-role">{hoveredNode.role}</span>
        </span>
        <span className="neural-panel__mode">
          {reducedMotion ? 'Static view' : 'Interactive'}
        </span>
      </div>
    </div>
  );
}
