import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion
} from 'framer-motion';

function ScrollProgress() {

  const { scrollYProgress } = useScroll();

  const reduzirMovimento = useReducedMotion();

  const progressoSuave = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (

    <motion.div
      className="scroll-progress-bar"
      style={{
        scaleX: reduzirMovimento
          ? scrollYProgress
          : progressoSuave
      }}
      aria-hidden="true"
    />

  );

}

export default ScrollProgress;