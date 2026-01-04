import { ExternalLink } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import StaggerContainer, { StaggerItem } from './StaggerContainer';

const projects = [
  {
    title: 'Automobile',
    category: 'Branding & Digital',
    description: 'Complete brand identity and e-commerce experience for a premium fashion label.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
  },
  {
    title: 'Renewable Energy Sector',
    category: 'Digital Marketing',
    description: 'Go-to-market strategy and campaign that achieved 500% user growth.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop',
  },
  {
    title: 'Wellness Platform',
    category: 'Content & Social',
    description: 'Content strategy and social presence that built a community of 100K+.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop',
  },
  {
    title: 'Event Management Firms',
    category: 'Branding',
    description: 'Strategic repositioning and visual identity for a financial services company.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop',
  },
];

const WorkSection = () => {
  return (
    <section id="work" className="py-24 md:py-32 relative">
      <div className="container px-6">
        {/* Section header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div className="max-w-xl">
              <p className="text-primary text-sm tracking-[0.2em] uppercase mb-4">Our Work</p>
              <h2 className="font-heading text-3xl md:text-5xl font-bold">
                Selected
                <br />
                <span className="text-muted-foreground">Projects</span>
              </h2>
            </div>
            <p className="text-muted-foreground max-w-md">
              A glimpse into the work we've crafted for brands that dare to be different.
            </p>
          </div>
        </ScrollReveal>

        {/* Projects grid */}
        <StaggerContainer className="grid md:grid-cols-2 gap-8" staggerDelay={0.15}>
          {projects.map((project) => (
            <StaggerItem key={project.title}>
              <div className="group relative overflow-hidden rounded-2xl bg-card border border-border card-hover cursor-pointer">
                {/* Image */}
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <p className="text-primary text-xs tracking-widest uppercase mb-2">
                    {project.category}
                  </p>
                  <h3 className="font-heading text-2xl font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {project.description}
                  </p>
                </div>

                {/* External link icon */}
                <div className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full bg-foreground/10 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:bg-primary">
                  <ExternalLink className="w-4 h-4 text-foreground group-hover:text-primary-foreground transition-colors" />
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default WorkSection;
