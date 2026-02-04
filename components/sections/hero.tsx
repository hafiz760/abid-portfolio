"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section id="home" className="container">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-muted-foreground">
            WordPress Developer
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight text-foreground md:text-5xl">
            Muhammad Abid Ijaz builds premium WordPress experiences that
            convert.
          </h1>
          <p className="text-lg text-muted-foreground">
            3+ years of delivering custom WordPress platforms, WooCommerce
            stores, and performance-driven sites with clean UI and SEO-ready
            structure.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" asChild>
              <a href="#projects">View Projects</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#contact">Contact Me</a>
            </Button>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="glass rounded-3xl border border-white/40 bg-surface-gradient p-8 shadow-glow"
        >
          <div className="space-y-6">
            <div className="rounded-2xl border border-white/40 bg-white/60 p-6 shadow-soft dark:bg-slate-900/60">
              <p className="text-sm font-semibold uppercase text-muted-foreground">
                Specialty
              </p>
              <p className="mt-2 text-lg font-semibold">
                Custom WordPress, Elementor Pro, WooCommerce, Performance
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {["SEO-Ready Builds", "Secure Deployments", "Client First UX", "Headless WP"].map(
                item => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/40 bg-white/70 p-4 text-sm font-medium shadow-soft dark:bg-slate-900/60"
                  >
                    {item}
                  </div>
                )
              )}
            </div>
            <div className="rounded-2xl border border-white/40 bg-white/60 p-6 dark:bg-slate-900/60">
              <p className="text-sm text-muted-foreground">Availability</p>
              <p className="mt-1 text-lg font-semibold">Open for new projects</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
