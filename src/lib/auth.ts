import { useEffect, useState } from "react";
import type { User } from "firebase/auth";
import { authReady, firebaseConfig } from "../data/firebase";

export type Account = { name: string; email: string; verified: boolean };

// Firebase-ийг зөвхөн тохируулсан үед татна.
let loading: ReturnType<typeof start> | null = null;
async function start() {
  const [{ initializeApp }, sdk] = await Promise.all([import("firebase/app"), import("firebase/auth")]);
  const auth = sdk.getAuth(initializeApp(firebaseConfig));
  auth.languageCode = "mn";
  return { sdk, auth };
}
function load() {
  loading ??= start().catch(error => { loading = null; throw error; });
  return loading;
}

const toAccount = (user: User | null): Account | null => user && { name: user.displayName || user.email?.split("@")[0] || "Хэрэглэгч", email: user.email ?? "", verified: user.emailVerified };

export function useAccount() {
  const [account, setAccount] = useState<Account | null>(null);
  useEffect(() => {
    if (!authReady) return;
    let active = true;
    let stop = () => {};
    load().then(({ sdk, auth }) => { if (active) stop = sdk.onIdTokenChanged(auth, user => setAccount(toAccount(user))); }).catch(() => { /* сүлжээгүй */ });
    return () => { active = false; stop(); };
  }, []);
  return account;
}

export async function signIn(email: string, password: string) {
  const { sdk, auth } = await load();
  await sdk.signInWithEmailAndPassword(auth, email, password);
}
export async function signUp(name: string, email: string, password: string) {
  const { sdk, auth } = await load();
  const { user } = await sdk.createUserWithEmailAndPassword(auth, email, password);
  // Бүртгэл аль хэдийн үүссэн тул эдгээр алхам бүтэлгүйтсэн ч бүртгэлийг алдаатай гэж үзэхгүй.
  await sdk.updateProfile(user, { displayName: name }).then(() => user.getIdToken(true)).catch(() => {});
  await sdk.sendEmailVerification(user).catch(() => {});
}
export async function signInWithGoogle() {
  const { sdk, auth } = await load();
  await sdk.signInWithPopup(auth, new sdk.GoogleAuthProvider());
}
export async function resetPassword(email: string) {
  const { sdk, auth } = await load();
  await sdk.sendPasswordResetEmail(auth, email);
}
export async function signOut() {
  const { sdk, auth } = await load();
  await sdk.signOut(auth);
}
export async function deleteAccount() {
  const { sdk, auth } = await load();
  if (auth.currentUser) await sdk.deleteUser(auth.currentUser);
}

const messages: Record<string, string> = {
  "auth/invalid-credential": "Имэйл эсвэл нууц үг буруу байна.",
  "auth/user-not-found": "Имэйл эсвэл нууц үг буруу байна.",
  "auth/wrong-password": "Имэйл эсвэл нууц үг буруу байна.",
  "auth/user-disabled": "Энэ бүртгэлийг түр хаасан байна.",
  "auth/email-already-in-use": "Энэ имэйл бүртгэлтэй байна. Нэвтрэх хэсгээр орно уу.",
  "auth/invalid-email": "Имэйл хаягаа зөв бичнэ үү.",
  "auth/weak-password": "Нууц үг хэт амархан байна. Илүү урт нууц үг сонгоорой.",
  "auth/password-does-not-meet-requirements": "Нууц үг шаардлага хангахгүй байна. Илүү урт нууц үг сонгоорой.",
  "auth/too-many-requests": "Олон удаа оролдлоо. Түр хүлээгээд дахин оролдоорой.",
  "auth/network-request-failed": "Интернэт холболтоо шалгаад дахин оролдоорой.",
  "auth/popup-blocked": "Хөтөч цонхыг хаасан байна. Цонх нээхийг зөвшөөрөөд дахин оролдоорой.",
  "auth/requires-recent-login": "Аюулгүй байдлын үүднээс гараад дахин нэвтэрч, дараа нь устгана уу.",
  "auth/unauthorized-domain": "Энэ сайтын хаягийг Firebase-д зөвшөөрөөгүй байна.",
  "auth/operation-not-allowed": "Энэ нэвтрэх аргыг Firebase-д асаагаагүй байна.",
};
export function authMessage(error: unknown) {
  const code = typeof error === "object" && error && "code" in error ? String(error.code) : "";
  if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") return "";
  return messages[code] ?? "Алдаа гарлаа. Түр хүлээгээд дахин оролдоорой.";
}
