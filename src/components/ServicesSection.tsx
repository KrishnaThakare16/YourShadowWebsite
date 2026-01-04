import { Megaphone, Palette, Users, Film, TrendingUp,Globe } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import StaggerContainer, { StaggerItem } from './StaggerContainer';

const services = [
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    description: 'Data-driven campaigns that cut through the noise and deliver measurable results.',
  },
  {
    icon: Palette,
    title: 'Branding & Identity',
    description: 'Crafting distinctive brand identities that resonate and leave lasting impressions.',
  },
  {
    icon: Users,
    title: 'Social Media Management',
    description: 'Building engaged communities and amplifying your voice across platforms.',
  },
  {
    icon: Film,
    title: 'Content Creation',
    description: 'Compelling visuals and storytelling that captivates your audience.',
  },
  {
    icon: TrendingUp,
    title: 'Performance Marketing',
    description: 'ROI-focused strategies that scale your growth and maximize conversions.',
  },
  {
    icon: Globe,
    title: 'Website & UI/UX Design',
    description: 'High-converting, visually striking websites designed for performance and user experience.',
  },
];


const ServicesSection = () => {
  return (
    <section id="services" className="py-24 md:py-32 relative">
      <div className="container px-6">
        {/* Section header */}
        <ScrollReveal className="max-w-2xl mb-16">
          <p className="text-primary text-sm tracking-[0.2em] uppercase mb-4">What We Do</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">
            Services Built for
            <br />
            <span className="text-muted-foreground">Modern Brands</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            From strategy to execution, we provide end-to-end digital solutions 
            that transform how brands connect with their audience.
          </p>
        </ScrollReveal>

        {/* Services grid */}
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
          {services.map((service) => (
            <StaggerItem key={service.title}>
              <div className="group p-8 bg-card border border-border rounded-2xl card-hover h-full">
                {/* Icon */}
                <div className="w-12 h-12 mb-6 flex items-center justify-center rounded-xl bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
                  <service.icon className="w-6 h-6" />
                </div>

                {/* Content */}
                <h3 className="font-heading text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>

                {/* Hover accent line */}
                <div className="mt-6 h-0.5 w-0 bg-primary transition-all duration-500 group-hover:w-12" />
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default ServicesSection;
