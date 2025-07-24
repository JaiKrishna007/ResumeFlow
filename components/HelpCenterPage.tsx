
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ChevronDownIcon from './icons/ChevronDownIcon';
import MagnifyingGlassIcon from './icons/MagnifyingGlassIcon';
import EnvelopeIcon from './icons/EnvelopeIcon';

interface HelpCenterPageProps {
  onNavigate: (page: string) => void;
}

const faqData = [
  {
    category: 'Analysis & Scores',
    questions: [
      {
        q: "How is my Overall Score calculated?",
        a: "Your Overall Score is a weighted average of several sub-scores, including ATS Compatibility, Keyword Match, Structure & Format, Readability, and more. It's designed to give you a holistic view of your resume's effectiveness."
      },
      {
        q: "What is an ATS Score and why is it important?",
        a: "The ATS (Applicant Tracking System) Score measures how well a machine can read and parse your resume. Most large companies use ATS to filter candidates, so a high score is crucial to ensure a human recruiter ever sees your application."
      },
      {
        q: "My Keyword Score is low. How can I improve it?",
        a: "To improve your Keyword Score, carefully read the job description(s) you are targeting. Identify key skills, technologies, and action verbs used in the description and ensure they are naturally integrated into your resume's experience and skills sections."
      }
    ]
  },
  {
    category: 'Account & Security',
    questions: [
      {
        q: "Is my resume data secure?",
        a: "Yes. We take your privacy very seriously. Your resume is processed securely and is only used for the analysis you request. We do not share your data with third parties. For signed-in users, reports are stored securely in your personal account."
      },
      {
        q: "How do I change my password?",
        a: "You can change your password from the 'Profile Settings' page. You will be asked to enter your current password before setting a new one."
      },
      {
        q: "How do I delete my account?",
        a: "You can delete your account from the 'Danger Zone' section at the bottom of the 'Profile Settings' page. Please be aware that this action is permanent and will erase all your saved data and analysis history."
      }
    ]
  },
  {
    category: 'Technical Troubleshooting',
    questions: [
      {
        q: "Why won't my resume upload?",
        a: "Please ensure your file is in an accepted format (.pdf, .doc, .docx) and is under the 5MB size limit. If you continue to have issues, try converting your file to a different format (e.g., DOCX to PDF) and uploading again."
      },
      {
        q: "The analysis seems to be stuck. What should I do?",
        a: "Analysis can sometimes take up to a minute, especially for complex resumes. If it's been longer than that, please try refreshing the page and starting the upload process again. If the problem persists, please contact our support team."
      }
    ]
  }
];

