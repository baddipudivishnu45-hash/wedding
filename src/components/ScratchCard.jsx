import { useEffect, useRef, useState } from 'react';

export default function ScratchCard({ children, onReveal, height = 280 }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const isDrawing = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;

    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    
    // Set actual canvas size based on bounding box
    canvas.width = rect.width;
    canvas.height = rect.height;

    // Draw the gold scratch cover
    drawCover(ctx, canvas.width, canvas.height);

    // Resize handler
    const handleResize = () => {
      const newRect = canvas.getBoundingClientRect();
      if (newRect.width === 0 || newRect.height === 0) return;
      
      // Store current contents to redrawn if needed, or simply recreate
      canvas.width = newRect.width;
      canvas.height = newRect.height;
      drawCover(ctx, canvas.width, canvas.height);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isRevealed]);

  const drawCover = (ctx, width, height) => {
    // 1. Draw Gold Gradient background
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#AA7C11'); // Dark Gold
    grad.addColorStop(0.3, '#FAF0D2'); // Light Gold Shimmer
    grad.addColorStop(0.6, '#D4AF37'); // Royal Gold
    grad.addColorStop(1, '#8A640F'); // Deep Gold
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // 2. Draw border
    ctx.strokeStyle = 'rgba(74, 7, 30, 0.4)';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, width - 12, height - 12);
    
    ctx.strokeStyle = '#FAF0D2';
    ctx.lineWidth = 1;
    ctx.strokeRect(10, 10, width - 20, height - 20);

    // 3. Draw a royal Indian mandala vector in the center
    const cx = width / 2;
    const cy = height / 2 - 15;
    
    ctx.strokeStyle = 'rgba(74, 7, 30, 0.18)';
    ctx.fillStyle = 'rgba(74, 7, 30, 0.05)';
    ctx.lineWidth = 1.5;

    // Outer flower circles
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      const rx = cx + Math.cos(angle) * 20;
      const ry = cy + Math.sin(angle) * 20;
      ctx.beginPath();
      ctx.arc(rx, ry, 25, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fill();
    }

    // Central concentric circles
    ctx.beginPath();
    ctx.arc(cx, cy, 35, 0, Math.PI * 2);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(74, 7, 30, 0.1)';
    ctx.fill();
    ctx.stroke();

    // 4. Draw Texts
    ctx.fillStyle = '#2D0412'; // Rich Maroon
    ctx.font = 'bold 13px "Montserrat", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.letterSpacing = '2px';
    ctx.fillText('SHUBH MUHURTHAM', cx, cy + 50);

    ctx.fillStyle = '#4A071E';
    ctx.font = '10px "Montserrat", sans-serif';
    ctx.letterSpacing = '1px';
    ctx.fillText('Scratch here to reveal date & venue', cx, cy + 70);

    ctx.fillStyle = 'rgba(45, 4, 18, 0.5)';
    ctx.font = 'italic 9px Georgia, serif';
    ctx.fillText('(Use mouse or touch finger)', cx, cy + 88);
  };

  const getPointerPos = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    
    // Support mouse and touch
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const startScratching = (e) => {
    isDrawing.current = true;
    lastPos.current = getPointerPos(e);
  };

  const scratch = (e) => {
    if (!isDrawing.current) return;
    e.preventDefault(); // Prevent touch-scrolling when scratching

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const pos = getPointerPos(e);

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.lineWidth = 32; // Thick brush for scratching
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.moveTo(lastPos.current.x, lastPos.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();

    lastPos.current = pos;

    // Check scratch progress on a slight lag to optimize performance
    checkRevealProgress();
  };

  const stopScratching = () => {
    isDrawing.current = false;
    checkRevealProgress(true); // Force final check on release
  };

  // Throttle checking ratio
  let lastCheck = 0;
  const checkRevealProgress = (force = false) => {
    const now = Date.now();
    if (!force && now - lastCheck < 150) return;
    lastCheck = now;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    if (width === 0 || height === 0) return;
    
    // Read alpha channel of pixels (check a downsampled set of pixels for speed)
    const imgData = ctx.getImageData(0, 0, width, height);
    const pixels = imgData.data;
    let clearedCount = 0;
    const step = 32; // Check every 32nd pixel to keep frame-rates high

    for (let i = 3; i < pixels.length; i += step * 4) {
      if (pixels[i] < 150) {
        clearedCount++;
      }
    }

    const totalSamples = pixels.length / (step * 4);
    const ratio = clearedCount / totalSamples;
    console.log(`Scratch ratio: ${(ratio * 100).toFixed(2)}%`);

    // If over 7% cleared, trigger auto reveal
    if (ratio > 0.07) {
      revealCard();
    }
  };

  const revealCard = () => {
    if (isFading) return;
    setIsFading(true);
    
    // Audio feedback could go here
    
    // Slow fade animation matching the CSS transition
    setTimeout(() => {
      setIsRevealed(true);
      if (onReveal) onReveal();
    }, 600);
  };

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: `${height}px`,
        overflow: 'hidden',
        borderRadius: '8px',
        userSelect: 'none'
      }}
    >
      {/* Underlying Content (Revealed data) */}
      <div
        style={{
          width: '100%',
          height: '100%',
          opacity: isRevealed ? 1 : 0.8,
          pointerEvents: isRevealed ? 'auto' : 'none',
          transition: 'opacity 0.5s ease'
        }}
      >
        {children}
      </div>

      {/* Golden Canvas Overlay */}
      {!isRevealed && (
        <canvas
          ref={canvasRef}
          onMouseDown={startScratching}
          onMouseMove={scratch}
          onMouseUp={stopScratching}
          onMouseLeave={stopScratching}
          onTouchStart={startScratching}
          onTouchMove={scratch}
          onTouchEnd={stopScratching}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            cursor: 'crosshair',
            zIndex: 5,
            opacity: isFading ? 0 : 1,
            transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
            touchAction: 'none' // Disable page scroll on canvas touch
          }}
        />
      )}
    </div>
  );
}
