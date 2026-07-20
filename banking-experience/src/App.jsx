import { useDeferredValue, useMemo, useState } from 'react'
import {
  accounts,
  formatDate,
  formatMoney,
  transactions,
} from './data'
import heroImage from './assets/banking-hero.png'
import './App.css'

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M4 18V9l8-4 8 4v9"
          stroke="#E8D5A3"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M8 18v-5h8v5" stroke="#E8D5A3" strokeWidth="1.8" />
      </svg>
    </span>
  )
}

export default function App() {
  const [query, setQuery] = useState('')
  const [activeAccount, setActiveAccount] = useState('all')
  const deferredQuery = useDeferredValue(query)

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase()
    return transactions.filter((tx) => {
      const accountOk =
        activeAccount === 'all' || tx.account === activeAccount
      if (!accountOk) return false
      if (!q) return true
      return (
        tx.merchant.toLowerCase().includes(q) ||
        tx.category.toLowerCase().includes(q) ||
        tx.status.toLowerCase().includes(q)
      )
    })
  }, [activeAccount, deferredQuery])

  const totalLiquid = accounts
    .filter((a) => a.type !== 'credit')
    .reduce((sum, a) => sum + a.balance, 0)

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <BrandMark />
          <span className="brand-name">Meridian</span>
        </div>
        <div className="top-actions">
          <button type="button" className="ghost-btn">
            Support
          </button>
          <button type="button" className="ghost-btn">
            Alex Rivera
          </button>
          <button type="button" className="primary-btn">
            Move money
          </button>
        </div>
      </header>

      <section
        className="hero"
        aria-label="Meridian banking experience"
        style={{ '--hero-image': `url(${heroImage})` }}
      >
        <div className="hero-copy">
          <p className="hero-brand">Meridian</p>
          <h1 className="hero-title">
            Your money, organized with calm clarity.
          </h1>
          <p className="hero-support">
            Search every transaction, track balances, and move funds in one
            composed banking experience.
          </p>
          <div className="cta-row">
            <a className="cta-primary" href="#accounts">
              View accounts
            </a>
            <a className="cta-secondary" href="#activity">
              Browse activity
            </a>
          </div>
        </div>
      </section>

      <main className="portal">
        <div className="section-head" id="accounts">
          <div>
            <h2>Accounts</h2>
            <p>
              Liquid balance {formatMoney(totalLiquid)} across checking and
              savings.
            </p>
          </div>
          <button
            type="button"
            className="ghost-btn"
            onClick={() => setActiveAccount('all')}
          >
            Show all activity
          </button>
        </div>

        <div className="accounts">
          {accounts.map((account) => (
            <button
              key={account.id}
              type="button"
              className={`account${activeAccount === account.id ? ' active' : ''}`}
              onClick={() => setActiveAccount(account.id)}
            >
              <div className="account-label">
                <span className="account-name">{account.name}</span>
                <span>{account.number}</span>
              </div>
              <p className="account-balance">{formatMoney(account.balance)}</p>
              <p className="account-meta">
                {account.type === 'credit'
                  ? `${formatMoney(account.available)} available of ${formatMoney(account.limit)}`
                  : `${formatMoney(account.available)} available`}
              </p>
            </button>
          ))}
        </div>

        <div className="section-head" id="activity">
          <div>
            <h2>Activity</h2>
            <p>
              {activeAccount === 'all'
                ? 'Recent activity across every account.'
                : `Filtered to ${accounts.find((a) => a.id === activeAccount)?.name}.`}
            </p>
          </div>
          <label className="search-wrap">
            <span aria-hidden="true">⌕</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search merchants, categories…"
              aria-label="Search transactions"
            />
          </label>
        </div>

        <div className="ledger" role="table" aria-label="Transactions">
          <div className="ledger-row ledger-head" role="row">
            <span>Merchant</span>
            <span>Category</span>
            <span>Status</span>
            <span style={{ textAlign: 'right' }}>Amount</span>
          </div>
          {filtered.length === 0 ? (
            <div className="empty">No transactions match that search.</div>
          ) : (
            filtered.map((tx, index) => (
              <div
                className="ledger-row"
                role="row"
                key={tx.id}
                style={{ animationDelay: `${Math.min(index, 8) * 0.04}s` }}
              >
                <div className="merchant">
                  <strong>{tx.merchant}</strong>
                  <span>{formatDate(tx.date)}</span>
                </div>
                <span className="category muted">{tx.category}</span>
                <span className="status-cell">
                  <span className={`status ${tx.status}`}>{tx.status}</span>
                </span>
                <span
                  className={`amount ${tx.amount >= 0 ? 'positive' : 'negative'}`}
                >
                  {tx.amount >= 0 ? '+' : ''}
                  {formatMoney(tx.amount)}
                </span>
              </div>
            ))
          )}
        </div>
      </main>

      <footer className="footer">
        <span>Meridian Banking Experience</span>
        <span>Demo services running locally</span>
      </footer>
    </div>
  )
}
