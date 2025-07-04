
import React from 'react';
import { motion } from 'motion/react';
import MagnifyingGlassIcon from './icons/MagnifyingGlassIcon';
import ShieldLockIcon from './icons/ShieldLockIcon';
import SparklesIcon from './icons/SparklesIcon';

interface AboutUsPageProps {
  onNavigate: (page: string) => void;
}

const AboutUsPage: React.FC<AboutUsPageProps> = ({ onNavigate }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <div className="py-16 sm:py-32 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-rose-400/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-400/5 rounded-full blur-[120px]" />
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-6xl mx-auto space-y-24 sm:space-y-32 px-4 sm:px-6 relative z-10"
      >
        {/* Hero Section: The Mission */}
        <motion.header variants={itemVariants} className="text-center space-y-6 sm:space-y-8">
          <div className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 bg-stone-100 dark:bg-zinc-900 rounded-full text-xs sm:text-sm font-black text-stone-500 dark:text-zinc-400 uppercase tracking-widest mb-2 sm:mb-4">
            Our Mission
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-stone-800 dark:text-zinc-50 leading-[1.1] sm:leading-[0.9] tracking-tighter">
            Empowering <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-300 dark:from-purple-400 dark:to-pink-400">Careers</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-stone-500 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed font-medium">
            In today’s world of Applicant Tracking Systems (ATS), exceptional talent too often goes unnoticed. ResumeFlow was built to level the playing field, giving every job seeker the tools to showcase their true potential.
          </p>
        </motion.header>

        {/* Section 2: The Technology */}
        <motion.section variants={itemVariants} className="text-center space-y-8 sm:space-y-10">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-stone-800 dark:text-zinc-50 tracking-tighter leading-tight">
            The AI Advantage
          </h2>
          <p className="text-lg sm:text-xl text-stone-500 dark:text-zinc-400 max-w-4xl mx-auto leading-relaxed font-medium">
            Experience next-level resume analysis powered by cutting-edge artificial intelligence. Our advanced models go far beyond simple keyword scanners—delving into structure, language impact, and formatting precision.
          </p>
          <div className="h-1 w-24 bg-gradient-to-r from-rose-400 to-orange-300 dark:from-purple-400 dark:to-pink-400 mx-auto rounded-full" />
        </motion.section>

        {/* Section 3: Our Commitment */}
        <motion.section variants={itemVariants} className="space-y-12 sm:space-y-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-center text-stone-800 dark:text-zinc-50 tracking-tight">Building Trust, One Resume at a Time</h2>
          <div className="grid md:grid-cols-3 gap-8 sm:gap-10">
            {[
              {
                icon: <MagnifyingGlassIcon className="h-6 w-6 sm:h-8 sm:w-8 text-rose-500 dark:text-purple-400" />,
                title: "Transparency",
                desc: "We believe you should know what our AI checks for. Our process is open and clear."
              },
              {
                icon: <ShieldLockIcon className="h-6 w-6 sm:h-8 sm:w-8 text-orange-500 dark:text-pink-400" />,
                title: "Privacy & Security",
                desc: "Your resume data is handled securely and confidentially. We never share your data."
              },
              {
                icon: <SparklesIcon className="h-6 w-6 sm:h-8 sm:w-8 text-rose-500 dark:text-purple-400" />,
                title: "Continuous Growth",
                desc: "The job market evolves, and so do we. We're constantly refining our analysis engine."
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white dark:bg-zinc-900 p-8 sm:p-10 rounded-[2rem] sm:rounded-[2.5rem] border border-stone-200 dark:border-zinc-800 shadow-xl sm:shadow-2xl space-y-6 transition-all duration-300"
              >
                <div className="flex items-center justify-center h-16 w-16 sm:h-20 sm:w-20 rounded-2xl sm:rounded-3xl bg-stone-50 dark:bg-zinc-800 border border-stone-100 dark:border-zinc-700 shadow-inner">
                  {item.icon}
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-stone-800 dark:text-zinc-100 tracking-tight">{item.title}</h3>
                <p className="text-base sm:text-lg text-stone-500 dark:text-zinc-400 leading-relaxed font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Final Call-to-Action */}
        <motion.section variants={itemVariants} className="text-center space-y-8 sm:space-y-10 pt-8 sm:pt-12">
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-black text-stone-800 dark:text-zinc-100 tracking-tighter leading-tight">Ready to Accelerate <br /> Your Career?</h2>
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(168, 85, 247, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('upload')}
            className="bg-stone-900 dark:bg-white text-white dark:text-zinc-900 font-black py-4 px-8 sm:py-6 sm:px-16 rounded-full text-lg sm:text-2xl shadow-2xl hover:opacity-95 transition-all w-full sm:w-auto">
            Analyze Your Resume Now
          </motion.button>
        </motion.section>
      </motion.div>
    </div>
  );
};

export default AboutUsPage;
