import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Briefcase } from "lucide-react";

export function Experience() {
  const skills = [
    "React.js", "Node.js", "Express.js", "MongoDB", "MySQL", 
    "API Integration", "Git & GitHub", "Full Stack Development"
  ];

  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
            <span className="w-12 h-1 bg-primary rounded-full"></span>
            Experience
          </h2>

          <div className="relative pl-8 md:pl-0">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-border/50 -translate-x-1/2"></div>
            <div className="md:hidden absolute left-0 top-0 bottom-0 w-px bg-border/50"></div>

            {/* Experience Item */}
            <div className="relative flex flex-col md:flex-row items-center justify-between w-full mb-8">
              {/* Timeline Dot */}
              <div className="absolute left-[-32px] md:left-[50%] top-0 w-8 h-8 rounded-full bg-card border-4 border-primary flex items-center justify-center -translate-x-1/2 z-10 shadow-[0_0_15px_rgba(var(--primary),0.5)]">
                <Briefcase className="w-3 h-3 text-primary" />
              </div>

              {/* Content Left (Empty on desktop for alignment, hidden on mobile) */}
              <div className="hidden md:block w-5/12"></div>

              {/* Content Right */}
              <div className="w-full md:w-5/12 bg-card/50 border border-border/50 p-6 rounded-xl shadow-sm hover:shadow-md hover:border-primary/30 transition-all ml-0 md:ml-auto">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">Full Stack Developer Intern</h3>
                    <h4 className="text-lg font-medium text-primary mt-1">InternsFuture</h4>
                  </div>
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">Internship</Badge>
                </div>
                
                <p className="text-muted-foreground mt-4 mb-4">
                  Successfully completed a Full Stack Development Internship where I worked on building modern web applications and strengthening my skills in frontend and backend technologies.
                </p>

                <h5 className="font-semibold text-foreground mb-2">Responsibilities:</h5>
                <ul className="list-disc pl-5 space-y-1 text-muted-foreground mb-6">
                  <li>Developed responsive and user-friendly web interfaces.</li>
                  <li>Built and integrated RESTful APIs.</li>
                  <li>Worked with databases for efficient data management.</li>
                  <li>Collaborated on software development projects.</li>
                  <li>Followed industry-standard coding practices using Git and GitHub.</li>
                  <li>Participated in debugging, testing, and deployment activities.</li>
                </ul>

                <h5 className="font-semibold text-foreground mb-3">Skills Gained:</h5>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="bg-secondary/50 hover:bg-secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}