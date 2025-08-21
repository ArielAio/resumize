import { Ollama } from 'ollama';
import { JobPosting, Resume, ResumeAnalysis } from '@/types';
import { 
  DEMO_JOB_POSTING, 
  DEMO_RESUME_ANALYSIS, 
  DEMO_GENERATED_RESUME, 
  DEMO_EXPLANATION 
} from './demoData';

const ollama = new Ollama({
  host: 'http://localhost:11434'
});

export class AIService {
  private model = 'llama3.1:8b'; // Pode ser alterado para deepseek-coder:6.7b
  private useDemoMode = false;

  async isAvailable(): Promise<boolean> {
    try {
      await ollama.list();
      return true;
    } catch (error) {
      console.log('Ollama não disponível, usando modo demonstração');
      this.useDemoMode = true;
      return true; // Retorna true para permitir uso em modo demo
    }
  }

  async analyzeJobPosting(jobDescription: string): Promise<JobPosting> {
    if (this.useDemoMode) {
      // Simula um delay para parecer processamento real
      await new Promise(resolve => setTimeout(resolve, 1500));
      return DEMO_JOB_POSTING;
    }

    const prompt = `
Analise a seguinte descrição de vaga e extraia as informações estruturadas:

DESCRIÇÃO DA VAGA:
${jobDescription}

Retorne apenas um JSON válido com a seguinte estrutura:
{
  "title": "título da vaga",
  "description": "descrição resumida",
  "requirements": ["requisito 1", "requisito 2"],
  "skills": ["skill 1", "skill 2"],
  "location": "localização (se mencionada)",
  "company": "empresa (se mencionada)"
}
`;

    try {
      const response = await ollama.generate({
        model: this.model,
        prompt,
        stream: false,
      });

      return JSON.parse(response.response);
    } catch (error) {
      console.error('Erro ao analisar vaga:', error);
      throw new Error('Falha ao analisar a vaga');
    }
  }

  async analyzeResume(resume: Resume, jobPosting?: JobPosting): Promise<ResumeAnalysis> {
    if (this.useDemoMode) {
      // Simula um delay para parecer processamento real
      await new Promise(resolve => setTimeout(resolve, 2000));
      return DEMO_RESUME_ANALYSIS;
    }

    const jobContext = jobPosting ? `
VAGA ALVO:
${jobPosting.title} na ${jobPosting.company}
Requisitos: ${jobPosting.requirements.join(', ')}
Skills necessárias: ${jobPosting.skills.join(', ')}
` : '';

    const prompt = `
Analise o seguinte currículo e forneça insights detalhados:

${jobContext}

CURRÍCULO:
Nome: ${resume.personalInfo.name}
Email: ${resume.personalInfo.email}
Resumo: ${resume.summary || 'Não fornecido'}

Experiências:
${resume.experience.map(exp => `
- ${exp.position} na ${exp.company} (${exp.startDate} - ${exp.endDate || 'atual'})
  ${exp.description.join('; ')}
`).join('\n')}

Educação:
${resume.education.map(edu => `
- ${edu.degree} em ${edu.field} na ${edu.institution} (${edu.startDate} - ${edu.endDate || 'atual'})
`).join('\n')}

Skills: ${resume.skills.join(', ')}

Retorne apenas um JSON válido com a seguinte estrutura:
{
  "score": 85,
  "strengths": ["ponto forte 1", "ponto forte 2"],
  "improvements": ["melhoria 1", "melhoria 2"],
  "suggestions": ["sugestão 1", "sugestão 2"],
  "matchingSkills": ["skill que combina 1", "skill que combina 2"],
  "missingSkills": ["skill faltante 1", "skill faltante 2"]
}
`;

    try {
      const response = await ollama.generate({
        model: this.model,
        prompt,
        stream: false,
      });

      return JSON.parse(response.response);
    } catch (error) {
      console.error('Erro ao analisar currículo:', error);
      throw new Error('Falha ao analisar o currículo');
    }
  }

