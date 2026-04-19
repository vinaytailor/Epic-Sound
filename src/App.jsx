import useSmoothScroll from './hooks/useSmoothScroll';
import FrameScroll from './components/FrameScroll';
import LandingPage from './components/LandingPage';
import Navbar from './components/Navbar';
import './App.css';

function App() {
  useSmoothScroll();

  return (
    <main className="bg-black relative">
      <Navbar />
      <div className="relative z-20">
        <FrameScroll />
      </div>
      <div className="relative z-10">
        <LandingPage />
      </div>
    </main>
  );
}

export default App;
