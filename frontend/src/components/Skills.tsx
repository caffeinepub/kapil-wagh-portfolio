import { useEffect, useRef, useState } from 'react';
import { Code2, Wrench, Network, TestTube, Globe, GitBranch } from 'lucide-react';

const skillCategories = [
  {
    id: 'programming',
    label: 'Programming & Automation',
    icon: <Code2 className="w-5 h-5" />,
    skills: ['Python', 'Test Automation Frameworks'],
    color: 'amber',
  },
  {
    id: 'automotive',
    label: 'Automotive & ECU Tools',
    icon: <Wrench className="w-5 h-5" />,
    skills: ['ECU Test Tool', 'INCA', 'Trace32 Debugger', 'E-Sys Tool', 'ZEDIS (BMW Database)', 'Test Guide'],
    color: 'amber',
  },
  {
    id: 'protocols',
    label: 'Protocols & Communication',
    icon: <Network className="w-5 h-5" />,
    skills: ['UDS', 'CAN', 'TCP/IP', 'UDP', 'Ethernet'],
    color: 'amber',
  },
  {
    id: 'testing',
    label: 'Testing & CI/CD',
    icon: <TestTube className="w-5 h-5" />,
    skills: ['Test Case Design & Execution', 'Defect Management', 'Root Cause Analysis', 'Continuous Integration'],
    color: 'amber',
  },
  {
    id: 'others',
    label: 'Others',
    icon: <Globe className="w-5 h-5" />,
    skills: ['Wireshark', 'Agile/Scrum Methodology', 'Documentation & Reporting'],
    color: 'amber',
  },
  {
    id: 'alm',
    label: 'ALM / DevOps',
    icon: <GitBranch className="w-5 h-5" />,
    skills: ['Jira', 'CodeBeamer', 'GitHub', 'Confluence'],
    color: 'amber',
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
      style={{ background: 'oklch(0.11 0.005 260)' }}
    >
      {/* Circuit board background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: "url('/assets/generated/skills-circuit.dim_1920x600.png')" }}
      />
      <div className="absolute inset-0 circuit-bg opacity-20" />

      {/* Gradient overlays */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-background to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className={`mb-12 reveal ${visible ? 'visible' : ''}`}>
          <span className="font-mono text-xs text-amber tracking-widest uppercase">// 02. Capabilities</span>
          <h2 className="font-orbitron text-3xl sm:text-4xl font-bold text-foreground mt-2 section-heading">
            Technical Skills
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, catIdx) => (
            <div
              key={cat.id}
              className={`reveal ${visible ? 'visible' : ''} card-hover rounded-xl border border-charcoal-mid bg-charcoal/40 backdrop-blur-sm p-5`}
              style={{ transitionDelay: `${catIdx * 0.08}s` }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg border border-amber/30 bg-amber/10 flex items-center justify-center text-amber flex-shrink-0">
                  {cat.icon}
                </div>
                <h3 className="font-orbitron text-xs font-bold text-foreground tracking-wide leading-tight">
                  {cat.label}
                </h3>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="skill-tag font-mono text-xs px-2.5 py-1 rounded border border-charcoal-mid bg-charcoal-deep/60 text-silver-dim"
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onMouseLeave={() => setHoveredSkill(null)}
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Hover gauge bar */}
              {hoveredSkill && cat.skills.includes(hoveredSkill) && (
                <div className="mt-4 pt-3 border-t border-charcoal-mid">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-mono text-xs text-amber">{hoveredSkill}</span>
                    <span className="font-mono text-xs text-silver-dim">Expert</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-charcoal-mid overflow-hidden">
                    <div
                      className="h-full rounded-full bg-amber transition-all duration-500"
                      style={{
                        width: '85%',
                        boxShadow: '0 0 8px oklch(0.72 0.18 55 / 0.6)',
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* All skills count */}
        <div className={`mt-10 text-center reveal ${visible ? 'visible' : ''}`} style={{ transitionDelay: '0.5s' }}>
          <span className="font-mono text-sm text-silver-dim">
            <span className="text-amber font-bold">
              {skillCategories.reduce((acc, c) => acc + c.skills.length, 0)}
            </span>{' '}
            technical skills across{' '}
            <span className="text-amber font-bold">{skillCategories.length}</span> domains
          </span>
        </div>
      </div>
    </section>
  );
}
