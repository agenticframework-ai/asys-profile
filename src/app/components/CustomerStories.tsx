import React from 'react';
import Icon from '@/components/ui/AppIcon';

const STORIES = [
  {
    quote:
      'The ASYS team helped us understand our solar options and guided us through the planning process. The experience was clear and well organised.',
    customerType: 'Residential Customer',
  },
  {
    quote:
      "We appreciated the team's responsiveness and practical approach. They took time to understand our requirements and explain the next steps.",
    customerType: 'Business Customer',
  },
  {
    quote:
      'The discussion was informative and helped us consider how solar energy could support our long-term energy goals. Thank you, ASYS.',
    customerType: 'Solar Project Customer',
  },
];

export default function CustomerStories() {
  return (
    <section
      aria-labelledby="customer-stories-heading"
      className="surface-grid bg-background pt-8 pb-0 md:pt-10 md:pb-0"
    >
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="mb-6 text-center md:mb-8">
          <h2
            id="customer-stories-heading"
            className="text-3xl font-normal tracking-tight text-primary sm:text-4xl md:text-5xl"
          >
            What Our Customers Say
          </h2>
        </div>

        <div className="grid items-stretch gap-5 md:grid-cols-3 md:gap-6">
          {STORIES.map((story) => (
            <article
              key={story.customerType}
              className="relative flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md md:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute right-6 top-3 font-serif text-6xl leading-none text-accent/35"
              >
                &ldquo;
              </span>

              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-primary">
                <Icon name="UserIcon" size={28} aria-hidden="true" />
              </div>

              <div className="mb-4 flex gap-1" role="img" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, index) => (
                  <Icon
                    key={index}
                    name="StarIcon"
                    variant="solid"
                    size={18}
                    className="text-amber-500"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <p className="flex-1 text-sm leading-7 text-foreground/75 md:text-base">
                &ldquo;{story.quote}&rdquo;
              </p>

              <div className="mt-6 flex items-center gap-3 border-t border-slate-200 pt-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/5 text-primary">
                  <Icon name="UserIcon" size={21} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold text-primary">Customer Name</p>
                  <p className="mt-1 text-xs text-foreground/60">{story.customerType}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
