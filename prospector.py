"""
AI-Powered Business Prospecting System
Discovers, analyzes, and prioritizes business prospects for website development services.
"""

import json
import csv
from datetime import datetime
from pathlib import Path

class LeadProspector:
    def __init__(self, leads_file="leads.json"):
        self.leads_file = Path(leads_file)
        self.leads = []
        self.load_leads()
    
    def load_leads(self):
        """Load leads from JSON file."""
        if self.leads_file.exists():
            with open(self.leads_file, 'r', encoding='utf-8') as f:
                data = json.load(f)
                self.leads = data.get('leads', [])
        return self.leads
    
    def save_leads(self):
        """Save leads to JSON file."""
        data = {
            "leads": self.leads,
            "metadata": {
                "created": datetime.now().strftime("%Y-%m-%d"),
                "total_leads": len(self.leads),
                "industries": list(set(lead.get('industry', '') for lead in self.leads)),
                "regions": list(set(lead.get('country', '') for lead in self.leads))
            }
        }
        with open(self.leads_file, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
    
    def add_lead(self, lead_data):
        """Add a new lead to the database."""
        lead_data['id'] = len(self.leads) + 1
        self.leads.append(lead_data)
        self.save_leads()
        return lead_data
    
    def get_leads_by_industry(self, industry):
        """Filter leads by industry."""
        return [lead for lead in self.leads if lead.get('industry', '').lower() == industry.lower()]
    
    def get_leads_by_country(self, country):
        """Filter leads by country."""
        return [lead for lead in self.leads if lead.get('country', '').lower() == country.lower()]
    
    def get_leads_without_website(self):
        """Get leads that don't have a website."""
        return [lead for lead in self.leads if not lead.get('website') or lead.get('website_status') == 'No website detected']
    
    def export_to_csv(self, filename="leads.csv", leads=None):
        """Export leads to CSV format."""
        if leads is None:
            leads = self.leads
        
        if not leads:
            print("No leads to export.")
            return
        
        fieldnames = ['id', 'business_name', 'industry', 'country', 'city', 
                     'website', 'website_status', 'phone', 'email', 'address', 
                     'notes', 'source']
        
        with open(filename, 'w', newline='', encoding='utf-8') as f:
            writer = csv.DictWriter(f, fieldnames=fieldnames, extrasaction='ignore')
            writer.writeheader()
            writer.writerows(leads)
        
        print(f"Exported {len(leads)} leads to {filename}")
    
    def generate_report(self):
        """Generate a summary report of all leads."""
        report = {
            "total_leads": len(self.leads),
            "by_country": {},
            "by_industry": {},
            "without_website": 0,
            "with_phone": 0
        }
        
        for lead in self.leads:
            country = lead.get('country', 'Unknown')
            industry = lead.get('industry', 'Unknown')
            
            report['by_country'][country] = report['by_country'].get(country, 0) + 1
            report['by_industry'][industry] = report['by_industry'].get(industry, 0) + 1
            
            if not lead.get('website') or 'No website' in lead.get('website_status', ''):
                report['without_website'] += 1
            
            if lead.get('phone'):
                report['with_phone'] += 1
        
        return report
    
    def print_report(self):
        """Print a formatted summary report."""
        report = self.generate_report()
        
        print("\n" + "="*60)
        print("LEAD PROSPECTING REPORT")
        print("="*60)
        print(f"\nTotal Leads: {report['total_leads']}")
        print(f"Leads Without Website: {report['without_website']}")
        print(f"Leads With Phone Number: {report['with_phone']}")
        
        print("\n--- BY COUNTRY ---")
        for country, count in sorted(report['by_country'].items(), key=lambda x: x[1], reverse=True):
            print(f"  {country}: {count}")
        
        print("\n--- BY INDUSTRY ---")
        for industry, count in sorted(report['by_industry'].items(), key=lambda x: x[1], reverse=True):
            print(f"  {industry}: {count}")
        
        print("\n" + "="*60)


def main():
    """Main function to demonstrate the prospector."""
    prospector = LeadProspector()
    
    print("Loading leads database...")
    leads = prospector.load_leads()
    print(f"Loaded {len(leads)} leads.")
    
    prospector.print_report()
    
    print("\n--- TOP PROSPECTS (No Website) ---")
    no_website = prospector.get_leads_without_website()[:10]
    for lead in no_website:
        print(f"  • {lead['business_name']} ({lead['industry']}) - {lead['city']}, {lead['country']}")


if __name__ == "__main__":
    main()
