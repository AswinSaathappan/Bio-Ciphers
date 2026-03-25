import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

interface HybridMLDNABackgroundProps {
  animationState: 'idle' | 'analyzing';
}

export function HybridMLDNABackground({ animationState }: HybridMLDNABackgroundProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [nodes, setNodes] = useState<Array<{ id: number; x: number; y: number; size: number }>>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ 
        x: (e.clientX / window.innerWidth) * 100, 
        y: (e.clientY / window.innerHeight) * 100 
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    // Generate random nodes for ML network visualization
    const generatedNodes = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 3 + Math.random() * 4,
    }));
    setNodes(generatedNodes);
  }, []);

  // Generate DNA base pairs for continuous animation
  const basePairs = Array.from({ length: 24 }, (_, i) => {
    const leftBase = i % 2 === 0 ? 'A' : 'G';
    const rightBase = i % 2 === 0 ? 'T' : 'C';
    
    return {
      id: i,
      left: leftBase,
      right: rightBase,
      y: i * 50,
      rotation: (i / 24) * 360,
    };
  });

  const isAnalyzing = animationState === 'analyzing';

  return (
    <div 
      className="fixed inset-0 overflow-hidden"
      style={{ zIndex: 1 }}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Subtle grid pattern for ML aesthetic */}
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
          opacity: isAnalyzing ? 0.2 : 0.1,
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

      {/* ML Network Nodes (behind DNA) */}
      <svg className="absolute inset-0 w-full h-full" style={{ opacity: isAnalyzing ? 0.45 : 0.30, zIndex: 2 }}>
        <defs>
          <radialGradient id="nodeGradient">
            <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.5" />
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
              strokeWidth={isAnalyzing ? "2" : "1.5"}
              strokeOpacity={isAnalyzing ? "0.5" : "0.30"}
              initial={{ pathLength: 0 }}
              animate={{ 
                pathLength: 1,
                strokeOpacity: isAnalyzing ? [0.5, 0.7, 0.5] : 0.30,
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
              opacity: isAnalyzing ? [0.7, 1, 0.7] : 0.7,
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

      {/* DNA Double Helix (layered on top, semi-transparent) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 3 }}>
        <motion.div
          className="relative"
          style={{
            width: '100%',
            maxWidth: '900px',
            height: '100vh',
            transformStyle: 'preserve-3d',
            perspective: '2000px',
          }}
          animate={{
            rotateY: isAnalyzing ? [0, 360] : [0, 360],
            rotateZ: isAnalyzing ? [0, 15, 0, -15, 0] : [0],
            x: isAnalyzing ? [-50, 0, 50, 0, -50] : [0],
            scale: isAnalyzing ? [1, 1.15, 1.05, 1.15, 1] : isHovering ? 1.02 : 1,
            y: [0, -15, 0],
          }}
          transition={{
            rotateY: {
              duration: isAnalyzing ? 2.5 : 30,
              repeat: Infinity,
              ease: isAnalyzing ? [0.22, 0.61, 0.36, 1] : 'linear',
            },
            rotateZ: {
              duration: isAnalyzing ? 2.5 : 1,
              repeat: isAnalyzing ? Infinity : 0,
              ease: 'easeInOut',
            },
            x: {
              duration: isAnalyzing ? 2.5 : 1,
              repeat: isAnalyzing ? Infinity : 0,
              ease: 'easeInOut',
            },
            scale: { 
              duration: isAnalyzing ? 2.5 : 0.6,
              repeat: isAnalyzing ? Infinity : 0,
              ease: 'easeInOut',
            },
            y: {
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
            }
          }}
        >
          {/* DNA Helix Strands - SVG Paths */}
          <svg 
            className="absolute inset-0 w-full h-full" 
            viewBox="0 0 900 1200"
            preserveAspectRatio="xMidYMid slice"
            style={{ opacity: 0.5 }}
          >
            <defs>
              <linearGradient id="strand1" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.5" />
                <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.5" />
              </linearGradient>
              <linearGradient id="strand2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.5" />
                <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.5" />
              </linearGradient>
              <filter id="dnaGlow">
                <feGaussianBlur 
                  stdDeviation={isAnalyzing ? "5" : isHovering ? "4" : "3"} 
                  result="coloredBlur"
                />
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Left Helix Strand */}
            <motion.path
              d="M 300 -100 Q 150 50 300 200 T 300 500 T 300 800 T 300 1100 T 300 1400"
              fill="none"
              stroke="url(#strand1)"
              strokeWidth={isAnalyzing ? "9" : "6"}
              strokeLinecap="round"
              filter="url(#dnaGlow)"
              animate={{
                opacity: isAnalyzing ? [0.6, 0.9, 0.6] : [0.6],
              }}
              transition={{
                duration: 2,
                repeat: isAnalyzing ? Infinity : 0,
              }}
            />

            {/* Right Helix Strand */}
            <motion.path
              d="M 600 -100 Q 750 50 600 200 T 600 500 T 600 800 T 600 1100 T 600 1400"
              fill="none"
              stroke="url(#strand2)"
              strokeWidth={isAnalyzing ? "9" : "6"}
              strokeLinecap="round"
              filter="url(#dnaGlow)"
              animate={{
                opacity: isAnalyzing ? [0.6, 0.9, 0.6] : [0.6],
              }}
              transition={{
                duration: 2,
                repeat: isAnalyzing ? Infinity : 0,
                delay: 0.5,
              }}
            />
          </svg>

          {/* Animated Base Pairs */}
          <div className="absolute inset-0" style={{ opacity: 0.7 }}>
            {basePairs.map((pair, index) => {
              const baseAngle = (pair.rotation * Math.PI) / 180;
              const offset = Math.sin(baseAngle) * 100;
              
              return (
                <motion.div
                  key={pair.id}
                  className="absolute left-1/2 -translate-x-1/2"
                  initial={{ opacity: 0 }}
                  animate={{
                    y: [pair.y, pair.y - 1300, pair.y],
                    opacity: [0, 1, 1, 1, 0],
                  }}
                  transition={{
                    duration: isAnalyzing ? 10 : 16,
                    repeat: Infinity,
                    ease: 'linear',
                    delay: index * 0.4,
                  }}
                  style={{
                    top: '50%',
                  }}
                >
                  <div className="relative flex items-center justify-center gap-3" style={{ width: '400px' }}>
                    {/* Left Nucleotide */}
                    <motion.div
                      animate={{
                        scale: isAnalyzing ? [1, 1.3, 1] : isHovering ? 1.1 : 1,
                        boxShadow: isAnalyzing 
                          ? ['0 0 10px rgba(59, 130, 246, 0.4)', '0 0 25px rgba(59, 130, 246, 0.7)', '0 0 10px rgba(59, 130, 246, 0.4)']
                          : isHovering
                          ? '0 0 18px rgba(59, 130, 246, 0.5)'
                          : '0 0 8px rgba(59, 130, 246, 0.3)',
                      }}
                      transition={{
                        duration: isAnalyzing ? 1.5 : 0.4,
                        repeat: isAnalyzing ? Infinity : 0,
                      }}
                      className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white shadow-lg"
                      style={{ 
                        fontFamily: 'Monaco, monospace',
                        fontSize: '0.9rem',
                        fontWeight: 'bold',
                        opacity: 0.8,
                      }}
                    >
                      {pair.left}
                    </motion.div>

                    {/* Connection Line */}
                    <motion.div
                      className="flex-1 h-0.5 rounded-full relative overflow-hidden"
                      animate={{
                        background: isAnalyzing || isHovering
                          ? 'linear-gradient(to right, rgba(59, 130, 246, 0.6), rgba(14, 165, 233, 0.6), rgba(59, 130, 246, 0.6))'
                          : 'linear-gradient(to right, rgba(59, 130, 246, 0.3), rgba(14, 165, 233, 0.3))',
                        height: isAnalyzing ? '2px' : '1.5px',
                        boxShadow: isAnalyzing || isHovering
                          ? '0 0 10px rgba(14, 165, 233, 0.4)'
                          : '0 0 0px rgba(14, 165, 233, 0)',
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Pulsing light during analysis */}
                      {isAnalyzing && (
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-sky-300/50 to-transparent"
                          animate={{
                            x: ['-100%', '200%'],
                          }}
                          transition={{
                            duration: 1.2,
                            repeat: Infinity,
                            ease: 'linear',
                          }}
                        />
                      )}
                    </motion.div>

                    {/* Right Nucleotide */}
                    <motion.div
                      animate={{
                        scale: isAnalyzing ? [1, 1.3, 1] : isHovering ? 1.1 : 1,
                        boxShadow: isAnalyzing 
                          ? ['0 0 10px rgba(14, 165, 233, 0.4)', '0 0 25px rgba(14, 165, 233, 0.7)', '0 0 10px rgba(14, 165, 233, 0.4)']
                          : isHovering
                          ? '0 0 18px rgba(14, 165, 233, 0.5)'
                          : '0 0 8px rgba(14, 165, 233, 0.3)',
                      }}
                      transition={{
                        duration: isAnalyzing ? 1.5 : 0.4,
                        repeat: isAnalyzing ? Infinity : 0,
                        delay: 0.15,
                      }}
                      className="w-11 h-11 rounded-full bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center text-white shadow-lg"
                      style={{ 
                        fontFamily: 'Monaco, monospace',
                        fontSize: '0.9rem',
                        fontWeight: 'bold',
                        opacity: 0.8,
                      }}
                    >
                      {pair.right}
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Flowing data streams (ML element) */}
      <div className="absolute inset-0 overflow-hidden" style={{ zIndex: 4 }}>
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent"
            style={{
              left: `${i * 25}%`,
              width: '300px',
            }}
            animate={{
              y: ['-10%', '110%'],
              opacity: isAnalyzing ? [0, 0.4, 0] : [0, 0.15, 0],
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

      {/* Glow Overlay during analysis */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-400/5 via-cyan-400/5 to-blue-300/5 pointer-events-none"
        animate={{
          opacity: isAnalyzing ? 0.3 : isHovering ? 0.15 : 0,
        }}
        transition={{ duration: 0.6 }}
      />

      {/* Intense Glow Ring During Analysis */}
      {isAnalyzing && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: [0, 0.25, 0],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute inset-0 pointer-events-none"
          style={{ zIndex: 5 }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl" />
        </motion.div>
      )}
    </div>
  );
}