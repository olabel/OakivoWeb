import React, { useCallback, useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  type HTMLMotionProps
} from 'motion/react';

export interface NovaCardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children?: React.ReactNode;
  /** Adds subtle press tap scale & pointer cursor when the card itself acts as a trigger */
  interactive?: boolean;
  /** Enables pointer-tracked obsidian/emerald surface specular sheen (respects reduced motion) */
  spotlight?: boolean;
  /** Hover elevation lift in pixels (defaults to -3 for crisp tactile response) */
  hoverLift?: number;
}

const EASE_TACTILE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const NovaCard = React.forwardRef<HTMLDivElement, NovaCardProps>(
  (
    {
      children,
      className = '',
      interactive = false,
      spotlight = true,
      hoverLift = -3,
      onPointerMove,
      ...rest
    },
    forwardedRef
  ) => {
    const prefersReducedMotion = useReducedMotion();
    const internalRef = useRef<HTMLDivElement | null>(null);
    const mouseX = useMotionValue(-320);
    const mouseY = useMotionValue(-320);

    const setRefs = useCallback(
      (node: HTMLDivElement | null) => {
        internalRef.current = node;
        if (typeof forwardedRef === 'function') {
          forwardedRef(node);
        } else if (forwardedRef) {
          forwardedRef.current = node;
        }
      },
      [forwardedRef]
    );

    const handlePointerMove = useCallback(
      (e: React.PointerEvent<HTMLDivElement>) => {
        onPointerMove?.(e);
        if (prefersReducedMotion || !spotlight || e.pointerType === 'touch') return;
        const rect = internalRef.current?.getBoundingClientRect();
        if (!rect) return;
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
      },
      [mouseX, mouseY, onPointerMove, prefersReducedMotion, spotlight]
    );

    const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(35, 198, 148, 0.085), transparent 72%)`;

    return (
      <motion.div
        ref={setRefs}
        onPointerMove={handlePointerMove}
        whileHover={
          prefersReducedMotion
            ? undefined
            : {
                y: hoverLift,
                transition: { duration: 0.18, ease: EASE_TACTILE }
              }
        }
        whileTap={
          interactive && !prefersReducedMotion
            ? {
                scale: 0.992,
                transition: { duration: 0.12, ease: EASE_TACTILE }
              }
            : undefined
        }
        className={`nova-card group/nova relative ${interactive ? 'cursor-pointer' : ''} ${className}`}
        {...rest}
      >
        {spotlight && !prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBg }}
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover/nova:opacity-100 transition-opacity duration-200 z-0"
          />
        )}
        <div className="relative z-[1] h-full">{children}</div>
      </motion.div>
    );
  }
);

NovaCard.displayName = 'NovaCard';

export default NovaCard;
