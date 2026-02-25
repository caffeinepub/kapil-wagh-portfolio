import { useEffect, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';

const languages = [
  {
    id: 'marathi',
    name: 'Marathi',
    level: 'Native / First Language',
    code: 'C2',
    proficiency: 100,
    description: 'Mother tongue',
  },
  {
    id: 'english',
    name: 'English',
    level: 'Upper Intermediate',
    code: 'B2',
    proficiency: 72,
    description: 'Professional working proficiency',
  },
  {
    id: 'hindi',
    name: 'Hindi',
    level: 'Upper Intermediate',
    code: 'B2',
    proficiency: 72,
    description: 'Professional working proficiency',
  },
];

function LanguageBar({ proficiency, visible }: { proficiency: number; visible: boolean }) {
  return (
    <div className="h-2 rounded-full bg-charcoal-mid overflow-hidden">
      <div
        className="h-full rounded-full bg-amber transition-all duration-1000 ease-out"
        style={{
          width: visible ? `${proficiency}%` : '0%',
          boxShadow: '0 0 8px oklch(0.72 0.18 55 / 0.5)',
        }}
      />
    </div>
  );
}

export default function Languages() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="languages"
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
      style={{ background: 'oklch(0.11 0.005 260)' }}
    >
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-amber/3 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className={`mb-12 reveal ${visible ? 'visible' : ''}`}>
          <span className="font-mono text-xs text-amber tracking-widest uppercase">// 06. Communication</span>
          <h2 className="font-orbitron text-3xl sm:text-4xl font-bold text-foreground mt-2 section-heading">
            Languages
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 max-w-3xl">
          {languages.map((lang, idx) => (
            <div
              key={lang.id}
              className={`card-hover rounded-xl border border-charcoal-mid bg-charcoal/40 backdrop-blur-sm p-6 reveal ${visible ? 'visible' : ''}`}
              style={{ transitionDelay: `${idx * 0.15}s` }}
            >
              {/* Icon + Code */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-full border border-amber/30 bg-amber/10 flex items-center justify-center text-amber">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <span className="font-orbitron text-lg font-black text-amber">{lang.code}</span>
              </div>

              {/* Name */}
              <h3 className="font-orbitron text-base font-bold text-foreground mb-1">{lang.name}</h3>
              <p className="font-inter text-xs text-silver-dim mb-1">{lang.level}</p>
              <p className="font-mono text-xs text-foreground/50 mb-4">{lang.description}</p>

              {/* Progress bar */}
              <LanguageBar proficiency={lang.proficiency} visible={visible} />

              {/* Percentage */}
              <div className="flex justify-between mt-2">
                <span className="font-mono text-xs text-silver-dim">Proficiency</span>
                <span className="font-mono text-xs text-amber">{lang.proficiency}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
