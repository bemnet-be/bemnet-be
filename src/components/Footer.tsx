import { Linkedin, Send, Mail, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/in/bemnet-jemal', label: 'LinkedIn' },
    { icon: Send, href: 'https://t.me/Bemnet_be', label: 'Telegram' },
    { icon: Mail, href: 'mailto:bemnetbe30@gmail.com', label: 'Email' },
    { icon: Phone, href: 'tel:+251943626231', label: 'Phone' }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <div className="text-center md:text-left">
            <button 
              onClick={scrollToTop}
              className="text-2xl font-bold gradient-text hover:opacity-80 transition-opacity"
            >
              BEእMNET
            </button>
            <p className="text-muted-foreground mt-2">
              Full Stack & Mobile Developer
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6">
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

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-muted-foreground text-sm">
              © {currentYear} BEእMNET. All rights reserved.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border mt-8 pt-8">
          {/* <div className="text-center">
            <p className="text-xs text-muted-foreground">
              This portfolio was built with React, TypeScript, TailwindCSS, and lots of passion for clean code.
            </p>
          </div> */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;