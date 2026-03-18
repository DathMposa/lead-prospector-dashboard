import { X, Globe, Phone, Mail, MapPin, Building2, Pencil, Copy, ExternalLink } from 'lucide-react'

function LeadModal({ lead, onClose, onEdit }) {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
  }

  const InfoRow = ({ icon: Icon, label, value, copyable, isLink }) => {
    if (!value) return null
    return (
      <div className="flex items-start gap-3 py-2">
        <div className="bg-slate-100 p-2 rounded-lg">
          <Icon className="w-4 h-4 text-slate-500" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-slate-500 uppercase tracking-wider">{label}</p>
          <div className="flex items-center gap-2 mt-0.5">
            {isLink ? (
              <a
                href={value.startsWith('http') ? value : `https://${value}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline flex items-center gap-1"
              >
                {value}
                <ExternalLink className="w-3 h-3" />
              </a>
            ) : (
              <p className="text-slate-900 font-medium">{value}</p>
            )}
            {copyable && (
              <button
                onClick={() => copyToClipboard(value)}
                className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded transition-colors"
                title="Copy"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">Lead Details</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={onEdit}
              className="flex items-center gap-1.5 px-3 py-1.5 text-amber-600 bg-amber-50 rounded-lg hover:bg-amber-100 transition-colors text-sm font-medium"
            >
              <Pencil className="w-4 h-4" />
              Edit
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-4 overflow-y-auto max-h-[calc(90vh-80px)]">
          <div className="mb-4">
            <h3 className="text-xl font-bold text-slate-900">{lead.business_name}</h3>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 mt-2">
              {lead.industry}
            </span>
          </div>

          <div className="space-y-1 divide-y divide-slate-100">
            <InfoRow icon={MapPin} label="Location" value={`${lead.city ? lead.city + ', ' : ''}${lead.country}`} />
            <InfoRow icon={MapPin} label="Address" value={lead.address} copyable />
            <InfoRow icon={Globe} label="Website" value={lead.website} isLink copyable />
            <InfoRow icon={Phone} label="Phone" value={lead.phone} copyable />
            <InfoRow icon={Mail} label="Email" value={lead.email} copyable />
          </div>

          {(lead.facebook_url || lead.instagram_url || lead.linkedin_url) && (
            <div className="mt-4 pt-4 border-t border-slate-200">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Social Media</p>
              <div className="flex flex-wrap gap-2">
                {lead.facebook_url && (
                  <a
                    href={lead.facebook_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm hover:bg-blue-100 transition-colors"
                  >
                    Facebook
                  </a>
                )}
                {lead.instagram_url && (
                  <a
                    href={lead.instagram_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-pink-50 text-pink-600 rounded-lg text-sm hover:bg-pink-100 transition-colors"
                  >
                    Instagram
                  </a>
                )}
                {lead.linkedin_url && (
                  <a
                    href={lead.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-sky-50 text-sky-600 rounded-lg text-sm hover:bg-sky-100 transition-colors"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          )}

          <div className="mt-4 pt-4 border-t border-slate-200">
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Website Status</p>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium ${
              lead.website && !lead.website_status?.includes('No website')
                ? 'bg-blue-100 text-blue-700'
                : 'bg-emerald-100 text-emerald-700'
            }`}>
              <Globe className="w-4 h-4" />
              {lead.website_status || 'No website detected'}
            </span>
          </div>

          {lead.notes && (
            <div className="mt-4 pt-4 border-t border-slate-200">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Notes</p>
              <p className="text-slate-700 bg-slate-50 p-3 rounded-lg text-sm">{lead.notes}</p>
            </div>
          )}

          {lead.source && (
            <div className="mt-4 pt-4 border-t border-slate-200">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Source</p>
              <p className="text-slate-600 text-sm">{lead.source}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default LeadModal
