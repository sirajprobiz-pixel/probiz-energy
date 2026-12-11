import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface PerspectiveStageProps {
  mainStageContent: ReactNode;
  leftFloatingWidget?: ReactNode;
  rightFloatingWidget?: ReactNode;
  className?: string;
}

/** Cursor-driven depth, with a static presentation on touch and reduced-motion devices. */
export function PerspectiveStage({
  mainStageContent,
  leftFloatingWidget,
  rightFloatingWidget,
  className,
}: PerspectiveStageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const bounds = useRef<DOMRect | null>(null);
  const visible = useInView(ref, { amount: 0.1 });
  const reduced = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, { stiffness: 110, damping: 24, mass: 0.7 });
  const y = useSpring(mouseY, { stiffness: 110, damping: 24, mass: 0.7 });
  const rotateX = useTransform(y, [-0.5, 0.5], [20, 8]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-8, 8]);
  const leftX = useTransform(x, [-0.5, 0.5], [24, -24]);
  const leftY = useTransform(y, [-0.5, 0.5], [14, -14]);
  const rightX = useTransform(x, [-0.5, 0.5], [38, -38]);
  const rightY = useTransform(y, [-0.5, 0.5], [22, -22]);
  const interactive = finePointer && !reduced;
  const floating = interactive && visible;

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(media.matches);
    update();
    media.addEventListener("change", update);
    const invalidateBounds = () => { bounds.current = null; };
    window.addEventListener("resize", invalidateBounds);
    window.addEventListener("scroll", invalidateBounds, { passive: true });
    return () => {
      media.removeEventListener("change", update);
      window.removeEventListener("resize", invalidateBounds);
      window.removeEventListener("scroll", invalidateBounds);
    };
  }, []);

  useEffect(() => {
    if (!visible || !interactive) {
      mouseX.set(0);
      mouseY.set(0);
    }
  }, [visible, interactive, mouseX, mouseY]);

  const reset = () => {
    bounds.current = null;
    mouseX.set(0);
    mouseY.set(0);
  };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!interactive || !visible || event.pointerType === "touch") return;
    const rect = bounds.current ?? (bounds.current = event.currentTarget.getBoundingClientRect());
    mouseX.set(Math.max(-0.5, Math.min(0.5, (event.clientX - rect.left) / rect.width - 0.5)));
    mouseY.set(Math.max(-0.5, Math.min(0.5, (event.clientY - rect.top) / rect.height - 0.5)));
  };

  return (
    <motion.div
      ref={ref}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
      style={{ perspective: 1400 }}
      className={cn("relative w-full", className)}
    >
      <motion.div
        style={{ rotateX: interactive ? rotateX : 0, rotateY: interactive ? rotateY : 0, transformStyle: "preserve-3d" }}
        className="relative"
      >
        <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-white p-1.5 shadow-[0_30px_60px_-25px_hsl(var(--primary)/0.3)] sm:rounded-[2rem] sm:p-3">
          {mainStageContent}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent" />
        </div>
        {leftFloatingWidget && (
          <motion.div
            style={interactive ? { x: leftX, y: leftY, z: 70 } : undefined}
            className="absolute -left-4 bottom-[8%] hidden text-left md:block lg:-left-8"
          >
            <motion.div animate={{ y: floating ? [0, -9, 0] : 0 }} transition={floating ? { duration: 5.2, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}>
              {leftFloatingWidget}
            </motion.div>
          </motion.div>
        )}
        {rightFloatingWidget && (
          <motion.div
            style={interactive ? { x: rightX, y: rightY, z: 110 } : undefined}
            className="absolute -right-4 top-[5%] hidden text-right md:block lg:-right-8"
          >
            <motion.div animate={{ y: floating ? [0, -12, 0] : 0 }} transition={floating ? { duration: 6.4, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}>
              {rightFloatingWidget}
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
