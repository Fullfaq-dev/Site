import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function PixelMiner() {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame(prev => (prev + 1) % 3);
    }, 300);
    return () => clearInterval(interval);
  }, []);

  const isHitting = frame === 1;
  const pixelSize = 4; // Увеличен размер

  return (
    <div className="relative" style={{ width: `${pixelSize * 12}px`, height: `${pixelSize * 20}px` }}>
      {/* Персонаж в профиль (боком) */}
      <motion.div
        className="absolute bottom-0 left-1/2 transform -translate-x-1/2"
        animate={{
          y: isHitting ? -3 : 0,
        }}
        transition={{ duration: 0.1 }}
        style={{ imageRendering: 'pixelated' }}
      >
        <div className="flex flex-col items-center">
          {/* Голова с каской (вид сбоку) */}
          <div className="flex">
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-gray-700"></div>
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-gray-600"></div>
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-gray-600"></div>
          </div>
          <div className="flex">
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-yellow-700"></div>
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-yellow-600"></div>
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-yellow-600"></div>
          </div>
          
          {/* Лицо (профиль) */}
          <div className="flex">
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-yellow-700"></div>
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-black"></div>
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-yellow-600"></div>
          </div>
          <div className="flex">
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-yellow-700"></div>
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-yellow-600"></div>
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-yellow-600"></div>
          </div>

          {/* Тело */}
          <div className="flex">
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-blue-700"></div>
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-blue-600"></div>
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-blue-600"></div>
          </div>
          <div className="flex">
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-blue-700"></div>
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-blue-600"></div>
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-blue-600"></div>
          </div>
          <div className="flex">
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-blue-700"></div>
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-blue-600"></div>
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-blue-700"></div>
          </div>

          {/* Ноги */}
          <div className="flex">
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-blue-900"></div>
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-transparent"></div>
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-blue-900"></div>
          </div>
          <div className="flex">
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-gray-800"></div>
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-transparent"></div>
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-gray-800"></div>
          </div>
        </div>
      </motion.div>

      {/* Кирка */}
      <motion.div
        className="absolute"
        style={{
          left: `${pixelSize * 7}px`,
          top: `${pixelSize * 4}px`,
          transformOrigin: 'left center',
          imageRendering: 'pixelated',
          zIndex: 10,
        }}
        animate={{
          rotate: frame === 0 ? -45 : frame === 1 ? 45 : -45,
          x: frame === 0 ? 0 : frame === 1 ? pixelSize * 4 : 0,
          y: frame === 0 ? 0 : frame === 1 ? pixelSize * 8 : 0,
        }}
        transition={{ duration: 0.15 }}
      >
        <div className="flex flex-col items-center">
          {/* Голова кирки */}
          <div className="flex">
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-gray-500"></div>
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-gray-400"></div>
            <div style={{ width: pixelSize, height: pixelSize }} className="bg-gray-300"></div>
          </div>
          {/* Ручка */}
          <div className="flex justify-center">
            <div style={{ width: pixelSize * 0.7, height: pixelSize * 4 }} className="bg-amber-900"></div>
          </div>
        </div>
      </motion.div>

      {/* Эффект удара - искры разлетаются в разные стороны */}
      {isHitting && (
        <>
          {/* Искра вверх-влево */}
          <motion.div
            className="absolute bg-yellow-400"
            style={{ 
              left: `${pixelSize * 10}px`, 
              bottom: '-20px', 
              imageRendering: 'pixelated',
              width: pixelSize * 1.5,
              height: pixelSize * 1.5,
            }}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 1.5, opacity: 0, x: -20, y: -25 }}
            transition={{ duration: 0.4 }}
          />
          
          {/* Искра вверх-вправо */}
          <motion.div
            className="absolute bg-orange-400"
            style={{ 
              left: `${pixelSize * 10}px`, 
              bottom: '-20px', 
              imageRendering: 'pixelated',
              width: pixelSize * 1.5,
              height: pixelSize * 1.5,
            }}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 1.5, opacity: 0, x: 20, y: -22 }}
            transition={{ duration: 0.4, delay: 0.05 }}
          />
          
          {/* Искра вверх */}
          <motion.div
            className="absolute bg-yellow-300"
            style={{ 
              left: `${pixelSize * 10}px`, 
              bottom: '-20px', 
              imageRendering: 'pixelated',
              width: pixelSize,
              height: pixelSize,
            }}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 2, opacity: 0, y: -30 }}
            transition={{ duration: 0.35 }}
          />
          
          {/* Искра влево */}
          <motion.div
            className="absolute bg-red-400"
            style={{ 
              left: `${pixelSize * 10}px`, 
              bottom: '-20px', 
              imageRendering: 'pixelated',
              width: pixelSize,
              height: pixelSize,
            }}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 1.5, opacity: 0, x: -25, y: -10 }}
            transition={{ duration: 0.45, delay: 0.03 }}
          />
          
          {/* Искра вправо */}
          <motion.div
            className="absolute bg-orange-300"
            style={{ 
              left: `${pixelSize * 10}px`, 
              bottom: '-20px', 
              imageRendering: 'pixelated',
              width: pixelSize,
              height: pixelSize,
            }}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 1.5, opacity: 0, x: 23, y: -8 }}
            transition={{ duration: 0.4, delay: 0.07 }}
          />
          
          {/* Искра по диагонали вниз-влево */}
          <motion.div
            className="absolute bg-yellow-500"
            style={{ 
              left: `${pixelSize * 10}px`, 
              bottom: '-20px', 
              imageRendering: 'pixelated',
              width: pixelSize * 0.8,
              height: pixelSize * 0.8,
            }}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 1.3, opacity: 0, x: -15, y: 8 }}
            transition={{ duration: 0.35, delay: 0.04 }}
          />
        </>
      )}
    </div>
  );
}