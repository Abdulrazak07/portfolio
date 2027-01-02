import Reveal from "./Reveal";

const SectionHeading = ({ children }: { children: string }) => (
  <Reveal>
    <h2 className="mb-10 text-center text-4xl font-bold sm:text-5xl md:text-6xl lg:mb-16">
      {children}
    </h2>
  </Reveal>
);

export default SectionHeading;
