# google-ads-transparency-mcp

[![smithery badge](https://smithery.ai/badge/google-ads-transparency-mcp)](https://smithery.ai/server/google-ads-transparency-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![MCP](https://img.shields.io/badge/MCP-1.6.0-green.svg)](https://modelcontextprotocol.io/)

Google Ads Transparency Intelligence MCP Server for Claude & Cursor. Spy on competitor Google Search, Display, and YouTube ads. Built for **Claude Desktop**, **Cursor IDE**, **Windsurf**, and **Cline**.

---

## ⚡ Quick Start

### 1. Claude Desktop Setup
Add the following to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "google-ads-transparency-mcp": {
      "command": "npx",
      "args": ["-y", "google-ads-transparency-mcp"]
    }
  }
}
```

### 2. Cursor IDE Setup
Navigate to **Cursor Settings** > **Features** > **MCP Servers** > **Add New MCP Server**:
- **Name**: `google-ads-transparency-mcp`
- **Type**: `command`
- **Command**: `npx -y google-ads-transparency-mcp`

---

## 🛠️ Available MCP Tools

| Tool | Description | Key Parameters |
|---|---|---|
| `search_google_ads` | Search active Google ads running for any domain or advertiser name. | `advertiserOrDomain, countryCode, limit` |
| `analyze_competitor_ad_copy` | Analyze recurring headlines, keywords, and hooks across competitor Google Search ads. | `domain` |
| `get_transparency_report_url` | Generate direct Google Ads Transparency Center lookup URLs. | `domainOrAdvertiser` |


---

## 🚀 Cloud Scaling & Enterprise Usage

Need automated cloud scheduling, bulk processing, or webhook integration?
Use the companion Apify Actor:
👉 **[google-ads-transparency-mcp on Apify](https://apify.com/abzalp/google-ads-transparency-spy)**

---

## 📄 License
MIT © 2026 Abdul-Basit-Zahid
