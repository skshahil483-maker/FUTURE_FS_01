import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function Achievements() {
  const achievements = [
    "Full Stack Developer Intern at InternsFuture",
    "Developed Multiple Full Stack Applications",
    "Built a Live Business Website",
    "Designed AI-Based Projects",
    "Continuous Learner & Technology Enthusiast"
  ];

  return (
    <section id="achievements" className="py-24 bg-card/30 relative">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 flex items-center gap-4">
              <span className="w-12 h-1 bg-primary rounded-full"></span>
              Achievements
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              A track record of consistent growth, successful project deliveries, and professional development in the tech industry.
            </p>

            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Card className="bg-card border-border/50 hover:border-primary/30 transition-colors">
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0">
                        <Trophy className="w-5 h-5 text-amber-500" />
                      </div>
                      <span className="font-medium text-foreground">{achievement}</span>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:flex justify-center"
          >
            <div className="relative w-full max-w-md aspect-square rounded-full border border-border/50 flex items-center justify-center p-8">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent rounded-full z-0"></div>
              <div className="relative z-10 text-center">
                <h3 className="text-2xl font-bold text-foreground mb-4">My Vision</h3>
                <p className="text-muted-foreground italic">
                  "I believe technology should solve meaningful problems and create positive impact. My goal is to continue building innovative applications that combine modern web development and artificial intelligence to deliver exceptional user experiences."
                </p>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-0 right-1/4 w-3 h-3 rounded-full bg-primary/50"></div>
              <div className="absolute bottom-1/4 left-0 w-2 h-2 rounded-full bg-blue-500/50"></div>
              <div className="absolute bottom-0 right-1/3 w-4 h-4 rounded-full bg-amber-500/50"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}