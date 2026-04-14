import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

const steps = [
  "Scraping product URL...",
  "Running NLP sentiment analysis...",
  "Flagging bot patterns...",
  "Compiling Trust Score..."
];

interface LoadingStateProps {
  onComplete: () => void;
}

export function LoadingState({ onComplete }: LoadingStateProps) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (currentStep < steps.length) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 1500); // 1.5s per step
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        onComplete();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [currentStep, onComplete]);

  return (
    <section className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-between items-end">
          <h2 className="text-2xl font-bold tracking-tight text-[#0A0A0A]">Analyzing</h2>
          <span className="font-mono text-sm text-gray-400">
            {Math.min(Math.round(((currentStep) / steps.length) * 100), 100)}%
          </span>
        </div>

        <div className="space-y-4">
          {steps.map((step, index) => {
            const isActive = index === currentStep;
            const isPast = index < currentStep;
            
            return (
              <div key={index} className="flex items-center gap-4">
                <div className="relative flex items-center justify-center w-6 h-6">
                  {isPast ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-2 h-2 rounded-full bg-accent-green"
                    />
                  ) : isActive ? (
                    <>
                      <motion.div
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="absolute w-full h-full rounded-full border border-accent"
                      />
                      <div className="w-2 h-2 rounded-full bg-accent" />
                    </>
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-gray-200" />
                  )}
                </div>
                <span className={`font-mono text-sm transition-colors duration-300 ${
                  isActive ? 'text-[#0A0A0A]' : isPast ? 'text-gray-400' : 'text-gray-300'
                }`}>
                  {index + 1}. {step}
                </span>
              </div>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="mt-8 h-1 w-full bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-accent"
            initial={{ width: '0%' }}
            animate={{ width: `${(currentStep / steps.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>
    </section>
  );
}
