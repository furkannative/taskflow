import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, Star, Briefcase, User } from "lucide-react"

interface HumanCandidate {
  id: string
  name: string
  role: string
  location: string
  experience: string
  skills: string[]
  hourlyRate: number
  availability: string
  rating: number
  completedProjects: number
  avatar: string
}

export function HumanCandidateCard({ candidate }: { candidate: HumanCandidate }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-6 transition-all hover:border-primary hover:shadow-md">
      <div className="mb-4 flex items-start gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
          <User className="h-8 w-8 text-accent" />
        </div>
        <div className="flex-1">
          <h4 className="mb-1 text-lg font-semibold">{candidate.name}</h4>
          <p className="text-sm text-muted-foreground">{candidate.role}</p>
          <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {candidate.location}
            </div>
            <div className="flex items-center gap-1">
              <Briefcase className="h-3 w-3" />
              {candidate.experience}
            </div>
          </div>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {candidate.skills.slice(0, 4).map((skill) => (
          <Badge key={skill} variant="secondary" className="bg-surface-secondary">
            {skill}
          </Badge>
        ))}
        {candidate.skills.length > 4 && (
          <Badge variant="secondary" className="bg-surface-secondary">
            +{candidate.skills.length - 4}
          </Badge>
        )}
      </div>

      <div className="mb-4 flex items-center justify-between border-t border-border pt-4">
        <div>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-warning text-warning" />
            <span className="font-semibold">{candidate.rating}</span>
            <span className="text-sm text-muted-foreground">({candidate.completedProjects} projects)</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-accent">${candidate.hourlyRate}</div>
          <div className="text-xs text-muted-foreground">per hour</div>
        </div>
      </div>

      <div className="mb-4 flex items-center gap-2 text-sm">
        <Clock className="h-4 w-4 text-muted-foreground" />
        <span className="text-muted-foreground">Availability:</span>
        <Badge variant="secondary" className="bg-success/10 text-success">
          {candidate.availability}
        </Badge>
      </div>

      <div className="flex gap-2">
        <Button variant="outline" className="flex-1 bg-transparent">
          View Profile
        </Button>
        <Button className="flex-1 bg-accent text-white hover:bg-accent-hover">Hire</Button>
      </div>
    </div>
  )
}
