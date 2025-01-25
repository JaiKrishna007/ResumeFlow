
import React from 'react';

const ShieldLockIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    {...props}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12.75l1.5 1.5l3-3.75M12 21.75c-3.5 0-6.25-2-7.5-5.25c0-3.25 1.25-6.25 3.75-8.25c2.5-2 5.5-2.5 8-1.5c2.5 1 4 3.25 4 6.25c0 3-1.5 5.25-4 6.25c-1.5.5-3.5 1-5.5 1.5z"
    />
    <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 1.5L3.5 5.25v5.5c0 3.25 3.25 8 8.5 10c5.25-2 8.5-6.75 8.5-10v-5.5L12 1.5z"
    />
  </svg>
);

export default ShieldLockIcon;
