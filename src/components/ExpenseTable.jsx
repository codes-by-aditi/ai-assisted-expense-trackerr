import { Pencil, Trash2, ReceiptText } from 'lucide-react'
import { currency } from '../utils'

export default function ExpenseTable({ expenses, categories, onEdit, onDelete }) {
  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c]))
  const sorted = [...expenses].sort((a, b) => b.date.localeCompare(a.date))
  if (!sorted.length) return <div className="empty-state"><div className="empty-icon"><ReceiptText size={25}/></div><h3>No expenses found</h3><p>Add an expense or choose another month to see your transactions.</p></div>
  return <div className="table-wrap"><table><thead><tr><th>Expense</th><th>Category</th><th>Date</th><th className="align-right">Amount</th><th aria-label="Actions"/></tr></thead><tbody>
    {sorted.map((e) => { const cat = categoryMap[e.category]; return <tr key={e.id}><td><div className="expense-name">{e.note || cat?.name || 'Expense'}</div><div className="muted tiny">#{e.id.slice(0, 8)}</div></td><td><span className="tag"><i style={{ backgroundColor: cat?.color || '#94a3b8' }}/>{cat?.name || 'Unknown'}</span></td><td className="date-cell">{new Date(`${e.date}T00:00:00`).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</td><td className="amount-cell">{currency(e.amount)}</td><td><div className="table-actions"><button className="icon-btn" onClick={() => onEdit(e)} aria-label="Edit expense"><Pencil size={15}/></button><button className="icon-btn danger" onClick={() => onDelete(e)} aria-label="Delete expense"><Trash2 size={15}/></button></div></td></tr> })}
  </tbody></table></div>
}
