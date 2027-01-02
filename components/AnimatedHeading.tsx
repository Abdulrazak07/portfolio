import { cn } from "@/lib/utils";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

type Props = {
  // Text is animated word by word; any other element gets its own line.
  children: React.ReactNode;
  className?: string;
};

const quote = {
  initial: {
    opacity: 0,
  },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const wordVariant = {
  initial: {
    opacity: 0,
    y: 50,
  },
  animate: {
    opacity: 1,
    y: 0,
    transiton: {
      duration: 1,
    },
  },
};

const AnimatedHeading = (props: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div
      ref={ref}
      className="w-full mx-auto py-2 flex items-center justify-center text-center overflow-hidden"
    >
      <motion.h1
        className={cn(
          "inline-block w-full font-bold capitalize mb-5 text-4xl sm:text-5xl md:text-6xl lg:text-8xl lg:mb-10",
          props.className
        )}
        variants={quote}
        initial="initial"
        animate={isInView ? "animate" : "initial"}
      >
        {React.Children.toArray(props.children).flatMap((child, i) =>
          typeof child === "string" ? (
            child
              .trim()
              .split(/\s+/)
              .map((word, j) => (
                <motion.span
                  key={`${i}-${j}`}
                  className="inline-block"
                  variants={wordVariant}
                >
                  {word}&nbsp;
                </motion.span>
              ))
          ) : (
            <motion.span key={i} className="block" variants={wordVariant}>
              {child}
            </motion.span>
          )
        )}
      </motion.h1>
    </div>
  );
};

export default AnimatedHeading;
