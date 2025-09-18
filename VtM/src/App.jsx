import React, { useState } from "react";
import SITE_CONTENT from "./content/content.js";
import { BookOpen, Sword, Skull, Scroll, Dice5 } from "lucide-react";

// Icon mapping by top-level section title
const iconMap = {
  "Концепция игры": BookOpen,
  "Общество Сородичей": BookOpen,
  "Кланы": Skull,
  "Дисциплины": Scroll,
  "Правила": Dice5
};

function TreeMenu({ content, onSelect }) {
  return (
    <div>
      {content.map((section, idx) => {
        const Icon = iconMap[section.title] || BookOpen;
        return (
          <details key={idx} open>
            <summary style={{display:'flex',alignItems:'center',gap:6,cursor:'pointer'}}>
              <Icon size={16} /> {section.title}
            </summary>
            <ul style={{listStyle:'none',paddingLeft:20}}>
              {section.children.map(child=>(
                <li key={child.id}>
                  <button style={{background:'none',border:'none',color:'#eee',cursor:'pointer'}}
                    onClick={()=>onSelect(child.id)}>
                    {child.title}
                  </button>
                </li>
              ))}
            </ul>
          </details>
        );
      })}
    </div>
  );
}

export default function App(){
  const [selected, setSelected] = useState(SITE_CONTENT[0].children[0].id);
  const [q, setQ] = useState("");

  const flatArticles = SITE_CONTENT.flatMap(sec=>sec.children);
  const current = flatArticles.find(a=>a.id===selected);

  const results = flatArticles.filter(a=>
    a.title.toLowerCase().includes(q.toLowerCase()) ||
    a.id.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div style={{display:'flex',height:'100vh'}}>
      <aside style={{width:280,background:'#000',color:'#eee',padding:12,overflow:'auto'}}>
        <h2 style={{fontFamily:'Cinzel, serif'}}>V:tM 5e</h2>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Поиск..." 
          style={{width:'100%',marginBottom:12,padding:6}} />
        {q ? (
          <ul style={{listStyle:'none',paddingLeft:0}}>
            {results.map(r=>(
              <li key={r.id}>
                <button style={{background:'none',border:'none',color:'#c00'}} onClick={()=>setSelected(r.id)}>
                  {r.title}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <TreeMenu content={SITE_CONTENT} onSelect={setSelected} />
        )}
      </aside>

      <main style={{flex:1,position:'relative',overflow:'auto'}}>
        <div style={{
          position:'absolute',inset:0,
          backgroundImage:'url(/cover-blurred.jpg)',
          backgroundSize:'cover',backgroundPosition:'center',
          filter:'blur(6px) brightness(0.4)'
        }} />
        <div style={{position:'relative',padding:24,zIndex:1}}>
          {current ? (
            <article style={{maxWidth:900}}>
              <h1 style={{fontFamily:'Cinzel, serif',color:'#c00'}}>{current.title}</h1>
              <p style={{fontSize:12,color:'#aaa'}}>Источник: стр. {current.start}–{current.end}</p>
              <div style={{whiteSpace:'pre-wrap'}}>
                (Текст статьи загружается из Markdown файла в папке src/content/)
              </div>
            </article>
          ) : <p>Выберите раздел</p>}
        </div>
      </main>
    </div>
  )
}
