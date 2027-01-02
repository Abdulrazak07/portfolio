import { cn } from "@/lib/utils";
import Link from "next/link";
import Icons from "./Icons";

type Props = {
  className?: string;
  // On the home page the projects are further down, so the arrow points there.
  arrowDown?: boolean;
};

const ActionButtons = ({ className, arrowDown = false }: Props) => (
  <div
    className={cn("flex flex-wrap items-center justify-center gap-3", className)}
  >
    <Link
      href="/#contact"
      className="relative overflow-hidden rounded-lg border-2 border-primary bg-primary px-4 py-2.5 font-semibold text-primary-foreground hover:bg-transparent hover:bg-none hover:text-primary dark:hover:bg-none dark:hover:text-foreground sm:px-6 sm:text-lg"
    >
      Start a project
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-1/3 bg-white/30 motion-safe:animate-shine motion-reduce:hidden"
      />
    </Link>
    <Link
      href="/#projects"
      className="group flex items-center gap-2 rounded-lg border-2 border-primary px-4 py-2.5 font-semibold hover:bg-primary hover:bg-none hover:text-primary-foreground dark:hover:bg-none sm:px-6 sm:text-lg"
    >
      See my work
      <Icons.arrowRight
        className={cn(
          "fill-current",
          arrowDown
            ? "rotate-90 motion-safe:animate-bounce-down"
            : "transition-transform group-hover:translate-x-1"
        )}
      />
    </Link>
  </div>
);

export default ActionButtons;
