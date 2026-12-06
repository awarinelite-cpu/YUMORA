import {
  createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider,
  sendPasswordResetEmail, signOut, updateProfile
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '$lib/firebase';
import type { Role } from '$lib/types';

export const homeFor = (r: Role) => ({ customer: '/home', vendor: '/vendor', rider: '/rider', admin: '/admin' })[r];

/** Turns Firebase error codes into friendly messages. */
export function friendly(e: unknown): string {
  const code = (e as { code?: string })?.code ?? '';
  const m: Record<string, string> = {
    'auth/invalid-credential': 'That email or password doesn’t look right.',
    'auth/user-not-found': 'We couldn’t find an account with that email.',
    'auth/wrong-password': 'That email or password doesn’t look right.',
    'auth/email-already-in-use': 'An account with this email already exists. Try logging in.',
    'auth/weak-password': 'Please choose a password with at least 6 characters.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/popup-closed-by-user': 'Google sign-in was cancelled.',
    'auth/network-request-failed': 'No internet connection. Please try again.',
    'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.'
  };
  return m[code] ?? 'Something went wrong. Please try again.';
}

async function roleOf(uid: string): Promise<Role> {
  const s = await getDoc(doc(db, 'users', uid));
  return (s.data()?.role as Role) ?? 'customer';
}

export async function register(name: string, email: string, phone: string, password: string): Promise<Role> {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(user, { displayName: name });
  await setDoc(doc(db, 'users', user.uid), { uid: user.uid, name, email, phone, role: 'customer', createdAt: serverTimestamp() });
  return 'customer';
}

export async function login(email: string, password: string): Promise<Role> {
  const { user } = await signInWithEmailAndPassword(auth, email, password);
  return roleOf(user.uid);
}

export async function loginWithGoogle(): Promise<Role> {
  const { user } = await signInWithPopup(auth, new GoogleAuthProvider());
  const ref = doc(db, 'users', user.uid);
  if (!(await getDoc(ref)).exists()) {
    await setDoc(ref, { uid: user.uid, name: user.displayName ?? '', email: user.email ?? '', phone: '', role: 'customer', createdAt: serverTimestamp() });
  }
  return roleOf(user.uid);
}

export const resetPassword = (email: string) => sendPasswordResetEmail(auth, email);
export const logout = () => signOut(auth);
