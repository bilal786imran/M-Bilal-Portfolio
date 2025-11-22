"use client"

import { useEffect, useRef, useState } from "react"

const services = [
  {
    icon: "📄",
    title: "HTML Development",
    description:
      "Semantic, accessible, and well-structured HTML markup for SEO-friendly and maintainable web pages.",
  },
  {
    icon: "🎨",
    title: "CSS & Layouts",
    description:
      "Responsive layouts, modern CSS techniques (Flexbox, Grid), and maintainable styling for pixel-perfect designs.",
  },
  {
    icon: "⚙️",
    title: "JavaScript Interactivity",
    description:
      "Clean and performant JavaScript to build interactive UI features, client-side logic, and DOM-driven behaviors.",
  },
  {
    icon: "⚛️",
    title: "React / Front-End",
    description:
      "Component-driven UIs using React (functional components, hooks) for scalable, reusable, and reactive front-ends.",
  },
];


export default function Services() {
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
    <section id="services" ref={ref} className="py-20 relative overflow-hidden">
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <p className="text-primary font-bold text-sm mb-2">OUR SERVICES</p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            What We <span className="text-primary">Do</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            I provide front-end development services using HTML for clean structure, CSS for responsive and modern designs, JavaScript for interactive and dynamic functionality, and React for building fast, scalable, and component-based user interfaces. My goal is to create visually appealing, user-friendly, and high-performance websites.
          </p>
        </div>

        {/* Services Grid */}
        <div className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 ${isVisible ? "stagger-children" : "opacity-0"}`}>
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-secondary/50 border border-border rounded-lg p-8 hover:border-primary transition-all hover:bg-secondary/80 hover:shadow-lg hover:shadow-primary/20 group cursor-pointer"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{service.icon}</div>
              <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">{service.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
