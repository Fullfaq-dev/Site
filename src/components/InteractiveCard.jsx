import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function InteractiveCard({ icon: Icon, title, value, delay = 0 }) {
  const [clicks, setClicks] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, rotateX: -90 }}
      whileInView={{ opacity: 1, rotateX: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={() => setClicks(clicks + 1)}
      className="relative cursor-pointer"
      style={{ perspective: '1000px' }}
    >
      <motion.div
        animate={isHovered ? { 
          rotateY: [0, 5, -5, 0],
          scale: 1.05,
        } : { rotateY: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-br from-gray-900 to-black border-2 border-green-500 p-6 relative overflow-hidden"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-cyan-500/20"
          animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.3 }}
        />

        {clicks > 0 && (
          <motion.div
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 2, opacity: 0 }}
            className="absolute inset-0 rounded-full bg-cyan-400"
          />
        )}

        <div className="relative z-10">
          <motion.div
            animate={isHovered ? { rotate: 360, scale: 1.2 } : { rotate: 0, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Icon className="w-12 h-12 text-green-400 mb-3 mx-auto" />
          </motion.div>

          <motion.div
            className="text-4xl font-black text-green-400 mb-2 text-center"
            animate={{ 
              textShadow: isHovered 
                ? ['0 0 20px rgba(0,255,0,0.8)', '0 0 40px rgba(0,255,255,0.8)', '0 0 20px rgba(0,255,0,0.8)']
                : '0 0 10px rgba(0,255,0,0.5)'
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            {value}
          </motion.div>

          <div className="text-gray-400 text-sm text-center">{title}</div>

          {clicks > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute top-2 right-2 text-cyan-400 text-xs font-bold"
            >
              +{clicks}
            </motion.div>
          )}
        </div>

        <motion.div
          className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-green-500 to-cyan-500"
          initial={{ width: 0 }}
          animate={isHovered ? { width: '100%' } : { width: 0 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </motion.div>
  );
}