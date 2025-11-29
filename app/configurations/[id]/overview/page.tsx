'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Navigation } from '@/components/layout/Navigation'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { ConfigSidebar } from '@/components/config/ConfigSidebar'
import { configurations, brands, addons, deliverables } from '@/lib/mockData'

export default function ConfigOverviewPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const config = configurations.find(c => c.id === params.id)
  const brand = config ? brands.find(b => b.id === config.brandId) : null

  const [selectedAddons, setSelectedAddons] = useState<string[]>(config?.selectedAddons || [])

  if (!config || !brand) {
    return <div>Configuration not found</div>
  }

  const toggleAddon = (addonId: string) => {
    setSelectedAddons(prev =>
      prev.includes(addonId)
        ? prev.filter(id => id !== addonId)
        : [...prev, addonId]
    )
  }

  const totalAddonsCost = addons
    .filter(addon => selectedAddons.includes(addon.id))
    .reduce((sum, addon) => sum + addon.price, 0)

  const handleContinue = () => {
    router.push(`/configurations/${config.id}/questions`)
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
            <h2 className="text-3xl font-bold mb-2">Configuration Overview</h2>
            <p className="text-gray-600 mb-8">
              Review your configuration details and select optional add-ons to enhance your research
            </p>

            {/* Configuration Summary */}
            <Card className="mb-6">
              <h3 className="text-xl font-semibold mb-4">Configuration Summary</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <div className="text-sm text-gray-500 uppercase tracking-wide mb-1">Brand</div>
                  <div className="font-medium text-lg">{brand.name}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 uppercase tracking-wide mb-1">Market</div>
                  <div className="font-medium text-lg capitalize">{config.market}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 uppercase tracking-wide mb-1">Category</div>
                  <div className="font-medium text-lg">{config.category}</div>
                </div>
              </div>
            </Card>

            {/* Included Deliverables */}
            <Card className="mb-6">
              <h3 className="text-xl font-semibold mb-4">Included Deliverables</h3>
              <p className="text-gray-600 mb-4">
                Every configuration includes these essential research deliverables at no additional cost:
              </p>
              <div className="space-y-3">
                {deliverables.filter(d => d.included).map(deliverable => (
                  <div key={deliverable.id} className="flex items-start">
                    <span className="text-primary mr-3 mt-1 flex-shrink-0">✓</span>
                    <div>
                      <div className="font-medium">{deliverable.name}</div>
                      <div className="text-sm text-gray-600">{deliverable.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Optional Add-ons */}
            <Card className="mb-6">
              <h3 className="text-xl font-semibold mb-4">Optional Add-ons</h3>
              <p className="text-gray-600 mb-6">
                Enhance your research with these optional services:
              </p>
              <div className="space-y-4">
                {addons.map(addon => (
                  <div
                    key={addon.id}
                    onClick={() => toggleAddon(addon.id)}
                    className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                      selectedAddons.includes(addon.id)
                        ? 'border-primary bg-primary-light'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start">
                      <input
                        type="checkbox"
                        checked={selectedAddons.includes(addon.id)}
                        onChange={() => toggleAddon(addon.id)}
                        className="mt-1 mr-3 w-5 h-5 text-primary rounded focus:ring-primary"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="font-semibold text-lg mb-1">{addon.name}</div>
                            <div className="text-sm text-gray-600">{addon.description}</div>
                          </div>
                          <div className="text-xl font-bold text-primary ml-4">
                            €{addon.price.toLocaleString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Pricing Summary */}
            <Card className="mb-8">
              <h3 className="text-xl font-semibold mb-4">Pricing Summary</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center">
                    <span className="text-primary mr-2">✓</span>
                    <span className="font-medium">Base Dashboard</span>
                  </div>
                  <span className="text-gray-600">Included</span>
                </div>

                {selectedAddons.length > 0 && (
                  <>
                    <div className="border-t border-gray-200 pt-3">
                      <div className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
                        Selected Add-ons
                      </div>
                      {addons
                        .filter(addon => selectedAddons.includes(addon.id))
                        .map(addon => (
                          <div key={addon.id} className="flex justify-between py-2">
                            <span>{addon.name}</span>
                            <span className="font-medium">€{addon.price.toLocaleString()}</span>
                          </div>
                        ))}
                    </div>
                  </>
                )}

                <div className="border-t-2 border-gray-300 pt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold">Additional Cost</span>
                    <span className="text-2xl font-bold text-primary">
                      €{totalAddonsCost.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mt-4">
                  <p className="text-sm text-gray-600">
                    <strong>Note:</strong> The base dashboard is already included with your registration.
                    Only optional add-ons will incur additional costs.
                  </p>
                </div>
              </div>
            </Card>

            {/* Action Buttons */}
            <div className="flex justify-between items-center">
              <Link href="/projects">
                <Button variant="text">← Back to Campaign</Button>
              </Link>
              <div className="flex gap-3">
                <Button variant="secondary">Save Progress</Button>
                <Button variant="primary" onClick={handleContinue}>
                  Continue to Questions →
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
