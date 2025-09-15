"use client"

import React, { useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Network } from "lucide-react"
import type { Ontology, OntologyNode } from "@/app/page"
import type { FilterState } from "@/lib/ontology-utils"
import { getFilteredData, exportSVG } from "@/lib/ontology-utils"
import { OntologyGraph } from "./ontology-graph"
import { OntologyFilters } from "./ontology-filters"
import { OntologyTooltip } from "./ontology-tooltip"
import { OntologyControls } from "./ontology-controls"
import { OntologyLegend } from "./ontology-legend"
import { NodeDetails } from "./node-details"
import * as d3 from "d3"

interface OntologyVisualizationProps {
  ontology: Ontology
}

export function OntologyVisualization({ ontology }: OntologyVisualizationProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [selectedNode, setSelectedNode] = useState<OntologyNode | null>(null)
  const [isSimulationRunning, setIsSimulationRunning] = useState(true)
  const simulationRef = useRef<d3.Simulation<any, any> | null>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const [tooltip, setTooltip] = useState<{
    visible: boolean
    x: number
    y: number
    content: string
    title: string
  }>({
    visible: false,
    x: 0,
    y: 0,
    content: "",
    title: "",
  })

  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState<FilterState>({
    searchText: "",
    nodeTypes: new Set(["concept", "entity", "relationship", "attribute"]),
    showIsolated: true,
    minConnections: 0,
  })

  const handlePlayPause = () => {
    if (!simulationRef.current) return

    if (isSimulationRunning) {
      simulationRef.current.stop()
    } else {
      simulationRef.current.restart()
    }
    setIsSimulationRunning(!isSimulationRunning)
  }

  const handleReset = () => {
    if (!svgRef.current) return

    const svg = d3.select(svgRef.current)
    svg.transition().duration(750).call(d3.zoom<SVGSVGElement, unknown>().transform, d3.zoomIdentity)
    setSelectedNode(null)
  }

  const handleExport = () => {
    exportSVG(svgRef)
  }

  const filteredData = getFilteredData(ontology, filters)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between p-3 bg-card rounded-lg border">
        <div className="flex items-center gap-2">
          <Network className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">{ontology.metadata.title}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span>{filteredData.nodes.length}/{ontology.nodes.length} nodes</span>
          <span>•</span>
          <span>{filteredData.relations.length}/{ontology.relations.length} relations</span>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Interactive Force-Directed Graph</CardTitle>
            <div className="flex items-center gap-2 relative">
              <OntologyFilters
                showFilters={showFilters}
                setShowFilters={setShowFilters}
                filters={filters}
                setFilters={setFilters}
              />
              <OntologyControls
                isSimulationRunning={isSimulationRunning}
                onPlayPause={handlePlayPause}
                onReset={handleReset}
                onExport={handleExport}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div ref={containerRef} className="relative">
            <OntologyGraph
              ontology={ontology}
              filters={filters}
              selectedNode={selectedNode}
              setSelectedNode={setSelectedNode}
              setTooltip={setTooltip}
              containerRef={containerRef}
              simulationRef={simulationRef}
              isSimulationRunning={isSimulationRunning}
            />

            <OntologyTooltip
              visible={tooltip.visible}
              x={tooltip.x}
              y={tooltip.y}
              title={tooltip.title}
              content={tooltip.content}
              containerRef={containerRef}
            />
          </div>

          <div className="mt-4">
            <OntologyLegend />
          </div>
        </CardContent>
      </Card>

      {selectedNode && (
        <NodeDetails selectedNode={selectedNode} ontology={ontology} />
      )}
    </div>
  )
}
