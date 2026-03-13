import { z } from 'zod'

export const CMEEntrySchema = z.object({
  title:            z.string().min(1, 'Activity title is required'),
  provider:         z.string().min(1, 'Provider is required'),
  activity_type:    z.string().min(1, 'Activity type is required'),
  category:         z.string().min(1, 'Category is required'),
  credits:          z.number().min(0.25, 'Min 0.25 credits').max(99),
  completion_date:  z.string().min(1, 'Completion date is required'),
  expiry_date:      z.string().optional(),
  specialty:        z.string().optional(),
  accreditation:    z.string().optional(),
  certificate_url:  z.string().url().optional().or(z.literal('')),
  notes:            z.string().optional(),
})

export type CMEEntry = z.infer<typeof CMEEntrySchema>

export const LicenseSchema = z.object({
  type:           z.string().min(1, 'License type is required'),
  state:          z.string().optional(),
  license_number: z.string().optional(),
  issuing_body:   z.string().optional(),
  issue_date:     z.string().optional(),
  expiry_date:    z.string().optional(),
  status:         z.enum(['active', 'expired', 'pending', 'inactive']).default('active'),
  notes:          z.string().optional(),
  renewal_url:    z.string().url().optional().or(z.literal('')),
})

export type License = z.infer<typeof LicenseSchema>

// Legacy aliases
export const cmeActivitySchema = CMEEntrySchema
export type CMEActivityData    = CMEEntry
