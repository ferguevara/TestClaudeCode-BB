'use client'

import React, { useEffect, useState } from 'react'
import { Icon } from './Icon'

export interface ToastProps {
  id: string
  message: string
  variant?: 'success' | 'error' | 'warning' | 'info'
  duration?: number
  onClose: (id: string) => void
}

export const Toast: React.FC<ToastProps> = ({
  id,
  message,
  variant = 'info',
  duration = 5000,
  onClose,
}) => {
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      handleClose()
    }, duration)

    return () => clearTimeout(timer)
  }, [duration])

  const handleClose = () => {
    setIsExiting(true)
    setTimeout(() => {
      onClose(id)
    }, 300)
  }

  const variants = {
    success: {
      bg: 'bg-green-50 border-green-500',
      text: 'text-green-800',
      icon: 'check',
    },
    error: {
      bg: 'bg-red-50 border-red-500',
      text: 'text-red-800',
      icon: 'error',
    },
    warning: {
      bg: 'bg-orange-50 border-orange-500',
      text: 'text-orange-800',
      icon: 'warning',
    },
    info: {
      bg: 'bg-blue-50 border-blue-500',
      text: 'text-blue-800',
      icon: 'info',
    },
  }

  const { bg, text, icon } = variants[variant]

  return (
    <div
      role="alert"
      aria-live="polite"
      className={`
        ${bg} ${text} border-l-4 rounded-lg shadow-lg p-4 mb-3
        flex items-start gap-3 min-w-[320px] max-w-[480px]
        transition-all duration-300 ease-in-out
        ${isExiting ? 'opacity-0 translate-x-full' : 'opacity-100 translate-x-0'}
        animate-slideIn
      `}
    >
      <Icon name={icon} size="md" className={text} aria-label={variant} />
      <p className="flex-1 text-sm font-medium">{message}</p>
      <button
        onClick={handleClose}
        className={`${text} hover:opacity-70 transition-opacity`}
        aria-label="Close notification"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  )
}

interface ToastContainerProps {
  toasts: ToastProps[]
  onClose: (id: string) => void
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onClose }) => {
  return (
    <div
      className="fixed top-4 right-4 z-50 flex flex-col items-end"
      aria-live="polite"
      aria-atomic="true"
    >
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} onClose={onClose} />
      ))}
    </div>
  )
}
