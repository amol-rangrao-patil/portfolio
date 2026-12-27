import { useEffect, useMemo, useState } from "react";
import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, type User } from "firebase/auth";
import { addDoc, collection, deleteDoc, doc, getFirestore, onSnapshot, serverTimestamp, updateDoc, setDoc } from "firebase/firestore";
import { Pencil, Trash2, LogOut, X, Plus, Save } from "lucide-react";

const OWNER = "amolemail10@gmail.com";
const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyChpW1VIvp1_UrIu7qlcRLB8knw0fubfkU",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "gen-lang-client-0733340574.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "gen-lang-client-0733340574",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "gen-lang-client-0733340574.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "213795814227",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:213795814227:web:dfb40389f888e8c833bfa6",
};
const app = getApps().length ? getApps()[0] : initializeApp(config);
const auth = getAuth(app);
const db = getFirestore(app);
type Item = { id: string; title: string; section: string; body: string };
const sections = ["About", "Projects", "Skills", "Experience", "Education", "Achievements", "Other"];
const views = ["Default UI","Table","Bar","Horizontal Bar","Stacked Bar","Grouped Bar","Line","Multi-Line","Area","Stacked Area","Pie","Donut","Radar","Scatter","Bubble","Treemap","Funnel","Heatmap","Waterfall","Pareto","KPI Cards","Pivot Table","Mixed Dashboard"];
const blank = { title: "", section: "About", body: "" };

