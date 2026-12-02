import { useMemo, useState } from 'react'
import { Wallet, Plus, Download, TrendingUp, TrendingDown, ReceiptText, CalendarDays, ArrowUpRight, Sparkles, LayoutDashboard, Tags } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { DEFAULT_CATEGORIES, SAMPLE_EXPENSES } from './data'
import { useLocalStorage } from './hooks/useLocalStorage'
import { currency, downloadCsv, monthKey, monthLabel } from './utils'
import ExpenseModal from './components/ExpenseModal'
import ExpenseTable from './components/ExpenseTable'
import CategoryManager from './components/CategoryManager'

const currentMonth = monthKey(new Date().toISOString().slice(0, 10))
const previousMonth = (() => { const d = new Date(); d.setMonth(d.getMonth() - 1); return monthKey(d.toISOString().slice(0, 10)) })()

function lastSixMonths() {
  return Array.from({ length: 6 }, (_, i) => {
    const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - (5 - i))
    const key = monthKey(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`)
    return { key, month: monthLabel(key) }
  })
}

export default function App() {
  const [expenses, setExpenses] = useLocalStorage('spendwise-expenses-v1', SAMPLE_EXPENSES)
  const [categories, setCategories] = useLocalStorage('spendwise-categories-v1', DEFAULT_CATEGORIES)
  const [selectedMonth, setSelectedMonth] = useState(monthKey(SAMPLE_EXPENSES[0].date))
  const [modal, setModal] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')
  const [search, setSearch] = useState('')

  const monthExpenses = useMemo(() => expenses.filter((e) => monthKey(e.date) === selectedMonth), [expenses, selectedMonth])
  const total = monthExpenses.reduce((sum, e) => sum + Number(e.amount), 0)
  const prevTotal = expenses.filter((e) => monthKey(e.date) === previousMonth).reduce((sum, e) => sum + Number(e.amount), 0)
  const change = prevTotal === 0 ? (total > 0 ? 100 : 0) : ((total - prevTotal) / prevTotal) * 100
  const categoryData = categories.map((c) => ({ name: c.name, value: monthExpenses.filter((e) => e.category === c.id).reduce((s, e) => s + Number(e.amount), 0), color: c.color })).filter((c) => c.value > 0)
  const trendData = lastSixMonths().map((m) => ({ month: m.month, total: expenses.filter((e) => monthKey(e.date) === m.key).reduce((s, e) => s + Number(e.amount), 0) }))
  const filteredExpenses = expenses.filter((e) => {
    const cat = categories.find((c) => c.id === e.category)?.name || ''
    const q = search.toLowerCase()
    return !q || cat.toLowerCase().includes(q) || (e.note || '').toLowerCase().includes(q) || e.date.includes(q)
  })

  function saveExpense(expense) {
    setExpenses((old) => {
      const exists = old.some((e) => e.id === expense.id)
      return exists ? old.map((e) => e.id === expense.id ? expense : e) : [expense, ...old]
    })
    setModal(null)
  }
  function deleteExpense(expense) {
    if (window.confirm(`Delete this ${currency(expense.amount)} expense?`)) setExpenses((old) => old.filter((e) => e.id !== expense.id))
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#" onClick={() => setActiveTab('overview')}><span className="brand-mark"><Wallet size={21}/></span><span>spend<span className="brand-accent">wise</span><small>PERSONAL FINANCE</small></span></a>
      <div className="side-label">WORKSPACE</div>
      <button className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}><LayoutDashboard size={18}/> Overview</button>
      <button className={`nav-item ${activeTab === 'transactions' ? 'active' : ''}`} onClick={() => setActiveTab('transactions')}><ReceiptText size={18}/> Transactions</button>
      <button className={`nav-item ${activeTab === 'categories' ? 'active' : ''}`} onClick={() => setActiveTab('categories')}><Tags size={18}/> Categories</button>
      <div className="sidebar-bottom"><div className="tip-card"><Sparkles size={17}/><strong>Small steps add up.</strong><p>Track your spending regularly to build better money habits.</p></div><div className="profile"><div className="avatar">A</div><div><strong>My Workspace</strong><small>Personal account</small></div></div></div>
    </aside>

    <main className="main-content">
      <header className="topbar"><div><span className="eyebrow">YOUR MONEY, IN FOCUS</span><h1>{activeTab === 'overview' ? 'Overview' : activeTab === 'transactions' ? 'Transactions' : 'Categories'}</h1></div><div className="top-actions"><button className="btn btn-light export-btn" onClick={() => downloadCsv(expenses, categories)}><Download size={16}/> Export CSV</button><button className="btn btn-primary" onClick={() => setModal({ type: 'add' })}><Plus size={17}/> Add expense</button></div></header>

      {activeTab === 'overview' && <>
        <section className="welcome-row"><div><h2>Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'} 👋</h2><p>Here’s what’s happening with your spending.</p></div><label className="month-picker"><CalendarDays size={16}/><input type="month" value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)}/></label></section>
        <section className="stats-grid">
          <article className="stat-card featured"><div className="stat-top"><span>Total spent</span><span className="stat-icon"><Wallet size={18}/></span></div><div className="stat-value">{currency(total)}</div><div className="stat-foot"><span className={`change-pill ${change > 0 ? 'up' : 'down'}`}>{change > 0 ? <TrendingUp size={13}/> : <TrendingDown size={13}/>} {Math.abs(change).toFixed(1)}%</span><span>vs previous month</span></div></article>
          <article className="stat-card"><div className="stat-top"><span>Transactions</span><span className="stat-icon lavender"><ReceiptText size={18}/></span></div><div className="stat-value">{monthExpenses.length}</div><div className="stat-foot">Expenses recorded this month</div></article>
          <article className="stat-card"><div className="stat-top"><span>Average expense</span><span className="stat-icon mint"><ArrowUpRight size={18}/></span></div><div className="stat-value">{currency(monthExpenses.length ? total / monthExpenses.length : 0)}</div><div className="stat-foot">Per transaction this month</div></article>
        </section>
        <section className="charts-grid">
          <article className="panel chart-panel"><div className="panel-heading"><div><span className="eyebrow">WHERE IT GOES</span><h3>Spending by category</h3></div><span className="subtle-chip">{monthLabel(selectedMonth)}</span></div>
            {categoryData.length ? <><div className="donut-wrap"><ResponsiveContainer width="100%" height={220}><PieChart><Pie data={categoryData} dataKey="value" nameKey="name" innerRadius={62} outerRadius={91} paddingAngle={4} stroke="none">{categoryData.map((entry) => <Cell key={entry.name} fill={entry.color}/>)}</Pie><Tooltip formatter={(v) => currency(v)}/></PieChart></ResponsiveContainer><div className="donut-center"><strong>{currency(total)}</strong><span>Total spend</span></div></div><div className="legend-list">{categoryData.map((c) => <div className="legend-item" key={c.name}><span><i style={{ backgroundColor: c.color }}/>{c.name}</span><strong>{currency(c.value)}</strong></div>)}</div></> : <div className="chart-empty">No category spending for this month yet.</div>}
          </article>
          <article className="panel chart-panel trend-panel"><div className="panel-heading"><div><span className="eyebrow">SPENDING OVER TIME</span><h3>Monthly trend</h3></div><span className="subtle-chip">Last 6 months</span></div><div className="trend-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={trendData} margin={{ top: 14, right: 4, left: -14, bottom: 0 }}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f5"/><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#8992a5', fontSize: 11 }}/><YAxis axisLine={false} tickLine={false} tick={{ fill: '#8992a5', fontSize: 11 }} tickFormatter={(v) => v >= 1000 ? `${v / 1000}k` : v}/><Tooltip formatter={(v) => currency(v)} cursor={{ fill: '#f5f6fb' }}/><Bar dataKey="total" name="Spend" fill="#7667e8" radius={[6, 6, 0, 0]} maxBarSize={34}/></BarChart></ResponsiveContainer></div><div className="chart-note"><span className="chart-note-dot"/> Monthly expense total</div></article>
        </section>
        <section className="panel recent-panel"><div className="panel-heading"><div><span className="eyebrow">THE LATEST</span><h3>Recent transactions</h3></div><button className="text-btn" onClick={() => setActiveTab('transactions')}>View all <ArrowUpRight size={15}/></button></div><ExpenseTable expenses={expenses.slice().sort((a,b) => b.date.localeCompare(a.date)).slice(0, 5)} categories={categories} onEdit={(e) => setModal({ type: 'edit', expense: e })} onDelete={deleteExpense}/></section>
      </>}

      {activeTab === 'transactions' && <section className="panel page-panel"><div className="panel-heading"><div><span className="eyebrow">ALL ACTIVITY</span><h3>All transactions</h3><p>Search, review and manage your expenses.</p></div><input className="search-input" placeholder="Search note, category or date..." value={search} onChange={(e) => setSearch(e.target.value)}/></div><ExpenseTable expenses={filteredExpenses} categories={categories} onEdit={(e) => setModal({ type: 'edit', expense: e })} onDelete={deleteExpense}/></section>}
      {activeTab === 'categories' && <CategoryManager categories={categories} expenses={expenses} onChange={setCategories}/>}
      <footer className="footer"><span>SpendWise · AI-Assisted Expense Tracker</span><span>Made for smarter everyday spending</span></footer>
    </main>
    {modal && <ExpenseModal categories={categories} expense={modal.expense} onClose={() => setModal(null)} onSave={saveExpense}/>}
  </div>
}
