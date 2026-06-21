import { useEffect, useRef } from 'react';
import { Utensils, ShoppingBag, Bike } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  utensils: Utensils,
  'shopping-bag': ShoppingBag,
  bike: Bike,
};

export default function OrderSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('[data-card]');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('reveal');
              }, index * 150);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleCtaClick = (optionId: string) => {
    if (optionId === 'dine-in') {
      const element = document.querySelector('#location');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="order" className="py-20 md:py-32 bg-surface" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-4">
            {siteContent.order.headline}
          </h2>
          <p className="text-lg text-text-muted">
            {siteContent.order.subtext}
          </p>
        </div>

        {/* Three Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteContent.order.options.map((option) => {
            const Icon = iconMap[option.icon as keyof typeof iconMap];
            return (
              <div
                key={option.id}
                data-card
                className="group bg-background rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 opacity-0 translate-y-8 border border-border"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                  <Icon className="w-7 h-7 text-accent" />
                </div>

                {/* Title */}
                <h3 className="font-display text-2xl md:text-3xl font-semibold text-primary mb-3">
                  {option.title}
                </h3>

                {/* Description */}
                <p className="text-base text-text-muted mb-4 leading-relaxed">
                  {option.description}
                </p>

                {/* Hours */}
                <p className="text-sm text-secondary mb-6 font-medium">
                  {option.hours}
                </p>

                {/* CTA */}
                <button
                  onClick={() => handleCtaClick(option.id)}
                  className="w-full px-6 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-all duration-200 hover:scale-105"
                >
                  {option.cta}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        [data-card].reveal {
          opacity: 1;
          transform: translateY(0);
        }
        
        [data-card] {
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
      `}</style>
    </section>
  );
}
