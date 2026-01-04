import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = `New Enquiry from ${formData.name}`;
    const body = `
Name: ${formData.name}
Email: ${formData.email}
Mobile: ${formData.mobile}

Message:
${formData.message}
    `;

    window.location.href = `mailto:yourshadow.connect@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative bg-secondary/30">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/5 rounded-full blur-[120px]" />

      <div className="container px-6 relative">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <p className="text-primary text-lg tracking-[0.2em] uppercase mb-4">
              Get in Touch
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">
              Let's Create
              <br />
              <span className="text-muted-foreground">Something Great</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Ready to elevate your brand? We'd love to hear about your project.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <motion.div>
                  <label className="block text-sm text-muted-foreground mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-4 bg-card border border-border rounded-xl"
                    required
                  />
                </motion.div>

                <motion.div>
                  <label className="block text-sm text-muted-foreground mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-4 bg-card border border-border rounded-xl"
                    required
                  />
                </motion.div>
              </div>

              {/* Mobile Number */}
              <div>
                <label className="block text-sm text-muted-foreground mb-2">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  value={formData.mobile}
                  onChange={(e) =>
                    setFormData({ ...formData, mobile: e.target.value })
                  }
                  className="w-full px-4 py-4 bg-card border border-border rounded-xl"
                  placeholder="+91 XXXXX XXXXX"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">
                  Your Message
                </label>
                <textarea
                  rows={6}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-4 bg-card border border-border rounded-xl resize-none"
                  required
                />
              </div>

              <div className="flex justify-center">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-full"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
