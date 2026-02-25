import { useEffect, useRef, useState } from 'react';

interface SpeedometerWidgetProps {
  value?: number; // 0-100
  label?: string;
  size?: number;
}

export default function SpeedometerWidget({
  value = 75,
  label = 'EXPERTISE',
  size = 160,
}: SpeedometerWidgetProps) {
  const [currentValue, setCurrentValue] = useState(0);
  const [swept, setSwept] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !swept) {
          setSwept(true);
          let start = 0;
          const end = value;
          const duration = 2000;
          const step = (end / duration) * 16;
          const timer = setInterval(() => {
            start += step;
            if (start >= end) {
              start = end;
              clearInterval(timer);
            }
            setCurrentValue(Math.round(start));
          }, 16);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, swept]);

  const radius = (size / 2) - 16;
  const circumference = Math.PI * radius; // half circle
  const startAngle = -210;
  const endAngle = 30;
  const totalAngle = endAngle - startAngle;
  const needleAngle = startAngle + (currentValue / 100) * totalAngle;

  // SVG arc path for gauge
  const cx = size / 2;
  const cy = size / 2 + 10;

  const polarToCartesian = (angle: number, r: number) => {
    const rad = (angle * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    };
  };

  const arcPath = (startDeg: number, endDeg: number, r: number) => {
    const start = polarToCartesian(startDeg, r);
    const end = polarToCartesian(endDeg, r);
    const largeArc = endDeg - startDeg > 180 ? 1 : 0;
    return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`;
  };

  const needleEnd = polarToCartesian(needleAngle, radius - 8);

  // Tick marks
  const ticks = Array.from({ length: 11 }, (_, i) => {
    const angle = startAngle + (i / 10) * totalAngle;
    const inner = polarToCartesian(angle, radius - 12);
    const outer = polarToCartesian(angle, radius - 4);
    return { inner, outer, major: i % 5 === 0 };
  });

  return (
    <div ref={ref} className="flex flex-col items-center">
      <svg width={size} height={size * 0.75} viewBox={`0 0 ${size} ${size * 0.75}`}>
        {/* Background arc */}
        <path
          d={arcPath(-210, 30, radius)}
          fill="none"
          stroke="oklch(0.22 0.01 260)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        {/* Progress arc */}
        <path
          d={arcPath(-210, needleAngle, radius)}
          fill="none"
          stroke="oklch(0.72 0.18 55)"
          strokeWidth="8"
          strokeLinecap="round"
          style={{ filter: 'drop-shadow(0 0 6px oklch(0.72 0.18 55 / 0.8))' }}
        />
        {/* Tick marks */}
        {ticks.map((tick, i) => (
          <line
            key={i}
            x1={tick.inner.x}
            y1={tick.inner.y}
            x2={tick.outer.x}
            y2={tick.outer.y}
            stroke={tick.major ? 'oklch(0.72 0.18 55)' : 'oklch(0.35 0.01 260)'}
            strokeWidth={tick.major ? 2 : 1}
          />
        ))}
        {/* Needle */}
        <line
          x1={cx}
          y1={cy}
          x2={needleEnd.x}
          y2={needleEnd.y}
          stroke="oklch(0.78 0.20 60)"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{
            filter: 'drop-shadow(0 0 4px oklch(0.72 0.18 55))',
            transition: 'all 0.05s linear',
          }}
        />
        {/* Center dot */}
        <circle cx={cx} cy={cy} r="5" fill="oklch(0.72 0.18 55)" />
        <circle cx={cx} cy={cy} r="2" fill="oklch(0.09 0.004 260)" />
        {/* Value text */}
        <text
          x={cx}
          y={cy + 22}
          textAnchor="middle"
          fill="oklch(0.92 0.01 80)"
          fontSize="14"
          fontFamily="Orbitron, sans-serif"
          fontWeight="700"
        >
          {currentValue}%
        </text>
      </svg>
      <span className="font-mono text-xs tracking-widest text-silver-dim uppercase mt-1">
        {label}
      </span>
    </div>
  );
}
