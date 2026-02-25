import { useEffect, useRef, useState } from 'react';
import { Cpu, Zap, BookOpen } from 'lucide-react';

const experiences = [
  {
    id: 'engineer',
    role: 'Engineer',
    period: '01/2024 – Present',
    company: 'KPIT Technologies, Pune',
    project: 'BMW IP Next SW Testing',
    icon: <Cpu className="w-5 h-5" />,
    current: true,
    bullets: [
      'Led testing and validation efforts for ECU platform software, enabling seamless integration with complex vehicle systems.',
      'Performed HIL-based verification and validation of BMW IP Next Platform ECU software for Powertrain systems.',
      'Analyzed software functionalities and performance under diverse conditions, enhancing robustness and reliability.',
      'Executed comprehensive validation procedures using ECU Test Tool and E-Sys Tool, ensuring system functionality and compatibility.',
      'Performed test case execution and in-depth result analysis, delivering actionable insights for iterative software enhancement.',
      'Tested UDS protocols under varied preconditions and automated large-scale testing, significantly reducing execution time.',
      'Developed Python-based automation scripts to streamline validation workflows, boosting efficiency, consistency, and test coverage. Also supported CI/CD pipelines creations.',
      'Collaborated with cross-functional teams—including software developers, system architects, and QA engineers—to resolve issues and drive continuous improvement across the validation lifecycle.',
    ],
  },
  {
    id: 'trainee',
    role: 'Trainee Engineer',
    period: '01/2023 – 01/2024',
    company: 'KPIT Technologies, Pune',
    project: 'BMW IP Next SW Testing',
    icon: <Zap className="w-5 h-5" />,
    current: false,
    bullets: [
      'Designed and executed Python automation scripts to support ECU validation workflows.',
      'Assisted in test execution, data analysis, and bug tracking, contributing to timely delivery of project milestones.',
    ],
  },
  {
    id: 'intern',
    role: 'Intern',
    period: '07/2022 – 01/2023',
    company: 'KPIT Technologies, Pune',
    project: 'Technical Training',
    icon: <BookOpen className="w-5 h-5" />,
    current: false,
    bullets: [
      'Gained experience in C++ fundamentals, Agile practices, and basic Python scripting for automation tasks.',
      'Successfully completed technical training modules leading to full-time role conversion.',
    ],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [itemsVisible, setItemsVisible] = useState<boolean[]>(new Array(experiences.length).fill(false));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observers = itemRefs.current.map((ref, idx) => {
      if (!ref) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setItemsVisible(prev => {
              const next = [...prev];
              next[idx] = true;
              return next;
            });
          }
        },
        { threshold: 0.2 }
      );
      obs.observe(ref);
      return obs;
    });
    return () => observers.forEach(obs => obs?.disconnect());
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-64 h-64 rounded-full bg-amber/3 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className={`mb-16 reveal ${visible ? 'visible' : ''}`}>
          <span className="font-mono text-xs text-amber tracking-widest uppercase">// 03. Journey</span>
          <h2 className="font-orbitron text-3xl sm:text-4xl font-bold text-foreground mt-2 section-heading">
            Work Experience
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px timeline-line" />

          <div className="flex flex-col gap-12">
            {experiences.map((exp, idx) => (
              <div
                key={exp.id}
                ref={el => { itemRefs.current[idx] = el; }}
                className={`relative pl-16 sm:pl-20 transition-all duration-700 ${
                  itemsVisible[idx] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                }`}
                style={{ transitionDelay: `${idx * 0.15}s` }}
              >
                {/* Timeline node */}
                <div className={`absolute left-0 sm:left-2 top-0 w-12 h-12 rounded-full border-2 flex items-center justify-center z-10 transition-all duration-300 ${
                  exp.current
                    ? 'border-amber bg-amber/20 text-amber animate-glow-pulse'
                    : 'border-charcoal-mid bg-charcoal text-silver-dim'
                }`}>
                  {exp.icon}
                </div>

                {/* Content card */}
                <div className="card-hover rounded-xl border border-charcoal-mid bg-charcoal/40 backdrop-blur-sm p-6">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="font-orbitron text-lg font-bold text-foreground">{exp.role}</h3>
                      <p className="font-inter text-sm text-silver-dim mt-0.5">{exp.company}</p>
                    </div>
                    <div className="flex flex-col items-start sm:items-end gap-1">
                      <span className={`font-mono text-xs px-3 py-1 rounded-full border ${
                        exp.current
                          ? 'border-amber/50 bg-amber/10 text-amber'
                          : 'border-charcoal-mid bg-charcoal-deep text-silver-dim'
                      }`}>
                        {exp.period}
                      </span>
                      {exp.current && (
                        <span className="flex items-center gap-1 font-mono text-xs text-amber">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber animate-pulse" />
                          Current
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Project badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-amber/20 bg-amber/5 mb-4">
                    <Cpu className="w-3 h-3 text-amber" />
                    <span className="font-mono text-xs text-amber">{exp.project}</span>
                  </div>

                  {/* Bullets */}
                  <ul className="space-y-2">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex gap-3 text-sm text-foreground/80 font-inter leading-relaxed">
                        <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-amber mt-2" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
