"use client"

import { useState } from "react"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Plus, Filter, TrendingUp, UsersIcon, Bot } from "lucide-react"
import { HumanCandidateCard } from "@/components/human-candidate-card"
import { AIAgentCard } from "@/components/ai-agent-card"
import { Badge } from "@/components/ui/badge"

const humanCandidates = [
  {
    id: "1",
    name: "Emma Rodriguez",
    role: "Senior Full-Stack Developer",
    location: "San Francisco, CA",
    experience: "8 years",
    skills: ["React", "Node.js", "TypeScript", "AWS"],
    hourlyRate: 120,
    availability: "Full-time",
    rating: 4.9,
    completedProjects: 47,
    avatar: "",
  },
  {
    id: "2",
    name: "James Chen",
    role: "UI/UX Designer",
    location: "New York, NY",
    experience: "6 years",
    skills: ["Figma", "Adobe XD", "User Research", "Prototyping"],
    hourlyRate: 95,
    availability: "Part-time",
    rating: 4.8,
    completedProjects: 32,
    avatar: "",
  },
  {
    id: "3",
    name: "Sarah Williams",
    role: "Product Manager",
    location: "Austin, TX",
    experience: "10 years",
    skills: ["Agile", "Roadmapping", "Stakeholder Management", "Analytics"],
    hourlyRate: 110,
    availability: "Full-time",
    rating: 5.0,
    completedProjects: 28,
    avatar: "",
  },
  {
    id: "4",
    name: "Michael Park",
    role: "DevOps Engineer",
    location: "Seattle, WA",
    experience: "7 years",
    skills: ["Docker", "Kubernetes", "CI/CD", "Terraform"],
    hourlyRate: 115,
    availability: "Contract",
    rating: 4.7,
    completedProjects: 41,
    avatar: "",
  },
]

const aiAgents = [
  {
    id: "1",
    name: "GPT-4 Turbo",
    provider: "OpenAI",
    category: "Code Generation",
    description: "Advanced language model for code generation, documentation, and problem-solving",
    capabilities: ["Code Generation", "Documentation", "Debugging", "Code Review"],
    costPerTask: 0.05,
    avgCompletionTime: "2 minutes",
    accuracy: 95,
    tasksCompleted: 1247,
    rating: 4.9,
  },
  {
    id: "2",
    name: "Claude 3.5 Sonnet",
    provider: "Anthropic",
    category: "Content Creation",
    description: "Powerful AI for content creation, analysis, and complex reasoning tasks",
    capabilities: ["Content Writing", "Data Analysis", "Research", "Summarization"],
    costPerTask: 0.04,
    avgCompletionTime: "3 minutes",
    accuracy: 94,
    tasksCompleted: 892,
    rating: 4.8,
  },
  {
    id: "3",
    name: "DALL-E 3",
    provider: "OpenAI",
    category: "Image Generation",
    description: "State-of-the-art image generation from text descriptions",
    capabilities: ["Image Generation", "Design Assets", "Illustrations", "Mockups"],
    costPerTask: 0.08,
    avgCompletionTime: "30 seconds",
    accuracy: 92,
    tasksCompleted: 634,
    rating: 4.7,
  },
  {
    id: "4",
    name: "GitHub Copilot",
    provider: "GitHub",
    category: "Code Assistance",
    description: "AI pair programmer that helps write code faster with intelligent suggestions",
    capabilities: ["Code Completion", "Function Generation", "Test Writing", "Refactoring"],
    costPerTask: 0.03,
    avgCompletionTime: "Instant",
    accuracy: 88,
    tasksCompleted: 2156,
    rating: 4.6,
  },
  {
    id: "5",
    name: "Midjourney",
    provider: "Midjourney",
    category: "Image Generation",
    description: "Creative AI for generating high-quality artistic images and designs",
    capabilities: ["Artistic Images", "Concept Art", "Brand Assets", "Marketing Visuals"],
    costPerTask: 0.07,
    avgCompletionTime: "1 minute",
    accuracy: 90,
    tasksCompleted: 478,
    rating: 4.8,
  },
  {
    id: "6",
    name: "Whisper",
    provider: "OpenAI",
    category: "Audio Processing",
    description: "Automatic speech recognition and transcription with high accuracy",
    capabilities: ["Transcription", "Translation", "Audio Analysis", "Subtitles"],
    costPerTask: 0.02,
    avgCompletionTime: "1 minute",
    accuracy: 96,
    tasksCompleted: 1089,
    rating: 4.9,
  },
]

