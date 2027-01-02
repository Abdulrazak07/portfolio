import { motion, useReducedMotion, useSpring } from "framer-motion";
import React from "react";

type Props = {
  children: React.ReactNode;
  maxDegrees?: number;
};

const spring = { stiffness: 200, damping: 20 };

// Lifts a card and leans it towards the mouse. Cards stay still on touch
// screens and for people who ask their device for less motion.
const Tilt = ({ children, maxDegrees = 2 }: Props) => {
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

  return (
    <div
      className="h-full"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <motion.div
        className="h-full"
        style={{ rotateX, rotateY, y, transformPerspective: 1000 }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default Tilt;
