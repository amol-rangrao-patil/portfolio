import { useEffect, useState } from "react";
import { getApps, initializeApp } from "firebase/app";
import { collection, getFirestore, onSnapshot } from "firebase/firestore";
const config={apiKey:import.meta.env.VITE_FIREBASE_API_KEY||"AIzaSyChpW1VIvp1_UrIu7qlcRLB8knw0fubfkU",authDomain:import.meta.env.VITE_FIREBASE_AUTH_DOMAIN||"gen-lang-client-0733340574.firebaseapp.com",projectId:import.meta.env.VITE_FIREBASE_PROJECT_ID||"gen-lang-client-0733340574",storageBucket:import.meta.env.VITE_FIREBASE_STORAGE_BUCKET||"gen-lang-client-0733340574.firebasestorage.app",messagingSenderId:import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID||"213795814227",appId:import.meta.env.VITE_FIREBASE_APP_ID||"1:213795814227:web:dfb40389f888e8c833bfa6"};
const app=Object.values(config).every(Boolean)?(getApps().length?getApps()[0]:initializeApp(config)):null;
const db=app?getFirestore(app):null;
type Entry={id:string;title:string;section:string;body:string};
export function ManagedContent(){const [items,setItems]=useState<Entry[]>([]);
useEffect(()=>{if(!db)return;return onSnapshot(collection(db,"portfolioContent"),snap=>setItems(snap.docs.map(x=>({id:x.id,...(x.data() as Omit<Entry,"id">)}))));},[]);
if(!items.length)return null;
return <section className="managed-content panel dashboard-section reveal-on-scroll"><div className="section-heading"><div><div className="section-kicker">LATEST UPDATES</div><h2>More from <span>my portfolio.</span></h2></div><span className="section-count">{items.length} updates</span></div><div className="managed-content-grid">{items.map(x=><article className="managed-content-card" key={x.id}><span>{x.section}</span><h3>{x.title}</h3><p>{x.body}</p></article>)}</div></section>;
}