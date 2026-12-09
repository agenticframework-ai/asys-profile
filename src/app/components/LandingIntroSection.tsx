import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import Reveal from '@/components/Reveal';
import HomeServicesCards from './HomeServicesCards';
import CustomerStories from './CustomerStories';
import FrequentlyAskedQuestions from './FrequentlyAskedQuestions';

export default function LandingIntroSection() {
  return (
    <>
      <section className="surface-grid bg-background pb-8 pt-12 md:pb-10 md:pt-16 2xl:pb-6 2xl:pt-6">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-16">
            <Reveal>
              <div className="relative h-[240px] overflow-hidden rounded-xl bg-secondary shadow-lg md:h-[300px] 2xl:h-[260px]">
                <AppImage
                  src="/assets/images/solar-installation.png"
                  alt="Solar technicians installing rooftop solar panels"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/65 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 max-w-[250px] rounded-xl border border-white/15 bg-[#1d477f]/95 p-4 text-white shadow-xl backdrop-blur-sm md:bottom-5 md:left-5">
                  <div className="flex items-center gap-2">
                    <Icon name="BoltIcon" size={16} className="text-accent" />
                    <p className="text-xs font-bold">Clean power engineering</p>
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed text-white/75">
                    Rooftop and ground-mounted solar plants, designed around your energy needs.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <h2 className="text-2xl font-extrabold text-primary md:text-[1.65rem]">
                Powering a Greener Future with Smart &amp; Sustainable Energy Solutions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground md:mt-4 2xl:text-base 2xl:leading-[1.7]">
                Build a cleaner, greener, and more energy-efficient future with ASYS. For the past 9+
                years, we have been committed to delivering innovative and reliable renewable energy
                solutions that help businesses and communities embrace sustainability. From
                consultation and planning to system design, installation, and maintenance, we provide
                comprehensive energy solutions tailored to your needs. Together, let&apos;s harness the
                power of clean energy, reduce carbon emissions, and create a sustainable tomorrow.
              </p>
            </Reveal>
          </div>

          <section aria-labelledby="progress-heading" className="mt-12 md:mt-14 2xl:mt-10">
            <h2
              id="progress-heading"
              className="mb-5 text-center text-2xl font-extrabold text-primary md:mb-6 md:text-3xl"
            >
              Our Path to Progress
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:gap-4">
              {[
                { value: '9+', label: 'Years of Experience' },
                { value: '100+', label: 'Happy Clients' },
                { value: '200+', label: 'Completed Projects' },
                { value: '800+', label: 'Sites & O&M' },
              ].map((stat) => (
                <article
                  key={stat.label}
                  className="mx-auto flex aspect-square w-full max-w-[220px] flex-col items-center justify-center rounded-xl border border-primary/10 bg-white p-3 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg"
                >
                  <p className="text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-snug text-foreground/80">
                    {stat.label}
                  </p>
                  <span aria-hidden="true" className="mt-3 h-1 w-8 rounded-full bg-accent" />
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>
      <HomeServicesCards />
      <CustomerStories />
      <FrequentlyAskedQuestions />
    </>
  );
}
