
import React from 'react';

const ImproveIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 20 20" 
    fill="currentColor" 
    {...props}>
    <path fillRule="evenodd" d="M11.25 2.25c-1.895 0-3.428 1.533-3.428 3.428 0 1.246.666 2.336 1.647 2.943a2.25 2.25 0 013.562-2.943 3.428 3.428 0 00-1.781-3.428zM3.647 10.157a2.25 2.25 0 013.562-2.943 3.428 3.428 0 00-4.909 4.909 2.25 2.25 0 011.347-1.966zM12.647 15.157a2.25 2.25 0 013.562-2.943 3.428 3.428 0 00-4.909 4.909 2.25 2.25 0 011.347-1.966zM10 4.172a5.172 5.172 0 00-5.172 5.172A5.172 5.172 0 0010 14.516a5.172 5.172 0 005.172-5.172A5.172 5.172 0 0010 4.172z" clipRule="evenodd" />
    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.25 5.25a.75.75 0 000 1.5h1.5a.75.75 0 000-1.5h-1.5z" />
  </svg>
);

export default ImproveIcon;
