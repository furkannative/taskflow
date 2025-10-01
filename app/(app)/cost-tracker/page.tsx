import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, TrendingDown, TrendingUp } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function CostTrackerPage() {
  const quarters = [
    { name: "Q1 2025", humanCost: 45000, aiCost: 3200, savings: 41800 },
    { name: "Q2 2025", humanCost: 52000, aiCost: 4100, savings: 47900 },
    { name: "Q3 2025", humanCost: 48000, aiCost: 3800, savings: 44200 },
    { name: "Q4 2025", humanCost: 55000, aiCost: 4500, savings: 50500 },
  ]

  const taskBreakdown = [
    {
      task: "User Research Analysis",
      humanHours: 40,
      humanCost: 4000,
      aiCost: 120,
      timeSaved: 35,
      costSavings: 3880,
    },
    {
      task: "Code Review Automation",
      humanHours: 25,
      humanCost: 2500,
      aiCost: 80,
      timeSaved: 20,
      costSavings: 2420,
    },
    {
      task: "Content Generation",
      humanHours: 30,
      humanCost: 3000,
      aiCost: 95,
      timeSaved: 25,
      costSavings: 2905,
    },
    {
      task: "Data Processing",
      humanHours: 50,
      humanCost: 5000,
      aiCost: 150,
      timeSaved: 45,
      costSavings: 4850,
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Cost Tracker" description="Track and compare human vs AI costs across your organization">
        <Button className="gap-2">
          <Download className="h-4 w-4" />
          Export Report
        </Button>
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardDescription>Total Human Cost</CardDescription>
            <CardTitle className="text-3xl">$200,000</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <TrendingUp className="h-4 w-4 text-red-500" />
              <span>+8% from last quarter</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>Total AI Cost</CardDescription>
            <CardTitle className="text-3xl">$15,600</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <TrendingUp className="h-4 w-4 text-green-500" />
              <span>+12% efficiency gain</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>Total Savings</CardDescription>
            <CardTitle className="text-3xl">$184,400</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <TrendingDown className="h-4 w-4 text-green-500" />
              <span>92% cost reduction</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="quarterly" className="space-y-4">
        <TabsList>
          <TabsTrigger value="quarterly">Quarterly View</TabsTrigger>
          <TabsTrigger value="tasks">Task-Level View</TabsTrigger>
        </TabsList>

        <TabsContent value="quarterly" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Quarterly ROI Comparison</CardTitle>
              <CardDescription>Human cost vs AI cost breakdown by quarter</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {quarters.map((quarter) => (
                  <div key={quarter.name} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{quarter.name}</span>
                      <span className="text-muted-foreground">Savings: ${quarter.savings.toLocaleString()}</span>
                    </div>
                    <div className="flex h-8 overflow-hidden rounded-lg">
                      <div
                        className="bg-blue-500"
                        style={{
                          width: `${(quarter.humanCost / (quarter.humanCost + quarter.aiCost)) * 100}%`,
                        }}
                      />
                      <div
                        className="bg-purple-500"
                        style={{
                          width: `${(quarter.aiCost / (quarter.humanCost + quarter.aiCost)) * 100}%`,
                        }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Human: ${quarter.humanCost.toLocaleString()}</span>
                      <span>AI: ${quarter.aiCost.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tasks" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Task-Level Cost Analysis</CardTitle>
              <CardDescription>Detailed breakdown of costs per task</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {taskBreakdown.map((task) => (
                  <div key={task.task} className="rounded-lg border border-border p-4">
                    <div className="mb-3 flex items-start justify-between">
                      <div>
                        <h4 className="font-medium">{task.task}</h4>
                        <p className="text-sm text-muted-foreground">{task.humanHours} hours</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-semibold text-green-600">${task.costSavings.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">saved</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="text-muted-foreground">Human Cost</div>
                        <div className="font-medium">${task.humanCost.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">AI Cost</div>
                        <div className="font-medium">${task.aiCost.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Time Saved</div>
                        <div className="font-medium">{task.timeSaved}h</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
