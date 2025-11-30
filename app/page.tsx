import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Navigation } from '@/components/layout/Navigation'
import { Card } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation />

      <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="mb-10 animate-fadeIn">
          <h2 className="text-4xl font-bold mb-3 text-gray-900">
            Welcome to the Brand Builder Research Programme
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl">
            Understand how your brand performs in key markets with comprehensive consumer insights
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Overview Card */}
          <Card className="animate-fadeIn">
            <h3 className="text-xl font-semibold mb-4 text-gray-900">Programme Overview</h3>
            <p className="text-gray-600 mb-6">
              The Brand Builder Research Programme provides Irish food and drink companies with
              essential consumer insights to understand brand performance, track market trends,
              and make informed business decisions.
            </p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <Icon name="check" className="text-primary mr-3 mt-0.5 flex-shrink-0" aria-label="Included" />
                <span>Track brand health across multiple markets</span>
              </li>
              <li className="flex items-start">
                <Icon name="check" className="text-primary mr-3 mt-0.5 flex-shrink-0" aria-label="Included" />
                <span>Compare performance against category benchmarks</span>
              </li>
              <li className="flex items-start">
                <Icon name="check" className="text-primary mr-3 mt-0.5 flex-shrink-0" aria-label="Included" />
                <span>Access bi-annual updates and detailed reports</span>
              </li>
              <li className="flex items-start">
                <Icon name="check" className="text-primary mr-3 mt-0.5 flex-shrink-0" aria-label="Included" />
                <span>Receive expert insights from Bord Bia analysts</span>
              </li>
            </ul>
          </Card>

          {/* Getting Started Card */}
          <Card className="animate-fadeIn">
            <h3 className="text-xl font-semibold mb-4 text-gray-900">Getting Started</h3>
            <div className="space-y-5">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold shadow-md">
                  1
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold mb-1 text-gray-900">Create Your Campaign</h4>
                  <p className="text-sm text-gray-600">Set up your research campaign and add your brands</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold shadow-md">
                  2
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold mb-1 text-gray-900">Configure Research</h4>
                  <p className="text-sm text-gray-600">Select markets, categories, and define your research questions</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold shadow-md">
                  3
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold mb-1 text-gray-900">Submit for Review</h4>
                  <p className="text-sm text-gray-600">Submit your research brief to Bord Bia for validation</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold shadow-md">
                  4
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold mb-1 text-gray-900">Receive Insights</h4>
                  <p className="text-sm text-gray-600">Access your brand dashboard and detailed reports</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Key Dates Card */}
        <Card className="mb-8 bg-gradient-to-br from-primary/5 to-transparent border border-primary/10">
          <h3 className="text-xl font-semibold mb-6 text-gray-900">2025 Programme - Key Dates</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center sm:text-left">
              <div className="text-xs text-gray-500 uppercase tracking-wide mb-2 font-semibold">Registration Opens</div>
              <div className="text-lg font-bold text-gray-900">January 15, 2025</div>
            </div>
            <div className="text-center sm:text-left">
              <div className="text-xs text-gray-500 uppercase tracking-wide mb-2 font-semibold">Submission Deadline</div>
              <div className="text-lg font-bold text-gray-900">March 31, 2025</div>
            </div>
            <div className="text-center sm:text-left">
              <div className="text-xs text-gray-500 uppercase tracking-wide mb-2 font-semibold">Fieldwork Period</div>
              <div className="text-lg font-bold text-gray-900">April - May 2025</div>
            </div>
            <div className="text-center sm:text-left">
              <div className="text-xs text-gray-500 uppercase tracking-wide mb-2 font-semibold">Results Available</div>
              <div className="text-lg font-bold text-gray-900">June 2025</div>
            </div>
          </div>
        </Card>

        {/* Recent Activity Card */}
        <Card>
          <h3 className="text-xl font-semibold mb-4 text-gray-900">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-start pb-4 border-b border-gray-100 last:border-0 last:pb-0">
              <div className="w-2.5 h-2.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" aria-hidden="true"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Campaign created: 2025 Campaign</p>
                <p className="text-xs text-gray-500 mt-0.5">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start pb-4 border-b border-gray-100 last:border-0 last:pb-0">
              <div className="w-2.5 h-2.5 bg-gray-300 rounded-full mt-2 mr-3 flex-shrink-0" aria-hidden="true"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Welcome to Brand Builder Research Programme</p>
                <p className="text-xs text-gray-500 mt-0.5">1 day ago</p>
              </div>
            </div>
          </div>
        </Card>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Link href="/projects">
            <Button variant="primary" size="lg" rightIcon={<Icon name="chevronRight" size="sm" />}>
              Go to Projects
            </Button>
          </Link>
        </div>
      </main>
    </div>
  )
}
