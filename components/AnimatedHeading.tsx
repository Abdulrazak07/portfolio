import { cn } from "@/lib/utils";
import React, { useRef } from "react";
import { useInView } from "framer-motion";

type Props = {
  // Text is animated word by word; any other element gets its own line.
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2";
};

const AnimatedHeading = ({
  children,
  className,
  as: Heading = "h1",
}: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  // The h1 is on screen as soon as the page opens, so it plays right away
  // instead of waiting for the page's scripts.
  const isPlaying = Heading === "h1" || isInView;
  const parts = React.Children.toArray(children).flatMap((child) =>
    typeof child === "string" ? child.trim().split(/\s+/) : [child]
  );

  return (
    <div
      ref={ref}
      className="w-full mx-auto py-2 flex items-center justify-center text-center overflow-hidden"
    >
      <Heading
        className={cn(
          "inline-block w-full font-bold capitalize mb-5 text-4xl sm:text-5xl md:text-6xl lg:text-8xl lg:mb-10",
          className
        )}
      >
        {parts.map((part, i) => (
          <span
            key={i}
            className={cn(
              "motion-safe:animate-rise-in-bounce",
              typeof part === "string" ? "inline-block" : "block"
            )}
            style={{
              animationDelay: `${i * 60}ms`,
              animationPlayState: isPlaying ? "running" : "paused",
            }}
          >
            {part}
            {typeof part === "string" && i < parts.length - 1 && "\u00a0"}
          </span>
        ))}
      </Heading>
    </div>
  );
};

export default AnimatedHeading;
