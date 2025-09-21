import { Code, Smartphone, Server, Users, Lightbulb, MessageSquare } from 'lucide-react';
import { useState, useEffect, useRef, useMemo } from 'react';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedSkills, setAnimatedSkills] = useState<{ [key: string]: number }>({});
  const skillsRef = useRef<HTMLDivElement>(null);
  const technicalSkills = useMemo(() => [
    { name: 'React', level: 95, category: 'Frontend' },
    { name: 'React Native', level: 90, category: 'Mobile' },
    { name: 'Next.js', level: 90, category: 'Frontend' },
    { name: 'Node.js', level: 88, category: 'Backend' },
    { name: 'TypeScript', level: 92, category: 'Language' },
    { name: 'TailwindCSS', level: 95, category: 'Styling' },
    { name: 'MongoDB', level: 80, category: 'Database' },
  ], []);

  const softSkills = [
    { name: 'Leadership', icon: Users, description: 'Leading development teams and mentoring junior developers' },
    { name: 'Problem-Solving', icon: Lightbulb, description: 'Analytical thinking and creative solution development' },
    { name: 'Teamwork', icon: MessageSquare, description: 'Collaborative development and cross-functional communication' },
    { name: 'Communication', icon: MessageSquare, description: 'Technical documentation and client presentations' },
  ];

  const categories = [
    { name: 'Frontend', icon: Code, color: 'text-primary' },
    { name: 'Backend', icon: Server, color: 'text-accent' },
    { name: 'Mobile Development', icon: Smartphone, color: 'text-primary-glow' },
  ];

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

    const currentRef = skillsRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  // Animate skill bars when visible
  useEffect(() => {
    if (!isVisible) return;

    const duration = 2500; // 2.5 seconds for smoother animation
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smoother animation
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      
      const newAnimatedSkills: { [key: string]: number } = {};
      technicalSkills.forEach((skill) => {
        newAnimatedSkills[skill.name] = Math.floor(skill.level * easeOutCubic);
      });
      
      setAnimatedSkills(newAnimatedSkills);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        // Ensure final values are exact
        const finalSkills: { [key: string]: number } = {};
        technicalSkills.forEach((skill) => {
          finalSkills[skill.name] = skill.level;
        });
        setAnimatedSkills(finalSkills);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, technicalSkills]);

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="heading-lg gradient-text mb-6">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-hero-gradient mx-auto rounded-full" />
        </div>

        {/* Core Categories */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {categories.map((category) => (
            <div key={category.name} className="glass-card p-6 text-center hover-glow">
              <category.icon className={`w-12 h-12 mx-auto mb-4 ${category.color}`} />
              <h3 className="heading-sm mb-2">{category.name}</h3>
              <p className="text-muted-foreground">
                {category.name === 'Frontend' && 'React, Next.js, TypeScript, TailwindCSS'}
                {category.name === 'Backend' && 'Node.js, Express, MongoDB, PostgreSQL'}
                {category.name === 'Mobile Development' && 'React Native, Firebase'}
              </p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <div ref={skillsRef}>
            <h3 className="heading-sm mb-8 text-center">Technical Skills</h3>
            <div className="space-y-6">
              {technicalSkills.map((skill) => (
                <div key={skill.name} className="glass-card p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-sm text-muted-foreground">{skill.category}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-hero-gradient h-2 rounded-full transition-all duration-75 ease-out"
                      style={{ 
                        width: `${animatedSkills[skill.name] || 0}%`,
                        transition: 'width 0.05s ease-out'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div>
            <h3 className="heading-sm mb-8 text-center">Soft Skills</h3>
            <div className="space-y-6">
              {softSkills.map((skill) => (
                <div key={skill.name} className="glass-card p-6 hover-glow">
                  <div className="flex items-start space-x-4">
                    <skill.icon className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-2">{skill.name}</h4>
                      <p className="text-muted-foreground text-sm">{skill.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;