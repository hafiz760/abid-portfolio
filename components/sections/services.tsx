"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    title: "WordPress Development",
    description: "Custom themes, plugins, and tailored CMS builds."
  },
  {
    title: "WooCommerce Stores",
    description: "Conversion-focused ecommerce setups with payment flows."
  },
  {
    title: "Performance Optimization",
    description: "Speed audits, caching strategy, and SEO-ready tuning."
  },
  {
    title: "SEO Setup",
    description: "On-page structure, schema, and technical SEO foundations."
  },
  {
    title: "Maintenance & Security",
    description: "Updates, backups, and proactive security monitoring."
  }
]

export default function Services() {
  return (
    <section id="services" className="container">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            Services
          </p>
          <h2 className="font-display text-3xl font-semibold">
            How I support your business
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map(service => (
            <motion.div key={service.title} whileHover={{ y: -4 }}>
              <Card className="glass h-full border-white/50">
                <CardContent className="space-y-3 p-6">
                  <h3 className="text-lg font-semibold">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
