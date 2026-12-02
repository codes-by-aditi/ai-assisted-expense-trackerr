export const DEFAULT_CATEGORIES = [
  { id: 'food', name: 'Food', color: '#f59e0b' },
  { id: 'transport', name: 'Transport', color: '#3b82f6' },
  { id: 'bills', name: 'Bills', color: '#8b5cf6' },
  { id: 'shopping', name: 'Shopping', color: '#ec4899' },
  { id: 'entertainment', name: 'Entertainment', color: '#14b8a6' },
  { id: 'other', name: 'Other', color: '#64748b' },
]

export const SAMPLE_EXPENSES = [
  { id: 'sample-food', amount: 450, category: 'food', date: `${new Date().getFullYear()}-11-05`, note: 'Groceries and meals' },
  { id: 'sample-transport', amount: 120, category: 'transport', date: `${new Date().getFullYear()}-11-12`, note: 'Local travel' },
  { id: 'sample-bills', amount: 1800, category: 'bills', date: `${new Date().getFullYear()}-11-20`, note: 'Monthly bills' },
]
