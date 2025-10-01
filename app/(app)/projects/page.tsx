import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Plus, Grid3x3, List, Filter, Search } from "lucide-react"
import { ProjectCard } from "@/components/project-card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

const projects = [
  {
    id: "1",
    name: "Auth System",
    description: "Complete authentication and authorization system with OAuth support",
    status: "in-progress",
    progress: 65,
    totalTasks: 12,
    completedTasks: 8,
    aiRatio: 35,
    humanRatio: 65,
    totalCost: 2450,
    team: [
      { name: "Sarah Chen", type: "human" },
      { name: "GPT-4 Agent", type: "ai" },
    ],
    dueDate: "2025-10-15",
  },
  {
    id: "2",
    name: "Marketing Campaign",
    description: "Q4 marketing campaign with AI-generated content and human oversight",
    status: "in-progress",
    progress: 45,
    totalTasks: 18,
    completedTasks: 8,
    aiRatio: 80,
    humanRatio: 20,
    totalCost: 890,
    team: [
      { name: "Mike Johnson", type: "human" },
      { name: "Claude Agent", type: "ai" },
      { name: "GPT-4 Agent", type: "ai" },
    ],
    dueDate: "2025-10-30",
  },
  {
    id: "3",
    name: "Dashboard Redesign",
    description: "Modern UI/UX redesign with data visualization improvements",
    status: "planning",
    progress: 20,
    totalTasks: 15,
    completedTasks: 3,
    aiRatio: 25,
    humanRatio: 75,
    totalCost: 3200,
    team: [
      { name: "Alex Kim", type: "human" },
      { name: "Sarah Chen", type: "human" },
    ],
    dueDate: "2025-11-20",
  },
  {
    id: "4",
    name: "Customer Support Bot",
    description: "AI-powered customer support system with escalation to humans",
    status: "completed",
    progress: 100,
    totalTasks: 10,
    completedTasks: 10,
    aiRatio: 90,
    humanRatio: 10,
    totalCost: 450,
    team: [
      { name: "Support Bot", type: "ai" },
      { name: "Mike Johnson", type: "human" },
    ],
    dueDate: "2025-09-20",
  },
  {
    id: "5",
    name: "Backend API",
    description: "RESTful API development with automated testing and documentation",
    status: "in-progress",
    progress: 75,
    totalTasks: 20,
    completedTasks: 15,
    aiRatio: 40,
    humanRatio: 60,
    totalCost: 4100,
    team: [
      { name: "Alex Kim", type: "human" },
      { name: "Sarah Chen", type: "human" },
      { name: "Claude Agent", type: "ai" },
    ],
    dueDate: "2025-10-10",
  },
  {
    id: "6",
    name: "Analytics Dashboard",
    description: "Real-time analytics with AI-powered insights and predictions",
    status: "planning",
    progress: 15,
    totalTasks: 22,
    completedTasks: 3,
    aiRatio: 70,
    humanRatio: 30,
    totalCost: 2800,
    team: [
      { name: "Mike Johnson", type: "human" },
      { name: "GPT-4 Agent", type: "ai" },
      { name: "Claude Agent", type: "ai" },
    ],
    dueDate: "2025-12-01",
  },
]

export default function ProjectsPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        title="Projects"
        description="Manage your projects and track AI vs Human collaboration"
        actions={
          <div className="flex items-center gap-3">
            <Button variant="outline" className="bg-transparent">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
            <div className="flex items-center gap-1 rounded-lg border border-border bg-surface p-1">
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 bg-primary/10">
                <Grid3x3 className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <List className="h-4 w-4" />
              </Button>
            </div>
            <Button className="bg-primary text-white hover:bg-primary-hover">
              <Plus className="mr-2 h-4 w-4" />
              New Project
            </Button>
          </div>
        }
      />

      <div className="border-b border-border bg-surface px-8 py-4">
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search projects..." className="h-10 pl-10" />
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="cursor-pointer hover:bg-primary/10 hover:text-primary">
              All Projects
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-primary/10 hover:text-primary">
              In Progress
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-primary/10 hover:text-primary">
              Planning
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-primary/10 hover:text-primary">
              Completed
            </Badge>
          </div>
        </div>
      </div>

      <div className="flex-1 p-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  )
}
