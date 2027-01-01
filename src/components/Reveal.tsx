import { useEffect, useRef, useState, type ReactNode } from 'react';

export type RevealVariant = 'up' | 'left' | 'right' | 'scale' | 'fade';

interface RevealProps {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
  stagger?: boolean;
  immediate?: boolean;
  once?: boolean;
}

const VARIANT_CLASS: Record<RevealVariant, string> = {
  up: 'reveal-up',
  left: 'reveal-left',
  right: 'reveal-right',
  scale: 'reveal-scale',
  fade: 'reveal-fade',
};

export function Reveal({
  children,
  className = '',
  variant = 'up',
  delay = 0,
  stagger = false,
  immediate = false,
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      const id = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(id);
    }

    const node = ref.current;
    if (!node) return;

    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setVisible(false);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    observer.observe(node);

    // Safety fallback so nothing ever stays invisible on unusual viewport sizes
    const fallbackTimer = window.setTimeout(() => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120) {
        setVisible(true);
      }
    }, 650);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [immediate, once]);

  const delayStyle = delay > 0 ? { transitionDelay: `${delay}ms` } : undefined;

  return (
    <div
      ref={ref}
      style={delayStyle}
      className={`${stagger ? 'anim-stagger' : `anim-reveal ${VARIANT_CLASS[variant]}`} ${
        visible ? 'is-visible' : ''
      } ${className}`.trim()}
    >
      {children}
    </div>
  );
}
