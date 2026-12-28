import * as z from 'zod'

export const scaleNames = ['EPQ', 'EPQ-R', 'JTCI', 'MACI', 'MCMI-3', 'MMPI-RF', 'MPQ', 'TCI', 'SCL-90R', 'DSMD-A', 'DSMD-C'] as const

export type ScaleName = (typeof scaleNames)[number]
export type ScaleType = 'binary' | 'pentanary'

export interface ScaleOption {
  name: string
  value: number
}

export interface Scale {
  name: ScaleName
  title: string
  type: ScaleType
  count: number
  monthlyPrice: number
  subScales: string[]
  options: ScaleOption[]
  publishedAt: string
  updatedAt: string
}

export interface ScaleResult {
  name: string
  value: number
}

export const scaleSubmissionSchema = z.object({
  scale: z.enum(scaleNames, 'Unknown scale'),
  data: z.array(z.object({ index: z.int(), value: z.int() })).nonempty('No responses submitted'),
})

export const feedbackSchema = z.object({
  helpful: z.boolean(),
  accuracy: z.boolean(),
  interested: z.boolean(),
  recommend: z.boolean(),
  suggestion: z.string().max(2000),
})

export const emailSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email('Please enter a valid email address')),
})

export const emailVerifySchema = z.union([
  z.object({
    email: emailSchema.shape.email,
    code: z
      .string()
      .trim()
      .toUpperCase()
      .regex(/^[A-Z0-9]{6}$/, 'Enter the 6-character code'),
  }),
  z.object({ token: z.string().min(20).max(100) }),
])

export type NotionDB = Record<'user' | 'feedback' | 'report', string>

export interface NotionReport {
  id: string
  created_time: string
  in_trash: boolean
  parent: { data_source_id?: string }
  properties: {
    Scale: { type: 'select'; select: { name: ScaleName } }
    User: { type: 'relation'; relation: { id: string }[] }
  }
}

type NotionImage = { type: 'file'; file: { url: string; expiry_time: string } } | { type: 'external'; external: { url: string } } | null

export interface NotionUser {
  id: string
  created_time: string
  last_edited_time: string
  cover: NotionImage
  properties: {
    Name: { type: 'title'; title: { plain_text: string }[] }
    Status: { type: 'status'; status: { name: 'Unfilled' | 'Filled' | 'Verified' | 'Active' | 'Inactive' } }
    Email: { type: 'email'; email: string }
    DOB?: { type: 'date'; date: { start: string } | null }
    Gender?: { type: 'select'; select: { name: string } | null }
    Phone?: { type: 'phone_number'; phone_number: string | null }
  }
}
export interface ReportSummary {
  id: string
  scale: ScaleName
  createdAt: string
}

export interface ReportPage {
  reports: ReportSummary[]
  nextCursor: string | null
}

export interface ReportDetail extends ReportSummary {
  answered: number
  scores: ScaleResult[]
}

export const reportListSchema = z.object({
  q: z.string().max(100).default(''),
  cursor: z.uuid('Unknown page').optional(),
})