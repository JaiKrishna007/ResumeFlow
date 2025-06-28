
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import UploadIcon from './icons/UploadIcon';
import InteractiveAnalysisAnimation from './InteractiveAnalysisAnimation';
import XIcon from './icons/XIcon';
import CheckIcon from './icons/CheckIcon';

interface UploadPageProps {
    onNavigate: (page: string) => void;
    onAnalysisComplete: (jobDescriptions: string[], resumeFile: { data: string, mimeType: string, name: string }) => void;
    isAnalyzing: boolean;
    onViewSampleReport: () => void;
}

const UploadPage: React.FC<UploadPageProps> = ({ onNavigate, onAnalysisComplete, isAnalyzing, onViewSampleReport }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [resumeData, setResumeData] = useState<{ data: string; mimeType: string; name: string } | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [progress, setProgress] = useState(0);
    const [jobDescriptions, setJobDescriptions] = useState<string[]>([]);
    const [currentJobDescription, setCurrentJobDescription] = useState('');

    const fileInputRef = useRef<HTMLInputElement>(null);
    
    useEffect(() => {
        let interval: number;
        if (isAnalyzing) {
            setProgress(0);
            interval = window.setInterval(() => {
                setProgress(prev => {
                    if (prev >= 95) return prev;
                    return prev + 1; // Slower increment
                });
            }, 300); // Slower interval
        } else {
             setProgress(100);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isAnalyzing]);
    
    const blobToBase64 = (blob: Blob): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64string = reader.result as string;
                resolve(base64string.split(',')[1]);
            };
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    };

    const handleFileChange = async (selectedFile: File | null) => {
        if (selectedFile) {
            const allowedTypes = ['application/pdf'];
            const maxSize = 5 * 1024 * 1024; // 5MB

            if (!allowedTypes.includes(selectedFile.type)) {
                setError('Invalid file type. Please upload a PDF file.');
                setFile(null);
                setResumeData(null);
                return;
            }

            if (selectedFile.size > maxSize) {
                setError('File size exceeds 5MB. Please upload a smaller file.');
                setFile(null);
                setResumeData(null);
                return;
            }

            setError(null);
            setFile(selectedFile);
            
            try {
                const base64Data = await blobToBase64(selectedFile);
                setResumeData({
                    data: base64Data,
                    mimeType: selectedFile.type,
                    name: selectedFile.name,
                });
            } catch (err) {
                 setError('Could not read the file. Please try again.');
                 setFile(null);
                 setResumeData(null);
            }
        }
    };

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };
    
    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileChange(e.dataTransfer.files[0]);
        }
    };
    
    const handleFileInputClick = () => {
        if (!file) {
            fileInputRef.current?.click();
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            handleFileChange(e.target.files[0]);
        }
    };
    
    const handleStartAnalysis = () => {
        if (!file || !resumeData) return;
        onAnalysisComplete(jobDescriptions, resumeData); 
    };
    
    const handleRemoveFile = (e: React.MouseEvent) => {
        e.stopPropagation();
        setFile(null);
        setResumeData(null);
        setError(null);
        if(fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }
    
    const handleAddJobDescription = () => {
        if (currentJobDescription.trim()) {
            setJobDescriptions(prev => [...prev, currentJobDescription.trim()]);
            setCurrentJobDescription('');
        }
    };

    const handleRemoveJobDescription = (indexToRemove: number) => {
        setJobDescriptions(prev => prev.filter((_, index) => index !== indexToRemove));
    };

    if (isAnalyzing) {
        return (
            <div className="flex justify-center py-20 px-6">
                <div className="w-full max-w-3xl">
                    <InteractiveAnalysisAnimation progress={progress} />
                </div>
            </div>
        );
    }

    return (
        <div className="py-16 sm:py-32 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-400/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-400/5 rounded-full blur-[120px]" />
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="flex justify-center px-4 sm:px-6 relative z-10"
            >
                <div className="w-full max-w-4xl space-y-12 sm:space-y-16">
                    {/* Header Section */}
                    <div className="text-center space-y-6 sm:space-y-8">
                        <div className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 bg-stone-100 dark:bg-zinc-900 rounded-full text-xs sm:text-sm font-black text-stone-500 dark:text-zinc-400 uppercase tracking-widest mb-2 sm:mb-4">
                            Resume Analysis
                        </div>
                        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-stone-800 dark:text-zinc-50 leading-[1.1] sm:leading-[0.9] tracking-tighter">
                            Analyze Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-300 dark:from-purple-400 dark:to-pink-400">Resume</span>
                        </h1>
                        <p className="text-lg sm:text-xl md:text-2xl text-stone-500 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed font-medium">
                            Get instant, AI-powered feedback on your resume's ATS compatibility and keyword relevance.
                        </p>
                    </div>

                    {/* Main Upload Card */}
                    <div className="bg-white dark:bg-zinc-900 p-6 sm:p-12 md:p-20 rounded-[2.5rem] sm:rounded-[3rem] shadow-2xl border border-stone-200 dark:border-zinc-800 space-y-12 sm:space-y-16 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-rose-400/5 rounded-full blur-3xl pointer-events-none" />
                        
                        {/* File Upload Area */}
                        <div className="space-y-4 sm:space-y-6 relative z-10">
                            <label className="text-xs sm:text-sm font-black text-stone-400 dark:text-zinc-400 uppercase tracking-widest">Step 1: Upload Document</label>
                            <motion.div 
                                onDragEnter={handleDragEnter}
                                onDragLeave={handleDragLeave}
                                onDragOver={handleDragOver}
                                onDrop={handleDrop}
                                onClick={handleFileInputClick}
                                whileHover={{ scale: 1.01, borderColor: "rgba(168, 85, 247, 0.5)" }}
                                whileTap={{ scale: 0.99 }}
                                className={`relative w-full p-8 sm:p-16 border-4 border-dashed rounded-[2rem] sm:rounded-[2.5rem] cursor-pointer transition-all duration-500 flex flex-col items-center justify-center gap-6 sm:gap-8 ${isDragging ? 'border-rose-400 bg-rose-50/50 dark:bg-purple-900/20' : 'border-stone-100 dark:border-zinc-800 hover:bg-stone-50/50 dark:hover:bg-stone-800/50'}`}
                            >
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    className="hidden"
                                    accept=".pdf"
                                    onChange={handleFileSelect}
                                />
                                
                                <AnimatePresence mode="wait">
                                    {file ? (
                                        <motion.div 
                                            key="file-selected"
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            className="flex flex-col items-center gap-6 w-full"
                                        >
                                            <div className="bg-green-100 dark:bg-green-900/30 p-6 rounded-3xl shadow-inner">
                                                <CheckIcon className="h-12 w-12 text-green-600 dark:text-green-400" />
                                            </div>
                                            <div className="text-center">
                                                <p className="text-2xl font-black text-stone-800 dark:text-zinc-100 break-all tracking-tight">{file.name}</p>
                                                <p className="text-lg text-stone-400 dark:text-zinc-400 mt-2 font-medium">{(file.size / 1024).toFixed(2)} KB</p>
                                            </div>
                                            <button 
                                                onClick={handleRemoveFile}
                                                className="text-red-500 hover:text-red-600 font-black text-lg flex items-center gap-3 px-6 py-3 rounded-2xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
                                            >
                                                <XIcon className="h-5 w-5" />
                                                Remove File
                                            </button>
                                        </motion.div>
                                    ) : (
                                        <motion.div 
                                            key="no-file"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="flex flex-col items-center gap-6"
                                        >
                                            <div className="bg-gradient-to-br from-rose-400 to-orange-300 dark:from-purple-400 dark:to-pink-400 p-8 rounded-[2rem] shadow-2xl">
                                                <UploadIcon className="h-12 w-12 text-white" />
                                            </div>
                                            <div className="text-center">
                                                <p className="text-2xl font-black text-stone-800 dark:text-zinc-100 tracking-tight">Drop your resume here</p>
                                                <p className="text-lg text-stone-400 dark:text-zinc-400 mt-2 font-medium">PDF, DOCX, or DOC (Max 5MB)</p>
                                            </div>
                                            <p className="text-lg font-black text-rose-500 dark:text-purple-400 tracking-tight">or click to browse</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                            {error && <p className="text-lg text-red-500 font-black text-center tracking-tight">{error}</p>}
                        </div>

                        {/* Job Description Area */}
                        <div className="space-y-6 relative z-10">
                            <label className="text-sm font-black text-stone-400 dark:text-zinc-400 uppercase tracking-widest">Step 2: Add Job Descriptions (Optional)</label>
                            <div className="space-y-6">
                                <textarea
                                    value={currentJobDescription}
                                    onChange={(e) => setCurrentJobDescription(e.target.value)}
                                    placeholder="Paste the job description here to get a tailored keyword match score..."
                                    className="w-full h-56 p-8 bg-stone-50 dark:bg-zinc-800/50 border-2 border-stone-100 dark:border-zinc-800 rounded-[2.5rem] resize-none focus:ring-8 focus:ring-rose-400/10 focus:border-rose-400 transition-all dark:text-zinc-100 dark:placeholder-zinc-600 text-lg font-medium"
                                />
                                <div className="flex justify-end">
                                    <motion.button
                                        whileHover={{ scale: 1.05, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={handleAddJobDescription}
                                        disabled={!currentJobDescription.trim()}
                                        className="bg-stone-900 dark:bg-white text-white dark:text-zinc-900 font-black py-4 px-10 rounded-2xl hover:opacity-90 disabled:opacity-50 transition-all shadow-xl text-lg"
                                    >
                                        Add Description
                                    </motion.button>
                                </div>

                                <AnimatePresence>
                                    {jobDescriptions.length > 0 && (
                                        <motion.div 
                                            key="descriptions-wrapper"
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            className="space-y-4 pt-6"
                                        >
                                            <h3 className="text-sm font-black text-stone-400 dark:text-zinc-400 uppercase tracking-widest">Added Descriptions ({jobDescriptions.length})</h3>
                                            {jobDescriptions.map((desc, index) => (
                                                <motion.div 
                                                    key={index}
                                                    initial={{ opacity: 0, x: -20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    className="flex items-center justify-between p-6 bg-stone-50 dark:bg-zinc-800/50 rounded-3xl border border-stone-100 dark:border-zinc-800 group shadow-sm"
                                                >
                                                    <p className="text-lg text-stone-500 dark:text-zinc-400 truncate flex-grow pr-6 font-medium">
                                                        {desc}
                                                    </p>
                                                    <button 
                                                        onClick={() => handleRemoveJobDescription(index)}
                                                        className="text-zinc-400 hover:text-red-500 transition-colors p-2"
                                                    >
                                                        <XIcon className="h-6 w-6" />
                                                    </button>
                                                </motion.div>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="pt-10 space-y-6 relative z-10">
                            <motion.button 
                                whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(168, 85, 247, 0.3)" }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleStartAnalysis}
                                disabled={!file}
                                className="w-full bg-gradient-to-r from-rose-400 to-orange-300 dark:from-purple-400 dark:to-pink-400 text-white font-black py-6 px-10 rounded-[2rem] text-2xl shadow-2xl hover:opacity-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {jobDescriptions.length > 0 ? 'Analyze with Job Match' : 'Analyze My Resume'}
                            </motion.button>
                            
                            <button
                                onClick={onViewSampleReport}
                                className="w-full text-stone-400 dark:text-zinc-400 font-black py-4 hover:text-stone-800 dark:hover:text-zinc-100 transition-colors flex items-center justify-center gap-3 text-lg"
                            >
                                Not ready? View a sample report
                                <span className="text-2xl">→</span>
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default UploadPage;
