import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowDown, Download, Github, Linkedin, Twitter, Code, Zap, Sparkles } from 'lucide-react';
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
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);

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

  // Mouse tracking for parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        setMousePosition({ x, y });
      }
    };

    const heroElement = heroRef.current;
    if (heroElement) {
      heroElement.addEventListener('mousemove', handleMouseMove);
      return () => heroElement.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  // Generate floating particles
  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    initialX: Math.random() * 100,
    initialY: Math.random() * 100,
    duration: Math.random() * 10 + 15,
    delay: Math.random() * 5,
  }));

  return (
    <section 
      ref={heroRef}
      className="min-h-screen relative flex items-center justify-center overflow-hidden"
      style={{
        background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, hsl(var(--primary) / 0.15) 0%, transparent 50%)`
      }}
    >
      {/* Animated Background Layers */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-5 transition-transform duration-1000"
        style={{ 
          backgroundImage: `url(${heroBackground})`,
          transform: `translate(${mousePosition.x * 20 - 10}px, ${mousePosition.y * 20 - 10}px)`
        }}
      />
      
      {/* Dynamic Gradient Overlay */}
      <div 
        className="absolute inset-0 opacity-90 transition-all duration-1000"
        style={{
          background: `
            linear-gradient(135deg, 
              hsl(var(--background)) 0%,
              hsl(var(--background) / 0.95) 25%,
              hsl(var(--primary) / 0.1) 50%,
              hsl(var(--background) / 0.95) 75%,
              hsl(var(--background)) 100%
            ),
            radial-gradient(ellipse at ${50 + mousePosition.x * 20}% ${50 + mousePosition.y * 20}%, 
              hsl(var(--primary) / 0.2) 0%, 
              transparent 70%
            )
          `
        }}
      />

      {/* Floating Particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full opacity-30 animate-float"
          style={{
            left: `${particle.initialX}%`,
            top: `${particle.initialY}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            background: `hsl(var(--primary) / 0.6)`,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
            transform: `translate(${mousePosition.x * 30 - 15}px, ${mousePosition.y * 30 - 15}px)`
          }}
        />
      ))}

      {/* Floating Tech Icons */}
      <div className="absolute inset-0 pointer-events-none">
        <Code 
          className="absolute top-1/4 left-1/4 w-8 h-8 text-primary/20 animate-float" 
          style={{ 
            animationDuration: '4s',
            transform: `translate(${mousePosition.x * 40 - 20}px, ${mousePosition.y * 40 - 20}px)`
          }} 
        />
        <Zap 
          className="absolute top-1/3 right-1/4 w-6 h-6 text-accent/30 animate-float" 
          style={{ 
            animationDuration: '5s',
            animationDelay: '1s',
            transform: `translate(${-mousePosition.x * 35 + 17}px, ${mousePosition.y * 35 - 17}px)`
          }} 
        />
        <Sparkles 
          className="absolute bottom-1/3 left-1/3 w-7 h-7 text-primary/25 animate-float" 
          style={{ 
            animationDuration: '6s',
            animationDelay: '2s',
            transform: `translate(${mousePosition.x * 25 - 12}px, ${-mousePosition.y * 25 + 12}px)`
          }} 
        />
      </div>
      
      {/* Main Content */}
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Name with Glitch Effect */}
          <div className="space-y-4 fade-in-up">
            <h1 className="heading-xl gradient-text relative group cursor-default">
              <span className="relative z-10 inline-block hover:animate-pulse transition-all duration-300">
                Bemnet Jemal
              </span>
              <span 
                className="absolute inset-0 text-primary/30 -translate-x-1 translate-y-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              >
                Bemnet Jemal
              </span>
              <span 
                className="absolute inset-0 text-accent/30 translate-x-1 -translate-y-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              >
                Bemnet Jemal
              </span>
            </h1>
            <div 
              className="text-muted-foreground text-lg transform transition-transform duration-300"
              style={{ transform: `translateX(${mousePosition.x * 10 - 5}px)` }}
            >
              📍 Addis Ababa, Ethiopia
            </div>
          </div>

          {/* Enhanced Rotating Taglines */}
          <div className="h-20 flex items-center justify-center fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              <h2 className={`heading-md text-center transition-all duration-700 transform ${
                isTyping 
                  ? 'opacity-100 translate-y-0 scale-100' 
                  : 'opacity-0 translate-y-6 scale-95'
              }`}>
                <span className="relative">
                  {taglines[currentTagline]}
                  <span className="absolute -right-1 top-0 w-0.5 h-full bg-primary animate-pulse"></span>
                </span>
              </h2>
            </div>
          </div>

          {/* Enhanced Call to Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Button 
              size="lg"
              onClick={() => scrollToSection('projects')}
              className="bg-hero-gradient hover:opacity-90 text-white font-medium px-8 py-3 hover-glow group relative overflow-hidden"
            >
              <span className="relative z-10">View My Work</span>
              <div className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
            </Button>
            <Button 
              variant="outline"
              size="lg"
              className="border-border hover:bg-secondary/50 px-8 py-3 group hover-glow"
            >
              <Download className="w-4 h-4 mr-2 group-hover:animate-bounce" />
              Download CV
            </Button>
          </div>

          {/* Enhanced Social Links */}
          <div className="flex justify-center space-x-8 fade-in-up" style={{ animationDelay: '0.6s' }}>
            {[
              { Icon: Github, href: "https://github.com", delay: 0 },
              { Icon: Linkedin, href: "https://linkedin.com", delay: 100 },
              { Icon: Twitter, href: "https://twitter.com", delay: 200 }
            ].map(({ Icon, href, delay }, index) => (
              <a 
                key={index}
                href={href} 
                className="text-muted-foreground hover:text-primary transition-all duration-300 hover-glow group"
                style={{ animationDelay: `${delay}ms` }}
              >
                <Icon className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
              </a>
            ))}
          </div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center space-y-2">
            <ArrowDown className="w-6 h-6 text-muted-foreground hover:text-primary transition-colors duration-300" />
            <div className="w-px h-8 bg-gradient-to-b from-primary to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;