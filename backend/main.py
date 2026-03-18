"""
FastAPI Backend for Lead Prospector Dashboard
"""

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from typing import Optional, List
import json
import csv
import io
from pathlib import Path
from datetime import datetime

app = FastAPI(title="Lead Prospector API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

LEADS_FILE = Path(__file__).parent.parent / "leads.json"


class Lead(BaseModel):
    id: Optional[int] = None
    business_name: str
    industry: str
    country: str
    city: Optional[str] = ""
    website: Optional[str] = ""
    website_status: Optional[str] = ""
    facebook_url: Optional[str] = ""
    instagram_url: Optional[str] = ""
    linkedin_url: Optional[str] = ""
    phone: Optional[str] = ""
    email: Optional[str] = ""
    address: Optional[str] = ""
    notes: Optional[str] = ""
    source: Optional[str] = ""


class BulkDeleteRequest(BaseModel):
    ids: List[int]


def load_leads():
    if LEADS_FILE.exists():
        with open(LEADS_FILE, 'r', encoding='utf-8') as f:
            data = json.load(f)
            return data.get('leads', [])
    return []


def save_leads(leads):
    data = {
        "leads": leads,
        "metadata": {
            "updated": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "total_leads": len(leads)
        }
    }
    with open(LEADS_FILE, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)


@app.get("/api/leads")
def get_leads(
    industry: Optional[str] = Query(None),
    country: Optional[str] = Query(None),
    website_status: Optional[str] = Query(None),
    search: Optional[str] = Query(None)
):
    leads = load_leads()
    
    if industry:
        leads = [l for l in leads if l.get('industry', '').lower() == industry.lower()]
    
    if country:
        leads = [l for l in leads if l.get('country', '').lower() == country.lower()]
    
    if website_status:
        if website_status == "no_website":
            leads = [l for l in leads if not l.get('website') or 'No website' in l.get('website_status', '')]
        elif website_status == "has_website":
            leads = [l for l in leads if l.get('website') and 'No website' not in l.get('website_status', '')]
    
    if search:
        search_lower = search.lower()
        leads = [l for l in leads if search_lower in l.get('business_name', '').lower()]
    
    return {"leads": leads, "total": len(leads)}


@app.get("/api/leads/{lead_id}")
def get_lead(lead_id: int):
    leads = load_leads()
    for lead in leads:
        if lead.get('id') == lead_id:
            return lead
    raise HTTPException(status_code=404, detail="Lead not found")


@app.post("/api/leads")
def create_lead(lead: Lead):
    leads = load_leads()
    new_id = max([l.get('id', 0) for l in leads], default=0) + 1
    lead_dict = lead.model_dump()
    lead_dict['id'] = new_id
    leads.append(lead_dict)
    save_leads(leads)
    return lead_dict


@app.put("/api/leads/{lead_id}")
def update_lead(lead_id: int, lead: Lead):
    leads = load_leads()
    for i, existing in enumerate(leads):
        if existing.get('id') == lead_id:
            lead_dict = lead.model_dump()
            lead_dict['id'] = lead_id
            leads[i] = lead_dict
            save_leads(leads)
            return lead_dict
    raise HTTPException(status_code=404, detail="Lead not found")


@app.delete("/api/leads/{lead_id}")
def delete_lead(lead_id: int):
    leads = load_leads()
    original_len = len(leads)
    leads = [l for l in leads if l.get('id') != lead_id]
    if len(leads) == original_len:
        raise HTTPException(status_code=404, detail="Lead not found")
    save_leads(leads)
    return {"message": "Lead deleted", "id": lead_id}


@app.post("/api/leads/bulk-delete")
def bulk_delete_leads(request: BulkDeleteRequest):
    leads = load_leads()
    ids_to_delete = set(request.ids)
    original_len = len(leads)
    leads = [l for l in leads if l.get('id') not in ids_to_delete]
    deleted_count = original_len - len(leads)
    save_leads(leads)
    return {"message": f"Deleted {deleted_count} leads", "deleted_count": deleted_count}


@app.get("/api/stats")
def get_stats():
    leads = load_leads()
    
    stats = {
        "total_leads": len(leads),
        "without_website": 0,
        "with_phone": 0,
        "by_country": {},
        "by_industry": {},
        "industries": [],
        "countries": []
    }
    
    for lead in leads:
        country = lead.get('country', 'Unknown')
        industry = lead.get('industry', 'Unknown')
        
        stats['by_country'][country] = stats['by_country'].get(country, 0) + 1
        stats['by_industry'][industry] = stats['by_industry'].get(industry, 0) + 1
        
        if not lead.get('website') or 'No website' in lead.get('website_status', ''):
            stats['without_website'] += 1
        
        if lead.get('phone'):
            stats['with_phone'] += 1
    
    stats['industries'] = sorted(stats['by_industry'].keys())
    stats['countries'] = sorted(stats['by_country'].keys())
    
    return stats


@app.get("/api/export")
def export_leads(
    industry: Optional[str] = Query(None),
    country: Optional[str] = Query(None),
    website_status: Optional[str] = Query(None),
    ids: Optional[str] = Query(None)
):
    leads = load_leads()
    
    if ids:
        id_list = [int(i) for i in ids.split(',')]
        leads = [l for l in leads if l.get('id') in id_list]
    else:
        if industry:
            leads = [l for l in leads if l.get('industry', '').lower() == industry.lower()]
        if country:
            leads = [l for l in leads if l.get('country', '').lower() == country.lower()]
        if website_status:
            if website_status == "no_website":
                leads = [l for l in leads if not l.get('website') or 'No website' in l.get('website_status', '')]
            elif website_status == "has_website":
                leads = [l for l in leads if l.get('website') and 'No website' not in l.get('website_status', '')]
    
    output = io.StringIO()
    fieldnames = ['id', 'business_name', 'industry', 'country', 'city', 
                  'website', 'website_status', 'phone', 'email', 'address', 
                  'notes', 'source']
    writer = csv.DictWriter(output, fieldnames=fieldnames, extrasaction='ignore')
    writer.writeheader()
    writer.writerows(leads)
    
    output.seek(0)
    return StreamingResponse(
        iter([output.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=leads_export.csv"}
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
