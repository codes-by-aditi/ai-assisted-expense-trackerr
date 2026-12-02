import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { today } from '../utils'

export default function ExpenseModal({ categories, expense, onClose, onSave }) {
  const [amount, setAmount] = useState(expense?.amount ?? '')
  const [category, setCategory] = useState(expense?.category ?? categories[0]?.id ?? '')
  const [date, setDate] = useState(expense?.date ?? today())
  const [note, setNote] = useState(expense?.note ?? '')
  const [error, setError] = useState('')

  useEffect(() => {
    const handleKey = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  function submit(event) {
    event.preventDefault()
    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) return setError('Enter an amount greater than zero.')
    if (!category) return setError('Please choose a category.')
    if (note.length > 120) return setError('Note must be 120 characters or fewer.')
    if (!date) return setError('Please choose a date.')
    onSave({ id: expense?.id ?? crypto.randomUUID(), amount: Number(amount), category, date, note: note.trim() })
  }

  return <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-head"><div><span className="eyebrow">TRANSACTION</span><h2 id="modal-title">{expense ? 'Edit expense' : 'Add an expense'}</h2></div><button className="icon-btn" onClick={onClose} aria-label="Close"><X size={19}/></button></div>
      <form onSubmit={submit} className="form-grid">
        <label className="field full"><span>Amount (₹)</span><input autoFocus type="number" min="0.01" step="0.01" placeholder="e.g. 450" value={amount} onChange={(e) => setAmount(e.target.value)}/></label>
        <label className="field"><span>Category</span><select value={category} onChange={(e) => setCategory(e.target.value)}>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
        <label className="field"><span>Date</span><input type="date" value={date} onChange={(e) => setDate(e.target.value)}/></label>
        <label className="field full"><span>Note <small>{note.length}/120</small></span><textarea maxLength={120} rows="3" placeholder="What was this expense for?" value={note} onChange={(e) => setNote(e.target.value)}/></label>
        {error && <p className="form-error full">{error}</p>}
        <div className="form-actions full"><button type="button" className="btn btn-light" onClick={onClose}>Cancel</button><button className="btn btn-primary" type="submit">{expense ? 'Save changes' : 'Add expense'}</button></div>
      </form>
    </section>
  </div>
}
