// Firebase Console → Project settings → Your apps → Web app хэсгээс хуулна.
// Эдгээр утга нууц биш, вэб кодод ил байж болно. Service account түлхүүрийг ХЭЗЭЭ Ч энд бүү тавь.
export const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  appId: "",
};
export const authReady = Boolean(firebaseConfig.apiKey && firebaseConfig.authDomain);
