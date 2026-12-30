import { useCallback, useMemo, useState } from 'react';
import Defs from './art/Defs';
import AutoScroll from './components/AutoScroll';
import Dust from './components/Dust';
import Lightbox, { type OpenPhoto, type Photo } from './components/Lightbox';
import Music from './components/Music';
import { useTour } from './hooks/useTour';
import Celebrations from './sections/Celebrations';
import Countdown from './sections/Countdown';
import Footer from './sections/Footer';
import Games from './sections/Games';
import Opening from './sections/Opening';
import PreWeddingGallery from './sections/PreWeddingGallery';
import Story from './sections/Story';
import Wishes from './sections/Wishes';

const closed: { photos: Photo[]; at: number } = { photos: [], at: 0 };

export default function App() {
  const [viewer, setViewer] = useState(closed);
  const openPhoto = useCallback<OpenPhoto>((photos, at = 0) => setViewer({ photos, at }), []);
  const closePhoto = useCallback(() => setViewer(closed), []);
  const { state, start, pause } = useTour();
  // The long part of the page never depends on what the auto scroll or the photo viewer is doing.
  const story = useMemo(
    () => (
      <main>
        <Countdown />
        <Celebrations />
        <Story openPhoto={openPhoto} />
        <PreWeddingGallery openPhoto={openPhoto} />
        <Wishes openPhoto={openPhoto} />
        <Games />
      </main>
    ),
    [openPhoto],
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
      <Lightbox {...viewer} onClose={closePhoto} />
    </>
  );
}
