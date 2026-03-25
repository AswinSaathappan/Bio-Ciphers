import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface ClassificationResultProps {
  result: {
    species: string;
    confidence: number;
    probabilities: {
      human: number;
      virus: number;
      bacteria: number;
      animal: number;
      plant: number;
    };
  };
}

const speciesConfig = {
  Human: {
    icon: '🧬',
    color: 'from-blue-600 to-blue-800',
    bgColor: 'bg-blue-50/80',
    borderColor: 'border-blue-300/60',
    textColor: 'text-blue-700',
    shadowColor: 'shadow-blue-300/50',
    glowColor: 'rgba(59, 130, 246, 0.3)',
  },
  Virus: {
    icon: '🦠',
    color: 'from-red-500 to-red-700',
    bgColor: 'bg-red-50/80',
    borderColor: 'border-red-300/60',
    textColor: 'text-red-700',
    shadowColor: 'shadow-red-300/50',
    glowColor: 'rgba(239, 68, 68, 0.3)',
  },
  Bacteria: {
    icon: '🧫',
    color: 'from-green-600 to-green-800',
    bgColor: 'bg-green-50/80',
    borderColor: 'border-green-300/60',
    textColor: 'text-green-700',
    shadowColor: 'shadow-green-300/50',
    glowColor: 'rgba(34, 197, 94, 0.3)',
  },
  Animal: {
    icon: '🐾',
    color: 'from-orange-500 to-orange-700',
    bgColor: 'bg-orange-50/80',
    borderColor: 'border-orange-300/60',
    textColor: 'text-orange-700',
    shadowColor: 'shadow-orange-300/50',
    glowColor: 'rgba(249, 115, 22, 0.3)',
  },
  Plant: {
    icon: '🌱',
    color: 'from-emerald-600 to-emerald-800',
    bgColor: 'bg-emerald-50/80',
    borderColor: 'border-emerald-300/60',
    textColor: 'text-emerald-700',
    shadowColor: 'shadow-emerald-300/50',
    glowColor: 'rgba(16, 185, 129, 0.3)',
  },
};

