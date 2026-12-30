export interface NavbarLink {
  label: string;
  path: string;
}

export interface Navbar {
  links: NavbarLink[];
}

export interface HomeSections {
  banner: boolean;
  experience: boolean;
  project: boolean;
  education: boolean;
  testimonial: boolean;
  achievement: boolean;
  certification: boolean;
}

export interface Home {
  sections: HomeSections;
}

type Visual = {
  navbar: Navbar;
  home: Home;
};

export interface PersonalInfo {
  name: string;
  title: string;
  location: string;
  bio: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  linkedin: string;
  twitter: string;
  github: string;
  website: string;
}

export interface Skills {
  languages: string[];
  frameworks: string[];
  databases: string[];
  infrastructure: string[];
  cicd: string[];
  testing: string[];
  monitoring: string[];
  other: string[];
}

export interface ProjectFlowStep {
  title: string;
  detail: string;
}

export interface Project {
  title: string;
  description: string;
  highlights: string[];
  flow_steps: ProjectFlowStep[];
  technologies: string[];
  live_url: string;
  code_repo_url: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  companyWebsite?: string;
  companyIntro?: string;
  role: string;
  startDate: string;
  endDate: string;
  technologies: string[];
  keyResponsibilities: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  description: string;
  startDate: string;
  endDate: string;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  title: string;
  company: string;
  feedback: string;
  linkedin?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  link?: string;
}

export interface Certification {
  id: string;
  title: string;
  institution: string;
  date: string;
  badge?: string;
  link?: string;
}

export interface Data {
  personalInfo: PersonalInfo;
  contactInfo: ContactInfo;
  skills: Skills;
  projects: Project[];
  workExperience: WorkExperience[];
  education: Education[];
  achievements: Achievement[];
  certifications: Certification[];
  hobbies: string[];
  testimonials: Testimonial[];
  visual: Visual;
}
