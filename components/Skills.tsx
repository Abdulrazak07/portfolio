import React from "react";
import { motion } from "framer-motion";
import AnimatedHeading from "./AnimatedHeading";

const Skill = ({
  skill,
  x,
  y,
  url,
}: {
  skill: string;
  x: string;
  y: string;
  url: string;
}) => {
  return (
    <motion.a
      className="flex items-center sm:rounded-full font-bold sm:font-semibold sm:bg-primary sm:text-primary-foreground justify-center lg:px-6 lg:py-3 sm:px-4 sm:py-2 p-0 cursor-pointer absolute dark:hover:bg-none text-primary dark:text-foreground"
      whileHover={{ scale: 1.1 }}
      initial={{ x: 0, y: 0 }}
      whileInView={{ x: x, y: y }}
      transition={{ duration: 0.5 }}
      href={url}
      target="_blank"
    >
      {skill}
    </motion.a>
  );
};

const Skills = () => {
  return (
    <>
      <AnimatedHeading>Skills</AnimatedHeading>
      <div className="w-full relative flex items-center justify-center rounded-full text-primary-foreground h-[80vh] bg-circular sm:bg-circular-sm md:bg-circular-md lg:bg-circular-lg ">
        <motion.div
          className="flex items-center rounded-full font-semibold bg-primary justify-center md:w-20 md:h-20 cursor-pointer w-12 h-12"
          whileHover={{ scale: 1.1 }}
        >
          Web
        </motion.div>
        <Skill
          skill="React"
          x="0"
          y="-40vh"
          url="https://react.dev/"
        />
        <Skill
          skill="Next.js"
          x="-20vw"
          y="-30vh"
          url="https://nextjs.org/"
        />
        <Skill
          skill="TypeScript"
          x="20vw"
          y="-30vh"
          url="https://www.typescriptlang.org/"
        />
        <Skill
          skill="HTML"
          x="0"
          y="-21vh"
          url="https://developer.mozilla.org/en-US/docs/Web/HTML"
        />
        <Skill
          skill="JavaScript"
          x="-28vw"
          y="-13vh"
          url="https://developer.mozilla.org/en-US/docs/Web/JavaScript"
        />
        <Skill
          skill="CSS"
          x="28vw"
          y="-13vh"
          url="https://developer.mozilla.org/en-US/docs/Web/CSS"
        />
        <Skill
          skill="Vue"
          x="-15vw"
          y="3vh"
          url="https://vuejs.org/"
        />
        <Skill
          skill="Nuxt"
          x="15vw"
          y="3vh"
          url="https://nuxt.com/"
        />
        <Skill
          skill="Tailwind"
          x="-28vw"
          y="18vh"
          url="https://tailwindcss.com/"
        />
        <Skill
          skill="Rails"
          x="28vw"
          y="18vh"
          url="https://rubyonrails.org/"
        />
        <Skill
          skill="Vuetify"
          x="0"
          y="21vh"
          url="https://vuetifyjs.com/"
        />
        <Skill
          skill="Git"
          x="-16vw"
          y="33vh"
          url="https://git-scm.com/"
        />
        <Skill
          skill="Linux"
          x="16vw"
          y="33vh"
          url="https://www.linux.org/"
        />
      </div>
    </>
  );
};

export default Skills;
