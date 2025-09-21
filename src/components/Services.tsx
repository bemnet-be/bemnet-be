import { Code, Smartphone, Server, Settings, Headphones, Zap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Code,
      title: 'Web Development',
      description: 'Modern, responsive websites and web applications using React, Next.js, and TypeScript.',
      features: ['React & Next.js', 'TypeScript', 'Responsive Design', 'SEO Optimization'],
      color: 'text-blue-400'
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Cross-platform mobile applications with React Native for iOS and Android.',
      features: ['React Native', 'Cross-Platform', 'App Store Deployment', 'Firebase Integration'],
      color: 'text-green-400'
    },
    {
      icon: Server,
      title: 'Backend & API Development',
      description: 'Scalable backend solutions with Node.js, Express, and database management.',
      features: ['Node.js & Express', 'REST APIs', 'Database Design', 'Authentication'],
      color: 'text-purple-400'
    },
    {
      icon: Settings,
      title: 'Custom System Development',
      description: 'Tailored software solutions and custom systems built to meet specific business requirements.',
      features: ['Custom Solutions', 'System Integration', 'API Development', 'Database Design'],
      color: 'text-orange-400'
    },
    {
      icon: Zap,
      title: 'Tech Consulting',
      description: 'Strategic technology consulting to help you choose the right stack and architecture.',
      features: ['Technology Stack', 'Architecture Planning', 'Performance Optimization', 'Best Practices'],
      color: 'text-cyan-400'
    },
    {
      icon: Headphones,
      title: 'Support & Maintenance',
      description: 'Ongoing support, updates, and maintenance for your applications and websites.',
      features: ['Bug Fixes', 'Performance Monitoring', 'Updates & Upgrades', '24/7 Support'],
      color: 'text-pink-400'
    }
  ];

  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="heading-lg gradient-text mb-6">Services</h2>
          <div className="w-20 h-1 bg-hero-gradient mx-auto rounded-full" />
          <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
            Comprehensive development services to bring your ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.title} className="glass-card p-8 hover-glow group">
              <div className={`w-12 h-12 rounded-lg bg-secondary/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className={`w-6 h-6 ${service.color}`} />
              </div>
              
              <h3 className="heading-sm mb-4">{service.title}</h3>
              <p className="text-muted-foreground mb-6">{service.description}</p>
              
              <ul className="space-y-2">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="glass-card p-8 max-w-2xl mx-auto">
            <h3 className="heading-sm mb-4">Ready to Start Your Project?</h3>
            <p className="text-muted-foreground mb-6">
              Let's discuss how I can help bring your vision to life with modern, scalable solutions.
            </p>
            <div className="flex justify-center">
              <button 
                onClick={() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="px-6 py-3 bg-hero-gradient text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;