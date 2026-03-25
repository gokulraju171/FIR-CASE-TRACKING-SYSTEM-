'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectItem } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { ArrowLeft, FileText, Shield } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { supabase } from '@/lib/supabase'
import toast from 'react-hot-toast'
interface Station {
  id: string
  name: string
  code: string
}

export default function FileFIRPage() {
  const [stations, setStations] = useState<Station[]>([])
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    firNumber: '',
    year: new Date().getFullYear().toString(),
    stationId: '',
    summary: '',
    sections: '',
    citizenName: '',
    citizenPhone: '',
    citizenAddress: ''
  })
  const [error, setError] = useState('')

  const { user, profile } = useAuth()
  const router = useRouter()

  useEffect(() => {
    fetchStations()
  }, [])

  const fetchStations = async () => {
    try {
      const { data, error } = await supabase
        .from('station')
        .select('id, name, code')
        .order('name')

      if (error) throw error
      setStations(data || [])
    } catch (error) {
      console.error('Error fetching stations:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // First, create or find the citizen user
      let citizenId = user?.id

      if (formData.citizenName && formData.citizenName !== profile?.name) {
        // For now, we'll use the current user as citizen
        // In a full implementation, you'd create a separate citizen record
        citizenId = user?.id
      }

      const firData = {
        fir_number: formData.firNumber,
        year: parseInt(formData.year),
        station_id: formData.stationId,
        created_by: user?.id,
        citizen_id: citizenId,
        summary: formData.summary,
        sections: formData.sections ? JSON.parse(`[${formData.sections}]`) : [],
        status: 'registered'
      }

      const { error } = await supabase
        .from('fir')
        .insert([firData])

      if (error) throw error

      toast.success('FIR filed successfully!')
      router.push('/dashboard')
    } catch (err: any) {
      setError(err.message || 'Failed to file FIR')
      toast.error('Failed to file FIR')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                FIR Tracker
              </h1>
            </div>
            <Button onClick={() => router.push('/dashboard')} variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            File New FIR
          </h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Register a new First Information Report
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="mr-2 h-5 w-5" />
              FIR Details
            </CardTitle>
            <CardDescription>
              Please provide all required information for the FIR
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firNumber">FIR Number *</Label>
                  <Input
                    id="firNumber"
                    placeholder="Enter FIR number"
                    value={formData.firNumber}
                    onChange={(e) => handleInputChange('firNumber', e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="year">Year *</Label>
                  <Input
                    id="year"
                    type="number"
                    placeholder="2024"
                    value={formData.year}
                    onChange={(e) => handleInputChange('year', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="station">Police Station *</Label>
                <Select value={formData.stationId} onValueChange={(value: string) => handleInputChange('stationId', value)}>
                  {stations.map((station) => (
                    <SelectItem key={station.id} value={station.id}>
                      {station.name} ({station.code})
                    </SelectItem>
                  ))}
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="summary">Incident Summary *</Label>
                <Textarea
                  id="summary"
                  placeholder="Describe the incident in detail"
                  value={formData.summary}
                  onChange={(e) => handleInputChange('summary', e.target.value)}
                  rows={4}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sections">IPC Sections</Label>
                <Input
                  id="sections"
                  placeholder="e.g., 420, 406, 34 (comma separated)"
                  value={formData.sections}
                  onChange={(e) => handleInputChange('sections', e.target.value)}
                />
                <p className="text-sm text-gray-500">Enter IPC section numbers separated by commas</p>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-medium mb-4">Complainant Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="citizenName">Name</Label>
                    <Input
                      id="citizenName"
                      placeholder="Complainant name"
                      value={formData.citizenName}
                      onChange={(e) => handleInputChange('citizenName', e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="citizenPhone">Phone</Label>
                    <Input
                      id="citizenPhone"
                      placeholder="Phone number"
                      value={formData.citizenPhone}
                      onChange={(e) => handleInputChange('citizenPhone', e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2 mt-4">
                  <Label htmlFor="citizenAddress">Address</Label>
                  <Textarea
                    id="citizenAddress"
                    placeholder="Complainant address"
                    value={formData.citizenAddress}
                    onChange={(e) => handleInputChange('citizenAddress', e.target.value)}
                    rows={3}
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.push('/dashboard')}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? 'Filing FIR...' : 'File FIR'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
