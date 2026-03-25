import { motion } from 'motion/react';
import { useState } from 'react';

interface DNAInputBoxProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}

export function DNAInputBox({ value, onChange, placeholder }: DNAInputBoxProps) {
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value.toUpperCase();
    onChange(newValue);
  };

  // Generate mini DNA base pairs for inside the input
  const innerBasePairs = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    left: i % 2 === 0 ? 'A' : 'G',
    right: i % 2 === 0 ? 'T' : 'C',
    y: i * 40,
  }));

  // Nucleotide legend with colors
  const nucleotides = [
    { base: 'A', color: '#22c55e', name: 'Adenine' },
    { base: 'T', color: '#ef4444', name: 'Thymine' },
    { base: 'G', color: '#f59e0b', name: 'Guanine' },
    { base: 'C', color: '#3b82f6', name: 'Cytosine' },
  ];

  return (
    <div className="relative">
      {/* Inner DNA Helix Animation (Behind Text) */}
      <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none opacity-20">
        <motion.div
          className="absolute inset-0"
          animate={{
            y: [0, -320, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {innerBasePairs.map((pair, index) => (
            <div
              key={pair.id}
              className="absolute left-1/2 -translate-x-1/2"
              style={{
                top: `${pair.y}px`,
              }}
            >
              <div className="flex items-center gap-2">
                {/* Left base */}
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-300 to-blue-400 flex items-center justify-center text-white text-xs">
                  {pair.left}
                </div>
                
                {/* Connection */}
                <div className="w-16 h-0.5 bg-gradient-to-r from-blue-300 to-teal-300 rounded-full" />
                
                {/* Right base */}
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-teal-300 to-teal-400 flex items-center justify-center text-white text-xs">
                  {pair.right}
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Inner DNA Strands */}
        <svg 
          className="absolute inset-0 w-full h-full" 
          viewBox="0 0 200 300"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="innerStrand1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="innerStrand2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5eead4" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          <motion.path
            d="M 70 0 Q 50 40 70 80 T 70 160 T 70 240 T 70 320"
            fill="none"
            stroke="url(#innerStrand1)"
            strokeWidth="3"
            strokeLinecap="round"
            animate={{
              y: [0, -100, 0],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: 'linear',
            }}
          />

          <motion.path
            d="M 130 0 Q 150 40 130 80 T 130 160 T 130 240 T 130 320"
            fill="none"
            stroke="url(#innerStrand2)"
            strokeWidth="3"
            strokeLinecap="round"
            animate={{
              y: [0, -100, 0],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </svg>
      </div>

      {/* Actual Textarea */}
      <motion.textarea
        whileFocus={{ scale: 1.005 }}
        value={value}
        onChange={handleChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        className="relative z-10 w-full h-48 px-5 py-4 bg-white/70 backdrop-blur-sm border-2 border-blue-200/50 rounded-2xl focus:outline-none focus:border-blue-400 focus:shadow-xl focus:shadow-blue-200/30 transition-all resize-none placeholder:text-slate-400 font-mono text-sm text-slate-700"
        style={{
          fontFamily: 'Monaco, Consolas, "Courier New", monospace',
          caretColor: '#3b82f6',
        }}
      />

      {/* Focus glow effect */}
      {isFocused && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute -inset-1 bg-gradient-to-r from-blue-400/20 to-violet-400/20 rounded-2xl blur-xl -z-10"
        />
      )}

      {/* Nucleotide Legend Bubbles in Bottom-Right Corner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="absolute bottom-3 right-3 flex gap-2 z-20"
      >
        {nucleotides.map((nucleotide, index) => (
          <motion.div
            key={nucleotide.base}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            whileHover={{ scale: 1.15, y: -2 }}
            className="group relative"
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs shadow-lg backdrop-blur-sm border-2 border-white/30 cursor-help"
              style={{
                backgroundColor: nucleotide.color,
                boxShadow: `0 4px 12px ${nucleotide.color}40`,
              }}
            >
              {nucleotide.base}
            </div>
            
            {/* Tooltip on hover - positioned above bubble */}
            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              <div className="bg-slate-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                {nucleotide.name}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}