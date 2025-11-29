import React from 'react'

interface BadgeProps {
  variant?: 'success' | 'warning' | 'alert' | 'neutral' | 'ireland' | 'uk'
  children: React.ReactNode
  className?: string
}

export const Badge: React.FC<BadgeProps> = ({ variant = 'neutral', children, className = '' }) => {
  const variants = {
    success: 'bg-[#e6f7f3] text-[#009B77]',
    warning: 'bg-[#fff8e6] text-[#cc8800]',
    alert: 'bg-[#fff3e0] text-[#ff9800]',
    neutral: 'bg-gray-100 text-gray-600',
    ireland: 'bg-[#e6f7f3] text-[#009B77]',
    uk: 'bg-[#e6f0ff] text-[#0066cc]',
  }

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}
