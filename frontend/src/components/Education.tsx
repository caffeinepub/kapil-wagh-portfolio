import { useEffect, useRef, useState } from 'react';
import { GraduationCap, BookOpen, Calendar, MapPin } from 'lucide-react';

const educationData = [
  {
    id: 'btech',
    degree: 'Bachelor of Technology',
    field: 'Computer Engineering',
    institution: 'Dr. Babasaheb Ambedkar Technological University',
    location: 'Raigad, MH, IN',
    year: '06/2022',
    icon: <GraduationCap className="w-6 h-6" />,
    level: 'Undergraduate',
  },
  {
    id: 'hsc',
    degree: 'HSC',
    field: 'Science',
    institution: "Jai Hind Et's Zulal Bhilajirao Patil College",
    location: 'Dhule, MH',
    year: '05/2018',
    icon: <BookOpen className="w-6 h-6" />,
    level: 'Higher Secondary',
  },
];

export default function Education() {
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
    <section
      id="education"
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
      style={{ background: 'oklch(0.11 0.005 260)' }}
    >
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-amber/3 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className={`mb-12 reveal ${visible ? 'visible' : ''}`}>
          <span className="font-mono text-xs text-amber tracking-widest uppercase">// 04. Foundation</span>
          <h2 className="font-orbitron text-3xl sm:text-4xl font-bold text-foreground mt-2 section-heading">
            Education
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {educationData.map((edu, idx) => (
            <div
              key={edu.id}
              className={`card-hover rounded-xl border border-charcoal-mid bg-charcoal/40 backdrop-blur-sm p-6 reveal ${visible ? 'visible' : ''}`}
              style={{ transitionDelay: `${idx * 0.15}s` }}
            >
              {/* Icon + Level */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl border border-amber/30 bg-amber/10 flex items-center justify-center text-amber">
                  {edu.icon}
                </div>
                <span className="font-mono text-xs px-2 py-1 rounded border border-charcoal-mid text-silver-dim">
                  {edu.level}
                </span>
              </div>

              {/* Degree */}
              <h3 className="font-orbitron text-base font-bold text-foreground mb-1">
                {edu.degree}
              </h3>
              <p className="font-inter text-amber text-sm font-medium mb-3">{edu.field}</p>

              {/* Institution */}
              <p className="font-inter text-sm text-foreground/80 mb-4 leading-snug">
                {edu.institution}
              </p>

              {/* Meta */}
              <div className="flex flex-wrap gap-3 pt-3 border-t border-charcoal-mid">
                <span className="flex items-center gap-1.5 font-mono text-xs text-silver-dim">
                  <MapPin className="w-3 h-3 text-amber" />
                  {edu.location}
                </span>
                <span className="flex items-center gap-1.5 font-mono text-xs text-silver-dim">
                  <Calendar className="w-3 h-3 text-amber" />
                  {edu.year}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
