import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAssbKeQvoAW1xr7SPAlJizDKnj692GmFE",
  authDomain: "nihongo-journey-66158.firebaseapp.com",
  projectId: "nihongo-journey-66158",
  storageBucket: "nihongo-journey-66158.appspot.com",
  messagingSenderId: "787540844625",
  appId: "1:787540844625:web:97cb41729bd6dcb0d21870",
  measurementId: "G-013SPQFEVP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider, signInWithPopup };