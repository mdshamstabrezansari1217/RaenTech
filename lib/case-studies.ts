import { defaultSlidesData, type StorySlide } from './story-slides';

const artwork = ['payments', 'cloud', 'ai', 'commerce', 'booking', 'operations'];
const headings = ['Payment platforms', 'Cloud foundations', 'Intelligent systems', 'Connected commerce', 'Appointments made simple', 'A connected team workspace'];
const categories = ['Enterprise software', 'Infrastructure & migration', 'AI & real-time insights', 'Website & e-commerce development', 'Booking website · Concept', 'Business software · Concept'];
const projects: StorySlide[] = [
  ...defaultSlidesData,
  {
    tag: 'booking-concept', category: 'Website development',
    title: 'Forma: a wellness website and appointment booking concept',
    description: 'A welcoming service website with treatment discovery, a clear appointment calendar, and a simple path from choosing a service to booking a visit',
    metrics: 'Service discovery and appointment scheduling',
    impact: 'Concept approach: bring services, availability, and booking into one flow so visitors can plan a visit without switching between tools',
    stack: ['Service pages', 'Booking calendar', 'Time selection', 'Responsive design'],
    image: '/images/case-studies/booking-showcase.png',
  },
  {
    tag: 'operations-concept', category: 'Software development',
    title: 'Orbit: a project planning and team operations concept',
    description: 'A shared workspace for planning projects, assigning tasks, and understanding team capacity, with a clear project board and workload overview',
    metrics: 'Project planning and team visibility',
    impact: 'Concept approach: connect task ownership, project status, and capacity in one workspace to help teams coordinate their next steps',
    stack: ['Project boards', 'Task ownership', 'Team workload', 'Reporting'],
    image: '/images/case-studies/operations-showcase.png',
  },
];


// Match the work described in each study; do not infer services from similar UI.
const serviceIdsByStudy: Record<string, string[]> = {
  payments: ['software-dev'],
  cloud: ['cloud-infra'],
  ai: ['ai-software', 'software-dev'],
  commerce: ['web-dev'],
  booking: ['web-dev'],
  operations: ['software-dev'],
};

export const caseStudies = projects.map((project, index) => ({ ...project, slug: artwork[index], heading: headings[index], service: categories[index], concept: !project.metricValue, serviceIds: serviceIdsByStudy[artwork[index]] ?? [] }));

export function getCaseStudiesForService(serviceId: string) {
  return caseStudies.filter(project => project.serviceIds.includes(serviceId));
}
