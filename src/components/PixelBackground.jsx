import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function PixelBackground() {
  const pixels = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 8 + 4,
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 15,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
      {pixels.map(pixel => (
        <motion.div
          key={pixel.id}
          className="absolute bg-gradient-to-br from-green-400 to-cyan-400"
          style={{
            left: `${pixel.x}%`,
            top: `${pixel.y}%`,
            width: pixel.size,
            height: pixel.size,
            imageRendering: 'pixelated',
          }}
          animate={{
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: pixel.duration,
            repeat: Infinity,
            delay: pixel.delay,
          }}
        />
      ))}
    </div>
  );
}