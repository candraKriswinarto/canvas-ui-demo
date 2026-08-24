import { Button } from "@/components/ui/button"

export function Cta() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-b from-zinc-900 to-zinc-950 px-6 py-16 text-center sm:px-16 sm:py-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)]" />
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Ready to build something beautiful?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
          Start with a simple component and turn it into something
          unforgettable.
        </p>
        <div className="mt-8">
          <Button size="lg">Get Started</Button>
        </div>
      </div>
    </section>
  )
}