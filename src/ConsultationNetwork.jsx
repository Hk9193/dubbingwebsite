import { useEffect, useRef } from "react";

export default function ConsultationNetwork() {
  const canvas = useRef(null);

  useEffect(() => {
    const surface = canvas.current;
    const context = surface.getContext("2d");
    if (!context) return;

    const section = surface.parentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0, active: false };
    let width = 0;
    let height = 0;
    let scale = 1;
    let nodes = [];
    let links = [];
    let frame = 0;

    function draw() {
      frame = 0;
      context.clearRect(0, 0, width, height);
      const radius = Math.min(215, width * 0.37);
      let moving = false;

      for (const node of nodes) {
        const dx = node.x - pointer.x;
        const dy = node.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const influence = pointer.active && !reducedMotion.matches
          ? Math.max(0, 1 - distance / radius) ** 2
          : 0;
        const angle = Math.atan2(dy, dx) + 0.48;
        const x = node.x + Math.cos(angle) * influence * 51 * scale;
        const y = node.y + Math.sin(angle) * influence * 51 * scale;
        node.drawX += (x - node.drawX) * 0.19;
        node.drawY += (y - node.drawY) * 0.19;
        node.light += (influence - node.light) * 0.18;
        const settled = Math.abs(node.drawX - x) + Math.abs(node.drawY - y) < 0.12
          && Math.abs(node.light - influence) < 0.004;
        if (settled) {
          node.drawX = x;
          node.drawY = y;
          node.light = influence;
        }
        moving ||= !settled;
      }

      for (const { first, second, opacity } of links) {
        context.beginPath();
        context.moveTo(first.drawX, first.drawY);
        context.lineTo(second.drawX, second.drawY);
        context.strokeStyle = `rgba(255, 107, 49, ${opacity + Math.max(first.light, second.light) * 0.57})`;
        context.stroke();
      }

      for (const node of nodes) {
        context.beginPath();
        context.arc(node.drawX, node.drawY, (node.size + node.light * 2.6) * scale, 0, Math.PI * 2);
        context.fillStyle = `rgba(255, 143, 80, ${Math.min(1, node.opacity + node.light * 0.72)})`;
        context.fill();
      }

      if (moving) scheduleDraw();
    }

    function scheduleDraw() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function layout() {
      width = surface.clientWidth;
      height = surface.clientHeight;
      if (!width || !height) return;

      scale = Math.min(1, 0.68 + width / 3200);
      const density = Math.min(window.devicePixelRatio || 1, 2);
      surface.width = Math.round(width * density);
      surface.height = Math.round(height * density);
      context.setTransform(density, 0, 0, density, 0, 0);
      context.lineWidth = scale;

      const columns = Math.max(5, Math.ceil(width / 86));
      const rows = Math.max(4, Math.ceil(height / 67));
      const gapX = width / columns;
      const gapY = height / rows;
      nodes = Array.from({ length: columns * rows }, (_, index) => {
        const column = index % columns;
        const row = Math.floor(index / columns);
        const x = (column + 0.5 + Math.sin(index * 7.13) * 0.41) * gapX;
        const y = (row + 0.5 + Math.cos(index * 4.24) * 0.38) * gapY;
        const center = 1 - Math.min(1, Math.hypot((x / width - 0.5) * 3.25, (y / height - 0.5) * 4.1));
        return {
          x, y, drawX: x, drawY: y, light: 0,
          size: index % 9 === 0 ? 2.7 : 1.4 + (index % 4) * 0.24,
          opacity: (index % 9 === 0 ? 0.69 : 0.45) * (1 - center * 0.82),
        };
      });

      const reach = Math.hypot(gapX, gapY) * 1.28;
      links = [];
      nodes.forEach((first, index) => {
        for (let i = index + 1; i < nodes.length; i++) {
          const second = nodes[i];
          const distance = Math.hypot(first.x - second.x, first.y - second.y);
          if (distance >= reach) continue;
          links.push({
            first,
            second,
            opacity: (1 - distance / reach) * (first.opacity + second.opacity) * 0.43,
          });
        }
      });
      scheduleDraw();
    }

    function move(event) {
      if (event.pointerType === "touch" || reducedMotion.matches) return;
      const bounds = surface.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      pointer.active = true;
      scheduleDraw();
    }

    function reset() {
      pointer.active = false;
      scheduleDraw();
    }

    const resize = new ResizeObserver(layout);
    resize.observe(surface);
    section.addEventListener("pointermove", move);
    section.addEventListener("pointerleave", reset);
    reducedMotion.addEventListener("change", reset);

    return () => {
      resize.disconnect();
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", reset);
      reducedMotion.removeEventListener("change", reset);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvas} className="consultation-network" aria-hidden="true" />;
}
