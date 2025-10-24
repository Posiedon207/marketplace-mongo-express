import React from 'react'
import { Link } from 'react-router-dom'

const categoryIcons = [
  '📱', '💻', '🎸', '📷', '🪑', '🚴', '☕', '🛋️', '🎮', '🎧', 
  '🛴', '⌚', '🍽️', '☕', '🪑', '📷', '🚵', '🎹', '💺', '🚁'
];

export default function ProductCard({ product, index = 0 }) {
  const { _id, title, price, description, seller } = product
  const icon = categoryIcons[index % categoryIcons.length]
  
  return (
    <Link to={`/products/${_id}`} className="block">
      <div className="card bg-base-100 shadow-md border border-base-200 card-hover overflow-hidden group">
        {/* Image Placeholder */}
        <div className="relative h-48 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 flex items-center justify-center overflow-hidden">
          <div className="text-6xl group-hover:scale-110 transition-transform duration-300">{icon}</div>
          <div className="absolute inset-0 bg-gradient-to-t from-base-100/50 to-transparent"></div>
        </div>
        
        <div className="card-body p-4">
          <h2 className="card-title text-base font-bold line-clamp-2 min-h-[3rem]">
            {title}
          </h2>
          
          <div className="flex items-baseline gap-2 my-1">
            <span className="text-2xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              ${price.toFixed(2)}
            </span>
          </div>
          
          {description && (
            <p className="text-sm opacity-70 line-clamp-2 min-h-[2.5rem]">{description}</p>
          )}
          
          <div className="divider my-2"></div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="avatar placeholder">
                <div className="bg-primary/10 text-primary rounded-full w-8">
                  <span className="text-xs font-bold">{(seller?.name||seller?.email||'?').charAt(0).toUpperCase()}</span>
                </div>
              </div>
              <div className="text-xs">
                <div className="font-semibold opacity-80">{seller?.name || 'Anonymous'}</div>
              </div>
            </div>
            <div className="btn btn-sm btn-primary btn-outline group-hover:btn-primary group-hover:text-white">
              View
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
