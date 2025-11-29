export type ConfigurationStatus =
  | 'not_started'
  | 'in_progress'
  | 'submitted'
  | 'revisions_requested'
  | 'approved'

export type Market = 'ireland' | 'uk'

export type CampaignStatus = 'active' | 'completed'

export interface Campaign {
  id: string
  year: number
  status: CampaignStatus
  startDate: string
  submissionDeadline: string
  fieldworkPeriod: { start: string; end: string }
  resultsAvailable: string
  userId: string
  hasFeedback?: boolean
}

export interface Brand {
  id: string
  name: string
  company: string
  userId: string
  campaignId: string
  hasFeedback?: boolean
}

export interface Configuration {
  id: string
  brandId: string
  market: Market
  category: string
  status: ConfigurationStatus
  progress: number
  selectedAddons: string[]
  selectedOccasions: string[]
  createdAt: string
  updatedAt: string
  submittedAt?: string
  hasFeedback?: boolean
}

export interface Question {
  id: string
  configurationId: string
  text: string
  order: number
  hasFeedback: boolean
  createdAt: string
  updatedAt: string
}

export interface Feedback {
  id: string
  questionId: string
  text: string
  status: 'pending' | 'resolved'
  createdBy: string
  createdAt: string
  resolvedAt?: string
}

export interface Addon {
  id: string
  name: string
  description: string
  price: number
  type: 'debrief' | 'powerpoint'
}

export interface Category {
  id: string
  name: string
  group: string
}

export interface Occasion {
  id: string
  name: string
}

export interface Deliverable {
  id: string
  name: string
  description: string
  included: boolean
}
