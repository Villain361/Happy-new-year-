import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { config } from '../config';
import { celebrate } from '../components/Fireworks/Fireworks';

const Typed = ({ text }: { text: string }) => {
  const [n, setN] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches ? text.length : 0);
  useEffect(() => {
    const id = setInterval(() => setN(v => Math.min(v + 1, text.length)), 40);
    return () => clearInterval(id);
  }, [text]);
  return <><span aria-hidden="true">{text.slice(0, n)}</span><span className="sr-only">{text}</span></>;
};

const LetterPage = () => {
  const [step, setStep] = useState(-1);
  const last = step === config.messages.length;
  const next = () => {
    if (step + 1 === config.messages.length) celebrate();
    setStep(last ? 0 : step + 1);
  };
  return (
    <main className="letter-page">
      {step < 0 ? (
        <button className="envelope" onClick={next} aria-label={`Open the letter for ${config.name}`}>
          <span className="flap" /><span className="seal">♥</span><span className="to">For {config.name}</span>
        </button>
      ) : (
        <motion.article key={step} className={`paper ${last ? 'confession' : ''}`} initial={{ opacity: 0, y: 60, rotateX: -25 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 0.7 }}>
          {last ? <h1>{config.confession}</h1> : <p><Typed text={config.messages[step]} /></p>}
          {last && config.from && <p>— {config.from}</p>}
          <button className="gold-btn" onClick={next}>{last ? 'Read it again' : step === config.messages.length - 1 ? 'One more thing' : 'Next page'}</button>
        </motion.article>
      )}
    </main>
  );
};
export default LetterPage;
