"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-background/60 backdrop-blur-xl border-b border-border/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-12">
              <Link href="/" className="flex items-center gap-2 group">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg transition-transform group-hover:scale-110" />
                <span className="text-xl font-semibold">Nexus</span>
              </Link>

              <div className="hidden md:flex items-center gap-8">
                <Link
                  href="#home"
                  className="text-sm text-muted-foreground hover:text-foreground transition-all duration-300 hover:scale-105"
                >
                  Home
                </Link>
                <Link
                  href="#features"
                  className="text-sm text-muted-foreground hover:text-foreground transition-all duration-300 hover:scale-105"
                >
                  Features
                </Link>
                <Link
                  href="#pricing"
                  className="text-sm text-muted-foreground hover:text-foreground transition-all duration-300 hover:scale-105"
                >
                  Pricing
                </Link>
                <Link
                  href="#about"
                  className="text-sm text-muted-foreground hover:text-foreground transition-all duration-300 hover:scale-105"
                >
                  About
                </Link>
                <Link
                  href="#contact"
                  className="text-sm text-muted-foreground hover:text-foreground transition-all duration-300 hover:scale-105"
                >
                  Contact
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Button className="hidden md:flex bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 transition-all duration-300 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-105">
                Get Started
              </Button>

              <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl pt-20 px-6 md:hidden animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-6">
            <Link
              href="#home"
              className="text-lg text-foreground hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="#features"
              className="text-lg text-foreground hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Features
            </Link>
            <Link
              href="#pricing"
              className="text-lg text-foreground hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Pricing
            </Link>
            <Link
              href="#about"
              className="text-lg text-foreground hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="#contact"
              className="text-lg text-foreground hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <Button
              className="w-full bg-gradient-to-r from-purple-500 to-blue-500 mt-4"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Started
            </Button>
          </div>
        </div>
      )}
    </>
  )
}
