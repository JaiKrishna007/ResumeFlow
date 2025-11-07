
import React, { useRef, useEffect, useState } from 'react';
import UploadIcon from '../components/icons/UploadIcon';
import RobotIcon from '../components/icons/RobotIcon';
import ChartIcon from '../components/icons/ChartIcon';

interface HowItWorksPageProps {
  onNavigate: (page: string) => void;
}

const HowItWorksPage: React.FC<HowItWorksPageProps> = ({ onNavigate }) => {
  // --- Animation Refs and States ---
  const headerRef = useRef<HTMLDivElement>(null);
  const step1Ref = useRef<HTMLDivElement>(null);
  const step2Ref = useRef<HTMLDivElement>(null);
  const step3Ref = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  const [isHeaderVisible, setIsHeaderVisible] = useState(false);
  const [isStep1Visible, setIsStep1Visible] = useState(false);
  const [isStep2Visible, setIsStep2Visible] = useState(false);
  const [isStep3Visible, setIsStep3Visible] = useState(false);
  const [isSummaryVisible, setIsSummaryVisible] = useState(false);
  const [isCtaVisible, setIsCtaVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === headerRef.current) setIsHeaderVisible(true);
            if (entry.target === step1Ref.current) setIsStep1Visible(true);
            if (entry.target === step2Ref.current) setIsStep2Visible(true);
            if (entry.target === step3Ref.current) setIsStep3Visible(true);
            if (entry.target === summaryRef.current) setIsSummaryVisible(true);
            if (entry.target === ctaRef.current) setIsCtaVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = [headerRef, step1Ref, step2Ref, step3Ref, summaryRef, ctaRef];
    elements.forEach(ref => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => {
      elements.forEach(ref => {
        if (ref.current) observer.unobserve(ref.current);
      });
    };
  }, []);

  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-5xl mx-auto">
        <header
          ref={headerRef}
          className={`text-center transition-all duration-700 ease-out ${isHeaderVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold text-zinc-900 dark:text-zinc-50 leading-tight">
            Understand the Analysis: How ResumeFlow Works
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
            We use a proprietary AI model to check your resume against the same criteria utilized by modern Applicant Tracking Systems (ATS).
          </p>
        </header>

        {/* The 3-Step Process */}
        <section className="mt-20 space-y-16">
          {/* Step 1 */}
          <div
            ref={step1Ref}
            className={`flex flex-col md:flex-row items-center gap-8 text-center md:text-left transition-all duration-700 ease-out ${isStep1Visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
          >
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-24 w-24 rounded-full bg-purple-100 dark:bg-purple-950/70 dark:border dark:border-purple-800/50 shadow-xl">
                <UploadIcon className="h-12 w-12 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">1. Secure Upload & Parsing</h3>
              <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
                You upload your resume (PDF or DOCX). Our system extracts and structures the raw data (experience, skills, dates) into a machine-readable format.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div
            ref={step2Ref}
            className={`flex flex-col md:flex-row items-center gap-8 text-center md:text-left transition-all duration-700 ease-out delay-150 ${isStep2Visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
          >
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-24 w-24 rounded-full bg-purple-100 dark:bg-purple-950/70 dark:border dark:border-purple-800/50 shadow-xl">
                <RobotIcon className="h-12 w-12 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">2. AI Assessment & Scoring</h3>
              <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
                Our AI runs a multi-point assessment checking for ATS compatibility, keyword density, and structure. This check mimics a recruiter's initial screen.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div
            ref={step3Ref}
            className={`flex flex-col md:flex-row items-center gap-8 text-center md:text-left transition-all duration-700 ease-out delay-150 ${isStep3Visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
          >
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-24 w-24 rounded-full bg-purple-100 dark:bg-purple-950/70 dark:border dark:border-purple-800/50 shadow-xl">
                <ChartIcon className="h-12 w-12 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">3. Deliver Actionable Feedback</h3>
              <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
                We calculate your scores and deliver a detailed, visual report showing your ATS Score, areas for improvement, and specific suggestions for better language.
              </p>
            </div>
          </div>
        </section>

        {/* Trust-Building Summary */}
        <section
          ref={summaryRef}
          className={`mt-24 bg-white dark:bg-zinc-900 p-6 sm:p-10 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-lg transition-all duration-700 ease-out ${isSummaryVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-zinc-800 dark:text-zinc-100">What Our AI Checks For</h2>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center text-zinc-700 dark:text-zinc-300">
            <div className="p-4 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
              <p className="font-semibold">Structural Compliance</p>
            </div>
             <div className="p-4 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
              <p className="font-semibold">Action Verb Analysis</p>
            </div>
             <div className="p-4 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
              <p className="font-semibold">Keyword Matching</p>
            </div>
             <div className="p-4 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
              <p className="font-semibold">Formatting Consistency</p>
            </div>
          </div>
        </section>

        {/* Final Call-to-Action */}
        <section
          ref={ctaRef}
          className={`mt-24 text-center transition-all duration-700 ease-out ${isCtaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-zinc-100">Ready to See Your Score?</h2>
          <div className="mt-8">
            <button 
              onClick={() => onNavigate('/ResumeAnalyze')}
              className="bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-3 px-8 sm:py-4 sm:px-10 rounded-full text-lg sm:text-xl hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-xl">
              Analyze My Resume Now
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HowItWorksPage;
