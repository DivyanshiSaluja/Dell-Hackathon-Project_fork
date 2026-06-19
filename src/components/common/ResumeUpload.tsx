import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, FileText, CheckCircle, RefreshCw, Loader } from 'lucide-react';
import { stitchFunctions } from '../../lib/stitch';

interface ResumeUploadProps {
  onParsed: (parsedData: {
    skills: string[];
    domainExpertise: string;
    githubUrl: string;
    linkedInUrl: string;
  }) => void;
  roleColor?: 'violet' | 'emerald' | 'amber';
}

export const ResumeUpload: React.FC<ResumeUploadProps> = ({
  onParsed,
  roleColor = 'emerald'
}) => {
  const [file, setFile] = useState<File | null>(null);
  const [isParsing, setIsParsing] = useState(false);
  const [parsed, setParsed] = useState(false);

  const colors = {
    violet: {
      border: 'border-violet-300 dark:border-violet-800 focus-within:border-violet-500',
      text: 'text-violet-600 dark:text-violet-400',
      bg: 'bg-violet-50/50 dark:bg-violet-950/10'
    },
    emerald: {
      border: 'border-emerald-300 dark:border-emerald-800 focus-within:border-emerald-500',
      text: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-50/50 dark:bg-emerald-950/10'
    },
    amber: {
      border: 'border-amber-300 dark:border-amber-800 focus-within:border-amber-500',
      text: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-amber-50/50 dark:bg-amber-950/10'
    }
  };

  const activeColor = colors[roleColor];

  const onDrop = async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    const uploadedFile = acceptedFiles[0];
    setFile(uploadedFile);
    setIsParsing(true);
    setParsed(false);

    try {
      // Call mock Stitch serverless function
      const parsedData = await stitchFunctions.parseResume(uploadedFile.name);
      onParsed(parsedData);
      setParsed(true);
    } catch (error) {
      console.error("Failed to parse resume", error);
    } finally {
      setIsParsing(false);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf']
    },
    maxFiles: 1,
    disabled: isParsing
  });

  return (
    <div className="w-full">
      <div 
        {...getRootProps()} 
        className={`
          border-2 border-dashed rounded-2xl p-6 text-center transition-all cursor-pointer
          ${isDragActive ? 'border-dashed scale-[0.99] border-current' : 'border-neutral-200 dark:border-neutral-800'}
          ${file ? activeColor.bg : 'bg-white dark:bg-neutral-850 hover:bg-neutral-50 dark:hover:bg-neutral-800'}
          ${isParsing ? 'opacity-80 cursor-wait' : ''}
        `}
      >
        <input {...getInputProps()} />
        
        <div className="flex flex-col items-center justify-center space-y-3">
          {isParsing ? (
            <>
              <Loader className="w-10 h-10 animate-spin text-neutral-400" />
              <div>
                <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                  AI Analyzing Resume...
                </p>
                <p className="text-xs text-neutral-400 mt-1">
                  Extracting skills, social profiles, and domain focus
                </p>
              </div>
            </>
          ) : file ? (
            <>
              <div className="flex items-center gap-2 p-3 bg-white dark:bg-neutral-800 rounded-xl border border-neutral-100 dark:border-neutral-700 shadow-sm max-w-xs mx-auto">
                <FileText className={`w-8 h-8 flex-shrink-0 ${activeColor.text}`} />
                <div className="text-left overflow-hidden">
                  <p className="text-xs font-semibold text-neutral-700 dark:text-neutral-200 truncate">
                    {file.name}
                  </p>
                  <p className="text-[10px] text-neutral-400">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              
              {parsed ? (
                <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle className="w-4 h-4" />
                  AI Auto-parsed! Form fields updated below.
                </div>
              ) : (
                <p className="text-xs text-neutral-400">
                  File uploaded successfully
                </p>
              )}

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-neutral-200 dark:border-neutral-800 rounded-xl text-xs font-semibold text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors">
                <RefreshCw className="w-3.5 h-3.5" />
                Upload Different PDF
              </div>
            </>
          ) : (
            <>
              <div className={`p-3 rounded-2xl ${activeColor.bg}`}>
                <UploadCloud className={`w-8 h-8 ${activeColor.text}`} />
              </div>
              <div>
                <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                  <span className={activeColor.text}>Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-neutral-400 mt-1">
                  Upload PDF Resume (Max 5MB)
                </p>
              </div>
              <p className="text-[10px] text-neutral-400 bg-neutral-100 dark:bg-neutral-800 px-2.5 py-1 rounded-full border border-neutral-100 dark:border-neutral-700">
                ✦ AI will auto-fill your skills, github, and expertise tags
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
