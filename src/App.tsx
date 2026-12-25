import { useCallback, useState } from 'react';
import Defs from './art/Defs';
import Dust from './components/Dust';
import Lightbox, { type Photo } from './components/Lightbox';
import Music from './components/Music';
import Celebrations from './sections/Celebrations';
import Countdown from './sections/Countdown';
import Footer from './sections/Footer';
import Games from './sections/Games';
import Guestbook from './sections/Guestbook';
import Hero from './sections/Hero';
import Opening from './sections/Opening';
import Story from './sections/Story';

export default function App() {
  const [arrived, setArrived] = useState(false);
  const [photo, setPhoto] = useState<Photo | null>(null);
  const arrive = useCallback(() => setArrived(true), []);
  const closePhoto = useCallback(() => setPhoto(null), []);
  return (
    <>
      <Defs />
      {/* The invitation waits, already in place, underneath the opening scene. */}
      <div className="prologue">
        <Opening onArrive={arrive} />
        <Hero arrived={arrived} />
        <div className="prologue-travel" />
      </div>
      <main>
        <Countdown />
        <Celebrations />
        <Story openPhoto={setPhoto} />
        <Guestbook openPhoto={setPhoto} />
        <Games />
      </main>
      <Footer />
      <Dust />
      <Music />
      <Lightbox photo={photo} onClose={closePhoto} />
    </>
  );
}
