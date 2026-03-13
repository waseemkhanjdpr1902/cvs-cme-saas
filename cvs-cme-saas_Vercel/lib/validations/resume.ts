import { z } from 'zod'

const PersonalInfoSchema = z.object({
  full_name:    z.string().min(1, 'Full name required'),
  title:        z.string().min(1, 'Title required'),
  specialty:    z.string().optional(),
  email:        z.string().email('Valid email required'),
  phone:        z.string().optional(),
  city:         z.string().optional(),
  state:        z.string().optional(),
  zip:          z.string().optional(),
  linkedin_url: z.string().url().optional().or(z.literal('')),
  website_url:  z.string().url().optional().or(z.literal('')),
  summary:      z.string().optional(),
})

const ExperienceSchema = z.object({
  institution:  z.string().min(1, 'Institution required'),
  department:   z.string().optional(),
  position:     z.string().min(1, 'Position required'),
  location:     z.string().optional(),
  start_date:   z.string().min(1, 'Start date required'),
  end_date:     z.string().optional(),
  is_current:   z.boolean().default(false),
  description:  z.string().optional(),
  achievements: z.array(z.string()).default([]),
})

const EducationSchema = z.object({
  institution: z.string().min(1, 'Institution required'),
  degree:      z.string().min(1, 'Degree required'),
  field:       z.string().optional(),
  location:    z.string().optional(),
  start_date:  z.string().min(1, 'Start date required'),
  end_date:    z.string().optional(),
  is_current:  z.boolean().default(false),
  gpa:         z.string().optional(),
  honors:      z.string().optional(),
})

const SkillSchema = z.object({
  name:     z.string().min(1),
  category: z.string().default('Clinical'),
  level:    z.enum(['Beginner', 'Intermediate', 'Advanced', 'Expert']).default('Advanced'),
})

const PublicationSchema = z.object({
  title:   z.string().min(1),
  journal: z.string().optional(),
  year:    z.string().optional(),
  authors: z.string().optional(),
  doi:     z.string().optional(),
  url:     z.string().optional(),
})

const CertificationSchema = z.object({
  name:         z.string().min(1),
  issuer:       z.string().optional(),
  date:         z.string().optional(),
  expiry_date:  z.string().optional(),
  credential_id: z.string().optional(),
})

export const ResumeSchema = z.object({
  title:           z.string().min(1).default('My CV'),
  template:        z.string().default('modern'),
  personal_info:   PersonalInfoSchema.partial(),
  experiences:     z.array(ExperienceSchema).default([]),
  educations:      z.array(EducationSchema).default([]),
  skills:          z.array(SkillSchema).default([]),
  publications:    z.array(PublicationSchema).default([]),
  certifications:  z.array(CertificationSchema).default([]),
})

export type Resume           = z.infer<typeof ResumeSchema>
export type PersonalInfo     = z.infer<typeof PersonalInfoSchema>
export type Experience       = z.infer<typeof ExperienceSchema>
export type Education        = z.infer<typeof EducationSchema>
export type Skill            = z.infer<typeof SkillSchema>
// Legacy alias
export const resumeSchema    = ResumeSchema
export type ResumeFormData   = Resume
