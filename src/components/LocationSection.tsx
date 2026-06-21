import { useEffect, useRef } from 'react';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function LocationSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="location"
      className="py-20 md:py-32 bg-background opacity-0 translate-y-8 transition-all duration-700"
      ref={sectionRef}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-4">
            {siteContent.location.headline}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left: Map */}
          <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3] bg-secondary">
            <iframe
              src={siteContent.location.map.embedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Chennai Ramen Location"
            />
          </div>

          {/* Right: Details */}
          <div className="space-y-8">
            {/* Address */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-primary mb-2">
                  Address
                </h3>
                <p className="text-text-muted leading-relaxed">
                  {siteContent.location.address.street}
                  <br />
                  {siteContent.location.address.area}
                  <br />
                  {siteContent.location.address.city}
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-primary mb-2">
                  Hours
                </h3>
                <p className="text-text-muted leading-relaxed">
                  {siteContent.location.hours.weekday}
                  <br />
                  {siteContent.location.hours.weekend}
                  <br />
                  <span className="text-accent font-medium">{siteContent.location.hours.closed}</span>
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-primary mb-2">
                  Contact
                </h3>
                <p className="text-text-muted leading-relaxed">
                  <a
                    href={`tel:${siteContent.location.contact.phone}`}
                    className="hover:text-accent transition-colors"
                  >
                    {siteContent.location.contact.phone}
                  </a>
                  <br />
                  <a
                    href={`mailto:${siteContent.location.contact.email}`}
                    className="hover:text-accent transition-colors flex items-center gap-2 mt-1"
                  >
                    <Mail className="w-4 h-4" />
                    {siteContent.location.contact.email}
                  </a>
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4">
              <a
                href={`tel:${siteContent.location.contact.phone}`}
                className="inline-flex items-center px-8 py-4 bg-accent text-white rounded-full font-medium hover:bg-accent/90 transition-all duration-200 hover:scale-105 shadow-lg"
              >
                Call to reserve
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .reveal {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
}
