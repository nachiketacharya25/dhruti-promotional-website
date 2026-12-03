import type { Metadata } from 'next';
import { LegalPage } from '@/components/layout/LegalPage';
import { terms } from '@/config/legal';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'The terms governing use of the Dhruti website.',
  alternates: { canonical: '/terms/' },
};

export default function Page() {
  return <LegalPage doc={terms} />;
}