export default function SourcesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null)

  const humanFilters = ["Full-time", "Part-time", "Contract", "All"]
  const aiFilters = ["Code Generation", "Content Creation", "Image Generation", "Audio Processing", "All"]

  return (
    <div className="flex flex-col">
      <PageHeader
        title="Sources"
        description="Find and hire human talent or discover AI agents for your projects"
        actions={
          <Button className="bg-primary text-white hover:bg-primary-hover">
            <Plus className="mr-2 h-4 w-4" />
            Add Source
          </Button>
        }
      />

      <div className="flex-1 p-8">
        <div className="mb-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-border bg-surface p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Sources</p>
                <p className="mt-1 text-3xl font-bold">{humanCandidates.length + aiAgents.length}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Human Talent</p>
                <p className="mt-1 text-3xl font-bold">{humanCandidates.length}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                <UsersIcon className="h-6 w-6 text-accent" />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">AI Agents</p>
                <p className="mt-1 text-3xl font-bold">{aiAgents.length}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Bot className="h-6 w-6 text-primary" />
              </div>
            </div>
          </div>
        </div>

        <Tabs defaultValue="humans" className="space-y-6">
          <div className="flex items-center justify-between">
            <TabsList className="bg-surface">
              <TabsTrigger value="humans">Human Talent</TabsTrigger>
              <TabsTrigger value="ai">AI Marketplace</TabsTrigger>
            </TabsList>

            <div className="flex items-center gap-3">
              <div className="relative w-80">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by skills, role, or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline" className="bg-transparent">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </div>
          </div>

          <TabsContent value="humans" className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {humanFilters.map((filter) => (
                <Badge
                  key={filter}
                  variant={selectedFilter === filter ? "default" : "secondary"}
                  className={`cursor-pointer ${
                    selectedFilter === filter
                      ? "bg-primary text-white"
                      : "bg-surface-secondary hover:bg-surface-secondary/80"
                  }`}
                  onClick={() => setSelectedFilter(filter === "All" ? null : filter)}
                >
                  {filter}
                </Badge>
              ))}
            </div>

            <div className="rounded-xl border border-border bg-surface p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Available Candidates</h3>
                  <p className="text-sm text-muted-foreground">
                    Browse and hire talented professionals for your projects
                  </p>
                </div>
                <Button className="bg-primary text-white hover:bg-primary-hover">
                  <Plus className="mr-2 h-4 w-4" />
                  Post Job
                </Button>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {humanCandidates.map((candidate) => (
                  <HumanCandidateCard key={candidate.id} candidate={candidate} />
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="ai" className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {aiFilters.map((filter) => (
                <Badge
                  key={filter}
                  variant={selectedFilter === filter ? "default" : "secondary"}
                  className={`cursor-pointer ${
                    selectedFilter === filter
                      ? "bg-primary text-white"
                      : "bg-surface-secondary hover:bg-surface-secondary/80"
                  }`}
                  onClick={() => setSelectedFilter(filter === "All" ? null : filter)}
                >
                  {filter}
                </Badge>
              ))}
            </div>

            <div className="rounded-xl border border-border bg-surface p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">AI Agents Marketplace</h3>
                  <p className="text-sm text-muted-foreground">
                    Discover and integrate AI agents to automate your workflows
                  </p>
                </div>
                <Button className="bg-primary text-white hover:bg-primary-hover">
                  <Plus className="mr-2 h-4 w-4" />
                  Request Integration
                </Button>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {aiAgents.map((agent) => (
                  <AIAgentCard key={agent.id} agent={agent} />
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
