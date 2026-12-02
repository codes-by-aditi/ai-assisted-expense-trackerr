import { useState } from 'react'
import { Plus, Pencil, Trash2, Check, X } from 'lucide-react'

const palette = ['#f59e0b', '#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6', '#64748b', '#ef4444', '#84cc16']

export default function CategoryManager({ categories, expenses, onChange }) {
  const [name, setName] = useState('')
  const [color, setColor] = useState(palette[0])
  const [editing, setEditing] = useState(null)
  const [error, setError] = useState('')

  function addCategory(e) {
    e.preventDefault()
    const clean = name.trim()
    if (!clean) return setError('Enter a category name.')
    if (categories.some((c) => c.name.toLowerCase() === clean.toLowerCase())) return setError('That category already exists.')
    onChange([...categories, { id: crypto.randomUUID(), name: clean, color }])
    setName(''); setError('')
  }
  function saveEdit(id, nextName, nextColor) {
    const clean = nextName.trim()
    if (!clean || categories.some((c) => c.id !== id && c.name.toLowerCase() === clean.toLowerCase())) return
    onChange(categories.map((c) => c.id === id ? { ...c, name: clean, color: nextColor } : c))
    setEditing(null)
  }
  function removeCategory(cat) {
    const used = expenses.some((e) => e.category === cat.id)
    if (used) return window.alert(`"${cat.name}" is currently used by an expense. Reassign or delete those expenses before deleting this category.`)
    if (window.confirm(`Delete the "${cat.name}" category?`)) onChange(categories.filter((c) => c.id !== cat.id))
  }

  return <section className="panel category-panel">
    <div className="section-heading"><div><span className="eyebrow">ORGANIZE</span><h2>Categories</h2><p>Keep your spending grouped and easy to understand.</p></div></div>
    <form className="category-add" onSubmit={addCategory}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="New category name" aria-label="New category name"/>
      <input className="color-input" type="color" value={color} onChange={(e) => setColor(e.target.value)} aria-label="Category colour"/>
      <button className="btn btn-primary" type="submit"><Plus size={16}/> Add</button>
    </form>
    {error && <p className="form-error">{error}</p>}
    <div className="category-list">{categories.map((cat) => <CategoryRow key={cat.id} cat={cat} editing={editing === cat.id} onEdit={() => setEditing(cat.id)} onCancel={() => setEditing(null)} onSave={saveEdit} onDelete={() => removeCategory(cat)}/>)}</div>
  </section>
}

function CategoryRow({ cat, editing, onEdit, onCancel, onSave, onDelete }) {
  const [name, setName] = useState(cat.name)
  const [color, setColor] = useState(cat.color)
  return <div className="category-row">
    {editing ? <><input className="edit-name" value={name} onChange={(e) => setName(e.target.value)} aria-label="Edit category name"/><input className="color-input" type="color" value={color} onChange={(e) => setColor(e.target.value)}/><button className="icon-btn success" onClick={() => onSave(cat.id, name, color)} aria-label="Save"><Check size={17}/></button><button className="icon-btn" onClick={onCancel} aria-label="Cancel"><X size={17}/></button></> :
      <><span className="category-dot" style={{ backgroundColor: cat.color }}/><strong>{cat.name}</strong><span className="row-spacer"/><button className="icon-btn" onClick={onEdit} aria-label={`Edit ${cat.name}`}><Pencil size={16}/></button><button className="icon-btn danger" onClick={onDelete} aria-label={`Delete ${cat.name}`}><Trash2 size={16}/></button></>}
  </div>
}
