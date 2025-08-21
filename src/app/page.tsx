'use client';

import { useState } from 'react';
import JobInput from '@/components/JobInput';
import ResumeUpload from '@/components/ResumeUpload';
import ResumeAnalysisDisplay from '@/components/ResumeAnalysisDisplay';
import PersonalInfoForm from '@/components/PersonalInfoForm';
import ResumeDisplay from '@/components/ResumeDisplay';
import DemoBanner from '@/components/DemoBanner';
import { JobPosting, Resume, ResumeAnalysis } from '@/types';

type Step = 'job-input' | 'resume-upload' | 'resume-analysis' | 'personal-info' | 'resume-display';

export default function Home() {
  const [currentStep, setCurrentStep] = useState<Step>('job-input');
  const [jobPosting, setJobPosting] = useState<JobPosting | null>(null);
  const [currentResume, setCurrentResume] = useState<Resume | null>(null);
  const [resumeAnalysis, setResumeAnalysis] = useState<ResumeAnalysis | null>(null);
  const [generatedResume, setGeneratedResume] = useState<Resume | null>(null);
  const [explanation, setExplanation] = useState<string>('');

  const handleJobAnalyzed = (job: JobPosting) => {
    setJobPosting(job);
    setCurrentStep('resume-upload');
  };

  const handleResumeUploaded = async (resumeData: any) => {
    // Converter dados do upload para formato Resume
    const resume: Resume = {
      personalInfo: resumeData.resume.personalInfo || {
        name: '',
        email: '',
        phone: '',
      },
      experience: resumeData.resume.experience || [],
      education: resumeData.resume.education || [],
      skills: resumeData.resume.skills || [],
      summary: resumeData.resume.summary,
    };

    setCurrentResume(resume);

    // Analisar currículo com a vaga
    try {
      const response = await fetch('/api/analyze-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resume,
          jobPosting,
        }),
      });

      const result = await response.json();
      if (response.ok) {
        setResumeAnalysis(result.data);
        setCurrentStep('resume-analysis');
      }
    } catch (error) {
      console.error('Erro ao analisar currículo:', error);
    }
  };

  const handleSkipUpload = () => {
    setCurrentStep('personal-info');
  };

  const handleGenerateNew = () => {
    setCurrentStep('personal-info');
  };

  const handleEditCurrent = () => {
    // Por enquanto, redireciona para gerar novo
    setCurrentStep('personal-info');
  };

  const handleInfoSubmitted = (data: { resume: Resume; explanation: string }) => {
    setGeneratedResume(data.resume);
    setExplanation(data.explanation);
    setCurrentStep('resume-display');
  };

  const handleStartOver = () => {
    setCurrentStep('job-input');
    setJobPosting(null);
    setCurrentResume(null);
    setResumeAnalysis(null);
    setGeneratedResume(null);
    setExplanation('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Demo Banner */}
      <DemoBanner />
      
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">
              Resumize
            </h1>
            <div className="text-sm text-gray-600">
              Currículos inteligentes com IA
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Progress Indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[
              { step: 'job-input', label: 'Vaga', number: 1 },
              { step: 'resume-upload', label: 'Currículo', number: 2 },
              { step: 'personal-info', label: 'Informações', number: 3 },
              { step: 'resume-display', label: 'Resultado', number: 4 },
            ].map((item, index) => {
              const isActive = currentStep === item.step || 
                (currentStep === 'resume-analysis' && item.step === 'resume-upload');
              const isCompleted = 
                (currentStep === 'resume-upload' && item.step === 'job-input') ||
                (currentStep === 'resume-analysis' && ['job-input', 'resume-upload'].includes(item.step as string)) ||
                (currentStep === 'personal-info' && ['job-input', 'resume-upload'].includes(item.step as string)) ||
                (currentStep === 'resume-display' && ['job-input', 'resume-upload', 'personal-info'].includes(item.step as string));

              return (
                <div key={item.step} className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      isCompleted
                        ? 'bg-green-600 text-white'
                        : isActive
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {isCompleted ? '✓' : item.number}
                  </div>
                  <span
                    className={`ml-2 text-sm font-medium ${
                      isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-500'
                    }`}
                  >
                    {item.label}
                  </span>
                  {index < 3 && (
                    <div
                      className={`w-8 h-0.5 mx-4 ${
                        isCompleted ? 'bg-green-600' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Content */}
        {currentStep === 'job-input' && (
          <JobInput onJobAnalyzed={handleJobAnalyzed} />
        )}

        {currentStep === 'resume-upload' && (
          <ResumeUpload
            onResumeUploaded={handleResumeUploaded}
            onSkipUpload={handleSkipUpload}
          />
        )}

        {currentStep === 'resume-analysis' && resumeAnalysis && (
          <ResumeAnalysisDisplay
            analysis={resumeAnalysis}
            onGenerateNew={handleGenerateNew}
            onEditCurrent={handleEditCurrent}
          />
        )}

        {currentStep === 'personal-info' && (
          <PersonalInfoForm
            onInfoSubmitted={handleInfoSubmitted}
            jobPosting={jobPosting}
          />
        )}

        {currentStep === 'resume-display' && generatedResume && (
          <ResumeDisplay
            resume={generatedResume}
            explanation={explanation}
            onStartOver={handleStartOver}
          />
        )}
      </main>
    </div>
  );
}
