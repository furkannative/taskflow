"use client"

import { Badge } from "@/components/ui/badge"
import { Bot, User, DollarSign, MoreHorizontal, Clock, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface Task {
  id: string
  title: string
  description: string
  project: string
  assignee: {
    type: "ai" | "human"
    name: string
    avatar: string
  }
  aiRatio: number
  humanRatio: number
  cost: number
  priority: "low" | "medium" | "high"
  labels?: string[]
  subtasks: Array<{
    id: string
    title: string
    assignedTo: "ai" | "human"
    completed: boolean
  }>
}

export function TaskCard({ task }: { task: Task }) {
  const completedSubtasks = task.subtasks.filter((st) => st.completed).length
  const priorityColors = {
    low: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    medium: "bg-warning/10 text-warning border-warning/20",
    high: "bg-error/10 text-error border-error/20",
  }

  const labelColors: Record<string, string> = {
    security: "bg-red-500/10 text-red-600 border-red-500/20",
    backend: "bg-purple-500/10 text-purple-600 border-purple-500/20",
    frontend: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    design: "bg-pink-500/10 text-pink-600 border-pink-500/20",
    ux: "bg-indigo-500/10 text-indigo-600 border-indigo-500/20",
    content: "bg-green-500/10 text-green-600 border-green-500/20",
    "ai-generated": "bg-primary/10 text-primary border-primary/20",
    analytics: "bg-orange-500/10 text-orange-600 border-orange-500/20",
    reporting: "bg-teal-500/10 text-teal-600 border-teal-500/20",
    "code-review": "bg-violet-500/10 text-violet-600 border-violet-500/20",
    performance: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    automation: "bg-cyan-500/10 text-cyan-600 border-cyan-500/20",
    "customer-support": "bg-lime-500/10 text-lime-600 border-lime-500/20",
    database: "bg-fuchsia-500/10 text-fuchsia-600 border-fuchsia-500/20",
    optimization: "bg-rose-500/10 text-rose-600 border-rose-500/20",
  }

  return (
    <Link href={`/tasks/${task.id}`}>
      <div className="group cursor-pointer rounded-lg border border-border bg-surface p-4 transition-all hover:border-primary hover:shadow-md">
        <div className="mb-3 flex items-start justify-between">
          <Badge variant="secondary" className={`border ${priorityColors[task.priority]}`}>
            {task.priority}
          </Badge>
          <Button variant="ghost" size="sm" className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>

        <h4 className="mb-2 font-semibold leading-tight">{task.title}</h4>
        <p className="mb-3 text-sm text-muted-foreground line-clamp-2">{task.description}</p>

        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-border bg-surface-secondary px-2 py-1 text-xs font-medium">
            {task.project}
          </span>
          {task.labels &&
            task.labels.slice(0, 2).map((label) => (
              <Badge
                key={label}
                variant="secondary"
                className={`border text-xs ${labelColors[label] || "bg-gray-500/10 text-gray-600 border-gray-500/20"}`}
              >
                {label}
              </Badge>
            ))}
          {task.labels && task.labels.length > 2 && (
            <Badge variant="secondary" className="text-xs">
              +{task.labels.length - 2}
            </Badge>
          )}
        </div>

        <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="h-3 w-3" />
          <span>
            {completedSubtasks}/{task.subtasks.length} subtasks
          </span>
          {task.aiRatio > 80 && (
            <>
              <span>•</span>
              <Zap className="h-3 w-3 text-primary" />
              <span className="text-primary">AI-Powered</span>
            </>
          )}
        </div>

        {/* AI vs Human Ratio */}
        <div className="mb-3">
          <div className="mb-2 flex items-center justify-between text-xs">
            <div className="flex items-center gap-1">
              <Bot className="h-3 w-3 text-primary" />
              <span className="font-medium">AI {task.aiRatio}%</span>
            </div>
            <div className="flex items-center gap-1">
              <User className="h-3 w-3 text-accent" />
              <span className="font-medium">Human {task.humanRatio}%</span>
            </div>
          </div>
          <div className="flex h-2 overflow-hidden rounded-full bg-surface-secondary">
            <div className="bg-primary" style={{ width: `${task.aiRatio}%` }} />
            <div className="bg-accent" style={{ width: `${task.humanRatio}%` }} />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border pt-3">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
              {task.assignee.type === "ai" ? (
                <Bot className="h-3 w-3 text-primary" />
              ) : (
                <User className="h-3 w-3 text-accent" />
              )}
            </div>
            <span className="text-xs font-medium">{task.assignee.name}</span>
          </div>
          <div className="flex items-center gap-1 text-xs font-semibold">
            <DollarSign className="h-3 w-3" />
            {task.cost}
          </div>
        </div>
      </div>
    </Link>
  )
}
