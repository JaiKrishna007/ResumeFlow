
import React from 'react';

interface PasswordStrengthIndicatorProps {
  strength: number; // 0 to 4
}

const strengthLevels = [
  { text: '', color: 'bg-zinc-200 dark:bg-zinc-600', width: 'w-0' },
  { text: 'Weak', color: 'bg-red-500', width: 'w-1/4' },
  { text: 'Medium', color: 'bg-yellow-500', width: 'w-1/2' },
  { text: 'Strong', color: 'bg-blue-500', width: 'w-3/4' },
  { text: 'Very Strong', color: 'bg-green-500', width: 'w-full' },
];

const PasswordStrengthIndicator: React.FC<PasswordStrengthIndicatorProps> = ({ strength }) => {
  const level = strengthLevels[strength] || strengthLevels[0];

  if (strength === 0) return null;

  return (
    <div className="mt-2">
      <div className="w-full bg-zinc-200 dark:bg-zinc-600 rounded-full h-1.5">
        <div
          className={`h-1.5 rounded-full transition-all duration-300 ${level.color} ${level.width}`}
        ></div>
      </div>
      <p className={`text-xs mt-1 text-right font-medium ${
          strength === 1 ? 'text-red-500' : 
          strength === 2 ? 'text-yellow-500 dark:text-yellow-400' :
          strength === 3 ? 'text-blue-500 dark:text-blue-400' :
          strength === 4 ? 'text-green-500' :
          'text-zinc-500 dark:text-zinc-400'
      }`}>
        {level.text}
      </p>
    </div>
  );
};

export default PasswordStrengthIndicator;