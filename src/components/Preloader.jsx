import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

export function Preloader() {
  return (
    <motion.div
      className="preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="preloader-inner">
        <motion.div
          className="preloader-crest"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="gradient-text">{PROFILE.initials}</span>
        </motion.div>
        <div className="preloader-bar">
          <motion.div
            className="preloader-bar-fill"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <motion.span
          className="preloader-label"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
        >
          Vankela Keerthi • Portfolio
        </motion.span>
      </div>
    </motion.div>
  );
}
