import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HybridMLDNABackground } from './components/HybridMLDNABackground';
import { DNAInputBox } from './components/DNAInputBox';
import { ClassificationResult } from './components/ClassificationResult';
import { Info, Github, AlertCircle, CheckCircle } from 'lucide-react';
import dnaIcon from 'figma:asset/6ac1e825b0959913dab5171f4ffeb41b397e3474.png';

interface DNAClassificationResult {
  species: 'Human' | 'Virus' | 'Bacteria' | 'Animal' | 'Plant';
  confidence: number;
  probabilities: {
    human: number;
    virus: number;
    bacteria: number;
    animal: number;
    plant: number;
  };
}

export default function App() {
  const [sequence, setSequence] = useState('');
  const [result, setResult] = useState<DNAClassificationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [dnaAnimationState, setDnaAnimationState] = useState<'idle' | 'analyzing'>('idle');

  const handleClassify = async () => {
  if (!sequence.trim() || charCount < 50) return;

  setIsLoading(true);
  setResult(null);
  setDnaAnimationState('analyzing');

  const startTime = Date.now(); // ⬅ track animation start time

  try {
    const response = await fetch('http://127.0.0.1:8000/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sequence: sequence.trim(),
      }),
    });

    if (!response.ok) {
      throw new Error('Prediction failed');
    }

    const data = await response.json();

    const normalizedSpecies =
      data.species.charAt(0).toUpperCase() +
      data.species.slice(1).toLowerCase();

    const normalizedProbabilities = {
  human: data.probabilities.human ?? 0,
  virus: data.probabilities.virus ?? 0,
  bacteria: data.probabilities.bacteria ?? 0,
  animal: data.probabilities.animal ?? 0,
  plant: data.probabilities.plant ?? 0,
};

    // ⬇ Force minimum animation time (2 seconds)
    const elapsed = Date.now() - startTime;
    const minimumDuration = 2000;
    const remainingTime = minimumDuration - elapsed;

    setTimeout(() => {
      setResult({
        species: normalizedSpecies,
        confidence: data.confidence,
        probabilities: normalizedProbabilities,
      });

      setIsLoading(false);
      setDnaAnimationState('idle');
    }, remainingTime > 0 ? remainingTime : 0);

  } catch (error) {
    alert('Error connecting to ML backend');
    console.error(error);
    setIsLoading(false);
    setDnaAnimationState('idle');
  }
};


  const charCount = sequence.replace(/\s/g, '').length;
  
  // Input validation status
  const getValidationStatus = () => {
    if (charCount === 0) return null;
    if (charCount < 50) return 'too-short';
    if (charCount >= 50 && charCount < 150) return 'short';
    if (charCount >= 150 && charCount <= 300) return 'optimal';
    if (charCount > 300 && charCount <= 1000) return 'long';
    return 'very-long';
  };

  const validationStatus = getValidationStatus();

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-white via-blue-50/30 to-sky-50/50">
      {/* Full-Screen Continuously Moving DNA Background */}
      <HybridMLDNABackground animationState={dnaAnimationState} />

      {/* Main Content Layer */}
      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12 min-h-screen flex flex-col">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto w-full flex-1 flex flex-col"
        >
          {/* Header */}
          <div className="text-center mb-8 md:mb-10">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-3 mb-5"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg relative overflow-hidden">
                {/* DNA Icon */}
                <img 
                  src={dnaIcon} 
                  alt="DNA Helix" 
                  className="w-10 h-10 object-contain"
                />
              </div>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-3 text-blue-900"
            >
              GenoML-SC
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-slate-600"
            >
              Machine Learning-Based Genomic Origin Prediction
            </motion.p>
            
            {/* Info Tooltip */}
            <div className="relative inline-block mt-4">
              <button
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
                className="p-2 rounded-full hover:bg-slate-100 transition-all"
                aria-label="Information"
              >
                <Info className="w-5 h-5 text-slate-600" />
              </button>
              <AnimatePresence>
                {showTooltip && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full mt-3 left-1/2 -translate-x-1/2 w-80 p-4 bg-white rounded-xl shadow-2xl border border-slate-200 text-sm text-slate-700 z-50"
                  >
                    <p className="mb-2"><strong>Supervised Machine Learning Classifier</strong></p>
                    <p className="text-slate-600">The prediction is produced by a supervised statistical learning model trained on labeled genomic data.
Sequence-based numerical feature vectors are used as input, and the classifier computes probability scores for each genomic class.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Main Glassmorphic Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-slate-200/60 p-6 md:p-10 mb-8"
          >
            {/* Input Section */}
            <div className="mb-6">
              <label className="block mb-3 text-slate-700 uppercase text-xs tracking-wider">
                DNA Sequence Input
              </label>
              
              {/* DNA Input Box with Inner Helix Animation */}
              <DNAInputBox
                value={sequence}
                onChange={setSequence}
                placeholder="Type or paste a DNA sequence using A, T, G, and C"
              />
              
              {/* Character Counter and Validation */}
              <div className="mt-3 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">
                    <span className="font-mono font-semibold text-blue-600">{charCount}</span> bp (base pairs)
                  </span>
                  {validationStatus && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`text-sm flex items-center gap-1.5 ${
                        validationStatus === 'too-short' ? 'text-red-600' :
                        validationStatus === 'short' ? 'text-orange-600' :
                        validationStatus === 'optimal' ? 'text-emerald-600' :
                        validationStatus === 'long' ? 'text-blue-600' :
                        'text-orange-600'
                      }`}
                    >
                      {validationStatus === 'optimal' ? (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          Optimal length
                        </>
                      ) : validationStatus === 'too-short' ? (
                        <>
                          <AlertCircle className="w-4 h-4" />
                          Too short
                        </>
                      ) : validationStatus === 'short' ? (
                        <>
                          <AlertCircle className="w-4 h-4" />
                          Acceptable
                        </>
                      ) : validationStatus === 'long' ? (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          Good length
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-4 h-4" />
                          Very long
                        </>
                      )}
                    </motion.span>
                  )}
                </div>

                {/* Validation Messages */}
                {validationStatus === 'too-short' && charCount > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-700"
                  >
                    <strong>Sequence too short for reliable prediction.</strong> Minimum 50 bp required.
                  </motion.div>
                )}

                {validationStatus === 'short' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="bg-orange-50 border border-orange-200 rounded-xl p-3 text-sm text-orange-700"
                  >
                    <strong>Recommended:</strong> 150–300 bp for best accuracy.
                  </motion.div>
                )}

                {validationStatus === 'optimal' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-sm text-emerald-700"
                  >
                    ✓ Optimal sequence length for accurate classification.
                  </motion.div>
                )}

                {validationStatus === 'very-long' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="bg-orange-50 border border-orange-200 rounded-xl p-3 text-sm text-orange-700"
                  >
                    <strong>Note:</strong> Sequence exceeds 1000 bp. Analysis may take longer.
                  </motion.div>
                )}
              </div>
            </div>

            {/* Model Info Section */}
            <div className="mb-6 p-4 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Classifier Model</p>
                  <p className="text-slate-800"><strong>Linear Support Vector Machine (SVM)</strong></p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500">Feature Encoding</p>
                  <p className="text-sm text-slate-700"><strong>k-mer tokenization and TF-IDF vectorization</strong></p>
                </div>
              </div>
            </div>

            {/* Classify Button */}
            <motion.button
              whileHover={{ scale: charCount >= 50 ? 1.02 : 1 }}
              whileTap={{ scale: charCount >= 50 ? 0.98 : 1 }}
              onClick={handleClassify}
              disabled={isLoading || !sequence.trim() || charCount < 50}
              className="w-full py-5 bg-blue-900 text-white rounded-xl shadow-lg hover:shadow-xl hover:bg-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none relative overflow-hidden"
            >
              <span className="relative flex items-center justify-center gap-3">
                {isLoading ? (
                  <>
                    <motion.div
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                    <span>Running Model Inference...</span>
                  </>
                ) : (
                  <>
                    <span>Predict Genomic Origin</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </>
                )}
              </span>
            </motion.button>
          </motion.div>

          {/* Results Section */}
          <AnimatePresence mode="wait">
            {result && (
              <ClassificationResult result={result} />
            )}
          </AnimatePresence>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-auto pt-12 pb-6 text-slate-500"
        >
          <p className="mb-3 text-sm">Machine Learning Project – Genomic Classification</p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-blue-900 hover:text-blue-800 transition-colors text-sm bg-white/60 px-4 py-2 rounded-full hover:bg-white/80 border border-slate-200"
          >
            <Github className="w-4 h-4" />
            View on GitHub
          </a>
        </motion.footer>
      </div>
    </div>
  );
}