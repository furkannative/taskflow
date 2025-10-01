"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Wand2, User, Bot, Clock, DollarSign, Calendar, CheckCircle2, Loader2, Users, Zap } from "lucide-react"

interface Task {
  id: string
  title: string
  type: "human" | "ai"
  duration: string
  cost: number
  resources: string[]
}

interface GeneratedPlan {
  mainGoal: string
  tasks: Task[]
  totalCost: number
  totalDuration: string
  humanPercentage: number
  aiPercentage: number
  timeline: {
    phase: string
    duration: string
    tasks: string[]
  }[]
}

export default function PromptGeneratorPage() {
  const [prompt, setPrompt] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedPlan, setGeneratedPlan] = useState<GeneratedPlan | null>(null)

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)

    // Simulate AI generation
    setTimeout(() => {
      const mockPlan: GeneratedPlan = {
        mainGoal: prompt,
        tasks: [
          {
            id: "1",
            title: "Set up AI chatbot infrastructure",
            type: "ai",
            duration: "2 hours",
            cost: 50,
            resources: ["GPT-4 API", "Vector Database"],
          },
          {
            id: "2",
            title: "Design chatbot conversation flows",
            type: "human",
            duration: "3 days",
            cost: 1200,
            resources: ["UX Designer", "Product Manager"],
          },
          {
            id: "3",
            title: "Train AI model on support data",
            type: "ai",
            duration: "4 hours",
            cost: 120,
            resources: ["ML Pipeline", "Training Data"],
          },
          {
            id: "4",
            title: "Integrate chatbot with existing systems",
            type: "human",
            duration: "5 days",
            cost: 2500,
            resources: ["Backend Developer", "DevOps Engineer"],
          },
          {
            id: "5",
            title: "Test and optimize responses",
            type: "human",
            duration: "2 days",
            cost: 800,
            resources: ["QA Engineer", "Support Lead"],
          },
          {
            id: "6",
            title: "Monitor and auto-improve chatbot",
            type: "ai",
            duration: "Ongoing",
            cost: 200,
            resources: ["Analytics AI", "Feedback Loop"],
          },
        ],
        totalCost: 4870,
        totalDuration: "10 days",
        humanPercentage: 65,
        aiPercentage: 35,
        timeline: [
          {
            phase: "Setup & Planning",
            duration: "3 days",
            tasks: ["Set up AI chatbot infrastructure", "Design chatbot conversation flows"],
          },
          {
            phase: "Development",
            duration: "5 days",
            tasks: ["Train AI model on support data", "Integrate chatbot with existing systems"],
          },
          {
            phase: "Testing & Launch",
            duration: "2 days",
            tasks: ["Test and optimize responses", "Monitor and auto-improve chatbot"],
          },
        ],
      }

      setGeneratedPlan(mockPlan)
      setIsGenerating(false)
    }, 2000)
  }

  return (
    <div className="flex h-screen flex-col">
      {/* Header */}
      <div className="border-b border-border bg-surface px-8 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Wand2 className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Prompt-to-Plan Generator</h1>
            <p className="text-sm text-muted-foreground">
              Describe your goal and get an instant task plan with resources, costs, and timeline
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto bg-background p-8">
        <div className="mx-auto max-w-7xl space-y-6">
          {/* Input Section */}
          <Card className="p-6">
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium">What problem do you want to solve?</label>
                <Textarea
                  placeholder="Example: Reduce customer support costs by implementing an AI chatbot"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[120px] resize-none"
                />
              </div>
              <Button onClick={handleGenerate} disabled={!prompt.trim() || isGenerating} className="w-full">
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating Plan...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-4 w-4" />
                    Generate Plan
                  </>
                )}
              </Button>
            </div>
          </Card>

          {/* Generated Plan */}
          {generatedPlan && (
            <div className="space-y-6">
              {/* Overview Stats */}
              <div className="grid gap-4 md:grid-cols-4">
                <Card className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <DollarSign className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Cost</p>
                      <p className="text-xl font-bold">${generatedPlan.totalCost}</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Duration</p>
                      <p className="text-xl font-bold">{generatedPlan.totalDuration}</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                      <User className="h-5 w-5 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Human Work</p>
                      <p className="text-xl font-bold">{generatedPlan.humanPercentage}%</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10">
                      <Bot className="h-5 w-5 text-purple-500" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">AI Work</p>
                      <p className="text-xl font-bold">{generatedPlan.aiPercentage}%</p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Task Breakdown */}
              <Card className="p-6">
                <h2 className="mb-4 text-lg font-semibold">Task Breakdown</h2>
                <div className="space-y-3">
                  {generatedPlan.tasks.map((task) => (
                    <div
                      key={task.id}
                      className="flex items-start gap-4 rounded-lg border border-border p-4 transition-colors hover:bg-surface-secondary"
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                          task.type === "human" ? "bg-blue-500/10" : "bg-purple-500/10"
                        }`}
                      >
                        {task.type === "human" ? (
                          <User className="h-5 w-5 text-blue-500" />
                        ) : (
                          <Bot className="h-5 w-5 text-purple-500" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="mb-2 flex items-start justify-between">
                          <div>
                            <h3 className="font-medium">{task.title}</h3>
                            <div className="mt-1 flex flex-wrap gap-2">
                              <Badge variant={task.type === "human" ? "default" : "secondary"} className="text-xs">
                                {task.type === "human" ? "Human" : "AI Agent"}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                <Clock className="mr-1 h-3 w-3" />
                                {task.duration}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                <DollarSign className="mr-1 h-3 w-3" />${task.cost}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {task.resources.map((resource, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center gap-1 rounded-md bg-surface px-2 py-1 text-xs text-muted-foreground"
                            >
                              {task.type === "human" ? <Users className="h-3 w-3" /> : <Zap className="h-3 w-3" />}
                              {resource}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Timeline */}
              <Card className="p-6">
                <h2 className="mb-4 text-lg font-semibold">Project Timeline</h2>
                <div className="space-y-4">
                  {generatedPlan.timeline.map((phase, idx) => (
                    <div key={idx} className="relative pl-8">
                      <div className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                        {idx + 1}
                      </div>
                      {idx < generatedPlan.timeline.length - 1 && (
                        <div className="absolute left-3 top-7 h-full w-px bg-border" />
                      )}
                      <div className="pb-6">
                        <div className="mb-2 flex items-center gap-3">
                          <h3 className="font-semibold">{phase.phase}</h3>
                          <Badge variant="outline" className="text-xs">
                            <Calendar className="mr-1 h-3 w-3" />
                            {phase.duration}
                          </Badge>
                        </div>
                        <ul className="space-y-1">
                          {phase.tasks.map((task, taskIdx) => (
                            <li key={taskIdx} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <CheckCircle2 className="h-4 w-4 text-primary" />
                              {task}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Resource Mapping */}
              <div className="grid gap-6 md:grid-cols-2">
                <Card className="p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <User className="h-5 w-5 text-blue-500" />
                    <h2 className="text-lg font-semibold">Human Resources</h2>
                  </div>
                  <div className="space-y-2">
                    {Array.from(
                      new Set(generatedPlan.tasks.filter((t) => t.type === "human").flatMap((t) => t.resources)),
                    ).map((resource, idx) => (
                      <div key={idx} className="flex items-center gap-2 rounded-lg bg-surface p-3">
                        <Users className="h-4 w-4 text-blue-500" />
                        <span className="text-sm">{resource}</span>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <Bot className="h-5 w-5 text-purple-500" />
                    <h2 className="text-lg font-semibold">AI Resources</h2>
                  </div>
                  <div className="space-y-2">
                    {Array.from(
                      new Set(generatedPlan.tasks.filter((t) => t.type === "ai").flatMap((t) => t.resources)),
                    ).map((resource, idx) => (
                      <div key={idx} className="flex items-center gap-2 rounded-lg bg-surface p-3">
                        <Zap className="h-4 w-4 text-purple-500" />
                        <span className="text-sm">{resource}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
