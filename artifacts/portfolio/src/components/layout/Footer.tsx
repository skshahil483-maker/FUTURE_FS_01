export function Footer() {
  return (
    <footer className="py-8 bg-card/80 border-t border-border mt-auto">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
        <div>
          <h3 className="text-xl font-bold tracking-tighter text-foreground mb-1">SHAHIL.</h3>
          <p className="text-sm text-muted-foreground">Crafting Digital Experiences with Code & Creativity.</p>
        </div>
        
        <div className="text-sm text-muted-foreground font-medium hidden md:block">
          Full Stack Developer | AI Enthusiast | Lifelong Learner
        </div>

        <div className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Shahil. All rights reserved.
        </div>
      </div>
    </footer>
  );
}