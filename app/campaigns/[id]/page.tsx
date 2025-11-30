import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Navigation } from '@/components/layout/Navigation'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { ProgressCircle } from '@/components/ui/ProgressCircle'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { campaigns, brands, configurations } from '@/lib/mockData'

export default function CampaignDetailPage({ params }: { params: { id: string } }) {
  const campaign = campaigns.find(c => c.id === params.id)
  const campaignBrands = brands.filter(b => b.campaignId === params.id)

  if (!campaign) {
    return <div>Campaign not found</div>
  }

  const brandData = campaignBrands.map(brand => {
    const brandConfigs = configurations.filter(c => c.brandId === brand.id)
    const completedConfigs = brandConfigs.filter(c => c.status === 'submitted').length
    const progress = brandConfigs.length > 0 ? (completedConfigs / brandConfigs.length) * 100 : 0

    return {
      brand,
      configs: brandConfigs,
      progress,
    }
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'in_progress':
        return <Badge variant="warning">In Progress</Badge>
      case 'submitted':
        return <Badge variant="success">Submitted</Badge>
      case 'revisions_requested':
        return <Badge variant="alert">Revisions Requested</Badge>
      case 'not_started':
        return <Badge variant="neutral">Not Started</Badge>
      default:
        return <Badge variant="neutral">{status}</Badge>
    }
  }

  const getActionButton = (config: any) => {
    switch (config.status) {
      case 'revisions_requested':
        return (
          <Link href={`/configurations/${config.id}/questions`}>
            <Button variant="primary" className="bg-[#ff9800] hover:bg-[#f57c00] text-sm px-4 py-2">
              Review Feedback →
            </Button>
          </Link>
        )
      case 'submitted':
        return (
          <div className="flex gap-2">
            <Link href={`/configurations/${config.id}/overview`}>
              <Button variant="text" className="text-sm px-3 py-2">View</Button>
            </Link>
            <Link href={`/configurations/${config.id}/overview`}>
              <Button variant="secondary" className="text-sm px-3 py-2">Edit</Button>
            </Link>
          </div>
        )
      case 'in_progress':
        return (
          <Link href={`/configurations/${config.id}/overview`}>
            <Button variant="secondary" className="text-sm px-4 py-2">Continue →</Button>
          </Link>
        )
      case 'not_started':
        return (
          <Link href={`/configurations/${config.id}/overview`}>
            <Button variant="secondary" className="text-sm px-4 py-2">Start →</Button>
          </Link>
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation />

      <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6 text-sm">
          <ol className="flex items-center gap-2 text-gray-600">
            <li>
              <Link href="/projects" className="hover:text-primary transition-colors flex items-center gap-1">
                <Icon name="home" size="sm" aria-hidden="true" />
                <span>Projects</span>
              </Link>
            </li>
            <li aria-hidden="true">
              <Icon name="chevronRight" size="sm" className="text-gray-400" />
            </li>
            <li className="text-gray-900 font-medium" aria-current="page">
              {campaign.year} Campaign
            </li>
          </ol>
        </nav>

        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2 text-gray-900">{campaign.year} Campaign</h2>
          <p className="text-gray-600 text-lg">
            Configure and manage your brand research for all markets and categories
          </p>
        </div>

        {/* Brands and Configurations */}
        <div className="space-y-6">
          {brandData.map(({ brand, configs, progress }) => {
            const hasFeedback = brand.hasFeedback || configs.some(c => c.hasFeedback)

            return (
              <Card key={brand.id} hasFeedback={hasFeedback}>
                {/* Brand Header */}
                <div className="mb-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-xl font-bold text-gray-900">{brand.name}</h3>
                        {hasFeedback && (
                          <Badge variant="alert" icon={<Icon name="warning" size="sm" />}>
                            Feedback Received
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">
                        {configs.length} configuration{configs.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary mb-1">{Math.round(progress)}%</div>
                      <div className="text-xs text-gray-500">Complete</div>
                    </div>
                  </div>
                  <ProgressBar progress={progress} />
                </div>

                {/* Configurations List */}
                <div className="space-y-4 mb-6">
                  {configs.map(config => {
                    const marketBadgeVariant = config.market === 'ireland' ? 'ireland' : 'uk'
                    const marketLabel = config.market === 'ireland' ? 'Ireland' : 'United Kingdom'

                    return (
                      <div
                        key={config.id}
                        className={`p-4 rounded-lg border-2 transition-colors ${
                          config.hasFeedback
                            ? 'border-[#ff9800] bg-[#fff8f0]'
                            : 'border-gray-200 bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          {/* Progress Circle */}
                          <div className="flex-shrink-0">
                            <ProgressCircle
                              progress={config.progress}
                              size={50}
                              strokeWidth={5}
                              hasWarning={config.hasFeedback}
                            />
                          </div>

                          {/* Configuration Details */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant={marketBadgeVariant}>{marketLabel}</Badge>
                              <span className="text-sm font-medium text-gray-700">{config.category}</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <span>Status: {getStatusBadge(config.status)}</span>
                              {config.selectedAddons.length > 0 && (
                                <span>• {config.selectedAddons.length} add-on{config.selectedAddons.length > 1 ? 's' : ''}</span>
                              )}
                            </div>
                          </div>

                          {/* Action Button */}
                          <div className="flex-shrink-0">
                            {getActionButton(config)}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Add Configuration Button */}
                <button
                  className="w-full border-2 border-dashed border-gray-300 rounded-lg p-4 text-gray-600 hover:border-primary hover:text-primary transition-all duration-200 hover:bg-primary/5"
                  aria-label="Add new configuration"
                >
                  <div className="flex items-center justify-center gap-2">
                    <Icon name="plus" size="md" aria-hidden="true" />
                    <span className="text-lg font-semibold">Add Configuration</span>
                  </div>
                  <p className="text-sm mt-1">Add a new market and category combination</p>
                </button>
              </Card>
            )
          })}
        </div>

        {/* Add Brand Button */}
        <div className="mt-6">
          <button
            className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-gray-600 hover:border-primary hover:text-primary transition-all duration-200 hover:bg-primary/5"
            aria-label="Add new brand"
          >
            <div className="flex items-center justify-center gap-2">
              <Icon name="plus" size="lg" aria-hidden="true" />
              <span className="text-xl font-semibold">Add Brand</span>
            </div>
            <p className="text-sm mt-2">Add another brand to your campaign</p>
          </button>
        </div>
      </main>
    </div>
  )
}
