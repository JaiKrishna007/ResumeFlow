import React from 'react';

const LightbulbIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={1.5} 
    stroke="currentColor" 
    {...props}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 14.25h3m-6.75 4.5v-1.875a3.375 3.375 0 013.375-3.375h1.5a3.375 3.375 0 013.375 3.375v1.875m-7.5 0h7.5m-7.5 0l-1.125-1.5a1.125 1.125 0 011.664-1.664l.861.861m-1.664 1.664l.861-.861m7.5 0l1.125-1.5a1.125 1.125 0 00-1.664-1.664l-.861.861m1.664 1.664l-.861-.861m-3.75-2.25a3 3 0 00-3-3V4.5a3 3 0 013-3h1.5a3 3 0 013 3v.75a3 3 0 00-3 3v-1.5a1.5 1.5 0 00-1.5-1.5h-1.5a1.5 1.5 0 00-1.5 1.5v1.5z" />
  </svg>
);

export default LightbulbIcon;
