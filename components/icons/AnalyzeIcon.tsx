
import React from 'react';

const AnalyzeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 20 20" 
    fill="currentColor" 
    {...props}>
    <path d="M10 3.5a1.5 1.5 0 013 0V4a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1.268a1.75 1.75 0 00-1.75 1.75v1.268a1 1 0 01-1 1h-3a1 1 0 01-1-1v-3a1 1 0 00-1-1H5a1 1 0 01-1-1V8a1.75 1.75 0 00-1.75-1.75H1.5a1 1 0 01-1-1V3.5a1 1 0 011-1h1.268a1.75 1.75 0 001.75-1.75V.5a1 1 0 011-1h3a1 1 0 011 1v1.268A1.75 1.75 0 0010 3.5zM4.5 8a1 1 0 00-1 1v3a1 1 0 001 1h3a1 1 0 001-1v-3a1 1 0 00-1-1h-3zM8 1.5V4a1 1 0 001 1h3a1 1 0 001-1V1.5h-5z" />
  </svg>
);

export default AnalyzeIcon;
