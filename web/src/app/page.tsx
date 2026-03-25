import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, Search, Shield, User, ArrowRight } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              FIR Tracker
            </h1>
          </div>
          <nav className="flex items-center space-x-4">
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Register</Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            FIR History & Case Tracking System
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
            A public-by-default, privacy-preserving platform for filing FIRs, checking previous FIR history, 
            and tracking case progress with role-based dashboards for citizens and police.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/fir">
                <FileText className="mr-2 h-5 w-5" />
                File FIR
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/cases">
                <Search className="mr-2 h-5 w-5" />
                Search FIR
              </Link>
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="mr-2 h-6 w-6 text-blue-600" />
                Citizen Portal
              </CardTitle>
              <CardDescription>
                File FIRs, track case progress, and access your case history
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>• Easy FIR filing with digital uploads</li>
                <li>• Real-time case status updates</li>
                <li>• Secure access to your case history</li>
                <li>• Hearing reminders and notifications</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="mr-2 h-6 w-6 text-green-600" />
                Police Dashboard
              </CardTitle>
              <CardDescription>
                Manage cases, track investigations, and generate reports
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>• Case intake and triage system</li>
                <li>• SLA tracking and deadline management</li>
                <li>• Repeat offender analysis</li>
                <li>• Station-level analytics and heatmaps</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="mr-2 h-6 w-6 text-purple-600" />
                Public Access
              </CardTitle>
              <CardDescription>
                Limited public access to FIR information with privacy safeguards
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>• Public FIR search (limited information)</li>
                <li>• Privacy-preserving data access</li>
                <li>• Tamper-evident record keeping</li>
                <li>• Transparency with security</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Stats Section */}
        <div className="text-center">
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            Why Choose FIR Tracker?
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <div className="text-3xl font-bold text-blue-600">100%</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Digital Process</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600">24/7</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Accessibility</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600">SSL</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Secure</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600">0</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Paperwork</div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-900 border-t mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Shield className="h-6 w-6 text-blue-600" />
              <span className="font-semibold text-gray-900 dark:text-white">
                FIR Tracker
              </span>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">
              © 2024 FIR History & Case Tracking System. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
