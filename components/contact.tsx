"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, Phone, Linkedin, MapPin } from "lucide-react";

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const contactItems = [
    {
      icon: Phone,
      label: "Phone",
      value: "+92 300-4159601",
      href: "0300-4159601",
      delay: "delay-0",
    },
    {
      icon: Mail,
      label: "Email",
      value: "bilalimran3112002@gmail.com",
      href: "mailto:bilalimran3112002@gmail.com",
      delay: "delay-100",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "bilal-imran-288545302",
      href: "https://www.linkedin.com/in/bilal-imran-288545302/",
      delay: "delay-200",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Lahore, Pakistan",
      href: "#",
      delay: "delay-300",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-24 bg-background border-t border-border"
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-20">
          <div
            className={`inline-block mb-4 transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
          >
            <span className="text-primary text-sm font-bold tracking-widest">
              GET IN TOUCH
            </span>
          </div>
          <h2
            className={`text-5xl md:text-6xl font-bold text-foreground mb-6 transition-all duration-700 delay-100 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
          >
            Let's Create Something
            <br />
            <span className="text-primary">Amazing Together</span>
          </h2>
          <p
            className={`text-lg text-muted max-w-2xl mx-auto transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
          >
            Ready to bring your vision to life? Reach out and let's discuss how
            I can help you achieve your goals.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <a
                key={index}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  item.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className={`group p-8 bg-secondary border border-border rounded-lg hover:border-primary transition-all duration-500 hover:shadow-lg hover:shadow-primary/20 ${
                  isVisible
                    ? `opacity-100 translate-y-0 ${item.delay}`
                    : "opacity-0 translate-y-8"
                } transition-all duration-700`}
              >
                <div className="flex flex-col h-full">
                  {/* Icon */}
                  <div className="mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>

                  {/* Label */}
                  <h3 className="text-sm font-bold text-muted mb-2 uppercase tracking-wide">
                    {item.label}
                  </h3>

                  {/* Value */}
                  <p className="text-foreground font-semibold group-hover:text-primary transition-colors duration-300">
                    {item.value}
                  </p>
                </div>

                {/* Hover Arrow */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg
                    className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </a>
            );
          })}
        </div>

        {/* CTA Button */}
        {/* <div
          className={`text-center transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <a
            href="mailto:hello@glint.design"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-background font-bold rounded-lg hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-1"
          >
            Start a Project
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </a>
        </div> */}
      </div>
    </section>
  );
}
