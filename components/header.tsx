"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

interface HeaderProps {
  scrollY: number
}

export default function Header({ scrollY }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    setIsScrolled(scrollY > 50)
  }, [scrollY])

  const links = [
    { href: "#home", label: "HOME" },
    { href: "#about", label: "ABOUT" },
    { href: "#services", label: "SERVICE" },
    // { href: "#portfolio", label: "PORTFOLIO" },
   // { href: "#pages", label: "PAGES" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      {/* Top banner */}
    {/*    <div className="bg-primary text-background text-sm py-2 px-4 flex justify-between items-center">
        <span className="flex items-center gap-2">
          <span>✨ ELEMENTOR IS GREAT WORDPRESS...</span>
        </span>
        <button className="text-background hover:opacity-80">→</button>
      </div>
*/}
      {/* Main header */}
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2 animate-fade-in-left">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center font-bold text-background">
            B
          </div>
          <span className="text-xl font-bold text-foreground">Portfolio</span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        {/* Right side actions */}
        <div className="hidden lg:flex items-center gap-4">
        {/*  <input
            type="text"
            placeholder="Search"
            className="bg-secondary border border-border rounded px-3 py-2 text-sm text-foreground placeholder-muted focus:outline-none focus:border-primary transition-all"
          />
          <button className="text-primary hover:text-primary-dark transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6z"
              />
            </svg>
          </button> */}
          <a href="#contact" className="bg-primary text-background px-4 py-2 rounded font-medium hover:bg-primary-dark transition-all">
            Contact Me
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-primary">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-secondary border-t border-border p-4 space-y-2 animate-slide-in">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block text-foreground hover:text-primary py-2 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <button className="w-full bg-primary text-background py-2 rounded font-medium hover:bg-primary-dark transition-all mt-4">
            Contact Me
          </button>
        </div>
      )}
    </header>
  )
}
