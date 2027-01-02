import { useScroll } from "framer-motion";
import { motion } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import BulletIcon from "./BulletIcon";
import AnimatedHeading from "./AnimatedHeading";
import Reveal from "./Reveal";

const Details = ({
  position,
  company,
  link,
  period,
  address,
  work,
}: {
  position: string;
  company: string;
  link: string;
  period: string;
  address: string;
  work: string;
}) => {
  const ref = useRef<HTMLLIElement>(null);

  return (
    <li
      ref={ref}
      className="relative my-12 pl-12 first:mt-0 last:mb-0 sm:pl-20 md:pl-24"
    >
      <BulletIcon reference={ref} />
      <Reveal>
        <h3 className="capitalize font-bold md:text-2xl sm:text-xl text-lg">
          {position}{" "}
          <Link
            className="capitalize text-primary dark:text-bk-purple-300"
            href={link}
            target={link.startsWith("/") ? undefined : "_blank"}
          >
            @{company}
          </Link>
        </h3>
        <span className="capitalize opacity-70 font-medium text-sm sm:text-base">
          {period} | {address}
        </span>
        <p className="mt-1 font-medium w-full text-sm md:text-base">{work}</p>
      </Reveal>
    </li>
  );
};

const Experience = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });

  return (
    <>
      <AnimatedHeading as="h2" className="normal-case pt-16 sm:pt-24 lg:text-6xl">
        Experience
      </AnimatedHeading>
      <div className="relative mx-auto w-full max-w-4xl" ref={ref}>
        <motion.div
          style={{ scaleY: scrollYProgress }}
          className="absolute left-[19px] sm:left-7 md:left-9 top-1 sm:w-1 w-[2px] h-full bg-primary origin-top"
        />
        <ul className="w-full">
          {experiences.map((experience, i) => (
            <Details key={experience.company + i} {...experience} />
          ))}
        </ul>
      </div>
    </>
  );
};

export default Experience;

const experiences = [
  {
    position: "Freelance Web Developer",
    company: "Self-employed",
    link: "/#projects",
    period: "2025 - Present",
    address: "India",
    work: "Building websites and web apps for clients with Next.js, React and Tailwind CSS. Projects include Reasonable Movers (moving company website), Featherwood (furniture e-commerce store) and Tamilzo (quick-commerce grocery delivery platform).",
  },
  {
    position: "Solution consultant",
    company: "Francium tech",
    link: "https://francium.tech/",
    period: "2023 - 2025",
    address: "Padur, Chennai",
    work: "Worked mostly as a front-end engineer on large-scale applications (Fi Navigator). Contributed to multiple repositories, including libraries, a CMS and APIs, fixing bugs and building strong debugging skills.",
  },
];
