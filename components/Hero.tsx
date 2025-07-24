
import React from 'react';
import { motion } from 'motion/react';

interface HeroProps {
    onNavigate: (page: string) => void;
    onViewSampleReport: () => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate, onViewSampleReport }) => {
    return (
        <section className="bg-white dark:bg-zinc-950 overflow-hidden relative">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-400/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-400/5 rounded-full blur-[120px]" />
            </div>

            <div className="container mx-auto px-6 py-16 sm:py-24 lg:py-32 relative z-10">
                <div className="max-w-4xl mx-auto items-center">
                    <motion.div 
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-center space-y-6 sm:space-y-8"
                    >
                        <div className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 bg-stone-100 dark:bg-zinc-900 rounded-full text-xs sm:text-sm font-black text-stone-500 dark:text-zinc-400 uppercase tracking-widest mb-2 sm:mb-4">
                            AI-Powered Resume Analysis
                        </div>
                        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-stone-800 dark:text-zinc-50 leading-[1.1] sm:leading-[0.9] tracking-tighter">
                            Land Your <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-300 dark:from-purple-400 dark:to-pink-400">Dream Job</span> <br />
                            Faster.
                        </h1>
                        <p className="text-lg sm:text-xl md:text-2xl text-stone-500 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed font-medium">
                            Upload your resume and get instant, actionable feedback to stand out and land more interviews.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 pt-4">
                            <motion.button 
                                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(168, 85, 247, 0.3)" }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => onNavigate('upload')}
                                className="bg-stone-900 dark:bg-white text-white dark:text-zinc-900 font-black py-4 px-8 sm:py-5 sm:px-12 rounded-full text-lg sm:text-xl shadow-2xl hover:opacity-90 transition-all w-full sm:w-auto">
                                Analyze My Resume
                            </motion.button>
                            <motion.button 
                                whileHover={{ scale: 1.05, backgroundColor: "rgba(0,0,0,0.05)" }}
                                whileTap={{ scale: 0.95 }}
                                onClick={onViewSampleReport}
                                className="group text-stone-800 dark:text-zinc-100 font-black py-4 px-8 sm:py-5 sm:px-12 rounded-full text-lg sm:text-xl transition-all w-full sm:w-auto text-center flex items-center justify-center gap-2 sm:gap-3 border-4 border-stone-200 dark:border-zinc-800 hover:border-stone-300 dark:hover:border-zinc-700">
                                View Sample <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-2">→</span>
                            </motion.button>
                        </div>
                    </motion.div>
                    
                </div>
            </div>
        </section>
    );
};

export default Hero;
