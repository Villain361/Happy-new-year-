import CountdownTimer from '../components/CountdownTimer/CountdownTimer';
import { celebrate } from '../components/Fireworks/Fireworks';
import fireworksVideo from '../assets/video/fireworks.mp4';
import './CountdownPage.css';

const CountdownPage = () => (
  <main className="countdown-page">
    <video className="countdown-video" src={fireworksVideo} autoPlay loop muted playsInline />
    <div className="countdown-container">
      <CountdownTimer />
      <button className="gold-btn" onClick={celebrate}>Light the sky</button>
    </div>
  </main>
);
export default CountdownPage;
