
import React, { useState, useEffect } from 'react';

interface ProgressRingProps {
  score: number; // 0-100
}

// Helper function to interpolate color from red -> yellow -> green
const getGradientColor = (score: number) => {
  const clampedScore = Math.max(0, Math.min(100, Math.round(score)));
  // Interpolate hue from red (0) to green (120)
  // Midpoint (yellow) is at hue 60
  const hue = (clampedScore / 100) * 120;
  return `hsl(${hue}, 90%, 45%)`;
};


const ProgressRing: React.FC<ProgressRingProps> = ({ score }) => {
  const [animatedValue, setAnimatedValue] = useState(0);
  
  const radius = 52;
  const stroke = 10;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;

  const strokeDashoffset = circumference - (animatedValue / 100) * circumference;
  const color = getGradientColor(animatedValue);

  // A single effect to drive the animation for both the ring and the number
  useEffect(() => {
    let startTimestamp: number | null = null;
    const animationDuration = 1200; // milliseconds
    
    // Get the starting value from the last animated frame, so animations can go up or down
    const startValue = animatedValue;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / animationDuration, 1);
      
      // Use an easing function for a smoother feel
      const easedProgress = 1 - Math.pow(1 - progress, 4); // easeOutQuart

      // Calculate the current value based on the start and target scores
      const currentValue = startValue + (score - startValue) * easedProgress;
      
      setAnimatedValue(currentValue);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setAnimatedValue(score); // Ensure it ends exactly on the target score
      }
    };
    
    const animationFrameId = requestAnimationFrame(step);

    // Cleanup function to cancel the animation if the component unmounts or score changes
    return () => cancelAnimationFrame(animationFrameId);

  }, [score]); // Rerun the animation when the score prop changes

  return (
    <div className="relative inline-flex items-center justify-center">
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
          stroke={color}
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference + ' ' + circumference}
          style={{ 
            strokeDashoffset, 
            strokeLinecap: 'round',
            // Color changes are smoothed with a CSS transition
            transition: 'stroke 0.2s ease-out' 
          }}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
      </svg>
      <span className="absolute text-2xl font-bold text-stone-700 dark:text-zinc-100">
        {Math.round(animatedValue)}
        <span className="text-sm font-medium text-stone-500 dark:text-zinc-400">%</span>
      </span>
    </div>
  );
};

export default ProgressRing;