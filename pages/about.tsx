import ActionButtons from "@/components/ActionButtons";
import AnimatedHeading from "@/components/AnimatedHeading";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import FramedPhoto from "@/components/FramedPhoto";
import Glow from "@/components/Glow";
import Highlights from "@/components/Highlights";
import Reveal from "@/components/Reveal";
import Seo from "@/components/Seo";
import Skills from "@/components/Skills";
import TransitionEffect from "@/components/TransitionEffect";
import profilePic from "../public/aboutPic.jpeg";

const About = () => {
  return (
    <>
      <Seo
        title="About Abdul Razak | Freelance Web Developer"
        description="I'm Abdul Razak, a freelance web developer based in India. See my skills, experience and education."
        path="/about"
      />
      <TransitionEffect />
      <Glow />
      {/* Two lines on every phone, so nothing moves when the font loads. */}
      <AnimatedHeading className="max-w-[8em] text-balance normal-case sm:max-w-none lg:text-7xl">
        A little about me
      </AnimatedHeading>
      <section className="grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-5 font-medium">
          <Reveal immediate>
            <p className="text-xl font-semibold sm:text-2xl">
              Hi, I&apos;m Razak, a freelance web developer based in India. I
              build websites, online stores and web apps for businesses.
            </p>
          </Reveal>
          <Reveal immediate delay={0.1}>
            <p>
              I studied Computer Science Engineering, then worked at Francium
              Tech from 2023 to 2025 on large-scale web applications. Since 2025
              I&apos;ve been freelancing, with projects such as Reasonable
              Movers, Featherwood and Tamilzo.
            </p>
          </Reveal>
          <Reveal immediate delay={0.2}>
            <p>
              I care about how a website looks, how easy it is to use and how
              fast it loads. When you work with me, you talk directly to the
              person building your website.
            </p>
          </Reveal>
        </div>
        <Reveal
          immediate
          delay={0.1}
          className="order-first mx-auto w-full max-w-lg lg:order-none lg:max-w-none"
        >
          <FramedPhoto photo={profilePic} />
        </Reveal>
      </section>
      <Reveal className="mt-16 w-full max-w-4xl lg:mt-24">
        <Highlights />
      </Reveal>
      <Skills />
      <Experience />
      <Education />
      <Reveal className="mb-20 mt-24 w-full sm:mb-28 sm:mt-32">
        <section className="text-center">
          <h2 className="text-balance text-3xl font-bold sm:text-4xl md:text-5xl">
            Have a project in mind?
          </h2>
          <p className="mb-6 mt-4 text-lg font-medium">
            Tell me what you need, and let&apos;s build it together.
          </p>
          <ActionButtons />
        </section>
      </Reveal>
    </>
  );
};

export default About;
