/**
 * Firestore helper functions for the Proposal Website
 * Handles reading/writing responses, settings, and content
 */
import {
  collection,
  doc,
  getDoc,
  setDoc,
  addDoc,
  onSnapshot,
  serverTimestamp,
  Timestamp,
  getDocs,
  query,
  orderBy,
  deleteDoc,
} from 'firebase/firestore';
import { db } from './firebase';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface SiteResponse {
  id?: string;
  choice: 'YES' | 'NO' | 'BEST_FRIEND_DATE' | 'CHILL';
  message: string;
  timestamp: Timestamp | null;
  device: string;
  noCount: number; // how many times "no" was clicked
}

export interface SiteSettings {
  heroTitle: string;
  heroSubtitle: string;
  proposalQuestion: string;
  shayari1: string;
  shayari2: string;
  shayari3: string;
  photos: { url: string; caption: string }[];
  musicUrl: string;        // YouTube embed URL or audio URL
  musicType: 'youtube' | 'audio'; // type of music
  enableHeartRain: boolean;
  enableConfetti: boolean;
  enableMusic: boolean;
  enableSparkles: boolean;
  yesMessage: string;
  noMessage1: string;
  noMessage2: string;
  bestFriendMessage: string;
}

// ─── Default Settings ─────────────────────────────────────────────────────────

export const DEFAULT_SETTINGS: SiteSettings = {
  heroTitle: 'To My Dearest Pari... 💕',
  heroSubtitle: "There's something I've been wanting to tell you for a long time...",
  proposalQuestion: 'Will you go on a date with me? 💕',
  shayari1: 'Dosti meri, tum meri jaan ho,\nTum bin mera koi nahi...\nHar khushi mein chahta hoon tumhe,\nHar gham mein chahiye bas tum.',
  shayari2: 'You walked into my life like sunshine after rain,\nAnd I never want you to leave.\nYou are my favorite hello,\nAnd my hardest goodbye.',
  shayari3: 'Kuch rishte alfaazon mein nahi hote,\nKuch rishte dil ki gehraion mein hote hain...\nTum meri woh dost ho, jo mujhe samjhe,\nJab mujhe khud ki samajh nahi thi.',
  photos: [
    { url: '/photos/photo3.jpg', caption: 'It all started from here1 🌸' },
    { url: '/photos/photo2.jpg', caption: 'Matching energy, always 🖤' },
    { url: '/photos/photo1.jpg', caption: 'Hats off to us! 🎩💕' },
  ],
  musicUrl: 'https://www.youtube.com/embed/450p7goxZqg?autoplay=1&loop=1&playlist=450p7goxZqg',
  musicType: 'youtube',
  enableHeartRain: true,
  enableConfetti: true,
  enableMusic: true,
  enableSparkles: true,
  yesMessage: 'You just made me the happiest person! Get ready for the best date ever. ❤️',
  noMessage1: "Don't worry, I will always remain your best friend! But wait... 💕\n\nHow about just a Best Friend Date or a fun day out?",
  noMessage2: "Koi baat nhi! Kal milke maje karenge! 😄\n\n(No worries! We'll meet tomorrow and have fun!)",
  bestFriendMessage: "Yay! Best Friend Date it is! 🎉\n\nGet ready for the most fun day of our lives!",
};

// ─── Settings Functions ───────────────────────────────────────────────────────

const SETTINGS_DOC = 'site/settings';

export async function getSettings(): Promise<SiteSettings> {
  console.log('Fetching settings from Firestore...');
  try {
    const docRef = doc(db, SETTINGS_DOC);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      console.log('Settings found in Firestore!');
      return { ...DEFAULT_SETTINGS, ...snap.data() } as SiteSettings;
    }
    console.log('No settings doc found, using defaults.');
    return DEFAULT_SETTINGS;
  } catch (e) {
    console.error('Error fetching settings:', e);
    return DEFAULT_SETTINGS;
  }
}

export async function saveSettings(settings: Partial<SiteSettings>): Promise<void> {
  console.log('Saving settings to Firestore:', settings);
  const docRef = doc(db, SETTINGS_DOC);
  await setDoc(docRef, settings, { merge: true });
  console.log('Settings saved!');
}

export function subscribeToSettings(callback: (s: SiteSettings) => void) {
  const docRef = doc(db, SETTINGS_DOC);
  return onSnapshot(docRef, (snap) => {
    if (snap.exists()) {
      callback({ ...DEFAULT_SETTINGS, ...snap.data() } as SiteSettings);
    } else {
      callback(DEFAULT_SETTINGS);
    }
  });
}

// ─── Response Functions ───────────────────────────────────────────────────────

export async function saveResponse(response: Omit<SiteResponse, 'id'>): Promise<void> {
  console.log('Attempting to save response to Firestore collection: responses', response);
  try {
    const responsesRef = collection(db, 'responses');
    const docRef = await addDoc(responsesRef, {
      ...response,
      timestamp: serverTimestamp(),
    });
    console.log('Response saved successfully with ID:', docRef.id);
  } catch (error) {
    console.error('CRITICAL ERROR saving response to Firestore:', error);
    throw error;
  }
}

export async function getResponses(): Promise<SiteResponse[]> {
  const responsesRef = collection(db, 'responses');
  const q = query(responsesRef, orderBy('timestamp', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as SiteResponse));
}

export async function deleteResponse(id: string): Promise<void> {
  await deleteDoc(doc(db, 'responses', id));
}

export function subscribeToResponses(
  callback: (responses: SiteResponse[]) => void,
  onError?: (err: Error) => void
) {
  const responsesRef = collection(db, 'responses');
  const q = query(responsesRef, orderBy('timestamp', 'desc'));
  return onSnapshot(
    q,
    (snap) => {
      const responses = snap.docs.map((d) => ({ id: d.id, ...d.data() } as SiteResponse));
      callback(responses);
    },
    (err) => onError?.(err)
  );
}
