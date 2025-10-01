import { Badge } from "@/components/ui/badge"
import { Bot, User } from "lucide-react"

const tasks = [
  {
    id: 1,
    title: "Design new landing page",
    project: "Website Redesign",
    assignee: { type: "human", name: "Sarah Chen" },
    aiRatio: 25,
    status: "in-progress",
    cost: "$120",
  },
  {
    id: 2,
    title: "Generate product descriptions",
    project: "E-commerce",
    assignee: { type: "ai", name: "GPT-4 Agent" },
    aiRatio: 95,
    status: "completed",
    cost: "$8",
  },
  {
    id: 3,
    title: "Code review and refactoring",
    project: "Backend API",
    assignee: { type: "human", name: "Mike Johnson" },
    aiRatio: 40,
    status: "in-progress",
    cost: "$180",
  },
  {
    id: 4,
    title: "Data analysis and reporting",
    project: "Analytics Dashboard",
    assignee: { type: "ai", name: "Claude Agent" },
    aiRatio: 85,
    status: "completed",
    cost: "$12",
  },
  {
    id: 5,
    title: "Customer support responses",
    project: "Support System",
    assignee: { type: "ai", name: "Support Bot" },
    aiRatio: 90,
    status: "in-progress",
    cost: "$5",
  },
]

export function RecentTasks() {
  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div
          key={task.id}
          className="flex items-center gap-4 rounded-lg border border-border p-4 hover:bg-surface-secondary"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            {task.assignee.type === "ai" ? (
              <Bot className="h-5 w-5 text-primary" />
            ) : (
              <User className="h-5 w-5 text-accent" />
            )}
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h4 className="font-medium">{task.title}</h4>
              <Badge
                variant="secondary"
                className={task.status === "completed" ? "bg-success/10 text-success" : "bg-primary/10 text-primary"}
              >
                {task.status}
              </Badge>
            </div>
            <div className="mt-1 flex items-center gap-3 text-sm text-muted-foreground">
              <span>{task.project}</span>
              <span>•</span>
              <span>{task.assignee.name}</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right">
              <div className="text-sm font-medium">AI: {task.aiRatio}%</div>
              <div className="mt-1 h-1.5 w-20 overflow-hidden rounded-full bg-surface-secondary">
                <div className="h-full bg-primary" style={{ width: `${task.aiRatio}%` }} />
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold">{task.cost}</div>
              <div className="text-xs text-muted-foreground">Cost</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
