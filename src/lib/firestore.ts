// Naming exactly what the guestbook uses keeps the rest of Firebase out of the download.
export { initializeApp } from 'firebase/app';
export {
  addDoc,
  collection,
  getFirestore,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore';
