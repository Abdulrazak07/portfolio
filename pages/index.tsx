import { useEffect } from "react";
import Image from "next/image";
import profilePic from "../public/about-pic.jpg";
import AnimatedHeading from "@/components/AnimatedHeading";
import Link from "next/link";
import Icons from "@/components/Icons";
import HireMe from "@/components/HireMe";
import TransitionEffect from "@/components/TransitionEffect";
import ContactForm from "@/components/ContactForm";
import Highlights from "@/components/Highlights";
import Projects from "@/components/Projects";
import Reveal from "@/components/Reveal";
import Seo from "@/components/Seo";
import { motion } from "framer-motion";

export default function Home() {
  // Coming from another page, this page mounts only after the exit animation,
  // so the browser has already missed its chance to scroll to the #section.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <Seo
        title="Abdul Razak | Freelance Web Developer"
        description="I design and build fast, modern business websites, online stores and web apps, from first idea to launch."
        path="/"
      />
      <TransitionEffect />
      <section className="grid w-full grid-cols-8 items-center gap-y-10 pt-8 lg:gap-x-16 lg:pt-12">
        <div className="lg:col-span-4 col-span-8">
          <Reveal>
            <p className="mb-2 text-center text-xl font-semibold lg:text-left lg:text-2xl">
              Hi, I&apos;m Razak 👋
            </p>
          </Reveal>
          <AnimatedHeading className="mb-2 normal-case text-center text-4xl sm:text-5xl md:text-5xl lg:mb-4 lg:text-left lg:text-5xl xl:text-6xl">
            I build fast, modern websites that bring you customers.
          </AnimatedHeading>
          <Reveal delay={0.6}>
            <p className="text-center text-lg font-medium lg:text-left">
              I design and build business websites, online stores and web apps,
              from first idea to launch.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Link
                href="/#contact"
                className="rounded-lg border-2 border-primary bg-primary px-4 py-2.5 font-semibold text-primary-foreground hover:bg-transparent hover:bg-none hover:text-primary dark:hover:bg-none dark:hover:text-foreground sm:px-6 sm:text-lg"
              >
                Start a project
              </Link>
              <Link
                href="/#projects"
                className="flex items-center gap-2 rounded-lg border-2 border-primary px-4 py-2.5 font-semibold hover:bg-primary hover:bg-none hover:text-primary-foreground dark:hover:bg-none sm:px-6 sm:text-lg"
              >
                See my work
                <Icons.arrowRight className="rotate-90 fill-current motion-safe:animate-bounce-down" />
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal className="relative col-span-8 h-fit lg:col-span-4" delay={0.3}>
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="relative rounded-2xl p-4 sm:p-8 border-2 border-primary bg-background">
              <div className="absolute top-0 -right-3 -z-10 w-[102%] h-[103%] rounded-[2rem] bg-primary" />
              <Image
                src={profilePic}
                alt="Abdul Razak"
                className="mx-auto rounded-2xl dark:brightness-75"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </motion.div>
          <HireMe className="absolute -bottom-16 -left-10 hidden lg:block" />
        </Reveal>
      </section>
      <Reveal className="mt-16 w-full max-w-4xl lg:mt-24">
        <Highlights />
      </Reveal>
      <Projects />
      <ContactForm />
    </>
  );
}
