import React from 'react'

interface BadgeProps {
  variant?: 'success' | 'warning' | 'alert' | 'neutral' | 'ireland' | 'uk' | 'info' | 'error'
  children: React.ReactNode
  icon?: React.ReactNode
  className?: string
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  children,
  icon,
  className = ''
}) => {
  const variants = {
    success: 'bg-[#e6f7f3] text-[#007a5e]',
    warning: 'bg-[#fff8e6] text-[#cc8800]',
    alert: 'bg-[#fff3e0] text-[#e65100]',
    neutral: 'bg-gray-100 text-gray-700',
    ireland: 'bg-[#e6f7f3] text-[#007a5e]',
    uk: 'bg-[#e6f0ff] text-[#0066cc]',
    info: 'bg-blue-50 text-blue-700',
    error: 'bg-red-50 text-red-700',
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-colors duration-150 ${variants[variant]} ${className}`}
      role="status"
    >
      {icon && <span aria-hidden="true">{icon}</span>}
      {children}
    </span>
  )
}
