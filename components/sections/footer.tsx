import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-10 sm:flex-row sm:justify-between sm:py-12 lg:px-8">
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <div className="flex items-center gap-2 text-sm font-semibold tracking-tight">
            <span className="flex size-6 items-center justify-center rounded-lg border border-border bg-gradient-to-br from-zinc-500 to-zinc-700 text-[8px] font-bold text-white">
              C
            </span>
            Canvas
          </div>
          <p className="text-xs text-muted-foreground">
            Modern UI components for the web.
          </p>
        </div>

        <div className="flex items-center gap-6 text-xs text-muted-foreground">
          <Link
            href="https://github.com"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </Link>
          <Link
            href="/docs"
            className="transition-colors hover:text-foreground"
          >
            Documentation
          </Link>
          <span>&copy; {new Date().getFullYear()} Canvas UI</span>
        </div>
      </div>
    </footer>
  )
}