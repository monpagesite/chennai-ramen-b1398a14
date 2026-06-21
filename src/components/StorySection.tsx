import { useEffect, useRef, useState } from 'react';
import { siteContent } from '../lib/siteContent';

export default function StorySection() {
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (imageRef.current) {
        const rect = imageRef.current.getBoundingClientRect();
        const scrollProgress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        setScrollY(scrollProgress * 60); // Parallax effect
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
          }
        });
      },
      { threshold: 0.2 }
    );

    if (contentRef.current) observer.observe(contentRef.current);
    if (imageRef.current) observer.observe(imageRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="story" className="py-20 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-5 gap-12 md:gap-16 items-center">
          {/* Left Image - 60% */}
          <div
            ref={imageRef}
            className="md:col-span-3 opacity-0 translate-x-[-30px] transition-all duration-700"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[4/3]">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-100"
                style={{
                  backgroundImage: `url(${siteContent.story.image.url})`,
                  transform: `translateY(${scrollY}px)`,
                }}
              />
              <img
                src={siteContent.story.image.url}
                alt={siteContent.story.image.alt}
                className="w-full h-full object-cover opacity-0"
              />
            </div>
          </div>

          {/* Right Content - 40% */}
          <div
            ref={contentRef}
            className="md:col-span-2 opacity-0 translate-x-[30px] transition-all duration-700"
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-tight mb-6">
              {siteContent.story.headline}
            </h2>

            <div className="space-y-4 text-base md:text-lg text-text-muted leading-relaxed">
              {siteContent.story.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <p className="mt-8 text-sm italic text-accent font-medium">
              {siteContent.story.signature}
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .reveal {
          opacity: 1 !important;
          transform: translateX(0) !important;
        }
      `}</style>
    </section>
  );
}
