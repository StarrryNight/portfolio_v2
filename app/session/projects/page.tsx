import { Projects } from "@/components/projects"

export default function ProjectSessionPage() {
  return (
    <main className="container mx-auto px-4 py-24">
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight gradient-text">Projects Session</h1>
          <p className="text-muted-foreground md:text-lg">Browse projects here.</p>
        </div>
        <Projects />
      </div>
    </main>
  )
}



