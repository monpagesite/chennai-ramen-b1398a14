import { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export default function MenuSection() {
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
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="menu" className="py-20 md:py-32 bg-background" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-4">
            {siteContent.menu.headline}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.menu.subtext}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteContent.menu.bowls.map((bowl) => (
            <div
              key={bowl.id}
              data-card
              className={`group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 opacity-0 translate-y-8 ${
                bowl.size === 'large' ? 'lg:col-span-2' : 'lg:col-span-1'
              } ${bowl.size === 'large' ? 'md:row-span-1' : ''}`}
            >
              {/* Badge */}
              {bowl.badge && (
                <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-accent text-white text-xs font-medium rounded-full">
                  {bowl.badge}
                </div>
              )}

              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                <img
                  src={bowl.image.url}
                  alt={bowl.image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="font-display text-2xl md:text-3xl font-semibold mb-2">
                  {bowl.name}
                </h3>
                <p className="text-sm md:text-base text-white/90 mb-3 leading-relaxed">
                  {bowl.description}
                </p>
                <div className="text-accent text-xl font-semibold">
                  {bowl.price}
                </div>
              </div>
            </div>
          ))}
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
