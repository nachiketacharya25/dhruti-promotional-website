import type { Metadata } from 'next';
import { LegalPage } from '@/components/layout/LegalPage';
import { disclaimer } from '@/config/legal';

export const metadata: Metadata = {
  title: 'Risk Disclaimer',
  description: 'What Dhruti does and does not do, and the risks involved in automated trading.',
  alternates: { canonical: '/disclaimer/' },
};

export default function Page() {
  return <LegalPage doc={disclaimer} />;
}
