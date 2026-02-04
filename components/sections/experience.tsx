"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"

const experiences = [
  {
    role: "Senior WordPress Developer",
    company: "Xero Bit Technology",
    period: "Jan 2023 – May 2024",
    highlights: [
      "Led complex WordPress platforms including marketplaces and booking systems.",
      "Built custom themes, plugins, and Gutenberg editors for logistics operations.",
      "Integrated maps, real-time chat, referral systems, and REST API workflows.",
      "Drove code reviews and agile delivery standards."
    ]
  },
  {
    role: "Web Developer (JavaScript)",
    company: "RedFireAI",
    period: "Mar 2021 – Nov 2022",
    highlights: [
      "Built responsive web apps with HTML, CSS, and JavaScript.",
      "Delivered new features, debugging, and security best practices.",
      "Improved UX reliability across product releases."
    ]
  },
  {
    role: "Junior Software Engineer",
    company: "Sinaco Engineers (PVT) LTD",
    period: "Feb 2022 – Jan 2023",
    highlights: [
      "Developed ERP modules and frontend components with JS and Bootstrap.",
      "Implemented Node.js backend services and AWS server security.",
      "Collaborated across engineering and product stakeholders."
    ]
  }
]

export default function Experience() {
  return (
    <section id="experience" className="container">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            Experience
          </p>
          <h2 className="font-display text-3xl font-semibold">
            Recent roles and impact
          </h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {experiences.map(experience => (
            <Card key={experience.company} className="glass border-white/50">
              <CardContent className="space-y-4 p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {experience.period}
                  </p>
                  <h3 className="text-lg font-semibold">{experience.role}</h3>
                  <p className="text-sm text-muted-foreground">
                    {experience.company}
                  </p>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {experience.highlights.map(item => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
