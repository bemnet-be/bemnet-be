const About = () => {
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
                My expertise spans <span className="text-primary">frontend, backend, and mobile development</span>, with a strong command of React, React Native, Flutter, Next.js, Node.js, TypeScript, and TailwindCSS.
              </p>
              
              <p className="text-lg leading-relaxed text-muted-foreground">
                I thrive at the intersection of <span className="text-accent">creativity and problem-solving</span>, and I'm passionate about writing clean, maintainable code while delivering seamless user experiences.
              </p>
            </div>

            <div className="glass-card p-8">
              <h3 className="heading-sm mb-6 text-center">Quick Stats</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">3+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">15+</div>
                  <div className="text-sm text-muted-foreground">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">8+</div>
                  <div className="text-sm text-muted-foreground">Technologies</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">100%</div>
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