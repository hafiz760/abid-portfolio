"use client"

import { useEffect, useState } from "react"
import { Sun, Moon, Menu } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" }
]

export default function Navbar() {
  const { theme, setTheme } = useTheme()
  const [active, setActive] = useState("home")
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const offsets = sections
        .map(section => {
          const element = document.getElementById(section.id)
          if (!element) return { id: section.id, top: 0 }
          return { id: section.id, top: element.getBoundingClientRect().top }
        })
        .filter(section => section.top <= 200)

      if (offsets.length > 0) {
        setActive(offsets[offsets.length - 1].id)
      }
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-border/60 bg-white/70 backdrop-blur-xl dark:bg-slate-950/80">
      <nav className="container flex items-center justify-between py-4">
        <a
          href="#home"
          className="font-display text-lg font-semibold tracking-tight"
        >
          Muhammad Abid Ijaz
        </a>
        <div className="hidden items-center gap-8 text-sm font-medium lg:flex">
          {sections.map(section => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`transition-colors hover:text-primary ${
                active === section.id
                  ? "text-primary"
                  : "text-muted-foreground"
              }`}
            >
              {section.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            className="hidden lg:inline-flex"
            onClick={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            onClick={() => setOpen(prev => !prev)}
            aria-label="Toggle menu"
          >
            <Menu size={18} />
          </Button>
        </div>
      </nav>
      {open ? (
        <div className="border-t border-border/60 bg-white/90 px-6 py-4 text-sm dark:bg-slate-950/90 lg:hidden">
          <div className="flex flex-col gap-4">
            {sections.map(section => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`transition-colors ${
                  active === section.id
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
                onClick={() => setOpen(false)}
              >
                {section.label}
              </a>
            ))}
            <Button
              variant="outline"
              size="sm"
              className="w-fit"
              onClick={() =>
                setTheme(theme === "dark" ? "light" : "dark")
              }
            >
              {theme === "dark" ? "Light Mode" : "Dark Mode"}
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  )
}
