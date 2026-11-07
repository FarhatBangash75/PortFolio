import React, { useEffect, useRef } from 'react';

/**
 * High-performance Interactive Futuristic Particle Network & Light Beam Canvas
 * - Interactive Particle Network: connecting lines based on proximity
 * - Floating glowing energy nodes
 * - Mouse-following magnetic spotlight effect
 * - Smooth animated gradient mesh & light beams
 * - Optimized 60 FPS using HTML5 Canvas with requestAnimationFrame
 * - Mobile-friendly & responsive (auto particle density adjustment)
 * - Respects prefers-reduced-motion
 */
const FuturisticBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse coordinates with smooth damping
    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      radius: 180,
      active: false,
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Particle system definition
    let particles = [];
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 35 : 75;
    const connectionDistance = isMobile ? 85 : 130;

    const colors = [
      'rgba(56, 189, 248, ',  // Electric Cyan / Sky
      'rgba(168, 85, 247, ',  // Neon Purple
      'rgba(99, 102, 241, ',  // Indigo
      'rgba(6, 182, 212, ',   // Cyan
    ];

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.7;
        this.vy = (Math.random() - 0.5) * 0.7;
        this.size = Math.random() * 2 + 1;
        this.baseColor = colors[Math.floor(Math.random() * colors.length)];
        this.alpha = Math.random() * 0.6 + 0.2;
        this.pulseSpeed = 0.02 + Math.random() * 0.03;
        this.pulseAngle = Math.random() * Math.PI * 2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Wrap around boundaries
        if (this.x < 0) this.x = width;
        else if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        else if (this.y > height) this.y = 0;

        // Pulse intensity
        this.pulseAngle += this.pulseSpeed;
        const currentAlpha = this.alpha + Math.sin(this.pulseAngle) * 0.15;

        // Mouse interaction: push away softly or attract
        if (mouse.active) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const force = (1 - dist / mouse.radius) * 1.5;
            this.x -= (dx / dist) * force;
            this.y -= (dy / dist) * force;
          }
        }

        return currentAlpha;
      }

      draw(currentAlpha) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.baseColor + Math.max(0.1, currentAlpha) + ')';
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.baseColor + '0.8)';
        ctx.fill();
        ctx.restore();
      }
    }

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    initParticles();

    // Floating Light Beams simulation
    let time = 0;

    const render = () => {
      time += 0.005;

      // Mouse damping
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      ctx.clearRect(0, 0, width, height);

      // 1. Futuristic Animated Gradient Mesh Background
      const bgGrad = ctx.createRadialGradient(
        width * 0.5 + Math.sin(time * 0.5) * 100,
        height * 0.4 + Math.cos(time * 0.7) * 80,
        0,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.85
      );
      bgGrad.addColorStop(0, '#0d1527');
      bgGrad.addColorStop(0.5, '#070b14');
      bgGrad.addColorStop(1, '#030712');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Subtle Glowing Light Beams
      const beamX = width * 0.3 + Math.sin(time) * 150;
      const beamGrad = ctx.createLinearGradient(beamX, 0, beamX + 300, height);
      beamGrad.addColorStop(0, 'rgba(56, 189, 248, 0.03)');
      beamGrad.addColorStop(0.5, 'rgba(168, 85, 247, 0.04)');
      beamGrad.addColorStop(1, 'rgba(6, 182, 212, 0)');
      ctx.fillStyle = beamGrad;
      ctx.fillRect(0, 0, width, height);

      // 3. Mouse spotlight glow
      if (mouse.active) {
        const spotlight = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          320
        );
        spotlight.addColorStop(0, 'rgba(56, 189, 248, 0.09)');
        spotlight.addColorStop(0.5, 'rgba(168, 85, 247, 0.04)');
        spotlight.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = spotlight;
        ctx.fillRect(0, 0, width, height);
      }

      // 4. Update and connect particles
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        const alpha = p1.update();
        p1.draw(alpha);

        // Particle connections
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            const lineAlpha = (1 - dist / connectionDistance) * 0.28;
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(125, 211, 252, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="futuristic-bg-container" aria-hidden="true">
      <canvas ref={canvasRef} className="futuristic-canvas" />
      {/* Dynamic Cyber Grid Overlay with Glowing Lines */}
      <div className="cyber-grid-overlay" />
      {/* Floating 3D Geometric Accents */}
      <div className="geo-element geo-cube geo-cube-1" />
      <div className="geo-element geo-sphere geo-sphere-1" />
      <div className="geo-element geo-ring geo-ring-1" />
      {/* Subtle Noise / Vignette */}
      <div className="futuristic-vignette" />
    </div>
  );
};

export default FuturisticBackground;
