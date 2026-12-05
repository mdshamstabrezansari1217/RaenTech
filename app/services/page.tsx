import type { Metadata } from 'next';
import { ServicePageContent } from '@/components/service-pages';

export const metadata: Metadata = {
  title: 'Services | RaenTech',
  description: 'Explore RaenTech software engineering, cloud, AI, and digital transformation services',
};

export default function ServicesPage() {
  return <ServicePageContent />;
}
