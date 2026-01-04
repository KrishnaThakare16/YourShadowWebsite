import { motion } from 'framer-motion';
import { Instagram, Twitter, Linkedin, Mail } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const Footer = () => {
  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:yourshadow.connect@gmail.com', label: 'Email' },
  ];

  const footerLinks = [
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="py-16 border-t border-border">
      <div className="container px-6">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            
            {/* Logo */}
            <div className="flex items-center gap-1">
              <span className="font-heading text-4xl font-bold text-foreground">Your</span>
              <span className="font-heading text-4xl font-bold text-primary">Shadow</span>
            </div>

            {/* Info (ADDED) */}
            <div className="text-sm text-muted-foreground text-center md:text-left">
              <p>Mo No: <span className="text-foreground">+91 93223 75799</span></p>
              <p>
                Email:{' '}
                <a
                  href="mailto:yourshadow.connect@gmail.com"
                  className="text-foreground hover:text-primary transition-colors"
                >
                  yourshadow.connect@gmail.com
                </a>
              </p>
            </div>

            {/* Links */}
            <nav className="flex items-center gap-8">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors link-underline"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Social */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>

          </div>
        </ScrollReveal>

        {/* Copyright */}
        <ScrollReveal delay={0.2}>
          <div className="mt-12 pt-8 border-t border-border text-center">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} YourShadow. All rights reserved.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
};

export default Footer;
