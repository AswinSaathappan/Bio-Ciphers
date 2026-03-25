import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

interface MLBackgroundProps {
  animationState: 'idle' | 'analyzing';
}

export function MLBackground({ animationState }: MLBackgroundProps) {
  const [nodes, setNodes] = useState<Array<{ id: number; x: number; y: number; size: number }>>([]);

  useEffect(() => {
    // Generate random nodes for data visualization
    const generatedNodes = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 3 + Math.random() * 4,
    }));
    setNodes(generatedNodes);
  }, []);

  const isAnalyzing = animationState === 'analyzing';

  return (
    <div className="fixed inset-0 overflow-hidden" style={{ zIndex: 1 }}>
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #1E3A8A 1px, transparent 1px),
            linear-gradient(to bottom, #1E3A8A 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Gradient background orbs */}
      <motion.div
        animate={{
          opacity: isAnalyzing ? 0.15 : 0.08,
        }}
        transition={{ duration: 0.8 }}
        className="absolute inset-0"
      >
        <motion.div 
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-900/10 rounded-full filter blur-3xl"
        />
        <motion.div 
          animate={{
            x: [0, -80, 0],
            y: [0, 80, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
          className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-cyan-500/8 rounded-full filter blur-3xl"
        />
      </motion.div>

      {/* Animated nodes network */}
      <svg className="absolute inset-0 w-full h-full" style={{ opacity: isAnalyzing ? 0.4 : 0.2 }}>
        <defs>
          <radialGradient id="nodeGradient">
            <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.3" />
          </radialGradient>
          
          <filter id="nodeGlow">
            <feGaussianBlur stdDeviation={isAnalyzing ? "3" : "2"} result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Connection lines between nodes */}
        {nodes.map((node, i) => {
          const connectedNodes = nodes.filter((_, idx) => idx > i && Math.random() > 0.7);
          return connectedNodes.map((connectedNode, j) => (
            <motion.line
              key={`${i}-${j}`}
              x1={`${node.x}%`}
              y1={`${node.y}%`}
              x2={`${connectedNode.x}%`}
              y2={`${connectedNode.y}%`}
              stroke="#1E3A8A"
              strokeWidth={isAnalyzing ? "1.5" : "1"}
              strokeOpacity={isAnalyzing ? "0.3" : "0.15"}
              initial={{ pathLength: 0 }}
              animate={{ 
                pathLength: 1,
                strokeOpacity: isAnalyzing ? [0.3, 0.5, 0.3] : 0.15,
              }}
              transition={{ 
                duration: 2,
                repeat: isAnalyzing ? Infinity : 0,
                delay: i * 0.1,
              }}
            />
          ));
        })}

        {/* Nodes */}
        {nodes.map((node, i) => (
          <motion.circle
            key={node.id}
            cx={`${node.x}%`}
            cy={`${node.y}%`}
            r={node.size}
            fill="url(#nodeGradient)"
            filter="url(#nodeGlow)"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: isAnalyzing ? [1, 1.3, 1] : 1,
              opacity: isAnalyzing ? [0.6, 1, 0.6] : 0.6,
            }}
            transition={{
              scale: { duration: 0.6, delay: i * 0.05 },
              opacity: { 
                duration: 1.5,
                repeat: isAnalyzing ? Infinity : 0,
                delay: i * 0.1,
              },
            }}
          />
        ))}
      </svg>

      {/* Flowing data streams */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"
            style={{
              left: `${i * 20}%`,
              width: '300px',
            }}
            animate={{
              y: ['-10%', '110%'],
              opacity: isAnalyzing ? [0, 0.5, 0] : [0, 0.2, 0],
            }}
            transition={{
              duration: isAnalyzing ? 3 : 8,
              repeat: Infinity,
              delay: i * 0.8,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      {/* Pulsing glow during analysis */}
      {isAnalyzing && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0, 0.15, 0],
            scale: [0.9, 1.1, 0.9],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute inset-0 pointer-events-none"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl" />
        </motion.div>
      )}

      {/* Waveform patterns */}
      <svg className="absolute bottom-0 left-0 w-full h-32 opacity-5">
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E3A8A" stopOpacity="1" />
            <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0,64 Q160,20 320,64 T640,64 T960,64 T1280,64 T1600,64 T1920,64"
          fill="none"
          stroke="url(#waveGradient)"
          strokeWidth="2"
          animate={{
            d: [
              "M0,64 Q160,20 320,64 T640,64 T960,64 T1280,64 T1600,64 T1920,64",
              "M0,64 Q160,100 320,64 T640,64 T960,64 T1280,64 T1600,64 T1920,64",
              "M0,64 Q160,20 320,64 T640,64 T960,64 T1280,64 T1600,64 T1920,64",
            ],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </svg>
    </div>
  );
}
