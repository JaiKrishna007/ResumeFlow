
import React from 'react';

const getGradientColor = (score: number) => {
  const clampedScore = Math.max(0, Math.min(100, score));
  const hue = (clampedScore / 100) * 120; // Red (0) to Green (120)
  return `hsl(${hue}, 80%, 40%)`;
};

interface SkillScoreBarProps {
  skill: string;
  score: number;
}

const SkillScoreBar: React.FC<SkillScoreBarProps> = ({ skill, score }) => {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-baseline">
        <p className="font-medium text-stone-600 dark:text-zinc-200">{skill}</p>
        <p className="text-sm font-bold" style={{ color: getGradientColor(score) }}>{score}%</p>
      </div>
      <div className="w-full bg-stone-200 dark:bg-zinc-700 rounded-full h-2">
        <div 
          className="h-2 rounded-full transition-all duration-1000 ease-out"
          style={{ 
            width: `${score}%`, 
            backgroundColor: getGradientColor(score) 
          }}
        ></div>
      </div>
    </div>
  );
};

export default SkillScoreBar;
