
import { collection, doc, setDoc, getDoc,  updateDoc, deleteDoc, query, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/config";

// Firestore Collection Reference
export const tasksRef = db ? collection(db, "tasks") : null;
export const usersRef = db ? collection(db, "users") : null;
export const projectsRef = db ? collection(db, "projects") : null;

// --- TASKS API ---
export const createTask = async (taskData) => {
  if (!db) return console.warn("Firebase not connected");
  const newTaskRef = doc(tasksRef);
  await setDoc(newTaskRef, {
    ...taskData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });
  return newTaskRef.id;
};

export const updateTask = async (taskId, updates) => {
  if (!db) return;
  const taskDoc = doc(db, "tasks", taskId);
  await updateDoc(taskDoc, { ...updates, updatedAt: new Date().toISOString() });
};

export const deleteTask = async (taskId) => {
  if (!db) return;
  const taskDoc = doc(db, "tasks", taskId);
  await deleteDoc(taskDoc);
};

export const subscribeToTasks = (callback) => {
  if (!db) return () => {}; // return empty unsubscribe
  const q = query(tasksRef, orderBy("createdAt", "desc"));
  return onSnapshot(q, (snapshot) => {
    const tasks = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(tasks);
  });
};

// --- USERS API ---
export const saveUserProfile = async (userId, userData) => {
  if (!db) return;
  await setDoc(doc(db, "users", userId), {
    ...userData,
    updatedAt: new Date().toISOString()
  }, { merge: true });
};

export const getUserProfile = async (userId) => {
  if (!db) return null;
  const userSnap = await getDoc(doc(db, "users", userId));
  return userSnap.exists() ? userSnap.data() : null;
}; 
