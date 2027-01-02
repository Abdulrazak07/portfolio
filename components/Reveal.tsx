import { motion, useInView } from "framer-motion";
import React, { useRef } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

// Fades its children up into place the first time they scroll into view.
// Uses useInView instead of whileInView because AnimatePresence in _app has
// initial={false}, which would skip whileInView's hidden state on first load.
const Reveal = ({ children, className, delay = 0 }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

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
