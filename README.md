# Lead Prospector Dashboard

AI-powered business prospecting and website opportunity detection system with a modern React dashboard.

## Overview

A full-stack application for discovering, managing, and analyzing business prospects for website development services. The system includes:

- **100 Pre-collected Leads** from various industries (Construction, Fitness, Auto Repair, etc.)
- **Interactive Dashboard** with KPIs, charts, and data visualization
- **Advanced Filtering** by industry, country, and website status
- **Bulk Operations** for efficient lead management
- **CRUD Operations** for adding, editing, and deleting leads
- **CSV Export** functionality

## Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Lucide React** - Icons

## Project Structure

```
lead/
├── backend/
│   ├── main.py              # FastAPI REST API
│   └── requirements.txt     # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── App.jsx          # Main application
│   │   ├── components/      # React components
│   │   │   ├── StatsCards.jsx
│   │   │   ├── Charts.jsx
│   │   │   ├── FilterBar.jsx
│   │   │   ├── LeadsTable.jsx
│   │   │   ├── LeadModal.jsx
│   │   │   └── AddLeadForm.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── leads.json               # Lead database (100 prospects)
├── leads.csv                # CSV export
├── prospector.py            # CLI tool for lead management
├── requirements.txt         # Python dependencies
└── README.md
```

## Installation

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install Python dependencies:
```bash
pip install -r requirements.txt
```

3. Start the FastAPI server:
```bash
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install Node dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The dashboard will be available at `http://localhost:5173`

## Features

### Dashboard Overview
- **KPI Cards**: Total leads, leads without website, leads with phone numbers, industry count
- **Charts**: Industry distribution (bar chart), Country distribution (donut chart)

### Lead Management
- **Search**: Filter leads by business name
- **Filters**: Industry, country, website status
- **Sorting**: Click column headers to sort
- **Pagination**: 20 leads per page

### Bulk Actions
- Select multiple leads with checkboxes
- Bulk delete selected leads
- Export selected leads to CSV

### CRUD Operations
- **Add**: Create new leads with detailed form
- **View**: See full lead details in modal
- **Edit**: Update existing lead information
- **Delete**: Remove individual leads

### Export
- Export all leads to CSV
- Export filtered leads
- Export selected leads only

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/leads` | List all leads (with filters) |
| GET | `/api/leads/{id}` | Get single lead |
| POST | `/api/leads` | Create new lead |
| PUT | `/api/leads/{id}` | Update lead |
| DELETE | `/api/leads/{id}` | Delete lead |
| POST | `/api/leads/bulk-delete` | Delete multiple leads |
| GET | `/api/stats` | Get dashboard statistics |
| GET | `/api/export` | Export leads to CSV |

## CLI Tool

Use the `prospector.py` script to manage leads from the command line:

```bash
python prospector.py
```

This will display:
- Total leads count
- Leads without website
- Leads with phone numbers
- Distribution by country and industry
- Top 10 prospects without websites

## Data Schema

Each lead contains:
- Business name, industry, country, city
- Website URL and status
- Contact information (phone, email, address)
- Social media URLs (Facebook, Instagram, LinkedIn)
- Notes and source

## Lead Statistics

Current database contains:
- **100 total leads**
- **92 without websites** (prime prospects!)
- **12 with phone numbers**
- **3 countries**: UK (47), South Africa (45), USA (8)
- **20+ industries**: Fitness (34), Construction (13), Services (10), Auto Repair (8), etc.

## Development

### Build for Production

Frontend:
```bash
cd frontend
npm run build
```

Backend:
```bash
cd backend
uvicorn main:app --host 0.0.0.0 --port 8000
```

## License

MIT

## Author

Built with AI assistance for business prospecting and lead generation.
