import { useEffect, useRef } from "react";


const ConfettiCanvas = ({ trigger }) => {
  const canvasRef = useRef(null);
  const particles = useRef([]);
  const animationId = useRef(null);

  const animate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.current.forEach((p, index) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.5; // Gravity
      p.life -= p.decay;
      p.size *= 0.96; 

      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      
      if (index % 2 === 0) {
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      } else {
        ctx.rect(p.x, p.y, p.size, p.size);
      }
      ctx.fill();
    });

    particles.current = particles.current.filter(p => p.life > 0);

    if (particles.current.length > 0) {
      animationId.current = requestAnimationFrame(animate);
    } else {
      animationId.current = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const spawnConfetti = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // const ctx = canvas.getContext('2d');
    const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#3b82f6'];

    for (let i = 0; i < 100; i++) {
      particles.current.push({
        x: window.innerWidth / 2, 
        y: window.innerHeight / 2,
        vx: (Math.random() - 0.5) * 25, 
        vy: (Math.random() - 0.5) * 25 - 10, 
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1.0, 
        decay: Math.random() * 0.02 + 0.01
      });
    }

    if (!animationId.current) {
      animate();
    }
  };

  useEffect(() => {
    if (trigger > 0) {
      spawnConfetti();
    }
  }, [trigger]);

  

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-50"
    />
  );
};

export default ConfettiCanvas;