export function ClassificationResult({ result }: ClassificationResultProps) {
  const [progress, setProgress] = useState(0);
  const config = speciesConfig[result.species];

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(result.confidence * 100);
    }, 400);
    return () => clearTimeout(timer);
  }, [result.confidence]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -40, scale: 0.9 }}
      transition={{ duration: 0.6, type: 'spring', stiffness: 150 }}
      className={`bg-white/40 backdrop-blur-2xl rounded-3xl shadow-2xl border-2 ${config.borderColor} p-6 md:p-10 ${config.shadowColor} shadow-xl`}
    >
      {/* Results Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-center mb-8"
      >
        <div className="text-sm uppercase tracking-wider text-slate-500 mb-4">
          Machine Learning Prediction Result
        </div>
        
        {/* Species Badge */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200, damping: 15 }}
          className="inline-block mb-6"
        >
          <div 
            className={`${config.bgColor} ${config.borderColor} backdrop-blur-xl border-2 rounded-3xl px-6 md:px-10 py-6 inline-flex items-center gap-4 md:gap-6 shadow-lg relative overflow-hidden`}
            style={{
              boxShadow: `0 10px 40px ${config.glowColor}`,
            }}
          >
            {/* Shimmer effect */}
            <motion.div
              animate={{
                x: ['-100%', '200%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />
            
            <motion.span
              animate={{
                scale: [1, 1.15, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1,
              }}
              className="text-5xl md:text-6xl relative z-10"
            >
              {config.icon}
            </motion.span>
            
            <div className="text-left relative z-10">
              <div className="text-xs md:text-sm text-slate-600 mb-1">
                Predicted Species
              </div>
              <div className={`text-3xl md:text-4xl ${config.textColor}`}>
                {result.species}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Confidence Score */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-8"
      >
        <div className="flex justify-between items-center mb-4">
          <span className="text-slate-700">Confidence Score</span>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, type: 'spring' }}
            className="flex items-center gap-2"
          >
            <motion.span
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatDelay: 2,
              }}
              className={`text-3xl md:text-4xl ${config.textColor}`}
            >
              {(result.confidence * 100).toFixed(1)}%
            </motion.span>
          </motion.div>
        </div>

        {/* Animated Progress Bar */}
        <div className="relative h-8 bg-slate-200/50 backdrop-blur-sm rounded-full overflow-hidden border border-slate-300/30">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.5, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className={`h-full bg-gradient-to-r ${config.color} rounded-full relative overflow-hidden`}
            style={{
              boxShadow: `0 0 20px ${config.glowColor}`,
            }}
          >
            {/* Animated shimmer */}
            <motion.div
              animate={{
                x: ['-100%', '200%'],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
            />
            
            {/* Percentage text inside bar */}
            <div className="absolute inset-0 flex items-center justify-end pr-4">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="text-white text-sm drop-shadow-md"
              >
                {result.confidence.toFixed(1)}%
              </motion.span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Analysis Information */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="bg-slate-50 rounded-xl p-5 border border-slate-200"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="flex-1">
            
            <p className="text-sm text-slate-600 leading-relaxed">
  The DNA sequence is encoded as numerical feature vectors and analyzed as
  symbolic language data using a supervised Machine Learning classifier.
  Based on learned genomic patterns, the model identifies the sequence as{' '}
  <span className={`font-semibold ${config.textColor}`}>
    {result.species}
  </span>{' '}
  with{' '}
  <span className={`font-semibold ${config.textColor}`}>
    {result.confidence.toFixed(1)}%
  </span>{' '}
  confidence.
</p>
          </div>
        </div>
      </motion.div>

      {/* Probability Distribution */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-8"
      >
        <div className="flex items-center gap-2 mb-4">
          {/* DNA Helix Icon */}
          <svg className="w-5 h-5 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 2C8 2 8 6 8 6s0 4 4 4 4-4 4-4 0-4-4-4zM12 10c-4 0-4 4-4 4s0 4 4 4 4-4 4-4 0-4-4-4zM12 18c-4 0-4 4-4 4h8s0-4-4-4z" />
            <circle cx="8" cy="6" r="1" fill="currentColor" />
            <circle cx="16" cy="10" r="1" fill="currentColor" />
            <circle cx="8" cy="14" r="1" fill="currentColor" />
            <circle cx="16" cy="18" r="1" fill="currentColor" />
          </svg>
          <p className="text-sm text-slate-600 uppercase tracking-wide">
            Probability Distribution
          </p>
        </div>
        <div className="space-y-3">
          {Object.keys(speciesConfig).map((species, index) => {
            const isSelected = species === result.species;
            const rawProb =
  result.probabilities[
    species.toLowerCase() as keyof typeof result.probabilities
  ] ?? 0;

const probability = rawProb * 100;
            
            const specConfig = speciesConfig[species as keyof typeof speciesConfig];
            
            return (
              <motion.div 
                key={species}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1 + index * 0.1 }}
                className="flex items-center gap-3"
              >
                <span className="text-xl w-8">{specConfig.icon}</span>
                <span className={`text-sm w-20 ${isSelected ? specConfig.textColor : 'text-slate-600'}`}>
                  {species}
                </span>
                <div className="flex-1 h-3 bg-slate-200/50 backdrop-blur-sm rounded-full overflow-hidden border border-slate-300/20">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${probability}%` }}
                    transition={{ duration: 1, delay: 1.2 + index * 0.1, ease: 'easeOut' }}
                    className={`h-full bg-gradient-to-r ${specConfig.color} relative overflow-hidden`}
                  >
                    {isSelected && (
                      <motion.div
                        animate={{
                          x: ['-100%', '100%'],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'linear',
                          delay: 2,
                        }}
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      />
                    )}
                  </motion.div>
                </div>
                <span className={`text-sm w-14 text-right ${isSelected ? specConfig.textColor : 'text-slate-500'}`}>
                  {probability.toFixed(1)}%
                </span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}