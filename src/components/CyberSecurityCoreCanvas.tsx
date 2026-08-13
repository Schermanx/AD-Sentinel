import React, { useEffect, useRef } from 'react';

export const CyberSecurityCoreCanvas: React.FC<{ isAlertMode?: boolean }> = ({ isAlertMode = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 400);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 400);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // 3D sphere point generation (Fibonacci sphere)
    const numPoints = 80;
    const points: { x: number; y: number; z: number; origX: number; origY: number; origZ: number }[] = [];
    const radius = Math.min(width, height) * 0.32;

    for (let i = 0; i < numPoints; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / numPoints);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      points.push({ x, y, z, origX: x, origY: y, origZ: z });
    }

    let angleX = 0;
    let angleY = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      angleX += 0.006;
      angleY += 0.009;

      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      // Transform points
      const transformed = points.map((p) => {
        // Rotate Y
        let x1 = p.origX * cosY - p.origZ * sinY;
        let z1 = p.origZ * cosY + p.origX * sinY;

        // Rotate X
        let y2 = p.origY * cosX - z1 * sinX;
        let z2 = z1 * cosX + p.origY * sinX;

        // Perspective
        const fov = 380;
        const scale = fov / (fov + z2);
        const px = cx + x1 * scale;
        const py = cy + y2 * scale;

        return { px, py, scale, z: z2 };
      });

      // Draw connective lines between nearby nodes
      ctx.lineWidth = 0.8;
      const primaryColor = isAlertMode ? '244, 63, 94' : '99, 91, 255';

      for (let i = 0; i < transformed.length; i++) {
        for (let j = i + 1; j < transformed.length; j++) {
          const dx = transformed[i].px - transformed[j].px;
          const dy = transformed[i].py - transformed[j].py;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 65) {
            const alpha = (1 - dist / 65) * 0.35 * Math.max(0.1, (transformed[i].scale + transformed[j].scale) / 2);
            ctx.strokeStyle = `rgba(${primaryColor}, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(transformed[i].px, transformed[i].py);
            ctx.lineTo(transformed[j].px, transformed[j].py);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      transformed.forEach((p) => {
        const nodeRadius = Math.max(1, 2.5 * p.scale);
        const alpha = Math.max(0.2, (p.z + radius) / (2 * radius));

        ctx.fillStyle = isAlertMode
          ? `rgba(244, 63, 94, ${alpha})`
          : `rgba(129, 140, 248, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.px, p.py, nodeRadius, 0, Math.PI * 2);
        ctx.fill();

        if (p.scale > 1.1) {
          ctx.strokeStyle = isAlertMode ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.6)';
          ctx.beginPath();
          ctx.arc(p.px, p.py, nodeRadius + 2, 0, Math.PI * 2);
          ctx.stroke();
        }
      });

      // Central pulse glow
      const gradient = ctx.createRadialGradient(cx, cy, 5, cx, cy, radius * 0.85);
      gradient.addColorStop(0, isAlertMode ? 'rgba(244, 63, 94, 0.15)' : 'rgba(99, 91, 255, 0.18)');
      gradient.addColorStop(1, 'rgba(0, 15, 34, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.85, 0, Math.PI * 2);
      ctx.fill();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isAlertMode]);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
};
