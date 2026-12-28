import { useCallback, useMemo, useState } from 'react';
import Defs from './art/Defs';
import AutoScroll from './components/AutoScroll';
import Dust from './components/Dust';
import Lightbox, { type Photo } from './components/Lightbox';
import Music from './components/Music';
import { useTour } from './hooks/useTour';
import Celebrations from './sections/Celebrations';
import Countdown from './sections/Countdown';
import Footer from './sections/Footer';
import Games from './sections/Games';
import Guestbook from './sections/Guestbook';
import Opening from './sections/Opening';
import PreWeddingGallery from './sections/PreWeddingGallery';
import Story from './sections/Story';

export default function App() {
  const [photo, setPhoto] = useState<Photo | null>(null);
  const closePhoto = useCallback(() => setPhoto(null), []);
  const { state, start, pause } = useTour();
  // The long part of the page never depends on what the auto scroll or the photo viewer is doing.
  const story = useMemo(
    () => (
      <main>
        <Countdown />
        <Celebrations />
        <Story openPhoto={setPhoto} />
        <PreWeddingGallery openPhoto={setPhoto} />
        <Guestbook />
        <Games />
      </main>
    ),
    [],
  );
  return (
    <>
      <Defs />
      <Opening onOpen={start} />
      {story}
      <Footer />
      <Dust />
      <Music />
      <AutoScroll state={state} onPause={pause} onContinue={() => start(false)} />
      <Lightbox photo={photo} onClose={closePhoto} />
    </>
  );
}
