import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, Phone, MapPin, Linkedin, Github, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Invalid email address." }),
  subject: z.string().min(5, { message: "Subject must be at least 5 characters." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    
    // Create mailto link with encoded data
    const subject = encodeURIComponent(`Contact from Portfolio: ${values.subject}`);
    const body = encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\n\nMessage:\n${values.message}`
    );
    
    // Simulate slight delay before opening mail client
    setTimeout(() => {
      window.location.href = `mailto:skshahil483@gmail.com?subject=${subject}&body=${body}`;
      
      toast({
        title: "Redirecting to your email client...",
        description: "Thank you for reaching out! I'll get back to you soon.",
      });
      
      form.reset();
      setIsSubmitting(false);
    }, 500);
  }

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6 text-primary" />,
      label: "Email",
      value: "skshahil483@gmail.com",
      href: "mailto:skshahil483@gmail.com",
      action: "Email me directly"
    },
    {
      icon: <Phone className="w-6 h-6 text-primary" />,
      label: "Phone",
      value: "+91 9505032327",
      href: "tel:+919505032327",
      action: "Call me"
    },
    {
      icon: <MapPin className="w-6 h-6 text-primary" />,
      label: "Location",
      value: "Andhra Pradesh, India",
      href: null,
      action: "Based in"
    }
  ];

  const socialLinks = [
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/shahisk",
      color: "hover:text-[#0A66C2] hover:bg-[#0A66C2]/10"
    },
    {
      icon: <Github className="w-5 h-5" />,
      label: "GitHub",
      href: "https://github.com/skshahil483-maker",
      color: "hover:text-foreground hover:bg-foreground/10"
    }
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center md:text-left"
        >
          <h2 className="text-3xl md:text-4xl font-bold flex items-center justify-center md:justify-start gap-4 mb-4">
            <span className="w-12 h-1 bg-primary rounded-full hidden md:block"></span>
            Contact Me
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto md:mx-0">
            Let's Build Something Amazing Together. I'm always open to discussing new opportunities, collaborations, and exciting projects.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-1 space-y-6"
          >
            {contactInfo.map((info, index) => (
              <Card key={index} className="bg-card border-border/50 hover:border-primary/30 transition-all overflow-hidden group">
                {info.href ? (
                  <a href={info.href} className="flex p-6 items-start gap-4 outline-none" data-testid={`contact-card-${info.label.toLowerCase()}`}>
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:scale-110 transition-transform">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="text-sm text-muted-foreground font-medium mb-1">{info.label}</h4>
                      <p className="text-foreground font-semibold text-lg">{info.value}</p>
                      <p className="text-xs text-primary mt-1 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">{info.action}</p>
                    </div>
                  </a>
                ) : (
                  <div className="flex p-6 items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="text-sm text-muted-foreground font-medium mb-1">{info.label}</h4>
                      <p className="text-foreground font-semibold text-lg">{info.value}</p>
                    </div>
                  </div>
                )}
              </Card>
            ))}

            <div className="pt-6">
              <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">Connect With Me</h4>
              <div className="flex gap-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-full bg-secondary text-muted-foreground transition-all duration-300 ${link.color}`}
                    aria-label={link.label}
                    data-testid={`social-link-${link.label.toLowerCase()}`}
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <Card className="bg-card/50 backdrop-blur-sm border-border/50 shadow-xl h-full">
              <CardContent className="p-8">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-foreground">Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John Doe" className="bg-background/50" {...field} data-testid="input-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-foreground">Email</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="john@example.com" className="bg-background/50" {...field} data-testid="input-email" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="subject"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground">Subject</FormLabel>
                          <FormControl>
                            <Input placeholder="Project Inquiry" className="bg-background/50" {...field} data-testid="input-subject" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground">Message</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="How can I help you?" 
                              className="min-h-[150px] bg-background/50 resize-y" 
                              {...field} 
                              data-testid="input-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" size="lg" className="w-full md:w-auto min-w-[200px]" disabled={isSubmitting} data-testid="button-submit-contact">
                      {isSubmitting ? (
                        "Preparing Mail..."
                      ) : (
                        <>
                          Send Message <Send className="ml-2 w-4 h-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}