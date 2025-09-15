"use client"

import { Brain, Github, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

function InfoDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Info className="h-4 w-4" />
          <span className="sr-only">What is an ontology?</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            What is an Ontology?
          </DialogTitle>
          <DialogDescription asChild>
            <div className="space-y-4 text-sm text-left">
              <p>
                Think of an <strong>ontology</strong> like a smart map of knowledge that shows how different ideas connect to each other.
              </p>
              
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium text-foreground mb-1">🔍 What it shows:</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li><strong>Concepts:</strong> Main ideas or topics</li>
                    <li><strong>Entities:</strong> Specific things, people, or places</li>
                    <li><strong>Relationships:</strong> How things connect</li>
                    <li><strong>Attributes:</strong> Properties or characteristics</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium text-foreground mb-1">💡 Example:</h4>
                  <p className="text-muted-foreground">
                    If you input text about "dogs and cats", the ontology might show:
                  </p>
                  <ul className="list-disc list-inside mt-1 text-muted-foreground">
                    <li>Dogs and cats are both "pets"</li>
                    <li>They have attributes like "fur color"</li>
                    <li>They relate to "owners" through "ownership"</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium text-foreground mb-1">🚀 Why it's useful:</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li>Visualize complex information</li>
                    <li>Discover hidden connections</li>
                    <li>Organize knowledge clearly</li>
                    <li>Share understanding with others</li>
                  </ul>
                </div>
              </div>

              <p className="text-xs text-muted-foreground border-t pt-3">
                Just paste any text or website URL above to see the magic happen!
              </p>
            </div>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}

export function Header() {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Brain className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="font-semibold text-lg">Text to Ontology</h1>
              <p className="text-xs text-muted-foreground">AI-Powered Knowledge Extraction</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <InfoDialog />
            <Button variant="ghost" size="sm" className="gap-2" asChild>
              <a href="https://github.com/camilocbarrera/text-to-ontology" target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" />
                <span className="hidden sm:inline">View Source</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
