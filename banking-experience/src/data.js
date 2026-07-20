export const accounts = [
  {
    id: 'chk',
    name: 'Everyday Checking',
    number: '•••• 4821',
    balance: 12840.55,
    available: 12410.2,
    type: 'checking',
  },
  {
    id: 'sav',
    name: 'Growth Savings',
    number: '•••• 9033',
    balance: 48220.0,
    available: 48220.0,
    type: 'savings',
  },
  {
    id: 'ccd',
    name: 'Travel Rewards',
    number: '•••• 7712',
    balance: -1240.88,
    available: 8759.12,
    type: 'credit',
    limit: 10000,
  },
]

export const transactions = [
  {
    id: 't1',
    merchant: 'Blue Bottle Coffee',
    category: 'Dining',
    amount: -6.45,
    date: '2026-07-19',
    account: 'chk',
    status: 'posted',
  },
  {
    id: 't2',
    merchant: 'Payroll — Meridian Systems',
    category: 'Income',
    amount: 4200.0,
    date: '2026-07-18',
    account: 'chk',
    status: 'posted',
  },
  {
    id: 't3',
    merchant: 'Whole Foods Market',
    category: 'Groceries',
    amount: -84.32,
    date: '2026-07-18',
    account: 'chk',
    status: 'posted',
  },
  {
    id: 't4',
    merchant: 'Shell Fuel',
    category: 'Transport',
    amount: -52.1,
    date: '2026-07-17',
    account: 'ccd',
    status: 'posted',
  },
  {
    id: 't5',
    merchant: 'Transfer to Growth Savings',
    category: 'Transfer',
    amount: -500.0,
    date: '2026-07-16',
    account: 'chk',
    status: 'posted',
  },
  {
    id: 't6',
    merchant: 'Transfer from Everyday Checking',
    category: 'Transfer',
    amount: 500.0,
    date: '2026-07-16',
    account: 'sav',
    status: 'posted',
  },
  {
    id: 't7',
    merchant: 'Netflix',
    category: 'Subscriptions',
    amount: -15.99,
    date: '2026-07-15',
    account: 'ccd',
    status: 'posted',
  },
  {
    id: 't8',
    merchant: 'Uber Trip',
    category: 'Transport',
    amount: -18.4,
    date: '2026-07-14',
    account: 'chk',
    status: 'pending',
  },
  {
    id: 't9',
    merchant: 'Apple Store',
    category: 'Shopping',
    amount: -129.0,
    date: '2026-07-13',
    account: 'ccd',
    status: 'posted',
  },
  {
    id: 't10',
    merchant: 'Interest Credit',
    category: 'Income',
    amount: 12.44,
    date: '2026-07-12',
    account: 'sav',
    status: 'posted',
  },
  {
    id: 't11',
    merchant: 'PG&E Utilities',
    category: 'Bills',
    amount: -96.2,
    date: '2026-07-11',
    account: 'chk',
    status: 'posted',
  },
  {
    id: 't12',
    merchant: 'Sweetgreen',
    category: 'Dining',
    amount: -14.75,
    date: '2026-07-10',
    account: 'chk',
    status: 'posted',
  },
]

export function formatMoney(value) {
  const abs = Math.abs(value).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  })
  if (value < 0) return `−${abs}`
  return abs
}

export function formatDate(iso) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}
