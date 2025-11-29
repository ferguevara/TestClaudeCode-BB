import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
  hasFeedback?: boolean
}

export const Card: React.FC<CardProps> = ({ children, className = '', hasFeedback = false }) => {
  return (
    <div
      className={`bg-white rounded-lg shadow-sm p-6 ${hasFeedback ? 'border-l-4 border-[#ff9800]' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
