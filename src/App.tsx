import { useEffect, useRef, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import CountdownPage from './pages/CountdownPage';
import GiftScenePage from './pages/GiftScenePage';
import LetterPage from './pages/LetterPage';
import Navigation from './components/Navigation/Navigation';
import Fireworks from './components/Fireworks/Fireworks';
import Intro from './components/Intro/Intro';
import sound from './assets/audio/Tieng-phao-hoa-no-tren-bau-troi-www_tiengdong_com.mp3';
import './App.css';

function App() {
  const basePath = import.meta.env.BASE_URL || '/';
  const [entered, setEntered] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const audio = useRef<HTMLAudioElement>(null);

  useEffect(() => { if (audio.current) audio.current.volume = volume; }, [volume]);

  const play = () => audio.current?.play().catch(() => setPlaying(false));
  const enter = () => { setEntered(true); play(); };

  return (
    <MotionConfig reducedMotion="user">
      <div className="app">
        <Router basename={basePath}>
          <Navigation />
          <Routes>
            <Route path="/" element={<CountdownPage />} />
            <Route path="/letter" element={<LetterPage />} />
            <Route path="/gift" element={<GiftScenePage />} />
          </Routes>
        </Router>
        <Fireworks />
        <audio ref={audio} src={sound} loop onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
        <div className="sound">
          <button onClick={() => (playing ? audio.current?.pause() : play())}>{playing ? 'Pause sound' : 'Play sound'}</button>
          <input type="range" min="0" max="1" step="0.05" value={volume} aria-label="Volume" onChange={e => setVolume(Number(e.target.value))} />
        </div>
        <AnimatePresence>{!entered && <Intro onEnter={enter} />}</AnimatePresence>
      </div>
    </MotionConfig>
  );
}
export default App;
