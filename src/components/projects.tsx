"use client"

import { motion } from "framer-motion"
import { ExternalLink, Code2, Folder } from "lucide-react"

export function Projects() {
  const projects = [
    {
      title: "OpsAI",
      description: "An advanced, AI-powered observability stack designed for automated incident RCA generation and tracking. Integrates Prometheus, Loki, Grafana, OpenSearch, and advanced large language models to securely analyze logs and metrics in real-time.",
      tags: ["Next.js", "Docker", "Prometheus", "Loki", "LLM Integration", "AWS"],
      github: "https://github.com/",
      live: "https://github.com/",
      featured: true,
    },
    {
      title: "Cloud-Agent",
      description: "An intelligent AWS operations assistant that dynamically translates natural language queries into automated infrastructure actions. Streamlines cloud management, resource provisioning, and performance monitoring.",
      tags: ["Python", "AWS SDK", "Agentic AI", "Lambda", "Terraform"],
      github: "https://github.com/",
      live: "https://github.com/",
      featured: true,
    },
  ]

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured <span className="text-primary">Projects</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="group relative bg-card rounded-2xl overflow-hidden border border-border shadow-lg hover:shadow-primary/10 transition-all hover:-translate-y-2"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-primary/10 text-primary rounded-xl">
                    <Folder className="w-8 h-8" />
                  </div>
                  <div className="flex gap-3">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                      <Code2 className="w-6 h-6" />
                    </a>
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-secondary transition-colors">
                      <ExternalLink className="w-6 h-6" />
                    </a>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-muted-foreground mb-6 line-clamp-4">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-muted text-muted-foreground text-xs font-mono rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
