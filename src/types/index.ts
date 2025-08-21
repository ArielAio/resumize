export interface JobPosting {
  title: string;
  description: string;
  requirements: string[];
  skills: string[];
  location?: string;
  company?: string;
}

export interface Resume {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    location?: string;
    linkedin?: string;
    website?: string;
  };
  summary?: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
  languages?: string[];
  certifications?: string[];
}

export interface Experience {
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  description: string[];
  location?: string;
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  gpa?: string;
  location?: string;
}

export interface ResumeAnalysis {
  score: number;
  strengths: string[];
  improvements: string[];
  suggestions: string[];
  matchingSkills: string[];
  missingSkills: string[];
}

export interface UserInput {
  jobPosting?: JobPosting;
  currentResume?: Resume;
  personalInfo?: Partial<Resume['personalInfo']>;
}
