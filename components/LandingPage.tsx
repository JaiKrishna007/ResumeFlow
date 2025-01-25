import React from 'react';
import { motion } from 'motion/react';
import Hero from './Hero';
import ClockIcon from './icons/ClockIcon';
import ShieldCheckIcon from './icons/ShieldCheckIcon';
import TrendingUpIcon from './icons/TrendingUpIcon';
import UploadIcon from './icons/UploadIcon';
import RobotIcon from './icons/RobotIcon';
import ChartIcon from './icons/ChartIcon';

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
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 selection:bg-rose-400/30 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[20%] left-[-10%] w-[40%] h-[40%] bg-rose-400/10 dark:bg-purple-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] bg-orange-400/10 dark:bg-pink-500/5 rounded-full blur-[120px]" />
      </div>

      <main className="relative z-10">
        <Hero onNavigate={onNavigate} onViewSampleReport={onViewSampleReport} />

        {/* Why Use Section */}
        <section className="py-24 sm:py-32 container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center space-y-4 mb-20"
            >
              <h2 className="text-4xl sm:text-6xl font-black text-stone-800 dark:text-zinc-50 tracking-tight">
                  Why <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-300 dark:from-purple-400 dark:to-pink-400">ResumeFlow?</span>
              </h2>
              <p className="text-lg sm:text-xl text-stone-500 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
                We bridge the gap between your talent and the recruiter's desk.
              </p>
            </motion.div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid md:grid-cols-3 gap-8"
            >
                {[
                  {
                    icon: ClockIcon,
                    color: "purple",
                    title: "Instant Feedback",
                    desc: "No more waiting. Get comprehensive analysis on formatting, keywords, and impact in real-time."
                  },
                  {
                    icon: ShieldCheckIcon,
                    color: "pink",
                    title: "ATS Optimization",
                    desc: "Learn how to beat the Applicant Tracking Systems that filter out most resumes before a human sees them."
                  },
                  {
                    icon: TrendingUpIcon,
                    color: "blue",
                    title: "Career Growth",
                    desc: "Craft a resume that not only gets you the interview but also positions you for long-term career success."
                  }
                ].map((feature, idx) => (
                  <motion.div 
                      key={idx}
                      variants={itemVariants}
                      whileHover={{ y: -10 }}
                      className="bg-stone-50 dark:bg-zinc-900/50 p-10 rounded-[2.5rem] border border-stone-200 dark:border-zinc-800 shadow-xl hover:shadow-2xl transition-all duration-500 group"
                  >
                      <div className={`flex justify-center items-center mb-8 bg-stone-100 dark:bg-zinc-800 rounded-3xl h-16 w-16 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}>
                          <feature.icon className={`h-8 w-8 text-rose-500 dark:text-purple-400`} />
                      </div>
                      <h3 className="text-2xl font-black text-stone-800 dark:text-zinc-100 mb-4 tracking-tight">{feature.title}</h3>
                      <p className="text-stone-500 dark:text-zinc-400 leading-relaxed text-lg">{feature.desc}</p>
                  </motion.div>
                ))}
            </motion.div>
        </section>

        {/* How It Works */}
        <section className="bg-stone-50 dark:bg-zinc-900/30 py-24 sm:py-32 overflow-hidden">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center space-y-4 mb-24"
                >
                    <h2 className="text-4xl sm:text-6xl font-black text-stone-800 dark:text-zinc-50 tracking-tight">
                        A Simple <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-300 dark:from-purple-400 dark:to-pink-400">Path</span>
                    </h2>
                    <p className="text-lg sm:text-xl text-stone-500 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
                      Three steps to a resume that recruiters will love.
                    </p>
                </motion.div>
                
                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute top-0 bottom-0 left-6 md:left-1/2 -translate-x-1/2 w-1 bg-stone-200 dark:bg-zinc-800 hidden md:block rounded-full" />
                    
                    <div className="space-y-24">
                        {howItWorksSteps.map((step, index) => {
                            const Icon = step.icon;
                            const isEven = index % 2 === 0;

                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                    className={`relative flex flex-col md:flex-row ${isEven ? "" : "md:flex-row-reverse"} items-center w-full`}
                                >
                                    {/* Content Card */}
                                    <div className="md:w-[45%] w-full">
                                        <motion.div 
                                          whileHover={{ scale: 1.02 }}
                                          className="p-10 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-stone-200 dark:border-zinc-800 shadow-2xl hover:shadow-purple-500/10 transition-all duration-500"
                                        >
                                            <div className="flex items-center gap-6 mb-6">
                                                <div className="flex-shrink-0 flex items-center justify-center h-14 w-14 rounded-2xl bg-gradient-to-br from-rose-400 to-orange-300 dark:from-purple-400 dark:to-pink-400 text-white shadow-lg">
                                                    <Icon className="h-7 w-7" />
                                                </div>
                                                <h3 className="text-2xl font-black text-stone-800 dark:text-zinc-100 tracking-tight">{step.title}</h3>
                                            </div>
                                            <p className="text-lg text-stone-500 dark:text-zinc-400 leading-relaxed">{step.description}</p>
                                        </motion.div>
                                    </div>
                                    
                                    {/* Center Dot */}
                                    <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-0 md:top-1/2 -translate-y-1/2 z-10 hidden md:block">
                                        <motion.div 
                                          whileHover={{ scale: 1.2, rotate: 360 }}
                                          className="w-14 h-14 rounded-full bg-stone-900 dark:bg-white flex items-center justify-center text-white dark:text-zinc-900 font-black text-xl shadow-2xl border-4 border-white dark:border-zinc-950 transition-transform duration-500"
                                        >
                                            {index + 1}
                                        </motion.div>
                                    </div>

                                    {/* Spacer for Desktop */}
                                    <div className="hidden md:block md:w-[10%]" />
                                    <div className="hidden md:block md:w-[45%]" />
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
      </main>

      <footer className="bg-stone-50 dark:bg-zinc-900 py-20 border-t border-stone-200 dark:border-zinc-800">
        <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-12">
                <div className="flex flex-col items-center md:items-start gap-4">
                  <div className="flex items-center gap-3">
                      <span className="text-2xl font-black text-stone-800 dark:text-zinc-100 tracking-tight">ResumeFlow</span>
                  </div>
                  <p className="text-stone-400 dark:text-zinc-400 max-w-xs text-center md:text-left font-medium">
                    The world's most advanced AI resume analyzer. Beat the ATS and land more interviews.
                  </p>
                </div>
                <div className="flex flex-col items-center md:items-end gap-6">
                  <div className="flex gap-10 text-lg font-bold text-stone-500 dark:text-zinc-300">
                      <a href="#" className="hover:text-rose-500 dark:hover:text-purple-400 transition-colors">Privacy</a>
                      <a href="#" className="hover:text-rose-500 dark:hover:text-purple-400 transition-colors">Terms</a>
                      <a href="#" className="hover:text-rose-500 dark:hover:text-purple-400 transition-colors">Contact</a>
                  </div>
                  <p className="text-stone-400 dark:text-zinc-400 font-medium">
                      &copy; {new Date().getFullYear()} ResumeFlow. Crafted with passion.
                  </p>
                </div>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
