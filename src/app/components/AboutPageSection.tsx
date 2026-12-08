import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import Reveal from '@/components/Reveal';
import SolarShowcase from './SolarShowcase';

const WHY_CARDS = [
  {
    column: 'left',
    icon: 'BoltIcon',
    title: 'Comprehensive Engineering Solutions',
    description:
      'We offer integrated solutions across EPC, renewable energy, BESS, BMS, and asset management, delivering diverse capabilities under one roof.',
    image: '/assets/images/solar-installation.png',
    imageAlt: 'Solar technicians installing rooftop solar panels',
    tone: 'navy',
  },
  {
    column: 'right',
    icon: 'ShieldCheckIcon',
    title: 'Commitment to Quality & Excellence',
    description:
      'We focus on engineering precision, stringent quality standards, safety, and operational efficiency to deliver reliable and sustainable solutions.',
    image:
      'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=700&q=85',
    imageAlt: 'Solar panels across an open renewable energy project',
    tone: 'blue',
  },
  {
    column: 'left',
    icon: 'UserGroupIcon',
    title: 'Customer-Centric Approach',
    description:
      "We understand the unique requirements of every project and develop tailored solutions that align with our clients' objectives and long-term business goals.",
    image:
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=700&q=85',
    imageAlt: 'A team collaborating around a table',
    tone: 'light',
  },
  {
    column: 'left',
    icon: 'FlagIcon',
    title: 'Our Mission',
    description:
      'To deliver reliable, high-quality engineering and energy solutions that improve operational efficiency, strengthen energy resilience, and contribute to a cleaner, more sustainable future.',
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=700&q=85',
    imageAlt: 'Solar panels generating clean energy',
    tone: 'light',
  },
  {
    column: 'right',
    icon: 'EyeIcon',
    title: 'Our Vision',
    description:
      'To be a trusted partner in the global energy transition, enabling industries and communities to thrive through innovative, sustainable, and future-ready energy solutions.',
    image:
      'https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=700&q=85',
    imageAlt: 'A renewable energy installation',
    tone: 'light',
  },
] as const;

type WhyCardData = (typeof WHY_CARDS)[number];

function WhyCard({ card, delay }: { card: WhyCardData; delay: number }) {
  const isLight = card.tone === 'light';
  const surfaceClass =
    card.tone === 'navy'
      ? 'border-[#20345f] bg-[#111b3d]'
      : card.tone === 'blue'
        ? 'border-[#32619a] bg-[#1d477f]'
        : 'border-[#bad4f5] bg-[#eaf2fb]';

  return (
    <Reveal delay={delay}>
      <article
        className={`group flex h-full items-center gap-4 rounded-2xl border p-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg md:gap-5 md:p-5 ${surfaceClass}`}
      >
        <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg border border-white/25 md:h-24 md:w-36">
          <AppImage
            src={card.image}
            alt={card.imageAlt}
            fill
            sizes="(max-width: 768px) 112px, 144px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-md bg-primary/90 text-white">
            <Icon name={card.icon} size={16} />
          </span>
        </div>
        <div className="min-w-0">
          <h3
            className={`text-sm font-extrabold leading-snug sm:text-base ${
              isLight ? 'text-primary' : 'text-white'
            }`}
          >
            {card.title}
          </h3>
          <p
            className={`mt-2 text-xs leading-relaxed sm:text-sm ${
              isLight ? 'text-primary/80' : 'text-white/80'
            }`}
          >
            {card.description}
          </p>
        </div>
      </article>
    </Reveal>
  );
}

export default function AboutPageSection() {
  return (
    <section id="about" className="surface-grid bg-background pb-16 pt-[104px] md:pb-24 md:pt-28">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
          <Reveal>
            <h1 className="text-display-md font-extrabold text-primary">
              Integrated engineering and energy solutions.
            </h1>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-foreground md:text-base">
              <p>
                ASYS is an integrated engineering and energy solutions company with business
                interests aligned with the evolving global energy landscape and the transition
                towards a sustainable future. Our business portfolio encompasses Engineering,
                Procurement &amp; Construction (EPC), Renewable Energy solutions, including Solar
                Power and Battery Energy Storage Systems (BESS), Battery Management Systems (BMS)
                for the Oil &amp; Gas sector, and comprehensive Asset Management, Operations &amp;
                Maintenance (O&amp;M) services.
              </p>
              <p>
                With a strong focus on engineering excellence, technological advancement, and
                sustainable growth, ASYS delivers end-to-end solutions across diverse industry
                segments. Through our expertise in conventional and renewable energy infrastructure,
                we are committed to enhancing operational efficiency, optimising asset performance,
                enabling energy resilience, and contributing to a cleaner and more sustainable
                future.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <SolarShowcase />
          </Reveal>
        </div>

        <section className="mt-16 md:mt-20" aria-labelledby="why-asys-heading">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="font-mono-label text-xs text-solar">Why choose ASYS?</p>
              <h2
                id="why-asys-heading"
                className="text-display-md mt-4 font-extrabold text-primary"
              >
                One partner for dependable energy solutions.
              </h2>
            </div>
          </Reveal>
          <div className="mt-8 grid items-start gap-5 md:grid-cols-2 md:gap-6">
            <div className="flex flex-col gap-5">
              {WHY_CARDS.filter((card) => card.column === 'left').map((card, index) => (
                <WhyCard key={card.title} card={card} delay={index * 90} />
              ))}
            </div>
            <div className="flex flex-col gap-5 md:pt-16">
              {WHY_CARDS.filter((card) => card.column === 'right').map((card, index) => (
                <WhyCard key={card.title} card={card} delay={100 + index * 90} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
