import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Bot, User, DollarSign, Calendar, Clock, TrendingUp, MoreHorizontal } from "lucide-react"
import { TaskCard } from "@/components/task-card"

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  // Mock data
  const project = {
    id: params.id,
    name: "Auth System",
    description:
      "Complete authentication and authorization system with OAuth support, email/password login, password reset, and email verification. Includes role-based access control and session management.",
    status: "in-progress",
    progress: 65,
    totalTasks: 12,
    completedTasks: 8,
    aiRatio: 35,
    humanRatio: 65,
    totalCost: 2450,
    estimatedCost: 3000,
    totalHours: 120,
    spentHours: 78,
    team: [
      { name: "Sarah Chen", type: "human", role: "Lead Developer", tasksCompleted: 5 },
      { name: "GPT-4 Agent", type: "ai", role: "Code Generator", tasksCompleted: 3 },
    ],
    startDate: "2025-09-15",
    dueDate: "2025-10-15",
    createdBy: "John Doe",
  }

  const tasks = [
    {
      id: "1",
      title: "Implement user authentication",
      description: "Add OAuth and email/password login",
      project: "Auth System",
      assignee: { type: "human", name: "Sarah Chen", avatar: "" },
      aiRatio: 30,
      humanRatio: 70,
      cost: 450,
      priority: "high",
      subtasks: [
        { id: "1-1", title: "Design login UI", assignedTo: "human", completed: true },
        { id: "1-2", title: "Setup OAuth providers", assignedTo: "ai", completed: false },
      ],
    },
    {
      id: "2",
      title: "Password reset functionality",
      description: "Email-based password reset flow",
      project: "Auth System",
      assignee: { type: "ai", name: "GPT-4 Agent", avatar: "" },
      aiRatio: 85,
      humanRatio: 15,
      cost: 120,
      priority: "medium",
      subtasks: [
        { id: "2-1", title: "Generate reset emails", assignedTo: "ai", completed: true },
        { id: "2-2", title: "Test reset flow", assignedTo: "human", completed: false },
      ],
    },
  ]

  return (
    <div className="flex flex-col">
      <PageHeader
        title={project.name}
        description={project.description}
        actions={
          <div className="flex items-center gap-3">
            <Button variant="outline" className="bg-transparent">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
            <Button className="bg-primary text-white hover:bg-primary-hover">Edit Project</Button>
          </div>
        }
      />

      <div className="flex-1 p-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-6 lg:col-span-2">
            {/* Stats Overview */}
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-border bg-surface p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-muted-foreground">Total Tasks</div>
                    <div className="mt-1 text-3xl font-bold">{project.totalTasks}</div>
                    <div className="mt-1 text-xs text-success">{project.completedTasks} completed</div>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-surface p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-muted-foreground">Total Cost</div>
                    <div className="mt-1 text-3xl font-bold">${project.totalCost}</div>
                    <div className="mt-1 text-xs text-success">${project.estimatedCost - project.totalCost} saved</div>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <DollarSign className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-surface p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-muted-foreground">Time Spent</div>
                    <div className="mt-1 text-3xl font-bold">{project.spentHours}h</div>
                    <div className="mt-1 text-xs text-muted-foreground">of {project.totalHours}h</div>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </div>
            </div>

            {/* Progress */}
            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="mb-4 text-lg font-semibold">Project Progress</h3>
              <div className="space-y-4">
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Overall Completion</span>
                    <span className="text-2xl font-bold">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-3" />
                </div>
              </div>
            </div>

            {/* AI vs Human Distribution */}
            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="mb-4 text-lg font-semibold">Work Distribution</h3>
              <div className="space-y-4">
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bot className="h-5 w-5 text-primary" />
                      <span className="font-medium">AI Tasks</span>
                    </div>
                    <span className="text-2xl font-bold text-primary">{project.aiRatio}%</span>
                  </div>
                  <Progress value={project.aiRatio} className="h-3" />
                  <div className="mt-2 text-sm text-muted-foreground">
                    ${Math.round(project.totalCost * (project.aiRatio / 100))} cost
                  </div>
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <User className="h-5 w-5 text-accent" />
                      <span className="font-medium">Human Tasks</span>
                    </div>
                    <span className="text-2xl font-bold text-accent">{project.humanRatio}%</span>
                  </div>
                  <Progress value={project.humanRatio} className="h-3 bg-accent/20" />
                  <div className="mt-2 text-sm text-muted-foreground">
                    ${Math.round(project.totalCost * (project.humanRatio / 100))} cost
                  </div>
                </div>
              </div>
            </div>

            {/* Tasks */}
            <div className="rounded-xl border border-border bg-surface p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold">Tasks</h3>
                <Button size="sm" className="bg-primary text-white hover:bg-primary-hover">
                  Add Task
                </Button>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {tasks.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Status */}
            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="mb-4 text-lg font-semibold">Project Details</h3>
              <div className="space-y-4">
                <div>
                  <div className="mb-2 text-sm text-muted-foreground">Status</div>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {project.status}
                  </Badge>
                </div>
                <div>
                  <div className="mb-2 text-sm text-muted-foreground">Created by</div>
                  <div className="font-medium">{project.createdBy}</div>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="mb-4 text-lg font-semibold">Timeline</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="text-sm text-muted-foreground">Start Date</div>
                    <div className="font-medium">{project.startDate}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="text-sm text-muted-foreground">Due Date</div>
                    <div className="font-medium">{project.dueDate}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Team */}
            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="mb-4 text-lg font-semibold">Team Members</h3>
              <div className="space-y-3">
                {project.team.map((member, index) => (
                  <div key={index} className="flex items-center gap-3 rounded-lg border border-border p-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      {member.type === "ai" ? (
                        <Bot className="h-5 w-5 text-primary" />
                      ) : (
                        <User className="h-5 w-5 text-accent" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{member.name}</div>
                      <div className="text-xs text-muted-foreground">{member.role}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold">{member.tasksCompleted}</div>
                      <div className="text-xs text-muted-foreground">tasks</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
