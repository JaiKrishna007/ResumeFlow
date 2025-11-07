
import React, { useState, useMemo } from 'react';
import ChevronDownIcon from '../components/icons/ChevronDownIcon';
import MagnifyingGlassIcon from '../components/icons/MagnifyingGlassIcon';
import EnvelopeIcon from '../components/icons/EnvelopeIcon';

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
          <mark key={i} className="bg-purple-200 dark:bg-purple-800/70 text-zinc-900 dark:text-zinc-100 rounded px-1">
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
    <div className="border-b border-zinc-200 dark:border-zinc-700">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left py-5"
        aria-expanded={isOpen}
      >
        <span className="text-lg font-medium text-zinc-800 dark:text-zinc-100">
            <Highlight text={q} highlight={searchTerm} />
        </span>
        <ChevronDownIcon className={`h-6 w-6 text-zinc-500 dark:text-zinc-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <p className="pb-5 text-zinc-600 dark:text-zinc-400 pr-6">
          <Highlight text={a} highlight={searchTerm} />
        </p>
      </div>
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

  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-4xl mx-auto">
        <header className="text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-zinc-900 dark:text-zinc-50">Help Center & FAQs</h1>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
            Answers to common questions about your account and analysis reports.
          </p>
          <a href="mailto:support@resumeflow.com" className="mt-6 inline-flex items-center gap-2 text-purple-600 dark:text-purple-400 font-semibold py-2 px-4 rounded-lg border-2 border-purple-200 dark:border-purple-800 hover:bg-purple-50 dark:hover:bg-purple-900/40 transition-colors">
            <EnvelopeIcon className="h-5 w-5" />
            Contact Us
          </a>
        </header>

        <section className="mt-16">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search for help topics..."
              className="w-full pl-12 pr-4 py-4 text-lg border border-zinc-300 dark:border-zinc-700 rounded-xl bg-white dark:bg-zinc-800 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition shadow-sm"
            />
          </div>
        </section>

        <section className="mt-16 space-y-12">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map(category => (
              <div key={category.category}>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-4 pb-2 border-b-2 border-purple-500 dark:border-purple-600">
                  {category.category}
                </h2>
                <div className="space-y-2">
                  {category.questions.map((q) => <AccordionItem key={q.q} q={q.q} a={q.a} searchTerm={searchTerm} />)}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700">
                <p className="text-xl font-semibold text-zinc-800 dark:text-zinc-100">No results found</p>
                <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                    We couldn't find any FAQs matching your search. Please try different keywords or contact support.
                </p>
            </div>
          )}
        </section>
        
        <section className="mt-24 text-center bg-zinc-100 dark:bg-zinc-900 p-8 sm:p-10 rounded-2xl border border-zinc-200 dark:border-zinc-800">
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-100">Ready to Improve Your Resume?</h2>
          <div className="mt-6">
            <button 
              onClick={() => onNavigate('/ResumeAnalyze')}
              className="bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-3 px-8 rounded-full text-lg hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-md">
              Analyze Your Resume Now
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HelpCenterPage;
