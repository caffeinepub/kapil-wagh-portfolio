import { Heart, Cpu, Mail, Phone, Linkedin } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'kapil-wagh-portfolio');

  return (
    <footer className="relative py-12 border-t border-charcoal-mid overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 circuit-bg opacity-10" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber/40 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-amber" />
              <span className="font-orbitron text-sm font-bold text-amber tracking-wider">KAPIL WAGH</span>
            </div>
            <p className="font-mono text-xs text-silver-dim">Software V&V Engineer | Automotive ECU</p>
          </div>

          {/* Contact quick links */}
          <div className="flex items-center gap-4">
            <a href="mailto:waghkapil151@gmail.com" className="text-silver-dim hover:text-amber transition-colors">
              <Mail className="w-4 h-4" />
            </a>
            <a href="tel:+917387366519" className="text-silver-dim hover:text-amber transition-colors">
              <Phone className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/kapilwagh/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-silver-dim hover:text-amber transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>

          {/* Attribution */}
          <div className="flex flex-col items-center md:items-end gap-1">
            <p className="font-mono text-xs text-silver-dim">
              © {year} Kapil Wagh. All rights reserved.
            </p>
            <p className="font-mono text-xs text-silver-dim flex items-center gap-1">
              Built with{' '}
              <Heart className="w-3 h-3 text-amber fill-amber" />{' '}
              using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber hover:text-amber-bright transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
