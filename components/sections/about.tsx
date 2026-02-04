"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function About() {
  return (
    <section id="about" className="container">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]"
      >
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            About
          </p>
          <h2 className="font-display text-3xl font-semibold">
            Professional summary
          </h2>
          <p className="text-muted-foreground">
            I translate business goals into polished WordPress experiences that
            are fast, secure, and easy to maintain. From Elementor-based builds
            to headless WordPress with React, I deliver scalable solutions with
            clean UX and measurable results.
          </p>
        </div>
        <Card className="glass border-white/50">
          <CardHeader>
            <CardTitle>Career overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              Experienced WordPress developer with 3+ years focused on custom
              websites, WooCommerce, performance optimization, and SEO-first
              structure. Strong communicator with a track record of premium
              client delivery.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                "Custom WordPress platforms",
                "Elementor Pro UI/UX",
                "WooCommerce growth",
                "Security & maintenance",
                "Performance optimization",
                "Headless WordPress"
              ].map(item => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/50 bg-white/70 p-3 text-sm font-medium text-foreground dark:bg-slate-900/60"
                >
                  {item}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  )
}
