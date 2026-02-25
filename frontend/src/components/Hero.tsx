import { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Mail, Linkedin, ChevronDown } from 'lucide-react';
import ParticleCanvas from './ParticleCanvas';
import SpeedometerWidget from './SpeedometerWidget';

const TITLE_TEXT = 'Software Verification & Validation Engineer';
const SUBTITLE_TEXT = 'Automotive ECU Specialist';

export default function Hero() {
  const [displayedTitle, setDisplayedTitle] = useState('');
  const [titleDone, setTitleDone] = useState(false);
  const [displayedSub, setDisplayedSub] = useState('');
  const [subDone, setSubDone] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const titleRef = useRef(0);
  const subRef = useRef(0);

  useEffect(() => {
    const delay = setTimeout(() => {
      setShowContent(true);
      // Type title
      const titleTimer = setInterval(() => {
        titleRef.current += 1;
        setDisplayedTitle(TITLE_TEXT.slice(0, titleRef.current));
        if (titleRef.current >= TITLE_TEXT.length) {
          clearInterval(titleTimer);
          setTitleDone(true);
          // Type subtitle after title
          const subTimer = setInterval(() => {
            subRef.current += 1;
            setDisplayedSub(SUBTITLE_TEXT.slice(0, subRef.current));
            if (subRef.current >= SUBTITLE_TEXT.length) {
              clearInterval(subTimer);
              setSubDone(true);
            }
          }, 50);
        }
      }, 40);
    }, 400);
    return () => clearTimeout(delay);
  }, []);

  const scrollToNext = () => {
    const el = document.getElementById('summary');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'oklch(0.09 0.004 260)',
      }}
    >
      {/* Hero background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/generated/hero-automotive.dim_1920x1080.png')",
          opacity: 0.25,
        }}
      />

      {/* Dark overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-deep/80 via-charcoal-deep/60 to-charcoal-deep/90" />

      {/* Circuit grid overlay */}
      <div className="absolute inset-0 circuit-bg opacity-30" />

      {/* Particle canvas */}
      <ParticleCanvas />

      {/* Horizontal scan line */}
      <div
        className="absolute left-0 right-0 h-px pointer-events-none"
        style={{
          background: 'linear-gradient(to right, transparent, oklch(0.72 0.18 55 / 0.4), transparent)',
          top: '30%',
          animation: 'pulse-amber 4s ease-in-out infinite',
        }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left: Text content */}
          <div className={`flex-1 text-center lg:text-left transition-all duration-1000 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber/30 bg-amber/10 mb-6">
              <span className="w-2 h-2 rounded-full bg-amber animate-pulse-amber" />
              <span className="font-mono text-xs text-amber tracking-widest uppercase">
                Available for Opportunities
              </span>
            </div>

            {/* Name */}
            <h1 className="font-orbitron text-4xl sm:text-5xl lg:text-6xl font-black text-foreground mb-4 tracking-tight">
              <span className="text-amber amber-glow-text">KAPIL</span>{' '}
              <span className="text-silver">WAGH</span>
            </h1>

            {/* Typewriter title */}
            <div className="mb-2 min-h-[2rem]">
              <p className="font-mono text-base sm:text-lg text-amber tracking-wide">
                {displayedTitle}
                {!titleDone && <span className="animate-pulse text-amber">|</span>}
              </p>
            </div>
            <div className="mb-8 min-h-[1.5rem]">
              <p className="font-mono text-sm sm:text-base text-silver-dim tracking-widest uppercase">
                {displayedSub}
                {titleDone && !subDone && <span className="animate-pulse text-amber">|</span>}
              </p>
            </div>

            {/* Contact info */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center lg:justify-start mb-8">
              <ContactItem icon={<MapPin className="w-3.5 h-3.5" />} text="Pune, Maharashtra 411001" />
              <ContactItem icon={<Phone className="w-3.5 h-3.5" />} text="+917387366519" href="tel:+917387366519" />
              <ContactItem icon={<Mail className="w-3.5 h-3.5" />} text="waghkapil151@gmail.com" href="mailto:waghkapil151@gmail.com" />
              <ContactItem
                icon={<Linkedin className="w-3.5 h-3.5" />}
                text="LinkedIn Profile"
                href="https://www.linkedin.com/in/kapilwagh/"
                external
              />
            </div>

            {/* CTA Button */}
            <button
              onClick={scrollToNext}
              className="group inline-flex items-center gap-3 px-8 py-3 bg-amber/10 border border-amber/50 rounded text-amber font-mono text-sm tracking-widest uppercase hover:bg-amber hover:text-charcoal-deep transition-all duration-300 hover:shadow-amber"
            >
              <span>Explore Profile</span>
              <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </button>
          </div>

          {/* Right: Speedometer widget */}
          <div className={`flex-shrink-0 transition-all duration-1000 delay-500 ${showContent ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="relative">
              {/* Outer ring decoration */}
              <div className="absolute inset-0 rounded-full border border-amber/10 animate-spin-slow" style={{ margin: '-20px' }} />
              <div className="bg-charcoal/80 backdrop-blur-sm border border-amber/20 rounded-2xl p-6 flex flex-col items-center gap-4">
                <span className="font-mono text-xs text-silver-dim tracking-widest uppercase">ECU Validation</span>
                <SpeedometerWidget value={92} label="PROFICIENCY" size={180} />
                <div className="grid grid-cols-2 gap-3 w-full">
                  <StatBadge label="Years Exp." value="3+" />
                  <StatBadge label="Efficiency" value="35%" />
                  <StatBadge label="Projects" value="BMW" />
                  <StatBadge label="Role" value="FTR" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-silver-dim hover:text-amber transition-colors animate-bounce"
      >
        <span className="font-mono text-xs tracking-widest">SCROLL</span>
        <ChevronDown className="w-4 h-4" />
      </button>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber/40 to-transparent" />
    </section>
  );
}

function ContactItem({
  icon,
  text,
  href,
  external,
}: {
  icon: React.ReactNode;
  text: string;
  href?: string;
  external?: boolean;
}) {
  const cls = "inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-charcoal-mid bg-charcoal/50 text-silver-dim hover:text-amber hover:border-amber/40 transition-colors font-mono text-xs";
  if (href) {
    return (
      <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className={cls}>
        <span className="text-amber">{icon}</span>
        {text}
      </a>
    );
  }
  return (
    <span className={cls}>
      <span className="text-amber">{icon}</span>
      {text}
    </span>
  );
}

function StatBadge({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center p-2 rounded border border-charcoal-mid bg-charcoal-deep/50">
      <span className="font-orbitron text-sm font-bold text-amber">{value}</span>
      <span className="font-mono text-xs text-silver-dim">{label}</span>
    </div>
  );
}
