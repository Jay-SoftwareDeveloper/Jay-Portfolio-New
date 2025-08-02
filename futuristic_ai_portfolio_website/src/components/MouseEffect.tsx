import { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  opacity: number;
}

export function MouseEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number>(0);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Mouse move handler
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      
      // Create particles on mouse move
      if (Math.random() < 0.3) {
        createParticle(e.clientX, e.clientY);
      }
    };

    // Mouse enter/leave handlers for interactive elements
    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    // Add event listeners to interactive elements
    const interactiveElements = document.querySelectorAll('button, a, [role="button"]');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    const createParticle = (x: number, y: number) => {
      const particle: Particle = {
        x,
        y,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        life: 0,
        maxLife: 60 + Math.random() * 40,
        size: Math.random() * 3 + 1,
        opacity: 1,
      };
      particlesRef.current.push(particle);
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particlesRef.current = particlesRef.current.filter(particle => {
        particle.life++;
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vx *= 0.98;
        particle.vy *= 0.98;
        particle.opacity = 1 - (particle.life / particle.maxLife);

        if (particle.life < particle.maxLife) {
          // Create gradient for particle
          const gradient = ctx.createRadialGradient(
            particle.x, particle.y, 0,
            particle.x, particle.y, particle.size
          );
          gradient.addColorStop(0, `rgba(249, 115, 22, ${particle.opacity})`); // orange-500
          gradient.addColorStop(0.5, `rgba(234, 179, 8, ${particle.opacity * 0.8})`); // yellow-500
          gradient.addColorStop(1, `rgba(255, 182, 72, ${particle.opacity * 0.3})`);

          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.fill();

          // Add glow effect
          ctx.shadowBlur = 10;
          ctx.shadowColor = `rgba(249, 115, 22, ${particle.opacity * 0.5})`;
          ctx.fill();
          ctx.shadowBlur = 0;

          return true;
        }
        return false;
      });

      // Draw custom cursor
      const { x, y } = mouseRef.current;
      if (x > 0 && y > 0) {
        // Outer ring - much more visible
        const outerSize = isHovering ? 30 : 25;
        const outerGradient = ctx.createRadialGradient(x, y, 0, x, y, outerSize);
        outerGradient.addColorStop(0, 'rgba(249, 115, 22, 0.6)'); // More opaque orange
        outerGradient.addColorStop(0.5, 'rgba(234, 179, 8, 0.4)'); // More visible yellow
        outerGradient.addColorStop(1, 'rgba(249, 115, 22, 0.1)');

        ctx.beginPath();
        ctx.arc(x, y, outerSize, 0, Math.PI * 2);
        ctx.fillStyle = outerGradient;
        ctx.fill();

        // Middle ring for better visibility
        const middleSize = isHovering ? 15 : 12;
        ctx.beginPath();
        ctx.arc(x, y, middleSize, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(249, 115, 22, 0.8)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Inner dot - much more visible
        const innerSize = isHovering ? 6 : 4;
        const innerGradient = ctx.createRadialGradient(x, y, 0, x, y, innerSize);
        innerGradient.addColorStop(0, 'rgba(255, 255, 255, 1)'); // White center
        innerGradient.addColorStop(0.7, 'rgba(249, 115, 22, 1)'); // Solid orange
        innerGradient.addColorStop(1, 'rgba(234, 179, 8, 0.8)'); // Yellow edge

        ctx.beginPath();
        ctx.arc(x, y, innerSize, 0, Math.PI * 2);
        ctx.fillStyle = innerGradient;
        ctx.fill();

        // Pulsing effect when hovering - more visible
        if (isHovering) {
          const pulseSize = 40 + Math.sin(Date.now() * 0.008) * 8;
          const pulseGradient = ctx.createRadialGradient(x, y, 0, x, y, pulseSize);
          pulseGradient.addColorStop(0, 'rgba(249, 115, 22, 0.3)');
          pulseGradient.addColorStop(0.5, 'rgba(234, 179, 8, 0.2)');
          pulseGradient.addColorStop(1, 'rgba(249, 115, 22, 0.05)');

          ctx.beginPath();
          ctx.arc(x, y, pulseSize, 0, Math.PI * 2);
          ctx.fillStyle = pulseGradient;
          ctx.fill();

          // Additional bright ring when hovering
          ctx.beginPath();
          ctx.arc(x, y, 20, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isHovering]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
      style={{ mixBlendMode: 'normal' }}
    />
  );
}
