import { useState, useEffect } from 'react'
import { BarChart3, Users, Globe, Phone, Building2, Plus, Download, Trash2, RefreshCw } from 'lucide-react'
import StatsCards from './components/StatsCards'
import Charts from './components/Charts'
import FilterBar from './components/FilterBar'
import LeadsTable from './components/LeadsTable'
import LeadModal from './components/LeadModal'
import AddLeadForm from './components/AddLeadForm'

function App() {
  const [leads, setLeads] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedLeads, setSelectedLeads] = useState(new Set())
  const [filters, setFilters] = useState({
    industry: '',
    country: '',
    website_status: '',
    search: ''
  })
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingLead, setEditingLead] = useState(null)
  const [viewingLead, setViewingLead] = useState(null)

  const fetchLeads = async () => {
    try {
      const params = new URLSearchParams()
      if (filters.industry) params.append('industry', filters.industry)
      if (filters.country) params.append('country', filters.country)
      if (filters.website_status) params.append('website_status', filters.website_status)
      if (filters.search) params.append('search', filters.search)
      
      const response = await fetch(`/api/leads?${params}`)
      const data = await response.json()
      setLeads(data.leads)
    } catch (error) {
      console.error('Error fetching leads:', error)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/stats')
      const data = await response.json()
      setStats(data)
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      await Promise.all([fetchLeads(), fetchStats()])
      setLoading(false)
    }
    loadData()
  }, [])

  useEffect(() => {
    fetchLeads()
  }, [filters])

  const handleSelectAll = () => {
    if (selectedLeads.size === leads.length) {
      setSelectedLeads(new Set())
    } else {
      setSelectedLeads(new Set(leads.map(l => l.id)))
    }
  }

  const handleSelectLead = (id) => {
    const newSelected = new Set(selectedLeads)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedLeads(newSelected)
  }

  const handleBulkDelete = async () => {
    if (selectedLeads.size === 0) return
    if (!confirm(`Delete ${selectedLeads.size} selected leads?`)) return
    
    try {
      const response = await fetch('/api/leads/bulk-delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: Array.from(selectedLeads) })
      })
      if (response.ok) {
        setSelectedLeads(new Set())
        await Promise.all([fetchLeads(), fetchStats()])
      }
    } catch (error) {
      console.error('Error deleting leads:', error)
    }
  }

  const handleExport = (type) => {
    let url = '/api/export?'
    if (type === 'selected' && selectedLeads.size > 0) {
      url += `ids=${Array.from(selectedLeads).join(',')}`
    } else if (type === 'filtered') {
      const params = new URLSearchParams()
      if (filters.industry) params.append('industry', filters.industry)
      if (filters.country) params.append('country', filters.country)
      if (filters.website_status) params.append('website_status', filters.website_status)
      url += params.toString()
    }
    window.open(url, '_blank')
  }

  const handleAddLead = async (leadData) => {
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadData)
      })
      if (response.ok) {
        setShowAddForm(false)
        await Promise.all([fetchLeads(), fetchStats()])
      }
    } catch (error) {
      console.error('Error adding lead:', error)
    }
  }

  const handleUpdateLead = async (leadData) => {
    try {
      const response = await fetch(`/api/leads/${editingLead.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadData)
      })
      if (response.ok) {
        setEditingLead(null)
        await Promise.all([fetchLeads(), fetchStats()])
      }
    } catch (error) {
      console.error('Error updating lead:', error)
    }
  }

  const handleDeleteLead = async (id) => {
    if (!confirm('Delete this lead?')) return
    try {
      const response = await fetch(`/api/leads/${id}`, { method: 'DELETE' })
      if (response.ok) {
        await Promise.all([fetchLeads(), fetchStats()])
      }
    } catch (error) {
      console.error('Error deleting lead:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex items-center gap-3 text-slate-600">
          <RefreshCw className="w-6 h-6 animate-spin" />
          <span className="text-lg">Loading dashboard...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Lead Prospector</h1>
                <p className="text-xs text-slate-500">Business Intelligence Dashboard</p>
              </div>
            </div>
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Plus className="w-4 h-4" />
              Add Lead
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {stats && <StatsCards stats={stats} />}
        
        {stats && <Charts stats={stats} />}

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 mt-8">
          <div className="p-4 border-b border-slate-200">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Leads Database</h2>
                <p className="text-sm text-slate-500">{leads.length} leads found</p>
              </div>
              
              <div className="flex flex-wrap items-center gap-2">
                {selectedLeads.size > 0 && (
                  <>
                    <span className="text-sm text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                      {selectedLeads.size} selected
                    </span>
                    <button
                      onClick={handleBulkDelete}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete Selected
                    </button>
                    <button
                      onClick={() => handleExport('selected')}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                    >
                      <Download className="w-4 h-4" />
                      Export Selected
                    </button>
                  </>
                )}
                <button
                  onClick={() => handleExport('filtered')}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors text-sm font-medium"
                >
                  <Download className="w-4 h-4" />
                  Export All
                </button>
              </div>
            </div>
          </div>

          {stats && (
            <FilterBar
              filters={filters}
              setFilters={setFilters}
              industries={stats.industries}
              countries={stats.countries}
            />
          )}

          <LeadsTable
            leads={leads}
            selectedLeads={selectedLeads}
            onSelectAll={handleSelectAll}
            onSelectLead={handleSelectLead}
            onView={setViewingLead}
            onEdit={setEditingLead}
            onDelete={handleDeleteLead}
          />
        </div>
      </main>

      {showAddForm && (
        <AddLeadForm
          onSubmit={handleAddLead}
          onClose={() => setShowAddForm(false)}
          industries={stats?.industries || []}
          countries={stats?.countries || []}
        />
      )}

      {editingLead && (
        <AddLeadForm
          lead={editingLead}
          onSubmit={handleUpdateLead}
          onClose={() => setEditingLead(null)}
          industries={stats?.industries || []}
          countries={stats?.countries || []}
          isEditing
        />
      )}

      {viewingLead && (
        <LeadModal
          lead={viewingLead}
          onClose={() => setViewingLead(null)}
          onEdit={() => {
            setEditingLead(viewingLead)
            setViewingLead(null)
          }}
        />
      )}
    </div>
  )
}

export default App
