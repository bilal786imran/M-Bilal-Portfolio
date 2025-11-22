"use client"

import { useEffect, useRef, useState } from "react"

const projects = [
  { title: "Menu by Simon Jensen", category: "Design" },
  { title: "Menu by Simon Jensen", category: "Development" },
  { title: "Menu by Simon Jensen", category: "Branding" },
  { title: "Menu by Simon Jensen", category: "Design" },
  { title: "Menu by Simon Jensen", category: "Development" },
]

export default function Portfolio() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="portfolio" ref={ref} className="py-20 bg-secondary/20 relative overflow-hidden">
      <div className="absolute left-0 top-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <p className="text-primary font-bold text-sm mb-2">OUR PROJECTS</p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Latest Working <span className="text-primary">Project</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sint ratione reprehenderit
          </p>
        </div>

        {/* Projects Grid */}
        <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 ${isVisible ? "stagger-children" : "opacity-0"}`}>
          {projects.map((project, index) => (
            <div
              key={index}
              className="group cursor-pointer overflow-hidden rounded-lg border border-border hover:border-primary transition-all"
            >
              <div className="relative h-72 bg-gradient-to-br from-secondary to-background flex items-center justify-center overflow-hidden">
                <div className="text-6xl opacity-20 group-hover:scale-110 transition-transform duration-500">🎨</div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="bg-primary text-background px-6 py-2 rounded font-bold hover:bg-primary-dark transition-all">
                    View Project
                  </button>
                </div>
              </div>
              <div className="p-6 bg-secondary/50">
                <p className="text-primary text-sm font-bold mb-2">{project.category}</p>
                <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
