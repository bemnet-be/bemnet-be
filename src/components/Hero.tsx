import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowDown, Download, Github, Linkedin, Twitter } from 'lucide-react';
import heroBackground from '@/assets/hero-background.jpg';

const Hero = () => {
  const taglines = [
    "Full Stack & Mobile Developer",
    "Turning Ideas into Scalable Solutions",
    "Passionate About Code & Creativity",
    "Building Seamless Web & Mobile Experiences",
    "Problem Solver | Innovator | Tech Enthusiast",
    "From Concept to Code — I Make It Happen",
    "Clean Code, Beautiful Design, Powerful Impact",
    "Bridging Frontend, Backend & Mobile Together",
    "Transforming Businesses Through Technology",
    "Crafting the Future, One Line of Code at a Time"
  ];

  const [currentTagline, setCurrentTagline] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTyping(false);
      setTimeout(() => {
        setCurrentTagline((prev) => (prev + 1) % taglines.length);
        setIsTyping(true);
      }, 500);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/90" />
      
      {/* Content */}
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Name */}
          <div className="space-y-4 fade-in-up">
            <h1 className="heading-xl gradient-text animate-float">
              Bemnet Jemal
            </h1>
            <div className="text-muted-foreground text-lg">
              📍 Addis Ababa, Ethiopia
            </div>
          </div>

          {/* Rotating Taglines */}
          <div className="h-20 flex items-center justify-center fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h2 className={`heading-md text-center transition-all duration-500 ${
              isTyping ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              {taglines[currentTagline]}
            </h2>
          </div>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Button 
              size="lg"
              onClick={() => scrollToSection('projects')}
              className="bg-hero-gradient hover:opacity-90 text-white font-medium px-8 py-3 hover-glow"
            >
              View My Work
            </Button>
            <Button 
              variant="outline"
              size="lg"
              className="border-border hover:bg-secondary/50 px-8 py-3"
            >
              <Download className="w-4 h-4 mr-2" />
              Download CV
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 fade-in-up" style={{ animationDelay: '0.6s' }}>
            <a href="https://github.com" className="text-muted-foreground hover:text-primary transition-colors hover-glow">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://linkedin.com" className="text-muted-foreground hover:text-primary transition-colors hover-glow">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="https://twitter.com" className="text-muted-foreground hover:text-primary transition-colors hover-glow">
              <Twitter className="w-6 h-6" />
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-muted-foreground" />
        </div>
      </div>
    </section>
  );
};

export default Hero;