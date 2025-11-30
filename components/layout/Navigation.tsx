'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icon } from '@/components/ui/Icon'

export const Navigation = () => {
  const pathname = usePathname()

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/'
    return pathname.startsWith(path)
  }

  const navItems = [
    { href: '/', label: 'Home', icon: 'home' },
    { href: '/projects', label: 'Projects', icon: 'folder' },
    { href: '/settings', label: 'Settings', icon: 'settings' },
  ]

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-[73px] z-30" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-8">
          {navItems.map((item) => {
            const active = item.href === '/'
              ? isActive('/') && !isActive('/projects') && !isActive('/settings')
              : isActive(item.href)

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  group flex items-center gap-2 border-b-3 px-3 py-4 text-sm font-medium
                  transition-all duration-200 ease-in-out
                  ${
                    active
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                  }
                `}
                aria-current={active ? 'page' : undefined}
              >
                <Icon
                  name={item.icon}
                  size="sm"
                  className={`transition-colors ${
                    active ? 'text-primary' : 'text-gray-500 group-hover:text-gray-700'
                  }`}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
