
import React, { useState, useEffect } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import ProgressRing from '../components/resume/ProgressRing';
import DownloadIcon from '../components/icons/DownloadIcon';
import CheckIcon from '../components/icons/CheckIcon';
import XIcon from '../components/icons/XIcon';
import UploadIcon from '../components/icons/UploadIcon';
import SaveIcon from '../components/icons/SaveIcon';
import ArrowRightIcon from '../components/icons/ArrowRightIcon';
import ArrowDownIcon from '../components/icons/ArrowDownIcon';
import BeakerIcon from '../components/icons/BeakerIcon';
import SkillScoreBar from '../components/resume/SkillScoreBar';
import ChevronDownIcon from '../components/icons/ChevronDownIcon';
import LightbulbIcon from '../components/icons/LightbulbIcon';


export interface AnalysisReport {
  candidateName: string;
  resumeTitle: string;
  overallScore: number;
  atsScore: number;
  keywordScore: number;
  structureScore: number;
  readabilityScore: number;
  toneScore: number;
  sentimentScore: number;
  quantificationScore: number;
  keywords: {
    found: string[];
    missing: string[];
  };
  atsChecks: {
    passed: string[];
    failed: string[];
  };
  languageExamples: {
    weak: string;
    strong: string;
  }[];
  skillScores: {
      skill: string;
      score: number;
  }[];
  generalTips: {
    formatting: string[];
    content: string[];
    tailoring: string[];
  };
  isSample?: boolean;
  originalFilename?: string;
}


interface AnalysisReportPageProps {
  isLoggedIn: boolean;
  onNavigate: (page: string) => void;
  jobRole: string | null;
  reportData: AnalysisReport | null;
  isAnalyzing: boolean;
  error: string | null;
}

const getGradientColor = (score: number) => {
  const clampedScore = Math.max(0, Math.min(100, score));
  const hue = (clampedScore / 100) * 120;
  return `hsl(${hue}, 90%, 45%)`;
};

const atsCheckDetails: { [key: string]: { explanation: string; advice: string[] } } = {
  'Standard Font Used': {
    explanation: 'ATS systems can struggle to parse fancy or custom fonts. Sticking to standard, web-safe fonts ensures maximum compatibility and that a recruiter sees a clean, readable document.',
    advice: [
      'Use common, easy-to-read fonts like Arial, Calibri, Helvetica, or Times New Roman.',
      'Ensure your font size is between 10-12 points for body text for optimal readability on screen and in print.'
    ]
  },
  'Consistent Formatting': {
    explanation: 'Inconsistent styles for headings, dates, or bullet points can confuse ATS parsers, leading to jumbled or lost information. This makes your experience hard to follow.',
    advice: [
      'Ensure all job titles, dates, and descriptions use the same font size, style (bold, italic), and indentation.',
      'Use your word processor\'s built-in styles to maintain consistency automatically across sections.'
    ]
  },
  'Clear Headings': {
    explanation: 'ATS relies on standard section headings (e.g., "Work Experience", "Education", "Skills") to understand the structure and content of your resume.',
    advice: [
      'Use conventional headings that are universally recognized. Avoid overly creative titles like "My Journey" or "Things I\'m Good At".',
      'For custom sections, use clear and descriptive titles like "Certifications" or "Projects" instead of vague ones.'
    ]
  },
  'Contact Information Parsable': {
    explanation: 'ATS needs to easily find your name, email, phone number, and location. Placing this information in a document header or footer can sometimes hide it from older parsers.',
    advice: [
      'Place your contact information at the top of the main document body, not in the header/footer section of your word processor.',
      'Avoid using icons for your phone or email, as ATS cannot read them. Spell out "Phone:" and "Email:" if you wish.'
    ]
  },
  'No Complex Graphics or Tables': {
    explanation: 'Images, charts, graphs, and complex table layouts are often unreadable by ATS, causing important information to be skipped entirely. This is a common reason for automatic rejection.',
    advice: [
      'Avoid using tables for layout. Use tabs or indentation to align text instead.',
      'If you have a portfolio with charts or graphics, link to it in your contact section rather than embedding images in the resume.'
    ]
  },
  'Standard Date Formatting': {
    explanation: 'Using a consistent and standard date format (e.g., "Month YYYY" or "MM/YYYY") helps the ATS correctly sequence your work history and calculate your years of experience.',
    advice: [
      'Use a single format for all dates, such as "Jan 2020 – Present". Avoid unusual formats.',
      'Always include both the start and end month and year for each role to provide a clear and complete timeline.'
    ]
  },
  'Proper Use of Bullet Points': {
    explanation: 'ATS parsers read standard bullet points (like solid circles or squares) most reliably. Using unconventional symbols or icons can cause the parser to skip important content under that point.',
    advice: [
      'Stick to standard round or square bullet points. Avoid using arrows, checkmarks, or other custom symbols.',
      'Ensure there is consistent indentation for all bullet points at the same level to maintain a clear hierarchy.'
    ]
  },
  'Absence of Headers/Footers': {
    explanation: 'Some ATS systems are configured to ignore content placed in the document\'s header and footer sections. Placing vital contact information there could mean the system never sees it.',
    advice: [
      'Always place your name and contact information at the very top of the main body of the page, not within the editable header area.',
      'Page numbers are generally acceptable in footers, but avoid putting anything else critical there.'
    ]
  },
  'File Naming Convention': {
    explanation: 'A professional file name makes your resume easy for recruiters to find and identify. A generic name like \'resume.pdf\' can get lost in a folder of hundreds of applications.',
    advice: [
      'Name your file clearly, such as \'FirstName-LastName-Resume.pdf\' or \'FirstName_LastName_Software_Engineer.pdf\'.',
      'Avoid using version numbers like \'resume_v3_final_final.pdf\'. Always send a clean, professionally named document.'
    ]
  },
};


