import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Github, ExternalLink, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Projects() {
  const projects = [
    {
      id: "audiora",
      title: "Audiora – Social Audio Ecosystem",
      headline: "A generative social platform where creators, listeners, and AI-driven insights converge.",
      description: "Audiora is a futuristic social audio platform that enables users to transform content into personalized audio experiences while connecting creators and listeners through AI-powered insights.",
      features: ["AI Audio Generation", "Personalized Content Recommendations", "Creator Ecosystem", "Audio Content Discovery", "Social Engagement", "Smart User Insights"],
      tech: ["React.js", "Node.js", "Python", "MongoDB", "AI APIs"],
      image: "/project-audiora.png",
      featured: true,
      github: "https://github.com/vkrfish/audiora-ai",
      live: "https://audiora-ai.vercel.app/"
    },
    {
      id: "crm",
      title: "Mini CRM System",
      headline: "Full Stack Web Application",
      description: "A Customer Relationship Management platform designed to help businesses efficiently manage customers, leads, and business interactions. Streamlined customer management processes and improved data organization.",
      features: ["Customer Management", "Lead Tracking", "Dashboard Analytics", "Secure Authentication", "CRUD Operations", "Responsive Design"],
      tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
      image: "/project-crm.png",
      featured: false,
      github: "https://github.com/skshahil483-maker/FUTURE_FS_02",
      live: "https://future-fs-02-delta-dusky.vercel.app"
    },
    {
      id: "brewbuzz",
      title: "BrewBuzz Cafe Website",
      headline: "Live Business Website",
      description: "A modern business website developed for BrewBuzz Cafe to establish a strong online presence and improve customer engagement with an interactive menu and mobile-friendly interface.",
      features: ["Responsive Design", "Interactive Menu", "Contact Form Integration", "Business Info Display"],
      tech: ["React.js", "Tailwind CSS", "Supabase"],
      image: "/project-brewbuzz.png",
      featured: false,
      status: "Live Business Project",
      github: "https://github.com/skshahil483-maker/FUTURE_FS_03",
      live: "https://preview--elegant-pages-plus.lovable.app/"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4">
            <span className="w-12 h-1 bg-primary rounded-full"></span>
            Featured Projects
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className={`overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all ${project.featured ? 'ring-1 ring-primary/50 shadow-[0_0_30px_-10px_rgba(var(--primary),0.3)]' : ''}`}>
                <div className="grid md:grid-cols-5 gap-0">
                  <div className="md:col-span-2 bg-muted/20 relative aspect-video md:aspect-auto flex items-center justify-center overflow-hidden p-8 border-b md:border-b-0 md:border-r border-border/50">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent z-0"></div>
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full max-w-[240px] object-contain relative z-10 drop-shadow-2xl transition-transform duration-500 hover:scale-105"
                      data-testid={`project-img-${project.id}`}
                    />
                    {project.featured && (
                      <div className="absolute top-4 right-4 z-20">
                        <Badge className="bg-amber-500/20 text-amber-500 border-amber-500/30 flex items-center gap-1 shadow-[0_0_10px_rgba(245,158,11,0.2)]">
                          <Star className="w-3 h-3 fill-amber-500" /> Featured
                        </Badge>
                      </div>
                    )}
                    {project.status && (
                      <div className="absolute top-4 right-4 z-20">
                        <Badge className="bg-green-500/20 text-green-500 border-green-500/30 flex items-center gap-1">
                          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                          {project.status}
                        </Badge>
                      </div>
                    )}
                  </div>
                  
                  <div className="md:col-span-3 flex flex-col">
                    <CardHeader>
                      <div className="text-sm font-semibold text-primary mb-2 tracking-wide uppercase">{project.headline}</div>
                      <CardTitle className="text-2xl md:text-3xl" data-testid={`project-title-${project.id}`}>{project.title}</CardTitle>
                      <CardDescription className="text-base text-muted-foreground mt-3">
                        {project.description}
                      </CardDescription>
                    </CardHeader>
                    
                    <CardContent className="flex-grow">
                      <div className="space-y-4">
                        <div>
                          <h5 className="text-sm font-semibold text-foreground mb-2">Key Features</h5>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-sm text-muted-foreground">
                            {project.features.map(feature => (
                              <li key={feature} className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary/50"></div>
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h5 className="text-sm font-semibold text-foreground mb-2">Technologies</h5>
                          <div className="flex flex-wrap gap-2">
                            {project.tech.map(tech => (
                              <Badge key={tech} variant="outline" className="bg-background/50 text-xs">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    
                    <CardFooter className="pt-4 border-t border-border/50 gap-4">
                      <Button asChild variant="default" size="sm" className="gap-2">
                        <a href={project.live} target="_blank" rel="noopener noreferrer" data-testid={`btn-live-${project.id}`}>
                          <ExternalLink className="w-4 h-4" /> Live Demo
                        </a>
                      </Button>
                      <Button asChild variant="outline" size="sm" className="gap-2">
                        <a href={project.github} target="_blank" rel="noopener noreferrer" data-testid={`btn-code-${project.id}`}>
                          <Github className="w-4 h-4" /> Source Code
                        </a>
                      </Button>
                    </CardFooter>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}