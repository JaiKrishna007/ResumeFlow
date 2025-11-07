
import React, { useState, useRef, useEffect } from 'react';
import UploadIcon from '../components/icons/UploadIcon';
import InteractiveAnalysisAnimation from '../components/resume/InteractiveAnalysisAnimation';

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
            setProgress(0); // Reset progress on new analysis
            interval = window.setInterval(() => {
                setProgress(prev => {
                    if (prev >= 95) { // Stop just before 100 to let the final step show
                        return prev;
                    }
                    return prev + 5;
                });
            }, 400); // Slower interval for better animation viewing
        } else {
             setProgress(100);
        }
        return () => {
            if (interval) {
                clearInterval(interval);
            }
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
            const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
            const maxSize = 5 * 1024 * 1024; // 5MB

            if (!allowedTypes.includes(selectedFile.type)) {
                setError('Invalid file type. Please upload a PDF, DOC, or DOCX file.');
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
    
    const handleRemoveFile = () => {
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
            <div className="flex justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="w-full max-w-2xl">
                    <InteractiveAnalysisAnimation progress={progress} />
                </div>
            </div>
        );
    }

    const renderUploadState = () => (
        <div 
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={handleFileInputClick}
            className={`relative w-full p-10 border-2 border-dashed rounded-xl cursor-pointer transition-colors duration-300 ${isDragging ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/30' : 'border-zinc-300 dark:border-zinc-600 hover:border-purple-400 dark:hover:border-purple-500 hover:bg-zinc-50/50 dark:hover:bg-zinc-700/50'}`}
            role="button"
            aria-label="Upload resume file"
        >
            <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={handleFileSelect}
            />
            <div className="flex flex-col items-center justify-center space-y-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-700">
                    <UploadIcon className="h-8 w-8 text-zinc-500 dark:text-zinc-400" />
                </div>
                <div className="text-center">
                    <p className="text-lg font-semibold text-zinc-700 dark:text-zinc-200">
                        Drag & drop your file here
                    </p>
                    <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                        Accepted file types: .pdf, .docx, .doc (Max file size: 5MB)
                    </p>
                </div>
                <p className="text-zinc-500 dark:text-zinc-400">or click to select a file</p>
            </div>
        </div>
    );

    const renderFileSelectedState = () => (
        <div className="bg-zinc-100 dark:bg-zinc-700 p-6 rounded-lg border border-zinc-200 dark:border-zinc-600 text-left">
            <div className="flex items-center justify-between">
                <div>
                    <p className="font-semibold text-zinc-800 dark:text-zinc-100 break-all">{file?.name}</p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">{file && (file.size / 1024).toFixed(2)} KB</p>
                </div>
                <button onClick={handleRemoveFile} className="text-red-500 hover:text-red-700 dark:hover:text-red-400 font-semibold">
                    Remove
                </button>
            </div>
        </div>
    );


    return (
        <div className="flex justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-2xl text-center space-y-8">
                {/* Resume Upload Card */}
                <div className="bg-white dark:bg-zinc-800 p-8 sm:p-12 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-700">
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50">Upload Your Resume for AI Analysis</h1>
                    <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
                        We'll check your document against top Applicant Tracking Systems (ATS) and provide actionable feedback.
                    </p>

                    <div className="mt-8">
                        {file ? renderFileSelectedState() : renderUploadState()}
                        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
                    </div>
                </div>

                {/* Job Description Card */}
                <div className="bg-white dark:bg-zinc-800 p-8 sm:p-12 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-700">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-zinc-50">Want Accurate Score? Add Job Descriptions</h2>
                     <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
                        For the most accurate keyword analysis, add one or more job descriptions you are targeting. (This is optional)
                    </p>
                    <div className="mt-8 text-left">
                        <textarea
                            value={currentJobDescription}
                            onChange={(e) => setCurrentJobDescription(e.target.value)}
                            placeholder="Paste the full Job Description text here..."
                            className="w-full h-32 p-4 border border-zinc-300 dark:border-zinc-600 rounded-lg resize-y focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-shadow bg-transparent dark:text-zinc-200 dark:placeholder-zinc-500"
                            aria-label="New Job Description Input"
                        />
                        <div className="flex justify-end">
                            <button
                                onClick={handleAddJobDescription}
                                disabled={!currentJobDescription.trim()}
                                className="mt-2 bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300 font-semibold py-2 px-4 rounded-lg hover:bg-purple-200 dark:hover:bg-purple-900/80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                Add Description
                            </button>
                        </div>

                        {jobDescriptions.length > 0 && (
                            <div className="mt-6 space-y-3">
                                <h3 className="font-semibold text-zinc-700 dark:text-zinc-300">Added Job Descriptions ({jobDescriptions.length}):</h3>
                                {jobDescriptions.map((desc, index) => (
                                    <div key={index} className="flex items-start justify-between p-3 bg-zinc-50 dark:bg-zinc-700/50 rounded-lg border border-zinc-200 dark:border-zinc-700 gap-4">
                                        <p className="text-sm text-zinc-600 dark:text-zinc-400 text-left flex-grow break-words">
                                            {`Description ${index + 1}: ${desc.substring(0, 80)}${desc.length > 80 ? '...' : ''}`}
                                        </p>
                                        <button onClick={() => handleRemoveJobDescription(index)} className="text-red-500 hover:text-red-700 dark:hover:text-red-400 font-semibold flex-shrink-0 text-sm">
                                            Remove
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                        
                        <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-500">
                            The AI will synthesize information from all added descriptions. This data is only used for analysis and is not saved.
                        </p>
                    </div>
                </div>
                
                {/* Action Card */}
                <div className="bg-white dark:bg-zinc-800 p-8 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-700">
                     <div className="flex flex-col items-center gap-4">
                        <button 
                            onClick={handleStartAnalysis}
                            disabled={!file}
                            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-3 px-8 rounded-full text-lg hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100">
                            {jobDescriptions.length > 0 ? 'Analyze With Job Descriptions' : 'Analyze My Resume'}
                        </button>
                         <button
                            onClick={onViewSampleReport}
                            className="group w-full text-zinc-800 dark:text-zinc-200 font-semibold py-3 px-8 rounded-full text-lg transition-all duration-300 text-center flex items-center justify-center gap-2 border-2 border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                        >
                            View a Sample Report
                            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UploadPage;