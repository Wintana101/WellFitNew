import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import firebaseConfig from "./firebaseConfig";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const TOKEN_KEY = "WELLFIT_TOKEN";

// Signup with username
export async function signup(username, email, password) {
  const res = await createUserWithEmailAndPassword(auth, email, password);
  const user = res.user;

  // 🔹 Save username in Firebase Auth
  await updateProfile(user, { displayName: username });

  const token = await user.getIdToken();
  await AsyncStorage.setItem(TOKEN_KEY, token);

  return user;
}

// Login
export async function login(email, password) {
  const res = await signInWithEmailAndPassword(auth, email, password);
  const user = res.user;

  const token = await user.getIdToken();
  await AsyncStorage.setItem(TOKEN_KEY, token);

  return user;
}

// Logout
export async function logout() {
  await signOut(auth);
  await AsyncStorage.removeItem(TOKEN_KEY);
}

// Get saved token
export async function getToken() {
  return AsyncStorage.getItem(TOKEN_KEY);
}

export { auth };

