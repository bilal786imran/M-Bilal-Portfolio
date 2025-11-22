"use client"

import { useEffect, useRef, useState } from "react"

export default function About() {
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
    <section id="about" ref={ref} className="py-20 bg-secondary/20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute left-0 top-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image and video */}
          <div className={`relative h-96 lg:h-full min-h-[500px] ${isVisible ? "animate-fade-in-left" : "opacity-0"}`}>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-lg blur-xl" />
            <div className="relative w-full h-full bg-gradient-to-br from-secondary to-background rounded-lg overflow-hidden border border-border flex items-center justify-center group cursor-pointer">
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-all" />
             <img className="w-full h-full" src="https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
              {/* <div className="absolute w-20 h-20 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-background fill-current" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div> */}
            </div>
          </div>

          {/* Right - Content */}
          <div className={`space-y-8 ${isVisible ? "animate-fade-in-right" : "opacity-0"}`}>
            <div>
              <p className="text-primary font-bold text-sm mb-2">ABOUT US</p>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Failure is the condiment <br />
                That Gives <span className="text-primary">Success</span>
              </h2>
            </div>

            <p className="text-lg text-muted leading-relaxed">
              A passionate Front-End Developer and recent graduate with hands-on experience in building responsive and user-friendly web interfaces using HTML, CSS, JavaScript, React, and Bootstrap. I enjoy turning UI designs into clean, functional layouts and writing code that is simple, optimized, and easy to maintain. I am eager to apply my skills in a professional environment, learn from real-world projects, and grow as a developer while contributing to a team’s success.
            </p>

            <a href="/M-Bilal.pdf" className="w-fit bg-primary text-background px-8 py-3 font-bold rounded hover:bg-primary-dark transition-all transform hover:scale-105 flex items-center gap-2 group">
              DOWNLOAD CV
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
