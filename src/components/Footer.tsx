import { Instagram, Facebook, Twitter } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  instagram: Instagram,
  facebook: Facebook,
  twitter: Twitter,
};

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Left: Brand */}
          <div>
            <h3 className="font-display text-3xl font-bold mb-3">
              {siteContent.header.logo}
            </h3>
            <p className="text-white/70 italic">
              {siteContent.footer.tagline}
            </p>
          </div>

          {/* Center: Social */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Follow us</h4>
            <div className="flex gap-4">
              {siteContent.footer.social.map((social) => {
                const Icon = iconMap[social.icon as keyof typeof iconMap];
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors duration-200"
                    aria-label={social.platform}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: Legal */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Legal</h4>
            <div className="flex flex-col gap-2">
              {siteContent.footer.legal.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom: Copyright */}
        <div className="pt-8 border-t border-white/10 text-center text-white/60 text-sm">
          {siteContent.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
