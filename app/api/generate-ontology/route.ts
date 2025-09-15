import { type NextRequest, NextResponse } from "next/server"
import { generateObject } from "ai"
import { groq } from "@ai-sdk/groq"
import { z } from "zod"
import { containsUrl, extractUrls } from "@/lib/url-utils"

const OntologySchema = z.object({
  nodes: z.array(
    z.object({
      id: z.string(),
      label: z.string(),
      type: z.enum(["concept", "entity", "relationship", "attribute"]),
      description: z.string().optional(),
    }),
  ),
  relations: z.array(
    z.object({
      id: z.string(),
      source: z.string(),
      target: z.string(),
      type: z.string(),
      label: z.string().optional(),
    }),
  ),
  metadata: z.object({
    title: z.string(),
    description: z.string(),
    generatedAt: z.string(),
  }),
})

async function scrapeWebContent(text: string): Promise<{ content: string; sources?: Array<{ url: string; title?: string }> }> {
  const urls = extractUrls(text)
  
  if (urls.length === 0) {
    return { content: text }
  }

  const apiKey = process.env.FIRECRAWL_API_KEY
  if (!apiKey) {
    throw new Error("Firecrawl API key not configured")
  }

  const scrapedContents: Array<{ url: string; content: string; title?: string }> = []

  for (const url of urls) {
    try {
      const response = await fetch('https://api.firecrawl.dev/v2/scrape', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          url,
          onlyMainContent: true,
          maxAge: 172800000,
          parsers: ["pdf"],
          formats: ["markdown"]
        })
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()

      if (data.success && data.data?.markdown) {
        scrapedContents.push({
          url,
          content: data.data.markdown,
          title: data.data.metadata?.title || url
        })
      } else {
        scrapedContents.push({
          url,
          content: `Content from ${url} could not be retrieved.`,
          title: url
        })
      }
    } catch (error) {
      console.error(`Failed to scrape ${url}:`, error)
      scrapedContents.push({
        url,
        content: `Content from ${url} could not be retrieved.`,
        title: url
      })
    }
  }

  const combinedContent = scrapedContents.map(item => 
    `# ${item.title}\nSource URL: ${item.url}\n\n${item.content}`
  ).join('\n\n---\n\n')

  return {
    content: combinedContent,
    sources: scrapedContents.map(item => ({ url: item.url, title: item.title }))
  }
}

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json()

    if (!text || typeof text !== "string") {
      return NextResponse.json({ error: "Text is required" }, { status: 400 })
    }

    let contentToAnalyze = text
    let sources: Array<{ url: string; title?: string }> | undefined

    if (containsUrl(text)) {
      try {
        const scrapedData = await scrapeWebContent(text)
        contentToAnalyze = scrapedData.content
        sources = scrapedData.sources
      } catch (error) {
        console.error("Error scraping web content:", error)
        return NextResponse.json({ error: "Failed to scrape web content" }, { status: 500 })
      }
    }

    const { object: ontology } = await generateObject({
      model: groq("openai/gpt-oss-120b"),
      schema: OntologySchema,
      prompt: `
        Analyze the following text and extract an ontology with concepts, entities, relationships, and attributes.
        
        Guidelines:
        - Identify key concepts (abstract ideas, theories, principles)
        - Extract entities (concrete objects, people, places, organizations)
        - Find relationships (connections between concepts/entities)
        - Determine attributes (properties, characteristics)
        - Create meaningful connections between nodes
        - Generate unique IDs for each node and relation
        - Provide clear, concise labels
        - Add descriptions where helpful
        
        Text to analyze:
        "${contentToAnalyze}"
        
        Create a comprehensive ontology that captures the main knowledge structure of this text.
      `,
    })

    ontology.metadata.generatedAt = new Date().toISOString()

    return NextResponse.json({ 
      ontology,
      sources: sources || undefined
    })
  } catch (error) {
    console.error("Error generating ontology:", error)
    return NextResponse.json({ error: "Failed to generate ontology" }, { status: 500 })
  }
}
