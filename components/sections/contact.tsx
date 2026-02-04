"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function Contact() {
  return (
    <section id="contact" className="container">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]"
      >
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            Contact
          </p>
          <h2 className="font-display text-3xl font-semibold">
            Let&apos;s talk about your next build
          </h2>
          <p className="text-muted-foreground">
            Share your project goals and timelines. I&apos;ll respond with a clear
            scope, timeline, and the best next steps.
          </p>
          <div className="space-y-2 text-sm font-medium">
            <p>Email: hello@abid.dev</p>
            <p>Phone: +92 300 0000000</p>
          </div>
        </div>
        <Card className="glass border-white/50">
          <CardContent className="space-y-4 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Name</label>
                <input
                  className="h-11 w-full rounded-xl border border-white/40 bg-white/70 px-3 text-sm outline-none ring-primary/30 focus:ring-2 dark:bg-slate-900/60"
                  placeholder="Your name"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <input
                  className="h-11 w-full rounded-xl border border-white/40 bg-white/70 px-3 text-sm outline-none ring-primary/30 focus:ring-2 dark:bg-slate-900/60"
                  placeholder="you@email.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Project details</label>
              <textarea
                className="min-h-[140px] w-full rounded-xl border border-white/40 bg-white/70 px-3 py-2 text-sm outline-none ring-primary/30 focus:ring-2 dark:bg-slate-900/60"
                placeholder="Tell me about the website, timeline, and goals."
              />
            </div>
            <Button size="lg" className="w-full">
              Send Message
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  )
}
