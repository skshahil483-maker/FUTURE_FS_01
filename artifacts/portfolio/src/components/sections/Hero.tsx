import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download, ChevronRight, Mail } from "lucide-react";

export function Hero() {
  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="min-h-[100dvh] flex items-center pt-16 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[150px]" />
      </div>

      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6"
        >
          <div>
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-medium mb-4"
            >
              Available for new opportunities
            </motion.span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]" data-testid="hero-title">
              Hi, I'm <span className="text-primary">Shahil</span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-muted-foreground mt-2" data-testid="hero-subtitle">
              Full Stack Developer <br />& AI Enthusiast
            </h2>
          </div>
          
          <p className="text-lg text-muted-foreground max-w-[500px]" data-testid="hero-description">
            Building scalable web applications, AI-powered solutions, and user-focused digital experiences from Andhra Pradesh, India.
          </p>

          <div className="flex flex-wrap gap-4 mt-2">
            <Button size="lg" onClick={() => scrollTo("#projects")} data-testid="btn-view-work">
              View My Work <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" asChild data-testid="btn-download-resume">
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <Download className="mr-2 h-4 w-4" /> Download Resume
              </a>
            </Button>
            <Button size="lg" variant="secondary" onClick={() => scrollTo("#contact")} data-testid="btn-contact-me">
              <Mail className="mr-2 h-4 w-4" /> Contact Me
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center items-center relative"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-2 bg-gradient-to-tr from-primary to-blue-500 shadow-[0_0_40px_rgba(var(--primary),0.3)]">
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-background bg-card">
              <img 
                src="/profile.png" 
                alt="Shahil - Full Stack Developer" 
                className="w-full h-full object-cover object-[center_15%]"
                data-testid="hero-image"
              />
            </div>
            
            {/* Floating badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute top-10 -right-4 bg-card border border-border p-3 rounded-xl shadow-lg flex items-center gap-2"
            >
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-xs font-bold">React.js</span>
            </motion.div>
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-10 -left-8 bg-card border border-border p-3 rounded-xl shadow-lg flex items-center gap-2"
            >
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-xs font-bold">AI / ML</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}