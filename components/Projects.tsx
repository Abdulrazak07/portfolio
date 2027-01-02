import { cn } from "@/lib/utils";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import featherWood from "../public/featherWood.png";
import isthiri from "../public/isthiri.png";
import kozhiKari from "../public/kozhiKari.png";
import reasonableMovers from "../public/reasonableMovers.png";
import tamilzo from "../public/tamilzo.png";
import Icons from "./Icons";
import Reveal from "./Reveal";

type Project = {
  type: string;
  title: string;
  summary: string;
  image: StaticImageData;
  // Leave out a link that isn't publicly reachable and its button is hidden.
  link?: string;
  github?: string;
};

const spring = { stiffness: 200, damping: 20 };

// Lifts a card and leans it towards the mouse. Cards stay still on touch
// screens and for people who ask their device for less motion.
const useTilt = (maxDegrees: number) => {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);
  const y = useSpring(0, spring);

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    const across = (event.clientX - box.left) / box.width - 0.5;
    const down = (event.clientY - box.top) / box.height - 0.5;
    rotateY.set(across * 2 * maxDegrees);
    rotateX.set(down * -2 * maxDegrees);
    y.set(-8);
  };

  const onPointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    y.set(0);
  };

  return {
    handlers: { onPointerMove, onPointerLeave },
    style: { rotateX, rotateY, y, transformPerspective: 1000 },
  };
};

const ProjectCard = ({
  type,
  title,
  summary,
  image,
  link,
  github,
  featured = false,
}: Project & { featured?: boolean }) => {
  const tilt = useTilt(featured ? 1 : 2);
  const picture = (
    <Image
      src={image}
      alt={title}
      className="hover:scale-110 transform transition-all duration-300 ease-in-out rounded-lg mx-auto"
      sizes={
        featured
          ? "(max-width: 1024px) 100vw, 50vw"
          : "(max-width: 768px) 100vw, 50vw"
      }
    />
  );
  const pictureClass = cn(
    "overflow-hidden rounded-lg w-full",
    featured && "lg:w-1/2"
  );
  const heading = (
    <h3 className="my-2 w-full text-left lg:text-4xl font-bold sm:text-3xl text-2xl">
      {title}
    </h3>
  );

  return (
    <div className="h-full" {...tilt.handlers}>
      <motion.div className="h-full" style={tilt.style}>
        <article
          className={cn(
            "relative flex h-full w-full flex-col items-center sm:rounded-3xl sm:rounded-br-2xl lg:p-12 shadow-2xl bg-background ring-2 sm:p-8 rounded-2xl rounded-br-3xl p-4",
            featured && "justify-between lg:flex-row"
          )}
        >
          <div className="absolute top-0 sm:-right-3 -z-10 sm:h-[103%] sm:w-[101%] sm:rounded-[2.5rem] rounded-br-3xl -right-2 h-[102%] w-[100%] rounded-[1.5rem] bg-primary"></div>
          {link ? (
            <Link target="_blank" className={pictureClass} href={link}>
              {picture}
            </Link>
          ) : (
            <div className={pictureClass}>{picture}</div>
          )}
          <div
            className={cn(
              "flex w-full flex-col items-start pt-6",
              featured ? "lg:w-1/2 lg:pl-6 lg:pt-0" : "grow"
            )}
          >
            <span className="sm:text-xl font-medium text-primary dark:text-bk-purple-300 text-base">
              {type}
            </span>
            {link ? (
              <Link
                target="_blank"
                className="underline-offset-2 hover:underline hover:bg-none dark:hover:bg-none"
                href={link}
              >
                {heading}
              </Link>
            ) : (
              heading
            )}
            <p className="my-2 rounded-md font-medium text-sm sm:text-base">
              {summary}
            </p>
            {(link || github) && (
              <div
                className={cn("flex items-center gap-4 pt-2", !featured && "mt-auto")}
              >
                {link && (
                  <Link
                    target="_blank"
                    className="rounded-lg p-2 sm:px-6 sm:text-lg font-semibold px-4 text-base bg-primary text-primary-foreground hover:bg-none dark:hover:bg-none hover:text-primary dark:hover:text-secondary-foreground hover:shadow-lg hover:bg-secondary"
                    aria-label={`Visit ${title}`}
                    href={link}
                  >
                    Visit Project
                  </Link>
                )}
                {github && (
                  <motion.a
                    target="_blank"
                    className="w-10 hover:bg-none dark:hover:bg-none"
                    aria-label={`${title} on GitHub`}
                    href={github}
                    whileHover={{ y: -2 }}
                    whileTap={{ y: -2 }}
                  >
                    <Icons.github />
                  </motion.a>
                )}
              </div>
            )}
          </div>
        </article>
      </motion.div>
    </div>
  );
};

const Projects = () => {
  const [featured, ...others] = projects;

  return (
    <section id="projects" className="w-full scroll-mt-4 pt-16 sm:pt-24">
      <Reveal>
        <h2 className="mb-10 text-center text-4xl font-bold sm:text-5xl md:text-6xl lg:mb-16">
          Projects
        </h2>
      </Reveal>
      <div className="grid grid-cols-12 xl:gap-x-24 lg:gap-x-16 sm:gap-x-8 gap-x-0 gap-y-10 md:gap-y-20">
        <Reveal className="col-span-12">
          <ProjectCard {...featured} featured />
        </Reveal>
        {others.map((project, i) => (
          <Reveal
            key={project.title}
            className="col-span-12 md:col-span-6"
            delay={i % 2 === 1 ? 0.15 : 0}
          >
            <ProjectCard {...project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Projects;

// The first project gets the large card.
const projects: Project[] = [
  {
    type: "Business Website",
    title: "Reasonable Movers",
    summary:
      "A professional moving company website built with Next.js and Tailwind CSS. Focused on SEO optimization, clean UI, and improved site performance to attract more local leads. Includes service pages, contact form, and responsive design for better user experience.",
    link: "https://www.reasonablemovers.ca/",
    image: reasonableMovers,
  },
  {
    type: "Quick Commerce App",
    title: "Tamilzo",
    summary:
      "Tamilzo is a quick-commerce grocery delivery platform inspired by Zepto, built using Next.js and React.js. It offers fast online grocery ordering with category-based browsing, cart management, and a mobile-optimized shopping experience for users.",
    link: "https://www.tamilzo.com/",
    image: tamilzo,
  },
  {
    type: "E-Commerce Website",
    title: "Featherwood",
    summary:
      "An e-commerce platform built with Next.js and Tailwind CSS to showcase and sell premium furniture products. Features include product listings, category-based navigation, responsive design, and an optimized frontend for speed and SEO. Designed with a clean, modern UI to enhance user experience.",
    link: "https://feather-wood.vercel.app/",
    image: featherWood,
  },
  {
    type: "Landing Page",
    title: "Kozhi Kari",
    summary:
      "A landing page built with React, Typescript and Tailwind CSS and integrated with Telegram to receive feedback. It is a static site hosted on Vercel.",
    link: "https://kozhi-kari.vercel.app/",
    image: kozhiKari,
  },
  {
    type: "Service App",
    title: "Isthiri Laundry",
    summary:
      "A laundry service web application developed with Next.js and Tailwind CSS. Features include booking form, dynamic pricing page, testimonial section, and SEO-optimized content. Built for performance, responsiveness, and scalability to improve customer engagement.",
    image: isthiri,
  },
];
