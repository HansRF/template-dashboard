import { useStorage } from '@vueuse/core'

export type DealStage = 'Qualified' | 'Proposal' | 'Negotiation' | 'Closed Won'
export type TaskStatus = 'todo' | 'in-progress' | 'completed'

export interface Contact {
  id: string
  name: string
  role: string
  company: string
  email: string
  phone: string
}

export interface Company {
  id: string
  name: string
  industry: string
  contacts: number
  revenue: number
}

export interface Deal {
  id: string
  title: string
  company: string
  amount: number
  stage: DealStage
}

export interface Task {
  id: string
  title: string
  description: string
  due: string
  assignee: string
  status: TaskStatus
}

interface CrmData {
  contacts: Contact[]
  companies: Company[]
  deals: Deal[]
  tasks: Task[]
}

export interface CrmSettings {
  name: string
  email: string
  jobTitle: string
  emailNotifications: boolean
  dealUpdates: boolean
  taskReminders: boolean
  theme: 'Light' | 'Dark' | 'System'
  language: 'English' | 'Indonesian'
}

const initialData: CrmData = {
  contacts: [
    { id: 'contact-1', name: 'John Doe', role: 'CEO', company: 'Acme Corp', email: 'john@acme.com', phone: '+1 234 567 8900' },
    { id: 'contact-2', name: 'Jane Smith', role: 'CTO', company: 'Tech Solutions', email: 'jane@techsol.com', phone: '+1 234 567 8901' },
    { id: 'contact-3', name: 'Mike Brown', role: 'Sales Director', company: 'InnovateCo', email: 'mike@innovate.com', phone: '+1 234 567 8902' }
  ],
  companies: [
    { id: 'company-1', name: 'Acme Corporation', industry: 'Technology', contacts: 12, revenue: 125000 },
    { id: 'company-2', name: 'Tech Solutions Inc', industry: 'Software Development', contacts: 8, revenue: 89500 },
    { id: 'company-3', name: 'InnovateCo', industry: 'Consulting', contacts: 15, revenue: 210000 }
  ],
  deals: [
    { id: 'deal-1', title: 'Enterprise Solution', company: 'Acme Corporation', amount: 45000, stage: 'Qualified' },
    { id: 'deal-2', title: 'Cloud Migration', company: 'Tech Solutions Inc', amount: 32000, stage: 'Qualified' },
    { id: 'deal-3', title: 'CRM Implementation', company: 'InnovateCo', amount: 28500, stage: 'Proposal' },
    { id: 'deal-4', title: 'Data Analytics Platform', company: 'DataCorp', amount: 67000, stage: 'Negotiation' },
    { id: 'deal-5', title: 'Mobile App Development', company: 'StartupXYZ', amount: 52000, stage: 'Negotiation' },
    { id: 'deal-6', title: 'Website Redesign', company: 'DesignHub', amount: 18000, stage: 'Closed Won' }
  ],
  tasks: [
    { id: 'task-1', title: 'Call with prospect', description: 'Discuss project requirements and timeline', due: 'Today at 2:00 PM', assignee: 'John Doe', status: 'todo' },
    { id: 'task-2', title: 'Prepare presentation', description: 'Create slides for client meeting', due: 'Tomorrow at 10:00 AM', assignee: 'John Doe', status: 'todo' },
    { id: 'task-3', title: 'Draft proposal', description: 'Write detailed proposal for Enterprise Solution', due: 'Due in 2 days', assignee: 'John Doe', status: 'in-progress' },
    { id: 'task-4', title: 'Follow-up email', description: 'Send follow-up to Jane Smith', due: 'Completed yesterday', assignee: 'John Doe', status: 'completed' },
    { id: 'task-5', title: 'Update CRM records', description: 'Add new contacts from conference', due: 'Completed 2 days ago', assignee: 'John Doe', status: 'completed' }
  ]
}

export const crmData = useStorage<CrmData>('nexus-crm-data', initialData)

export const crmSettings = useStorage<CrmSettings>('nexus-crm-settings', {
  name: 'John Doe',
  email: 'john@example.com',
  jobTitle: 'Sales Manager',
  emailNotifications: true,
  dealUpdates: true,
  taskReminders: false,
  theme: 'Light',
  language: 'English'
})

export const billingData = useStorage('nexus-crm-billing', {
  plan: 'Professional',
  price: 49,
  billingCycle: 'monthly',
  nextBillingDate: '2026-12-30',
  paymentType: 'Visa',
  last4: '4242',
  expiry: '12/28'
})

export const createId = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`

export const downloadCsv = (filename: string, rows: Array<Array<string | number>>) => {
  const csv = rows
    .map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(','))
    .join('\r\n')
  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
