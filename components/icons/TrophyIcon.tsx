import React from 'react';

const TrophyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9a9 9 0 00-9 9h27a9 9 0 00-9-9z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15.75L12 18.75" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9.75a4.5 4.5 0 014.5 4.5v1.5H7.5v-1.5a4.5 4.5 0 014.5-4.5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 9.75V6.75a4.5 4.5 0 00-9 0v3" />
    </svg>
);

export default TrophyIcon;
