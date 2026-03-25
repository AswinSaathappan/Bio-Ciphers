import { motion } from 'motion/react';
import { useState } from 'react';

export function DNAHelix() {
  const [isHovered, setIsHovered] = useState(false);

  // DNA base pairs
  const basePairs = [
    { left: 'A', right: 'T', y: 0 },
    { left: 'G', right: 'C', y: 30 },
    { left: 'T', right: 'A', y: 60 },
    { left: 'C', right: 'G', y: 90 },
    { left: 'A', right: 'T', y: 120 },
    { left: 'G', right: 'C', y: 150 },
    { left: 'T', right: 'A', y: 180 },
    { left: 'C', right: 'G', y: 210 },
    { left: 'A', right: 'T', y: 240 },
    { left: 'G', right: 'C', y: 270 },
  ];

  return (
    <motion.div
      className="relative w-64 h-96"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.div
        animate={{
          rotateY: isHovered ? 360 : 0,
          scale: isHovered ? 1.1 : 1,
        }}
        transition={{
          rotateY: { duration: 20, repeat: Infinity, ease: 'linear' },
          scale: { duration: 0.3 }
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-full h-full"
      >
        {/* DNA Strands */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 400">
          <defs>
            <linearGradient id="strand1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#14b8a6" />
            </linearGradient>
            <linearGradient id="strand2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#14b8a6" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Left strand (helix path) */}
          <motion.path
            d="M 50 0 Q 20 50 50 100 T 50 200 T 50 300 T 50 400"
            fill="none"
            stroke="url(#strand1)"
            strokeWidth="4"
            strokeLinecap="round"
            filter={isHovered ? "url(#glow)" : undefined}
            animate={{
              strokeWidth: isHovered ? 5 : 4,
            }}
          />

          {/* Right strand (helix path) */}
          <motion.path
            d="M 150 0 Q 180 50 150 100 T 150 200 T 150 300 T 150 400"
            fill="none"
            stroke="url(#strand2)"
            strokeWidth="4"
            strokeLinecap="round"
            filter={isHovered ? "url(#glow)" : undefined}
            animate={{
              strokeWidth: isHovered ? 5 : 4,
            }}
          />
        </svg>

        {/* Base Pairs */}
        <div className="absolute inset-0">
          {basePairs.map((pair, index) => {
            const angle = (index / basePairs.length) * Math.PI * 2;
            const leftX = 50 + Math.sin(angle) * 30;
            const rightX = 150 - Math.sin(angle) * 30;

            return (
              <motion.div
                key={index}
                className="absolute"
                style={{
                  left: '50%',
                  top: `${pair.y}px`,
                  transform: 'translateX(-50%)',
                }}
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  y: [0, -400, 0],
                }}
                transition={{
                  y: {
                    duration: 8,
                    repeat: Infinity,
                    ease: 'linear',
                    delay: index * 0.2,
                  },
                  opacity: { duration: 0.5, delay: index * 0.1 }
                }}
              >
                <div className="relative flex items-center justify-between w-48">
                  {/* Left base */}
                  <motion.div
                    animate={{
                      scale: isHovered ? 1.3 : 1,
                      boxShadow: isHovered 
                        ? '0 0 20px rgba(59, 130, 246, 0.6)' 
                        : '0 0 0px rgba(59, 130, 246, 0)',
                    }}
                    transition={{ duration: 0.3 }}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs shadow-lg"
                  >
                    {pair.left}
                  </motion.div>

                  {/* Connection line */}
                  <motion.div
                    animate={{
                      backgroundColor: isHovered ? '#8b5cf6' : '#cbd5e1',
                      height: isHovered ? '3px' : '2px',
                    }}
                    transition={{ duration: 0.3 }}
                    className="flex-1 mx-2 rounded"
                    style={{
                      background: isHovered 
                        ? 'linear-gradient(to right, #3b82f6, #8b5cf6, #14b8a6)' 
                        : '#cbd5e1'
                    }}
                  />

                  {/* Right base */}
                  <motion.div
                    animate={{
                      scale: isHovered ? 1.3 : 1,
                      boxShadow: isHovered 
                        ? '0 0 20px rgba(20, 184, 166, 0.6)' 
                        : '0 0 0px rgba(20, 184, 166, 0)',
                    }}
                    transition={{ duration: 0.3 }}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white text-xs shadow-lg"
                  >
                    {pair.right}
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Hover glow effect */}
      {isHovered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-violet-400/20 rounded-full blur-3xl -z-10"
        />
      )}
    </motion.div>
  );
}
