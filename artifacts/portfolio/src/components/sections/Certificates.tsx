import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Award, ExternalLink, Download } from "lucide-react";

const certificates = [
  {
    id: "sql",
    title: "SQL Certificate",
    issuer: "InternsFuture",
    description: "Certified in Structured Query Language covering database design, queries, joins, and data management fundamentals.",
    skills: ["SQL", "Database Design", "Data Management", "Queries"],
    color: "from-blue-500/20 to-cyan-500/10",
    border: "border-blue-500/30",
    badge: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    pdf: "/sql-certificate.pdf",
  },
];

export function Certificates() {
  return (
    <section id="certificates" className="py-24 relative">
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
            Certificates
          </h2>
          <p className="text-muted-foreground mt-3 text-lg">
            Professional certifications and course completions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card
                className={`h-full border ${cert.border} bg-gradient-to-br ${cert.color} backdrop-blur-sm hover:shadow-lg hover:shadow-primary/10 transition-all duration-300`}
                data-testid={`cert-card-${cert.id}`}
              >
                <CardContent className="p-6 flex flex-col gap-4 h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                      <Award className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-foreground leading-tight" data-testid={`cert-title-${cert.id}`}>
                        {cert.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-0.5">{cert.issuer}</p>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground flex-grow">{cert.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map((skill) => (
                      <Badge key={skill} className={`text-xs ${cert.badge} border`}>
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-2 border-t border-border/40">
                    <Button
                      asChild
                      size="sm"
                      variant="default"
                      className="gap-2 flex-1"
                      data-testid={`btn-cert-view-${cert.id}`}
                    >
                      <a href={cert.pdf} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-3.5 h-3.5" /> View Certificate
                      </a>
                    </Button>
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="gap-2"
                      data-testid={`btn-cert-download-${cert.id}`}
                    >
                      <a href={cert.pdf} download>
                        <Download className="w-3.5 h-3.5" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
