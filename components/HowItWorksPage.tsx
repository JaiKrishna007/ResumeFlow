
import React from 'react';
import { motion } from 'motion/react';
import UploadIcon from './icons/UploadIcon';
import RobotIcon from './icons/RobotIcon';
import ChartIcon from './icons/ChartIcon';

interface HowItWorksPageProps {
  onNavigate: (page: string) => void;
}

const HowItWorksPage: React.FC<HowItWorksPageProps> = ({ onNavigate }) => {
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
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-400/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-400/5 rounded-full blur-[120px]" />
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-6xl mx-auto space-y-24 sm:space-y-32 px-4 sm:px-6 relative z-10"
      >
        <motion.header variants={itemVariants} className="text-center space-y-6 sm:space-y-8">
          <div className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 bg-stone-100 dark:bg-zinc-900 rounded-full text-xs sm:text-sm font-black text-stone-500 dark:text-zinc-400 uppercase tracking-widest mb-2 sm:mb-4">
            The Process
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-stone-800 dark:text-zinc-50 leading-[1.1] sm:leading-[0.9] tracking-tighter">
            How <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-300 dark:from-purple-400 dark:to-pink-400">ResumeFlow</span> Works
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-stone-500 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed font-medium">
            We use advanced AI models to simulate the screening process of modern Applicant Tracking Systems (ATS), giving you the inside edge.
          </p>
        </motion.header>

        {/* The 3-Step Process */}
        <div className="space-y-24 sm:space-y-32">
          {[
            {
              icon: <UploadIcon className="h-8 w-8 sm:h-12 sm:w-12 text-white" />,
              title: "1. Secure Upload & Parsing",
              desc: "Upload your resume in PDF or DOCX format. Our system securely extracts and structures your data into a machine-readable format for deep analysis."
            },
            {
              icon: <RobotIcon className="h-8 w-8 sm:h-12 sm:w-12 text-white" />,
              title: "2. AI Assessment & Scoring",
              desc: "Our AI evaluates your resume against hundreds of ATS rules, checking for formatting, keyword density, and impact. It mimics a recruiter's first pass."
            },
            {
              icon: <ChartIcon className="h-8 w-8 sm:h-12 sm:w-12 text-white" />,
              title: "3. Actionable Insights",
              desc: "Receive a comprehensive report with your ATS score, missing keywords, and specific suggestions to improve your resume's impact and clarity."
            }
          ].map((step, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="flex flex-col md:flex-row items-center gap-8 sm:gap-16 text-center md:text-left group"
            >
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="flex-shrink-0"
              >
                <div className="flex items-center justify-center h-24 w-24 sm:h-32 sm:w-32 rounded-3xl sm:rounded-[2.5rem] bg-gradient-to-br from-rose-400 to-orange-300 dark:from-purple-400 dark:to-pink-400 shadow-2xl relative overflow-hidden">
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  {step.icon}
                </div>
              </motion.div>
              <div className="space-y-4 sm:space-y-6">
                <h3 className="text-2xl sm:text-4xl font-black text-stone-800 dark:text-zinc-100 tracking-tight">{step.title}</h3>
                <p className="text-lg sm:text-xl text-stone-500 dark:text-zinc-400 leading-relaxed max-w-2xl font-medium">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust-Building Summary */}
        <motion.section
          variants={itemVariants}
          className="bg-stone-50 dark:bg-zinc-900/50 p-8 sm:p-24 rounded-[2.5rem] sm:rounded-[3rem] border border-stone-200 dark:border-zinc-800 shadow-xl sm:shadow-2xl space-y-12 sm:space-y-16 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-rose-400/5 rounded-full blur-3xl" />
          <h2 className="text-3xl sm:text-5xl font-black text-center text-stone-800 dark:text-zinc-50 tracking-tight relative z-10">What Our AI Checks For</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative z-10">
            {[
              "Structural Compliance",
              "Action Verb Analysis",
              "Keyword Matching",
              "Formatting Consistency"
            ].map((check, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10, scale: 1.05, backgroundColor: "rgba(168, 85, 247, 0.05)" }}
                className="p-6 sm:p-8 rounded-[2rem] bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 shadow-lg sm:shadow-xl text-center transition-all duration-300"
              >
                <p className="text-base sm:text-lg font-black text-stone-700 dark:text-zinc-200 tracking-tight">{check}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Final Call-to-Action */}
        <motion.section variants={itemVariants} className="text-center space-y-8 sm:space-y-10 pt-8 sm:pt-12">
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-black text-stone-800 dark:text-zinc-100 tracking-tighter leading-tight">Ready to Beat <br /> the ATS?</h2>
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(168, 85, 247, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('upload')}
            className="bg-stone-900 dark:bg-white text-white dark:text-zinc-900 font-black py-4 px-8 sm:py-6 sm:px-16 rounded-full text-lg sm:text-2xl shadow-2xl hover:opacity-95 transition-all w-full sm:w-auto">
            Analyze My Resume Now
          </motion.button>
        </motion.section>
      </motion.div>
    </div>
  );
};

export default HowItWorksPage;
