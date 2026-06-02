import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LOADING_STEPS = [
  'Initializing portfolio engine...',
  'Resolving cloud-native node environments...',
  'Assembling experience modules...',
  'Rendering premium visual assets...',
  'Systems ready.'
];

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    // Progress timer
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          return 100;
        }
        return prev + 1;
      });
    }, 15);

    return () => clearInterval(progressTimer);
  }, []);

  useEffect(() => {
    // Sync step indexes with progress
    if (progress < 25) setStepIndex(0);
    else if (progress < 50) setStepIndex(1);
    else if (progress < 75) setStepIndex(2);
    else if (progress < 95) setStepIndex(3);
    else setStepIndex(4);

    if (progress === 100) {
      const delay = setTimeout(() => {
        onComplete();
      }, 400);
      return () => clearTimeout(delay);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-textPrimary select-none"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Glow backdrop - orange and green blend */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-to-tr from-primaryAccent/10 to-secondaryAccent/10 opacity-40 filter blur-[100px] pointer-events-none"></div>

        <div className="z-10 flex flex-col items-center max-w-sm w-full px-8">
          {/* Logo/Tag */}
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-10 font-poppins text-lg font-bold tracking-[0.3em] text-transparent bg-clip-text bg-gradient-to-r from-primaryAccent to-secondaryAccent"
          >
            M.A. RAZA
          </motion.div>

          {/* Minimal progress arc */}
          <div className="relative flex items-center justify-center mb-10 w-20 h-20">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="40"
                cy="40"
                r="36"
                stroke="rgba(255,255,255,0.03)"
                strokeWidth="1.5"
                fill="transparent"
              />
              <motion.circle
                cx="40"
                cy="40"
                r="36"
                stroke="url(#loading-gradient)"
                strokeWidth="2"
                fill="transparent"
                strokeDasharray={226.2}
                strokeDashoffset={226.2 - (226.2 * progress) / 100}
                style={{ strokeLinecap: 'round' }}
              />
              <defs>
                <linearGradient id="loading-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF6B00" />
                  <stop offset="100%" stopColor="#10B981" />
                </linearGradient>
              </defs>
            </svg>
            <span className="absolute font-mono text-sm font-semibold tracking-tighter text-textPrimary">
              {progress}%
            </span>
          </div>

          {/* Loading Logs / Step text */}
          <div className="h-6 overflow-hidden text-center w-full mb-4">
            <AnimatePresence mode="wait">
              <motion.p
                key={stepIndex}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="font-mono text-[10px] tracking-[0.15em] text-textSecondary uppercase font-medium"
              >
                {LOADING_STEPS[stepIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Progress bar line */}
          <div className="w-24 h-[1px] bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primaryAccent to-secondaryAccent"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LoadingScreen;
