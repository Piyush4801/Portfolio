import { AnimatePresence, motion } from 'framer-motion';

export const SceneTransition = ({ sceneKey, children, reducedMotion = false }) => (
  <AnimatePresence mode="sync" initial={false}>
    <motion.div
      key={sceneKey}
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
      transition={{
        duration: reducedMotion ? 0.15 : 0.75,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="pointer-events-none fixed inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {children}
    </motion.div>
  </AnimatePresence>
);