const AnalysisLoadingSkeleton = () => (
    <div className="animate-pulse space-y-8">
        <header className="bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-lg border border-zinc-200 dark:border-zinc-700">
            <div className="h-8 bg-zinc-200 dark:bg-zinc-700 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded w-1/2"></div>
        </header>
        <div className="bg-white dark:bg-zinc-800 p-8 rounded-2xl shadow-md border border-zinc-200 dark:border-zinc-700 text-center">
            <div className="h-6 bg-zinc-200 dark:bg-zinc-700 rounded w-1/3 mx-auto mb-4"></div>
            <div className="h-24 w-40 bg-zinc-200 dark:bg-zinc-700 rounded-lg mx-auto mb-8"></div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                <div className="flex flex-col items-center"><div className="h-28 w-28 bg-zinc-200 dark:bg-zinc-700 rounded-full"></div><div className="h-6 w-3/4 mt-3 bg-zinc-200 dark:bg-zinc-700 rounded"></div></div>
                <div className="flex flex-col items-center"><div className="h-28 w-28 bg-zinc-200 dark:bg-zinc-700 rounded-full"></div><div className="h-6 w-3/4 mt-3 bg-zinc-200 dark:bg-zinc-700 rounded"></div></div>
                <div className="flex flex-col items-center"><div className="h-28 w-28 bg-zinc-200 dark:bg-zinc-700 rounded-full"></div><div className="h-6 w-3/4 mt-3 bg-zinc-200 dark:bg-zinc-700 rounded"></div></div>
            </div>
        </div>

        <div className="bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-md border border-zinc-200 dark:border-zinc-700 space-y-6">
            <div className="h-6 bg-zinc-200 dark:bg-zinc-700 rounded w-1/2"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="h-24 bg-zinc-100 dark:bg-zinc-700/50 rounded-lg"></div>
                <div className="h-24 bg-zinc-100 dark:bg-zinc-700/50 rounded-lg"></div>
                <div className="h-24 bg-zinc-100 dark:bg-zinc-700/50 rounded-lg"></div>
                <div className="h-24 bg-zinc-100 dark:bg-zinc-700/50 rounded-lg"></div>
            </div>
            <div className="space-y-4 pt-4">
                <div className="h-6 bg-zinc-200 dark:bg-zinc-700 rounded w-1/3 mb-2"></div>
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="space-y-2">
                        <div className="flex justify-between">
                            <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded w-1/4"></div>
                            <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded w-1/6"></div>
                        </div>
                        <div className="h-2 bg-zinc-200 dark:bg-zinc-700 rounded-full"></div>
                    </div>
                ))}
            </div>
        </div>

        {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-md border border-zinc-200 dark:border-zinc-700 space-y-4">
                <div className="h-6 bg-zinc-200 dark:bg-zinc-700 rounded w-1/2"></div>
                <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded w-3/4"></div>
                <div className="h-5 bg-zinc-200 dark:bg-zinc-700 rounded w-full mt-6"></div>
                <div className="h-5 bg-zinc-200 dark:bg-zinc-700 rounded w-full"></div>
            </div>
        ))}
    </div>
);

