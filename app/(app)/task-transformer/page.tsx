"use client"

import { useState } from "react"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Sparkles, User, Bot, Plus, Download, Upload, TrendingUp, Clock, DollarSign, Zap } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function TaskTransformerPage() {
  const [taskDescription, setTaskDescription] = useState("")
  const [isTransforming, setIsTransforming] = useState(false)
  const [transformedTask, setTransformedTask] = useState<any>(null)

  const handleTransform = () => {
    setIsTransforming(true)
    // Simulate AI transformation
    setTimeout(() => {
      setTransformedTask({
        title: "Build User Authentication System",
        humanTasks: [
          { id: 1, title: "Design authentication flow and user experience", effort: 30 },
          { id: 2, title: "Review security requirements and compliance", effort: 15 },
          { id: 3, title: "Test authentication flows manually", effort: 20 },
        ],
        aiTasks: [
          { id: 1, title: "Generate authentication API endpoints", effort: 10 },
          { id: 2, title: "Create database schema for users", effort: 5 },
          { id: 3, title: "Generate JWT token handling code", effort: 8 },
          { id: 4, title: "Write unit tests for auth functions", effort: 12 },
        ],
        aiPercentage: 35,
        humanPercentage: 65,
        estimatedCost: 450,
        estimatedTime: "3 days",
        costSavings: 280,
      })
      setIsTransforming(false)
    }, 2000)
  }

  return (
    <div className="flex flex-col">
      <PageHeader
        title="Task Transformer"
        description="Transform tasks with AI assistance - automatically break down work into human and AI subtasks"
        actions={
          <div className="flex gap-2">
            <Button variant="outline" className="bg-transparent">
              <Upload className="mr-2 h-4 w-4" />
              Import from Linear
            </Button>
            <Button variant="outline" className="bg-transparent">
              <Upload className="mr-2 h-4 w-4" />
              Import from Jira
            </Button>
          </div>
        }
      />

      <div className="flex-1 p-8">
        <Tabs defaultValue="create" className="space-y-6">
          <TabsList className="bg-surface">
            <TabsTrigger value="create">Create New Task</TabsTrigger>
            <TabsTrigger value="transform">Transform Existing</TabsTrigger>
            <TabsTrigger value="history">Transformation History</TabsTrigger>
          </TabsList>

          <TabsContent value="create" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Input Section */}
              <div className="space-y-6">
                <Card className="rounded-xl border border-border bg-surface p-6">
                  <div className="mb-6">
                    <h3 className="mb-2 text-lg font-semibold">Task Details</h3>
                    <p className="text-sm text-muted-foreground">
                      Describe your task and let AI break it down into human and AI subtasks
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="task-title">Task Title</Label>
                      <Input id="task-title" placeholder="e.g., Build User Authentication System" className="mt-2" />
                    </div>

                    <div>
                      <Label htmlFor="task-description">Task Description</Label>
                      <Textarea
                        id="task-description"
                        placeholder="Describe what needs to be done in detail..."
                        value={taskDescription}
                        onChange={(e) => setTaskDescription(e.target.value)}
                        className="mt-2 min-h-[200px]"
                      />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <Label htmlFor="project">Project</Label>
                        <Select>
                          <SelectTrigger id="project" className="mt-2">
                            <SelectValue placeholder="Select project" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="project1">E-commerce Platform</SelectItem>
                            <SelectItem value="project2">Mobile App Redesign</SelectItem>
                            <SelectItem value="project3">API Integration</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="priority">Priority</Label>
                        <Select>
                          <SelectTrigger id="priority" className="mt-2">
                            <SelectValue placeholder="Select priority" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="high">High</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="low">Low</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <Button
                      onClick={handleTransform}
                      disabled={isTransforming || !taskDescription}
                      className="w-full bg-primary text-white hover:bg-primary-hover"
                    >
                      {isTransforming ? (
                        <>
                          <Sparkles className="mr-2 h-4 w-4 animate-pulse" />
                          Transforming...
                        </>
                      ) : (
                        <>
                          <Sparkles className="mr-2 h-4 w-4" />
                          Transform with AI
                        </>
                      )}
                    </Button>
                  </div>
                </Card>
              </div>

              {/* Output Section */}
              <div className="space-y-6">
                {transformedTask ? (
                  <>
                    {/* Stats Overview */}
                    <div className="grid gap-4 md:grid-cols-2">
                      <Card className="rounded-xl border border-border bg-surface p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">AI Contribution</p>
                            <p className="mt-1 text-2xl font-bold text-primary">{transformedTask.aiPercentage}%</p>
                          </div>
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <Bot className="h-5 w-5 text-primary" />
                          </div>
                        </div>
                      </Card>

                      <Card className="rounded-xl border border-border bg-surface p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">Human Work</p>
                            <p className="mt-1 text-2xl font-bold text-accent">{transformedTask.humanPercentage}%</p>
                          </div>
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                            <User className="h-5 w-5 text-accent" />
                          </div>
                        </div>
                      </Card>
                    </div>

                    {/* Cost & Time Estimates */}
                    <Card className="rounded-xl border border-border bg-surface p-6">
                      <h3 className="mb-4 font-semibold">Estimates</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <DollarSign className="h-4 w-4" />
                            <span>Estimated Cost</span>
                          </div>
                          <span className="font-semibold">${transformedTask.estimatedCost}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>Estimated Time</span>
                          </div>
                          <span className="font-semibold">{transformedTask.estimatedTime}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-sm text-success">
                            <TrendingUp className="h-4 w-4" />
                            <span>Cost Savings</span>
                          </div>
                          <span className="font-semibold text-success">${transformedTask.costSavings}</span>
                        </div>
                      </div>
                    </Card>

                    {/* Subtasks Breakdown */}
                    <Card className="rounded-xl border border-border bg-surface p-6">
                      <div className="mb-4 flex items-center justify-between">
                        <h3 className="font-semibold">Subtasks Breakdown</h3>
                        <Button size="sm" variant="outline" className="bg-transparent">
                          <Download className="mr-2 h-4 w-4" />
                          Export
                        </Button>
                      </div>

                      <div className="space-y-4">
                        {/* Human Tasks */}
                        <div>
                          <div className="mb-3 flex items-center gap-2">
                            <User className="h-4 w-4 text-accent" />
                            <span className="text-sm font-medium">Human Tasks</span>
                            <Badge variant="secondary" className="bg-accent/10 text-accent">
                              {transformedTask.humanTasks.length}
                            </Badge>
                          </div>
                          <div className="space-y-2">
                            {transformedTask.humanTasks.map((task: any) => (
                              <div
                                key={task.id}
                                className="flex items-center justify-between rounded-lg border border-border bg-background p-3"
                              >
                                <span className="text-sm">{task.title}</span>
                                <Badge variant="secondary" className="bg-surface-secondary">
                                  {task.effort}% effort
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* AI Tasks */}
                        <div>
                          <div className="mb-3 flex items-center gap-2">
                            <Bot className="h-4 w-4 text-primary" />
                            <span className="text-sm font-medium">AI Tasks</span>
                            <Badge variant="secondary" className="bg-primary/10 text-primary">
                              {transformedTask.aiTasks.length}
                            </Badge>
                          </div>
                          <div className="space-y-2">
                            {transformedTask.aiTasks.map((task: any) => (
                              <div
                                key={task.id}
                                className="flex items-center justify-between rounded-lg border border-border bg-background p-3"
                              >
                                <span className="text-sm">{task.title}</span>
                                <Badge variant="secondary" className="bg-surface-secondary">
                                  {task.effort}% effort
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 flex gap-2">
                        <Button className="flex-1 bg-primary text-white hover:bg-primary-hover">
                          <Plus className="mr-2 h-4 w-4" />
                          Create Task
                        </Button>
                        <Button variant="outline" className="flex-1 bg-transparent">
                          Adjust Breakdown
                        </Button>
                      </div>
                    </Card>
                  </>
                ) : (
                  <Card className="flex h-full min-h-[400px] items-center justify-center rounded-xl border border-dashed border-border bg-surface p-12">
                    <div className="text-center">
                      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                        <Sparkles className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="mb-2 text-lg font-semibold">AI-Powered Task Breakdown</h3>
                      <p className="text-sm text-muted-foreground">
                        Enter your task details and click Transform to see the AI-generated breakdown
                      </p>
                    </div>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="transform" className="space-y-6">
            <Card className="rounded-xl border border-border bg-surface p-6">
              <div className="mb-6">
                <h3 className="mb-2 text-lg font-semibold">Transform Existing Tasks</h3>
                <p className="text-sm text-muted-foreground">
                  Select past tasks to analyze and reorganize with AI vs Human breakdown
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="select-project">Select Project</Label>
                  <Select>
                    <SelectTrigger id="select-project" className="mt-2">
                      <SelectValue placeholder="Choose a project to transform" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="project1">E-commerce Platform</SelectItem>
                      <SelectItem value="project2">Mobile App Redesign</SelectItem>
                      <SelectItem value="project3">API Integration</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button className="w-full bg-primary text-white hover:bg-primary-hover">
                  <Zap className="mr-2 h-4 w-4" />
                  Analyze & Transform Project
                </Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <Card className="rounded-xl border border-border bg-surface p-6">
              <div className="mb-6">
                <h3 className="mb-2 text-lg font-semibold">Transformation History</h3>
                <p className="text-sm text-muted-foreground">View all your transformed tasks and their breakdowns</p>
              </div>

              <div className="flex h-64 items-center justify-center rounded-lg border border-dashed border-border">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">No transformation history yet</p>
                  <p className="mt-1 text-xs text-muted-foreground">Start transforming tasks to see them here</p>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
