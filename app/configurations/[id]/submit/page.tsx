'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Navigation } from '@/components/layout/Navigation'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ConfigSidebar } from '@/components/config/ConfigSidebar'
import { configurations, brands, questions, occasions } from '@/lib/mockData'

export default function SubmitPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const config = configurations.find(c => c.id === params.id)
  const brand = config ? brands.find(b => b.id === config.brandId) : null
  const configQuestions = questions.filter(q => q.configurationId === params.id)

  const [termsAccepted, setTermsAccepted] = useState(false)

  if (!config || !brand) {
    return <div>Configuration not found</div>
  }

  const selectedOccasionNames = occasions
    .filter(occ => config.selectedOccasions.includes(occ.id))
    .map(occ => occ.name)

  const handleSubmit = () => {
    router.push(`/configurations/${config.id}/success`)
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
            <h2 className="text-3xl font-bold mb-2">Review & Submit</h2>
            <p className="text-gray-600 mb-8">
              Review all your selections before submitting to Bord Bia
            </p>

            {/* Summary Stats */}
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <Card>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">
                    {configQuestions.length}
                  </div>
                  <div className="text-sm text-gray-600">Research Questions</div>
                </div>
              </Card>
              <Card>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">1</div>
                  <div className="text-sm text-gray-600">Category Selected</div>
                </div>
              </Card>
              <Card>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">
                    {selectedOccasionNames.length}
                  </div>
                  <div className="text-sm text-gray-600">Occasions Selected</div>
                </div>
              </Card>
            </div>

            {/* Brand Information */}
            <Card className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Brand Information</h3>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <div className="text-sm text-gray-500 uppercase tracking-wide mb-1">Brand Name</div>
                  <div className="font-medium">{brand.name}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 uppercase tracking-wide mb-1">Market</div>
                  <div className="font-medium capitalize">{config.market}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 uppercase tracking-wide mb-1">Company</div>
                  <div className="font-medium">{brand.company}</div>
                </div>
              </div>
            </Card>

            {/* Questions Review */}
            <Card className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Research Questions</h3>
                <Link href={`/configurations/${config.id}/questions`}>
                  <Button variant="text" className="text-sm">Edit →</Button>
                </Link>
              </div>
              <div className="space-y-3">
                {configQuestions.map((question, index) => (
                  <div key={question.id} className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-sm text-gray-700 mb-2">
                      Question {index + 1}
                    </div>
                    <p className="text-gray-800">{question.text}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Category Review */}
            <Card className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Product Category</h3>
                <Link href={`/configurations/${config.id}/category`}>
                  <Button variant="text" className="text-sm">Edit →</Button>
                </Link>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={config.market === 'ireland' ? 'ireland' : 'uk'}>
                  {config.market === 'ireland' ? 'Ireland' : 'United Kingdom'}
                </Badge>
                <span className="text-lg font-medium">{config.category}</span>
              </div>
            </Card>

            {/* Occasions Review */}
            <Card className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Consumption Occasions</h3>
                <Link href={`/configurations/${config.id}/occasions`}>
                  <Button variant="text" className="text-sm">Edit →</Button>
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedOccasionNames.map((occasion, index) => (
                  <Badge key={index} variant="neutral">{occasion}</Badge>
                ))}
              </div>
            </Card>

            {/* Important Notice */}
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <div className="flex">
                <div className="flex-shrink-0">
                  <span className="text-2xl">⚠️</span>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-semibold text-gray-900">Important Notice</h3>
                  <div className="mt-2 text-sm text-gray-700">
                    <ul className="list-disc list-inside space-y-1">
                      <li>
                        You can edit your submission until the editing window closes (January 15 - February 15, 2025)
                      </li>
                      <li>
                        After submission, Bord Bia will review your research brief within 1-2 business days
                      </li>
                      <li>
                        You will receive a confirmation email once your submission is processed
                      </li>
                      <li>
                        If revisions are needed, you'll be notified and can make changes
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Terms and Conditions */}
            <Card className="mb-6">
              <label className="flex items-start cursor-pointer">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="mt-1 w-5 h-5 text-primary rounded focus:ring-primary"
                />
                <div className="ml-3">
                  <span className="font-medium text-gray-900">
                    I accept the terms and conditions
                  </span>
                  <p className="text-sm text-gray-600 mt-1">
                    By submitting this research brief, I confirm that all information provided is
                    accurate and I agree to participate in the Brand Builder Research Programme
                    according to the terms and conditions outlined by Bord Bia.
                  </p>
                </div>
              </label>
            </Card>

            {/* Action Buttons */}
            <div className="flex justify-between items-center">
              <Link href={`/configurations/${config.id}/occasions`}>
                <Button variant="text">← Back</Button>
              </Link>
              <div className="flex gap-3">
                <Button variant="secondary">Save as Draft</Button>
                <Button
                  variant="primary"
                  onClick={handleSubmit}
                  disabled={!termsAccepted}
                  className="px-8"
                >
                  Submit to Bord Bia →
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
