
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ProgressRing from './ProgressRing';
import DocumentTextIcon from './icons/DocumentTextIcon';
import LightbulbIcon from './icons/LightbulbIcon';
import XIcon from './icons/XIcon';
import TargetIcon from './icons/TargetIcon';
import ChartIcon from './icons/ChartIcon';
import ClockIcon from './icons/ClockIcon';
import CheckIcon from './icons/CheckIcon';
import TrashIcon from './icons/TrashIcon';
import { AnalysisReport } from './AnalysisReportPage';

interface DashboardProps {
    onNavigate: (page: string) => void;
    analysisHistory: AnalysisReport[];
    onViewReport: (report: AnalysisReport) => void;
    onDeleteReport?: (id: number) => Promise<void>;
    userName?: string;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate, analysisHistory, onViewReport, onDeleteReport, userName = "Alex" }) => {
    const [reportToDelete, setReportToDelete] = useState<AnalysisReport | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const resumeCount = analysisHistory.length;
    const lastAnalysis = resumeCount > 0 ? analysisHistory[0] : null;

    const handleDeleteClick = (e: React.MouseEvent, item: AnalysisReport) => {
        e.stopPropagation();
        setReportToDelete(item);
    };

    const handleConfirmDelete = async () => {
        if (!reportToDelete || !onDeleteReport || !reportToDelete.id) return;
        setIsDeleting(true);
        try {
            await onDeleteReport(reportToDelete.id);
        } catch (error) {
            console.error("Delete error:", error);
        } finally {
            setIsDeleting(false);
            setReportToDelete(null);
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
        }
    };

    const EmptyState = () => (
        <motion.div 
            variants={itemVariants}
            className="text-center bg-white dark:bg-zinc-900 p-12 sm:p-20 rounded-[3rem] shadow-2xl border border-stone-200 dark:border-zinc-800 relative overflow-hidden group"
        >
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-500/5 to-orange-300/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="bg-stone-100 dark:bg-zinc-800 w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-8 relative z-10"
            >
                <DocumentTextIcon className="h-12 w-12 text-zinc-400 dark:text-zinc-500" />
            </motion.div>
            <h2 className="text-3xl font-black text-stone-800 dark:text-zinc-100 tracking-tight relative z-10">Start Your First Analysis</h2>
            <p className="mt-4 text-lg text-stone-500 dark:text-zinc-400 max-w-md mx-auto leading-relaxed relative z-10">
                Upload your resume to get instant, AI-powered feedback and see your report here.
            </p>
            <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(168, 85, 247, 0.2)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('upload')}
                className="mt-12 bg-gradient-to-r from-rose-400 to-orange-300 dark:from-purple-400 dark:to-pink-400 text-white font-black py-5 px-10 rounded-full shadow-xl hover:opacity-90 transition-all text-lg relative z-10"
            >
                Analyze My Resume
            </motion.button>
        </motion.div>
    );
    
    const firstFailedCheck = lastAnalysis?.atsChecks?.failed?.[0];
    const firstLanguageTip = lastAnalysis?.languageExamples?.[0];
    const firstMissingKeyword = lastAnalysis?.keywords?.missing?.[0];
    const hasTips = firstFailedCheck || firstLanguageTip || firstMissingKeyword;

    return (
        <div className="min-h-screen bg-stone-50 dark:bg-zinc-950 p-6 sm:p-10 relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-400/10 dark:bg-purple-500/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-400/10 dark:bg-pink-500/5 rounded-full blur-[120px]" />
            </div>

            <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10"
            >
            {/* Welcome Card */}
            <motion.div 
                variants={itemVariants}
                className="bg-white dark:bg-zinc-900 p-10 rounded-[2.5rem] shadow-2xl border border-stone-200 dark:border-zinc-800 relative overflow-hidden group"
            >
                <div className="absolute top-0 right-0 w-64 h-64 bg-rose-400/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-400/10 rounded-full -ml-32 -mb-32 blur-3xl group-hover:scale-110 transition-transform duration-700" />
                
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 relative z-10">
                    <div className="space-y-2">
                        <h1 className="text-4xl sm:text-5xl font-black text-stone-800 dark:text-zinc-50 tracking-tight">
                            Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-300 dark:from-purple-400 dark:to-pink-400">{userName}!</span>
                        </h1>
                        <p className="text-xl text-stone-500 dark:text-zinc-400 font-medium">
                            {resumeCount > 0 ? `You have analyzed ${resumeCount} resume${resumeCount > 1 ? 's' : ''} with us.` : 'Ready to analyze your first resume?'}
                        </p>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.05, rotate: -1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onNavigate('upload')}
                        className="bg-stone-900 dark:bg-white text-white dark:text-zinc-900 font-black py-5 px-10 rounded-full shadow-2xl hover:opacity-90 transition-all whitespace-nowrap text-lg"
                    >
                        Analyze a New Resume
                    </motion.button>
                </div>
            </motion.div>

            {/* Main Content */}
            {lastAnalysis ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Last Report Summary Card */}
                    <motion.div 
                        variants={itemVariants}
                        className="lg:col-span-7 bg-white dark:bg-zinc-900 p-10 rounded-[2.5rem] shadow-2xl border border-stone-200 dark:border-zinc-800 flex flex-col"
                    >
                        <div className="flex justify-between items-center mb-10">
                            <h2 className="text-2xl font-black text-stone-800 dark:text-zinc-100 flex items-center gap-3 tracking-tight">
                                <div className="p-2 bg-rose-100 dark:bg-purple-900/30 rounded-xl">
                                    <ChartIcon className="h-6 w-6 text-rose-500 dark:text-purple-400" />
                                </div>
                                Last Report Summary
                            </h2>
                            <span className="px-4 py-2 bg-stone-100 dark:bg-zinc-800 rounded-full text-xs font-black text-stone-400 dark:text-zinc-400 uppercase tracking-widest">
                                Latest Analysis
                            </span>
                        </div>

                        <div className="bg-stone-50 dark:bg-zinc-800/50 p-6 rounded-3xl mb-10 border border-stone-100 dark:border-zinc-800 group cursor-pointer" onClick={() => onViewReport(lastAnalysis)}>
                            <p className="text-2xl font-black text-stone-800 dark:text-zinc-100 truncate group-hover:text-rose-500 transition-colors">{lastAnalysis.resumeTitle}</p>
                            <p className="text-sm text-stone-400 dark:text-zinc-400 mt-2 font-bold">Analyzed on {new Date().toLocaleDateString()}</p>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-10 py-4">
                            <motion.div whileHover={{ y: -5 }} className="flex flex-col items-center text-center p-6 bg-stone-50 dark:bg-zinc-800/30 rounded-3xl border border-stone-100 dark:border-zinc-800">
                                <ProgressRing score={lastAnalysis.atsScore} />
                                <h3 className="mt-6 font-black text-stone-600 dark:text-zinc-300 text-lg tracking-tight">ATS Score</h3>
                                <p className="text-sm text-stone-400 mt-1">Format & Structure</p>
                            </motion.div>
                            <motion.div whileHover={{ y: -5 }} className="flex flex-col items-center text-center p-6 bg-stone-50 dark:bg-zinc-800/30 rounded-3xl border border-stone-100 dark:border-zinc-800">
                                <ProgressRing score={lastAnalysis.keywordScore} />
                                <h3 className="mt-6 font-black text-stone-600 dark:text-zinc-300 text-lg tracking-tight">Keyword Match</h3>
                                <p className="text-sm text-stone-400 mt-1">Relevance to Job</p>
                            </motion.div>
                        </div>
                        
                        <motion.button 
                            whileHover={{ scale: 1.02, backgroundColor: "rgba(168, 85, 247, 0.1)" }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => onViewReport(lastAnalysis)}
                            className="mt-12 w-full flex items-center justify-center gap-4 bg-stone-50 dark:bg-zinc-800 text-stone-800 dark:text-zinc-100 font-black py-5 px-8 rounded-3xl border border-stone-200 dark:border-zinc-700 transition-all text-lg"
                        >
                            <DocumentTextIcon className="h-6 w-6 text-rose-500" />
                            View Full Report
                        </motion.button>
                    </motion.div>
                    
                    {/* Actionable Tips Card */}
                    <motion.div 
                        variants={itemVariants}
                        className="lg:col-span-5 bg-white dark:bg-zinc-900 p-10 rounded-[2.5rem] shadow-2xl border border-stone-200 dark:border-zinc-800 flex flex-col"
                    >
                        <div className="mb-10">
                            <h2 className="text-2xl font-black text-stone-800 dark:text-zinc-100 flex items-center gap-3 tracking-tight">
                                <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl">
                                    <LightbulbIcon className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                                </div>
                                Actionable Tips
                            </h2>
                            <p className="text-lg text-stone-400 dark:text-zinc-400 mt-2 font-medium">Top suggestions for improvement.</p>
                        </div>
                        
                        <div className="space-y-6 flex-grow">
                            <AnimatePresence mode="popLayout">
                                {firstFailedCheck && (
                                    <motion.div 
                                        key="failed-check"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        whileHover={{ x: 10, backgroundColor: "rgba(239, 68, 68, 0.05)" }}
                                        className="flex items-start gap-5 p-6 bg-red-50 dark:bg-red-900/10 rounded-3xl border border-red-100 dark:border-red-900/30 transition-colors"
                                    >
                                        <div className="bg-red-100 dark:bg-red-900/30 p-3 rounded-2xl">
                                            <XIcon className="h-6 w-6 text-red-600 dark:text-red-400" />
                                        </div>
                                        <div>
                                            <p className="font-black text-lg text-red-900 dark:text-red-100 tracking-tight">Fix ATS Issue</p>
                                            <p className="text-stone-500 dark:text-zinc-400 mt-1 font-medium leading-relaxed">'{firstFailedCheck}' needs attention.</p>
                                        </div>
                                    </motion.div>
                                )}
                                {firstLanguageTip && (
                                     <motion.div 
                                        key="language-tip"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        whileHover={{ x: 10, backgroundColor: "rgba(234, 179, 8, 0.05)" }}
                                        className="flex items-start gap-5 p-6 bg-yellow-50 dark:bg-yellow-900/10 rounded-3xl border border-yellow-100 dark:border-yellow-900/30 transition-colors"
                                    >
                                        <div className="bg-yellow-100 dark:bg-yellow-900/30 p-3 rounded-2xl">
                                            <LightbulbIcon className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                                        </div>
                                        <div>
                                            <p className="font-black text-lg text-yellow-900 dark:text-yellow-100 tracking-tight">Improve Language</p>
                                            <p className="text-stone-500 dark:text-zinc-400 mt-1 font-medium leading-relaxed">Rephrase "<span className="italic font-bold text-yellow-700 dark:text-yellow-300">{firstLanguageTip.weak}</span>" for more impact.</p>
                                        </div>
                                    </motion.div>
                                )}
                                {firstMissingKeyword && (
                                    <motion.div 
                                        key="missing-keyword"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        whileHover={{ x: 10, backgroundColor: "rgba(59, 130, 246, 0.05)" }}
                                        className="flex items-start gap-5 p-6 bg-blue-50 dark:bg-blue-900/10 rounded-3xl border border-blue-100 dark:border-blue-900/30 transition-colors"
                                    >
                                        <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-2xl">
                                            <TargetIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                                        </div>
                                        <div>
                                            <p className="font-black text-lg text-blue-900 dark:text-blue-100 tracking-tight">Add Keyword</p>
                                            <p className="text-stone-500 dark:text-zinc-400 mt-1 font-medium leading-relaxed">Consider adding "<span className="font-black text-blue-600 dark:text-blue-400">{firstMissingKeyword}</span>" to your resume.</p>
                                        </div>
                                    </motion.div>
                                )}
                                {!hasTips && (
                                    <motion.div 
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="text-center py-16"
                                    >
                                        <div className="bg-green-100 dark:bg-green-900/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                                            <CheckIcon className="h-10 w-10 text-green-600 dark:text-green-400" />
                                        </div>
                                        <p className="text-xl text-stone-500 dark:text-zinc-400 font-black tracking-tight">Your last report looks great!</p>
                                        <p className="text-stone-400 mt-2">No high-priority tips to show.</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                         <motion.button 
                            whileHover={{ x: 5 }}
                            onClick={() => onViewReport(lastAnalysis)}
                            className="mt-10 w-full text-center text-lg text-rose-500 dark:text-purple-400 font-black hover:text-purple-700 dark:hover:text-purple-300 transition-colors flex items-center justify-center gap-2"
                        >
                            See all suggestions in the full report
                            <span className="text-2xl">→</span>
                        </motion.button>
                    </motion.div>

                    {/* Analysis History Card */}
                    <motion.div 
                        variants={itemVariants}
                        className="lg:col-span-12 bg-white dark:bg-zinc-900 p-10 rounded-[2.5rem] shadow-2xl border border-stone-200 dark:border-zinc-800"
                    >
                        <div className="flex justify-between items-center mb-10">
                            <h2 className="text-2xl font-black text-stone-800 dark:text-zinc-100 flex items-center gap-3 tracking-tight">
                                <div className="p-2 bg-stone-100 dark:bg-zinc-800 rounded-xl">
                                    <ClockIcon className="h-6 w-6 text-stone-500 dark:text-zinc-400" />
                                </div>
                                Analysis History
                            </h2>
                            <div className="text-sm font-bold text-stone-400 uppercase tracking-widest">
                                {analysisHistory.length} Total Reports
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {analysisHistory.map((item, index) => (
                                <motion.div 
                                    key={item.id || index}
                                    whileHover={{ y: -8, scale: 1.02, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => onViewReport(item)}
                                    className="flex flex-col p-8 bg-stone-50 dark:bg-zinc-800/50 rounded-[2rem] border border-stone-100 dark:border-zinc-800 hover:border-rose-200 dark:hover:border-purple-900/50 cursor-pointer transition-all group relative"
                                >
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="min-w-0 flex-grow pr-4">
                                            <p className="text-xl font-black text-stone-800 dark:text-zinc-100 truncate group-hover:text-rose-500 dark:group-hover:text-purple-400 transition-colors tracking-tight" title={item.resumeTitle}>{item.resumeTitle}</p>
                                            <p className="text-xs text-stone-400 dark:text-zinc-400 mt-2 uppercase tracking-widest font-black">Analysis Report</p>
                                        </div>
                                        {onDeleteReport && item.id && (
                                            <button
                                                onPointerDown={(e) => e.stopPropagation()}
                                                onMouseDown={(e) => e.stopPropagation()}
                                                onTouchStart={(e) => e.stopPropagation()}
                                                onClick={(e) => handleDeleteClick(e, item)}
                                                className="p-2 text-stone-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-all relative z-10"
                                                title="Delete from history"
                                            >
                                                <TrashIcon className="h-5 w-5" />
                                            </button>
                                        )}
                                    </div>
                                    <div className="flex items-center justify-between bg-white dark:bg-zinc-900 p-4 rounded-2xl shadow-sm border border-stone-100 dark:border-zinc-800 mt-auto">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Overall Score</span>
                                            <span className="font-black text-2xl text-rose-500 dark:text-purple-400">{item.overallScore}%</span>
                                        </div>
                                        <div className="h-10 w-10 rounded-full bg-rose-50 dark:bg-purple-900/20 flex items-center justify-center">
                                            <DocumentTextIcon className="h-5 w-5 text-rose-500" />
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            ) : (
                <EmptyState />
            )}
        </motion.div>

        {/* Custom Deletion Confirmation Modal */}
        <AnimatePresence>
            {reportToDelete && (
                <div key="delete-confirmation-wrapper" className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setReportToDelete(null)}
                        className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm dark:bg-black/60"
                    />
                    
                    {/* Modal Box */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-md overflow-hidden rounded-[2.5rem] bg-white p-8 shadow-2xl border border-stone-200 dark:bg-zinc-900 dark:border-zinc-800 z-50"
                    >
                        <div className="text-center">
                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 dark:bg-red-950/30 text-red-500 mb-5">
                                <TrashIcon className="h-7 w-7" />
                            </div>
                            
                            <h3 className="text-2xl font-black text-stone-800 dark:text-zinc-100 tracking-tight">
                                Delete Analysis Report?
                            </h3>
                            
                            <p className="mt-3 text-sm text-stone-500 dark:text-zinc-400 leading-relaxed">
                                Are you sure you want to delete the analysis history for <strong className="font-semibold text-stone-700 dark:text-zinc-200">"{reportToDelete.resumeTitle}"</strong>? This action cannot be undone and will completely remove it from the database.
                            </p>
                        </div>
                        
                        <div className="mt-8 flex gap-3">
                            <button
                                type="button"
                                disabled={isDeleting}
                                onClick={() => setReportToDelete(null)}
                                className="flex-1 py-3 px-6 rounded-full font-bold text-stone-500 dark:text-zinc-300 border border-stone-200 dark:border-zinc-800 hover:bg-stone-50 dark:hover:bg-zinc-800/50 transition-all text-sm disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                disabled={isDeleting}
                                onClick={handleConfirmDelete}
                                className="flex-1 py-3 px-6 rounded-full font-bold bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 text-white transition-all text-sm shadow-md disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {isDeleting ? (
                                    <>
                                        <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                        Deleting...
                                    </>
                                ) : (
                                    "Yes, Delete"
                                )}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    </div>
    );
};

export default Dashboard;
