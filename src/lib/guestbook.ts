import { firebaseConfig } from '../content';

export interface Wish {
  name: string;
  message: string;
  photo?: string;
}

export interface Guestbook {
  save: (wish: Wish) => Promise<unknown>;
  /** Calls back with the newest wishes, now and on every change. Returns a function that stops it. */
  watch: (count: number, onWishes: (wishes: Wish[], more: boolean) => void, onError: () => void) => () => void;
}

export const isPublic = Object.values(firebaseConfig).some(Boolean);

const KEY = 'ligin-lis.wishes.v1';
const isWish = (wish: unknown): wish is Wish => {
  const { name, message } = (wish ?? {}) as Partial<Wish>;
  return typeof name === 'string' && typeof message === 'string';
};

function localGuestbook(): Guestbook {
  const read = (): Wish[] => {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(saved) ? saved.filter(isWish) : [];
  };
  const changed = new EventTarget();
  return {
    async save(wish) {
      localStorage.setItem(KEY, JSON.stringify([wish, ...read()]));
      changed.dispatchEvent(new Event('change'));
    },
    watch(count, onWishes) {
      const send = () => {
        const wishes = read();
        onWishes(wishes.slice(0, count), wishes.length > count);
      };
      send();
      changed.addEventListener('change', send);
      window.addEventListener('storage', send);
      return () => {
        changed.removeEventListener('change', send);
        window.removeEventListener('storage', send);
      };
    },
  };
}

async function publicGuestbook(): Promise<Guestbook> {
  // Loaded only when a guest nears the guestbook, and only once Firebase is set up.
  const db = await import('./firestore');
  const wishes = db.collection(db.getFirestore(db.initializeApp(firebaseConfig)), 'wishes');
  return {
    save: (wish) => db.addDoc(wishes, { ...wish, createdAt: db.serverTimestamp() }),
    watch: (count, onWishes, onError) =>
      db.onSnapshot(
        db.query(wishes, db.orderBy('createdAt', 'desc'), db.limit(count + 1)),
        ({ docs }) => onWishes(docs.slice(0, count).map((doc) => doc.data()).filter(isWish), docs.length > count),
        onError,
      ),
  };
}

let guestbook: Promise<Guestbook> | undefined;
export const openGuestbook = () => (guestbook ??= isPublic ? publicGuestbook() : Promise.resolve(localGuestbook()));
