'use client';
import {useState} from 'react';
export default function Home(){
 const [messages,setMessages]=useState<string[]>(['Hi! I’m Genie. Tell me what you’d like to eat.']);
 const [draft,setDraft]=useState('');
 return <main style={{fontFamily:'system-ui',maxWidth:1100,margin:'40px auto',padding:20}}>
  <h1>Twiggy Genie</h1><p>AI food ordering · powered by MCP</p>
  <section style={{display:'grid',gridTemplateColumns:'2fr 1fr',gap:20}}>
   <div style={{border:'1px solid #ddd',borderRadius:12,padding:20,minHeight:420}}>
    {messages.map((m,i)=><p key={i} style={{padding:12,background:'#f5f5f5',borderRadius:8}}>{m}</p>)}
    <form onSubmit={e=>{e.preventDefault();if(!draft.trim())return;setMessages(v=>[...v,draft,'Genie agent endpoint is being connected.']);setDraft('')}}>
     <input value={draft} onChange={e=>setDraft(e.target.value)} placeholder="e.g. spicy veg meal under ₹300, no peanuts" style={{width:'78%',padding:12}}/>
     <button style={{padding:12}}>Send</button>
    </form>
   </div>
   <aside style={{border:'1px solid #ddd',borderRadius:12,padding:20}}><h2>Live cart</h2><p>Your cart is empty.</p><small>Cart preview appears here before confirmation.</small></aside>
  </section>
 </main>
}
