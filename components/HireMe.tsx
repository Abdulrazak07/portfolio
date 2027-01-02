import React from "react";
import Icons from "./Icons";
import Link from "next/link";
import { EMAIL } from "@/lib/site";

const HireMe = (props: React.ComponentProps<"div">) => {
  return (
    <div {...props}>
      <div className="w-48 flex items-center justify-center relative">
        <div className="absolute h-36 w-36 rounded-full bg-background" />
        <Icons.circularText className="relative motion-safe:animate-spin-slow fill-primary dark:fill-bk-purple-300" />
        <Link
          href={`mailto:${EMAIL}`}
          className="absolute bg-primary text-primary-foreground rounded-full w-20 h-20 flex items-center justify-center ring-2 font-semibold"
        >
          Mail Me
        </Link>
      </div>
    </div>
  );
};

export default HireMe;
