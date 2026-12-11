import {initializeApp} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import {getAuth,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut,onAuthStateChanged,updateProfile} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
import {getDatabase,ref,get,set,onValue} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-database.js";

const firebaseConfig={
 apiKey:"AIzaSyAXm3FI1BBaisladekALcJXcm5AUQn9DhY",
 authDomain:"flowmoney-3f2aa.firebaseapp.com",
 databaseURL:"https://flowmoney-3f2aa-default-rtdb.firebaseio.com",
 projectId:"flowmoney-3f2aa",
 storageBucket:"flowmoney-3f2aa.firebasestorage.app",
 messagingSenderId:"373025777463",
 appId:"1:373025777463:web:81e44350cd9124e658dcb2",
 measurementId:"G-DL37MY3QDE"
};
const app=initializeApp(firebaseConfig);
export const initFirebase=()=>({auth:getAuth(app),db:getDatabase(app)});
export const signIn=(auth,email,password)=>signInWithEmailAndPassword(auth,email,password);
export const signUp=async(auth,email,password,displayName)=>{const credential=await createUserWithEmailAndPassword(auth,email,password);if(displayName)await updateProfile(credential.user,{displayName});return credential};
export const signOutUser=auth=>signOut(auth);
export const watchAuth=(auth,callback)=>onAuthStateChanged(auth,callback);
const workspaceRef=(db,uid)=>ref(db,`users/${uid}/workspace`);
export async function readWorkspace(db,uid){const snapshot=await get(workspaceRef(db,uid));return snapshot.exists()?snapshot.val():null}
export function writeWorkspace(db,uid,value){return set(workspaceRef(db,uid),value)}
export function watchWorkspace(db,uid,callback){return onValue(workspaceRef(db,uid),snapshot=>callback(snapshot.exists()?snapshot.val():null))}

const catalogRef=db=>ref(db,"catalog");
const prioritiesRef=db=>ref(db,"priorities");
export async function readCatalog(db){const s=await get(catalogRef(db));return s.exists()?s.val():null}
export async function readPriorities(db){const s=await get(prioritiesRef(db));return s.exists()?s.val():null}
export function writeCatalog(db,value){return set(catalogRef(db),value)}
export function writePriorities(db,value){return set(prioritiesRef(db),value)}
export function watchCatalog(db,callback){return onValue(catalogRef(db),snapshot=>callback(snapshot.exists()?snapshot.val():null))}
export function watchPriorities(db,callback){return onValue(prioritiesRef(db),snapshot=>callback(snapshot.exists()?snapshot.val():null))}
