import React from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Filter, X } from "lucide-react"
import { getNodeColor, type FilterState, getActiveFilterCount } from "@/lib/ontology-utils"

interface OntologyFiltersProps {
  showFilters: boolean
  setShowFilters: (show: boolean) => void
  filters: FilterState
  setFilters: (filters: FilterState) => void
}

export function OntologyFilters({ showFilters, setShowFilters, filters, setFilters }: OntologyFiltersProps) {
  const activeFilterCount = getActiveFilterCount(filters)

  const handleNodeTypeToggle = (type: string, checked: boolean) => {
    const newTypes = new Set(filters.nodeTypes)
    if (checked) {
      newTypes.add(type)
    } else {
      newTypes.delete(type)
    }
    setFilters({ ...filters, nodeTypes: newTypes })
  }

  const clearFilters = () => {
    setFilters({
      searchText: "",
      nodeTypes: new Set(["concept", "entity", "relationship", "attribute"]),
      showIsolated: true,
      minConnections: 0,
    })
  }

  return (
    <div className="relative">
      <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)} className="gap-2">
        <Filter className="h-4 w-4" />
        {activeFilterCount > 0 && <Badge variant="secondary" className="px-1 text-[10px]">{activeFilterCount}</Badge>}
      </Button>

      {showFilters && (
        <div className="absolute right-0 top-10 z-50 w-[320px] rounded-md border bg-popover text-popover-foreground shadow-md p-3 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Filter className="h-4 w-4" /> Filters
            </div>
            <div className="flex items-center gap-2">
              {activeFilterCount > 0 && (
                <Badge variant="secondary" className="px-1 text-[10px]">{activeFilterCount} active</Badge>
              )}
              <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => setShowFilters(false)}>
                <X className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            <div className="space-y-1">
              <Label htmlFor="search" className="text-xs">Search Nodes</Label>
              <Input
                id="search"
                placeholder="Search by node label..."
                value={filters.searchText}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilters({ ...filters, searchText: e.target.value })}
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs">Node Types</Label>
              <div className="grid grid-cols-2 gap-2">
                {["concept", "entity", "relationship", "attribute"].map((type) => (
                  <div key={type} className="flex items-center space-x-2">
                    <Checkbox
                      id={type}
                      checked={filters.nodeTypes.has(type)}
                      onCheckedChange={(checked: boolean | 'indeterminate') => handleNodeTypeToggle(type, checked as boolean)}
                    />
                    <Label htmlFor={type} className="flex items-center gap-2 cursor-pointer text-xs">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: getNodeColor(type) }} />
                      <span className="capitalize">{type}</span>
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 items-center">
              <Label htmlFor="minConnections" className="text-xs">Min connections</Label>
              <Input
                id="minConnections"
                type="number"
                min="0"
                value={filters.minConnections}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilters({ ...filters, minConnections: Number.parseInt(e.target.value) || 0 })}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="showIsolated"
                checked={filters.showIsolated}
                onCheckedChange={(checked: boolean | 'indeterminate') => setFilters({ ...filters, showIsolated: checked as boolean })}
              />
              <Label htmlFor="showIsolated" className="cursor-pointer text-xs">
                Show isolated nodes
              </Label>
            </div>

            <div className="flex justify-between pt-1">
              <Button variant="outline" size="sm" onClick={clearFilters}>Clear All</Button>
              <Button size="sm" onClick={() => setShowFilters(false)}>Done</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
