"use client"

import { ChevronDown } from "lucide-react"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 px-4 overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl -z-10 animate-pulse" />

      <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          <span className="block">Hey, I'm</span>
          <span className="block bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Manohar karmakar
          </span>
        </h1>

        <p className="text-2xl md:text-3xl font-light text-muted-foreground">Web Developer & Coding Enthusiast</p>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          I design and build modern, user-friendly websites using the MERN stack. Passionate about creating innovative
          digital experiences.
        </p>

        <Link
          href="#projects"
          className="inline-flex items-center justify-center px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 animate-glow"
        >
          View My Work
        </Link>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-accent" size={24} />
        </div>
      </div>
    </section>
  )
}
