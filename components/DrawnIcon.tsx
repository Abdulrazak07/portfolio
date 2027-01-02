import { cn } from "@/lib/utils";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

type Props = {
  // Strokes on a 24 x 24 grid, drawn one after another.
  paths: string[];
  className?: string;
};

// A line icon that draws itself when it scrolls into view.
const DrawnIcon = ({ paths, className }: Props) => {
  const ref = useRef<SVGSVGElement>(null);
  const isInView = useInView(ref, { once: true, amount: 1 });

  return (
    <svg
      ref={ref}
      aria-hidden
      viewBox="0 0 24 24"
      className={cn(
        "h-14 w-14 text-primary dark:text-bk-purple-300",
        className
      )}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths.map((path, i) => (
        <motion.path
          key={path}
          d={path}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={
            isInView
              ? { pathLength: 1, opacity: 1 }
              : { pathLength: 0, opacity: 0 }
          }
          transition={{ duration: 1, delay: 0.3 + i * 0.25, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
};

export default DrawnIcon;
