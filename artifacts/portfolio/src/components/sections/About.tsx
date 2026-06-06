import { motion } from "framer-motion";
import { Code, Layout, Server, Database, BrainCircuit } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function About() {
  const services = [
    {
      icon: <Code className="w-8 h-8 text-primary" />,
      title: "Full Stack Web Development",
      description: "Building end-to-end web applications with modern tech stacks like React, Node.js, and Express."
    },
    {
      icon: <Layout className="w-8 h-8 text-primary" />,
      title: "Responsive UI/UX Design",
      description: "Creating intuitive, responsive, and pixel-perfect interfaces that provide an exceptional user experience."
    },
    {
      icon: <Server className="w-8 h-8 text-primary" />,
      title: "REST API Development",
      description: "Designing scalable and secure RESTful APIs to power dynamic front-end and mobile applications."
    },
    {
      icon: <Database className="w-8 h-8 text-primary" />,
      title: "Database Design & Management",
      description: "Architecting efficient database schemas using MongoDB, MySQL, and Supabase."
    },
    {
      icon: <BrainCircuit className="w-8 h-8 text-primary" />,
      title: "AI & Machine Learning Projects",
      description: "Integrating AI capabilities and machine learning models to build smart, generative applications."
    }
  ];

  return (
    <section id="about" className="py-24 bg-card/30 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 flex items-center gap-4">
            <span className="w-12 h-1 bg-primary rounded-full"></span>
            About Me
          </h2>
          <div className="space-y-4 text-muted-foreground text-lg">
            <p>
              Hello! I'm Shahil, a passionate Full Stack Developer dedicated to building innovative and impactful digital solutions.
            </p>
            <p>
              I specialize in developing modern web applications, business websites, and AI-powered systems. I enjoy solving complex problems, learning new technologies, and creating products that provide real value to users. My goal is to combine technical expertise with creativity to deliver scalable and user-friendly applications.
            </p>
            <p>
              I have practical experience working on real-world projects and completed a Full Stack Developer Internship, where I gained valuable industry exposure to software development workflows, API integration, database management, and collaborative development practices.
            </p>
          </div>
        </motion.div>

        <div>
          <h3 className="text-2xl font-bold mb-8">What I Do</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="bg-card border-border/50 h-full hover:border-primary/50 transition-colors group">
                  <CardContent className="p-6">
                    <div className="mb-4 p-3 bg-primary/10 w-fit rounded-lg group-hover:scale-110 transition-transform">
                      {service.icon}
                    </div>
                    <h4 className="text-xl font-bold mb-2">{service.title}</h4>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}