import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import ServicesSection from '@/app/components/ServicesSection';

export const metadata: Metadata = {
  title: 'Solar Services | ASYS Insta Power',
  description:
    'Explore ASYS Solar PV solutions, battery energy storage systems (BESS), and integrated clean-energy services for residential, commercial, and industrial needs.',
};

export default function ServicesPage() {
  return (
    <SiteShell>
      <main>
        <ServicesSection standalone />
      </main>
    </SiteShell>
  );
}
