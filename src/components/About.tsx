import { useState, useEffect, useRef } from 'react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({
    years: 0,
    projects: 0,
    technologies: 0,
    satisfaction: 0
  });
  const statsRef = useRef<HTMLDivElement>(null);

  // Intersection Observer to trigger animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const currentRef = statsRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  // Animate numbers when visible
  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000; // 2 seconds
    const steps = 60; // 60 steps for smooth animation
    const stepDuration = duration / steps;

    const targets = {
      years: 3,
      projects: 50,
      technologies: 8,
      satisfaction: 100
    };

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      
      setCounts({
        years: Math.floor(targets.years * progress),
        projects: Math.floor(targets.projects * progress),
        technologies: Math.floor(targets.technologies * progress),
        satisfaction: Math.floor(targets.satisfaction * progress)
      });

      if (step >= steps) {
        clearInterval(timer);
        setCounts(targets); // Ensure final values are exact
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isVisible]);

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="heading-lg gradient-text mb-6">About Me</h2>
            <div className="w-20 h-1 bg-hero-gradient mx-auto rounded-full" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-muted-foreground">
                I'm <span className="text-primary font-semibold">Bemnet Jemal</span>, a passionate Full Stack & Mobile Developer based in Addis Ababa, Ethiopia, with <span className="text-accent font-semibold">3+ years of experience</span> building scalable, user-friendly digital solutions.
              </p>
              
              <p className="text-lg leading-relaxed text-muted-foreground">
                My expertise spans <span className="text-primary">frontend, backend, and mobile development</span>, with a strong command of React, React Native, Next.js, Node.js, TypeScript, and TailwindCSS.
              </p>
              
              <p className="text-lg leading-relaxed text-muted-foreground">
                I thrive at the intersection of <span className="text-accent">creativity and problem-solving</span>, and I'm passionate about writing clean, maintainable code while delivering seamless user experiences.
              </p>
            </div>

            <div ref={statsRef} className="glass-card p-8">
              <h3 className="heading-sm mb-6 text-center">Quick Stats</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">{counts.years}+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">{counts.projects}+</div>
                  <div className="text-sm text-muted-foreground">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">{counts.technologies}+</div>
                  <div className="text-sm text-muted-foreground">Technologies</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">{counts.satisfaction}%</div>
                  <div className="text-sm text-muted-foreground">Client Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;