const Highlight: React.FC<{ text: string; highlight: string }> = ({ text, highlight }) => {
  if (!highlight.trim()) {
    return <span>{text}</span>;
  }
  const regex = new RegExp(`(${highlight.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);
  return (
    <span>
      {parts.map((part, i) =>
        part.toLowerCase() === highlight.toLowerCase() ? (
          <mark key={i} className="bg-purple-200 dark:bg-purple-800/70 text-stone-800 dark:text-zinc-100 rounded px-1">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </span>
  );
};


const AccordionItem: React.FC<{ q: string; a: string; searchTerm: string; }> = ({ q, a, searchTerm }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-stone-200 dark:border-zinc-800 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left py-8 group"
        aria-expanded={isOpen}
      >
        <span className="text-xl font-black text-stone-700 dark:text-zinc-100 group-hover:text-rose-500 dark:group-hover:text-purple-400 transition-colors tracking-tight">
            <Highlight text={q} highlight={searchTerm} />
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0 ml-4"
        >
          <div className="h-10 w-10 rounded-full bg-stone-50 dark:bg-zinc-800 flex items-center justify-center border border-stone-100 dark:border-zinc-700 group-hover:border-rose-400 transition-colors">
            <ChevronDownIcon className="h-6 w-6 text-zinc-400" />
          </div>
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="accordion-content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-8 text-lg text-stone-500 dark:text-zinc-400 pr-12 leading-relaxed font-medium">
              <Highlight text={a} highlight={searchTerm} />
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


const HelpCenterPage: React.FC<HelpCenterPageProps> = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredFaqs = useMemo(() => {
    if (!searchTerm.trim()) {
      return faqData;
    }
    const lowercasedTerm = searchTerm.toLowerCase();
    return faqData
      .map(category => ({
        ...category,
        questions: category.questions.filter(
          q => q.q.toLowerCase().includes(lowercasedTerm) || q.a.toLowerCase().includes(lowercasedTerm)
        ),
      }))
      .filter(category => category.questions.length > 0);
  }, [searchTerm]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
        animate="visible"
        className="max-w-5xl mx-auto space-y-16 sm:space-y-24 px-4 sm:px-6 relative z-10"
      >
        <motion.header variants={itemVariants} className="text-center space-y-6 sm:space-y-8">
          <div className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 bg-stone-100 dark:bg-zinc-900 rounded-full text-xs sm:text-sm font-black text-stone-500 dark:text-zinc-400 uppercase tracking-widest mb-2 sm:mb-4">
            Support
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-stone-800 dark:text-zinc-50 leading-[1.1] sm:leading-[0.9] tracking-tighter">
            Help <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-300 dark:from-purple-400 dark:to-pink-400">Center</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-stone-500 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed font-medium">
            Everything you need to know about ResumeFlow, analysis reports, and account security.
          </p>
          <motion.a 
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            href="mailto:support@resumeflow.com" 
            className="inline-flex items-center gap-2 sm:gap-3 bg-white dark:bg-zinc-900 text-stone-800 dark:text-zinc-100 font-black py-3 px-6 sm:py-4 sm:px-10 rounded-xl sm:rounded-2xl border border-stone-200 dark:border-zinc-800 shadow-xl hover:border-rose-400 transition-all text-sm sm:text-base"
          >
            <EnvelopeIcon className="h-5 w-5 sm:h-6 sm:w-6 text-rose-500" />
            Contact Support
          </motion.a>
        </motion.header>

        <motion.section variants={itemVariants} className="relative">
          <div className="relative group">
            <MagnifyingGlassIcon className="absolute left-5 sm:left-6 top-1/2 -translate-y-1/2 h-6 w-6 sm:h-8 sm:w-8 text-zinc-400 group-focus-within:text-rose-400 transition-colors" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search for help topics..."
              className="w-full pl-14 sm:pl-16 pr-6 sm:pr-8 py-4 sm:py-6 text-lg sm:text-xl font-black border-2 border-stone-100 dark:border-zinc-800 rounded-full sm:rounded-[2.5rem] bg-white dark:bg-zinc-900 focus:ring-8 focus:ring-rose-400/10 focus:border-rose-400 transition-all shadow-xl sm:shadow-2xl placeholder:text-zinc-400"
            />
          </div>
        </motion.section>

        <motion.section variants={itemVariants} className="space-y-16 sm:space-y-20">
          <AnimatePresence mode="wait">
            {filteredFaqs.length > 0 ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-16 sm:space-y-20"
              >
                {filteredFaqs.map(category => (
                  <div key={category.category} className="space-y-6 sm:space-y-10">
                    <h2 className="text-2xl sm:text-3xl font-black text-stone-800 dark:text-zinc-100 tracking-tight flex items-center gap-3 sm:gap-4">
                      <span className="h-8 w-2 sm:h-10 bg-gradient-to-b from-rose-400 to-orange-300 dark:from-purple-400 dark:to-pink-400 rounded-full"></span>
                      {category.category}
                    </h2>
                    <div className="bg-white dark:bg-zinc-900/50 rounded-3xl sm:rounded-[2.5rem] border border-stone-100 dark:border-zinc-800 p-4 sm:p-8 shadow-xl sm:shadow-2xl">
                      {category.questions.map((q) => <AccordionItem key={q.q} q={q.q} a={q.a} searchTerm={searchTerm} />)}
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                key="no-results"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-24 sm:py-32 px-4 bg-stone-50 dark:bg-zinc-900/50 rounded-[2.5rem] sm:rounded-[3rem] border-2 border-dashed border-stone-200 dark:border-zinc-800"
              >
                <div className="h-20 w-20 sm:h-24 sm:w-24 bg-stone-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6 sm:mb-8">
                  <MagnifyingGlassIcon className="h-10 w-10 sm:h-12 sm:w-12 text-zinc-400" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-stone-800 dark:text-zinc-100 tracking-tight">No results found</h3>
                <p className="mt-3 sm:mt-4 text-lg sm:text-xl text-stone-500 dark:text-zinc-400 max-w-md mx-auto font-medium">
                    We couldn't find any FAQs matching "{searchTerm}". Please try different keywords or contact support.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>
        
        <motion.section 
          variants={itemVariants}
          className="text-center bg-stone-900 dark:bg-white p-8 sm:p-24 rounded-[2.5rem] sm:rounded-[3rem] shadow-2xl text-white dark:text-zinc-900 space-y-8 sm:space-y-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-rose-400/10 rounded-full blur-3xl" />
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tighter leading-tight relative z-10">Still have <br /> questions?</h2>
          <p className="text-lg sm:text-xl md:text-2xl text-white/70 dark:text-zinc-600 max-w-2xl mx-auto font-medium relative z-10">
            Our team is here to help you navigate your career journey. Reach out anytime.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 relative z-10">
            <motion.button 
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('upload')}
              className="w-full sm:w-auto bg-gradient-to-r from-rose-400 to-orange-300 dark:from-purple-400 dark:to-pink-400 text-white font-black py-4 px-8 sm:py-5 sm:px-12 rounded-full text-lg sm:text-xl shadow-2xl transition-all">
              Analyze Resume
            </motion.button>
            <motion.a 
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:support@resumeflow.com"
              className="w-full sm:w-auto bg-white/10 dark:bg-zinc-100 backdrop-blur-md text-white dark:text-zinc-900 font-black py-4 px-8 sm:py-5 sm:px-12 rounded-full text-lg sm:text-xl border border-white/20 dark:border-zinc-200 shadow-xl transition-all">
              Email Support
            </motion.a>
          </div>
        </motion.section>
      </motion.div>
    </div>
  );
};

export default HelpCenterPage;
