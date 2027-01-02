import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Icons from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Tilt from "./Tilt";

// A line icon that draws itself when it scrolls into view.
const DrawnIcon = ({ paths }: { paths: string[] }) => {
  const ref = useRef<SVGSVGElement>(null);
  const isInView = useInView(ref, { once: true, amount: 1 });

  return (
    <svg
      ref={ref}
      aria-hidden
      viewBox="0 0 24 24"
      className="h-14 w-14 text-primary dark:text-bk-purple-300"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths.map((path, i) => (
        <motion.path
          key={path}
          d={path}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={
            isInView
              ? { pathLength: 1, opacity: 1 }
              : { pathLength: 0, opacity: 0 }
          }
          transition={{ duration: 1, delay: 0.3 + i * 0.25, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
};

const Services = () => (
  <section id="services" className="w-full scroll-mt-4 pt-16 sm:pt-24">
    <SectionHeading>What I can build for you</SectionHeading>
    <ul className="grid gap-8 lg:grid-cols-3">
      {services.map(({ title, summary, points, example, icon }, i) => (
        <li key={title}>
          <Reveal className="h-full" delay={i * 0.15}>
            <Tilt>
              <article className="flex h-full flex-col rounded-2xl border-2 border-primary bg-background p-6 shadow-xl sm:p-8">
                <DrawnIcon paths={icon} />
                <h3 className="mt-4 text-2xl font-bold">{title}</h3>
                <p className="mt-2 font-medium">{summary}</p>
                <ul className="mb-6 mt-4 space-y-2 font-medium">
                  {points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <Icons.check
                        className="mt-1 shrink-0 text-primary dark:text-bk-purple-300"
                        width={18}
                        height={18}
                      />
                      {point}
                    </li>
                  ))}
                </ul>
                <p className="mt-auto border-t-2 border-secondary pt-4 text-sm font-medium">
                  Example:{" "}
                  <a
                    className="font-bold text-primary underline underline-offset-2 dark:text-bk-purple-300"
                    href={example.link}
                    target="_blank"
                  >
                    {example.name}
                  </a>
                </p>
              </article>
            </Tilt>
          </Reveal>
        </li>
      ))}
    </ul>
  </section>
);

export default Services;

const services = [
  {
    title: "Business websites",
    summary:
      "A clear, professional website that shows what you do and makes it easy to contact you.",
    points: [
      "A page for each of your services",
      "Contact or quote request form",
      "Set up so people can find you on Google",
    ],
    example: {
      name: "Reasonable Movers",
      link: "https://www.reasonablemovers.ca/",
    },
    // Browser window
    icon: [
      "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
      "M3 9h18",
      "M7 13h6M7 16h10",
    ],
  },
  {
    title: "Online stores",
    summary:
      "Your products online, easy to browse and order from a phone or computer.",
    points: [
      "Product pages and categories",
      "Simple shopping cart",
      "Fast pages that keep shoppers moving",
    ],
    example: {
      name: "Featherwood",
      link: "https://feather-wood.vercel.app/",
    },
    // Shopping bag
    icon: [
      "M6 8h12l1.2 11a2 2 0 0 1-2 2H6.8a2 2 0 0 1-2-2L6 8z",
      "M8.5 11V7a3.5 3.5 0 0 1 7 0v4",
    ],
  },
  {
    title: "Web apps",
    summary:
      "Custom tools for your business, such as bookings or online ordering.",
    points: [
      "Booking and order forms",
      "Features built around how you work",
      "Links to tools you use, such as Telegram",
    ],
    example: {
      name: "Tamilzo",
      link: "https://www.tamilzo.com/",
    },
    // App tiles
    icon: [
      "M5 4h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z",
      "M15 4h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z",
      "M5 14h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z",
      "M17 14v6M14 17h6",
    ],
  },
];
