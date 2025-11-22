"use client";

import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

export default function Footer() {
  const socialLinks = [
    {
      icon: <FaLinkedinIn />,
      url: "https://www.linkedin.com/in/bilal-imran-288545302/",
    },
    { icon: <FaInstagram />, url: "https://www.instagram.com/bilal_sheikh_3112/?next=%2F" },
    { icon: <FaWhatsapp />, url: "https://wa.me/03004159601" }, // Replace with your number
  ];

  return (
    <footer className="bg-secondary border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center font-bold text-background text-sm">
                G
              </div>
              <span className="font-bold">GLINT</span>
            </div>
            <p className="text-sm text-muted leading-relaxed">
              Creative portfolio showcasing digital excellence and innovative
              design solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-foreground">QUICK LINKS</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <a
                  href="#about"
                  className="hover:text-primary transition-colors"
                >
                  About Me
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-primary transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#portfolio"
                  className="hover:text-primary transition-colors"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  className="hover:text-primary transition-colors"
                >
                  Testimonials
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4 text-foreground">SERVICES</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Branding Design
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  UI & UX Design
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Web Design
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Illustration
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold mb-4 text-foreground">FOLLOW US</h4>
            <div className="flex gap-4">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-border rounded-full flex items-center justify-center hover:border-primary hover:text-primary transition-all text-sm"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-muted">
          <p>Copyright © 2025 by Glint all right reserved</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
