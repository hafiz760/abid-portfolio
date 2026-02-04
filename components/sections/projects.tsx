"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "Marketplace & Booking Suite",
    description:
      "Multi-vendor marketplace with booking workflows, custom dashboards, and automated vendor onboarding.",
    stack: ["WordPress", "WooCommerce", "Elementor", "Custom Plugins"],
    details:
      "Delivered a scalable marketplace that includes booking logic, vendor analytics, and automated commission payouts with secure role management."
  },
  {
    title: "Logistics Operations Hub",
    description:
      "Custom WordPress platform for parking, logistics, and warehouse operations with real-time updates.",
    stack: ["WordPress", "REST APIs", "Maps", "Gutenberg"],
    details:
      "Built modular themes and plugins that support logistics workflows, live location tracking, and role-based dashboards for dispatch teams."
  },
  {
    title: "Headless WordPress Portal",
    description:
      "React-powered frontend with WordPress as the CMS, optimized for speed and SEO.",
    stack: ["Headless WP", "React", "REST API", "SEO"],
    details:
      "Architected a decoupled setup with API caching, optimized templates, and a tailored content editing experience for non-technical teams."
  }
]

export default function Projects() {
  return (
    <section id="projects" className="container">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            Projects
          </p>
          <h2 className="font-display text-3xl font-semibold">
            Featured solutions and builds
          </h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map(project => (
            <Dialog key={project.title}>
              <DialogTrigger asChild>
                <motion.div whileHover={{ y: -6 }}>
                  <Card className="glass h-full cursor-pointer border-white/50 transition-shadow hover:shadow-glow">
                    <CardContent className="flex h-full flex-col gap-5 p-6">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                          Case Study
                        </span>
                        <Badge>WordPress</Badge>
                      </div>
                      <div className="space-y-3">
                        <h3 className="text-xl font-semibold">
                          {project.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {project.description}
                        </p>
                      </div>
                      <div className="mt-auto flex flex-wrap gap-2">
                        {project.stack.map(item => (
                          <Badge key={item} variant="outline">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </DialogTrigger>
              <DialogContent className="max-w-lg">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {project.details}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map(item => (
                      <Badge key={item} variant="secondary">
                        {item}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="outline" size="sm">
                    View Deliverables
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
