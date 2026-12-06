import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '$lib/firebase';
import type { AppUser } from '$lib/types';

export const session = $state<{ user: AppUser | null; ready: boolean }>({ user: null, ready: false });

/** Starts listening to Firebase Auth and loads the user's role from users/{uid}. Returns the unsubscribe function. */
export function initSession() {
  return onAuthStateChanged(auth, async (u) => {
    if (!u) { session.user = null; session.ready = true; return; }
    const snap = await getDoc(doc(db, 'users', u.uid));
    session.user = snap.exists()
      ? (snap.data() as AppUser)
      : { uid: u.uid, name: u.displayName ?? '', email: u.email ?? '', phone: '', role: 'customer' };
    session.ready = true;
  });
}
