"use client"

import { useState } from "react"
import { TextInput } from "@/components/text-input"
import { OntologyVisualization } from "@/components/ontology-visualization"
import { Header } from "@/components/header"
import { LoadingState } from "@/components/loading-state"

export interface OntologyNode {
  id: string
  label: string
  type: "concept" | "entity" | "relationship" | "attribute"
  description?: string
  x?: number
  y?: number
}

export interface OntologyRelation {
  id: string
  source: string
  target: string
  type: string
  label?: string
}

export interface Ontology {
  nodes: OntologyNode[]
  relations: OntologyRelation[]
  metadata: {
    title: string
    description: string
    generatedAt: string
  }
}

export interface Source {
  url: string
  title?: string
}

const DEFAULT_ONTOLOGY: Ontology = {
  nodes: [
    {
      id: "pets",
      label: "Pets",
      type: "concept",
      description: "Domesticated animals kept for companionship"
    },
    {
      id: "dogs",
      label: "Dogs",
      type: "entity",
      description: "Loyal four-legged companions"
    },
    {
      id: "cats",
      label: "Cats",
      type: "entity", 
      description: "Independent feline companions"
    },
    {
      id: "owners",
      label: "Pet Owners",
      type: "entity",
      description: "People who care for pets"
    },
    {
      id: "fur-color",
      label: "Fur Color",
      type: "attribute",
      description: "The color of an animal's coat"
    },
    {
      id: "size",
      label: "Size",
      type: "attribute",
      description: "Physical dimensions of the animal"
    },
    {
      id: "loyalty",
      label: "Loyalty",
      type: "attribute",
      description: "Level of devotion to owner"
    },
    {
      id: "independence",
      label: "Independence", 
      type: "attribute",
      description: "Ability to be self-sufficient"
    }
  ],
  relations: [
    {
      id: "dogs-pets",
      source: "dogs",
      target: "pets", 
      type: "is-a",
      label: "is a type of"
    },
    {
      id: "cats-pets",
      source: "cats",
      target: "pets",
      type: "is-a", 
      label: "is a type of"
    },
    {
      id: "owners-dogs",
      source: "owners",
      target: "dogs",
      type: "owns",
      label: "owns"
    },
    {
      id: "owners-cats", 
      source: "owners",
      target: "cats",
      type: "owns",
      label: "owns"
    },
    {
      id: "dogs-fur-color",
      source: "dogs",
      target: "fur-color",
      type: "has-attribute",
      label: "has"
    },
    {
      id: "cats-fur-color",
      source: "cats", 
      target: "fur-color",
      type: "has-attribute",
      label: "has"
    },
    {
      id: "dogs-size",
      source: "dogs",
      target: "size",
      type: "has-attribute", 
      label: "has"
    },
    {
      id: "cats-size",
      source: "cats",
      target: "size",
      type: "has-attribute",
      label: "has"
    },
    {
      id: "dogs-loyalty",
      source: "dogs",
      target: "loyalty",
      type: "has-attribute",
      label: "exhibits"
    },
    {
      id: "cats-independence",
      source: "cats",
      target: "independence", 
      type: "has-attribute",
      label: "exhibits"
    }
  ],
  metadata: {
    title: "Dogs and Cats Ontology",
    description: "A sample ontology showing the relationship between dogs, cats, and their characteristics",
    generatedAt: new Date().toISOString()
  }
}

export default function HomePage() {
  const [ontology, setOntology] = useState<Ontology | null>(DEFAULT_ONTOLOGY)
  const [sources, setSources] = useState<Source[] | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleTextSubmit = async (text: string) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/generate-ontology", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      })

      if (!response.ok) {
        throw new Error("Failed to generate ontology")
      }

      const result = await response.json()
      setOntology(result.ontology)
      setSources(result.sources || null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const handleClear = () => {
    setOntology(null)
    setSources(null)
    setError(null)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Compact Hero */}
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-semibold text-balance">Transform Text into Dynamic Ontologies</h1>
            <p className="text-sm text-muted-foreground text-pretty max-w-2xl mx-auto">
              Extract concepts, entities, and relationships to create interactive graphs. Try the example below or input your own text!
            </p>
          </div>

          {/* 20 / 80 Split */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Left: Text Panel (20%) */}
            <div className="lg:col-span-1 space-y-4 lg:sticky lg:top-6 lg:self-start lg:max-h-[calc(100vh-4rem)]">
              <div className="lg:overflow-y-auto lg:max-h-full space-y-4">
                <TextInput onSubmit={handleTextSubmit} isLoading={isLoading} onClear={handleClear} />

                {/* Error State under input */}
                {error && (
                  <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                    <p className="text-destructive text-xs">{error}</p>
                  </div>
                )}

                {/* Sources State */}
                {sources && sources.length > 0 && (
                  <div className="bg-muted/50 border border-border rounded-lg p-3 space-y-2">
                    <p className="text-xs font-medium text-muted-foreground">Scraped Sources:</p>
                    {sources.map((source, index) => (
                      <div key={index} className="text-xs">
                        <a 
                          href={source.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-primary hover:underline block truncate"
                          title={source.url}
                        >
                          {source.title || source.url}
                        </a>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right: Graph Panel (80%) */}
            <div className="lg:col-span-4">
              {isLoading && <LoadingState />}

              {!isLoading && ontology && <OntologyVisualization ontology={ontology} />}

              {!isLoading && !ontology && (
                <div className="h-[70vh] rounded-lg border border-border bg-card/50 flex items-center justify-center">
                  <p className="text-sm text-muted-foreground">Enter some text to generate your ontology graph.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
