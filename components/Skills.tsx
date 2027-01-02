import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import AnimatedHeading from "./AnimatedHeading";

type SkillProps = {
  skill: string;
  x: string;
  y: string;
  url: string;
  index: number;
  isInView: boolean;
};

// Flies out from the middle to its own place.
const Skill = ({ skill, x, y, url, index, isInView }: SkillProps) => (
  <motion.div
    className="absolute"
    initial={{ x: 0, y: 0, scale: 0.4, opacity: 0 }}
    animate={
      isInView
        ? { x, y, scale: 1, opacity: 1 }
        : { x: 0, y: 0, scale: 0.4, opacity: 0 }
    }
    transition={{ duration: 0.6, delay: index * 0.06, ease: "easeOut" }}
  >
    <motion.a
      className="pointer-events-auto flex items-center justify-center rounded-full bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground hover:bg-none dark:hover:bg-none sm:px-4 sm:py-2 sm:text-base lg:px-6 lg:py-3"
      whileHover={{ scale: 1.1 }}
      href={url}
      target="_blank"
    >
      {skill}
    </motion.a>
  </motion.div>
);

const Skills = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <>
      <AnimatedHeading as="h2" className="normal-case pt-16 sm:pt-24 lg:text-6xl">
        Skills
      </AnimatedHeading>
      <div
        ref={ref}
        className="w-full relative flex items-center justify-center rounded-full h-[80vh] bg-circular sm:bg-circular-sm md:bg-circular-md lg:bg-circular-lg"
      >
        <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground md:h-20 md:w-20">
          <span
            aria-hidden
            className="absolute inset-0 rounded-full bg-primary motion-safe:animate-pulse-ring"
          />
          <span className="relative">Web</span>
        </div>
        {/* Two groups that float in opposite directions. Floating every skill
            on its own looks the same but makes scrolling stutter on phones. */}
        {[0, 1].map((group) => (
          <div
            key={group}
            className="pointer-events-none absolute inset-0 flex items-center justify-center motion-safe:animate-bob"
            style={{ animationDelay: `${group * -2.5}s` }}
          >
            {skills.map(
              (skill, i) =>
                i % 2 === group && (
                  <Skill
                    key={skill.skill}
                    {...skill}
                    index={i}
                    isInView={isInView}
                  />
                )
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default Skills;

// x and y are distances from the middle.
const skills = [
  { skill: "React", x: "0vw", y: "-40vh", url: "https://react.dev/" },
  { skill: "Next.js", x: "-20vw", y: "-30vh", url: "https://nextjs.org/" },
  {
    skill: "TypeScript",
    x: "20vw",
    y: "-30vh",
    url: "https://www.typescriptlang.org/",
  },
  {
    skill: "HTML",
    x: "0vw",
    y: "-21vh",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
  },
  {
    skill: "JavaScript",
    x: "-28vw",
    y: "-13vh",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    skill: "CSS",
    x: "28vw",
    y: "-13vh",
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
  },
  { skill: "Vue", x: "-18vw", y: "3vh", url: "https://vuejs.org/" },
  { skill: "Nuxt", x: "18vw", y: "3vh", url: "https://nuxt.com/" },
  { skill: "Tailwind", x: "-28vw", y: "18vh", url: "https://tailwindcss.com/" },
  { skill: "Rails", x: "28vw", y: "18vh", url: "https://rubyonrails.org/" },
  { skill: "Vuetify", x: "0vw", y: "21vh", url: "https://vuetifyjs.com/" },
  { skill: "Git", x: "-16vw", y: "33vh", url: "https://git-scm.com/" },
  { skill: "Linux", x: "16vw", y: "33vh", url: "https://www.linux.org/" },
];
