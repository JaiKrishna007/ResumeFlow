
import React, { useRef, useEffect, useState } from 'react';
import MagnifyingGlassIcon from '../components/icons/MagnifyingGlassIcon';
import ShieldLockIcon from '../components/icons/ShieldLockIcon';
import SparklesIcon from '../components/icons/SparklesIcon';

interface AboutUsPageProps {
  onNavigate: (page: string) => void;
}

const AboutUsPage: React.FC<AboutUsPageProps> = ({ onNavigate }) => {
  const headerRef = useRef<HTMLDivElement>(null);
  const techRef = useRef<HTMLElement>(null);
  const commitmentRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  const [isHeaderVisible, setIsHeaderVisible] = useState(false);
  const [isTechVisible, setIsTechVisible] = useState(false);
  const [isCommitmentVisible, setIsCommitmentVisible] = useState(false);
  const [isCtaVisible, setIsCtaVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === headerRef.current) setIsHeaderVisible(true);
            if (entry.target === techRef.current) setIsTechVisible(true);
            if (entry.target === commitmentRef.current) setIsCommitmentVisible(true);
            if (entry.target === ctaRef.current) setIsCtaVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = [headerRef, techRef, commitmentRef, ctaRef];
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
      <div className="max-w-4xl mx-auto space-y-24">

        {/* Hero Section: The Mission */}
        <header
          ref={headerRef}
          className={`text-center transition-all duration-500 ease-out ${isHeaderVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold text-zinc-900 dark:text-zinc-50 leading-tight">
            Our Mission: Empowering Your Career Journey
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
            In today’s world of Applicant Tracking Systems (ATS), exceptional talent too often goes unnoticed. ResumeFlow was built to change that—leveling the playing field and giving every job seeker the tools to showcase their true potential, stand out from the crowd, and land the interview they deserve.
          </p>
        </header>

        {/* Section 2: The Technology */}
        <section
          ref={techRef}
          className={`text-center transition-all duration-500 ease-out delay-100 ${isTechVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
            <h2 className="text-3xl font-bold text-zinc-800 dark:text-zinc-100 mb-4">
                The AI Advantage
            </h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
                Experience next-level resume analysis powered by cutting-edge artificial intelligence. Our advanced models go far beyond simple keyword scanners—delving into structure, language impact, and formatting precision to highlight your strengths and give you a powerful competitive edge.
            </p>
        </section>

        {/* Section 3: Our Commitment */}
        <section
          ref={commitmentRef}
          className={`transition-all duration-500 ease-out delay-200 ${isCommitmentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <h2 className="text-3xl font-bold text-center text-zinc-800 dark:text-zinc-100 mb-12">Building Trust, One Resume at a Time</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-white dark:bg-zinc-800/50 p-8 rounded-xl border border-zinc-200 dark:border-zinc-700 shadow-md">
              <div className="flex justify-center items-center mb-4 bg-purple-100 dark:bg-purple-900/50 rounded-full h-12 w-12 mx-auto">
                <MagnifyingGlassIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-3">Transparency</h3>
              <p className="text-zinc-600 dark:text-zinc-400">We believe you should know what our AI checks for. Our "How It Works" page provides a clear breakdown of our analysis process.</p>
            </div>
            <div className="bg-white dark:bg-zinc-800/50 p-8 rounded-xl border border-zinc-200 dark:border-zinc-700 shadow-md">
              <div className="flex justify-center items-center mb-4 bg-purple-100 dark:bg-purple-900/50 rounded-full h-12 w-12 mx-auto">
                <ShieldLockIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-3">Privacy & Security</h3>
              <p className="text-zinc-600 dark:text-zinc-400">Your resume data is handled securely and confidentially. We use it solely for your analysis and never share it.</p>
            </div>
            <div className="bg-white dark:bg-zinc-800/50 p-8 rounded-xl border border-zinc-200 dark:border-zinc-700 shadow-md">
              <div className="flex justify-center items-center mb-4 bg-purple-100 dark:bg-purple-900/50 rounded-full h-12 w-12 mx-auto">
                <SparklesIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-3">Continuous Improvement</h3>
              <p className="text-zinc-600 dark:text-zinc-400">The job market evolves, and so do we. We're committed to constantly refining our analysis engine to keep up with industry trends.</p>
            </div>
          </div>
        </section>

        {/* Final Call-to-Action */}
        <section
          ref={ctaRef}
          className={`text-center transition-all duration-500 ease-out delay-300 ${isCtaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-zinc-100">Ready to see how the future of resume analysis can accelerate your career?</h2>
          <div className="mt-8">
            <button 
              onClick={() => onNavigate('/ResumeAnalyze')}
              className="bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-3 px-8 sm:py-4 sm:px-10 rounded-full text-lg sm:text-xl hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-xl">
              Analyze Your Resume Now
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutUsPage;