export function AdminPortal({ onClose }: { onClose: () => void }) {
 const [user,setUser]=useState<User|null>(null);
 const [checked,setChecked]=useState(false);
 const [items,setItems]=useState<Item[]>([]);
 const [draft,setDraft]=useState(blank);
 const [editing,setEditing]=useState<string|null>(null);
 const [error,setError]=useState("");
 const [busy,setBusy]=useState(false);
 const [visualsEnabled,setVisualsEnabled]=useState(false);
 const [defaultView,setDefaultView]=useState("Default UI");
 const grouped=useMemo(()=>sections.map(section=>({section,items:items.filter(item=>item.section===section)})),[items]);

 useEffect(()=>onAuthStateChanged(auth,async next=>{
   if(next && next.email?.toLowerCase() !== OWNER){setUser(null);setError("Access denied. Use the authorised owner Google account.");void signOut(auth);}
   else {setUser(next);if(next)setError("");}
   setChecked(true);
 }),[]);
 useEffect(()=>{
   if(!user)return;
   const stopItems=onSnapshot(collection(db,"portfolioContent"),snap=>setItems(snap.docs.map(x=>({id:x.id,...(x.data() as Omit<Item,"id">)}))),e=>setError(e.message));
   const stopSettings=onSnapshot(doc(db,"siteSettings","dashboard"),snap=>{if(snap.exists()){const data=snap.data();setVisualsEnabled(Boolean(data.visualizationPickerEnabled));setDefaultView(data.defaultVisualization||"Default UI");}});
   return()=>{stopItems();stopSettings();};
 },[user]);

 const login=async()=>{
   setBusy(true);setError("");
   try{const provider=new GoogleAuthProvider();provider.setCustomParameters({prompt:"select_account"});const result=await signInWithPopup(auth,provider);if(result.user.email?.toLowerCase()!==OWNER){await signOut(auth);setUser(null);setError("Access denied. Select "+OWNER+" in the Google account chooser.");}else{setUser(result.user);setError("");}}
   catch(e){setError(e instanceof Error?e.message:"Google sign-in failed.");}
   finally{setBusy(false);}
 };
 const save=async()=>{
   if(!draft.title.trim()||!draft.body.trim())return;
   setBusy(true);setError("");
   try{
     const data={...draft,title:draft.title.trim(),body:draft.body.trim(),updatedAt:serverTimestamp()};
     if(editing)await updateDoc(doc(db,"portfolioContent",editing),data);
     else await addDoc(collection(db,"portfolioContent"),{...data,createdAt:serverTimestamp()});
     setDraft(blank);setEditing(null);
   }catch(e){setError(e instanceof Error?e.message:"Could not save content.");}
   finally{setBusy(false);}
 };
 const beginEdit=(item:Item)=>{setEditing(item.id);setDraft({title:item.title,section:item.section,body:item.body});};
 const remove=async(id:string)=>{
   if(!confirm("Delete this content permanently?"))return;
   try{await deleteDoc(doc(db,"portfolioContent",id));if(editing===id){setEditing(null);setDraft(blank);}}
   catch(e){setError(e instanceof Error?e.message:"Could not delete content.");}
 };
 const logout=async()=>{await signOut(auth);setUser(null);setItems([]);setDraft(blank);setEditing(null);};
 const close=()=>{onClose();};

 return <div className={user?"admin-workspace":"admin-backdrop"}>
  {!user&&<section className="admin-login-card" role="dialog" aria-modal="true" aria-labelledby="admin-title">
    <button className="admin-close" onClick={close} aria-label="Close"><X size={20}/></button>
    <span className="admin-kicker">OWNER ACCESS</span><h2 id="admin-title">Portfolio Admin</h2>
    {!checked?<p>Checking sign-in…</p>:<><p>Sign in with the authorised Google account.</p><button className="admin-primary" disabled={busy} onClick={login}>{busy?"Please wait…":"Continue with Google"}</button></>}
    {error&&<p className="admin-error" role="alert">{error}</p>}
  </section>}

  {user&&<div className="admin-workspace-inner">
    <header className="admin-workspace-header">
      <div><span className="admin-kicker">OWNER WORKSPACE</span><h1>Portfolio Admin</h1><p>Signed in as <strong>{user.email}</strong></p></div>
      <button className="admin-secondary" onClick={close}><X size={16}/> Close admin</button>
    </header>

    <main className="admin-workspace-main">
      <section className="admin-editor-section">
        <div className="admin-panel-heading"><div><span className="admin-kicker">CONTENT MANAGER</span><h2>{editing?"Edit content":"Add new content"}</h2></div><span className="admin-total">{items.length} saved items</span></div>
        <div className="admin-editor-grid">
          <label>Title<input className="admin-field" placeholder="Content title" value={draft.title} onChange={e=>setDraft({...draft,title:e.target.value})}/></label>
          <label>Section<select className="admin-field" value={draft.section} onChange={e=>setDraft({...draft,section:e.target.value})}>{sections.map(x=><option key={x}>{x}</option>)}</select></label>
          <label className="admin-editor-full">Details<textarea className="admin-field" rows={4} placeholder="Write the content that should appear on your portfolio…" value={draft.body} onChange={e=>setDraft({...draft,body:e.target.value})}/></label>
        </div>
        <div className="admin-actions">
          <button className="admin-primary" disabled={busy||!draft.title.trim()||!draft.body.trim()} onClick={save}>{editing?<><Save size={15}/> Save changes</>:<><Plus size={15}/> Add content</>}</button>
          {editing&&<button className="admin-secondary" onClick={()=>{setEditing(null);setDraft(blank);}}>Cancel edit</button>}
        </div>
      </section>

      <section className="admin-all-content">
        <div className="admin-panel-heading"><div><span className="admin-kicker">ALL PORTFOLIO SECTIONS</span><h2>Manage your content</h2></div></div>
        <div className="admin-section-grid">
          {grouped.map(group=><article className="admin-section-container" key={group.section}>
            <header><h3>{group.section}</h3><span>{group.items.length}</span></header>
            {group.items.length===0?<p className="admin-empty">No content added in this section yet.</p>:<div className="admin-section-items">
              {group.items.map(item=><div className="admin-item" key={item.id}>
                <div className="admin-item-copy"><strong>{item.title}</strong><p>{item.body}</p></div>
                <div className="admin-icon-actions">
                  <button className="admin-icon-edit" title="Edit content" aria-label={"Edit "+item.title} onClick={()=>beginEdit(item)}><Pencil size={16}/></button>
                  <button className="admin-icon-delete" title="Delete content" aria-label={"Delete "+item.title} onClick={()=>void remove(item.id)}><Trash2 size={16}/></button>
                </div>
              </div>)}
            </div>}
          </article>)}
        </div>
      </section>

      <section className="admin-settings">
        <div className="admin-panel-heading"><div><span className="admin-kicker">PUBLIC WEBSITE</span><h2>Dashboard display settings</h2></div></div>
        <label className="admin-switch"><input type="checkbox" checked={visualsEnabled} onChange={async e=>{const value=e.target.checked;setVisualsEnabled(value);try{await setDoc(doc(db,"siteSettings","dashboard"),{visualizationPickerEnabled:value,defaultVisualization:defaultView,updatedAt:serverTimestamp()},{merge:true});}catch(err){setError(err instanceof Error?err.message:"Could not save dashboard setting.");}}}/> Enable visitor dashboard format switch</label>
        <label className="admin-setting-label">Default dashboard format<select className="admin-field" value={defaultView} onChange={async e=>{const value=e.target.value;setDefaultView(value);try{await setDoc(doc(db,"siteSettings","dashboard"),{visualizationPickerEnabled:visualsEnabled,defaultVisualization:value,updatedAt:serverTimestamp()},{merge:true});}catch(err){setError(err instanceof Error?err.message:"Could not save default view.");}}}>{views.map(x=><option key={x}>{x}</option>)}</select></label>
        <p className="admin-note">Visitors can switch the presentation of existing portfolio analytics when this setting is enabled. Existing data remains unchanged.</p>
      </section>
      {error&&<p className="admin-error" role="alert">{error}</p>}
    </main>

    <footer className="admin-workspace-footer"><span>Portfolio Admin · Owner access only</span><button className="admin-logout" onClick={()=>void logout()}><LogOut size={16}/> Logout</button></footer>
  </div>}
 </div>;
}