const AnalysisReportPage: React.FC<AnalysisReportPageProps> = ({ isLoggedIn, onNavigate, jobRole, reportData, isAnalyzing, error }) => {
  const [animatedOverallScore, setAnimatedOverallScore] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isDetailedScoringOpen, setIsDetailedScoringOpen] = useState(true);
  const [isTipsOpen, setIsTipsOpen] = useState(false);

  useEffect(() => {
    if (!reportData?.overallScore) return;

    let startTimestamp: number | null = null;
    const animationDuration = 1200;
    const targetScore = reportData.overallScore;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / animationDuration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 5); 
      const currentScore = Math.floor(easedProgress * targetScore);
      setAnimatedOverallScore(currentScore);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setAnimatedOverallScore(targetScore); 
      }
    };

    const animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [reportData?.overallScore]);

  const handleDownloadPdf = () => {
    const reportElement = document.getElementById('report-content');
    if (!reportElement || !reportData) return;

    const isDarkMode = document.documentElement.classList.contains('dark');

    setIsDownloading(true);
    html2canvas(reportElement, { 
      scale: 2, // Higher scale for better quality
      useCORS: true, 
      backgroundColor: isDarkMode ? '#09090b' : '#f9fafb' // zinc-950 or zinc-50
    }).then(canvas => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4'
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const ratio = canvasWidth / canvasHeight;
      const imgWidth = pdfWidth - 20; // with margin
      const imgHeight = imgWidth / ratio;
      
      let heightLeft = imgHeight;
      let position = 10; // top margin
      
      pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
      heightLeft -= (pdfHeight - 20);

      while (heightLeft > 0) {
        position -= (pdfHeight - 20);
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
        heightLeft -= (pdfHeight - 20);
      }
      
      const sanitizeFilename = (name: string) => {
        // Replaces characters that are invalid in Windows/macOS filenames
        return name.replace(/[\/\\?%*:|"<>]/g, '_');
      };

      const baseName = reportData.candidateName === 'Unknown Candidate'
        ? "Resume Analysis Report"
        : `${reportData.candidateName}'s Resume Analysis Report`;

      const fileName = `${sanitizeFilename(baseName)}.pdf`;

      pdf.save(fileName);
      setIsDownloading(false);
    }).catch((err) => {
      console.error("Error generating PDF:", err);
      setIsDownloading(false);
    });
  };


  if (isAnalyzing) {
    return <AnalysisLoadingSkeleton />;
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto text-center bg-white dark:bg-zinc-800 p-10 rounded-2xl shadow-lg border border-zinc-200 dark:border-zinc-700">
          <XIcon className="h-12 w-12 mx-auto text-red-500" />
          <h1 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100 mt-6">Analysis Failed</h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              {error}
          </p>
          <button
            onClick={() => onNavigate('/ResumeAnalyze')}
            className="mt-8 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-3 px-6 rounded-full hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-md">
            Try Again
          </button>
      </div>
    );
  }

  if (!reportData) {
    return (
      <div className="max-w-md mx-auto text-center bg-white dark:bg-zinc-800 p-10 rounded-2xl shadow-lg border border-zinc-200 dark:border-zinc-700">
          <UploadIcon className="h-12 w-12 mx-auto text-zinc-400 dark:text-zinc-500" />
          <h1 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100 mt-6">Analysis Not Found</h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              It looks like you haven't analyzed a resume yet, or there was an issue with the last analysis.
          </p>
          <button
            onClick={() => onNavigate('/ResumeAnalyze')}
            className="mt-8 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-3 px-6 rounded-full hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-md">
            Upload a Resume
          </button>
      </div>
    );
  }

  const { candidateName, overallScore, atsScore, keywordScore, structureScore, readabilityScore, toneScore, sentimentScore, quantificationScore, keywords, atsChecks, languageExamples, skillScores, generalTips } = reportData;
  const analysisDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const displayName = candidateName === 'Unknown Candidate' ? 'Resume Analysis' : candidateName;

  return (
    <>
      <div id="report-content" className={`space-y-8 ${!isLoggedIn ? 'pb-56 sm:pb-48' : ''}`}>
        
        <header className="bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-lg border border-zinc-200 dark:border-zinc-700">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50">{displayName}</h1>
              <p className="mt-1 text-zinc-500 dark:text-zinc-400">Analysis Date: {analysisDate}</p>
            </div>
            <div className="flex items-center gap-3 self-end sm:self-center">
              <button onClick={handleDownloadPdf} disabled={isDownloading} className="flex items-center gap-2 text-zinc-700 dark:text-zinc-200 font-semibold py-2 px-3 sm:px-4 rounded-lg border border-zinc-300 dark:border-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors disabled:opacity-50 disabled:cursor-wait text-sm sm:text-base">
                <DownloadIcon className="h-5 w-5" />
                <span className="hidden sm:inline">{isDownloading ? 'Downloading...' : 'Download PDF'}</span>
              </button>
               {isLoggedIn ? (
                  <div className="flex items-center gap-2 text-green-700 dark:text-green-300 font-semibold py-2 px-3 sm:px-4 rounded-lg bg-green-100 dark:bg-green-900/50 border border-green-200 dark:border-green-800 text-sm sm:text-base">
                      <CheckIcon className="h-5 w-5" />
                      <span className="hidden sm:inline">Saved</span>
                  </div>
               ) : (
                  <button onClick={() => onNavigate('/auth')} className="flex items-center gap-2 text-purple-600 dark:text-purple-400 font-semibold py-2 px-3 sm:px-4 rounded-lg border-2 border-purple-200 dark:border-purple-800 hover:bg-purple-50 dark:hover:bg-purple-900/40 transition-colors text-sm sm:text-base">
                    <SaveIcon className="h-5 w-5" />
                    <span className="hidden sm:inline">Save</span>
                  </button>
               )}
            </div>
          </div>
        </header>

        {reportData.isSample && (
          <div className="bg-blue-50 dark:bg-blue-900/50 border-l-4 border-blue-400 dark:border-blue-600 p-4 rounded-r-lg text-blue-800 dark:text-blue-200 flex items-start gap-3" role="alert">
            <LightbulbIcon className="h-6 w-6 text-blue-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Sample Report Disclaimer</p>
              <p>This is a pre-generated sample report for demonstration purposes only. The scores and feedback are illustrative and not based on a real resume submission.</p>
            </div>
          </div>
        )}
        
        <div className="bg-white dark:bg-zinc-800 p-6 sm:p-8 rounded-2xl shadow-md border border-zinc-200 dark:border-zinc-700 text-center">
            <h2 className="text-lg font-semibold text-zinc-800 dark:text-zinc-200 mb-2">Overall Resume Score</h2>
            <p 
              className="text-6xl sm:text-7xl font-extrabold mb-8 transition-colors duration-300"
              style={{ color: getGradientColor(animatedOverallScore) }}
            >
                {animatedOverallScore}%
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                <div>
                    <ProgressRing score={atsScore} />
                    <h3 className="mt-3 text-base sm:text-lg font-semibold text-zinc-800 dark:text-zinc-200">ATS Score</h3>
                </div>
                <div>
                    <ProgressRing score={keywordScore} />
                    <h3 className="mt-3 text-base sm:text-lg font-semibold text-zinc-800 dark:text-zinc-200">Keyword Match</h3>
                </div>
                <div>
                    <ProgressRing score={structureScore} />
                    <h3 className="mt-3 text-base sm:text-lg font-semibold text-zinc-800 dark:text-zinc-200">Structure & Format</h3>
                </div>
            </div>
        </div>

        <div className="bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-md border border-zinc-200 dark:border-zinc-700">
          <button
              onClick={() => setIsDetailedScoringOpen(!isDetailedScoringOpen)}
              className="w-full flex justify-between items-center text-left"
              aria-expanded={isDetailedScoringOpen}
              aria-controls="detailed-scoring-content"
          >
              <div className="flex items-center gap-3">
                  <BeakerIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-100">Detailed Scoring Breakdown</h2>
              </div>
              <ChevronDownIcon className={`h-6 w-6 text-zinc-500 dark:text-zinc-400 transition-transform duration-300 ${isDetailedScoringOpen ? 'rotate-180' : ''}`} />
          </button>
          
          <div
              id="detailed-scoring-content"
              className={`transition-all duration-500 ease-in-out overflow-hidden ${isDetailedScoringOpen ? 'max-h-[1000px] opacity-100 pt-6' : 'max-h-0 opacity-0'}`}
          >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 mb-8">
                  <div className="bg-zinc-50 dark:bg-zinc-700/50 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700">
                      <h3 className="font-semibold text-zinc-800 dark:text-zinc-200">Readability Score</h3>
                      <p className="text-2xl font-bold mt-1" style={{ color: getGradientColor(readabilityScore) }}>{readabilityScore}<span className="text-lg text-zinc-500 dark:text-zinc-400">/100</span></p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">Measures how easy your resume is to read. Aim for a score above 70.</p>
                  </div>
                  <div className="bg-zinc-50 dark:bg-zinc-700/50 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700">
                      <h3 className="font-semibold text-zinc-800 dark:text-zinc-200">Tone Analysis</h3>
                      <p className="text-2xl font-bold mt-1" style={{ color: getGradientColor(toneScore) }}>{toneScore}<span className="text-lg text-zinc-500 dark:text-zinc-400">/100</span></p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">Reflects the professionalism and confidence conveyed in your writing.</p>
                  </div>
                   <div className="bg-zinc-50 dark:bg-zinc-700/50 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700">
                      <h3 className="font-semibold text-zinc-800 dark:text-zinc-200">Sentiment Analysis</h3>
                      <p className="text-2xl font-bold mt-1" style={{ color: getGradientColor(sentimentScore) }}>{sentimentScore}<span className="text-lg text-zinc-500 dark:text-zinc-400">/100</span></p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">Evaluates if the language used is positive and engaging. A high score is desirable.</p>
                  </div>
                  <div className="bg-zinc-50 dark:bg-zinc-700/50 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700">
                      <h3 className="font-semibold text-zinc-800 dark:text-zinc-200">Quantified Achievements</h3>
                      <p className="text-2xl font-bold mt-1" style={{ color: getGradientColor(quantificationScore) }}>{quantificationScore}<span className="text-lg text-zinc-500 dark:text-zinc-400">/100</span></p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">Measures the use of numbers and data to demonstrate impact. Aim for over 80.</p>
                  </div>
              </div>

              <div>
                  <h3 className="text-lg font-semibold text-zinc-800 dark:text-zinc-200 mb-4">Top Skills Analysis</h3>
                  <div className="space-y-4">
                      {skillScores.map((item, index) => (
                          <SkillScoreBar key={index} skill={item.skill} score={item.score} />
                      ))}
                  </div>
              </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-md border border-zinc-200 dark:border-zinc-700">
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-100">Keyword & Skill Match Analysis</h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">How well your resume matches key terms for your target role.</p>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    {jobRole ? (
                      <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-200 mb-3">Targeting: {jobRole}</h3>
                    ) : (
                      <>
                        <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-200 mb-1">Targeting: General Industry Keywords</h3>
                        <p className="text-sm text-zinc-500 mb-3">(Upload a Job Description for better results)</p>
                      </>
                    )}
                    <ul className="space-y-2">
                        {keywords.found.map(keyword => (
                            <li key={keyword} className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
                                <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0" />
                                {keyword}
                            </li>
                        ))}
                    </ul>
                </div>
                 <div>
                    <h3 className="text-lg font-bold text-red-600 mb-3">Missing Opportunities</h3>
                    <ul className="space-y-2">
                         {keywords.missing.map(keyword => (
                            <li key={keyword} className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
                                <XIcon className="h-5 w-5 text-red-500 flex-shrink-0" />
                                {keyword}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>

        <div className="bg-white dark:bg-zinc-800 p-6 sm:p-8 rounded-2xl shadow-md border border-zinc-200 dark:border-zinc-700">
          <h2 className="text-xl sm:text-2xl font-semibold text-zinc-800 dark:text-zinc-100">ATS & Readability Check</h2>
          <p className="mt-2 text-base sm:text-lg text-zinc-600 dark:text-zinc-400">Ensuring your resume is easily parsed by Applicant Tracking Systems.</p>
          <div className="mt-8 space-y-4">
              {atsChecks.passed.map(check => {
                  const details = atsCheckDetails[check] || { explanation: 'This check passed successfully, contributing to a better ATS score.', advice: [] };
                  return (
                      <div key={check} className="flex items-start gap-3 p-4 bg-green-50 dark:bg-green-900/30 rounded-lg border border-green-200 dark:border-green-800">
                          <CheckIcon className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                          <div>
                              <p className="text-zinc-800 dark:text-zinc-200 font-semibold">{check}</p>
                              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{details.explanation}</p>
                          </div>
                      </div>
                  );
              })}
              {atsChecks.failed.map(check => {
                  const details = atsCheckDetails[check] || { explanation: 'This aspect of your resume may not be compatible with ATS systems.', advice: ['Review this part of your resume and compare it against common ATS best practices.'] };
                  return (
                      <div key={check} className="p-4 bg-red-50 dark:bg-red-900/30 rounded-lg border border-red-200 dark:border-red-800 space-y-3">
                          <div className="flex items-start gap-3">
                              <XIcon className="h-6 w-6 text-red-600 flex-shrink-0 mt-0.5" />
                              <div>
                                  <p className="text-zinc-800 dark:text-zinc-200 font-semibold">{check}</p>
                                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{details.explanation}</p>
                              </div>
                          </div>
                          <div className="pl-9">
                              <div className="p-4 bg-white dark:bg-zinc-800 rounded-md border border-red-200 dark:border-red-700">
                                  <p className="text-sm font-semibold text-red-700 dark:text-red-400 mb-2">Actionable Advice:</p>
                                  <ul className="list-disc list-inside space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                                    {details.advice.map((tip, index) => <li key={index}>{tip}</li>)}
                                  </ul>
                              </div>
                          </div>
                      </div>
                  );
              })}
          </div>
        </div>
        
        <div className="bg-white dark:bg-zinc-800 p-6 sm:p-8 rounded-2xl shadow-md border border-zinc-200 dark:border-zinc-700">
          <h2 className="text-xl sm:text-2xl font-semibold text-zinc-800 dark:text-zinc-100">Impactful Language & Verbs</h2>
          <p className="mt-2 text-base sm:text-lg text-zinc-600 dark:text-zinc-400">Replace weak phrases with powerful action words to showcase your accomplishments.</p>
          <div className="mt-8 space-y-6">
              {languageExamples.map((example, index) => (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4 p-4 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-zinc-50/50 dark:bg-zinc-700/50">
                      {/* Weak Phrase */}
                      <div className="md:text-right">
                          <p className="text-sm font-semibold text-red-500 mb-1">BEFORE</p>
                          <p className="italic text-zinc-600 dark:text-zinc-400">"{example.weak}"</p>
                      </div>

                      {/* Arrow Separator */}
                      <div className="hidden md:block text-zinc-400">
                          <ArrowRightIcon className="h-8 w-8 text-purple-500" />
                      </div>
                      <div className="block md:hidden text-center text-zinc-400 my-2">
                          <ArrowDownIcon className="h-6 w-6 mx-auto text-purple-500" />
                      </div>

                      {/* Strong Phrase */}
                      <div>
                          <p className="text-sm font-semibold text-green-600 mb-1">AFTER</p>
                          <p className="font-medium text-zinc-800 dark:text-zinc-200">"{example.strong}"</p>
                      </div>
                  </div>
              ))}
          </div>
        </div>
        
        {generalTips && (generalTips.formatting.length > 0 || generalTips.content.length > 0 || generalTips.tailoring.length > 0) && (
          <div className="bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-md border border-zinc-200 dark:border-zinc-700">
            <button
              onClick={() => setIsTipsOpen(!isTipsOpen)}
              className="w-full flex justify-between items-center text-left"
              aria-expanded={isTipsOpen}
              aria-controls="tips-content"
            >
              <div className="flex items-center gap-3">
                  <LightbulbIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-100">Actionable Tips for Improvement</h2>
              </div>
              <ChevronDownIcon className={`h-6 w-6 text-zinc-500 dark:text-zinc-400 transition-transform duration-300 ${isTipsOpen ? 'rotate-180' : ''}`} />
            </button>
            <div
              id="tips-content"
              className={`transition-all duration-500 ease-in-out overflow-hidden ${isTipsOpen ? 'max-h-[1000px] opacity-100 pt-6' : 'max-h-0 opacity-0'}`}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                      <h3 className="font-semibold text-lg text-zinc-800 dark:text-zinc-200 mb-3">Formatting</h3>
                      <ul className="list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-400">
                          {generalTips.formatting.map((tip, index) => <li key={`fmt-${index}`}>{tip}</li>)}
                      </ul>
                  </div>
                  <div>
                      <h3 className="font-semibold text-lg text-zinc-800 dark:text-zinc-200 mb-3">Content</h3>
                      <ul className="list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-400">
                          {generalTips.content.map((tip, index) => <li key={`cnt-${index}`}>{tip}</li>)}
                      </ul>
                  </div>
                  <div>
                      <h3 className="font-semibold text-lg text-zinc-800 dark:text-zinc-200 mb-3">Tailoring</h3>
                      <ul className="list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-400">
                          {generalTips.tailoring.map((tip, index) => <li key={`tlr-${index}`}>{tip}</li>)}
                      </ul>
                  </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {!isLoggedIn && (
        <div className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md p-4 sm:p-6 border-t border-zinc-200 dark:border-zinc-800 shadow-lg_top z-40">
            <div className="container mx-auto px-4 sm:px-6 text-center">
                <h3 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-100">Save Your Progress</h3>
                <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">Create an account to save this report and track your resume improvements over time.</p>
                <button
                    onClick={() => onNavigate('/auth')}
                    className="mt-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-2 px-6 sm:py-3 sm:px-8 rounded-full hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-md">
                    Sign Up to Save
                </button>
            </div>
        </div>
      )}
    </>
  );
};

export default AnalysisReportPage;
