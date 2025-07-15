import React, { useState, useCallback, useEffect } from 'react';
import { Toaster, toast } from 'sonner';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import Dashboard from './components/Dashboard';
import UploadPage from './components/UploadPage';
import AnalysisReportPage, { AnalysisReport } from './components/AnalysisReportPage';
import HowItWorksPage from './components/HowItWorksPage';
import ProfilePage from './components/ProfilePage';
import AboutUsPage from './components/AboutUsPage';
import HelpCenterPage from './components/HelpCenterPage';
import { useAuth } from './src/components/AuthContext';

const SAMPLE_REPORT_DATA: AnalysisReport = {
  candidateName: "Jane Doe",
  resumeTitle: "Senior Software Engineer Analysis",
  overallScore: 88,
  atsScore: 92,
  keywordScore: 85,
  structureScore: 90,
  readabilityScore: 80,
  toneScore: 85,
  sentimentScore: 90,
  quantificationScore: 82,
  keywords: {
    found: ["JavaScript", "React", "Node.js", "TypeScript", "AWS", "CI/CD", "Agile"],
    missing: ["GraphQL", "Kubernetes", "Microservices"],
  },
  atsChecks: {
    passed: [
      'Standard Font Used', 
      'Consistent Formatting', 
      'Clear Headings', 
      'Contact Information Parsable',
      'Standard Date Formatting',
      'Proper Use of Bullet Points',
      'Absence of Headers/Footers',
      'File Naming Convention'
    ],
    failed: ['No Complex Graphics or Tables'],
  },
  languageExamples: [
    {
      weak: "Responsible for developing new features.",
      strong: "Engineered and launched 5+ new user-facing features, resulting in a 15% increase in user engagement."
    },
    {
      weak: "Worked in an agile team.",
      strong: "Collaborated in a 10-person agile team, participating in bi-weekly sprints and code reviews to improve product quality."
    }
  ],
  skillScores: [
    { skill: "React", score: 95 },
    { skill: "Node.js", score: 90 },
    { skill: "System Design", score: 85 },
    { skill: "Cloud (AWS)", score: 80 },
    { skill: "TypeScript", score: 88 },
  ],
  generalTips: {
    formatting: ["Your resume has a clean layout. Ensure font size remains consistent throughout."],
    content: ["Continue to use strong action verbs. Consider adding a 'Projects' section to showcase personal work."],
    tailoring: ["Great keyword usage! For future applications, ensure you mirror the exact language from the job description's 'Requirements' section."],
  },
  isSample: true,
  originalFilename: "JaneDoe_Resume_Sample.pdf",
};

