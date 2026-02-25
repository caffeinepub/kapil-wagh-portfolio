import { useEffect, useRef, useState } from 'react';
import { Trophy, Award, Star } from 'lucide-react';

const certifications = [
  {
    id: 'python',
    title: 'Python Certificate',
    subtitle: 'The Python Bible | Everything You Need to Program in Python',
    issuer: 'Udemy',
    type: 'Certification',
    icon: <Star className="w-6 h-6" />,
    color: 'from-amber/20 to-amber/5',
    borderColor: 'border-amber/40',
  },
  {
    id: 'contributor',
    title: 'Distinguished Contributor',
    subtitle: 'For the contributions in team',
    issuer: 'KPIT Technologies',
    type: 'Award',
    icon: <Award className="w-6 h-6" />,
    color: 'from-silver/10 to-silver/3',
    borderColor: 'border-silver/30',
  },
  {
    id: 'ftr',
    title: 'First Time Right Champion',
    subtitle: 'Excellence in delivering defect-free software solutions',
    issuer: 'KPIT Technologies',
    type: 'Award',
    icon: <Trophy className="w-6 h-6" />,
    color: 'from-amber/20 to-amber/5',
    borderColor: 'border-amber/40',
  },
];

export default function Certifications() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="certifications" ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-amber/3 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className={`mb-12 reveal ${visible ? 'visible' : ''}`}>
          <span className="font-mono text-xs text-amber tracking-widest uppercase">// 05. Recognition</span>
          <h2 className="font-orbitron text-3xl sm:text-4xl font-bold text-foreground mt-2 section-heading">
            Certifications & Awards
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <div
              key={cert.id}
              className={`award-glow relative rounded-xl border ${cert.borderColor} bg-gradient-to-br ${cert.color} backdrop-blur-sm p-6 reveal ${visible ? 'visible' : ''} overflow-hidden`}
              style={{ transitionDelay: `${idx * 0.15}s` }}
            >
              {/* Background glow */}
              <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-amber/5 blur-2xl pointer-events-none" />

              {/* Type badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs px-2 py-0.5 rounded border border-amber/20 text-amber bg-amber/10">
                  {cert.type}
                </span>
                <div className="w-10 h-10 rounded-full border border-amber/30 bg-amber/10 flex items-center justify-center text-amber">
                  {cert.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="font-orbitron text-sm font-bold text-foreground mb-2 leading-snug">
                {cert.title}
              </h3>

              {/* Subtitle */}
              <p className="font-inter text-xs text-foreground/70 leading-relaxed mb-4">
                {cert.subtitle}
              </p>

              {/* Issuer */}
              <div className="pt-3 border-t border-charcoal-mid">
                <span className="font-mono text-xs text-silver-dim">
                  Issued by: <span className="text-amber">{cert.issuer}</span>
                </span>
              </div>

              {/* Decorative corner */}
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-amber/30 rounded-br-xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
