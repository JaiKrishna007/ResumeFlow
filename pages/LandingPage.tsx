import React, { useRef, useEffect, useState } from 'react';
import Hero from '../components/shared/Hero';
import ClockIcon from '../components/icons/ClockIcon';
import ShieldCheckIcon from '../components/icons/ShieldCheckIcon';
import TrendingUpIcon from '../components/icons/TrendingUpIcon';
import UploadIcon from '../components/icons/UploadIcon';
import RobotIcon from '../components/icons/RobotIcon';
import ChartIcon from '../components/icons/ChartIcon';

interface LandingPageProps {
  onNavigate: (page: string) => void;
  onViewSampleReport: () => void;
}

const howItWorksSteps = [
  {
    icon: UploadIcon,
    title: 'Upload Your Resume',
    description: 'Simply drag and drop or select your resume file. We accept PDF, DOC, and DOCX formats. Your data is processed securely.'
  },
  {
    icon: RobotIcon,
    title: 'AI-Powered Analysis',
    description: 'Our intelligent system scans for ATS compatibility, keyword relevance, structural integrity, and impactful language.'
  },
  {
    icon: ChartIcon,
    title: 'Receive Actionable Insights',
    description: 'Get a comprehensive report with scores and concrete suggestions to improve your resume and boost your interview chances.'
  }
];

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate, onViewSampleReport }) => {
  // Refs for animated elements
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);
  const howItWorksRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Visibility states
  const [isCard1Visible, setIsCard1Visible] = useState(false);
  const [isCard2Visible, setIsCard2Visible] = useState(false);
  const [isCard3Visible, setIsCard3Visible] = useState(false);
  const [isHowItWorksVisible, setIsHowItWorksVisible] = useState(false);
  const [visibleSteps, setVisibleSteps] = useState<boolean[]>(Array(howItWorksSteps.length).fill(false));
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const { target, isIntersecting } = entry;
          
          if (target === card1Ref.current) {
             if (isIntersecting) setIsCard1Visible(true); else setIsCard1Visible(false);
          }
          if (target === card2Ref.current) {
             if (isIntersecting) setIsCard2Visible(true); else setIsCard2Visible(false);
          }
          if (target === card3Ref.current) {
             if (isIntersecting) setIsCard3Visible(true); else setIsCard3Visible(false);
          }
          if (target === howItWorksRef.current) {
             if (isIntersecting) setIsHowItWorksVisible(true); else setIsHowItWorksVisible(false);
          }
          
          stepRefs.current.forEach((ref, index) => {
            if (target === ref) {
              setVisibleSteps(prev => {
                const newVisible = [...prev];
                newVisible[index] = isIntersecting;
                return newVisible;
              });
            }
          });
        });
      },
      { threshold: 0.2 }
    );
      
    const elementsToObserve = [card1Ref.current, card2Ref.current, card3Ref.current, howItWorksRef.current, ...stepRefs.current];
    elementsToObserve.forEach(el => {
        if(el) observer.observe(el);
    });

    return () => {
        elementsToObserve.forEach(el => {
            if(el) observer.unobserve(el);
        });
    }
  }, []);

  return (
    <>
      <main>
        <Hero onNavigate={onNavigate} onViewSampleReport={onViewSampleReport} />

        {/* Why Use Section */}
        <div className="py-24">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-zinc-800 dark:text-zinc-100 mb-12">Why Use ResumeFlow?</h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
                <div ref={card1Ref} className={`bg-zinc-50 dark:bg-zinc-800/50 p-8 rounded-xl border border-zinc-200 dark:border-zinc-700 shadow-md dark:shadow-black/20 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 ${isCard1Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="flex justify-center items-center mb-4 bg-purple-100 dark:bg-purple-900/50 rounded-full h-12 w-12 mx-auto">
                        <ClockIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-3">Instant Feedback</h3>
                    <p className="text-zinc-600 dark:text-zinc-400">No more waiting. Get comprehensive analysis on formatting, keywords, and impact in real-time.</p>
                </div>
                <div ref={card2Ref} className={`bg-zinc-50 dark:bg-zinc-800/50 p-8 rounded-xl border border-zinc-200 dark:border-zinc-700 shadow-md dark:shadow-black/20 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 delay-200 ${isCard2Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="flex justify-center items-center mb-4 bg-purple-100 dark:bg-purple-900/50 rounded-full h-12 w-12 mx-auto">
                        <ShieldCheckIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-3">ATS Optimization</h3>
                    <p className="text-zinc-600 dark:text-zinc-400">Learn how to beat the Applicant Tracking Systems that filter out most resumes before a human sees them.</p>
                </div>
                <div ref={card3Ref} className={`bg-zinc-50 dark:bg-zinc-800/50 p-8 rounded-xl border border-zinc-200 dark:border-zinc-700 shadow-md dark:shadow-black/20 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 delay-400 ${isCard3Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="flex justify-center items-center mb-4 bg-purple-100 dark:bg-purple-900/50 rounded-full h-12 w-12 mx-auto">
                        <TrendingUpIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-3">Career Growth</h3>
                    <p className="text-zinc-600 dark:text-zinc-400">Craft a resume that not only gets you the interview but also positions you for long-term career success.</p>
                </div>
            </div>
        </div>

        {/* How It Works - Line Theme */}
        <section ref={howItWorksRef} className="bg-white dark:bg-zinc-950 py-24 -mx-4 sm:-mx-6 overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
                <h2 className="text-3xl sm:text-4xl font-bold text-center text-zinc-800 dark:text-zinc-100 mb-20">
                    A Simple Path to a Better Resume
                </h2>
                <div className="relative">
                    {/* The vertical line */}
                    <div className="absolute top-0 bottom-0 left-4 md:left-1/2 -translate-x-1/2 w-1.5 bg-zinc-200 dark:bg-zinc-800">
                        <div
                            className={`h-full w-full bg-gradient-to-b from-purple-500 to-pink-500 transition-transform origin-top duration-1000 ease-out ${isHowItWorksVisible ? 'scale-y-100' : 'scale-y-0'}`}
                        ></div>
                    </div>
                    
                    <div className="space-y-16">
                        {howItWorksSteps.map((step, index) => {
                            const Icon = step.icon;
                            const isVisible = visibleSteps[index];
                            const isEven = index % 2 === 0;

                            return (
                                <div
                                    key={index}
                                    // FIX: The ref callback function must have a void return type. Wrapped in curly braces.
                                    ref={el => { stepRefs.current[index] = el; }}
                                    className={`relative md:flex ${isEven ? '' : 'md:flex-row-reverse'} items-center w-full`}
                                >
                                    {/* Content */}
                                    <div className="md:w-5/12 w-full">
                                        <div className={`pl-12 md:pl-0 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                                            <div className="p-6 bg-zinc-50/70 dark:bg-zinc-800/70 backdrop-blur-sm rounded-xl border border-zinc-200 dark:border-zinc-700 shadow-lg">
                                                <div className={`flex items-center gap-4 ${!isEven ? 'md:flex-row-reverse' : ''}`}>
                                                    <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400">
                                                        <Icon className="h-6 w-6" />
                                                    </div>
                                                    <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 text-left">{step.title}</h3>
                                                </div>
                                                <p className={`mt-3 text-zinc-600 dark:text-zinc-400 text-left ${!isEven ? 'md:text-right' : ''}`}>{step.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Spacer */}
                                    <div className="hidden md:block md:w-2/12"></div>
                                    
                                    {/* Dot on line */}
                                    <div className={`absolute top-1/2 -translate-y-1/2 left-4 md:left-1/2 -translate-x-1/2 transition-all duration-500 ${isVisible ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
                                        <div className="z-10 w-12 h-12 flex items-center justify-center bg-purple-600 text-white font-semibold text-lg rounded-full border-[6px] border-white dark:border-zinc-950 shadow-md">
                                            {index + 1}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-24 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30">
          <div className="container mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-900 dark:text-zinc-50 mb-6">
              Ready to Transform Your Resume?
            </h2>
            <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 mb-10 max-w-2xl mx-auto">
              Join thousands of job seekers who've improved their resumes and landed their dream jobs with AI-powered insights.
            </p>
            <button 
              onClick={() => onNavigate('/ResumeAnalyze')}
              className="bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-4 px-10 rounded-full text-lg sm:text-xl hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
            >
              Get Started Now - It's Free
            </button>
          </div>
        </section>

      </main>
      <footer className="bg-zinc-50 dark:bg-zinc-900 mt-12 py-8 border-t border-zinc-200 dark:border-zinc-800">
        <div className="container mx-auto px-4 sm:px-6 text-center text-zinc-500 dark:text-zinc-400">
            <p className="mb-4">&copy; {new Date().getFullYear()} ResumeFlow. All rights reserved.</p>
            <div className="flex justify-center space-x-6">
              <a href="#" className="hover:text-zinc-800 dark:hover:text-zinc-100 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-zinc-800 dark:hover:text-zinc-100 transition-colors">Terms of Service</a>
            </div>
        </div>
      </footer>
    </>
  );
};

export default LandingPage;
