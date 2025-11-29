import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Navigation } from '@/components/layout/Navigation'
import { Button } from '@/components/ui/Button'
import { configurations, brands } from '@/lib/mockData'

export default function SuccessPage({ params }: { params: { id: string } }) {
  const config = configurations.find(c => c.id === params.id)
  const brand = config ? brands.find(b => b.id === config.brandId) : null

  if (!config || !brand) {
    return <div>Configuration not found</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Success Icon */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-primary rounded-full mb-6">
            <svg
              className="w-12 h-12 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-4xl font-bold mb-4">Submission Successful!</h1>
          <p className="text-xl text-gray-600">
            Your research brief for <strong>{brand.name}</strong> has been submitted to Bord Bia
          </p>
        </div>

        {/* What Happens Next */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-6">What happens next?</h2>
          <div className="space-y-6">
            {/* Step 1 */}
            <div className="flex">
              <div className="flex-shrink-0 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-lg mr-4">
                1
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Review & Validation</h3>
                <p className="text-gray-600 mb-1">
                  Bord Bia will review your research brief and questions within 1-2 business days
                </p>
                <p className="text-sm text-gray-500">
                  You'll receive an email notification once the review is complete
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex">
              <div className="flex-shrink-0 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-lg mr-4">
                2
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Research Fieldwork</h3>
                <p className="text-gray-600 mb-1">
                  Consumer research will be conducted across your selected markets
                </p>
                <p className="text-sm text-gray-500">
                  Expected timeline: April - May 2025
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex">
              <div className="flex-shrink-0 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-lg mr-4">
                3
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Results & Insights</h3>
                <p className="text-gray-600 mb-1">
                  Access your brand dashboard and comprehensive research reports
                </p>
                <p className="text-sm text-gray-500">
                  Results available: June 2025
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Confirmation Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg
                className="w-6 h-6 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-semibold text-gray-900 mb-1">
                Confirmation Email Sent
              </h3>
              <p className="text-sm text-gray-700">
                A confirmation email with your submission details has been sent to your registered
                email address. Please check your inbox (and spam folder) for further information.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/projects">
            <Button variant="secondary" className="w-full sm:w-auto px-8">
              View All Brands
            </Button>
          </Link>
          <Link href="/">
            <Button variant="primary" className="w-full sm:w-auto px-8">
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Additional Help */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-600">
            Questions about your submission?{' '}
            <a href="mailto:brandbuilder@bordbia.ie" className="text-primary hover:text-primary-dark font-medium">
              Contact Bord Bia Support
            </a>
          </p>
        </div>
      </main>
    </div>
  )
}
