import { useState, useEffect, useRef, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowDown, Download, Github, Linkedin, Send, Phone, Mail, Code, Zap, Sparkles, Globe, Cpu, Database, Smartphone, Layers, GitBranch, Terminal } from 'lucide-react';

const Hero = () => {
  const taglines = useMemo(() => [
    "Senior MERN Stack Developer",
    "Building Scalable Web & Mobile Applications",
    "3+ Years of Production Experience",
    "React • Node.js • MongoDB • Express.js",
    "Delivering High-Performance MERN Applications",
    "From MVP to Enterprise Scale",
    "React Native for Cross-Platform Mobile",
    "Full-Stack JavaScript Solutions",
    "Leading Technical Teams & Projects",
    "Transforming Ideas into MERN Applications"
  ], []);

  const [currentTagline, setCurrentTagline] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [time, setTime] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  // MERN Stack focused tech stack
  const techIcons = useMemo(() => [
    { Icon: Code, label: 'React.js', x: 15, y: 25, z: 0, speed: 0.02, color: 'text-blue-400' },
    { Icon: Database, label: 'MongoDB', x: 80, y: 20, z: 0, speed: 0.025, color: 'text-green-400' },
    { Icon: Globe, label: 'Express.js', x: 20, y: 70, z: 0, speed: 0.03, color: 'text-orange-400' },
    { Icon: Smartphone, label: 'React Native', x: 75, y: 75, z: 0, speed: 0.035, color: 'text-purple-400' },
    { Icon: Cpu, label: 'Node.js', x: 50, y: 15, z: 0, speed: 0.02, color: 'text-cyan-400' },
    { Icon: Layers, label: 'MERN Stack', x: 10, y: 50, z: 0, speed: 0.03, color: 'text-pink-400' },
    { Icon: GitBranch, label: 'TypeScript', x: 85, y: 50, z: 0, speed: 0.025, color: 'text-yellow-400' },
    { Icon: Terminal, label: 'Next.js', x: 25, y: 90, z: 0, speed: 0.04, color: 'text-red-400' },
    { Icon: Zap, label: 'Mobile Apps', x: 70, y: 90, z: 0, speed: 0.03, color: 'text-indigo-400' },
    { Icon: Sparkles, label: 'Full Stack', x: 50, y: 85, z: 0, speed: 0.02, color: 'text-emerald-400' },
  ], []);

  // Typing and deleting effect
  useEffect(() => {
    const currentText = taglines[currentTagline];
    const typingSpeed = 100;
    const deletingSpeed = 50;
    const pauseTime = 2000;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        // Typing phase
        if (displayedText.length < currentText.length) {
          setDisplayedText(currentText.slice(0, displayedText.length + 1));
        } else {
          // Finished typing, wait then start deleting
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else {
        // Deleting phase
        if (displayedText.length > 0) {
          setDisplayedText(displayedText.slice(0, -1));
        } else {
          // Finished deleting, move to next tagline
          setIsDeleting(false);
        setCurrentTagline((prev) => (prev + 1) % taglines.length);
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentTagline, taglines]);

  // Time-based animation for smooth effects
  useEffect(() => {
    const animateTime = () => {
      setTime(Date.now() * 0.001);
      requestAnimationFrame(animateTime);
    };
    animateTime();
  }, []);

  // Ultra-smooth scroll effect with animations
  useEffect(() => {
    let ticking = false;
    let lastScrollY = 0;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          setScrollY(currentScrollY);
          
          // Add smooth scroll momentum
          const scrollDelta = currentScrollY - lastScrollY;
          if (Math.abs(scrollDelta) > 1) {
            // Trigger smooth scroll animations
            document.documentElement.style.setProperty('--scroll-velocity', scrollDelta.toString());
          }
          
          lastScrollY = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    // Enhanced scroll event listener
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Mouse tracking for interactive effects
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

  // Minimal scroll calculations
  const getScrollTransform = (baseY: number, speed: number = 0.05) => {
    const y = baseY + (scrollY * speed);
    return `translate3d(0, ${y}px, 0)`;
  };

  const getScrollOpacity = (baseOpacity: number = 1, fadeStart: number = 600) => {
    const opacity = Math.max(0, baseOpacity - (scrollY / fadeStart));
    return opacity;
  };

  return (
    <section 
      ref={heroRef}
      className="min-h-screen relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
    >
      {/* Professional Grid Background */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          transform: `translate(${mousePosition.x * 1}px, ${mousePosition.y * 1}px)`,
          opacity: getScrollOpacity(0.25, 800)
        }}
      />

      {/* Subtle Tech Icons - More Professional */}
      <div className="absolute inset-0 pointer-events-none">
        {techIcons.map(({ Icon, label, x, y, speed, color }, index) => {
          const floatX = x + Math.sin(time * speed + index) * 1;
          const floatY = y + Math.cos(time * speed * 0.8 + index) * 1;
          const mouseInfluence = 5;
          const finalX = floatX + (mousePosition.x - 0.5) * mouseInfluence;
          const finalY = floatY + (mousePosition.y - 0.5) * mouseInfluence;
          const scale = 1 + Math.sin(time * speed * 2 + index) * 0.05;
          const rotation = Math.sin(time * speed + index) * 5;
          
          // Minimal scroll effects
          const scrollParallax = scrollY * 0.01; // Very subtle parallax
          const scrollOpacity = getScrollOpacity(0.7, 800);
          
          return (
            <div
              key={index}
              className={`absolute group transition-all duration-700 hover:scale-110 ${color} hidden sm:block`}
        style={{ 
                left: `${finalX}%`,
                top: `${finalY + scrollParallax}%`,
          transform: `
            perspective(1000px) 
                  rotateX(${Math.sin(time * speed + index) * 5}deg)
                  rotateY(${Math.cos(time * speed + index) * 5}deg)
                  rotateZ(${rotation}deg)
                  scale(${scale})
                  translateZ(${Math.sin(time * speed * 1.5 + index) * 10}px)
                `,
                filter: `drop-shadow(0 0 10px currentColor)`,
                opacity: scrollOpacity,
              }}
            >
              <Icon 
                className="w-6 h-6 sm:w-8 sm:h-8 transition-all duration-500 group-hover:drop-shadow-xl" 
          style={{
                  filter: `hue-rotate(${Math.sin(time * 0.3 + index) * 15}deg)`,
                }}
              />
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-slate-800/90 text-white text-xs px-2 py-1 rounded whitespace-nowrap border border-slate-600">
                  {label}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Professional Code Lines Animation */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 8 }, (_, i) => (
          <div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
            style={{ 
              left: `${i * 12.5}%`,
              top: `${20 + i * 10}%`,
              width: '200px',
              transform: `translateX(${Math.sin(time * 0.5 + i) * 50}px)`,
              opacity: 0.3,
            }} 
          />
        ))}
      </div>
      
      {/* Main Content with Minimal Scroll Effects */}
      <div 
        className="container mx-auto px-4 sm:px-6 text-center relative z-20"
        style={{
          transform: getScrollTransform(0, -0.01),
          opacity: getScrollOpacity(1, 700)
        }}
      >
        <div className="max-w-6xl mx-auto space-y-8 sm:space-y-12 relative">
          {/* Professional Header */}
          <div className="space-y-6 sm:space-y-8 fade-in-up">
            {/* Name and Title */}
            <div className="space-y-3 sm:space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white relative group">
                <span className="relative z-10 inline-block">
                BEእMNET
              </span>
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </h1>
              
              <div className="space-y-2">
                <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-slate-300 font-light">
                  Senior MERN Stack Developer
                </div>
                <div className="text-sm sm:text-base md:text-lg text-slate-400 px-4">
                  📍 Addis Ababa, Ethiopia • Available for Remote Work
                </div>
            </div>
          </div>

            {/* Professional Taglines with Typing Effect */}
          <div className="h-16 sm:h-20 flex items-center justify-center fade-in-up px-4" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
                <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl text-center text-slate-300 font-light min-h-[2rem] sm:min-h-[2.5rem] flex items-center justify-center">
                <span className="relative">
                    {displayedText}
                  <span className="absolute -right-1 top-0 w-0.5 h-full bg-primary animate-pulse"></span>
                </span>
              </h2>
            </div>
          </div>

            {/* Professional Stats */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8 text-xs sm:text-sm text-slate-400 fade-in-up px-4" style={{ animationDelay: '0.3s' }}>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span>3+ Years MERN</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span>50+ Projects</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span>React Native Expert</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                <span>Remote Available</span>
              </div>
            </div>
          </div>

          {/* Professional Call to Action */}
          <div className="flex justify-center items-center fade-in-up px-4" style={{ animationDelay: '0.4s' }}>
            <Button 
              size="lg"
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-8 sm:px-12 md:px-16 py-4 sm:py-5 text-lg sm:text-xl hover:shadow-2xl hover:shadow-blue-500/30 group relative overflow-hidden rounded-lg transition-all duration-300 hover:scale-105 border border-blue-500/20 w-full sm:w-auto"
            >
              <span className="relative z-10">Let's Talk</span>
              <div className="absolute inset-0 bg-white/10 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
            </Button>
          </div>

          {/* Professional Social Links */}
          <div className="flex justify-center space-x-6 sm:space-x-8 fade-in-up px-4" style={{ animationDelay: '0.6s' }}>
            {[
              { Icon: Linkedin, href: "https://www.linkedin.com/in/bemnet-jemal", label: "LinkedIn", delay: 0 },
              { Icon: Send, href: "https://t.me/Bemnet_be", label: "Telegram", delay: 100 },
              { Icon: Phone, href: "tel:+251943626231", label: "Phone", delay: 200 },
              { Icon: Mail, href: "mailto:bemnetbe30@gmail.com", label: "Email", delay: 300 }
            ].map(({ Icon, href, label, delay }, index) => (
              <a 
                key={index}
                href={href} 
                className="text-slate-400 hover:text-white transition-all duration-300 hover:drop-shadow-lg group relative"
                style={{ animationDelay: `${delay}ms` }}
                title={label}
              >
                <Icon className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-slate-800/90 text-white text-xs px-2 py-1 rounded whitespace-nowrap border border-slate-600">
                    {label}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;