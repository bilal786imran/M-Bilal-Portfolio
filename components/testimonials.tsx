"use client";

import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    quote:
      "Working with Bilal was a great experience. He delivered clean and responsive pages exactly as I wanted, and communicated very clearly throughout the process.",
    author: "Ayesha Khan",
    location: "Karachi, Pakistan",
  },
  {
    quote:
      "Bilal has a good understanding of HTML, CSS, and JavaScript. He completed the project on time and made helpful suggestions to improve the design.",
    author: "Hassan Raza",
    location: "Lahore, Pakistan",
  },
  {
    quote:
      "Great work! Bilal developed a smooth and modern front-end layout for my website. The UI was clean, and he paid attention to all the small details.",
    author: "Sara Ahmed",
    location: "Islamabad, Pakistan",
  },
];


export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="testimonials"
      ref={ref}
      className="py-20 relative overflow-hidden"
    >
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div
          className={`text-center mb-16 ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <p className="text-primary font-bold text-sm mb-2">TESTIMONIALS</p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Happy Clients <span className="text-primary">To Says</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            See what my clients have to say about my work. I strive to deliver clean, responsive, and user-friendly websites using HTML, CSS, JavaScript, and React.  
            Every project is completed with attention to detail, creativity, and a focus on providing an excellent experience for both the client and the end user.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div
          className={`grid md:grid-cols-3 gap-8 ${
            isVisible ? "stagger-children" : "opacity-0"
          }`}
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-secondary/50 border border-border rounded-lg p-8 hover:border-primary transition-all hover:bg-secondary/80"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-primary">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-muted mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </p>
              <div>
                <p className="font-bold text-foreground">
                  {testimonial.author}
                </p>
                <p className="text-sm text-muted">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
