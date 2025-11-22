"use client";

import { useState, useEffect } from "react";

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section
      id="home"
      className="hero-gradient pt-32 pb-20 min-h-screen flex items-center relative overflow-hidden"
    >
      {/* Animated background dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full opacity-30 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.15}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <div
          className={`space-y-8 ${
            isLoaded ? "animate-fade-in-left" : "opacity-0"
          }`}
        >
          <div className="space-y-4">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              <span className="text-foreground">IMAGINATION</span>
              <br />
              <span className="text-primary">IS MORE</span>
              <br />
              <span className="text-foreground">IMPORTANT THAN KNOWLEDGE</span>
            </h1>
          </div>

          <div className="border-l-4 border-primary pl-6 space-y-4">
            <p className="text-lg text-muted leading-relaxed">
              Together we the people achieve more than any single person could
              ever do alone.
            </p>
          </div>

          <a  href="#about" className="w-fit bg-primary text-background px-8 py-3 font-bold rounded hover:bg-primary-dark transition-all transform hover:scale-105 flex items-center gap-2 group">
            GETTING STARTED
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </a>
        </div>

        {/* Right Image */}
        <div
          className={`relative h-96 lg:h-full min-h-[500px] ${
            isLoaded ? "animate-fade-in-right" : "opacity-0"
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-lg blur-xl" />
          <div className="relative w-full h-full bg-gradient-to-br from-secondary to-background rounded-lg overflow-hidden border border-border">
            <div className="absolute inset-0 flex items-center justify-center">
              <img
                className="w-full h-full object-contain"
                src="/personal_photo.png"
                alt=""
              />
                <div className=""></div>
            </div>
          </div>

          {/* <div className="absolute top-10 right-10 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-background font-bold animate-pulse-glow">
            01
          </div>
          <div
            className="absolute bottom-20 right-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-background font-bold animate-pulse-glow"
            style={{ animationDelay: "0.5s" }}
          >
            02
          </div> */}
        </div>
      </div>
    </section>
  );
}
