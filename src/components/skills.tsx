"use client"

import { motion } from "framer-motion"
import { Cloud, Cpu, Layout, Terminal } from "lucide-react"

export function Skills() {
  const skillCategories = [
    {
      title: "Cloud & DevOps",
      icon: <Cloud className="w-6 h-6 text-primary" />,
      skills: ["AWS (EC2, S3, IAM)", "Docker & Compose", "Linux/Bash", "Nginx", "Grafana", "Prometheus", "Loki"],
    },
    {
      title: "AI & Machine Learning",
      icon: <Cpu className="w-6 h-6 text-secondary" />,
      skills: ["Generative AI", "LLM Integration (Gemini)", "Prompt Engineering", "Python", "Data Processing", "AI Agents"],
    },
    {
      title: "Web Technologies",
      icon: <Layout className="w-6 h-6 text-blue-400" />,
      skills: ["Next.js", "React", "Tailwind CSS", "JavaScript/TypeScript", "HTML/CSS"],
    },
    {
      title: "Backend & Systems",
      icon: <Terminal className="w-6 h-6 text-purple-400" />,
      skills: ["RESTful APIs", "System Design", "YAML/JSON Config", "Log Management", "Observability Stacks"],
    },
  ]

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Core <span className="text-primary">Skills</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-muted rounded-lg shrink-0">
                  {category.icon}
                </div>
                <h3 className="font-semibold text-lg">{category.title}</h3>
              </div>
              <ul className="space-y-3">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary mr-3" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
