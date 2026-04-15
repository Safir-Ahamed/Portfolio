import { Code2, Briefcase, Globe, Target } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="border-t border-border bg-background py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-2">
            <Target className="w-6 h-6 text-primary" />
            <span className="font-bold text-lg tracking-tight">
              SAFIR<span className="text-secondary">.dev</span>
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a href="https://github.com/safirahamed" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <Code2 className="w-5 h-5" />
              <span className="sr-only">GitHub</span>
            </a>
            <a href="https://linkedin.com/in/safirahamed" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <Briefcase className="w-5 h-5" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href="https://twitter.com/safirahamed" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <Globe className="w-5 h-5" />
              <span className="sr-only">Twitter</span>
            </a>
          </div>

        </div>
        
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>© {currentYear} Safir Ahamed. Built with Next.js, Tailwind & Framer Motion.</p>
        </div>
      </div>
    </footer>
  )
}
