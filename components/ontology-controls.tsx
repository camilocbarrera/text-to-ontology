import { Button } from "@/components/ui/button"
import { Download, RotateCcw, Play, Pause } from "lucide-react"

interface OntologyControlsProps {
  isSimulationRunning: boolean
  onPlayPause: () => void
  onReset: () => void
  onExport: () => void
}

export function OntologyControls({ isSimulationRunning, onPlayPause, onReset, onExport }: OntologyControlsProps) {
  return (
    <>
      <Button variant="outline" size="sm" onClick={onPlayPause}>
        {isSimulationRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </Button>
      <Button variant="outline" size="sm" onClick={onReset}>
        <RotateCcw className="h-4 w-4" />
      </Button>
      <Button variant="outline" size="sm" onClick={onExport}>
        <Download className="h-4 w-4" />
      </Button>
    </>
  )
}
