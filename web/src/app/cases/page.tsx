'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectItem } from '@/components/ui/select'
import { ArrowLeft, Search, FileText, Calendar, MapPin } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { supabase } from '@/lib/supabase'

interface FIR {
  id: string
  fir_number: string
  year: number
  summary: string
  status: string
  filed_at: string
  station: {
    name: string
    code: string
  }
}

export default function CasesPage() {
  const [firs, setFirs] = useState<FIR[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    fetchFIRs()
  }, [])

  const fetchFIRs = async () => {
    try {
      const { data, error } = await supabase
        .from('fir')
        .select(`
          id,
          fir_number,
          year,
          summary,
          status,
          filed_at,
          station:station_id (
            name,
            code
          )
        `)
        .order('filed_at', { ascending: false })

      if (error) throw error
      setFirs(data || [])
    } catch (error) {
      console.error('Error fetching FIRs:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredFIRs = firs.filter(fir => {
    const matchesSearch = searchTerm === '' ||
      fir.fir_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fir.summary.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === '' || fir.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'registered': return 'bg-blue-100 text-blue-800'
      case 'under_investigation': return 'bg-yellow-100 text-yellow-800'
      case 'closed': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <FileText className="h-8 w-8 text-blue-600" />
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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            FIR Cases
          </h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            View and manage all FIR cases
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Search className="mr-2 h-5 w-5" />
              Search & Filter
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="search">Search</Label>
                <Input
                  id="search"
                  placeholder="Search by FIR number or summary"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select value={statusFilter} onValueChange={(value: string) => setStatusFilter(value)}>
                  <SelectItem value="">All Status</SelectItem>
                  <SelectItem value="registered">Registered</SelectItem>
                  <SelectItem value="under_investigation">Under Investigation</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* FIRs List */}
        <div className="space-y-4">
          {filteredFIRs.length === 0 ? (
            <Card>
              <CardContent className="py-8">
                <div className="text-center text-gray-500 dark:text-gray-400">
                  <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p>No FIRs found</p>
                  <p className="text-sm">No FIRs match your search criteria</p>
                </div>
              </CardContent>
            </Card>
          ) : (
            filteredFIRs.map((fir) => (
              <Card key={fir.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">
                        FIR {fir.fir_number}/{fir.year}
                      </CardTitle>
                      <CardDescription className="flex items-center mt-1">
                        <MapPin className="mr-1 h-4 w-4" />
                        {fir.station?.name} ({fir.station?.code})
                      </CardDescription>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(fir.status)}`}>
                        {fir.status.replace('_', ' ').toUpperCase()}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    {fir.summary}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <Calendar className="mr-1 h-4 w-4" />
                      Filed on {new Date(fir.filed_at).toLocaleDateString()}
                    </div>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </main>
    </div>
  )
}
