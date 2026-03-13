export const APP_NAME = 'MedFolio'
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'
export const CME_ANNUAL_GOAL = 60
export const LICENSE_WARNING_DAYS = 90

export const SPECIALTIES = [
  'Allergy & Immunology', 'Anesthesiology', 'Cardiology', 'Dermatology',
  'Emergency Medicine', 'Endocrinology', 'Family Medicine', 'Gastroenterology',
  'General Surgery', 'Geriatrics', 'Hematology / Oncology', 'Hospitalist',
  'Infectious Disease', 'Internal Medicine', 'Nephrology', 'Neurology',
  'Neurosurgery', 'Obstetrics & Gynecology', 'Ophthalmology', 'Orthopedic Surgery',
  'Otolaryngology', 'Pathology', 'Pediatrics', 'Physical Medicine & Rehab',
  'Plastic Surgery', 'Psychiatry', 'Pulmonology / Critical Care', 'Radiology',
  'Rheumatology', 'Thoracic Surgery', 'Urology', 'Vascular Surgery',
  'Nursing', 'Nurse Practitioner', 'Physician Assistant', 'Pharmacy',
  'Physical Therapy', 'Occupational Therapy', 'Other',
] as const

export const US_STATES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA',
  'HI','ID','IL','IN','IA','KS','KY','LA','ME','MD',
  'MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ',
  'NM','NY','NC','ND','OH','OK','OR','PA','RI','SC',
  'SD','TN','TX','UT','VT','VA','WA','WV','WI','WY','DC',
] as const

export const CME_CATEGORIES = [
  'AMA PRA Category 1',
  'AMA PRA Category 2',
  'ANCC Contact Hours',
  'ACPE Credits',
  'AOA Category 1-A',
  'AOA Category 1-B',
  'AOA Category 2-A',
  'MOC Part II',
  'MOC Part IV',
  'Other',
] as const

export const CME_ACTIVITY_TYPES = [
  'Live Conference / Seminar',
  'Online / Enduring Material',
  'Journal Article (CME)',
  'Grand Rounds',
  'Simulation',
  'Point-of-Care Learning',
  'Quality Improvement',
  'Teaching / Precepting',
  'Research / Publication',
  'Other',
] as const

export const LICENSE_TYPES = [
  'MD License',
  'DO License',
  'NP License',
  'PA License',
  'RN License',
  'LPN License',
  'DEA Registration',
  'State CDS Registration',
  'Board Certification',
  'Hospital Privileges',
  'Teaching Certificate',
  'Other',
] as const

export const PLANS = {
  free:  { name: 'Free',         price: 0,  maxResumes: 1,  maxCME: 50,  maxCertificates: 5  },
  pro:   { name: 'Professional', price: 12, maxResumes: 10, maxCME: -1,  maxCertificates: -1 },
  team:  { name: 'Enterprise',   price: null },
} as const
