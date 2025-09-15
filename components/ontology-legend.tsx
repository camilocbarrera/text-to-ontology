import { getNodeColor } from "@/lib/ontology-utils"

export function OntologyLegend() {
  const nodeTypes = ["concept", "entity", "relationship", "attribute"]

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-4">
        {nodeTypes.map((type) => (
          <div key={type} className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: getNodeColor(type) }} />
            <span className="text-sm capitalize">{type}</span>
          </div>
        ))}
      </div>

      <div className="text-xs text-muted-foreground">
        Hover over nodes for details • Click to select • Drag to move • Scroll to zoom
      </div>
    </div>
  )
}
