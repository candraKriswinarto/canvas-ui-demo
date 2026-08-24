"use client"

import { Navbar } from "@/components/sections/navbar"
import { Hero } from "@/components/sections/hero"
import { Features } from "@/components/sections/features"
import { Showcase } from "@/components/sections/showcase"
import { Cta } from "@/components/sections/cta"
import { Footer } from "@/components/sections/footer"
import { Bubble } from "@/components/canvasui/Bubble"

export default function Home() {
  return (
    <Bubble
      size={5}
      trail={20}
      follow={0.4}
      blend={12}
      speed={1.5}
      refraction={70}
      dispersion={0.8}
      shine={0.2}
      rim={0.4}
      iridescence={0.8}
      intensity={0.7}
      colorA={[0.2902, 0.4549, 0.7216]}
      colorB={[0.4118, 0.4118, 0.4157]}
      tint={[1, 1, 1]}
      className="min-h-dvh"
    >
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <Showcase />
        <Cta />
      </main>
      <Footer />
    </Bubble>
  )
}