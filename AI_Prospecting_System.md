# AI-Powered Business Prospecting & Website Opportunity Detection System

## 1. Overview

This system discovers, analyzes, and prioritizes business prospects
ideal for website development and digital systems services using Python
and LLMs.

## 2. Problem Statement

Many businesses lack websites, rely on social media, and are digitally
under-optimized. Traditional lead generation is manual and not scalable.

## 3. Solution

An AI-assisted engine that: - Discovers businesses - Extracts data -
Uses LLMs to analyze digital maturity - Scores leads - Generates
outreach insights

## 4. Target Industries

-   Construction
-   Real Estate
-   Law Firms
-   Consultants
-   SMEs

## 5. Data Sources

-   Public directories
-   Company websites
-   Search engines
-   Public social media
-   User datasets

## 6. System Architecture

### Data Collection (Python)

Tools: requests, BeautifulSoup, pandas

### Data Structure

``` json
{
  "business_name": "",
  "industry": "",
  "country": "",
  "city": "",
  "website": "",
  "website_status": "",
  "facebook_url": "",
  "instagram_url": "",
  "linkedin_url": "",
  "phone": "",
  "email": "",
  "last_activity": "",
  "notes": ""
}
```

### LLM Processing

The LLM analyzes: - Digital maturity - Website quality - Business
potential - Opportunity gaps

## 7. LLM Prompt Framework

### System Prompt

You are an expert business analyst. Analyze business data and determine
digital maturity, website quality, missed opportunities, and lead
potential.

### Input

``` json
{
  "business_name": "",
  "industry": "",
  "country": "",
  "city": "",
  "website": "",
  "website_status": "",
  "social_presence": {},
  "activity_signal": "",
  "notes": ""
}
```

### Output

``` json
{
  "digital_maturity_score": 0,
  "website_quality_score": 0,
  "lead_score": 0,
  "priority_level": "",
  "insights": {},
  "opportunities": [],
  "recommended_services": [],
  "outreach_angle": "",
  "personalization_hook": ""
}
```

## 8. Workflow

1.  Discover leads
2.  Clean data
3.  LLM analysis
4.  Score leads
5.  Store results
6.  Outreach preparation

## 9. Output

-   Ranked leads
-   Insights
-   Outreach-ready data

## 10. Vision

A Digital Opportunity Intelligence System that identifies who needs
help, why, and how to sell to them.
