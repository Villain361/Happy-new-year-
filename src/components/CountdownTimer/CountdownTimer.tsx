import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { config } from '../../config';
import { celebrate } from '../Fireworks/Fireworks';
import './CountdownTimer.css';

const target = new Date(config.target).getTime();
const left = () => Math.max(0, Math.ceil((target - Date.now()) / 1000));

const CountdownTimer = () => {
  const [s, setS] = useState(left);
  useEffect(() => {
    const id = setInterval(() => setS(left()), 250);
    return () => clearInterval(id);
  }, []);
  const done = s === 0;
  useEffect(() => { if (done) celebrate(); }, [done]);

  if (done) return <div className="countdown-timer"><h1>Happy New Year, {config.name}</h1></div>;
  const units = [['Days', Math.floor(s / 86400)], ['Hours', Math.floor(s / 3600) % 24], ['Minutes', Math.floor(s / 60) % 60], ['Seconds', s % 60]] as const;
  return (
    <div className="countdown-timer">
      <h1>{config.name}, 2027 is almost here</h1>
      <div className="countdown">
        {units.map(([label, value]) => (
          <div className="countdown-item" key={label}>
            <motion.div className="value" key={value} initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{String(value).padStart(2, '0')}</motion.div>
            <div className="label">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default CountdownTimer;
