"use client"

export function CostBreakdownChart() {
  const data = [
    { name: "AI Agents", cost: 4200, percentage: 34, color: "#6b46ff" },
    { name: "Human Resources", cost: 8250, percentage: 66, color: "#00d9b8" },
  ]

  const maxCost = Math.max(...data.map((d) => d.cost))

  return (
    <div className="space-y-6 py-4">
      {data.map((item) => (
        <div key={item.name} className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">{item.name}</span>
            <span className="font-semibold">${item.cost.toLocaleString()}</span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${(item.cost / maxCost) * 100}%`,
                backgroundColor: item.color,
              }}
            />
          </div>
          <div className="text-xs text-muted-foreground">{item.percentage}% of total cost</div>
        </div>
      ))}
      <div className="mt-6 rounded-lg bg-muted p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Total Monthly Cost</span>
          <span className="text-xl font-bold">${(4200 + 8250).toLocaleString()}</span>
        </div>
      </div>
    </div>
  )
}
