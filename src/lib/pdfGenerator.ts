import jsPDF from 'jspdf';
import { Resume } from '@/types';

export function generateResumePDF(resume: Resume): jsPDF {
  const doc = new jsPDF();
  let yPosition = 20;
  const lineHeight = 6;
  const sectionSpacing = 10;
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - (margin * 2);
  
  // Configurações de fonte
  doc.setFont('helvetica');
  
  // Header - Nome
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text(resume.personalInfo.name, pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 10;
  
  // Informações de contato
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  const contactInfo = [
    resume.personalInfo.email,
    resume.personalInfo.phone,
    resume.personalInfo.location
  ].filter(Boolean).join(' | ');
  
  doc.text(contactInfo, pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 5;
  
  // Links (LinkedIn, Website)
  if (resume.personalInfo.linkedin || resume.personalInfo.website) {
    const links = [resume.personalInfo.linkedin, resume.personalInfo.website]
      .filter(Boolean).join(' | ');
    doc.text(links, pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 5;
  }
  
  yPosition += sectionSpacing;
  
  // Linha separadora
  doc.setLineWidth(0.5);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);
  yPosition += sectionSpacing;
  
  // Resumo Profissional
  if (resume.summary) {
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('RESUMO PROFISSIONAL', margin, yPosition);
    yPosition += 8;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    const summaryLines = doc.splitTextToSize(resume.summary, contentWidth);
    doc.text(summaryLines, margin, yPosition);
    yPosition += summaryLines.length * lineHeight + sectionSpacing;
  }
  
  // Experiência Profissional
  if (resume.experience.length > 0) {
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('EXPERIÊNCIA PROFISSIONAL', margin, yPosition);
    yPosition += 8;
    
    resume.experience.forEach((exp, index) => {
      // Verificar se precisa de nova página
      if (yPosition > 250) {
        doc.addPage();
        yPosition = 20;
      }
      
      // Cargo e período
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text(exp.position, margin, yPosition);
      
      const period = `${exp.startDate} - ${exp.endDate || 'Atual'}`;
      doc.text(period, pageWidth - margin, yPosition, { align: 'right' });
      yPosition += 6;
      
      // Empresa e localização
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const companyInfo = exp.location ? `${exp.company} | ${exp.location}` : exp.company;
      doc.text(companyInfo, margin, yPosition);
      yPosition += 6;
      
      // Descrições
      exp.description.forEach(desc => {
        const bullet = '• ';
        const descLines = doc.splitTextToSize(desc, contentWidth - 10);
        doc.text(bullet + descLines[0], margin + 5, yPosition);
        if (descLines.length > 1) {
          for (let i = 1; i < descLines.length; i++) {
            yPosition += lineHeight;
            doc.text(descLines[i], margin + 10, yPosition);
          }
        }
        yPosition += lineHeight;
      });
      
      yPosition += 5; // Espaço entre experiências
    });
    
    yPosition += sectionSpacing;
  }
  
  // Educação
  if (resume.education.length > 0) {
    // Verificar se precisa de nova página
    if (yPosition > 220) {
      doc.addPage();
      yPosition = 20;
    }
    
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('EDUCAÇÃO', margin, yPosition);
    yPosition += 8;
    
    resume.education.forEach(edu => {
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text(`${edu.degree} em ${edu.field}`, margin, yPosition);
      
      const period = `${edu.startDate} - ${edu.endDate || 'Atual'}`;
      doc.text(period, pageWidth - margin, yPosition, { align: 'right' });
      yPosition += 6;
      
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const institutionInfo = edu.location ? `${edu.institution} | ${edu.location}` : edu.institution;
      doc.text(institutionInfo, margin, yPosition);
      yPosition += 8;
    });
    
    yPosition += sectionSpacing;
  }
  
  // Habilidades
  if (resume.skills.length > 0) {
    // Verificar se precisa de nova página
    if (yPosition > 250) {
      doc.addPage();
      yPosition = 20;
    }
    
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('HABILIDADES', margin, yPosition);
    yPosition += 8;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    const skillsText = resume.skills.join(' • ');
    const skillsLines = doc.splitTextToSize(skillsText, contentWidth);
    doc.text(skillsLines, margin, yPosition);
    yPosition += skillsLines.length * lineHeight + sectionSpacing;
  }
  
  // Idiomas
  if (resume.languages && resume.languages.length > 0) {
    // Verificar se precisa de nova página
    if (yPosition > 250) {
      doc.addPage();
      yPosition = 20;
    }
    
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('IDIOMAS', margin, yPosition);
    yPosition += 8;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    resume.languages.forEach(lang => {
      doc.text(`• ${lang}`, margin, yPosition);
      yPosition += lineHeight;
    });
    
    yPosition += sectionSpacing;
  }
  
  // Certificações
  if (resume.certifications && resume.certifications.length > 0) {
    // Verificar se precisa de nova página
    if (yPosition > 250) {
      doc.addPage();
      yPosition = 20;
    }
    
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('CERTIFICAÇÕES', margin, yPosition);
    yPosition += 8;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    resume.certifications.forEach(cert => {
      doc.text(`• ${cert}`, margin, yPosition);
      yPosition += lineHeight;
    });
  }
  
  return doc;
}

export function downloadPDF(doc: jsPDF, filename: string): void {
  doc.save(filename);
}
