'use client';

import { Resume } from '@/types';
import { generateResumePDF, downloadPDF } from '@/lib/pdfGenerator';

interface ResumeDisplayProps {
  resume: Resume;
  explanation?: string;
  onStartOver: () => void;
}

export default function ResumeDisplay({ resume, explanation, onStartOver }: ResumeDisplayProps) {
  const handleDownloadPDF = () => {
    try {
      const doc = generateResumePDF(resume);
      downloadPDF(doc, `${resume.personalInfo.name.replace(/\s+/g, '_')}_curriculo.pdf`);
    } catch (error) {
      console.error('Erro ao gerar PDF:', error);
      alert('Erro ao gerar PDF. Tente novamente.');
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Explicação da IA */}
      {explanation && (
        <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="text-lg font-semibold text-blue-800 mb-3 flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            Por que fizemos essas escolhas?
          </h3>
          <div className="text-blue-700 whitespace-pre-line">{explanation}</div>
        </div>
      )}

      {/* Preview do Currículo */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8 pb-6 border-b border-gray-200">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {resume.personalInfo.name}
            </h1>
            <div className="text-gray-600 space-y-1">
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                <span>{resume.personalInfo.email}</span>
                <span>{resume.personalInfo.phone}</span>
                {resume.personalInfo.location && <span>{resume.personalInfo.location}</span>}
              </div>
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                {resume.personalInfo.linkedin && (
                  <span className="text-blue-600">{resume.personalInfo.linkedin}</span>
                )}
                {resume.personalInfo.website && (
                  <span className="text-blue-600">{resume.personalInfo.website}</span>
                )}
              </div>
            </div>
          </div>

          {/* Resumo */}
          {resume.summary && (
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-800 mb-3 uppercase tracking-wide">
                Resumo Profissional
              </h2>
              <p className="text-gray-700 leading-relaxed">{resume.summary}</p>
            </div>
          )}

          {/* Experiência */}
          {resume.experience.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-800 mb-4 uppercase tracking-wide">
                Experiência Profissional
              </h2>
              <div className="space-y-6">
                {resume.experience.map((exp, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-gray-800">{exp.position}</h3>
                      <span className="text-gray-600 text-sm">
                        {exp.startDate} - {exp.endDate || 'Atual'}
                      </span>
                    </div>
                    <div className="text-gray-700 mb-2">
                      {exp.company} {exp.location && `| ${exp.location}`}
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                      {exp.description.map((desc, descIndex) => (
                        <li key={descIndex}>{desc}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Educação */}
          {resume.education.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-800 mb-4 uppercase tracking-wide">
                Educação
              </h2>
              <div className="space-y-4">
                {resume.education.map((edu, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">
                          {edu.degree} em {edu.field}
                        </h3>
                        <div className="text-gray-700">
                          {edu.institution} {edu.location && `| ${edu.location}`}
                        </div>
                      </div>
                      <span className="text-gray-600 text-sm">
                        {edu.startDate} - {edu.endDate || 'Atual'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Habilidades */}
          {resume.skills.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-800 mb-3 uppercase tracking-wide">
                Habilidades
              </h2>
              <div className="flex flex-wrap gap-2">
                {resume.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Idiomas */}
          {resume.languages && resume.languages.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-800 mb-3 uppercase tracking-wide">
                Idiomas
              </h2>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                {resume.languages.map((lang, index) => (
                  <li key={index}>{lang}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Certificações */}
          {resume.certifications && resume.certifications.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-800 mb-3 uppercase tracking-wide">
                Certificações
              </h2>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                {resume.certifications.map((cert, index) => (
                  <li key={index}>{cert}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Ações */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={handleDownloadPDF}
          className="flex-1 bg-green-600 text-white py-3 px-6 rounded-md hover:bg-green-700 transition-colors font-medium flex items-center justify-center"
        >
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
          Baixar PDF
        </button>
        <button
          onClick={onStartOver}
          className="flex-1 bg-gray-600 text-white py-3 px-6 rounded-md hover:bg-gray-700 transition-colors font-medium"
        >
          Criar Novo Currículo
        </button>
      </div>
    </div>
  );
}
