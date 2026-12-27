import { useEffect, useState } from "react";
import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, type User } from "firebase/auth";
import { addDoc, collection, deleteDoc, doc, getFirestore, onSnapshot, serverTimestamp, updateDoc } from "firebase/firestore";
const OWNER = "amolemail10@gmail.com";
const config = { apiKey: import.meta.env.VITE_FIREBASE_API_KEY, authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN, projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID, storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET, messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID, appId: import.meta.env.VITE_FIREBASE_APP_ID };
const ready = Object.values(config).every(Boolean);
const app = ready ? (getApps().length ? getApps()[0] : initializeApp(config)) : null;
const auth = app ? getAuth(app) : null;
const db = app ? getFirestore(app) : null;
type Item = { id: string; title: string; section: string; body: string };
const blank = { title: "", section: "About", body: "" };
export function AdminPortal({ onClose }: { onClose: () => void }) {
 const [user,setUser]=useState<User|null>(null),[checked,setChecked]=useState(false),[items,setItems]=useState<Item[]>([]),[draft,setDraft]=useState(blank),[editing,setEditing]=useState<string|null>(null),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 useEffect(()=>{if(!auth){setChecked(true);return;}return onAuthStateChanged(auth,async next=>{if(next&&(next.email!==OWNER||!next.emailVerified)){await signOut(auth);setUser(null);setError("Access denied. Use the verified owner Google account.");}else setUser(next);setChecked(true);});},[]);
 useEffect(()=>{if(!db||!user)return;return onSnapshot(collection(db,"portfolioContent"),snap=>setItems(snap.docs.map(x=>({id:x.id,...(x.data() as Omit<Item,"id">)}))),e=>setError(e.message));},[user]);
 const login=async()=>{if(!auth)return;setBusy(true);setError("");try{const r=await signInWithPopup(auth,new GoogleAuthProvider());if(r.user.email!==OWNER||!r.user.emailVerified){await signOut(auth);setError("Access denied. This is not the authorised owner account.");}}catch(e){setError(e instanceof Error?e.message:"Google sign-in failed.");}finally{setBusy(false);}};
 const save=async()=>{if(!db||!draft.title.trim()||!draft.body.trim())return;setBusy(true);try{const data={...draft,updatedAt:serverTimestamp()};if(editing)await updateDoc(doc(db,"portfolioContent",editing),data);else await addDoc(collection(db,"portfolioContent"),{...data,createdAt:serverTimestamp()});setDraft(blank);setEditing(null);}catch(e){setError(e instanceof Error?e.message:"Could not save.");}finally{setBusy(false);}};
 const close=()=>{if(auth&&user)void signOut(auth);onClose();};
 return <div className="admin-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)close();}}><section className="admin-dialog" role="dialog" aria-modal="true" aria-labelledby="admin-title"><button className="admin-close" onClick={close} aria-label="Close">×</button><span className="admin-kicker">OWNER ACCESS</span><h2 id="admin-title">Portfolio Admin</h2>
 {!ready&&<p className="admin-warning">Add VITE_FIREBASE_* environment variables in Vercel before sign-in.</p>}
 {!checked?<p>Checking sign-in…</p>:!user?<><p>Sign in with the authorised Google account.</p><button className="admin-primary" disabled={!ready||busy} onClick={login}>{busy?"Please wait…":"Continue with Google"}</button></>:<>
 <p className="admin-signed">Signed in: <strong>{user.email}</strong></p><h3>Content manager</h3>
 <input className="admin-field" placeholder="Content title" value={draft.title} onChange={e=>setDraft({...draft,title:e.target.value})}/>
 <select className="admin-field" value={draft.section} onChange={e=>setDraft({...draft,section:e.target.value})}>{["About","Projects","Skills","Experience","Education","Achievements","Other"].map(x=><option key={x}>{x}</option>)}</select>
 <textarea className="admin-field" rows={4} placeholder="Content details" value={draft.body} onChange={e=>setDraft({...draft,body:e.target.value})}/>
 <div className="admin-actions"><button className="admin-primary" disabled={busy||!draft.title.trim()||!draft.body.trim()} onClick={save}>{editing?"Update":"Add content"}</button>{editing&&<button className="admin-secondary" onClick={()=>{setEditing(null);setDraft(blank);}}>Cancel</button>}</div>
 <div className="admin-items">{items.map(x=><article className="admin-item" key={x.id}><div><strong>{x.title}</strong><small>{x.section}</small><p>{x.body}</p></div><div className="admin-actions"><button className="admin-secondary" onClick={()=>{setEditing(x.id);setDraft({title:x.title,section:x.section,body:x.body});}}>Edit</button><button className="admin-delete" onClick={async()=>{if(db&&confirm("Delete this item?"))await deleteDoc(doc(db,"portfolioContent",x.id));}}>Delete</button></div></article>)}</div>
 <button className="admin-secondary" onClick={()=>void signOut(auth!)}>Sign out</button></>}
 {error&&<p className="admin-error" role="alert">{error}</p>}<p className="admin-note">Saved content is stored in Firestore. Public portfolio sections are not yet wired to display these records.</p>
 </section></div>;
}