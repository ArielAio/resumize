import { JobPosting, Resume, ResumeAnalysis } from '@/types';

// Dados de exemplo para demonstração quando Ollama não estiver disponível
export const DEMO_JOB_POSTING: JobPosting = {
  title: "Desenvolvedor Frontend React",
  description: "Desenvolvedor experiente para trabalhar com React, TypeScript e Next.js em projetos inovadores.",
  requirements: [
    "3+ anos de experiência com React",
    "Conhecimento em TypeScript",
    "Experiência com Next.js",
    "Conhecimento em Git e metodologias ágeis"
  ],
  skills: [
    "React",
    "TypeScript", 
    "Next.js",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Git",
    "Agile"
  ],
  location: "São Paulo, SP",
  company: "TechCorp"
};

export const DEMO_RESUME_ANALYSIS: ResumeAnalysis = {
  score: 85,
  strengths: [
    "Sólida experiência com React e TypeScript",
    "Conhecimento avançado em Next.js e desenvolvimento fullstack",
    "Experiência comprovada em projetos complexos",
    "Boa comunicação e trabalho em equipe"
  ],
  improvements: [
    "Incluir mais detalhes sobre metodologias ágeis",
    "Destacar experiência com testes automatizados",
    "Adicionar informações sobre performance e otimização"
  ],
  suggestions: [
    "Reorganizar experiências por relevância para a vaga",
    "Incluir métricas de impacto nos projetos anteriores",
    "Destacar projetos open source ou contribuições",
    "Adicionar certificações relevantes"
  ],
  matchingSkills: ["React", "TypeScript", "Next.js", "JavaScript", "Git"],
  missingSkills: ["Agile", "Scrum", "Jest", "Testing Library"]
};

export const DEMO_GENERATED_RESUME: Resume = {
  personalInfo: {
    name: "João Silva",
    email: "joao.silva@email.com", 
    phone: "(11) 99999-9999",
    location: "São Paulo, SP",
    linkedin: "linkedin.com/in/joaosilva",
    website: "joaosilva.dev"
  },
  summary: "Desenvolvedor Frontend especializado em React e TypeScript com 4+ anos de experiência criando aplicações web modernas e responsivas. Experiente em Next.js, desenvolvimento fullstack e metodologias ágeis. Focado em performance, usabilidade e código limpo.",
  experience: [
    {
      company: "TechSolutions",
      position: "Desenvolvedor Frontend Sênior",
      startDate: "03/2022",
      endDate: "Atual",
      current: true,
      description: [
        "Desenvolveu aplicações React/Next.js para mais de 50.000 usuários ativos",
        "Implementou arquitetura de componentes reutilizáveis reduzindo tempo de desenvolvimento em 40%",
        "Liderou migração de JavaScript para TypeScript melhorando qualidade do código",
        "Colaborou com equipes ágeis usando Scrum e entregou 15+ features críticas"
      ],
      location: "São Paulo, SP"
    },
    {
      company: "StartupTech",
      position: "Desenvolvedor Frontend",
      startDate: "01/2021",
      endDate: "02/2022",
      description: [
        "Criou dashboard administrativo com React e TypeScript para gestão de dados",
        "Integrou APIs REST e GraphQL otimizando performance em 60%",
        "Implementou testes unitários com Jest aumentando cobertura para 85%",
        "Participou de code reviews e pair programming promovendo boas práticas"
      ],
      location: "São Paulo, SP"
    },
    {
      company: "WebAgency",
      position: "Desenvolvedor Junior",
      startDate: "06/2020",
      endDate: "12/2020",
      description: [
        "Desenvolveu websites responsivos com HTML5, CSS3 e JavaScript",
        "Implementou componentes React para landing pages de alta conversão",
        "Colaborou com designers para implementar interfaces pixel-perfect",
        "Otimizou performance web atingindo scores de 90+ no Lighthouse"
      ],
      location: "São Paulo, SP"
    }
  ],
  education: [
    {
      institution: "Universidade de São Paulo",
      degree: "Bacharelado",
      field: "Ciência da Computação",
      startDate: "02/2018",
      endDate: "12/2021",
      location: "São Paulo, SP"
    }
  ],
  skills: [
    "React",
    "TypeScript",
    "Next.js", 
    "JavaScript",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Node.js",
    "Git",
    "Jest",
    "Testing Library",
    "GraphQL",
    "REST APIs",
    "Agile",
    "Scrum"
  ],
  languages: [
    "Português (Nativo)",
    "Inglês (Fluente)",
    "Espanhol (Intermediário)"
  ],
  certifications: [
    "React Developer Certification - Meta",
    "TypeScript Fundamentals - Microsoft",
    "Next.js Complete Guide - Vercel"
  ]
};

export const DEMO_EXPLANATION = `
**Estrutura Escolhida:**
Optei por uma estrutura cronológica reversa que destaca primeiro a experiência mais recente e relevante para a vaga de Desenvolvedor Frontend React. O layout limpo e profissional facilita a leitura por recrutadores.

**Adaptações para a Vaga:**
- Destaquei React, TypeScript e Next.js logo no resumo profissional
- Reorganizei as experiências priorizando projetos com as tecnologias solicitadas  
- Incluí métricas quantificáveis (50.000 usuários, 40% redução de tempo, etc.)
- Adicionei skills complementares como Agile e Scrum que apareciam na vaga

**Estratégias de Destaque:**
- Usei verbos de ação e resultados mensuráveis em cada experiência
- Balanceei habilidades técnicas com soft skills (liderança, colaboração)
- Incluí certificações relevantes para demonstrar aprendizado contínuo
- Mantive formato consistente e fácil digitalização por sistemas ATS
`.trim();
