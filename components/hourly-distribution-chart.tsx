"use client"

export function HourlyDistributionChart() {
  const data = [
    { hour: "00:00", ai: 2, human: 1 },
    { hour: "03:00", ai: 5, human: 0 },
    { hour: "06:00", ai: 12, human: 3 },
    { hour: "09:00", ai: 28, human: 15 },
    { hour: "12:00", ai: 35, human: 22 },
    { hour: "15:00", ai: 32, human: 18 },
    { hour: "18:00", ai: 18, human: 12 },
    { hour: "21:00", ai: 8, human: 5 },
  ]

  const maxValue = Math.max(...data.flatMap((d) => [d.ai, d.human]))
  const chartHeight = 200

  const createPath = (values: number[]) => {
    const points = values.map((value, index) => {
      const x = (index / (values.length - 1)) * 100
      const y = chartHeight - (value / maxValue) * chartHeight
      return `${x},${y}`
    })
    return `M ${points.join(" L ")}`
  }

  const aiValues = data.map((d) => d.ai)
  const humanValues = data.map((d) => d.human)

  return (
    <div className="space-y-4">
      <svg width="100%" height={chartHeight} viewBox={`0 0 100 ${chartHeight}`} preserveAspectRatio="none">
        {/* AI line */}
        <path d={createPath(aiValues)} fill="none" stroke="#6b46ff" strokeWidth="0.5" />
        {/* Human line */}
        <path d={createPath(humanValues)} fill="none" stroke="#00d9b8" strokeWidth="0.5" />
      </svg>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        {data.map((d, i) => (
          <span key={i}>{d.hour}</span>
        ))}
      </div>
    </div>
  )
}
