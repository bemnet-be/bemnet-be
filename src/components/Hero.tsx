import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowDown, Download, Github, Linkedin, Twitter, Code, Zap, Sparkles, Globe, Cpu, Database } from 'lucide-react';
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
  const [scrollY, setScrollY] = useState(0);
  const [time, setTime] = useState(0);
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

  // Time-based animation
  useEffect(() => {
    const animateTime = () => {
      setTime(Date.now() * 0.001);
      requestAnimationFrame(animateTime);
    };
    animateTime();
  }, []);

  // Scroll tracking
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Enhanced mouse tracking with momentum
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

  // Generate enhanced floating particles with physics
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 6 + 2,
    initialX: Math.random() * 100,
    initialY: Math.random() * 100,
    duration: Math.random() * 15 + 10,
    delay: Math.random() * 8,
    physics: Math.random() > 0.5 ? 'float' : 'orbit',
    speed: Math.random() * 0.5 + 0.2,
  }));

  // Generate 3D geometric shapes
  const geometricShapes = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    type: ['circle', 'square', 'triangle'][Math.floor(Math.random() * 3)],
    size: Math.random() * 60 + 20,
    x: Math.random() * 100,
    y: Math.random() * 100,
    rotation: Math.random() * 360,
    speed: Math.random() * 0.3 + 0.1,
  }));

  // Interactive tech icons with physics
  const techIcons = [
    { Icon: Code, x: 15, y: 20, speed: 0.2, amplitude: 20 },
    { Icon: Zap, x: 85, y: 30, speed: 0.3, amplitude: 25 },
    { Icon: Sparkles, x: 20, y: 70, speed: 0.25, amplitude: 15 },
    { Icon: Globe, x: 80, y: 65, speed: 0.4, amplitude: 30 },
    { Icon: Cpu, x: 10, y: 45, speed: 0.35, amplitude: 20 },
    { Icon: Database, x: 90, y: 50, speed: 0.28, amplitude: 25 },
  ];

  return (
    <section 
      ref={heroRef}
      className="min-h-screen relative flex items-center justify-center overflow-hidden"
      style={{
        background: `
          radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, 
            hsl(var(--primary) / 0.2) 0%, 
            hsl(var(--accent) / 0.1) 30%,
            transparent 70%
          )
        `
      }}
    >
      {/* Dynamic Wave Background */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: `
            radial-gradient(ellipse at ${50 + Math.sin(time * 0.5) * 20}% ${50 + Math.cos(time * 0.3) * 15}%, 
              hsl(var(--primary) / 0.15) 0%, 
              transparent 60%
            )
          `
        }}
      />

      {/* Animated Background Image with 3D effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-10 transition-transform duration-700"
        style={{ 
          backgroundImage: `url(${heroBackground})`,
          transform: `
            perspective(1000px) 
            rotateX(${mousePosition.y * 5 - 2.5}deg) 
            rotateY(${mousePosition.x * 5 - 2.5}deg)
            translateZ(${scrollY * -0.5}px)
            translate(${mousePosition.x * 30 - 15}px, ${mousePosition.y * 30 - 15}px)
          `
        }}
      />
      
      {/* Multi-layer Dynamic Gradient */}
      <div 
        className="absolute inset-0 opacity-95 transition-all duration-1000"
        style={{
          background: `
            linear-gradient(
              ${135 + Math.sin(time * 0.2) * 30}deg, 
              hsl(var(--background)) 0%,
              hsl(var(--background) / 0.9) 20%,
              hsl(var(--primary) / ${0.05 + Math.sin(time * 0.3) * 0.05}) 40%,
              hsl(var(--accent) / ${0.08 + Math.cos(time * 0.4) * 0.03}) 60%,
              hsl(var(--background) / 0.95) 80%,
              hsl(var(--background)) 100%
            ),
            radial-gradient(
              ellipse at ${50 + mousePosition.x * 30}% ${50 + mousePosition.y * 30}%, 
              hsl(var(--primary) / 0.25) 0%, 
              hsl(var(--accent) / 0.15) 40%,
              transparent 80%
            )
          `
        }}
      />

      {/* Enhanced Floating Particles with Physics */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full opacity-60 blur-[0.5px]"
          style={{
            left: `${particle.initialX + Math.sin(time * particle.speed + particle.delay) * 10}%`,
            top: `${particle.initialY + Math.cos(time * particle.speed * 0.7 + particle.delay) * 8}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            background: particle.physics === 'float' 
              ? `hsl(var(--primary) / 0.7)` 
              : `hsl(var(--accent) / 0.6)`,
            transform: `
              translate(${mousePosition.x * 40 - 20}px, ${mousePosition.y * 40 - 20}px)
              scale(${1 + Math.sin(time * 2 + particle.delay) * 0.3})
              rotate(${time * 30 + particle.delay * 45}deg)
            `,
            filter: `hue-rotate(${Math.sin(time * 0.5 + particle.delay) * 60}deg)`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}

      {/* 3D Geometric Shapes */}
      {geometricShapes.map((shape) => (
        <div
          key={shape.id}
          className="absolute opacity-20 pointer-events-none"
          style={{
            left: `${shape.x + Math.sin(time * shape.speed) * 5}%`,
            top: `${shape.y + Math.cos(time * shape.speed * 0.8) * 3}%`,
            width: `${shape.size}px`,
            height: `${shape.size}px`,
            transform: `
              perspective(500px)
              rotateX(${shape.rotation + time * 20}deg)
              rotateY(${shape.rotation * 1.5 + time * 15}deg)
              rotateZ(${time * 10}deg)
              translate(${mousePosition.x * 20 - 10}px, ${mousePosition.y * 20 - 10}px)
            `,
            background: shape.type === 'circle' 
              ? `radial-gradient(circle, hsl(var(--primary) / 0.4), transparent 70%)`
              : shape.type === 'square'
                ? `linear-gradient(45deg, hsl(var(--accent) / 0.4), hsl(var(--primary) / 0.2))`
                : `conic-gradient(from 0deg, hsl(var(--primary) / 0.4), hsl(var(--accent) / 0.3), hsl(var(--primary) / 0.4))`,
            borderRadius: shape.type === 'circle' ? '50%' : shape.type === 'triangle' ? '0' : '10%',
            clipPath: shape.type === 'triangle' ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : 'none',
          }}
        />
      ))}

      {/* Interactive Tech Icons with Advanced Physics */}
      <div className="absolute inset-0 pointer-events-none">
        {techIcons.map(({ Icon, x, y, speed, amplitude }, index) => (
          <Icon 
            key={index}
            className="absolute w-8 h-8 opacity-30 hover:opacity-60 transition-all duration-500" 
            style={{ 
              left: `${x + Math.sin(time * speed + index) * (amplitude / 10)}%`,
              top: `${y + Math.cos(time * speed * 0.7 + index) * (amplitude / 15)}%`,
              transform: `
                perspective(400px)
                rotateX(${Math.sin(time * speed + index) * 20}deg)
                rotateY(${Math.cos(time * speed + index) * 15}deg)
                translateZ(${Math.sin(time * speed * 2 + index) * 20}px)
                translate(${mousePosition.x * 50 - 25}px, ${mousePosition.y * 50 - 25}px)
                scale(${1 + Math.sin(time * 3 + index) * 0.2})
              `,
              color: `hsl(${(time * 50 + index * 60) % 360}, 70%, 60%)`,
              filter: `drop-shadow(0 0 10px hsl(var(--primary) / 0.5))`,
              animationDuration: `${4 + index * 0.5}s`,
            }} 
          />
        ))}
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