
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";
import { auth } from "../firebase/config";
import { saveUserProfile } from "./db";

export const registerUser = async (email, password, displayName, role = "employee") => {
  if (!auth) throw new Error("Firebase Authentication is not configured yet. Add your config in src/firebase/config.js.");
  
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;
  
  // Update auth profile
  await updateProfile(user, { displayName });
  
  // Create user database document with Role (Admin/Employee)
  await saveUserProfile(user.uid, { 
    email, 
    displayName, 
    role, 
    photoURL: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.uid}` 
  });
  
  return user;
};

export const loginUser = async (email, password) => {
  if (!auth) throw new Error("Firebase Authentication is not configured yet.");
  return signInWithEmailAndPassword(auth, email, password);
};

export const logoutUser = async () => {
  if (!auth) return;
  return signOut(auth);
};
