import React from 'react';

const RobotIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={1.5} 
    stroke="currentColor" 
    {...props}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 6.75A2.25 2.25 0 016.75 4.5h10.5a2.25 2.25 0 012.25 2.25v10.5a2.25 2.25 0 01-2.25 2.25H6.75a2.25 2.25 0 01-2.25-2.25V6.75z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 10.5h.008v.008H9v-.008zM15 10.5h.008v.008H15v-.008z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 14.25h4.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5V2.25" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 3.375L12 2.25" />
  </svg>
);

export default RobotIcon;
