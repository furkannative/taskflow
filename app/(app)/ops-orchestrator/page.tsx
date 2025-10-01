import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Play, Pause } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function OpsOrchestratorPage() {
  const workflows = [
    {
      name: "HR Hiring Pipeline",
      status: "active",
      steps: [
        { name: "Resume Screening", type: "ai", percentage: 100 },
        { name: "Initial Interview", type: "human", percentage: 100 },
        { name: "Technical Assessment", type: "hybrid", aiPercentage: 60, humanPercentage: 40 },
        { name: "Final Interview", type: "human", percentage: 100 },
      ],
      runs: 45,
    },
    {
      name: "Finance Invoice Processing",
      status: "active",
      steps: [
        { name: "Data Extraction", type: "ai", percentage: 100 },
        { name: "Validation", type: "hybrid", aiPercentage: 70, humanPercentage: 30 },
        { name: "Approval", type: "human", percentage: 100 },
        { name: "Payment Processing", type: "ai", percentage: 100 },
      ],
      runs: 128,
    },
    {
      name: "Marketing Content Creation",
      status: "paused",
      steps: [
        { name: "Topic Research", type: "ai", percentage: 100 },
        { name: "Content Draft", type: "ai", percentage: 100 },
        { name: "Human Review", type: "human", percentage: 100 },
        { name: "Publishing", type: "hybrid", aiPercentage: 80, humanPercentage: 20 },
      ],
      runs: 32,
    },
  ]

  const templates = [
    { name: "HR Operations", description: "Hiring, onboarding, and employee management", icon: "👥" },
    { name: "Finance Operations", description: "Invoice processing, expense management", icon: "💰" },
    { name: "Marketing Operations", description: "Content creation, campaign management", icon: "📢" },
    { name: "Sales Operations", description: "Lead qualification, follow-up automation", icon: "📊" },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Ops Orchestrator" description="Build and monitor workflows with AI-human collaboration">
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Create Workflow
        </Button>
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {templates.map((template) => (
          <Card key={template.name} className="cursor-pointer transition-colors hover:bg-surface-secondary">
            <CardHeader>
              <div className="mb-2 text-3xl">{template.icon}</div>
              <CardTitle className="text-base">{template.name}</CardTitle>
              <CardDescription className="text-xs">{template.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                Use Template
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Active Workflows</CardTitle>
          <CardDescription>Monitor and manage your automation workflows</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {workflows.map((workflow) => (
              <div key={workflow.name} className="rounded-lg border border-border p-4">
                <div className="mb-4 flex items-start justify-between">
                  <div>
                    <h4 className="font-medium">{workflow.name}</h4>
                    <p className="text-sm text-muted-foreground">{workflow.runs} runs completed</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={workflow.status === "active" ? "default" : "secondary"}>{workflow.status}</Badge>
                    <Button size="sm" variant="ghost">
                      {workflow.status === "active" ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  {workflow.steps.map((step, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-secondary text-xs font-medium">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="mb-1 flex items-center justify-between">
                          <span className="text-sm font-medium">{step.name}</span>
                          {step.type === "ai" && (
                            <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                              100% AI
                            </Badge>
                          )}
                          {step.type === "human" && (
                            <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                              100% Human
                            </Badge>
                          )}
                          {step.type === "hybrid" && (
                            <div className="flex gap-1">
                              <Badge variant="secondary" className="bg-purple-100 text-purple-700 text-xs">
                                {step.aiPercentage}% AI
                              </Badge>
                              <Badge variant="secondary" className="bg-blue-100 text-blue-700 text-xs">
                                {step.humanPercentage}% Human
                              </Badge>
                            </div>
                          )}
                        </div>
                        {step.type === "hybrid" && (
                          <div className="flex h-2 overflow-hidden rounded-full bg-surface-secondary">
                            <div className="bg-purple-500" style={{ width: `${step.aiPercentage}%` }} />
                            <div className="bg-blue-500" style={{ width: `${step.humanPercentage}%` }} />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
