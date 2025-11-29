import { Header } from '@/components/layout/Header'
import { Navigation } from '@/components/layout/Navigation'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Settings</h2>
          <p className="text-gray-600">Manage your account and preferences</p>
        </div>

        {/* Profile Settings */}
        <Card className="mb-6">
          <h3 className="text-xl font-semibold mb-4">Profile Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Company Name
              </label>
              <input
                type="text"
                defaultValue="Clonakilty Food Company"
                className="w-full border-2 border-gray-300 rounded-md px-4 py-3 focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contact Email
              </label>
              <input
                type="email"
                defaultValue="mary@clonakilty.ie"
                className="w-full border-2 border-gray-300 rounded-md px-4 py-3 focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contact Name
              </label>
              <input
                type="text"
                defaultValue="Mary O'Sullivan"
                className="w-full border-2 border-gray-300 rounded-md px-4 py-3 focus:border-primary focus:outline-none"
              />
            </div>
          </div>
          <div className="mt-6">
            <Button variant="primary">Save Changes</Button>
          </div>
        </Card>

        {/* Notification Settings */}
        <Card className="mb-6">
          <h3 className="text-xl font-semibold mb-4">Notification Preferences</h3>
          <div className="space-y-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                defaultChecked
                className="w-5 h-5 text-primary rounded focus:ring-primary"
              />
              <span className="ml-3 text-gray-700">
                Email notifications for submission updates
              </span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                defaultChecked
                className="w-5 h-5 text-primary rounded focus:ring-primary"
              />
              <span className="ml-3 text-gray-700">
                Receive feedback notifications from Bord Bia
              </span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                defaultChecked
                className="w-5 h-5 text-primary rounded focus:ring-primary"
              />
              <span className="ml-3 text-gray-700">
                Campaign deadline reminders
              </span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-5 h-5 text-primary rounded focus:ring-primary"
              />
              <span className="ml-3 text-gray-700">
                Weekly progress reports
              </span>
            </label>
          </div>
          <div className="mt-6">
            <Button variant="primary">Save Preferences</Button>
          </div>
        </Card>

        {/* Support */}
        <Card>
          <h3 className="text-xl font-semibold mb-4">Support</h3>
          <p className="text-gray-600 mb-4">
            Need help with the Brand Builder Research Programme?
          </p>
          <div className="space-y-2 text-sm">
            <p>
              <strong>Email:</strong>{' '}
              <a href="mailto:brandbuilder@bordbia.ie" className="text-primary hover:text-primary-dark">
                brandbuilder@bordbia.ie
              </a>
            </p>
            <p>
              <strong>Phone:</strong> +353 1 668 5155
            </p>
            <p>
              <strong>Hours:</strong> Monday - Friday, 9:00 AM - 5:00 PM IST
            </p>
          </div>
        </Card>
      </main>
    </div>
  )
}
