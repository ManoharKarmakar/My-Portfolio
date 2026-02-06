"use client";

import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
              Manohar Karmakar
            </h3>
            <p className="text-muted-foreground text-sm">
              Web Developer & Coding Enthusiast
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#about"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  About Me
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://github.com/ManoharKarmakar"
                aria-label="GitHub"
                className="p-2 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/manohar-karmakar-6330bb37a/"
                aria-label="LinkedIn"
                className="p-2 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all"
              >
                <Linkedin size={20} />
              </a>
              {/* <a
                href="https://leetcode.com/rpal15076/"
                aria-label="LeetCode"
                className="p-2 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5"
                >
                  <path d="M14.73 2.3a1 1 0 0 1 1.41 0l5.56 5.56a1 1 0 0 1 0 1.41L15.27 15.7a1 1 0 0 1-1.41-1.41L18.73 9l-4.87-4.88a1 1 0 0 1 0-1.41zM9.27 6.88a1 1 0 0 1 1.41 0L14.73 11l-4.05 4.12a1 1 0 1 1-1.41-1.41L11.91 11 9.27 8.29a1 1 0 0 1 0-1.41zM2.3 12a9.7 9.7 0 0 1 9.7-9.7h.23a1 1 0 0 1 0 2H12A7.7 7.7 0 1 0 19.7 12a7.67 7.67 0 0 0-2.19-5.36 1 1 0 0 1 1.41-1.41A9.67 9.67 0 0 1 21.7 12a9.7 9.7 0 1 1-19.4 0z" />
                </svg>
              </a> */}

              <a
                href="mailto:rajeshpal123.in@gmail.com?subject=Hello%20Rajesh%20Pal&body=Hi%20Rajesh%2C%0AI%20visited%20your%20portfolio%20website%20and..."
                aria-label="Email"
                className="p-2 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
          <p>© {currentYear} Manohar Karmakar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
