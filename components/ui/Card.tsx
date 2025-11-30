import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
  hasFeedback?: boolean
  isInteractive?: boolean
  onClick?: () => void
  ariaLabel?: string
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hasFeedback = false,
  isInteractive = false,
  onClick,
  ariaLabel
}) => {
  const baseStyles = 'bg-white rounded-lg shadow-sm p-6 transition-shadow duration-200'
  const interactiveStyles = isInteractive ? 'cursor-pointer hover:shadow-lg hover:-translate-y-1 active:translate-y-0 active:shadow-md transition-all' : 'hover:shadow-md'
  const feedbackStyles = hasFeedback ? 'border-l-4 border-[#ff9800] ring-2 ring-[#ff9800] ring-opacity-20' : ''

  const Component = onClick ? 'button' : 'div'

  return (
    <Component
      className={`${baseStyles} ${interactiveStyles} ${feedbackStyles} ${className}`}
      onClick={onClick}
      aria-label={ariaLabel}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </Component>
  )
}
