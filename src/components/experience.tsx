"use client"

import { motion } from "framer-motion"
import { Briefcase, GraduationCap, Award } from "lucide-react"

export function Experience() {
  const experiences = [
    {
      role: "Cloud and AI Engineer",
      company: "Cloudviyug Technologies",
      date: "Nov 2025 - Present",
      description: "Engineering robust cloud solutions and integrating advanced artificial intelligence models. Developing backend infrastructure for AI-driven platforms like OpsAI.",
      icon: <Briefcase className="w-5 h-5" />,
      color: "bg-primary text-primary-foreground",
    },
    {
      role: "AWS re/Start Intern",
      company: "AWS Training Program",
      date: "3 Months",
      description: "Completed intensive training in AWS cloud computing fundamentals, covering Linux, Python, networking, security, and relational databases. Hands-on experience with EC2, S3, and IAM architecture.",
      icon: <Award className="w-5 h-5" />,
      color: "bg-blue-500 text-white",
    },
    {
      role: "AI/ML Intern",
      company: "Technology Internship",
      date: "3 Months",
      description: "Focused on machine learning principles, data preprocessing, and model training. Worked on deploying predictive models and exploring generative AI concepts for real-world applications.",
      icon: <GraduationCap className="w-5 h-5" />,
      color: "bg-secondary text-secondary-foreground",
    },
  ]

  return (
    <section id="experience" className="py-24 relative bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Experience & <span className="text-primary">Internships</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="relative border-l-2 border-border/50 ml-4 md:ml-0 md:left-1/2 md:-translate-x-1/2">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`mb-12 relative flex items-center md:justify-between w-full ${
                index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"
              }`}
            >
              <div className="absolute left-[-2rem] md:left-1/2 md:-ml-[1.125rem] w-9 h-9 rounded-full border-4 border-background flex items-center justify-center shadow-sm z-10 ${exp.color} overflow-hidden">
                <div className={`w-full h-full flex items-center justify-center ${exp.color}`}>
                  {exp.icon}
                </div>
              </div>

              <div className={`md:w-[calc(50%-2rem)] ml-6 md:ml-0 ${index % 2 === 0 ? "" : "md:text-right"}`}>
                <div className="bg-card p-6 rounded-2xl border border-border hover:border-primary/50 transition-colors shadow-sm">
                  <span className="text-secondary font-semibold text-sm mb-2 block">{exp.date}</span>
                  <h3 className="text-xl font-bold text-foreground mb-1">{exp.role}</h3>
                  <h4 className="text-md font-medium text-muted-foreground mb-4">{exp.company}</h4>
                  <p className="text-sm text-muted-foreground">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
