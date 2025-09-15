import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getNodeColor } from "@/lib/ontology-utils"
import type { Ontology, OntologyNode } from "@/app/page"

interface NodeDetailsProps {
  selectedNode: OntologyNode
  ontology: Ontology
}

export function NodeDetails({ selectedNode, ontology }: NodeDetailsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full" style={{ backgroundColor: getNodeColor(selectedNode.type) }} />
          {selectedNode.label}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div>
            <span className="text-sm font-medium">Type: </span>
            <Badge variant="outline">{selectedNode.type}</Badge>
          </div>
          {selectedNode.description && (
            <div>
              <span className="text-sm font-medium">Description: </span>
              <p className="text-sm text-muted-foreground">{selectedNode.description}</p>
            </div>
          )}
          <div>
            <span className="text-sm font-medium">Connected to: </span>
            <div className="flex flex-wrap gap-1 mt-1">
              {ontology.relations
                .filter((r) => r.source === selectedNode.id || r.target === selectedNode.id)
                .map((relation) => {
                  const connectedNodeId = relation.source === selectedNode.id ? relation.target : relation.source
                  const connectedNode = ontology.nodes.find((n) => n.id === connectedNodeId)
                  return connectedNode ? (
                    <Badge key={relation.id} variant="secondary" className="text-xs">
                      {connectedNode.label}
                    </Badge>
                  ) : null
                })}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
