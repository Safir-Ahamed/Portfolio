"use client"

import { motion } from "framer-motion"
import { Code2, Server, BrainCircuit } from "lucide-react"

export function About() {
  const cards = [
    {
      icon: <Server className="w-8 h-8 text-primary" />,
      title: "Cloud Infrastructure",
      description: "Designing resilient, scalable, and secure cloud architectures using AWS.",
    },
    {
      icon: <BrainCircuit className="w-8 h-8 text-secondary" />,
      title: "AI Integration",
      description: "Deploying and integrating large language models and machine learning workflows.",
    },
    {
      icon: <Code2 className="w-8 h-8 text-blue-400" />,
      title: "Full-Stack Ops",
      description: "Bridging the gap between development and operations with modern tooling.",
    },
  ]

  return (
    <section id="about" className="py-24 relative bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">About <span className="text-primary">Me</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-8" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6 text-lg text-muted-foreground"
          >
            <p>
              I am a dedicated Cloud and AI Engineer with a profound passion for building scalable, highly available systems and intelligent AI-driven applications. My journey involves orchestrating robust infrastructure on platforms like AWS while leveraging the power of modern machine learning techniques.
            </p>
            <p>
              Over the past few months, I've immersed myself in cutting-edge projects involving generative AI, observability stacks, and automated cloud workflows. I thrive at the intersection of infrastructure scalability and artificial intelligence.
            </p>
            <div className="pt-4">
              <a href="#contact" className="text-secondary hover:text-primary transition-colors font-semibold flex items-center gap-2">
                Let's build the future together →
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {cards.map((card, idx) => (
              <div 
                key={idx} 
                className={`p-6 rounded-2xl bg-card border border-border shadow-sm hover:shadow-primary/20 hover:border-primary/50 transition-all ${idx === 2 ? 'sm:col-span-2' : ''}`}
              >
                <div className="mb-4">{card.icon}</div>
                <h3 className="font-semibold text-xl mb-2 text-card-foreground">{card.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {card.description}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
