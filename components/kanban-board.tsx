"use client"

import { useState } from "react"
import { TaskCard } from "@/components/task-card"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const initialColumns = [
  {
    id: "backlog",
    title: "Backlog",
    tasks: [
      {
        id: "1",
        title: "Implement user authentication",
        description: "Add OAuth and email/password login",
        project: "Auth System",
        assignee: { type: "human" as const, name: "Sarah Chen", avatar: "" },
        aiRatio: 30,
        humanRatio: 70,
        cost: 450,
        priority: "high" as const,
        labels: ["security", "backend"],
        subtasks: [
          { id: "1-1", title: "Design login UI", assignedTo: "human" as const, completed: false },
          { id: "1-2", title: "Setup OAuth providers", assignedTo: "ai" as const, completed: false },
          { id: "1-3", title: "Implement password hashing", assignedTo: "ai" as const, completed: false },
        ],
      },
      {
        id: "2",
        title: "Generate marketing copy",
        description: "Create compelling product descriptions",
        project: "Marketing",
        assignee: { type: "ai" as const, name: "GPT-4 Agent", avatar: "" },
        aiRatio: 95,
        humanRatio: 5,
        cost: 15,
        priority: "medium" as const,
        labels: ["content", "ai-generated"],
        subtasks: [
          { id: "2-1", title: "Generate initial drafts", assignedTo: "ai" as const, completed: false },
          { id: "2-2", title: "Review and edit", assignedTo: "human" as const, completed: false },
        ],
      },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    tasks: [
      {
        id: "3",
        title: "Design dashboard UI",
        description: "Create wireframes and mockups",
        project: "Dashboard",
        assignee: { type: "human" as const, name: "Mike Johnson", avatar: "" },
        aiRatio: 25,
        humanRatio: 75,
        cost: 380,
        priority: "high" as const,
        labels: ["design", "frontend", "ux"],
        subtasks: [
          { id: "3-1", title: "Create wireframes", assignedTo: "human" as const, completed: true },
          { id: "3-2", title: "Generate color palette", assignedTo: "ai" as const, completed: true },
          { id: "3-3", title: "Design components", assignedTo: "human" as const, completed: false },
        ],
      },
      {
        id: "4",
        title: "Data analysis report",
        description: "Analyze user behavior patterns",
        project: "Analytics",
        assignee: { type: "ai" as const, name: "Claude Agent", avatar: "" },
        aiRatio: 85,
        humanRatio: 15,
        cost: 25,
        priority: "medium" as const,
        labels: ["analytics", "reporting"],
        subtasks: [
          { id: "4-1", title: "Collect data", assignedTo: "ai" as const, completed: true },
          { id: "4-2", title: "Generate insights", assignedTo: "ai" as const, completed: false },
          { id: "4-3", title: "Create visualizations", assignedTo: "ai" as const, completed: false },
        ],
      },
    ],
  },
  {
    id: "review",
    title: "Review",
    tasks: [
      {
        id: "5",
        title: "Code review: API endpoints",
        description: "Review and optimize REST API",
        project: "Backend",
        assignee: { type: "human" as const, name: "Alex Kim", avatar: "" },
        aiRatio: 40,
        humanRatio: 60,
        cost: 280,
        priority: "high" as const,
        labels: ["backend", "code-review", "performance"],
        subtasks: [
          { id: "5-1", title: "Automated code analysis", assignedTo: "ai" as const, completed: true },
          { id: "5-2", title: "Manual code review", assignedTo: "human" as const, completed: false },
          { id: "5-3", title: "Performance testing", assignedTo: "ai" as const, completed: true },
        ],
      },
    ],
  },
  {
    id: "done",
    title: "Done",
    tasks: [
      {
        id: "6",
        title: "Customer support automation",
        description: "Implement chatbot for common queries",
        project: "Support",
        assignee: { type: "ai" as const, name: "Support Bot", avatar: "" },
        aiRatio: 90,
        humanRatio: 10,
        cost: 12,
        priority: "low" as const,
        labels: ["automation", "customer-support"],
        subtasks: [
          { id: "6-1", title: "Train chatbot model", assignedTo: "ai" as const, completed: true },
          { id: "6-2", title: "Test responses", assignedTo: "human" as const, completed: true },
          { id: "6-3", title: "Deploy to production", assignedTo: "ai" as const, completed: true },
        ],
      },
      {
        id: "7",
        title: "Database optimization",
        description: "Improve query performance",
        project: "Backend",
        assignee: { type: "human" as const, name: "Sarah Chen", avatar: "" },
        aiRatio: 35,
        humanRatio: 65,
        cost: 320,
        priority: "medium" as const,
        labels: ["database", "optimization", "backend"],
        subtasks: [
          { id: "7-1", title: "Analyze slow queries", assignedTo: "ai" as const, completed: true },
          { id: "7-2", title: "Optimize indexes", assignedTo: "human" as const, completed: true },
          { id: "7-3", title: "Test performance", assignedTo: "ai" as const, completed: true },
        ],
      },
    ],
  },
]

export function KanbanBoard() {
  const [columns] = useState(initialColumns)

  return (
    <div className="flex gap-6">
      {columns.map((column) => (
        <div key={column.id} className="w-80 shrink-0">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold">{column.title}</h3>
              <Badge variant="secondary" className="h-6 rounded-full bg-surface-secondary px-2 text-xs font-medium">
                {column.tasks.length}
              </Badge>
            </div>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          <div className="space-y-3">
            {column.tasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
