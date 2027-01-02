import { motion } from "framer-motion";
import Image, { StaticImageData } from "next/image";

// Razak's photo in a purple frame that floats gently up and down.
const FramedPhoto = ({ photo }: { photo: StaticImageData }) => (
  <motion.div
    animate={{ y: [0, -12, 0] }}
    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
  >
    <div className="relative rounded-2xl p-4 sm:p-8 border-2 border-primary bg-background">
      <div className="absolute top-0 -right-3 -z-10 w-[102%] h-[103%] rounded-[2rem] bg-primary" />
      <Image
        src={photo}
        alt="Abdul Razak"
        className="mx-auto rounded-2xl dark:brightness-75"
        priority
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
    </div>
  </motion.div>
);

export default FramedPhoto;
