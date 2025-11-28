"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] gradient-glow opacity-30 pointer-events-none" />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 backdrop-blur-sm border border-border/50 mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm text-muted-foreground">Introducing the future of web development</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-balance mb-6 animate-in fade-in slide-in-from-top-6 duration-1000">
            Build the web at <span className="text-gradient">lightning speed</span>
          </h1>

          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground text-balance mb-10 max-w-3xl mx-auto leading-relaxed animate-in fade-in slide-in-from-top-8 duration-1000 delay-150">
            The complete platform to build, deploy, and scale modern web applications. Ship faster with tools your team
            will love.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-top-10 duration-1000 delay-300">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 transition-all duration-300 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/50 hover:scale-105 group px-8 h-12 text-base"
            >
              Start Now
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto bg-background/50 backdrop-blur-sm border-border/50 hover:bg-muted/50 hover:border-border transition-all duration-300 hover:scale-105 group px-8 h-12 text-base"
            >
              <Play className="mr-2 w-4 h-4" />
              Watch Demo
            </Button>
          </div>

          <div className="mt-16 animate-in fade-in duration-1000 delay-500">
            <p className="text-sm text-muted-foreground mb-6">Trusted by teams at</p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-50">
              <div className="text-xl font-semibold">Vercel</div>
              <div className="text-xl font-semibold">Next.js</div>
              <div className="text-xl font-semibold">Stripe</div>
              <div className="text-xl font-semibold">OpenAI</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
