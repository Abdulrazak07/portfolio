import React, { useEffect, useRef } from "react";
import { useInView, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

const highlights = [
  {
    digit: 10,
    description: "Projects Completed",
  },
  {
    digit: 8,
    description: "Happy Clients",
  },
  {
    digit: 3,
    description: "Years of Experience",
  },
];

const Highlights = ({ className }: { className?: string }) => (
  <div
    className={cn(
      "flex w-full items-start justify-between text-center",
      className
    )}
  >
    {highlights.map(({ digit, description }) => (
      <div key={description} className="flex flex-1 flex-col items-center px-1">
        <span className="inline-block lg:text-7xl font-bold md:text-6xl sm:text-5xl text-4xl">
          <span>
            <AnimatedNumbers digit={digit} />
          </span>
          +
        </span>
        <p className="mb-4 xl:text-xl font-medium capitalize md:text-lg sm:text-base text-sm">
          {description}
        </p>
      </div>
    ))}
  </div>
);

const AnimatedNumbers = ({ digit }: { digit: number }) => {
  const ref = useRef<HTMLSpanElement>(null);

  const springValue = useSpring(0, { duration: 3000 });
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      springValue.set(digit);
    }
  }, [springValue, digit, isInView]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current && latest.toFixed(0) <= digit) {
        ref.current.textContent = latest.toFixed(0);
      }
    });
  }, [springValue, digit]);

  return <span ref={ref} />;
};

export default Highlights;
