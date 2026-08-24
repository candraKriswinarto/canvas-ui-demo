import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AsciiObject } from "@/components/canvasui/AsciiObject"

export function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center px-4 pt-24 pb-16 text-center sm:pt-32 sm:pb-20">
      <Badge variant="secondary" className="mb-6">
        Modern UI components for the web
      </Badge>

      <h1 className="max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
        Build beautiful interfaces with{" "}
        <span className="bg-gradient-to-r from-zinc-300 via-zinc-100 to-zinc-300 bg-clip-text text-transparent">
          Canvas UI.
        </span>
      </h1>

      <p className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
        A collection of expressive, interactive UI components designed to help
        you create modern web experiences.
      </p>

      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
        <Button size="lg" className="w-full sm:w-auto">
          Get Started
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="w-full sm:w-auto"
        >
          Explore Components
        </Button>
      </div>

      <div className="mt-16 w-full max-w-4xl">
        <div className="relative overflow-hidden rounded-xl border border-border/40">
          <div className="flex items-center gap-1.5 border-b border-border/40 px-4 py-3">
            <span className="size-2.5 rounded-full bg-red-500/80" />
            <span className="size-2.5 rounded-full bg-yellow-500/80" />
            <span className="size-2.5 rounded-full bg-green-500/80" />
            <span className="ml-3 text-[11px] text-muted-foreground">
              canvas-ui/demo.tsx
            </span>
          </div>
          <div className="flex aspect-[2/1] items-center justify-center p-2 sm:p-4">
            <AsciiObject
              src="/assets/hero-shape.svg"
              cellSize={8}
              cellAspect={0.5}
              contrast={1.8}
              edgeContrast={4}
              exposure={1.1}
              environmentIntensity={0.6}
              floatIntensity={1.5}
              rotationIntensity={0.5}
              floatSpeed={1.5}
              scale={3.5}
              fov={50}
              cameraDistance={4.5}
              colored
              orbit
              className="size-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}