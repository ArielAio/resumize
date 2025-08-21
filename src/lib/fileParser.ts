import { Resume } from '@/types';

export async function parseResumeFile(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const fileType = file.type;

  if (fileType === 'application/pdf') {
    // Para o MVP, vamos extrair texto básico ou solicitar que o usuário cole o texto
    // Em produção, implementar um parser de PDF mais robusto
    throw new Error('Parser de PDF em desenvolvimento. Por favor, use um arquivo DOCX ou insira suas informações manualmente.');
  } else if (
    fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ) {
    // Para DOCX, vamos implementar uma extração básica
    // Em produção, usar uma biblioteca mais robusta
    throw new Error('Parser de DOCX em desenvolvimento. Por favor, insira suas informações manualmente por enquanto.');
  } else if (fileType === 'text/plain') {
    // Suporte básico para arquivos de texto
    const text = await file.text();
    return text;
  } else {
    throw new Error('Formato de arquivo não suportado. Por favor, insira suas informações manualmente.');
  }
}

export function extractResumeData(text: string): Partial<Resume> {
  // Função básica para extrair dados estruturados do texto
  // Em uma versão mais avançada, poderia usar IA para extrair melhor
  const lines = text.split('\n').filter(line => line.trim());
  
  const resume: Partial<Resume> = {
    personalInfo: {
      name: '',
      email: '',
      phone: '',
    },
    experience: [],
    education: [],
    skills: [],
  };

  // Extrair email
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
  const emailMatch = text.match(emailRegex);
  if (emailMatch) {
    resume.personalInfo!.email = emailMatch[0];
  }

  // Extrair telefone
  const phoneRegex = /[\+]?[1-9]?[\d\s\(\)-]{8,}/;
  const phoneMatch = text.match(phoneRegex);
  if (phoneMatch) {
    resume.personalInfo!.phone = phoneMatch[0];
  }

  // Tentar extrair nome (primeira linha que parece um nome)
  for (const line of lines) {
    if (line.length > 5 && line.length < 50 && !line.includes('@') && !line.includes('http')) {
      const words = line.trim().split(' ');
      if (words.length >= 2 && words.length <= 4) {
        resume.personalInfo!.name = line.trim();
        break;
      }
    }
  }

  return resume;
}

export async function validateFile(file: File): Promise<boolean> {
  const maxSize = 10 * 1024 * 1024; // 10MB
  const allowedTypes = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/msword'
  ];

  if (file.size > maxSize) {
    throw new Error('Arquivo muito grande. Máximo 10MB.');
  }

  if (!allowedTypes.includes(file.type)) {
    throw new Error('Formato não suportado. Use PDF ou DOCX.');
  }

  return true;
}
