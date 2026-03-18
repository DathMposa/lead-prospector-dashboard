import { useState } from 'react'
import { X } from 'lucide-react'

function AddLeadForm({ lead, onSubmit, onClose, industries, countries, isEditing }) {
  const [formData, setFormData] = useState({
    business_name: lead?.business_name || '',
    industry: lead?.industry || '',
    country: lead?.country || '',
    city: lead?.city || '',
    website: lead?.website || '',
    website_status: lead?.website_status || 'No website detected',
    phone: lead?.phone || '',
    email: lead?.email || '',
    address: lead?.address || '',
    facebook_url: lead?.facebook_url || '',
    instagram_url: lead?.instagram_url || '',
    linkedin_url: lead?.linkedin_url || '',
    notes: lead?.notes || '',
    source: lead?.source || 'Manual Entry'
  })

  const [errors, setErrors] = useState({})

  const validate = () => {
    const newErrors = {}
    if (!formData.business_name.trim()) newErrors.business_name = 'Business name is required'
    if (!formData.industry.trim()) newErrors.industry = 'Industry is required'
    if (!formData.country.trim()) newErrors.country = 'Country is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      onSubmit(formData)
    }
  }

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value })
    if (errors[field]) {
      setErrors({ ...errors, [field]: null })
    }
  }

  const InputField = ({ label, field, type = 'text', required, placeholder }) => (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        value={formData[field]}
        onChange={(e) => handleChange(field, e.target.value)}
        placeholder={placeholder}
        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm ${
          errors[field] ? 'border-red-300 bg-red-50' : 'border-slate-200'
        }`}
      />
      {errors[field] && <p className="text-red-500 text-xs mt-1">{errors[field]}</p>}
    </div>
  )

  const SelectField = ({ label, field, options, required, allowCustom }) => (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {allowCustom ? (
        <input
          type="text"
          list={`${field}-list`}
          value={formData[field]}
          onChange={(e) => handleChange(field, e.target.value)}
          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm ${
            errors[field] ? 'border-red-300 bg-red-50' : 'border-slate-200'
          }`}
        />
      ) : (
        <select
          value={formData[field]}
          onChange={(e) => handleChange(field, e.target.value)}
          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm ${
            errors[field] ? 'border-red-300 bg-red-50' : 'border-slate-200'
          }`}
        >
          <option value="">Select {label}</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      )}
      {allowCustom && (
        <datalist id={`${field}-list`}>
          {options.map((opt) => (
            <option key={opt} value={opt} />
          ))}
        </datalist>
      )}
      {errors[field] && <p className="text-red-500 text-xs mt-1">{errors[field]}</p>}
    </div>
  )

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">
            {isEditing ? 'Edit Lead' : 'Add New Lead'}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <InputField label="Business Name" field="business_name" required placeholder="Enter business name" />
            </div>
            
            <SelectField label="Industry" field="industry" options={industries} required allowCustom />
            <SelectField label="Country" field="country" options={countries} required allowCustom />
            
            <InputField label="City" field="city" placeholder="City name" />
            <InputField label="Address" field="address" placeholder="Full address" />
            
            <InputField label="Website" field="website" placeholder="www.example.com" />
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Website Status</label>
              <select
                value={formData.website_status}
                onChange={(e) => handleChange('website_status', e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              >
                <option value="No website detected">No website detected</option>
                <option value="Has basic website - needs upgrade">Has basic website - needs upgrade</option>
                <option value="Has website - needs review">Has website - needs review</option>
                <option value="Directory listing only">Directory listing only</option>
              </select>
            </div>
            
            <InputField label="Phone" field="phone" placeholder="+1 234 567 8900" />
            <InputField label="Email" field="email" type="email" placeholder="contact@example.com" />
            
            <InputField label="Facebook URL" field="facebook_url" placeholder="https://facebook.com/..." />
            <InputField label="Instagram URL" field="instagram_url" placeholder="https://instagram.com/..." />
            <InputField label="LinkedIn URL" field="linkedin_url" placeholder="https://linkedin.com/..." />
            <InputField label="Source" field="source" placeholder="Where did you find this lead?" />
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => handleChange('notes', e.target.value)}
                rows={3}
                placeholder="Additional notes about this lead..."
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
              />
            </div>
          </div>
        </form>

        <div className="flex items-center justify-end gap-3 p-4 border-t border-slate-200 bg-slate-50">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-slate-600 hover:text-slate-800 hover:bg-slate-200 rounded-lg transition-colors text-sm font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
          >
            {isEditing ? 'Save Changes' : 'Add Lead'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddLeadForm
