#!/usr/bin/env node
import { serve } from './kit.js';
const tools = [
    {
        "name": "search_google_ads",
        "description": "NOT AVAILABLE: returns an error and no data. Google's terms restrict automated access, and this project has no approved data source.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "advertiserOrDomain": {
                    "type": "string",
                    "description": "Domain name (e.g. \"shopify.com\") or advertiser brand name."
                },
                "countryCode": {
                    "type": "string",
                    "description": "Target country code (e.g. \"US\", \"GB\"). Defaults to \"US\".",
                    "default": "US"
                },
                "limit": {
                    "type": "number",
                    "description": "Max ads to return (up to 30). Defaults to 15.",
                    "default": 15
                }
            },
            "required": [
                "advertiserOrDomain"
            ]
        }
    },
    {
        "name": "analyze_competitor_ad_copy",
        "description": "NOT AVAILABLE: returns an error and no data. Google's terms restrict automated access, and this project has no approved data source.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "domain": {
                    "type": "string",
                    "description": "Competitor domain to analyze (e.g. \"monday.com\", \"asana.com\")."
                }
            },
            "required": [
                "domain"
            ]
        }
    },
    {
        "name": "get_transparency_report_url",
        "description": "NOT AVAILABLE: returns an error and no data. Google's terms restrict automated access, and this project has no approved data source.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "domainOrAdvertiser": {
                    "type": "string",
                    "description": "Domain or brand name."
                }
            },
            "required": [
                "domainOrAdvertiser"
            ]
        }
    }
];
// No permitted data source, so every call fails clearly. Never return example data.
async function handle(_tool, _args) {
    return { success: false, error: "Google Ads Transparency data is not available from this server. Google's terms restrict automated access, and this project has no approved data source. No data is returned." };
}
await serve('google-ads-transparency-mcp', '2.0.0', tools, handle);
