import { Button } from '@/components/ui/button';
import { ExternalLink, Github, Smartphone, Globe, Users, BookOpen } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'MediConnect',
      subtitle: 'Telemedicine Platform',
      description: 'Web & mobile app for online consultations, appointments, digital prescriptions.',
      longDescription: 'A comprehensive telemedicine platform enabling healthcare providers to conduct virtual consultations, manage patient appointments, and issue digital prescriptions. Features include real-time video calls, patient history management, and secure messaging.',
      tech: ['React', 'Next.js', 'Node.js', 'TypeScript', 'TailwindCSS', 'MongoDB'],
      icon: Users,
      color: 'text-blue-400',
      github: 'https://github.com',
      live: 'https://demo.com',
      category: 'Healthcare'
    },
    {
      title: 'Foodly',
      subtitle: 'Restaurant Ordering & QR Menu System',
      description: 'QR-based digital menu, real-time order tracking.',
      longDescription: 'Modern restaurant ordering system featuring QR code menus, real-time order tracking, payment processing, and kitchen management dashboard. Supports multiple restaurants and customizable menu layouts.',
      tech: ['React Native', 'Flutter', 'Firebase', 'Node.js'],
      icon: Smartphone,
      color: 'text-green-400',
      github: 'https://github.com',
      live: 'https://demo.com',
      category: 'Food & Beverage'
    },
    {
      title: 'TaskHive',
      subtitle: 'Team Collaboration Tool',
      description: 'Productivity app with Kanban boards, chat, analytics dashboards.',
      longDescription: 'Enterprise-grade team collaboration platform with Kanban boards, real-time chat, project analytics, time tracking, and team performance insights. Integrates with popular development tools.',
      tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'TailwindCSS'],
      icon: Users,
      color: 'text-purple-400',
      github: 'https://github.com',
      live: 'https://demo.com',
      category: 'Productivity'
    },
    {
      title: 'EduLink',
      subtitle: 'Online Learning Platform',
      description: 'E-learning platform with courses, quizzes, subscription payments.',
      longDescription: 'Comprehensive online learning management system with course creation, video streaming, interactive quizzes, progress tracking, and subscription-based payment system.',
      tech: ['Next.js', 'TypeScript', 'Firebase', 'Stripe API'],
      icon: BookOpen,
      color: 'text-orange-400',
      github: 'https://github.com',
      live: 'https://demo.com',
      category: 'Education'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="heading-lg gradient-text mb-6">Featured Projects</h2>
          <div className="w-20 h-1 bg-hero-gradient mx-auto rounded-full" />
          <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
            A showcase of my recent work spanning web development, mobile apps, and full-stack solutions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={project.title} className="glass-card p-8 hover-glow group">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-lg bg-secondary/50`}>
                    <project.icon className={`w-8 h-8 ${project.color}`} />
                  </div>
                  <div>
                    <h3 className="heading-sm mb-1">{project.title}</h3>
                    <p className="text-muted-foreground text-sm">{project.subtitle}</p>
                  </div>
                </div>
                <div className="text-xs px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30">
                  {project.category}
                </div>
              </div>

              {/* Description */}
              <p className="text-muted-foreground mb-4">{project.description}</p>
              <p className="text-sm text-muted-foreground/80 mb-6">{project.longDescription}</p>

              {/* Tech Stack */}
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="text-xs px-3 py-1 rounded-full bg-muted text-muted-foreground border border-border">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex space-x-4">
                <Button variant="outline" size="sm" className="flex-1">
                  <Github className="w-4 h-4 mr-2" />
                  Code
                </Button>
                <Button size="sm" className="flex-1 bg-hero-gradient hover:opacity-90 text-white">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Live Demo
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="hover:bg-secondary/50">
            <Github className="w-4 h-4 mr-2" />
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;