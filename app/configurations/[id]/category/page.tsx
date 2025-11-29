'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Navigation } from '@/components/layout/Navigation'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { ConfigSidebar } from '@/components/config/ConfigSidebar'
import { configurations, brands, categoryGroups } from '@/lib/mockData'

export default function CategoryPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const config = configurations.find(c => c.id === params.id)
  const brand = config ? brands.find(b => b.id === config.brandId) : null

  const [selectedCategory, setSelectedCategory] = useState(config?.category || '')

  if (!config || !brand) {
    return <div>Configuration not found</div>
  }

  const handleContinue = () => {
    router.push(`/configurations/${config.id}/occasions`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumbs */}
        <div className="mb-6 text-sm text-gray-600">
          <Link href="/projects" className="hover:text-primary">Projects</Link>
          <span className="mx-2">›</span>
          <Link href="/projects" className="hover:text-primary">2025 Campaign</Link>
          <span className="mx-2">›</span>
          <span className="text-gray-900">{brand.name} - {config.market} - {config.category}</span>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <ConfigSidebar config={config} brand={brand} />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <h2 className="text-3xl font-bold mb-2">Product Category</h2>
            <p className="text-gray-600 mb-8">
              Select ONE product category for this market and brand combination
            </p>

            {/* Current Selection */}
            {selectedCategory && (
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                      Current Selection
                    </span>
                    <div className="text-lg font-bold text-primary mt-1">{selectedCategory}</div>
                  </div>
                  <button
                    onClick={() => setSelectedCategory('')}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Change Selection
                  </button>
                </div>
              </div>
            )}

            {/* Category Groups */}
            <div className="space-y-8">
              {Object.entries(categoryGroups).map(([group, categories]) => (
                <Card key={group}>
                  <h3 className="text-lg font-semibold mb-4 text-gray-800">{group}</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {categories.map((category) => (
                      <label
                        key={category}
                        className={`relative flex items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          selectedCategory === category
                            ? 'border-primary bg-primary-light'
                            : 'border-gray-200 hover:border-primary bg-white'
                        }`}
                      >
                        <input
                          type="radio"
                          name="category"
                          value={category}
                          checked={selectedCategory === category}
                          onChange={(e) => setSelectedCategory(e.target.value)}
                          className="sr-only"
                        />
                        <span className={`text-sm font-medium text-center ${
                          selectedCategory === category ? 'text-primary' : 'text-gray-700'
                        }`}>
                          {category}
                        </span>
                        {selectedCategory === category && (
                          <span className="absolute top-2 right-2 text-primary">✓</span>
                        )}
                      </label>
                    ))}
                  </div>
                </Card>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center mt-8">
              <Link href={`/configurations/${config.id}/questions`}>
                <Button variant="text">← Back</Button>
              </Link>
              <div className="flex gap-3">
                <Button variant="secondary">Save Progress</Button>
                <Button
                  variant="primary"
                  onClick={handleContinue}
                  disabled={!selectedCategory}
                >
                  Continue to Occasions →
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
