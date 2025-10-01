import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bot, Star, Zap, Clock, TrendingUp } from "lucide-react"

interface AIAgent {
  id: string
  name: string
  provider: string
  category: string
  description: string
  capabilities: string[]
  costPerTask: number
  avgCompletionTime: string
  accuracy: number
  tasksCompleted: number
  rating: number
}

export function AIAgentCard({ agent }: { agent: AIAgent }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-6 transition-all hover:border-primary hover:shadow-md">
      <div className="mb-4 flex items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
          <Bot className="h-7 w-7 text-primary" />
        </div>
        <div className="flex-1">
          <h4 className="mb-1 font-semibold">{agent.name}</h4>
          <p className="text-xs text-muted-foreground">{agent.provider}</p>
          <Badge variant="secondary" className="mt-2 bg-primary/10 text-primary">
            {agent.category}
          </Badge>
        </div>
      </div>

      <p className="mb-4 text-sm text-muted-foreground line-clamp-2">{agent.description}</p>

      <div className="mb-4 flex flex-wrap gap-2">
        {agent.capabilities.slice(0, 3).map((capability) => (
          <Badge key={capability} variant="secondary" className="bg-surface-secondary text-xs">
            {capability}
          </Badge>
        ))}
        {agent.capabilities.length > 3 && (
          <Badge variant="secondary" className="bg-surface-secondary text-xs">
            +{agent.capabilities.length - 3}
          </Badge>
        )}
      </div>

      <div className="mb-4 space-y-2 border-t border-border pt-4">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Zap className="h-4 w-4" />
            <span>Cost per task</span>
          </div>
          <span className="font-semibold text-primary">${agent.costPerTask}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>Avg. completion</span>
          </div>
          <span className="font-semibold">{agent.avgCompletionTime}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <TrendingUp className="h-4 w-4" />
            <span>Accuracy</span>
          </div>
          <span className="font-semibold text-success">{agent.accuracy}%</span>
        </div>
      </div>

      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Star className="h-4 w-4 fill-warning text-warning" />
          <span className="font-semibold">{agent.rating}</span>
        </div>
        <span className="text-xs text-muted-foreground">{agent.tasksCompleted.toLocaleString()} tasks</span>
      </div>

      <div className="flex gap-2">
        <Button variant="outline" className="flex-1 bg-transparent">
          Learn More
        </Button>
        <Button className="flex-1 bg-primary text-white hover:bg-primary-hover">Integrate</Button>
      </div>
    </div>
  )
}
