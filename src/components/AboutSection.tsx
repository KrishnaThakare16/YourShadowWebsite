import ScrollReveal from './ScrollReveal';
import StaggerContainer, { StaggerItem } from './StaggerContainer';

const AboutSection = () => {
  const stats = [
    { value: '50+', label: 'Projects Delivered' },
    { value: '50+', label: 'Happy Clients' },
    { value: '4+', label: 'Years Experience' },
    { value: '12', label: 'Team Members' },
  ];

  return (
    <section id="about" className="py-24 md:py-32 relative bg-secondary/30">
      {/* Ambient glow */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />

      <div className="container px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <ScrollReveal direction="left">
            <p className="text-primary text-sm tracking-[0.2em] uppercase mb-4">About Us</p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-8">
              The Creative Force
              <br />
              <span className="text-muted-foreground">Behind the Brands</span>
            </h2>
            
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                YourShadow isn't just another agency. We're the silent architects of digital success, 
                working in the background to elevate brands into the spotlight.
              </p>
              <p>
                Founded on the belief that great work speaks for itself, we combine strategic thinking 
                with creative excellence to deliver results that matter. Our team of strategists, 
                designers, and digital experts work as one to transform visions into reality.
              </p>
              <p>
                We don't chase trends—we set them. Every campaign, every design, every strategy 
                is crafted with precision and purpose.
              </p>
            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 mt-8 text-primary hover:text-primary/80 transition-colors link-underline"
            >
              <span>Connect with us</span>
              <span>→</span>
            </a>
          </ScrollReveal>

          {/* Stats grid */}
          <StaggerContainer className="grid grid-cols-2 gap-6" staggerDelay={0.15}>
            {stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="p-8 bg-card border border-border rounded-2xl text-center group hover:border-primary/30 transition-colors duration-500">
                  <div className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-500">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground text-sm">
                    {stat.label}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
