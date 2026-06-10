export type CareerStream = 'tech'|'corporate'|'creative'|'academic'|'healthcare'|'legal'|'finance'|'trades'|'sales'|'product';
export type ResumeTemplateId = 'modern'|'minimal'|'executive'|'corporate'|'ats-friendly';
export type BuilderStep = 'personal'|'experience'|'education'|'skills'|'projects'|'certifications'|'languages'|'preview';
export type CountryCode = 'USA'|'CAN'|'GBR'|'ARE'|'SAU'|'QAT'|'DEU'|'FRA'|'NLD'|'AUS'|'NZL'|'IND'|'SGP'|'MYS';
export type ProfessionId = 'frontend-developer'|'backend-developer'|'full-stack-developer'|'mobile-developer'|'devops-engineer'|'data-analyst'|'data-scientist'|'ai-engineer'|'ui-ux-designer'|'product-manager'|'accountant'|'financial-analyst'|'digital-marketer'|'sales-executive'|'recruiter';
export type CoverLetterTone = 'professional'|'confident'|'warm'|'concise';
export type DraftSaveStatus = 'idle'|'saving'|'saved'|'error';

export interface WorkExperience { id:string; company:string; position:string; location:string; startDate:string; endDate:string; current:boolean; bullets:string[]; coreImpactMetrics?:string[]; }
export interface Education { id:string; institution:string; degree:string; major:string; location:string; graduationDate:string; gpa?:string; }
export interface Project { id:string; name:string; role:string; url?:string; bullets:string[]; technologies:string[]; }
export interface AdvancedCertifications { id:string; name:string; issuer:string; dateObtained:string; licenseNumber?:string; }
export interface ResumeVersion { id:string; name:string; updatedAt:string; atsScore?:number; }
export interface PersonalInfo { fullName:string; email:string; phone:string; location:string; website:string; gitHub?:string; portfolio?:string; linkedin:string; }
export interface ResumeData {
  id:string;
  title:string;
  stream:CareerStream;
  country:CountryCode;
  profession:ProfessionId;
  template:ResumeTemplateId;
  personalInfo:PersonalInfo;
  summary:string;
  experience:WorkExperience[];
  education:Education[];
  skills:string[];
  skillsMatrix?:Record<string,string[]>;
  projects:Project[];
  certifications:AdvancedCertifications[];
  languages:string[];
  publications?:string[];
  barAdmissions?:string[];
  versions:ResumeVersion[];
  updatedAt:string;
}
export interface CoverLetterData { jobTitle:string; tone:CoverLetterTone; recipientName:string; recipientTitle:string; companyName:string; companyAddress:string; date:string; subject:string; bodyParagraphs:string[]; jobDescription:string; targetIndustry:string; coreAchievements:string; experienceHooks:string; }
export interface AtsReport { score:number; missingKeywords:string[]; skillGaps:string[]; formattingChecks:string[]; recommendations:string[]; updatedAt:string; }
