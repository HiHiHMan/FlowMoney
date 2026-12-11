import {initializeApp} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import {getAuth,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut,onAuthStateChanged,updateProfile,setPersistence,browserLocalPersistence} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
import {getDatabase,ref,get,update,onValue} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-database.js";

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
export const initFirebase=async()=>{const auth=getAuth(app);await setPersistence(auth,browserLocalPersistence);return {auth,db:getDatabase(app)}};
export const signIn=(auth,email,password)=>signInWithEmailAndPassword(auth,email,password);
export const signUp=async(auth,email,password,displayName)=>{const credential=await createUserWithEmailAndPassword(auth,email,password);if(displayName)await updateProfile(credential.user,{displayName});return credential};
export const signOutUser=auth=>signOut(auth);
export const watchAuth=(auth,callback)=>onAuthStateChanged(auth,callback);
const rootRef=db=>ref(db);
export async function readRootData(db){const snapshot=await get(rootRef(db));return snapshot.exists()?snapshot.val():null}
export function writeRootData(db,value){return update(rootRef(db),value)}
export function watchRootData(db,callback,onError){return onValue(rootRef(db),snapshot=>callback(snapshot.exists()?snapshot.val():null),onError)}
export function watchConnection(db,callback,onError){return onValue(ref(db,".info/connected"),snapshot=>callback(snapshot.val()===true),onError)}
