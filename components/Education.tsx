import AnimatedHeading from "./AnimatedHeading";
import DrawnIcon from "./DrawnIcon";
import Reveal from "./Reveal";
import Tilt from "./Tilt";

const graduationCap = [
  "M12 4L2 9l10 5 10-5-10-5z",
  "M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5",
  "M22 9v6",
];

const Education = () => (
  <>
    <AnimatedHeading as="h2" className="normal-case pt-16 sm:pt-24 lg:text-6xl">
      Education
    </AnimatedHeading>
    <Reveal className="w-full max-w-4xl">
      <Tilt maxDegrees={1}>
        <article className="flex flex-col items-center gap-6 rounded-2xl border-2 border-primary bg-background p-6 text-center shadow-xl sm:flex-row sm:p-8 sm:text-left">
          <DrawnIcon paths={graduationCap} className="h-20 w-20 shrink-0" />
          <div>
            <h3 className="text-balance text-xl font-bold sm:text-2xl">
              Bachelor of Technology in Computer Science Engineering
            </h3>
            <a
              className="font-semibold text-primary dark:text-bk-purple-300"
              href="https://crescent.education/"
              target="_blank"
            >
              B.S. Abdur Rahman Crescent Institute of Science &amp; Technology
            </a>
            <p className="mt-1 font-medium opacity-70">
              2019 - 2023 | Vandalur, Chennai
            </p>
          </div>
        </article>
      </Tilt>
    </Reveal>
  </>
);

export default Education;
