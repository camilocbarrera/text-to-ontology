This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Features

- **Text to Ontology Generation**: Transform any text into visual knowledge graphs
- **Web Scraping Integration**: Automatically scrape website content when URLs are detected
- **Interactive Visualization**: Explore ontologies with D3.js-powered interactive graphs
- **AI-Powered Analysis**: Uses Groq AI to identify concepts, entities, and relationships

## Environment Setup

Create a `.env.local` file in the root directory and add:

```bash
# Required: Firecrawl API key for web scraping
FIRECRAWL_API_KEY=your_firecrawl_api_key_here

# Required: Groq API key for AI generation  
GROQ_API_KEY=your_groq_api_key_here
```

Get your API keys:
- [Firecrawl API Key](https://firecrawl.dev)
- [Groq API Key](https://console.groq.com)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## How to Use

1. **Text Input**: Paste any text into the input area and click generate
2. **Web Scraping**: Include URLs in your text - they will be automatically detected and scraped
3. **View Results**: Explore the generated ontology in the interactive visualization
4. **Source Tracking**: When URLs are scraped, you'll see the sources listed in the sidebar

### Web Scraping Features

The system automatically detects URLs in your input and:
- Scrapes the main content using Firecrawl
- Converts HTML to markdown for better AI processing  
- Combines multiple URLs into a single analysis
- Shows source URLs with clickable links
- Handles PDF parsing when available

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

<!-- more-from-cristian-correa -->
## More from Cristian Correa

- [Croma](https://usecroma.com): Government data API for Claude, ChatGPT and REST
- [DAG Sketch](https://www.dag-sketch.com): Design Apache Airflow DAGs from YAML
- [Trii CLI](https://github.com/camilocbarrera/trii-cli): Manage a Trii investment account from the terminal or as an MCP server
- [Croma Agent](https://github.com/camilocbarrera/croma-claude): Spanish legal chat that queries Colombian court records
- [Qwen Multiple Angles](https://qwen-angles.vercel.app): 3D camera control for AI image generation
- [molt](https://github.com/camilocbarrera/skill-molt): Audit a Mac for compromise, then shed what is dead on it
- [Not Grammarly](https://www.not-grammarly.com): A poor man's Grammarly
- [md to pdf](https://mdtopdf.xyz): Markdown to PDF in the browser

Built by [Cristian Correa](https://cris.fast).
<!-- /more-from-cristian-correa -->
