// Soft purple light that drifts slowly behind the page. Plain gradients moved
// with transforms, so it costs almost nothing to draw.
const Glow = () => (
  <div
    aria-hidden
    className="pointer-events-none fixed inset-0 -z-20 overflow-hidden"
  >
    <div className="absolute -left-[20vmax] -top-[25vmax] h-[65vmax] w-[65vmax] bg-glow opacity-25 dark:opacity-60 motion-safe:animate-drift" />
    <div className="absolute -bottom-[25vmax] -right-[20vmax] h-[65vmax] w-[65vmax] bg-glow opacity-25 dark:opacity-60 motion-safe:animate-drift-reverse" />
  </div>
);

export default Glow;
