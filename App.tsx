
import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './AppContext';
import Navbar from './components/shared/Navbar';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import UploadPage from './pages/UploadPage';
import AnalysisReportPage from './pages/AnalysisReportPage';
import HowItWorksPage from './pages/HowItWorksPage';
import ProfilePage from './pages/ProfilePage';
import AboutUsPage from './pages/AboutUsPage';
import HelpCenterPage from './pages/HelpCenterPage';

const AppContent: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    isLoggedIn,
    setIsLoggedIn,
    analysisReport,
    jobRole,
    analysisHistory,
    isAnalyzing,
    error,
    handleAnalysisComplete,
    handleViewReportFromHistory,
    handleViewSampleReport,
  } = useAppContext();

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

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(theme === 'light' ? 'dark' : 'light');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    navigate('/dashboard');
  };
  
  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate('/');
  };

  const handleNavigate = (path: string) => {
    navigate(path);
  };

  const handleAnalysisCompleteWithNavigation = async (
    jobDescriptions: string[], 
    resumeFile: { data: string, mimeType: string, name: string }
  ) => {
    await handleAnalysisComplete(jobDescriptions, resumeFile);
    // Navigate to analysis page after analysis completes (error or success)
    navigate('/analysis');
  };

  const handleViewSampleReportWithNavigation = () => {
    handleViewSampleReport();
    navigate('/analysis');
  };

  const handleViewReportFromHistoryWithNavigation = (report: typeof analysisHistory[0]) => {
    handleViewReportFromHistory(report);
    navigate('/analysis');
  };

  const currentPath = location.pathname;
  const pageBgColor = (
    currentPath === '/dashboard' || 
    currentPath === '/ResumeAnalyze' || 
    currentPath === '/analysis' || 
    currentPath === '/how-it-works' || 
    currentPath === '/profile' || 
    currentPath === '/about-us' || 
    currentPath === '/help-center'
  ) 
    ? 'bg-zinc-50 dark:bg-zinc-950' 
    : 'bg-white dark:bg-zinc-900';

  return (
    <div className={`min-h-screen ${pageBgColor} font-sans`}>
      <Navbar 
        isLoggedIn={isLoggedIn} 
        onNavigate={handleNavigate} 
        onLogout={handleLogout} 
        currentPage={currentPath}
        theme={theme}
        setTheme={setTheme}
      />
      <main className="container mx-auto px-4 sm:px-6 py-12">
        <Routes>
          <Route path="/" element={<LandingPage onNavigate={handleNavigate} onViewSampleReport={handleViewSampleReportWithNavigation} />} />
          <Route path="/ResumeAnalyze" element={<UploadPage onNavigate={handleNavigate} onAnalysisComplete={handleAnalysisCompleteWithNavigation} isAnalyzing={isAnalyzing} onViewSampleReport={handleViewSampleReportWithNavigation} />} />
          <Route path="/analysis" element={<AnalysisReportPage isLoggedIn={isLoggedIn} onNavigate={handleNavigate} jobRole={jobRole} reportData={analysisReport} isAnalyzing={analysisReport === null && isAnalyzing} error={error} />} />
          <Route path="/dashboard" element={
            isLoggedIn ? (
              <Dashboard onNavigate={handleNavigate} analysisHistory={analysisHistory} onViewReport={handleViewReportFromHistoryWithNavigation} />
            ) : (
              <AuthPage onLoginSuccess={handleLoginSuccess} />
            )
          } />
          <Route path="/auth" element={<AuthPage onLoginSuccess={handleLoginSuccess} />} />
          <Route path="/profile" element={
            isLoggedIn ? (
              <ProfilePage onNavigate={handleNavigate} />
            ) : (
              <AuthPage onLoginSuccess={handleLoginSuccess} />
            )
          } />
          <Route path="/how-it-works" element={<HowItWorksPage onNavigate={handleNavigate} />} />
          <Route path="/about-us" element={<AboutUsPage onNavigate={handleNavigate} />} />
          <Route path="/help-center" element={<HelpCenterPage onNavigate={handleNavigate} />} />
        </Routes>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
