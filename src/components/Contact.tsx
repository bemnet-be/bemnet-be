import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Send, Linkedin, Instagram } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const ctaMessages = [
    "Let's Build Something Amazing Together.",
    "Your Ideas + My Code = Digital Innovation.",
    "Got a project in mind? I'd love to hear from you.",
    "Ready to turn your vision into reality?"
  ];

  const ctaActions = [
    "Contact Me",
    "Start a Project", 
    "Let's Talk",
    "Work With Me"
  ];

  const [currentCta, setCurrentCta] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCta((prev) => (prev + 1) % ctaMessages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [ctaMessages.length]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const contactInfo = [
    { 
      icon: Mail, 
      label: 'Email', 
      value: 'bemnetbe30@gmail.com',
      href: 'mailto:bemnetbe30@gmail.com',
      action: 'Open email client'
    },
    { 
      icon: Phone, 
      label: 'Phone', 
      value: '+251 943 626 231',
      href: 'tel:+251943626231',
      action: 'Call phone number'
    },
    { 
      icon: MapPin, 
      label: 'Location', 
      value: 'Addis Ababa, Ethiopia',
      href: 'https://maps.google.com/?q=Addis+Ababa+Ethiopia',
      action: 'Open in Google Maps'
    }
  ];

  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/in/bemnet-jemal', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/bemnet_be', label: 'Instagram' }
  ];

  return (
    <section id="contact" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="heading-lg gradient-text mb-6">Get In Touch</h2>
          <div className="w-20 h-1 bg-hero-gradient mx-auto rounded-full" />
        </div>

        {/* Rotating CTA */}
        <div className="text-center mb-12">
          <div className="h-16 flex items-center justify-center">
            <h3 className="heading-md text-center transition-all duration-500">
              {ctaMessages[currentCta]}
            </h3>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="heading-sm mb-6">Let's Connect</h3>
              <p className="text-muted-foreground mb-8">
                I'm always open to discussing new opportunities, interesting projects, 
                or just having a chat about technology and development.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  target={info.label === 'Location' ? '_blank' : undefined}
                  rel={info.label === 'Location' ? 'noopener noreferrer' : undefined}
                  className="flex items-center space-x-4 p-4 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer group"
                  title={info.action}
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                    <info.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium group-hover:text-primary transition-colors">{info.label}</div>
                    <div className="text-muted-foreground group-hover:text-foreground transition-colors">{info.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold mb-4">Follow Me</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 rounded-lg bg-secondary hover:bg-primary/20 flex items-center justify-center transition-colors hover-glow"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="glass-card p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Subject</label>
                <Input
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Project inquiry, collaboration, etc."
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell me about your project or what you'd like to discuss..."
                  rows={6}
                  required
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-hero-gradient hover:opacity-90 text-white font-medium py-3"
              >
                <Send className="w-4 h-4 mr-2" />
                {ctaActions[currentCta]}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;