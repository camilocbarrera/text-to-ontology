interface TooltipProps {
  visible: boolean
  x: number
  y: number
  title: string
  content: string
  containerRef: React.RefObject<HTMLDivElement>
}

export function OntologyTooltip({ visible, x, y, title, content, containerRef }: TooltipProps) {
  if (!visible) return null

  return (
    <div
      className="absolute z-50 max-w-sm p-4 text-sm bg-popover border border-border rounded-lg shadow-lg pointer-events-none transition-opacity duration-200"
      style={{
        left: `${Math.max(8, Math.min(x, (containerRef.current?.clientWidth ?? 0) - 320))}px`,
        top: `${Math.max(8, Math.min(y, (containerRef.current?.clientHeight ?? 0) - 120))}px`,
      }}
    >
      <div className="font-bold text-foreground text-base mb-2 leading-tight break-words">
        {title}
      </div>
      <div className="text-muted-foreground whitespace-pre-line text-xs leading-relaxed">
        {content}
      </div>
    </div>
  )
}
