'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export const Navigation = () => {
  const pathname = usePathname()

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/'
    return pathname.startsWith(path)
  }

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-8">
          <Link
            href="/"
            className={`border-b-2 px-1 py-4 text-sm font-medium transition-colors ${
              isActive('/') && !isActive('/projects') && !isActive('/settings')
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Home
          </Link>
          <Link
            href="/projects"
            className={`border-b-2 px-1 py-4 text-sm font-medium transition-colors ${
              isActive('/projects')
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Projects
          </Link>
          <Link
            href="/settings"
            className={`border-b-2 px-1 py-4 text-sm font-medium transition-colors ${
              isActive('/settings')
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Settings
          </Link>
        </div>
      </div>
    </nav>
  )
}
