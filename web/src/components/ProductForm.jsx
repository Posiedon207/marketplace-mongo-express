import React, { useState } from 'react'

export default function ProductForm({ onSubmit, submitting=false, initialValues={} }) {
  const [title, setTitle] = useState(initialValues.title || '')
  const [price, setPrice] = useState(initialValues.price?.toString() || '')
  const [description, setDescription] = useState(initialValues.description || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({ title, price: Number(price), description })
  }

  return (
    <form className="space-y-4 max-w-xl" onSubmit={handleSubmit}>
      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Title</span>
        </label>
        <input 
          className="input input-bordered" 
          value={title} 
          onChange={e=>setTitle(e.target.value)} 
          placeholder="e.g., Vintage Camera"
          required 
        />
      </div>
      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Price (USD)</span>
        </label>
        <label className="input-group">
          <span>$</span>
          <input 
            type="number" 
            step="0.01" 
            min="0" 
            className="input input-bordered w-full" 
            value={price} 
            onChange={e=>setPrice(e.target.value)} 
            placeholder="0.00"
            required 
          />
        </label>
      </div>
      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Description</span>
          <span className="label-text-alt opacity-60">Optional</span>
        </label>
        <textarea 
          className="textarea textarea-bordered h-32" 
          value={description} 
          onChange={e=>setDescription(e.target.value)}
          placeholder="Describe your item..."
        />
      </div>
      <button className="btn btn-primary w-full" disabled={submitting}>
        {submitting ? <span className="loading loading-spinner" /> : 'Post Item'}
      </button>
    </form>
  )
}
