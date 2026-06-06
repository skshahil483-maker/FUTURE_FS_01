import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { 
  SiReact, SiNodedotjs, SiExpress, SiMongodb, SiMysql, 
  SiJavascript, SiPython, SiTailwindcss, SiBootstrap, 
  SiHtml5, SiGit, SiGithub, SiFigma
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

export function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "React.js", icon: <SiReact className="text-[#61DAFB]" /> },
        { name: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#06B6D4]" /> },
        { name: "HTML5", icon: <SiHtml5 className="text-[#E34F26]" /> },
        { name: "CSS3", icon: <span className="text-[#1572B6] font-bold text-xs">CSS3</span> },
        { name: "Bootstrap", icon: <SiBootstrap className="text-[#7952B3]" /> },
      ]
    },
    {
      title: "Backend & Databases",
      skills: [
        { name: "Node.js", icon: <SiNodedotjs className="text-[#339933]" /> },
        { name: "Express.js", icon: <SiExpress className="text-foreground" /> },
        { name: "Python", icon: <SiPython className="text-[#3776AB]" /> },
        { name: "Java", icon: <FaJava className="text-[#007396]" /> },
        { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
        { name: "MySQL", icon: <SiMysql className="text-[#4479A1]" /> },
      ]
    },
    {
      title: "Tools & Platforms",
      skills: [
        { name: "Git", icon: <SiGit className="text-[#F05032]" /> },
        { name: "GitHub", icon: <SiGithub className="text-foreground" /> },
        { name: "VS Code", icon: <span className="text-[#007ACC] font-bold text-xs">VSC</span> },
        { name: "Figma", icon: <SiFigma className="text-[#F24E1E]" /> },
      ]
    }
  ];

  const softSkills = [
    "Problem Solving", "Team Collaboration", "Communication", "Adaptability", "Time Management"
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <section id="skills" className="py-24 relative">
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
            Technical Skills
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="h-full bg-card/50 border-border/50 hover:border-primary/30 transition-colors">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-6 text-foreground border-b border-border/50 pb-2">{category.title}</h3>
                  <motion.div 
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-2 gap-4"
                  >
                    {category.skills.map(skill => (
                      <motion.div 
                        key={skill.name} 
                        variants={item}
                        className="flex items-center gap-3 p-2 rounded-md hover:bg-secondary/50 transition-colors"
                      >
                        <div className="text-2xl">{skill.icon}</div>
                        <span className="text-sm font-medium text-muted-foreground">{skill.name}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-primary/5 rounded-2xl p-8 border border-primary/10 text-center"
        >
          <h3 className="text-xl font-bold mb-6 text-foreground">Soft Skills</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {softSkills.map((skill, index) => (
              <span 
                key={skill}
                className="px-4 py-2 rounded-full bg-background border border-border text-sm font-medium text-muted-foreground shadow-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}