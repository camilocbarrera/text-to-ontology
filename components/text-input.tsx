"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, X, FileText } from "lucide-react"

interface TextInputProps {
  onSubmit: (text: string) => void
  isLoading: boolean
  onClear: () => void
}

export function TextInput({ onSubmit, isLoading, onClear }: TextInputProps) {
  const [text, setText] = useState("")

  const handleSubmit = () => {
    if (text.trim()) {
      onSubmit(text.trim())
    }
  }

  const handleClear = () => {
    setText("")
    onClear()
  }

  const exampleTexts = [
    "Dogs and cats are popular pets that bring joy to millions of households. Dogs are known for their loyalty, playfulness, and strong bonds with their owners. They come in various sizes from tiny Chihuahuas to large Great Danes. Cats are independent, graceful creatures that exhibit hunting behaviors and require less maintenance than dogs. Both animals have fur that varies in color and pattern, and both require regular veterinary care, proper nutrition, and affection from their human companions.",
    "Artificial intelligence is transforming healthcare through machine learning algorithms that can diagnose diseases, predict patient outcomes, and personalize treatment plans. Deep learning models analyze medical images, while natural language processing extracts insights from clinical notes.",
    "Climate change affects global ecosystems through rising temperatures, changing precipitation patterns, and extreme weather events. These changes impact biodiversity, agriculture, and human settlements, requiring adaptive strategies and mitigation efforts.",
    "Blockchain technology enables decentralized systems through cryptographic hashing, consensus mechanisms, and distributed ledgers. Smart contracts automate transactions, while tokens represent digital assets in various applications.",
  ]

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Input Text
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Textarea
            placeholder="A 'Dogs and Cats' example is already loaded! Enter your own text, URLs, or try the examples below to generate a new ontology..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="h-[200px] resize-none overflow-y-auto"
            disabled={isLoading}
          />
          <div className="text-xs text-muted-foreground">{text.length} characters</div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button onClick={handleSubmit} disabled={!text.trim() || isLoading} className="gap-2">
            <Sparkles className="h-4 w-4" />
            {isLoading ? "Generating..." : "Generate Ontology"}
          </Button>

          {text && (
            <Button variant="outline" onClick={handleClear} disabled={isLoading} className="gap-2 bg-transparent">
              <X className="h-4 w-4" />
              Clear
            </Button>
          )}
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium">Try these examples:</p>
          <div className="grid gap-2">
            {exampleTexts.map((example, index) => (
              <button
                key={index}
                onClick={() => setText(example)}
                disabled={isLoading}
                className="text-left p-3 text-xs bg-muted/50 hover:bg-muted rounded-lg transition-colors disabled:opacity-50"
              >
                {example.substring(0, 120)}...
              </button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
