import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Bot, User, Calendar, DollarSign, TrendingUp } from "lucide-react"

interface Project {
  id: string
  name: string
  description: string
  status: string
  progress: number
  totalTasks: number
  completedTasks: number
  aiRatio: number
  humanRatio: number
  totalCost: number
  team: Array<{ name: string; type: "ai" | "human" }>
  dueDate: string
}

export function ProjectCard({ project }: { project: Project }) {
  const statusColors = {
    planning: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    "in-progress": "bg-primary/10 text-primary border-primary/20",
    completed: "bg-success/10 text-success border-success/20",
    "on-hold": "bg-warning/10 text-warning border-warning/20",
  }

  const isOnTrack = project.progress >= 50 && project.status === "in-progress"
  const isCompleted = project.status === "completed"

  return (
    <Link href={`/projects/${project.id}`}>
      <div className="group h-full cursor-pointer rounded-xl border border-border bg-surface p-6 transition-all hover:border-primary hover:shadow-lg">
        <div className="mb-4 flex items-start justify-between">
          <div className="flex-1">
            <div className="mb-2 flex items-center gap-2">
              <h3 className="text-lg font-semibold group-hover:text-primary">{project.name}</h3>
              {isOnTrack && <TrendingUp className="h-4 w-4 text-success" />}
            </div>
            <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
          </div>
          <Badge variant="secondary" className={`border ${statusColors[project.status as keyof typeof statusColors]}`}>
            {project.status}
          </Badge>
        </div>

        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className={`border ${statusColors[project.status as keyof typeof statusColors]}`}>
            {project.status}
          </Badge>
          {project.aiRatio > 70 && (
            <Badge variant="secondary" className="border border-primary/20 bg-primary/10 text-primary">
              <Bot className="mr-1 h-3 w-3" />
              AI-Heavy
            </Badge>
          )}
          {project.humanRatio > 70 && (
            <Badge variant="secondary" className="border border-accent/20 bg-accent/10 text-accent">
              <User className="mr-1 h-3 w-3" />
              Human-Led
            </Badge>
          )}
        </div>

        {/* Progress */}
        <div className="mb-4">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-semibold">{project.progress}%</span>
          </div>
          <Progress value={project.progress} className="h-2" />
          <div className="mt-2 text-xs text-muted-foreground">
            {project.completedTasks} of {project.totalTasks} tasks completed
          </div>
        </div>

        {/* AI vs Human Ratio */}
        <div className="mb-4">
          <div className="mb-2 flex items-center justify-between text-xs">
            <div className="flex items-center gap-1">
              <Bot className="h-3 w-3 text-primary" />
              <span>AI {project.aiRatio}%</span>
            </div>
            <div className="flex items-center gap-1">
              <User className="h-3 w-3 text-accent" />
              <span>Human {project.humanRatio}%</span>
            </div>
          </div>
          <div className="flex h-1.5 overflow-hidden rounded-full bg-surface-secondary">
            <div className="bg-primary" style={{ width: `${project.aiRatio}%` }} />
            <div className="bg-accent" style={{ width: `${project.humanRatio}%` }} />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border pt-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{project.dueDate}</span>
          </div>
          <div className="flex items-center gap-1 text-sm font-semibold">
            <DollarSign className="h-4 w-4" />
            {project.totalCost.toLocaleString()}
          </div>
        </div>

        {/* Team */}
        <div className="mt-4 flex items-center gap-2">
          <div className="flex -space-x-2">
            {project.team.slice(0, 3).map((member, index) => (
              <div
                key={index}
                className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-surface bg-primary/10"
              >
                {member.type === "ai" ? (
                  <Bot className="h-4 w-4 text-primary" />
                ) : (
                  <User className="h-4 w-4 text-accent" />
                )}
              </div>
            ))}
          </div>
          {project.team.length > 3 && (
            <span className="text-xs text-muted-foreground">+{project.team.length - 3} more</span>
          )}
        </div>
      </div>
    </Link>
  )
}
