import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const HOME_SERVICES = [
  {
    title: 'Solar Energy',
    icon: 'SunIcon',
    description: 'Solar PV solutions for residential, commercial, and industrial energy needs.',
    background: 'from-[#315d91] to-[#17335d]',
  },
  {
    title: 'BESS',
    icon: 'Battery100Icon',
    description: 'Battery storage solutions to help manage energy use and support power availability.',
    background: 'from-[#226a61] to-[#123f3b]',
  },
  {
    title: 'BMS',
    icon: 'CpuChipIcon',
    description: 'Battery Management Systems for the Oil & Gas sector.',
    background: 'from-[#557b42] to-[#255038]',
  },
  {
    title: 'UPS',
    icon: 'ShieldCheckIcon',
    description: 'Uninterruptible power solutions for dependable backup power.',
    background: 'from-[#4a5d83] to-[#202b4d]',
  },
];

export default function HomeServicesCards() {
  return (
    <section
      aria-labelledby="home-services-heading"
      className="surface-grid bg-background pb-0 pt-8 md:pt-10"
    >
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <h2
          id="home-services-heading"
          className="mb-5 text-center text-xl font-extrabold text-primary md:mb-6 md:text-2xl"
        >
          Our Services
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {HOME_SERVICES.map((service) => (
            <article
              key={service.title}
              className={`group relative mx-auto flex h-full min-h-[440px] w-full max-w-[360px] flex-col overflow-hidden rounded-3xl bg-gradient-to-br p-6 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-7 ${service.background}`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[22px] border-white/[0.04]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/[0.06]"
              />
              <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-accent">
                <Icon name={service.icon} size={26} aria-hidden="true" />
              </span>
              <h3 className="relative z-10 mt-8 text-2xl font-extrabold leading-tight">
                {service.title}
              </h3>
              <p className="relative z-10 mt-4 flex-1 text-[15px] leading-7 text-white/80">
                {service.description}
              </p>
              <Link
                href="/services#services"
                className="relative z-10 mt-8 inline-flex min-h-12 items-center gap-3 self-start rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-foreground shadow-sm transition-colors hover:bg-white hover:text-primary"
              >
                Learn More
                <Icon name="ArrowRightIcon" size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
