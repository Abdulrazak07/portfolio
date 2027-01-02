import { cn } from "@/lib/utils";
import { motion, useInView } from "framer-motion";
import React, { useRef } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  // For what is on screen as soon as the page opens. Plays with plain CSS, so
  // on a slow phone it doesn't stay hidden until the page's scripts arrive.
  immediate?: boolean;
};

// Fades its children up into place the first time they scroll into view.
// Uses useInView instead of whileInView because AnimatePresence in _app has
// initial={false}, which would skip whileInView's hidden state on first load.
const Reveal = ({
  children,
  className,
  delay = 0,
  immediate = false,
}: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  if (immediate) {
    return (
      <div
        className={cn("motion-safe:animate-rise-in", className)}
        style={{ animationDelay: `${delay}s` }}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      initial={{ opacity: 0, y: 60 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
