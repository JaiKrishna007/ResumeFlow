
import React from 'react';
import DocumentTextIcon from '../icons/DocumentTextIcon';
import FileCodeIcon from '../icons/FileCodeIcon';
import LayoutIcon from '../icons/LayoutIcon';
import ShieldCheckIcon from '../icons/ShieldCheckIcon';
import TargetIcon from '../icons/TargetIcon';
import TrophyIcon from '../icons/TrophyIcon';
import CheckIcon from '../icons/CheckIcon';

interface AnalysisAnimationProps {
  progress: number;
}

const steps = [
  { name: 'Parsing Document', icon: (props: any) => <FileCodeIcon {...props} />, threshold: 0 },
  { name: 'Structural Analysis', icon: (props: any) => <LayoutIcon {...props} />, threshold: 20 },
  { name: 'ATS Check', icon: (props: any) => <ShieldCheckIcon {...props} />, threshold: 40 },
  { name: 'Keyword Matching', icon: (props: any) => <TargetIcon {...props} />, threshold: 60 },
  { name: 'Finalizing Score', icon: (props: any) => <TrophyIcon {...props} />, threshold: 80 },
];

const AnalysisAnimation: React.FC<AnalysisAnimationProps> = ({ progress }) => {
  const radius = 60;
  const stroke = 8;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800">
      <div className="relative w-36 h-36 flex items-center justify-center mb-8">
        <svg
          height={radius * 2}
          width={radius * 2}
          className="transform -rotate-90"
        >
          <circle
            className="stroke-zinc-200 dark:stroke-zinc-700"
            fill="transparent"
            strokeWidth={stroke}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          <circle
            stroke="url(#progressGradient)"
            fill="transparent"
            strokeWidth={stroke}
            strokeDasharray={circumference + ' ' + circumference}
            style={{ strokeDashoffset, strokeLinecap: 'round', transition: 'stroke-dashoffset 0.3s ease' }}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
           <defs>
              <linearGradient id="progressGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
           </defs>
        </svg>
        <div className="absolute">
          <DocumentTextIcon className="h-16 w-16 text-zinc-400 dark:text-zinc-500" />
        </div>
      </div>

      <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-50">Analyzing Your Resume...</h2>
      <p className="text-zinc-600 dark:text-zinc-400 mt-2 mb-8">This will just take a few moments.</p>

      <div className="w-full max-w-md space-y-4">
        {steps.map((step, index) => {
          const isCompleted = progress >= step.threshold + 20 || progress === 100;
          const isActive = progress >= step.threshold && !isCompleted;

          return (
            <div
              key={step.name}
              className={`flex items-center p-3 rounded-lg border transition-all duration-300 ${
                isActive ? 'bg-purple-50 dark:bg-purple-900/40 border-purple-200 dark:border-purple-800 shadow-sm' : isCompleted ? 'bg-green-50 dark:bg-green-900/40 border-green-200 dark:border-green-800' : 'bg-zinc-50 dark:bg-zinc-800/50 border-zinc-200 dark:border-zinc-700'
              }`}
            >
              <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center mr-4 transition-colors duration-300 ${
                  isActive ? 'bg-purple-100 dark:bg-purple-900/70' : isCompleted ? 'bg-green-100 dark:bg-green-900/70' : 'bg-zinc-200 dark:bg-zinc-700'
              }`}>
                {isCompleted ? <CheckIcon className="h-6 w-6 text-green-600 dark:text-green-500" /> : step.icon({ className: `h-6 w-6 transition-colors duration-300 ${isActive ? 'text-purple-600 dark:text-purple-400 animate-pulse' : 'text-zinc-500 dark:text-zinc-400'}` })}
              </div>
              <p className={`font-semibold transition-colors duration-300 ${
                  isActive ? 'text-purple-800 dark:text-purple-300' : isCompleted ? 'text-green-800 dark:text-green-300' : 'text-zinc-600 dark:text-zinc-400'
              }`}>{step.name}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AnalysisAnimation;
