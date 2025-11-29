'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Configuration, Brand } from '@/types'

interface ConfigSidebarProps {
  config: Configuration
  brand: Brand
}

export const ConfigSidebar: React.FC<ConfigSidebarProps> = ({ config, brand }) => {
  const pathname = usePathname()

  const steps = [
    { id: 'overview', label: 'Overview', path: `/configurations/${config.id}/overview` },
    { id: 'questions', label: 'Questions', path: `/configurations/${config.id}/questions` },
    { id: 'category', label: 'Category', path: `/configurations/${config.id}/category` },
    { id: 'occasions', label: 'Occasions', path: `/configurations/${config.id}/occasions` },
    { id: 'submit', label: 'Submit', path: `/configurations/${config.id}/submit` },
  ]

  const currentStepIndex = steps.findIndex(step => pathname.includes(step.id))

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
          Configuration
        </h3>
        <div className="space-y-1 text-sm">
          <div>
            <span className="text-gray-600">Brand:</span>{' '}
            <span className="font-medium">{brand.name}</span>
          </div>
          <div>
            <span className="text-gray-600">Market:</span>{' '}
            <span className="font-medium capitalize">{config.market}</span>
          </div>
          <div>
            <span className="text-gray-600">Category:</span>{' '}
            <span className="font-medium">{config.category || 'Not selected'}</span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
          Progress
        </h3>
        <nav className="space-y-2">
          {steps.map((step, index) => {
            const isActive = pathname.includes(step.id)
            const isCompleted = index < currentStepIndex || config.status === 'submitted'

            return (
              <Link
                key={step.id}
                href={step.path}
                className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary text-white'
                    : isCompleted
                    ? 'text-gray-700 hover:bg-gray-100'
                    : 'text-gray-400'
                }`}
              >
                <div className="flex items-center">
                  <span className="mr-2">
                    {isCompleted ? '✓' : index + 1}
                  </span>
                  {step.label}
                </div>
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="text-xs text-gray-600">
          <div className="font-semibold mb-1">Status</div>
          <div className="capitalize">{config.status.replace('_', ' ')}</div>
        </div>
      </div>
    </div>
  )
}
