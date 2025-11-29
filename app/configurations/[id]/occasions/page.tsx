'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Navigation } from '@/components/layout/Navigation'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { ConfigSidebar } from '@/components/config/ConfigSidebar'
import { configurations, brands, occasions } from '@/lib/mockData'

export default function OccasionsPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const config = configurations.find(c => c.id === params.id)
  const brand = config ? brands.find(b => b.id === config.brandId) : null

  const [selectedOccasions, setSelectedOccasions] = useState<string[]>(
    config?.selectedOccasions || []
  )

  if (!config || !brand) {
    return <div>Configuration not found</div>
  }

  const toggleOccasion = (occasionId: string) => {
    setSelectedOccasions(prev =>
      prev.includes(occasionId)
        ? prev.filter(id => id !== occasionId)
        : [...prev, occasionId]
    )
  }

  const handleContinue = () => {
    router.push(`/configurations/${config.id}/submit`)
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
            <h2 className="text-3xl font-bold mb-2">Consumption Occasions</h2>
            <p className="text-gray-600 mb-8">
              Select the consumption occasions relevant to your brand in this market (select multiple)
            </p>

            {/* Current Selection Summary */}
            {selectedOccasions.length > 0 && (
              <div className="bg-primary-light border-2 border-primary rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                      Selected Occasions
                    </span>
                    <div className="text-lg font-bold text-primary mt-1">
                      {selectedOccasions.length} occasion{selectedOccasions.length > 1 ? 's' : ''} selected
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedOccasions([])}
                    className="text-sm text-primary hover:text-primary-dark font-medium"
                  >
                    Clear All
                  </button>
                </div>
              </div>
            )}

            {/* Occasions Grid */}
            <Card>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {occasions.map((occasion) => {
                  const isSelected = selectedOccasions.includes(occasion.id)

                  return (
                    <label
                      key={occasion.id}
                      className={`relative flex items-center justify-center p-6 border-2 rounded-lg cursor-pointer transition-all ${
                        isSelected
                          ? 'border-primary bg-primary-light'
                          : 'border-gray-200 hover:border-primary bg-white'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleOccasion(occasion.id)}
                        className="sr-only"
                      />
                      <span className={`text-base font-medium text-center ${
                        isSelected ? 'text-primary' : 'text-gray-700'
                      }`}>
                        {occasion.name}
                      </span>
                      {isSelected && (
                        <span className="absolute top-2 right-2 text-primary text-xl">✓</span>
                      )}
                    </label>
                  )
                })}
              </div>
            </Card>

            {/* Help Text */}
            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-gray-700">
                <strong>Tip:</strong> Select all occasions where consumers typically use your product.
                This helps ensure the research captures the full range of usage contexts for your brand.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center mt-8">
              <Link href={`/configurations/${config.id}/category`}>
                <Button variant="text">← Back</Button>
              </Link>
              <div className="flex gap-3">
                <Button variant="secondary">Save Progress</Button>
                <Button
                  variant="primary"
                  onClick={handleContinue}
                  disabled={selectedOccasions.length === 0}
                >
                  Continue to Review →
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
