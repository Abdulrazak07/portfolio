import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

type Props = {
  words: string[];
  // What screen readers and search engines get instead of the changing word.
  label: string;
};

// Shows one word at a time, on a line of its own so nothing around it moves.
const RotatingWord = ({ words, label }: Props) => {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(
      () => setIndex((current) => (current + 1) % words.length),
      2500
    );
    return () => clearInterval(timer);
  }, [reduceMotion, words.length]);

  return (
    <>
      <span className="sr-only">{label} </span>
      <span
        aria-hidden
        className="relative block h-[1.25em] overflow-hidden leading-[1.25em] text-primary dark:text-bk-purple-300"
      >
        <AnimatePresence initial={false}>
          <motion.span
            key={words[index]}
            className="absolute inset-x-0 whitespace-nowrap"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            {words[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </>
  );
};

export default RotatingWord;
