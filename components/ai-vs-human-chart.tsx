"use client"

export function AIvsHumanChart() {
  const aiPercentage = 64
  const humanPercentage = 36

  return (
    <div className="flex h-[300px] items-center justify-center">
      <div className="relative">
        {/* Outer ring */}
        <svg width="200" height="200" viewBox="0 0 200 200" className="rotate-[-90deg]">
          {/* Background circle */}
          <circle cx="100" cy="100" r="80" fill="none" stroke="#f3f4f6" strokeWidth="20" />
          {/* AI percentage arc */}
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="none"
            stroke="#6b46ff"
            strokeWidth="20"
            strokeDasharray={`${(aiPercentage / 100) * 502.4} 502.4`}
            strokeLinecap="round"
          />
          {/* Human percentage arc */}
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="none"
            stroke="#00d9b8"
            strokeWidth="20"
            strokeDasharray={`${(humanPercentage / 100) * 502.4} 502.4`}
            strokeDashoffset={`-${(aiPercentage / 100) * 502.4}`}
            strokeLinecap="round"
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-4xl font-bold">{aiPercentage}%</div>
          <div className="text-sm text-muted-foreground">AI Tasks</div>
        </div>
      </div>
    </div>
  )
}
