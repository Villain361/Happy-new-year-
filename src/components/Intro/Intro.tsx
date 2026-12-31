import { motion } from 'framer-motion';
import { config } from '../../config';

const Intro = ({ onEnter }: { onEnter: () => void }) => (
  <motion.div className="intro" exit={{ opacity: 0, scale: 1.08 }} transition={{ duration: 0.8 }}>
    <motion.h1 initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.8 }}>2027</motion.h1>
    <p>A little something for {config.name}</p>
    <button className="gold-btn" onClick={onEnter}>Open your surprise</button>
  </motion.div>
);
export default Intro;