const App: React.FC = () => {
  const { user, login, logout, getToken, loading } = useAuth();
  const [page, setPage] = useState('landing');
  const [jobRole, setJobRole] = useState<string | null>(null);
  const [analysisReport, setAnalysisReport] = useState<AnalysisReport | null>(null);
  const [analysisHistory, setAnalysisHistory] = useState<any[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      const storedTheme = window.localStorage.getItem('theme');
      if (storedTheme === 'dark' || storedTheme === 'light') {
        return storedTheme;
      }
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
    return 'light';
  });

  const fetchHistory = useCallback(async () => {
    if (!user) return;
    try {
      const token = await getToken();
      const res = await fetch('/api/reports', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setAnalysisHistory(data.map((item: any) => ({ ...item.analysis, originalFilename: item.fileName, id: item.id })));
      }
    } catch (e) {
      console.error("Failed to fetch history", e);
    }
  }, [user, getToken]);

  useEffect(() => {
    if (user) {
      fetchHistory();
    } else {
      setAnalysisHistory([]);
    }
  }, [user, fetchHistory]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(theme === 'light' ? 'dark' : 'light');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleNavigate = useCallback((targetPage: string) => {
    if ((targetPage === 'dashboard' || targetPage === 'profile') && !user) {
      setPage('auth');
    } else {
      setPage(targetPage);
    }
  }, [user]);

  const handleLoginSuccess = async (isMock: boolean = false) => {
    try {
      await login(isMock);
      setPage('dashboard');
      toast.success('Welcome back!');
    } catch (e: any) {
      const msg = e?.message || 'Login failed';
      toast.error(msg);
      throw e;
    }
  };
  
  const handleLogout = async () => {
    await logout();
    setPage('landing');
    toast.success('Logged out successfully');
  };

  const handleAnalysisComplete = async (jobDescriptions: string[], resumeFile: { data: string, mimeType: string, name: string }) => {
    if (!resumeFile) return;

    if (!user) {
      setError("Please log in to analyze your resume.");
      handleNavigate('analysis');
      return;
    }

    setIsAnalyzing(true);
    setAnalysisReport(null);
    setError(null);
    
    try {
      const token = await getToken();
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          jobDescriptions,
          fileContent: resumeFile.data,
          fileName: resumeFile.name,
          mimeType: resumeFile.mimeType
        })
      });

      if (!res.ok) {
        let errText = "Failed to analyze resume";
        try {
            const text = await res.text();
            try {
                const errJson = JSON.parse(text);
                errText = errJson.details || errJson.error || JSON.stringify(errJson);
            } catch(e) {
                errText = text;
            }
        } catch(e) {
            console.error("Error reading response:", e);
        }
        throw new Error(errText);
      }

      const reportJson = await res.json();
      const { jobRole: extractedJobRole, ...restOfReport } = reportJson;
      const defaultReport = {
          candidateName: "Unknown Candidate",
          resumeTitle: "Resume Analysis",
          overallScore: 0,
          atsScore: 0,
          keywordScore: 0,
          structureScore: 0,
          readabilityScore: 0,
          toneScore: 0,
          sentimentScore: 0,
          quantificationScore: 0,
          keywords: { found: [], missing: [] },
          atsChecks: { passed: [], failed: [] },
          languageExamples: [],
          skillScores: [],
          generalTips: { formatting: [], content: [], tailoring: [] }
      };
      
      const finalReport: AnalysisReport = {
        ...defaultReport,
        ...restOfReport,
        originalFilename: resumeFile.name,
      };

      setAnalysisReport(finalReport);
      setJobRole(extractedJobRole || null);

      if (user) {
        const saveRes = await fetch('/api/reports', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            fileName: resumeFile.name,
            analysis: finalReport
          })
        });
        if (saveRes.ok) {
          fetchHistory();
        }
      }
    } catch (error) {
      console.error("Error analyzing resume:", error);
      setError(error.message || "An unexpected error occurred during the analysis. Please check your file format or try again later.");
      setAnalysisReport(null);
    } finally {
      setIsAnalyzing(false);
      handleNavigate('analysis');
    }
  };

  const handleViewReportFromHistory = useCallback((report: AnalysisReport) => {
    setAnalysisReport(report);
    handleNavigate('analysis');
  }, [handleNavigate]);

  const handleDeleteReport = useCallback(async (id: number) => {
    try {
      console.log("handleDeleteReport called with ID:", id);
      const token = await getToken();
      console.log("Retrieved token, initiating DELETE fetch for ID:", id);
      const res = await fetch(`/api/reports/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      console.log("DELETE fetch response status:", res.status);
      if (res.ok) {
        toast.success("Analysis report deleted successfully");
        fetchHistory();
      } else {
        const data = await res.json();
        console.error("DELETE failed with error:", data);
        toast.error(data.error || "Failed to delete report");
      }
    } catch (e: any) {
      console.error("Delete report error:", e);
      toast.error("Failed to delete report");
    }
  }, [getToken, fetchHistory]);

  const handleViewSampleReport = useCallback(() => {
    setAnalysisReport(SAMPLE_REPORT_DATA);
    setJobRole("Senior Software Engineer");
    handleNavigate('analysis');
  }, [handleNavigate]);

  if (loading) return null;

  const renderPage = () => {
    switch (page) {
      case 'dashboard':
        if (user) {
          return <Dashboard onNavigate={handleNavigate} analysisHistory={analysisHistory} onViewReport={handleViewReportFromHistory} onDeleteReport={handleDeleteReport} userName={user.displayName || 'User'} />;
        }
        return <AuthPage onLoginSuccess={handleLoginSuccess} />;
      case 'upload':
        return <UploadPage onNavigate={handleNavigate} onAnalysisComplete={handleAnalysisComplete} isAnalyzing={isAnalyzing} onViewSampleReport={handleViewSampleReport} />;
      case 'analysis':
        return <AnalysisReportPage isLoggedIn={!!user} onNavigate={handleNavigate} jobRole={jobRole} reportData={analysisReport} isAnalyzing={analysisReport === null && isAnalyzing} error={error} />;
      case 'how-it-works':
        return <HowItWorksPage onNavigate={handleNavigate} />;
      case 'about-us':
        return <AboutUsPage onNavigate={handleNavigate} />;
      case 'help-center':
        return <HelpCenterPage onNavigate={handleNavigate} />;
      case 'profile':
        if (user) {
          return <ProfilePage onNavigate={handleNavigate} />;
        }
        return <AuthPage onLoginSuccess={handleLoginSuccess} />;
      case 'auth':
        return <AuthPage onLoginSuccess={handleLoginSuccess} />;
      case 'landing':
      default:
        return <LandingPage onNavigate={handleNavigate} onViewSampleReport={handleViewSampleReport} />;
    }
  };
  
  const pageBgColor = (page === 'dashboard' || page === 'upload' || page === 'analysis' || page === 'how-it-works' || page === 'profile' || page === 'about-us' || page === 'help-center') 
    ? 'bg-stone-50 dark:bg-zinc-950' 
    : 'bg-white dark:bg-zinc-900';

  return (
    <div className={`min-h-screen ${pageBgColor} font-sans`}>
      <Navbar 
        isLoggedIn={!!user} 
        onNavigate={handleNavigate} 
        onLogout={handleLogout} 
        currentPage={page}
        theme={theme}
        setTheme={setTheme}
        userName={user?.displayName || 'User'}
      />
       <main className="container mx-auto px-4 sm:px-6 py-12">
        {renderPage()}
      </main>
      <Toaster position="top-center" richColors />
    </div>
  );
};

export default App;
