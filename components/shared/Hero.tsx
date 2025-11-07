
import React from 'react';
import HeroIllustration from '../icons/HeroIllustration';

interface HeroProps {
    onNavigate: (page: string) => void;
    onViewSampleReport: () => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate, onViewSampleReport }) => {
    return (
        <section className="bg-zinc-50/70 dark:bg-zinc-950/70">
            <div className="container mx-auto px-6 py-20 lg:py-24">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="text-center lg:text-left">
                        <h1 className="text-4xl md:text-6xl font-extrabold text-zinc-900 dark:text-zinc-50 leading-tight">
                            Get Your Resume <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">AI-Analyzed</span> in Seconds
                        </h1>
                        <p className="mt-6 text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto lg:mx-0">
                            Upload your resume and our advanced AI will provide you with instant, actionable feedback to help you stand out and land your dream job.
                        </p>
                        <div className="mt-10 flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4">
                            <button 
                                onClick={() => onNavigate('/ResumeAnalyze')}
                                className="bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-3 px-8 rounded-full text-lg hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-xl w-full sm:w-auto">
                                Analyze My Resume
                            </button>
                            <button 
                                onClick={onViewSampleReport}
                                className="group text-zinc-800 dark:text-zinc-200 font-semibold py-3 px-8 rounded-full text-lg transition-all duration-300 w-full sm:w-auto text-center flex items-center justify-center gap-2 border-2 border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                                View a Sample Report <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                            </button>
                        </div>
                    </div>
                    <div className="hidden lg:flex justify-center items-center">
                        <HeroIllustration className="w-full max-w-md text-zinc-300 dark:text-zinc-700" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;