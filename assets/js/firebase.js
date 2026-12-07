import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-database.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { firebaseConfig } from "./firebase-config.js";

const configured = Boolean(firebaseConfig.apiKey && firebaseConfig.appId);
export const firebaseReady = configured;

let app = null;
export let database = null;
export let auth = null;

if (configured) {
  app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  database = getDatabase(app);
  auth = getAuth(app);
}

export { app };