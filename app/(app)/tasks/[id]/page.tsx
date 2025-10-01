import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bot, User, DollarSign, Clock, Calendar, MoreHorizontal, MessageSquare, TrendingUp, Zap } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TaskDetailPage({ params }: { params: { id: string } }) {
  // Mock data - in real app, fetch based on params.id
  const task = {
    id: params.id,
    title: "Implement user authentication",
    description:
      "Add comprehensive authentication system with OAuth providers (Google, GitHub) and traditional email/password login. Include password reset functionality and email verification.",
    project: "Auth System",
    status: "in-progress",
    priority: "high",
    assignee: { type: "human", name: "Sarah Chen", avatar: "" },
    aiRatio: 30,
    humanRatio: 70,
    estimatedCost: 450,
    actualCost: 280,
    estimatedHours: 24,
    actualHours: 16,
    createdAt: "2025-09-25",
    dueDate: "2025-10-05",
    subtasks: [
      {
        id: "1-1",
        title: "Design login UI components",
        assignedTo: "human",
        assignee: "Sarah Chen",
        completed: true,
        cost: 120,
        hours: 6,
      },
      {
        id: "1-2",
        title: "Setup OAuth providers configuration",
        assignedTo: "ai",
        assignee: "GPT-4 Agent",
        completed: true,
        cost: 8,
        hours: 1,
      },
      {
        id: "1-3",
        title: "Implement password hashing and security",
        assignedTo: "ai",
        assignee: "Claude Agent",
        completed: false,
        cost: 12,
        hours: 2,
      },
      {
        id: "1-4",
        title: "Create email verification system",
        assignedTo: "human",
        assignee: "Sarah Chen",
        completed: false,
        cost: 140,
        hours: 7,
      },
    ],
    hourlyDistribution: [
      { hour: "09:00", tasks: 2 },
      { hour: "10:00", tasks: 3 },
      { hour: "11:00", tasks: 4 },
      { hour: "14:00", tasks: 3 },
      { hour: "15:00", tasks: 2 },
      { hour: "16:00", tasks: 2 },
    ],
  }

  const completedSubtasks = task.subtasks.filter((st) => st.completed).length
  const progressPercentage = (completedSubtasks / task.subtasks.length) * 100

  const labelColors: Record<string, string> = {
    security: "bg-red-500/10 text-red-600 border-red-500/20",
    backend: "bg-purple-500/10 text-purple-600 border-purple-500/20",
    frontend: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    design: "bg-pink-500/10 text-pink-600 border-pink-500/20",
  }

  const taskLabels = ["security", "backend", "authentication"]

  return (
    <div className="flex flex-col">
      <PageHeader
        title={task.title}
        actions={
          <div className="flex items-center gap-3">
            <Button variant="outline" className="bg-transparent">
              <MessageSquare className="mr-2 h-4 w-4" />
              Comment
            </Button>
            <Button variant="outline" className="bg-transparent">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
            <Button className="bg-primary text-white hover:bg-primary-hover">Edit Task</Button>
          </div>
        }
      />

      <div className="flex-1 p-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-6 lg:col-span-2">
            {/* Task Metadata */}
            <div className="rounded-xl border border-border bg-surface p-6">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                  {task.status}
                </Badge>
                <Badge variant="secondary" className="bg-error/10 text-error border-error/20">
                  {task.priority} priority
                </Badge>
                {taskLabels.map((label) => (
                  <Badge
                    key={label}
                    variant="secondary"
                    className={`border ${labelColors[label] || "bg-gray-500/10 text-gray-600 border-gray-500/20"}`}
                  >
                    {label}
                  </Badge>
                ))}
                {task.aiRatio > 50 && (
                  <Badge variant="secondary" className="border border-primary/20 bg-primary/10 text-primary">
                    <Zap className="mr-1 h-3 w-3" />
                    AI-Powered
                  </Badge>
                )}
              </div>

              {/* Progress Overview */}
              <div className="mb-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium">Overall Progress</span>
                  <span className="text-sm font-semibold">{Math.round(progressPercentage)}%</span>
                </div>
                <Progress value={progressPercentage} className="h-3" />
              </div>

              {/* Cost Savings Indicator */}
              <div className="flex items-center gap-4 rounded-lg bg-success/10 p-4">
                <TrendingUp className="h-5 w-5 text-success" />
                <div>
                  <div className="font-semibold text-success">Under Budget</div>
                  <div className="text-sm text-muted-foreground">
                    Saving ${task.estimatedCost - task.actualCost} compared to estimate
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="mb-3 text-lg font-semibold">Description</h3>
              <p className="text-muted-foreground leading-relaxed">{task.description}</p>
            </div>

            {/* Tabs for better organization */}
            <Tabs defaultValue="subtasks" className="rounded-xl border border-border bg-surface">
              <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent p-0">
                <TabsTrigger
                  value="subtasks"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  Subtasks ({task.subtasks.length})
                </TabsTrigger>
                <TabsTrigger
                  value="activity"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  Activity
                </TabsTrigger>
                <TabsTrigger
                  value="comments"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  Comments
                </TabsTrigger>
              </TabsList>

              <TabsContent value="subtasks" className="p-6">
                <div className="space-y-3">
                  {task.subtasks.map((subtask) => (
                    <div
                      key={subtask.id}
                      className="flex items-center gap-4 rounded-lg border border-border p-4 hover:bg-surface-secondary transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={subtask.completed}
                        className="h-5 w-5 rounded border-border"
                        readOnly
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-medium ${subtask.completed ? "text-muted-foreground line-through" : ""}`}
                          >
                            {subtask.title}
                          </span>
                          <Badge
                            variant="secondary"
                            className={
                              subtask.assignedTo === "ai"
                                ? "bg-primary/10 text-primary border-primary/20"
                                : "bg-accent/10 text-accent border-accent/20"
                            }
                          >
                            {subtask.assignedTo === "ai" ? (
                              <Bot className="mr-1 h-3 w-3" />
                            ) : (
                              <User className="mr-1 h-3 w-3" />
                            )}
                            {subtask.assignee}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{subtask.hours}h</span>
                        </div>
                        <div className="flex items-center gap-1 font-semibold">
                          <DollarSign className="h-4 w-4" />
                          <span>{subtask.cost}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="activity" className="p-6">
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                      <Bot className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">GPT-4 Agent completed subtask</div>
                      <div className="text-xs text-muted-foreground">2 hours ago</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10">
                      <User className="h-4 w-4 text-accent" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">Sarah Chen updated the task</div>
                      <div className="text-xs text-muted-foreground">5 hours ago</div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="comments" className="p-6">
                <div className="text-center text-sm text-muted-foreground py-8">
                  No comments yet. Be the first to comment!
                </div>
              </TabsContent>
            </Tabs>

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
                    <span className="text-2xl font-bold text-primary">{task.aiRatio}%</span>
                  </div>
                  <Progress value={task.aiRatio} className="h-3" />
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <User className="h-5 w-5 text-accent" />
                      <span className="font-medium">Human Tasks</span>
                    </div>
                    <span className="text-2xl font-bold text-accent">{task.humanRatio}%</span>
                  </div>
                  <Progress value={task.humanRatio} className="h-3 bg-accent/20" />
                </div>
              </div>
            </div>

            {/* Cost Breakdown */}
            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="mb-4 text-lg font-semibold">Cost Analysis</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-lg bg-surface-secondary p-4">
                  <div className="text-sm text-muted-foreground">Estimated Cost</div>
                  <div className="mt-1 text-2xl font-bold">${task.estimatedCost}</div>
                </div>
                <div className="rounded-lg bg-surface-secondary p-4">
                  <div className="text-sm text-muted-foreground">Actual Cost</div>
                  <div className="mt-1 text-2xl font-bold text-success">${task.actualCost}</div>
                  <div className="mt-1 text-xs text-success">${task.estimatedCost - task.actualCost} under budget</div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Status & Priority */}
            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="mb-4 text-lg font-semibold">Details</h3>
              <div className="space-y-4">
                <div>
                  <div className="mb-2 text-sm text-muted-foreground">Status</div>
                  <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                    {task.status}
                  </Badge>
                </div>
                <div>
                  <div className="mb-2 text-sm text-muted-foreground">Priority</div>
                  <Badge variant="secondary" className="bg-error/10 text-error border-error/20">
                    {task.priority}
                  </Badge>
                </div>
                <div>
                  <div className="mb-2 text-sm text-muted-foreground">Project</div>
                  <div className="font-medium">{task.project}</div>
                </div>
                <div>
                  <div className="mb-2 text-sm text-muted-foreground">Assignee</div>
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                      {task.assignee.type === "ai" ? (
                        <Bot className="h-4 w-4 text-primary" />
                      ) : (
                        <User className="h-4 w-4 text-accent" />
                      )}
                    </div>
                    <span className="font-medium">{task.assignee.name}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Dates */}
            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="mb-4 text-lg font-semibold">Timeline</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="text-sm text-muted-foreground">Created</div>
                    <div className="font-medium">{task.createdAt}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="text-sm text-muted-foreground">Due Date</div>
                    <div className="font-medium">{task.dueDate}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Time Tracking */}
            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="mb-4 text-lg font-semibold">Time Tracking</h3>
              <div className="space-y-4">
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Estimated</span>
                    <span className="font-medium">{task.estimatedHours}h</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Actual</span>
                    <span className="font-medium text-success">{task.actualHours}h</span>
                  </div>
                </div>
                <Progress value={(task.actualHours / task.estimatedHours) * 100} className="h-2" />
                <div className="text-xs text-success">{task.estimatedHours - task.actualHours}h ahead of schedule</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
