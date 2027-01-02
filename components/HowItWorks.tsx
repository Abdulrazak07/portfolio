import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";

type StepProps = {
  number: number;
  title: string;
  text: string;
  delay: number;
  isLast: boolean;
};

const Step = ({ number, title, text, delay, isLast }: StepProps) => {
  const ref = useRef<HTMLLIElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <li
      ref={ref}
      className="relative flex gap-5 lg:flex-col lg:items-center lg:gap-4 lg:text-center"
    >
      {!isLast && (
        // Line to the next step: downwards on phones, sideways on wide screens
        <motion.span
          aria-hidden
          className="absolute -bottom-10 left-[1.375rem] top-14 w-1 origin-top rounded-full bg-primary lg:bottom-auto lg:left-[calc(50%+2rem)] lg:right-[calc(-50%+0.5rem)] lg:top-[1.375rem] lg:h-1 lg:w-auto lg:origin-left"
          initial={{ scale: 0 }}
          animate={{ scale: isInView ? 1 : 0 }}
          transition={{ duration: 0.4, delay: delay + 0.3 }}
        />
      )}
      <motion.span
        aria-hidden
        className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary text-xl font-bold text-primary-foreground"
        initial={{ scale: 0 }}
        animate={{ scale: isInView ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 18, delay }}
      >
        {number}
      </motion.span>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, delay: delay + 0.1 }}
      >
        <h3 className="text-xl font-bold lg:text-2xl">{title}</h3>
        <p className="mt-1 font-medium">{text}</p>
      </motion.div>
    </li>
  );
};

const HowItWorks = () => {
  // Side by side, the steps light up in turn. Stacked on a phone, each one
  // appears as soon as it is scrolled to.
  const [pause, setPause] = useState(0.5);
  useEffect(() => {
    if (!window.matchMedia("(min-width: 1024px)").matches) setPause(0);
  }, []);

  return (
    <section id="how-it-works" className="w-full scroll-mt-4 pt-24 sm:pt-32">
      <SectionHeading>How it works</SectionHeading>
      <ol className="mx-auto grid max-w-md gap-12 lg:max-w-none lg:grid-cols-4 lg:gap-6">
        {steps.map((step, i) => (
          <Step
            key={step.title}
            {...step}
            number={i + 1}
            delay={i * pause}
            isLast={i === steps.length - 1}
          />
        ))}
      </ol>
    </section>
  );
};

export default HowItWorks;

const steps = [
  {
    title: "Tell me what you need",
    text: "Send me a message about your business and what you want your website to do.",
  },
  {
    title: "See the design",
    text: "I plan the pages and show you how your website will look.",
  },
  {
    title: "I build it",
    text: "I build a fast website that works well on phones and computers.",
  },
  {
    title: "Go live",
    text: "We check everything together, then put your website online.",
  },
];
