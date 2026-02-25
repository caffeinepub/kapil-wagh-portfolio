import { useEffect, useRef, useState } from 'react';
import { Zap, Clock, TrendingUp, Users } from 'lucide-react';

function useCountUp(target: number, duration: number = 2000, suffix: string = '') {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          let start = 0;
          const step = (target / duration) * 16;
          const timer = setInterval(() => {
            start += step;
            if (start >= target) {
              start = target;
              clearInterval(timer);
            }
            setCount(Math.round(start));
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration, started]);

  return { count, ref, suffix };
}

function StatCounter({ value, suffix, label, icon }: { value: number; suffix: string; label: string; icon: React.ReactNode }) {
  const { count, ref } = useCountUp(value, 1800);
  return (
    <div ref={ref} className="flex flex-col items-center p-6 rounded-lg border border-amber/20 bg-charcoal/50 card-hover">
      <div className="w-10 h-10 rounded-full border border-amber/30 flex items-center justify-center mb-3 text-amber">
        {icon}
      </div>
      <div className="font-orbitron text-3xl font-black text-amber mb-1">
        {count}{suffix}
      </div>
      <div className="font-mono text-xs text-silver-dim tracking-widest uppercase text-center">{label}</div>
    </div>
  );
}

export default function Summary() {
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
    <section id="summary" ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-amber/3 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className={`mb-12 reveal ${visible ? 'visible' : ''}`}>
          <span className="font-mono text-xs text-amber tracking-widest uppercase">// 01. About</span>
          <h2 className="font-orbitron text-3xl sm:text-4xl font-bold text-foreground mt-2 section-heading">
            Professional Summary
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Summary text */}
          <div className={`lg:col-span-2 reveal ${visible ? 'visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
            <div className="relative p-6 sm:p-8 rounded-xl border border-charcoal-mid bg-charcoal/30 backdrop-blur-sm">
              {/* Corner decoration */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-amber rounded-tl-xl" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-amber/40 rounded-br-xl" />

              <p className="text-foreground/90 leading-relaxed text-base sm:text-lg font-inter">
                Results-driven Software Test Engineer specializing in{' '}
                <span className="text-amber font-semibold">Automotive ECU Validation</span> and{' '}
                <span className="text-amber font-semibold">Automation Testing</span> with{' '}
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber/15 border border-amber/30 text-amber font-orbitron font-bold text-sm">
                  3 years
                </span>{' '}
                of experience at KPIT Technologies. Proficient in Python-based test automation, ECU testing, and
                diagnostic protocol validation (UDS, TCP/IP, Ethernet). Recognized for reducing manual testing
                effort by{' '}
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber/15 border border-amber/30 text-amber font-orbitron font-bold text-sm">
                  35%
                </span>{' '}
                through automation and ensuring{' '}
                <span className="text-amber font-semibold">First Time Right</span> delivery. Adept at
                collaborating with cross-functional teams to deliver high-quality, defect-free software solutions.
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-6">
                {['ECU Validation', 'Python Automation', 'UDS Protocol', 'HIL Testing', 'BMW Group', 'KPIT Technologies'].map(tag => (
                  <span key={tag} className="font-mono text-xs px-3 py-1 rounded-full border border-amber/20 text-silver-dim bg-charcoal-mid/50">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className={`flex flex-col gap-4 reveal ${visible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
            <StatCounter value={3} suffix="+" label="Years at KPIT" icon={<Clock className="w-5 h-5" />} />
            <StatCounter value={35} suffix="%" label="Manual Effort Reduced" icon={<TrendingUp className="w-5 h-5" />} />
            <StatCounter value={3} suffix="" label="Awards Earned" icon={<Zap className="w-5 h-5" />} />
            <StatCounter value={5} suffix="+" label="Cross-Functional Teams" icon={<Users className="w-5 h-5" />} />
          </div>
        </div>
      </div>
    </section>
  );
}
