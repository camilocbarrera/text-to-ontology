"use client"

import React, { useEffect, useRef } from "react"
import * as d3 from "d3"
import { getNodeColor, getFilteredData, type FilterState } from "@/lib/ontology-utils"
import type { Ontology, OntologyNode } from "@/app/page"

interface D3Node extends OntologyNode {
  x?: number
  y?: number
  fx?: number | null
  fy?: number | null
}

interface D3Link {
  source: string | D3Node
  target: string | D3Node
  id: string
  label?: string
}

interface TooltipState {
  visible: boolean
  x: number
  y: number
  content: string
  title: string
}

interface OntologyGraphProps {
  ontology: Ontology
  filters: FilterState
  selectedNode: OntologyNode | null
  setSelectedNode: (node: OntologyNode | null) => void
  setTooltip: (tooltip: TooltipState) => void
  containerRef: React.RefObject<HTMLDivElement>
  simulationRef: React.MutableRefObject<d3.Simulation<D3Node, D3Link> | null>
  isSimulationRunning: boolean
}

export function OntologyGraph({
  ontology,
  filters,
  selectedNode,
  setSelectedNode,
  setTooltip,
  containerRef,
  simulationRef,
  isSimulationRunning,
}: OntologyGraphProps) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const filteredData = getFilteredData(ontology, filters)
    if (!filteredData.nodes.length || !svgRef.current) return

    d3.select(svgRef.current).selectAll("*").remove()

    const width = 800
    const height = 600
    const svg = d3
      .select(svgRef.current)
      .attr("width", width)
      .attr("height", height)
      .attr("viewBox", [-width / 2, -height / 2, width, height])
      .attr("style", "max-width: 100%; height: auto;")

    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.1, 4])
      .on("zoom", (event: any) => {
        container.attr("transform", event.transform)
      })

    svg.call(zoom)

    const container = svg.append("g")

    const nodes: D3Node[] = filteredData.nodes.map((node) => ({ ...node }))
    const links: D3Link[] = filteredData.relations.map((relation) => ({
      source: relation.source,
      target: relation.target,
      id: relation.id,
      label: relation.label,
    }))

    const simulation = d3
      .forceSimulation<D3Node>(nodes)
      .force(
        "link",
        d3
          .forceLink<D3Node, D3Link>(links)
          .id((d) => d.id)
          .distance(120),
      )
      .force("charge", d3.forceManyBody().strength(-600))
      .force("x", d3.forceX().strength(0.1))
      .force("y", d3.forceY().strength(0.1))
      .force("collision", d3.forceCollide().radius(45))

    simulationRef.current = simulation

    const link = container
      .append("g")
      .attr("class", "links")
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke", "#4a5568")
      .attr("stroke-opacity", 0.8)
      .attr("stroke-width", 2)

    const linkLabelGroup = container
      .append("g")
      .attr("class", "link-labels")
      .selectAll("g")
      .data(links.filter((d) => d.label))
      .join("g")

    linkLabelGroup
      .append("rect")
      .attr("fill", "rgba(0, 0, 0, 0.75)")
      .attr("stroke", "rgba(255, 255, 255, 0.2)")
      .attr("stroke-width", 0.5)
      .attr("rx", 2)
      .attr("ry", 2)

    const linkLabel = linkLabelGroup
      .append("text")
      .attr("text-anchor", "middle")
      .attr("dy", "0.3em")
      .attr("fill", "#ffffff")
      .style("font-size", "7px")
      .style("font-weight", "600")
      .each(function (d: any) {
        const text = d3.select(this as SVGTextElement)
        const label = d.label || ""
        const maxChars = 12
        
        if (label.length <= maxChars) {
          text.text(label)
        } else {
          text.text(label.substring(0, maxChars - 1) + "…")
        }
      })

    linkLabel.each(function(this: SVGTextElement) {
      const textNode = this as SVGTextElement
      const bbox = textNode.getBBox()
      const rect = d3.select(textNode.parentNode as SVGGElement).select("rect")
      const padding = 2
      
      rect
        .attr("x", bbox.x - padding)
        .attr("y", bbox.y - padding/2)
        .attr("width", bbox.width + padding * 2)
        .attr("height", bbox.height + padding)
    })

    const node = container
      .append("g")
      .attr("class", "nodes")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .attr("class", "cursor-pointer")
      .call((d3.drag<SVGGElement, D3Node>().on("start", dragstarted).on("drag", dragged).on("end", dragended)) as any)

    node
      .append("circle")
      .attr("r", 30)
      .attr("fill", (d: any) => getNodeColor(d.type))
      .attr("stroke", "#718096")
      .attr("stroke-width", 2)

    node
      .append("text")
      .attr("text-anchor", "middle")
      .attr("dy", "0.2em")
      .attr("class", "pointer-events-none")
      .attr("fill", "#ffffff")
      .style("font-size", "8px")
      .style("font-weight", "600")
      .style("line-height", "1.1")
      .each(function (d: any) {
        const text = d3.select(this as SVGTextElement)
        const words = d.label.split(/\s+/)
        const maxCharsPerLine = 10
        const maxLines = 4
        const lineHeight = 0.9

        if (d.label.length <= maxCharsPerLine) {
          text.text(d.label)
        } else {
          text.selectAll("tspan").remove()
          
          const lines: string[] = []
          let currentLine = ""
          
          for (const word of words) {
            const testLine = currentLine ? `${currentLine} ${word}` : word
            if (testLine.length <= maxCharsPerLine) {
              currentLine = testLine
            } else {
              if (currentLine) {
                lines.push(currentLine)
                currentLine = word
              } else {
                lines.push(word.substring(0, maxCharsPerLine - 1) + "…")
                currentLine = ""
              }
            }
          }
          if (currentLine) {
            lines.push(currentLine)
          }
          
          const linesToShow = lines.slice(0, maxLines)
          const startY = -(linesToShow.length - 1) * lineHeight * 0.5
          
          linesToShow.forEach((line, i) => {
            const displayLine = i === maxLines - 1 && lines.length > maxLines 
              ? `${line.substring(0, maxCharsPerLine - 1)}…` 
              : line
            
            text
              .append("tspan")
              .attr("x", 0)
              .attr("dy", i === 0 ? `${startY}em` : `${lineHeight}em`)
              .text(displayLine)
          })
        }
      })

    node
      .on("mouseenter", (event: any, d: any) => {
        const container = containerRef.current
        const rect = container?.getBoundingClientRect()
        const px = event.clientX - (rect?.left ?? 0)
        const py = event.clientY - (rect?.top ?? 0)
        const connections = ontology.relations.filter((r) => r.source === d.id || r.target === d.id)
        const connectedNodes = connections.map((r) => {
          const connectedId = r.source === d.id ? r.target : r.source
          const connectedNode = ontology.nodes.find((n) => n.id === connectedId)
          return connectedNode?.label || "Unknown"
        })

        setTooltip({
          visible: true,
          x: px + 6,
          y: py + 6,
          title: d.label,
          content: `Type: ${d.type} • ${connections.length} connections${d.description ? `\n${d.description}` : ""}${connectedNodes.length > 0 ? `\n\nConnected to: ${connectedNodes.slice(0, 5).join(", ")}${connectedNodes.length > 5 ? "..." : ""}` : ""}`,
        })
      })
      .on("mouseleave", () => {
        setTooltip({ visible: false, x: 0, y: 0, content: "", title: "" })
      })

    node.on("click", (event: any, d: any) => {
      event.stopPropagation()
      setSelectedNode(selectedNode?.id === d.id ? null : d)
    })

    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => (d.source as D3Node).x!)
        .attr("y1", (d: any) => (d.source as D3Node).y!)
        .attr("x2", (d: any) => (d.target as D3Node).x!)
        .attr("y2", (d: any) => (d.target as D3Node).y!)

      linkLabelGroup
        .attr("transform", (d: any) => {
          const x = ((d.source as D3Node).x! + (d.target as D3Node).x!) / 2
          const y = ((d.source as D3Node).y! + (d.target as D3Node).y!) / 2
          return `translate(${x}, ${y})`
        })

      node.attr("transform", (d: any) => `translate(${d.x},${d.y})`)
    })

    function dragstarted(event: d3.D3DragEvent<SVGGElement, D3Node, D3Node>, d: D3Node) {
      if (!event.active) simulation.alphaTarget(0.3).restart()
      d.fx = d.x
      d.fy = d.y
    }

    function dragged(event: d3.D3DragEvent<SVGGElement, D3Node, D3Node>, d: D3Node) {
      d.fx = event.x
      d.fy = event.y
    }

    function dragended(event: d3.D3DragEvent<SVGGElement, D3Node, D3Node>, d: D3Node) {
      if (!event.active) simulation.alphaTarget(0)
      d.fx = null
      d.fy = null
    }

    return () => {
      simulation.stop()
    }
  }, [ontology, filters, selectedNode, setSelectedNode, setTooltip, containerRef, simulationRef])

  useEffect(() => {
    if (!svgRef.current) return

    const svg = d3.select(svgRef.current)
    svg
      .selectAll("g.cursor-pointer circle")
      .attr("r", (d: any) => (selectedNode?.id === d.id ? 35 : 30))
      .attr("stroke", (d: any) => (selectedNode?.id === d.id ? "#60a5fa" : "#718096"))
      .attr("stroke-width", (d: any) => (selectedNode?.id === d.id ? 3 : 2))
  }, [selectedNode])

  const handleReset = () => {
    if (!svgRef.current) return
    const svg = d3.select(svgRef.current)
    svg.transition().duration(750).call(d3.zoom<SVGSVGElement, unknown>().transform, d3.zoomIdentity)
  }

  return (
    <div className="relative overflow-hidden rounded-lg border bg-card">
      <svg ref={svgRef} className="w-full h-[70vh] min-h-[480px]" />
    </div>
  )
}
