import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search, FileText, CheckCircle2, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function KnowledgeHubPage() {
  const documents = [
    {
      title: "Product Requirements Document - Q1 2025",
      type: "AI-generated",
      status: "Human validated",
      author: "AI Assistant",
      validator: "Sarah Chen",
      lastUpdated: "2 hours ago",
      versions: 3,
    },
    {
      title: "Engineering Best Practices Guide",
      type: "Human-created",
      status: "Published",
      author: "Mike Johnson",
      validator: "Engineering Team",
      lastUpdated: "1 day ago",
      versions: 8,
    },
    {
      title: "Customer Onboarding Playbook",
      type: "Hybrid",
      status: "In review",
      author: "AI Assistant + Lisa Park",
      validator: "Pending",
      lastUpdated: "3 hours ago",
      versions: 2,
    },
    {
      title: "API Documentation v2.0",
      type: "AI-generated",
      status: "Human validated",
      author: "AI Assistant",
      validator: "Dev Team",
      lastUpdated: "5 hours ago",
      versions: 5,
    },
  ]

  const recentActivity = [
    { action: "AI generated draft", document: "Product Requirements Document", time: "2 hours ago" },
    { action: "Human validated", document: "API Documentation v2.0", time: "5 hours ago" },
    { action: "Published", document: "Engineering Best Practices Guide", time: "1 day ago" },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Knowledge Hub" description="Collaborative documentation with AI-human contribution tracking">
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          New Document
        </Button>
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Total Documents</CardDescription>
            <CardTitle className="text-3xl">127</CardTitle>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>AI-Generated</CardDescription>
            <CardTitle className="text-3xl">45</CardTitle>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Human-Created</CardDescription>
            <CardTitle className="text-3xl">52</CardTitle>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Hybrid</CardDescription>
            <CardTitle className="text-3xl">30</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search documents..." className="pl-9" />
        </div>
        <Tabs defaultValue="all" className="w-auto">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="ai">AI-Only</TabsTrigger>
            <TabsTrigger value="human">Human-Only</TabsTrigger>
            <TabsTrigger value="hybrid">Hybrid</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Documents</CardTitle>
              <CardDescription>Browse and manage your knowledge base</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {documents.map((doc) => (
                  <div
                    key={doc.title}
                    className="flex items-start gap-4 rounded-lg border border-border p-4 transition-colors hover:bg-surface-secondary"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-secondary">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between">
                        <h4 className="font-medium leading-tight">{doc.title}</h4>
                        {doc.status === "Human validated" && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                        {doc.status === "In review" && <Sparkles className="h-5 w-5 text-yellow-500" />}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {doc.type === "AI-generated" && (
                          <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                            AI-generated
                          </Badge>
                        )}
                        {doc.type === "Human-created" && (
                          <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                            Human-created
                          </Badge>
                        )}
                        {doc.type === "Hybrid" && (
                          <Badge
                            variant="secondary"
                            className="bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700"
                          >
                            Hybrid
                          </Badge>
                        )}
                        <Badge variant="outline">{doc.status}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>By {doc.author}</span>
                        <span>•</span>
                        <span>{doc.versions} versions</span>
                        <span>•</span>
                        <span>{doc.lastUpdated}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest updates to your knowledge base</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-secondary">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.document}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
