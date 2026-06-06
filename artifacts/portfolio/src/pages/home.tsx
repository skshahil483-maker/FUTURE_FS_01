import { Helmet } from "react-helmet-async";
import { Navbar, BackToTop } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { Certificates } from "@/components/sections/Certificates";

export default function Home() {
  const schemaOrgJSONLD = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Shahil",
    "jobTitle": "Full Stack Developer",
    "email": "skshahil483@gmail.com",
    "url": "https://shahil-portfolio.com/", 
    "address": {
      "@type": "PostalAddress",
      "addressRegion": "Andhra Pradesh",
      "addressCountry": "India"
    },
    "sameAs": [
      "https://www.linkedin.com/in/shahisk",
      "https://github.com/skshahil483-maker"
    ]
  };

  return (
    <>
      <Helmet>
        <title>Shahil | Full Stack Developer & AI Enthusiast | Andhra Pradesh</title>
        <meta name="description" content="Shahil is a Full Stack Developer and AI enthusiast from Andhra Pradesh, India, specializing in React.js, Node.js, and AI-powered web applications." />
        
        <meta property="og:title" content="Shahil | Full Stack Developer & AI Enthusiast" />
        <meta property="og:description" content="Building scalable web apps, AI-powered solutions, and user-focused digital experiences." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://shahil-portfolio.com/" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Shahil | Full Stack Developer & AI Enthusiast" />
        <meta name="twitter:description" content="Building scalable web apps, AI-powered solutions, and user-focused digital experiences." />
        
        <link rel="canonical" href="https://shahil-portfolio.com/" />
        
        <script type="application/ld+json">
          {JSON.stringify(schemaOrgJSONLD)}
        </script>
      </Helmet>

      <div className="flex flex-col min-h-screen selection:bg-primary selection:text-primary-foreground">
        <Navbar />
        
        <main className="flex-1">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Achievements />
          <Certificates />
          <Contact />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </>
  );
}