"use client"

import { Bot, User, DollarSign, Clock, Zap } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const tasks = [
  {
    id: "1",
    title: "Implement user authentication",
    project: "Auth System",
    status: "Backlog",
    assignee: { type: "human", name: "Sarah Chen" },
    aiRatio: 30,
    humanRatio: 70,
    cost: 450,
    priority: "high",
    subtasks: { total: 3, completed: 0 },
  },
  {
    id: "2",
    title: "Generate marketing copy",
    project: "Marketing",
    status: "Backlog",
    assignee: { type: "ai", name: "GPT-4 Agent" },
    aiRatio: 95,
    humanRatio: 5,
    cost: 15,
    priority: "medium",
    subtasks: { total: 2, completed: 0 },
  },
  {
    id: "3",
    title: "Design dashboard UI",
    project: "Dashboard",
    status: "In Progress",
    assignee: { type: "human", name: "Mike Johnson" },
    aiRatio: 25,
    humanRatio: 75,
    cost: 380,
    priority: "high",
    subtasks: { total: 3, completed: 2 },
  },
  {
    id: "4",
    title: "Data analysis report",
    project: "Analytics",
    status: "In Progress",
    assignee: { type: "ai", name: "Claude Agent" },
    aiRatio: 85,
    humanRatio: 15,
    cost: 25,
    priority: "medium",
    subtasks: { total: 3, completed: 1 },
  },
  {
    id: "5",
    title: "Code review: API endpoints",
    project: "Backend",
    status: "Review",
    assignee: { type: "human", name: "Alex Kim" },
    aiRatio: 40,
    humanRatio: 60,
    cost: 280,
    priority: "high",
    subtasks: { total: 3, completed: 2 },
  },
  {
    id: "6",
    title: "Customer support automation",
    project: "Support",
    status: "Done",
    assignee: { type: "ai", name: "Support Bot" },
    aiRatio: 90,
    humanRatio: 10,
    cost: 12,
    priority: "low",
    subtasks: { total: 3, completed: 3 },
  },
  {
    id: "7",
    title: "Database optimization",
    project: "Backend",
    status: "Done",
    assignee: { type: "human", name: "Sarah Chen" },
    aiRatio: 35,
    humanRatio: 65,
    cost: 320,
    priority: "medium",
    subtasks: { total: 3, completed: 3 },
  },
]

const priorityColors = {
  high: "bg-red-100 text-red-700 border-red-200",
  medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
  low: "bg-green-100 text-green-700 border-green-200",
}

const statusColors = {
  Backlog: "bg-gray-100 text-gray-700 border-gray-200",
  "In Progress": "bg-blue-100 text-blue-700 border-blue-200",
  Review: "bg-purple-100 text-purple-700 border-purple-200",
  Done: "bg-green-100 text-green-700 border-green-200",
}

export function TaskListView() {
  return (
    <div className="rounded-lg border border-border bg-card">
      {/* Header */}
      <div className="grid grid-cols-12 gap-4 border-b border-border bg-muted/50 px-6 py-3 text-sm font-medium text-muted-foreground">
        <div className="col-span-3">Task</div>
        <div className="col-span-2">Project</div>
        <div className="col-span-1">Status</div>
        <div className="col-span-2">Assignee</div>
        <div className="col-span-2">AI/Human Ratio</div>
        <div className="col-span-1">Cost</div>
        <div className="col-span-1">Priority</div>
      </div>

      {/* Rows */}
      <div className="divide-y divide-border">
        {tasks.map((task) => (
          <Link
            key={task.id}
            href={`/tasks/${task.id}`}
            className="grid grid-cols-12 gap-4 px-6 py-4 transition-colors hover:bg-muted/50"
          >
            <div className="col-span-3">
              <div className="font-medium">{task.title}</div>
              <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                {task.subtasks.completed}/{task.subtasks.total} subtasks
                {task.aiRatio > 80 && (
                  <>
                    <span>•</span>
                    <Zap className="h-3 w-3 text-primary" />
                    <span className="text-primary">AI-Powered</span>
                  </>
                )}
              </div>
            </div>

            <div className="col-span-2 flex items-center">
              <span className="text-sm text-muted-foreground">{task.project}</span>
            </div>

            <div className="col-span-1 flex items-center">
              <Badge variant="secondary" className={statusColors[task.status as keyof typeof statusColors]}>
                {task.status}
              </Badge>
            </div>

            <div className="col-span-2 flex items-center gap-2">
              {task.assignee.type === "ai" ? (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                  <Bot className="h-4 w-4 text-primary" />
                </div>
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10">
                  <User className="h-4 w-4 text-accent" />
                </div>
              )}
              <span className="text-sm">{task.assignee.name}</span>
            </div>

            <div className="col-span-2 flex items-center gap-3">
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-primary">AI {task.aiRatio}%</span>
                  <span className="text-accent">Human {task.humanRatio}%</span>
                </div>
                <div className="flex h-2 overflow-hidden rounded-full bg-muted">
                  <div className="bg-primary" style={{ width: `${task.aiRatio}%` }} />
                  <div className="bg-accent" style={{ width: `${task.humanRatio}%` }} />
                </div>
              </div>
            </div>

            <div className="col-span-1 flex items-center">
              <div className="flex items-center gap-1 text-sm font-medium">
                <DollarSign className="h-3 w-3 text-muted-foreground" />
                {task.cost}
              </div>
            </div>

            <div className="col-span-1 flex items-center">
              <Badge variant="outline" className={priorityColors[task.priority as keyof typeof priorityColors]}>
                {task.priority}
              </Badge>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
