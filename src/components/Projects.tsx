import { Button } from '@/components/ui/button';
import { ExternalLink, Globe, Users } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'BGI Ethiopia Web Redesign',
      subtitle: 'Enhancing Visibility and User Experience',
      description: 'Developed a user-friendly website showcasing BGI Ethiopia\'s brands, history, and values while enabling job applications and news updates.',
      longDescription: 'Designed a responsive, visually appealing site with smooth navigation, integrating modern UI/UX principles and robust backend systems for scalability. Enhanced brand visibility, streamlined recruitment, and boosted customer engagement globally.',
      tech: ['React', 'Front-End Development', 'Web Development'],
      icon: Globe,
      color: 'text-blue-400',
      github: '#',
      live: 'https://www.bgiethiopia.com/',
      category: 'Corporate Website'
    },
    {
      title: 'Wastina Health Insurance',
      subtitle: 'Health Insurance Package System',
      description: 'Developed a responsive web app for purchasing health insurance packages with secure API integration and admin dashboard.',
      longDescription: 'Built with React, TypeScript, Tailwind, and TanStack Query, the platform enables users to browse, book, and manage insurance plans. Improved accessibility and streamlined the insurance buying process for customers.',
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'API Integration'],
      icon: Users,
      color: 'text-green-400',
      github: '#',
      live: 'https://mywastina.com/',
      category: 'Healthcare'
    },
    // {
    //   title: 'Castel Winery Website',
    //   subtitle: 'Highlighting Ethiopian Wines and Sustainability',
    //   description: 'Developed a modern, interactive website to promote Castel Winery\'s sustainable wine production and heritage in Ethiopia.',
    //   longDescription: 'Built a responsive platform with intuitive navigation, showcasing products, awards, and vineyard tours, integrating online ordering capabilities. Boosted brand awareness, streamlined e-commerce, and enhanced global engagement with Ethiopian wines.',
    //   tech: ['React', 'Front-End Development', 'Web Development'],
    //   icon: Globe,
    //   color: 'text-purple-400',
    //   github: '#',
    //   live: '#',
    //   category: 'E-commerce'
    // },
    {
      title: 'HabariDoc',
      subtitle: 'Telemedicine Web Application',
      description: 'Developed the frontend for a telemedicine platform enabling patients to search doctors, book appointments, and attend video consultations.',
      longDescription: 'Built with TypeScript, Tailwind CSS, and TanStack Query, the solution improved accessibility and streamlined doctor-patient interaction with a responsive, user-friendly UI.',
      tech: ['TypeScript', 'React', 'Mobile app', 'Web app'],
      icon: Users,
      color: 'text-orange-400',
      github: '#',
      live: 'https://habaridoc.com/',
      category: 'Healthcare'
    },
    {
      title: 'Kerchanshe Coffee Website',
      subtitle: 'Promoting Ethiopian Coffee Heritage',
      description: 'Developed a dynamic website for Kerchanshe Coffee, highlighting Ethiopia\'s coffee heritage, sourcing practices, and commitment to sustainability.',
      longDescription: 'Built a responsive platform featuring detailed product information, farm insights, and online orders, ensuring seamless user experience across devices. Boosted global awareness of Ethiopian coffee, promoted sustainable practices, and enhanced customer engagement and sales.',
      tech: ['React', 'Full Stack Development'],
      icon: Globe,
      color: 'text-yellow-400',
      github: '#',
      live: 'https://www.kerchanshecoffee.com/',
      category: 'E-commerce'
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
              <div className="flex justify-center">
                <Button 
                  size="sm" 
                  className="px-8 bg-hero-gradient hover:opacity-90 text-white"
                  onClick={() => window.open(project.live, '_blank')}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Live Demo
                </Button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;