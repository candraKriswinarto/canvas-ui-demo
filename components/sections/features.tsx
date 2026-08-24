import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const features = [
  {
    title: "Interactive Components",
    description:
      "Buttons, cards, dialogs, and more — all built with interactivity and accessibility in mind.",
    icon: (
      <svg
        className="size-5"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.113.679-.1 1.39-.048 1.907M9.75 3.104a48.832 48.832 0 0 1 5.523 3.135M15.75 3.104v5.714a2.25 2.25 0 0 0 .659 1.591L19 14.5M15.75 3.104c.113.679.1 1.39.048 1.907m-3.023-1.071 2.975 1.596M14.727 5.574l-2.975-1.596m6.023 1.596 1.7-1.158m-14.7 5.79L4.25 4.959m14.7 5.79 1.7 1.158M4.25 4.959 2.5 5.25m16.9 4.958L21 8.625M4.25 4.959 5.5 4.25m9.75 13.384L12 21l-3.25-3.366M12 21V10.5"
        />
      </svg>
    ),
  },
  {
    title: "Beautiful Animations",
    description:
      "Smooth, purposeful transitions that bring your interface to life without overwhelming it.",
    icon: (
      <svg
        className="size-5"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z"
        />
      </svg>
    ),
  },
  {
    title: "Developer Friendly",
    description:
      "Clean APIs, TypeScript-first, and thoroughly documented so you can ship faster.",
    icon: (
      <svg
        className="size-5"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5"
        />
      </svg>
    ),
  },
  {
    title: "Fully Customizable",
    description:
      "Every component is built to be extended. Change styles, behavior, or composition freely.",
    icon: (
      <svg
        className="size-5"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
        />
      </svg>
    ),
  },
]

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Everything you need to build better interfaces.
        </h2>
        <p className="mt-4 text-muted-foreground">
          Thoughtfully designed components that work together seamlessly.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <Card key={feature.title} size="sm" className="border-border/40">
            <CardHeader>
              <div className="mb-2 flex size-9 items-center justify-center rounded-lg border border-border/40 bg-muted/50">
                {feature.icon}
              </div>
              <CardTitle>{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </CardHeader>
            <CardContent />
          </Card>
        ))}
      </div>
    </section>
  )
}