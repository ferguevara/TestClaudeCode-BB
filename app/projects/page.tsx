import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Navigation } from '@/components/layout/Navigation'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { ProgressCircle } from '@/components/ui/ProgressCircle'
import { Button } from '@/components/ui/Button'
import { campaigns, brands, configurations } from '@/lib/mockData'

export default function ProjectsPage() {
  const activeCampaign = campaigns.find(c => c.status === 'active')
  const pastCampaigns = campaigns.filter(c => c.status === 'completed')

  const activeBrands = brands.filter(b => b.campaignId === activeCampaign?.id)
  const activeBrandConfigs = activeBrands.map(brand => ({
    brand,
    configs: configurations.filter(c => c.brandId === brand.id),
  }))

  const totalConfigs = configurations.filter(c =>
    activeBrands.some(b => b.id === c.brandId)
  ).length
  const completedConfigs = configurations.filter(
    c => activeBrands.some(b => b.id === c.brandId) && c.status === 'submitted'
  ).length
  const overallProgress = totalConfigs > 0 ? (completedConfigs / totalConfigs) * 100 : 0

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Research Campaigns</h2>
          <p className="text-gray-600">Manage your brand research projects across different years</p>
        </div>

        {/* Active Campaign */}
        {activeCampaign && (
          <div className="mb-12">
            <h3 className="text-xl font-semibold mb-4">Active Campaign</h3>
            <Card hasFeedback={activeCampaign.hasFeedback} className="relative">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-bold">{activeCampaign.year} Campaign</h3>
                        <Badge variant="success">Active</Badge>
                        {activeCampaign.hasFeedback && (
                          <Badge variant="alert">⚠️ Feedback Received</Badge>
                        )}
                      </div>
                      <p className="text-gray-600">
                        Submission deadline: {new Date(activeCampaign.submissionDeadline).toLocaleDateString('en-IE', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                    <div className="text-center">
                      <ProgressCircle progress={overallProgress} size={80} strokeWidth={8} />
                    </div>
                  </div>

                  {/* Overall Progress */}
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">Overall Progress</span>
                      <span className="text-sm text-gray-600">{completedConfigs} of {totalConfigs} configurations submitted</span>
                    </div>
                    <ProgressBar progress={overallProgress} />
                  </div>

                  {/* Brand Breakdown */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">Brand Breakdown</h4>
                    <div className="space-y-3">
                      {activeBrandConfigs.map(({ brand, configs }) => {
                        const brandProgress = configs.length > 0
                          ? (configs.filter(c => c.status === 'submitted').length / configs.length) * 100
                          : 0
                        const hasFeedback = brand.hasFeedback || configs.some(c => c.hasFeedback)

                        return (
                          <div key={brand.id} className="flex items-center justify-between py-2">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{brand.name}</span>
                              {hasFeedback && (
                                <span className="text-xs text-[#ff9800]">⚠️</span>
                              )}
                            </div>
                            <div className="flex items-center gap-4">
                              <span className="text-sm text-gray-600">{configs.length} configurations</span>
                              <div className="w-32">
                                <ProgressBar progress={brandProgress} />
                              </div>
                              <span className="text-sm font-medium text-gray-700 w-12 text-right">
                                {Math.round(brandProgress)}%
                              </span>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="border-l border-gray-200 pl-8">
                  <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">Key Dates</h4>
                  <div className="space-y-4">
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">Registration Opens</div>
                      <div className="font-medium">
                        {new Date(activeCampaign.startDate).toLocaleDateString('en-IE', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">Submission Deadline</div>
                      <div className="font-medium text-[#ff9800]">
                        {new Date(activeCampaign.submissionDeadline).toLocaleDateString('en-IE', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">Fieldwork Period</div>
                      <div className="font-medium">
                        {new Date(activeCampaign.fieldworkPeriod.start).toLocaleDateString('en-IE', { month: 'short', year: 'numeric' })} - {new Date(activeCampaign.fieldworkPeriod.end).toLocaleDateString('en-IE', { month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">Results Available</div>
                      <div className="font-medium">
                        {new Date(activeCampaign.resultsAvailable).toLocaleDateString('en-IE', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <Link href={`/campaigns/${activeCampaign.id}`}>
                      <Button variant="primary" className="w-full">Continue Working →</Button>
                    </Link>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Past Campaigns */}
        {pastCampaigns.length > 0 && (
          <div>
            <h3 className="text-xl font-semibold mb-4">Past Campaigns</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {pastCampaigns.map(campaign => {
                const campaignBrands = brands.filter(b => b.campaignId === campaign.id)
                const campaignConfigs = configurations.filter(c =>
                  campaignBrands.some(b => b.id === c.brandId)
                )

                return (
                  <Card key={campaign.id}>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-bold mb-1">{campaign.year} Campaign</h4>
                        <Badge variant="neutral">Completed</Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <div className="text-2xl font-bold text-primary">{campaignBrands.length}</div>
                        <div className="text-sm text-gray-600">Brands</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-primary">{campaignConfigs.length}</div>
                        <div className="text-sm text-gray-600">Configurations</div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="text-xs text-gray-500 uppercase tracking-wide mb-2">Brands</div>
                      <div className="flex flex-wrap gap-2">
                        {campaignBrands.map(brand => (
                          <Badge key={brand.id} variant="neutral">{brand.name}</Badge>
                        ))}
                      </div>
                    </div>

                    <div className="text-sm text-gray-600 mb-4">
                      Completed: {new Date(campaign.resultsAvailable).toLocaleDateString('en-IE', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </div>

                    <Button variant="secondary" className="w-full">View Results</Button>
                  </Card>
                )
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
