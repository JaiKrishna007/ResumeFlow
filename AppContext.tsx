
import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { AnalysisReport } from './pages/AnalysisReportPage';

interface AppContextType {
  isLoggedIn: boolean;
  setIsLoggedIn: (value: boolean) => void;
  analysisReport: AnalysisReport | null;
  setAnalysisReport: (report: AnalysisReport | null) => void;
  jobRole: string | null;
  setJobRole: (role: string | null) => void;
  analysisHistory: AnalysisReport[];
  setAnalysisHistory: React.Dispatch<React.SetStateAction<AnalysisReport[]>>;
  isAnalyzing: boolean;
  setIsAnalyzing: (value: boolean) => void;
  error: string | null;
  setError: (error: string | null) => void;
  handleAnalysisComplete: (jobDescriptions: string[], resumeFile: { data: string, mimeType: string, name: string }) => Promise<void>;
  handleViewReportFromHistory: (report: AnalysisReport) => void;
  handleViewSampleReport: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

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

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [jobRole, setJobRole] = useState<string | null>(null);
  const [analysisReport, setAnalysisReport] = useState<AnalysisReport | null>(null);
  const [analysisHistory, setAnalysisHistory] = useState<AnalysisReport[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalysisComplete = useCallback(async (jobDescriptions: string[], resumeFile: { data: string, mimeType: string, name: string }) => {
    if (!resumeFile) return;

    setIsAnalyzing(true);
    setAnalysisReport(null);
    setError(null);
    
    try {
      const { GoogleGenAI, Type } = await import("@google/genai");
      const ai = new GoogleGenAI({apiKey: process.env.API_KEY});

      const reportSchema = {
          type: Type.OBJECT,
          properties: {
              candidateName: { type: Type.STRING, description: "The full name of the candidate. Should be 'Unknown Candidate' if a name cannot be identified with high confidence." },
              resumeTitle: { type: Type.STRING, description: "A dynamic and professional title for the resume. It should be based on the target job role from the job description if available, or the candidate's experience level and field from the resume content otherwise." },
              jobRole: { type: Type.STRING, description: "A synthesized job role based on the provided job description(s). Null if no description is provided." },
              overallScore: { type: Type.INTEGER, description: "A weighted average score from 0-100." },
              atsScore: { type: Type.INTEGER, description: "ATS compatibility score from 0-100." },
              keywordScore: { type: Type.INTEGER, description: "Keyword match score from 0-100." },
              structureScore: { type: Type.INTEGER, description: "Structure and format score from 0-100." },
              readabilityScore: { type: Type.INTEGER, description: "Readability score from 0-100, based on factors like sentence complexity." },
              toneScore: { type: Type.INTEGER, description: "Tone analysis score from 0-100 for professionalism and confidence." },
              sentimentScore: { type: Type.INTEGER, description: "Sentiment analysis score from 0-100. Higher scores indicate a more positive and confident sentiment." },
              quantificationScore: { type: Type.INTEGER, description: "Quantification score from 0-100, based on the use of metrics and numbers to show impact." },
              keywords: {
                  type: Type.OBJECT,
                  properties: {
                      found: { type: Type.ARRAY, items: { type: Type.STRING } },
                      missing: { type: Type.ARRAY, items: { type: Type.STRING } }
                  },
                  required: ['found', 'missing']
              },
              atsChecks: {
                  type: Type.OBJECT,
                  properties: {
                      passed: { type: Type.ARRAY, items: { type: Type.STRING } },
                      failed: { type: Type.ARRAY, items: { type: Type.STRING } }
                  },
                  required: ['passed', 'failed']
              },
              languageExamples: {
                  type: Type.ARRAY,
                  items: {
                      type: Type.OBJECT,
                      properties: {
                          weak: { type: Type.STRING, description: "A weak phrase found in the resume." },
                          strong: { type: Type.STRING, description: "A suggested stronger alternative." }
                      },
                      required: ['weak', 'strong']
                  }
              },
              skillScores: {
                  type: Type.ARRAY,
                  description: "Scores for the top 5-7 most relevant skills.",
                  items: {
                      type: Type.OBJECT,
                      properties: {
                          skill: { type: Type.STRING, description: "The name of the skill." },
                          score: { type: Type.INTEGER, description: "The score for that skill from 0-100." }
                      },
                      required: ['skill', 'score']
                  }
              },
              generalTips: {
                  type: Type.OBJECT,
                  description: "General resume writing tips categorized.",
                  properties: {
                      formatting: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Tips on layout, fonts, and visual presentation." },
                      content: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Tips on what to write and how to phrase accomplishments." },
                      tailoring: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Tips on customizing the resume for a specific job." }
                  },
                  required: ['formatting', 'content', 'tailoring']
              }
          },
          required: [
            'candidateName', 'resumeTitle', 'jobRole', 'overallScore', 'atsScore', 'keywordScore', 'structureScore', 
            'readabilityScore', 'toneScore', 'sentimentScore', 'quantificationScore', 'keywords', 'atsChecks', 'languageExamples', 'skillScores', 'generalTips'
          ]
      };
      
      const jobDescriptionsText = jobDescriptions.length > 0
        ? jobDescriptions.join('\n\n---\n\n')
        : "No job description provided. Analyze for general best practices.";

      const prompt = `Analyze the attached resume file. Your primary and most critical task is to accurately extract the candidate's full name. Follow these rules for name extraction:
      1.  **Locate the Name:** The name is almost always the largest, most prominent text at the top of the document, styled as a main header.
      2.  **Verify with Context:** The name is usually followed by contact details like an email address, phone number, or LinkedIn profile. Use this proximity to confirm the name.
      3.  **Avoid False Positives:** Do NOT extract names from other sections, such as a manager's name in the work history or names listed under 'References'.
      4.  **Handle Failure:** If you cannot identify a name that fits these criteria, and only in that case, return the exact string 'Unknown Candidate' for the 'candidateName' field. Do not guess or invent a name.

      After extracting the name, provide a comprehensive analysis in a valid JSON format. The analysis should include:
      - A dynamic and context-aware 'resumeTitle'. If job descriptions are provided, the title should reflect the synthesized target role (e.g., 'Senior Product Manager Resume'). If not, it should be a professional title based on the resume's content (e.g., 'Experienced Software Engineer Resume').
      - A 'jobRole' field containing the synthesized job title from all provided descriptions. If no description is provided, this should be null.
      - An 'atsScore' (0-100) based on parsability, standard fonts, clear headings, and absence of complex elements.
      - A 'keywordScore' (0-100) based on how well the resume's skills and experience match the provided job description(s).
      - A 'structureScore' (0-100) based on logical flow, consistent formatting, and readability.
      - An 'overallScore' which is a deterministic weighted average calculated using this exact formula: (atsScore * 0.3) + (keywordScore * 0.3) + (structureScore * 0.15) + (readabilityScore * 0.05) + (toneScore * 0.05) + (sentimentScore * 0.05) + (quantificationScore * 0.1). The final result must be rounded to the nearest integer.
      - A 'readabilityScore' (0-100) based on clarity and conciseness, aiming for a Flesch-Kincaid grade level of 8-11. A higher score is better.
      - A 'toneScore' (0-100) analyzing the language for confidence, proactivity, and professionalism.
      - A 'sentimentScore' (0-100) analyzing the overall sentiment. A positive, confident tone should score higher.
      - A 'quantificationScore' (0-100) measuring how well achievements are quantified with numbers, percentages, or concrete metrics. A higher score means better use of data to show impact.
      - A list of 'keywords' found and missing from the resume compared to the synthesized requirements from all job descriptions.
      - A list of 'atsChecks' that passed and failed. The check names MUST be chosen from the following list: ['Standard Font Used', 'Consistent Formatting', 'Clear Headings', 'Contact Information Parsable', 'No Complex Graphics or Tables', 'Standard Date Formatting', 'Proper Use of Bullet Points', 'Absence of Headers/Footers', 'File Naming Convention']. Assess the 'File Naming Convention' based on the provided filename and the extracted candidate name. A professional name would be 'FirstName-LastName-Resume.pdf'. Check for standard bullet points (circles/squares) and verify critical info is not in headers/footers.
      - Provide two to four 'languageExamples'. For each example, identify a 'weak' phrase from the resume (e.g., "Responsible for...") and suggest a 'strong', action-oriented alternative that quantifies the achievement where possible (e.g., "Increased sales by 15%...").
      - A list of 'skillScores' for the top 5-7 most important skills based on the job descriptions. Each item must have a 'skill' name and a 'score' (0-100) reflecting the demonstrated proficiency in the resume.
      - Provide a list of 'generalTips' categorized into 'formatting' (e.g., "Use a clean, professional font between 10-12pt."), 'content' (e.g., "Start bullet points with strong action verbs."), and 'tailoring' (e.g., "Mirror keywords from the job description in your skills section."). Provide 2-3 tips per category.

      Resume Filename:
      ---
      ${resumeFile.name}
      ---

      Job Descriptions (if any):
      ---
      ${jobDescriptionsText}
      ---
      Ensure the output is ONLY the JSON object conforming to the schema.`;

      const filePart = { inlineData: { mimeType: resumeFile.mimeType, data: resumeFile.data } };
      const textPart = { text: prompt };

      const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: { parts: [filePart, textPart] },
          config: {
              responseMimeType: "application/json",
              responseSchema: reportSchema,
              temperature: 0
          }
      });
      
      const reportJson = JSON.parse(response.text);
      const { jobRole: extractedJobRole, ...restOfReport } = reportJson;
      
      const finalReport: AnalysisReport = {
        ...restOfReport,
        originalFilename: resumeFile.name,
      };

      setAnalysisReport(finalReport);
      if (isLoggedIn) {
        setAnalysisHistory(prev => [finalReport, ...prev]);
      }
      setJobRole(extractedJobRole);

    } catch (error) {
      console.error("Error analyzing resume:", error);
      if (error instanceof Error && (error.message.toLowerCase().includes('quota') || error.message.toLowerCase().includes('rate limit'))) {
          setError("The API is currently experiencing high traffic, and the daily usage limit has been reached. Please try again tomorrow. We apologize for the inconvenience.");
      } else {
          setError("An unexpected error occurred during the analysis. Please check your file format or try again later.");
      }
      setAnalysisReport(null);
    } finally {
      setIsAnalyzing(false);
    }
  }, [isLoggedIn]);

  const handleViewReportFromHistory = useCallback((report: AnalysisReport) => {
    setAnalysisReport(report);
  }, []);

  const handleViewSampleReport = useCallback(() => {
    setAnalysisReport(SAMPLE_REPORT_DATA);
    setJobRole("Senior Software Engineer");
  }, []);

  return (
    <AppContext.Provider value={{
      isLoggedIn,
      setIsLoggedIn,
      analysisReport,
      setAnalysisReport,
      jobRole,
      setJobRole,
      analysisHistory,
      setAnalysisHistory,
      isAnalyzing,
      setIsAnalyzing,
      error,
      setError,
      handleAnalysisComplete,
      handleViewReportFromHistory,
      handleViewSampleReport,
    }}>
      {children}
    </AppContext.Provider>
  );
};

