'use client';

import { useRouter } from 'next/navigation';
import { ServicesDirectory } from '@/components/services-directory';

export function ServicePageContent() {
  const router = useRouter();
  const contact = () => router.push('/#contact');
  return <ServicesDirectory onContact={contact} />;
}
