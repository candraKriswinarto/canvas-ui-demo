import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const components = [
  {
    title: "Interactive Cards",
    description: "Hover effects, expandable content, and gesture-driven interactions.",
    badge: "Coming soon",
  },
  {
    title: "Animated Buttons",
    description: "Loading states, morphing icons, and micro-interactions.",
    badge: "Coming soon",
  },
  {
    title: "Visual Effects",
    description: "Parallax, gradients, glows, and scroll-triggered animations.",
    badge: "Coming soon",
  },
  {
    title: "AI Assistant",
    description: "Chat bubbles, typing indicators, and context-aware UI elements.",
    badge: "Coming soon",
  },
  {
    title: "Form Elements",
    description: "Validated inputs, autocomplete, and multi-step flows.",
    badge: "Coming soon",
  },
  {
    title: "Navigation",
    description: "Sidebars, tabs, command palettes, and breadcrumbs.",
    badge: "Coming soon",
  },
]

export function Showcase() {
  return (
    <section id="components" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Built for modern interfaces.
        </h2>
        <p className="mt-4 text-muted-foreground">
          A growing library of components ready to drop into your project.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {components.map((item) => (
          <Card
            key={item.title}
            className="border-border/40 transition-all duration-200 hover:border-border/80 hover:shadow-sm"
          >
            <CardHeader>
              <div className="mb-2 flex size-9 items-center justify-center rounded-lg border border-border/40 bg-muted/50">
                <svg
                  className="size-5 text-muted-foreground"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m21 7.5-2.25-1.313M21 7.5v2.25m0-2.25-2.25 1.313M3 7.5l2.25-1.313M3 7.5l2.25 1.313M3 7.5v2.25m9 3 2.25-1.313M12 12.75l-2.25-1.313M12 12.75V15m0 6.75 2.25-1.313M12 21.75V19.5m0 2.25-2.25-1.313M21 15.75v2.25l-2.25 1.313M3 15.75v2.25l2.25 1.313"
                  />
                </svg>
              </div>
              <div className="flex items-center justify-between">
                <CardTitle>{item.title}</CardTitle>
                <Badge variant="outline" className="text-[10px]">
                  {item.badge}
                </Badge>
              </div>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
            <CardContent />
          </Card>
        ))}
      </div>
    </section>
  )
}