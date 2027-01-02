import { cn } from "@/lib/utils";

type Props = {
  // Exactly three, because the rotate-word animation gives each word a third
  // of its time.
  words: [string, string, string];
  // What screen readers and search engines get instead of the changing word.
  label: string;
};

// Shows one word at a time, on a line of its own so nothing around it moves.
// Uses one CSS animation instead of a timer: in a background tab timers keep
// running while animations stop, which left words stuck on top of each other.
const RotatingWord = ({ words, label }: Props) => (
  <>
    <span className="sr-only">{label} </span>
    <span
      aria-hidden
      className="relative block h-[1.25em] overflow-hidden leading-[1.25em] text-primary dark:text-bk-purple-300"
    >
      {words.map((word, i) => (
        <span
          key={word}
          className={cn(
            "absolute inset-x-0 whitespace-nowrap motion-safe:animate-rotate-word",
            i > 0 && "opacity-0"
          )}
          // Three seconds apart. The first skips its half-second entrance, so
          // it is already in place when the page opens.
          style={{ animationDelay: `${i * 3 - 0.5}s` }}
        >
          {word}
        </span>
      ))}
    </span>
  </>
);

export default RotatingWord;
