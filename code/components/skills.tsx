"use client"

import { Code2, Database, GitBranch, Zap } from "lucide-react"

const skills = [
  {
    icon: Code2,
    name: "HTML & CSS",
    description: "Semantic markup and responsive design",
  },
  {
    icon: Zap,
    name: "JavaScript",
    description: "Modern ES6+ and interactive functionality",
  },
  {
    icon: Code2,
    name: "React",
    description: "Component-based UI with hooks and state management",
  },
  {
    icon: Zap,
    name: "Node.js",
    description: "Server-side development and APIs",
  },
  {
    icon: Code2,
    name: "Express",
    description: "Backend frameworks and REST APIs",
  },
  {
    icon: Database,
    name: "MongoDB",
    description: "NoSQL database design and optimization",
  },
  {
    icon: GitBranch,
    name: "GitHub",
    description: "Version control and collaboration",
  },
  {
    icon: Zap,
    name: "Full Stack",
    description: "End-to-end application development",
  },
]

export default function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen flex items-center py-20 px-4 bg-gradient-to-b from-transparent via-primary/5 to-transparent"
    >
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Core Skills</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon
            return (
              <div
                key={index}
                className="p-6 rounded-xl bg-card border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 group cursor-pointer"
              >
                <div className="mb-4 p-3 bg-primary/10 w-fit rounded-lg group-hover:bg-accent/10 transition-colors">
                  <Icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{skill.name}</h3>
                <p className="text-sm text-muted-foreground">{skill.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
