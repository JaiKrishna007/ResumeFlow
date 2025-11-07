
import React from 'react';
import ProgressRing from '../components/resume/ProgressRing';
import DocumentTextIcon from '../components/icons/DocumentTextIcon';
import LightbulbIcon from '../components/icons/LightbulbIcon';
import XIcon from '../components/icons/XIcon';
import TargetIcon from '../components/icons/TargetIcon';
import { AnalysisReport } from './AnalysisReportPage';

interface DashboardProps {
    onNavigate: (page: string) => void;
    analysisHistory: AnalysisReport[];
    onViewReport: (report: AnalysisReport) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate, analysisHistory, onViewReport }) => {
    const userName = "Alex";
    const resumeCount = analysisHistory.length;
    const lastAnalysis = resumeCount > 0 ? analysisHistory[0] : null;

    const EmptyState = () => (
        <div className="text-center bg-white dark:bg-zinc-800 p-8 sm:p-10 rounded-2xl shadow-lg border border-zinc-200 dark:border-zinc-700">
            <DocumentTextIcon className="h-12 w-12 mx-auto text-zinc-400 dark:text-zinc-500" />
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-800 dark:text-zinc-100 mt-6">Start Your First Analysis</h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400 max-w-md mx-auto">
                Upload your resume to get instant, AI-powered feedback and see your report here.
            </p>
            <button
                onClick={() => onNavigate('/ResumeAnalyze')}
                className="mt-8 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-3 px-6 rounded-full hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-md">
                Analyze My Resume
            </button>
        </div>
    );
    
    // Extract tips for the Actionable Tips card
    const firstFailedCheck = lastAnalysis?.atsChecks?.failed?.[0];
    const firstLanguageTip = lastAnalysis?.languageExamples?.[0];
    const firstMissingKeyword = lastAnalysis?.keywords?.missing?.[0];
    const hasTips = firstFailedCheck || firstLanguageTip || firstMissingKeyword;

    return (
        <div className="space-y-8">
            {/* Welcome Card */}
            <div className="bg-white dark:bg-zinc-800 p-6 sm:p-8 rounded-2xl shadow-lg border border-zinc-200 dark:border-zinc-700">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50">Welcome back, {userName}!</h1>
                        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                            {resumeCount > 0 ? `You have analyzed ${resumeCount} resume${resumeCount > 1 ? 's' : ''} with us.` : 'Ready to analyze your first resume?'}
                        </p>
                    </div>
                    <button
                        onClick={() => onNavigate('/ResumeAnalyze')}
                        className="bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-3 px-6 rounded-full text-md hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-xl whitespace-nowrap"
                    >
                        Analyze a New Resume
                    </button>
                </div>
            </div>

            {/* Main Content */}
            {lastAnalysis ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Last Report Summary Card */}
                    <div className="bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-md border border-zinc-200 dark:border-zinc-700 flex flex-col">
                        <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-100 mb-4">Last Report Summary</h2>
                        <p className="text-zinc-600 dark:text-zinc-400 mb-6 font-medium truncate">{lastAnalysis.resumeTitle}</p>
                        <div className="flex justify-around items-center text-center gap-4 my-auto">
                            <div>
                                <ProgressRing score={lastAnalysis.atsScore} />
                                <h3 className="mt-3 font-semibold text-zinc-700 dark:text-zinc-300">ATS Score</h3>
                            </div>
                            <div>
                                <ProgressRing score={lastAnalysis.keywordScore} />
                                <h3 className="mt-3 font-semibold text-zinc-700 dark:text-zinc-300">Keyword Match</h3>
                            </div>
                        </div>
                        <button 
                            onClick={() => onViewReport(lastAnalysis)}
                            className="mt-8 w-full flex items-center justify-center gap-2 text-purple-600 dark:text-purple-400 font-semibold py-2 px-4 rounded-lg border-2 border-purple-200 dark:border-purple-800 hover:bg-purple-50 dark:hover:bg-purple-900/40 transition-colors">
                            <DocumentTextIcon className="h-5 w-5" />
                            View Full Report
                        </button>
                    </div>
                    
                    {/* Actionable Tips Card */}
                    <div className="bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-md border border-zinc-200 dark:border-zinc-700 flex flex-col">
                        <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-100 mb-2">Actionable Tips</h2>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">Top suggestions from your latest report.</p>
                        
                        <div className="space-y-4 flex-grow">
                            {firstFailedCheck && (
                                <div className="flex items-start gap-3 p-3 bg-red-50 dark:bg-red-900/30 rounded-lg border border-red-200 dark:border-red-800">
                                    <XIcon className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-semibold text-sm text-red-800 dark:text-red-200">Fix ATS Issue</p>
                                        <p className="text-sm text-zinc-700 dark:text-zinc-300">'{firstFailedCheck}' needs attention.</p>
                                    </div>
                                </div>
                            )}
                            {firstLanguageTip && (
                                 <div className="flex items-start gap-3 p-3 bg-yellow-50 dark:bg-yellow-900/30 rounded-lg border border-yellow-200 dark:border-yellow-800">
                                    <LightbulbIcon className="h-5 w-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-semibold text-sm text-yellow-800 dark:text-yellow-200">Improve Language</p>
                                        <p className="text-sm text-zinc-700 dark:text-zinc-300">Rephrase "<span className="italic">{firstLanguageTip.weak}</span>" for more impact.</p>
                                    </div>
                                </div>
                            )}
                            {firstMissingKeyword && (
                                <div className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-200 dark:border-blue-800">
                                    <TargetIcon className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-semibold text-sm text-blue-800 dark:text-blue-200">Add Missing Keyword</p>
                                        <p className="text-sm text-zinc-700 dark:text-zinc-300">Consider adding "<span className="font-medium">{firstMissingKeyword}</span>" to your resume.</p>
                                    </div>
                                </div>
                            )}
                            {!hasTips && (
                                <div className="text-center p-4">
                                    <p className="text-zinc-600 dark:text-zinc-400">Your last report looks great! No high-priority tips to show.</p>
                                </div>
                            )}
                        </div>
                         <button 
                            onClick={() => onViewReport(lastAnalysis)}
                            className="mt-6 w-full text-center text-sm text-purple-600 dark:text-purple-400 font-semibold hover:underline">
                            See all suggestions in the full report
                        </button>
                    </div>

                    {/* Analysis History Card */}
                    <div className="lg:col-span-2 bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-md border border-zinc-200 dark:border-zinc-700">
                        <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-100 mb-6">Analysis History</h2>
                        <ul className="space-y-4">
                            {analysisHistory.map((item, index) => (
                                <li key={index} 
                                    onClick={() => onViewReport(item)}
                                    className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 bg-zinc-50/70 dark:bg-zinc-700/50 rounded-lg border border-zinc-200 dark:border-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-500 cursor-pointer transition-colors gap-2">
                                    <div className="flex-grow">
                                        <p className="font-semibold text-zinc-800 dark:text-zinc-200 truncate">{item.resumeTitle}</p>
                                        <p className="text-sm text-zinc-500 dark:text-zinc-400">Overall Score</p>
                                    </div>
                                    <div className="flex items-center gap-4 self-end sm:self-center">
                                        <span className="font-bold text-lg text-purple-600 dark:text-purple-400">{item.overallScore}%</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            ) : (
                <EmptyState />
            )}
        </div>
    );
};

export default Dashboard;
