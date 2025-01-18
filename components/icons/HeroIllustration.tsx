
import React from 'react';

const HeroIllustration: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        viewBox="0 0 200 200" 
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor: '#a855f7', stopOpacity:1}} />
            <stop offset="100%" style={{stopColor: '#ec4899', stopOpacity:1}} />
            </linearGradient>
        </defs>
        
        {/* Abstract background shapes */}
        <path fill="currentColor" style={{opacity: 0.6}} d="M49.7,-57.8C62.8,-46.8,70.8,-30.2,74.5,-12.3C78.2,5.7,77.6,25,68.4,40.1C59.2,55.2,41.4,66,23.3,71.2C5.3,76.4,-13,76,-29.9,69.5C-46.8,63,-62.4,50.3,-70.2,34.2C-78,18.1,-78.2,-1.4,-71.7,-17.1C-65.2,-32.8,-52.1,-44.6,-38.3,-55.1C-24.5,-65.6,-10,-74.7,4.8,-78.3C19.6,-81.9,36.5,-80.7,49.7,-70.8" transform="translate(100 100) scale(1.1)" />
        <path fill="currentColor" style={{opacity: 0.4}} d="M49.7,-70.8C63.5,-62.4,73.3,-45.9,76.4,-29.1C79.5,-12.3,75.9,4.8,69.4,21.1C62.9,37.3,53.5,52.8,40,62.8C26.5,72.8,9,77.4,-8.6,77.3C-26.2,77.2,-43.9,72.4,-56.3,62.1C-68.7,51.8,-75.8,36,-77.8,19.6C-79.9,3.2,-76.9,-13.8,-68.8,-28.9C-60.7,-43.9,-47.5,-57,-33.1,-65.3C-18.7,-73.6,-3.1,-77.1,12.5,-78.7C28.1,-80.3,43.7,-80.3,49.7,-70.8" transform="translate(100 100) scale(0.9)" />

        {/* Central document icon */}
        <g transform="translate(60 55) scale(0.4)">
            <path d="M56 0H14C10.6863 0 8 2.68629 8 6V90C8 93.3137 10.6863 96 14 96H82C85.3137 96 88 93.3137 88 90V28L56 0Z" fill="url(#grad1)"/>
            <path d="M56 0V28H88" fill="#f472b6" fillOpacity="0.8"/>
        </g>
        
        {/* Analysis elements */}
        <circle cx="100" cy="95" r="4" fill="url(#grad1)" />
        <circle cx="125" cy="115" r="3" fill="url(#grad1)" />
        <circle cx="80" cy="130" r="2" fill="url(#grad1)" />
        <circle cx="110"cy="70" r="2.5" fill="url(#grad1)" />

        <path d="M 102 98 Q 115 105, 123 113" stroke="url(#grad1)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M 98 98 Q 88 110, 81 128" stroke="url(#grad1)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M 102 92 Q 105 80, 109 72" stroke="url(#grad1)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
);

export default HeroIllustration;