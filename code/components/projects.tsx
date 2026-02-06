"use client"

import { ExternalLink } from "lucide-react"

const projects = [
  {
    title: "Restaurant Reservation System",
    description:
      "Full-stack MERN application for managing restaurant bookings with real-time updates, user authentication, and admin dashboard.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    image: "/restaurant-booking-system-interface.jpg",
  },
  {
    title: "Weather Dashboard",
    description:
      "Real-time weather application powered by OpenWeather API. Features multiple locations, detailed forecasts, and beautiful visualizations.",
    tech: ["React", "OpenWeather API", "Chart.js"],
    image: "/weather-dashboard-app-interface.jpg",
  },
  {
    title: "Virtual Classroom with Gamified Learning",
    description:
      "Interactive learning platform with gamification elements. Features progress tracking, leaderboards, achievements, and collaborative tools.",
    tech: ["React", "Node.js", "Socket.io", "MongoDB"],
    image: "/virtual-classroom-gamified-learning-interface.jpg",
  },
]

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen flex items-center py-20 px-4">
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Featured Projects</h2>

        <div className="grid md:grid-cols-1 lg:grid-cols-1 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group grid md:grid-cols-2 gap-6 p-6 rounded-xl border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 bg-card"
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-64 md:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
              </div>

              {/* Content */}
              <div className="flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full border border-primary/20 hover:border-accent/50 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href="#"
                  className="inline-flex items-center gap-2 w-fit px-4 py-2 bg-accent/10 hover:bg-accent/20 text-accent border border-accent/30 rounded-lg font-medium transition-all duration-300"
                >
                  View Project
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
