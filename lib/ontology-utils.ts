import type { Ontology, OntologyNode } from "@/app/page"

export interface FilterState {
  searchText: string
  nodeTypes: Set<string>
  showIsolated: boolean
  minConnections: number
}

export const getNodeColor = (type: string) => {
  switch (type) {
    case "concept":
      return "#3b82f6"
    case "entity":
      return "#10b981"
    case "relationship":
      return "#f59e0b"
    case "attribute":
      return "#8b5cf6"
    default:
      return "#6366f1"
  }
}

export const getFilteredData = (ontology: Ontology, filters: FilterState) => {
  let filteredNodes = ontology.nodes.filter((node) => {
    if (!filters.nodeTypes.has(node.type)) {
      return false
    }
    return true
  })

  if (filters.searchText) {
    const searchTerm = filters.searchText.toLowerCase()
    const matchingNodes = new Set<string>()
    
    ontology.nodes.forEach(node => {
      if (node.label.toLowerCase().includes(searchTerm)) {
        matchingNodes.add(node.id)
      }
    })
    
    const expandedNodes = new Set<string>(matchingNodes)
    matchingNodes.forEach(nodeId => {
      ontology.relations.forEach(relation => {
        if (relation.source === nodeId) {
          expandedNodes.add(relation.target)
        }
        if (relation.target === nodeId) {
          expandedNodes.add(relation.source)
        }
      })
    })
    
    filteredNodes = filteredNodes.filter(node => expandedNodes.has(node.id))
  }

  if (filters.minConnections > 0) {
    filteredNodes = filteredNodes.filter((node) => {
      const connections = ontology.relations.filter((r) => r.source === node.id || r.target === node.id).length
      return connections >= filters.minConnections
    })
  }

  const filteredNodeIds = new Set(filteredNodes.map((n) => n.id))
  const filteredRelations = ontology.relations.filter(
    (relation) => filteredNodeIds.has(relation.source) && filteredNodeIds.has(relation.target),
  )

  if (!filters.showIsolated) {
    const connectedNodeIds = new Set()
    filteredRelations.forEach((r) => {
      connectedNodeIds.add(r.source)
      connectedNodeIds.add(r.target)
    })
    filteredNodes = filteredNodes.filter((node) => connectedNodeIds.has(node.id))
  }

  return { nodes: filteredNodes, relations: filteredRelations }
}

export const exportSVG = (svgRef: React.RefObject<SVGSVGElement>) => {
  if (!svgRef.current) return
  const svgData = new XMLSerializer().serializeToString(svgRef.current)
  const blob = new Blob([svgData], { type: "image/svg+xml" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = "ontology-force-graph.svg"
  link.click()
  URL.revokeObjectURL(url)
}

export const getActiveFilterCount = (filters: FilterState) => {
  return (
    (filters.searchText ? 1 : 0) +
    (filters.nodeTypes.size !== 4 ? 1 : 0) +
    (filters.minConnections > 0 ? 1 : 0) +
    (filters.showIsolated ? 0 : 1)
  )
}
