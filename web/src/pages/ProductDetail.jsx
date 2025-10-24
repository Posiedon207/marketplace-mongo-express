import React, { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../App'
import { api } from '../api'

export default function ProductDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    api.getProduct(id)
      .then(setProduct)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  const onDelete = async () => {
    if (!confirm('Delete this item? This cannot be undone.')) return
    setDeleting(true)
    try {
      await api.deleteProduct(id)
      navigate('/')
    } catch (e) {
      alert(e.message)
      setDeleting(false)
    }
  }

  if (loading) return (
    <div className="grid place-items-center min-h-[50vh]">
      <span className="loading loading-ring loading-lg text-primary" />
    </div>
  )

  if (error) return (
    <div className="alert alert-error shadow-lg">
      <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      <span>{error}</span>
    </div>
  )

  if (!product) return null

  const isOwner = user && user.id === product.seller?._id

  const icon = ['📱', '💻', '🎸', '📷', '🪑', '🚴', '☕', '🛋️', '🎮', '🎧'][Math.floor(Math.random() * 10)]
  
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <Link to="/" className="btn btn-ghost gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back to Browse
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-square rounded-2xl border-2 border-base-300 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 flex items-center justify-center overflow-hidden shadow-xl">
            <div className="text-9xl">{icon}</div>
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">{product.title}</h1>
              {isOwner && (
                <button 
                  className="btn btn-error btn-sm gap-2" 
                  onClick={onDelete}
                  disabled={deleting}
                >
                  {deleting ? <span className="loading loading-spinner loading-xs" /> : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      Delete
                    </>
                  )}
                </button>
              )}
            </div>
            
            <div className="flex items-baseline gap-3">
              <span className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-xl opacity-50">USD</span>
            </div>
          </div>

          <div className="divider"></div>

          {product.description && (
            <div>
              <h2 className="text-xl font-bold mb-3">Description</h2>
              <p className="text-base leading-relaxed opacity-80 whitespace-pre-wrap">{product.description}</p>
            </div>
          )}

          <div className="divider"></div>

          {/* Seller Card */}
          <div className="card bg-base-200 shadow-lg">
            <div className="card-body p-5">
              <h3 className="text-lg font-bold mb-3">Seller Information</h3>
              <div className="flex items-center gap-4">
                <div className="avatar placeholder">
                  <div className="bg-gradient-to-br from-primary to-secondary text-primary-content rounded-full w-16">
                    <span className="text-2xl font-bold">{(product.seller?.name||product.seller?.email||'?').charAt(0).toUpperCase()}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="font-bold text-xl">{product.seller?.name || 'Anonymous'}</div>
                  <div className="text-sm opacity-70">{product.seller?.email}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="card bg-base-200/50">
            <div className="card-body p-4">
              <div className="text-xs opacity-60 space-y-1">
                <div className="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                  </svg>
                  <span>Listed on {new Date(product.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                {product.updatedAt !== product.createdAt && (
                  <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                    </svg>
                    <span>Updated {new Date(product.updatedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