  async generateResume(personalInfo: any, jobPosting?: JobPosting): Promise<Resume> {
    if (this.useDemoMode) {
      // Simula um delay para parecer processamento real
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Personaliza o currículo demo com as informações fornecidas
      const customizedResume = {
        ...DEMO_GENERATED_RESUME,
        personalInfo: {
          ...DEMO_GENERATED_RESUME.personalInfo,
          name: personalInfo.name || DEMO_GENERATED_RESUME.personalInfo.name,
          email: personalInfo.email || DEMO_GENERATED_RESUME.personalInfo.email,
          phone: personalInfo.phone || DEMO_GENERATED_RESUME.personalInfo.phone,
          location: personalInfo.location || DEMO_GENERATED_RESUME.personalInfo.location,
          linkedin: personalInfo.linkedin || DEMO_GENERATED_RESUME.personalInfo.linkedin,
          website: personalInfo.website || DEMO_GENERATED_RESUME.personalInfo.website,
        }
      };
      
      return customizedResume;
    }

    const jobContext = jobPosting ? `
VAGA ALVO:
${jobPosting.title} na ${jobPosting.company}
Descrição: ${jobPosting.description}
Requisitos: ${jobPosting.requirements.join(', ')}
Skills necessárias: ${jobPosting.skills.join(', ')}
` : '';

    const prompt = `
Gere um currículo profissional baseado nas informações fornecidas:

${jobContext}

INFORMAÇÕES PESSOAIS:
${JSON.stringify(personalInfo, null, 2)}

Crie um currículo completo e profissional. Se algumas informações estiverem faltando, 
crie exemplos realistas baseados no contexto da vaga.

Retorne apenas um JSON válido com a seguinte estrutura:
{
  "personalInfo": {
    "name": "Nome completo",
    "email": "email@exemplo.com",
    "phone": "(11) 99999-9999",
    "location": "Cidade, Estado",
    "linkedin": "linkedin.com/in/perfil",
    "website": "website.com"
  },
  "summary": "Resumo profissional de 2-3 linhas",
  "experience": [
    {
      "company": "Empresa",
      "position": "Cargo",
      "startDate": "MM/AAAA",
      "endDate": "MM/AAAA",
      "current": false,
      "description": ["Responsabilidade 1", "Responsabilidade 2"],
      "location": "Cidade, Estado"
    }
  ],
  "education": [
    {
      "institution": "Universidade",
      "degree": "Graduação",
      "field": "Área de estudo",
      "startDate": "MM/AAAA",
      "endDate": "MM/AAAA",
      "current": false,
      "location": "Cidade, Estado"
    }
  ],
  "skills": ["Skill 1", "Skill 2", "Skill 3"],
  "languages": ["Português (Nativo)", "Inglês (Fluente)"],
  "certifications": ["Certificação 1", "Certificação 2"]
}
`;

    try {
      const response = await ollama.generate({
        model: this.model,
        prompt,
        stream: false,
      });

      return JSON.parse(response.response);
    } catch (error) {
      console.error('Erro ao gerar currículo:', error);
      throw new Error('Falha ao gerar o currículo');
    }
  }

  async explainResumeChoices(resume: Resume, jobPosting?: JobPosting): Promise<string> {
    if (this.useDemoMode) {
      // Simula um delay para parecer processamento real
      await new Promise(resolve => setTimeout(resolve, 1000));
      return DEMO_EXPLANATION;
    }

    const prompt = `
Explique brevemente (2-3 parágrafos) as escolhas feitas na estrutura e textos do seguinte currículo:

CURRÍCULO GERADO:
${JSON.stringify(resume, null, 2)}

${jobPosting ? `VAGA ALVO: ${jobPosting.title} na ${jobPosting.company}` : ''}

Foque em explicar:
1. Por que escolheu essa estrutura
2. Como os textos foram adaptados para a vaga (se aplicável)
3. Quais estratégias foram usadas para destacar o candidato

Responda em português de forma clara e direta.
`;

    try {
      const response = await ollama.generate({
        model: this.model,
        prompt,
        stream: false,
      });

      return response.response;
    } catch (error) {
      console.error('Erro ao explicar escolhas:', error);
      throw new Error('Falha ao explicar as escolhas do currículo');
    }
  }
}

export const aiService = new AIService();
