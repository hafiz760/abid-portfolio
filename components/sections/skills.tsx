"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const skillGroups = {
  "WordPress Core": [
    "Custom WordPress Development",
    "Theme & Plugin Customization",
    "Elementor Pro UI/UX",
    "Gutenberg Blocks",
    "Website Maintenance"
  ],
  Ecommerce: [
    "WooCommerce Setup",
    "Checkout Optimization",
    "Payment Gateway Integration",
    "Product Catalog Scaling"
  ],
  Performance: [
    "Page Speed Optimization",
    "Caching & CDN Strategy",
    "Security Hardening",
    "Backup & Recovery"
  ],
  Engineering: [
    "PHP",
    "MySQL",
    "JavaScript",
    "Headless WordPress + React",
    "REST APIs"
  ]
}

export default function Skills() {
  return (
    <section id="skills" className="container">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            Skills
          </p>
          <h2 className="font-display text-3xl font-semibold">
            Expertise across WordPress delivery
          </h2>
        </div>
        <Tabs defaultValue="WordPress Core" className="w-full">
          <TabsList className="flex flex-wrap gap-3 bg-transparent p-0">
            {Object.keys(skillGroups).map(group => (
              <TabsTrigger key={group} value={group}>
                {group}
              </TabsTrigger>
            ))}
          </TabsList>
          {Object.entries(skillGroups).map(([group, skills]) => (
            <TabsContent key={group} value={group} className="mt-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {skills.map(skill => (
                  <motion.div
                    key={skill}
                    whileHover={{ y: -4 }}
                    className="glass flex items-center justify-between rounded-2xl px-4 py-3"
                  >
                    <span className="text-sm font-medium">{skill}</span>
                    <Badge variant="secondary">Advanced</Badge>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </motion.div>
    </section>
  )
}
