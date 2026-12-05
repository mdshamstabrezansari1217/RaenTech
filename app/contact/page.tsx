import type { Metadata } from 'next';
import { ContactPageContent } from '@/components/contact-page';

export const metadata: Metadata = {
  title: 'Contact | RaenTech',
  description: 'Talk to RaenTech about websites, mobile apps, custom software, cloud, and AI projects',
};

export default function ContactPage() {
  return <ContactPageContent />;
}
