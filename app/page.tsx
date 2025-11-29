import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Navigation } from '@/components/layout/Navigation'
import { Card } from '@/components/ui/Card'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome to the Brand Builder Research Programme</h2>
          <p className="text-gray-600 text-lg">
            Understand how your brand performs in key markets with comprehensive consumer insights
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Overview Card */}
          <Card>
            <h3 className="text-xl font-semibold mb-4">Programme Overview</h3>
            <p className="text-gray-600 mb-4">
              The Brand Builder Research Programme provides Irish food and drink companies with
              essential consumer insights to understand brand performance, track market trends,
              and make informed business decisions.
            </p>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <span className="text-primary mr-2">✓</span>
                <span>Track brand health across multiple markets</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">✓</span>
                <span>Compare performance against category benchmarks</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">✓</span>
                <span>Access bi-annual updates and detailed reports</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">✓</span>
                <span>Receive expert insights from Bord Bia analysts</span>
              </li>
            </ul>
          </Card>

          {/* Getting Started Card */}
          <Card>
            <h3 className="text-xl font-semibold mb-4">Getting Started</h3>
            <div className="space-y-4">
              <div className="flex">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-semibold mr-3">
                  1
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Create Your Campaign</h4>
                  <p className="text-sm text-gray-600">Set up your research campaign and add your brands</p>
                </div>
              </div>
              <div className="flex">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-semibold mr-3">
                  2
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Configure Research</h4>
                  <p className="text-sm text-gray-600">Select markets, categories, and define your research questions</p>
                </div>
              </div>
              <div className="flex">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-semibold mr-3">
                  3
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Submit for Review</h4>
                  <p className="text-sm text-gray-600">Submit your research brief to Bord Bia for validation</p>
                </div>
              </div>
              <div className="flex">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-semibold mr-3">
                  4
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Receive Insights</h4>
                  <p className="text-sm text-gray-600">Access your brand dashboard and detailed reports</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Key Dates Card */}
        <Card className="mb-8">
          <h3 className="text-xl font-semibold mb-4">2025 Programme - Key Dates</h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div>
              <div className="text-sm text-gray-500 uppercase tracking-wide mb-1">Registration Opens</div>
              <div className="text-lg font-semibold">January 15, 2025</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 uppercase tracking-wide mb-1">Submission Deadline</div>
              <div className="text-lg font-semibold">March 31, 2025</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 uppercase tracking-wide mb-1">Fieldwork Period</div>
              <div className="text-lg font-semibold">April - May 2025</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 uppercase tracking-wide mb-1">Results Available</div>
              <div className="text-lg font-semibold">June 2025</div>
            </div>
          </div>
        </Card>

        {/* Recent Activity Card */}
        <Card>
          <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-start pb-4 border-b border-gray-100">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Campaign created: 2025 Campaign</p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start pb-4 border-b border-gray-100">
              <div className="w-2 h-2 bg-gray-300 rounded-full mt-2 mr-3"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Welcome to Brand Builder Research Programme</p>
                <p className="text-xs text-gray-500">1 day ago</p>
              </div>
            </div>
          </div>
        </Card>

        {/* CTA */}
        <div className="mt-8 text-center">
          <Link href="/projects" className="btn-primary inline-block">
            Go to Projects →
          </Link>
        </div>
      </main>
    </div>
  )
}
