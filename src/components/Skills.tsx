import { Code, Smartphone, Server, Users, Lightbulb, MessageSquare } from 'lucide-react';

const Skills = () => {
  const technicalSkills = [
    { name: 'React', level: 95, category: 'Frontend' },
    { name: 'React Native', level: 90, category: 'Mobile' },
    { name: 'Flutter', level: 85, category: 'Mobile' },
    { name: 'Next.js', level: 90, category: 'Frontend' },
    { name: 'Node.js', level: 88, category: 'Backend' },
    { name: 'TypeScript', level: 92, category: 'Language' },
    { name: 'TailwindCSS', level: 95, category: 'Styling' },
    { name: 'MongoDB', level: 80, category: 'Database' },
  ];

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
                {category.name === 'Mobile Development' && 'React Native, Flutter, Firebase'}
              </p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <div>
            <h3 className="heading-sm mb-8 text-center">Technical Skills</h3>
            <div className="space-y-6">
              {technicalSkills.map((skill) => (
                <div key={skill.name} className="glass-card p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-sm text-muted-foreground">{skill.category}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-hero-gradient h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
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