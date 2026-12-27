import { useEffect, useState } from "react";
import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, type User } from "firebase/auth";
import { addDoc, collection, deleteDoc, doc, getFirestore, onSnapshot, serverTimestamp, updateDoc } from "firebase/firestore";

const ADMIN_EMAIL = "amolemail10@gmail.com";
const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};
const ready = Object.values(config).every(Boolean);
const app = ready ? (getApps().length ? getApps()[0] : initializeApp(config)) : null;
const auth = app ? getAuth(app) : null;
const db = app ? getFirestore(app) : null;
type ContentItem = { id: string; title: string; section: string; body: string };
const blank = { title: "", section: "About", body: "" };

export function AdminPortal({ onClose }: { onClose: () => void }) {
  const [user, setUser] = useState<User | null>(null);
  const [checked, setChecked] = useState(false);
  const [items, setItems] = useState<ContentItem[]>([]);
  const [draft, setDraft] = useState(blank);
  const [editing, setEditing] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!auth) { setChecked(true); return; }
    return onAuthStateChanged(auth, async (next) => {
      if (next && (next.email !== ADMIN_EMAIL || !next.emailVerified)) {
        await signOut(auth);
        setUser(null);
        setError("Access denied. Use the verified owner Google account.");
      } else setUser(next);
      setChecked(true);
    });
  }, []);

  useEffect(() => {
    if (!db || !user) return;
    return onSnapshot(collection(db, "portfolioContent"), (snap) => {
      setItems(snap.docs.map((entry) => ({ id: entry.id, ...(entry.data() as Omit<ContentItem, "id">) })));
    }, (reason) => setError(reason.message));
  }, [user]);

  const login = async () => {
    if (!auth) return;
    setBusy(true); setError("");
    try {
      const result = await signInWithPopup(auth, new GoogleAuthProvider());
      if (result.user.email !== ADMIN_EMAIL || !result.user.emailVerified) {
        await signOut(auth);
        setError("Access denied. This account is not the portfolio owner.");
      }
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Google sign-in failed."); }
    finally { setBusy(false); }
  };

  const save = async () => {
    if (!db || !draft.title.trim() || !draft.body.trim()) return;
    setBusy(true); setError("");
    try {
      const data = { ...draft, updatedAt: serverTimestamp() };
      if (editing) await updateDoc(doc(db, "portfolioContent", editing), data);
      else await addDoc(collection(db, "portfolioContent"), { ...data, createdAt: serverTimestamp() });
      setDraft(blank); setEditing(null);
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not save content."); }
    finally { setBusy(false); }
  };

  const close = () => { if (auth && user) void signOut(auth); onClose(); };

  return <div className="admin-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
    <section className="admin-dialog" role="dialog" aria-modal="true" aria-labelledby="admin-heading">
      <button className="admin-close" onClick={close} aria-label="Close admin panel">×</button>
      <span className="admin-kicker">OWNER ACCESS</span><h2 id="admin-heading">Portfolio Admin</h2>
      {!ready && <p className="admin-warning">Add the VITE_FIREBASE_* environment variables in Vercel before enabling sign-in.</p>}
      {!checked ? <p>Checking sign-in…</p> : !user ? <div>
        <p>Private administration for the portfolio owner.</p>
        <button className="admin-primary" disabled={!ready || busy} onClick={login}>{busy ? "Please wait…" : "Continue with Google"}</button>
      </div> : <div>
        <p className="admin-signed">Signed in: <strong>{user.email}</strong></p>
        <h3>Content manager</h3>
        <input className="admin-field" placeholder="Content title" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
        <select className="admin-field" value={draft.section} onChange={(e) => setDraft({ ...draft, section: e.target.value })}>
          {["About","Projects","Skills","Experience","Education","Achievements","Other"].map((s) => <option key={s}>{s}</option>)}
        </select>
        <textarea className="admin-field" rows={4} placeholder="Content details" value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} />
        <div className="admin-actions">
          <button className="admin-primary" disabled={busy || !draft.title.trim() || !draft.body.trim()} onClick={save}>{editing ? "Update" : "Add content"}</button>
          {editing && <button className="admin-secondary" onClick={() => { setEditing(null); setDraft(blank); }}>Cancel</button>}
        </div>
        <div className="admin-items">{items.map((item) => <article className="admin-item" key={item.id}>
          <div><strong>{item.title}</strong><small>{item.section}</small><p>{item.body}</p></div>
          <div className="admin-actions">
            <button className="admin-secondary" onClick={() => { setEditing(item.id); setDraft({ title: item.title, section: item.section, body: item.body }); }}>Edit</button>
            <button className="admin-delete" onClick={async () => { if (db && window.confirm("Delete this item?")) await deleteDoc(doc(db, "portfolioContent", item.id)); }}>Delete</button>
          </div>
        </article>)}</div>
        <button className="admin-secondary" onClick={() => void signOut(auth!)}>Sign out</button>
      </div>}
      {error && <p className="admin-error" role="alert">{error}</p>}
    </section>
  </div>;
}
