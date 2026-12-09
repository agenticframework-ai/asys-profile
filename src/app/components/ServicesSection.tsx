import React from 'react';
import Icon from '@/components/ui/AppIcon';
import Reveal from '@/components/Reveal';

const SERVICES = [
  {
    key: 'solar-pv',
    icon: 'SunIcon',
    title: 'Solar PV Solutions',
    body: 'Turn sunlight into usable electricity with solar photovoltaic solutions for residential, commercial, and industrial energy needs.',
    background: 'from-[#315d91] to-[#17335d]',
  },
  {
    key: 'bess',
    icon: 'Battery100Icon',
    title: 'Battery Energy Storage (BESS)',
    body: 'Store energy for when it is needed. Battery storage solutions can help manage energy use and support power availability.',
    background: 'from-[#226a61] to-[#123f3b]',
  },
  {
    key: 'integrated',
    icon: 'BoltIcon',
    title: 'Integrated Clean Energy',
    body: 'Bring solar generation and battery storage together in an energy solution planned around your site, usage, and project goals.',
    background: 'from-[#557b42] to-[#255038]',
  },
];

export default function ServicesSection({ standalone = false }: { standalone?: boolean }) {
  const Title = standalone ? 'h1' : 'h2';

  return (
    <section
      id="services"
      className={`scroll-mt-28 bg-secondary ${
        standalone ? 'pb-16 pt-28 md:pb-24 md:pt-36' : 'py-16 md:py-24'
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono-label text-xs text-solar">Core offerings</p>
              <Title className="text-display-lg mt-5 font-extrabold text-primary">
                Solar engineering and EPC, from DPR to lifetime upkeep.
              </Title>
            </div>
            <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
              Feasibility, Tier-1 procurement, certified installation and proactive maintenance under
              one accountable team.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal key={service.key} delay={index * 90} className="h-full">
              <article
                className={`group relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-3xl bg-gradient-to-br p-7 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-8 ${service.background}`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border-[24px] border-white/[0.04]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/[0.06]"
                />
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-accent">
                  <Icon name={service.icon} size={26} />
                </span>
                <h3 className="relative z-10 mt-8 text-2xl font-extrabold leading-tight md:text-[1.4rem] lg:text-2xl">
                  {service.title}
                </h3>
                <p className="relative z-10 mt-4 flex-1 text-[15px] leading-7 text-white/80">
                  {service.body}
                </p>
                <a
                  href="/contact"
                  className="relative z-10 mt-8 inline-flex min-h-12 items-center gap-3 self-start rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-foreground shadow-sm transition-colors hover:bg-white hover:text-primary"
                >
                  Learn More
                  <Icon name="ArrowRightIcon" size={16} />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}