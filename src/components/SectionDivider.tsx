import { motion, useScroll, useSpring } from 'motion/react';

export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[#D62832] pointer-events-none"
    />
  );
}

interface SectionConnectorProps {
  indexLabel: string;
  sectionLabel: string;
}

export function SectionHeader({ indexLabel, sectionLabel }: SectionConnectorProps) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <span className="font-mono text-xs tabular-nums tracking-[0.18em] text-[#D62832]">
        {indexLabel}
      </span>
      <span className="h-[1px] w-10 bg-[#AEB5BC]/30" aria-hidden="true" />
      <span className="text-xs font-medium tracking-[0.16em] text-[#AEB5BC]">
        {sectionLabel}
      </span>
    </div>
  );
}
