import type { Metadata } from 'next';
import { LegalPage } from '@/components/layout/LegalPage';
import { privacy } from '@/config/legal';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Dhruti collects and uses information submitted through this website.',
  alternates: { canonical: '/privacy/' },
};

export default function Page() {
  return <LegalPage doc={privacy} />;
}
