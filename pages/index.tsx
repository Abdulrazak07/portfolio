import { useEffect } from "react";
import profilePic from "../public/about-pic.jpg";
import ActionButtons from "@/components/ActionButtons";
import AnimatedHeading from "@/components/AnimatedHeading";
import HireMe from "@/components/HireMe";
import HowItWorks from "@/components/HowItWorks";
import TransitionEffect from "@/components/TransitionEffect";
import ContactForm from "@/components/ContactForm";
import FramedPhoto from "@/components/FramedPhoto";
import Glow from "@/components/Glow";
import Highlights from "@/components/Highlights";
import Projects from "@/components/Projects";
import Reveal from "@/components/Reveal";
import RotatingWord from "@/components/RotatingWord";
import Seo from "@/components/Seo";
import Services from "@/components/Services";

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
      <Glow />
      <section className="grid w-full grid-cols-8 items-center gap-y-10 pt-8 lg:gap-x-16 lg:pt-12">
        <div className="lg:col-span-4 col-span-8">
          <Reveal immediate>
            <p className="mb-2 text-center text-xl font-semibold lg:text-left lg:text-2xl">
              Hi, I&apos;m Razak 👋
            </p>
          </Reveal>
          <AnimatedHeading className="mb-2 normal-case text-center text-4xl leading-tight sm:text-5xl sm:leading-tight md:text-5xl md:leading-tight lg:mb-4 lg:text-left lg:text-[2.5rem] lg:leading-tight xl:text-5xl xl:leading-tight 2xl:text-6xl 2xl:leading-tight">
            I build fast, modern
            <RotatingWord
              words={["websites", "online stores", "web apps"]}
              label="websites, online stores and web apps"
            />
            that bring you customers.
          </AnimatedHeading>
          <Reveal immediate delay={0.2}>
            <p className="text-center text-lg font-medium lg:text-left">
              I design and build business websites, online stores and web apps,
              from first idea to launch.
            </p>
            <ActionButtons className="mt-6 lg:justify-start" arrowDown />
          </Reveal>
        </div>

        <Reveal
          immediate
          delay={0.1}
          className="relative col-span-8 h-fit lg:col-span-4"
        >
          <FramedPhoto photo={profilePic} />
          <HireMe className="absolute -bottom-16 -left-10 hidden lg:block" />
        </Reveal>
      </section>
      <Reveal className="mt-16 w-full max-w-4xl lg:mt-24">
        <Highlights />
      </Reveal>
      <Services />
      <Projects />
      <HowItWorks />
      <ContactForm />
    </>
  );
}
