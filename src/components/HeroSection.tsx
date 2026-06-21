import { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export default function HeroSection() {
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (contentRef.current) observer.observe(contentRef.current);
    if (imageRef.current) observer.observe(imageRef.current);

    return () => observer.disconnect();
  }, []);

  const handleCtaClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center bg-background overflow-hidden">
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full py-20">
        <div className="grid md:grid-cols-5 gap-12 md:gap-8 items-center">
          {/* Left Content - 40% */}
          <div ref={contentRef} className="md:col-span-2 opacity-0 translate-y-8 transition-all duration-700">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 text-accent text-sm font-medium mb-6">
              {siteContent.hero.badge}
            </div>

            {/* Headline */}
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-none mb-6">
              <span className="block text-primary mb-2 animate-word-1">
                {siteContent.hero.headline.line1}
              </span>
              <span className="block text-accent animate-word-2">
                {siteContent.hero.headline.line2}
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-base md:text-lg text-text-muted max-w-md mb-8 leading-relaxed">
              {siteContent.hero.subtext}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <button
                onClick={() => handleCtaClick('#location')}
                className="px-8 py-4 bg-accent text-white rounded-full font-medium text-lg hover:bg-accent/90 transition-all duration-200 hover:scale-105 hover:shadow-xl shadow-lg animate-cta"
              >
                {siteContent.hero.cta.primary}
              </button>
              <button
                onClick={() => handleCtaClick('#menu')}
                className="text-text-muted hover:text-accent transition-colors duration-200 font-medium underline-offset-4 hover:underline"
              >
                {siteContent.hero.cta.secondary}
              </button>
            </div>
          </div>

          {/* Right Image - 60% */}
          <div ref={imageRef} className="md:col-span-3 opacity-0 scale-95 transition-all duration-700 delay-200">
            <div className="relative">
              {/* Accent Glow */}
              <div className="absolute -inset-4 bg-gradient-to-br from-accent/20 to-transparent rounded-3xl blur-2xl" />
              
              {/* Image Container */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={siteContent.hero.image.url}
                  alt={siteContent.hero.image.alt}
                  className="w-full h-[400px] md:h-[600px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .animate-in {
          opacity: 1 !important;
          transform: translateY(0) scale(1) !important;
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-word-1 {
          animation: slideUp 0.6s ease-out 0.2s both;
        }
        
        .animate-word-2 {
          animation: slideUp 0.6s ease-out 0.35s both;
        }
        
        .animate-cta {
          animation: slideUp 0.6s ease-out 0.5s both;
        }
      `}</style>
    </section>
  );
}
