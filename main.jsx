import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Home, Compass, Users, Bell, UserRound, Search, Plus, Image, Video,
  FileText, Heart, MessageCircle, Repeat2, Bookmark, MoreHorizontal,
  Crown, Settings, Menu, X, Sparkles, ShieldCheck, LogIn
} from 'lucide-react'
import './styles.css'

const initialPosts = [
  {
    id: 1, name: 'Nyx', handle: '@nyx_void', time: 'hace 12 min',
    avatar: 'N', color: 'violet',
    text: 'A veces una buena historia comienza con un personaje que todavía no sabe quién es. ¿Quién se apunta a una dinámica de rol esta noche?',
    tags: ['#Roleplay', '#Historias'],
    likes: 28, comments: 7
  },
  {
    id: 2, name: 'Kairo', handle: '@kairo.exe', time: 'hace 38 min',
    avatar: 'K', color: 'blue',
    text: 'Pequeño recordatorio: tu creatividad no necesita parecerse a la de nadie más. ✦',
    tags: ['#Arte', '#Comunidad'],
    likes: 16, comments: 3
  }
]

function App() {
  const [active, setActive] = useState('Inicio')
  const [posts, setPosts] = useState(initialPosts)
  const [draft, setDraft] = useState('')
  const [liked, setLiked] = useState([])
  const [mobileMenu, setMobileMenu] = useState(false)
  const [notice, setNotice] = useState('')

  const nav = [
    { label: 'Inicio', icon: Home },
    { label: 'Explorar', icon: Compass },
    { label: 'Comunidad', icon: Users },
    { label: 'Notificaciones', icon: Bell },
    { label: 'Mi perfil', icon: UserRound }
  ]

  const publish = () => {
    if (!draft.trim()) return
    setPosts([{ id: Date.now(), name: 'Tú', handle: '@tu_cuenta', time: 'ahora', avatar: 'T', color: 'violet', text: draft.trim(), tags: [], likes: 0, comments: 0 }, ...posts])
    setDraft('')
    setNotice('Publicación añadida a esta vista de demostración.')
    setTimeout(() => setNotice(''), 2600)
  }

  const toggleLike = (id) => setLiked(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id])
  const pageTitle = active === 'Mi perfil' ? 'Tu perfil' : active

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="icon-btn mobile-only" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Abrir menú">{mobileMenu ? <X/> : <Menu/>}</button>
        <a className="brand" href="#" onClick={() => setActive('Inicio')}><span className="brand-mark">Z</span><span>Zofreni<span className="brand-apostrophe">'A</span></span></a>
        <div className="search-box"><Search size={18}/><input placeholder="Buscar personas, publicaciones..." /></div>
        <div className="top-actions">
          <button className="icon-btn" title="Notificaciones" onClick={() => setActive('Notificaciones')}><Bell/></button>
          <button className="avatar small-avatar" onClick={() => setActive('Mi perfil')}>G</button>
        </div>
      </header>

      <div className="layout">
        <aside className={`sidebar ${mobileMenu ? 'open' : ''}`}>
          <div className="sidebar-label">MENÚ PRINCIPAL</div>
          {nav.map(({label, icon: Icon}) => (
            <button key={label} className={`nav-item ${active === label ? 'selected' : ''}`} onClick={() => {setActive(label); setMobileMenu(false)}}>
              <Icon size={19}/><span>{label}</span>{label === 'Notificaciones' && <i className="unread-dot"/>}
            </button>
          ))}
          <div className="sidebar-divider"/>
          <div className="sidebar-label">TU ESPACIO</div>
          <button className="nav-item" onClick={() => setNotice('La sección de guardados estará disponible al conectar tu cuenta.')}><Bookmark size={19}/><span>Guardados</span></button>
          <button className="nav-item" onClick={() => setNotice('La configuración estará disponible en la siguiente etapa.')}><Settings size={19}/><span>Configuración</span></button>
          <div className="vip-card">
            <div className="vip-icon"><Crown size={20}/></div>
            <strong>Desbloquea VIP</strong>
            <p>Insignias y opciones exclusivas para tu perfil.</p>
            <button onClick={() => setActive('Zofreni’A VIP')}>Conocer VIP <span>→</span></button>
          </div>
          <div className="sidebar-foot"><ShieldCheck size={14}/> Comunidad con herramientas de seguridad</div>
        </aside>

        <main className="main-content">
          <div className="mobile-heading"><span className="eyebrow">TU COMUNIDAD</span><h1>{pageTitle}</h1></div>
          {active === 'Inicio' ? (
            <>
              <section className="welcome-row">
                <div><span className="eyebrow">MARTES · TU ESPACIO CREATIVO</span><h1>Un mundo de ideas<br/><em>comienza aquí.</em></h1><p>Comparte lo que imaginas. Encuentra a tu comunidad.</p></div>
                <div className="welcome-orb"><Sparkles size={34}/><span/></div>
              </section>
              <section className="composer panel">
                <div className="composer-top"><div className="avatar">G</div><textarea value={draft} onChange={e => setDraft(e.target.value)} placeholder="¿Qué quieres compartir hoy?" rows="2"/></div>
                <div className="composer-bottom">
                  <div className="attach-actions">
                    <button onClick={() => setNotice('La carga de imágenes se activará al conectar el almacenamiento.')}><Image size={17}/> <span>Imagen</span></button>
                    <button onClick={() => setNotice('La carga de videos se activará al conectar el almacenamiento.')}><Video size={17}/> <span>Video</span></button>
                    <button onClick={() => setNotice('La carga de documentos se activará al conectar el almacenamiento.')}><FileText size={17}/> <span>Documento</span></button>
                  </div>
                  <button className="primary-btn" onClick={publish} disabled={!draft.trim()}><Plus size={17}/> Publicar</button>
                </div>
              </section>
              <div className="feed-heading"><div><span className="eyebrow">LO QUE ESTÁ PASANDO</span><h2>Tu feed</h2></div><button className="text-btn">Para ti <span>⌄</span></button></div>
              <section className="feed">
                {posts.map(post => <article className="post panel" key={post.id}>
                  <div className="post-head"><div className={`avatar ${post.color}`}>{post.avatar}</div><div className="post-author"><strong>{post.name}</strong><span>{post.handle} · {post.time}</span></div><button className="more-btn"><MoreHorizontal/></button></div>
                  <p className="post-text">{post.text}</p>
                  {post.tags.length > 0 && <div className="tags">{post.tags.map(t => <span key={t}>{t}</span>)}</div>}
                  <div className="post-actions">
                    <button className={liked.includes(post.id) ? 'liked' : ''} onClick={() => toggleLike(post.id)}><Heart size={18} fill={liked.includes(post.id) ? 'currentColor' : 'none'}/>{post.likes + (liked.includes(post.id) ? 1 : 0)}</button>
                    <button onClick={() => setNotice('Los comentarios estarán disponibles al conectar el backend.')}><MessageCircle size={18}/>{post.comments}</button>
                    <button onClick={() => setNotice('Compartir estará disponible próximamente.')}><Repeat2 size={18}/><span className="action-word">Compartir</span></button>
                    <button className="save-action" onClick={() => setNotice('Guardado local de demostración.')}><Bookmark size={18}/></button>
                  </div>
                </article>)}
              </section>
            </>
          ) : active === 'Explorar' ? (
            <section className="placeholder-page panel"><div className="big-icon"><Compass/></div><span className="eyebrow">DESCUBRE ALGO NUEVO</span><h1>Explorar</h1><p>Encuentra publicaciones, personajes y comunidades que despierten tu curiosidad.</p><div className="explore-chips"><span>#Roleplay</span><span>#ArteDigital</span><span>#Historias</span><span>#Gaming</span></div></section>
          ) : active === 'Comunidad' ? (
            <section className="placeholder-page panel"><div className="big-icon"><Users/></div><span className="eyebrow">CONECTA</span><h1>Tu comunidad</h1><p>Próximamente podrás descubrir cuentas, seguir personas y gestionar solicitudes de seguimiento.</p></section>
          ) : active === 'Notificaciones' ? (
            <section className="placeholder-page panel"><div className="big-icon"><Bell/></div><span className="eyebrow">AL DÍA</span><h1>Notificaciones</h1><p>Aquí aparecerán tus nuevos seguidores, menciones y actividad.</p></section>
          ) : active === 'Mi perfil' ? (
            <section className="profile-panel panel"><div className="profile-cover"/><div className="profile-info"><div className="avatar profile-avatar">G</div><button className="outline-btn" onClick={() => setNotice('La edición del perfil llegará al conectar tu cuenta.')}>Editar perfil</button><h1>Tu nombre</h1><span className="muted">@tu_cuenta</span><p>Este es tu espacio en Zofreni'A. Cuéntale a la comunidad quién eres.</p><div className="profile-stats"><span><b>0</b> siguiendo</span><span><b>0</b> seguidores</span><span><b>{posts.filter(p => p.handle === '@tu_cuenta').length}</b> publicaciones</span></div></div></section>
          ) : (
            <section className="placeholder-page panel"><div className="big-icon"><Crown/></div><span className="eyebrow">ZOFRENI'A EXCLUSIVO</span><h1>VIP</h1><p>Insignia VIP: $10 · Marco personalizado: $5 · Personalización local: $5.</p><p className="muted">Los pagos se habilitarán después de configurar una cuenta comercial y la integración segura de PayPal.</p></section>
          )}
        </main>

        <aside className="rightbar">
          <section className="side-panel">
            <div className="side-title"><h3>Personas sugeridas</h3><button>Ver todas</button></div>
            {[['M','Mira Sol','@mirasol'],['A','Aster','@aster_art'],['R','Riven','@rivenx']].map(([letter,name,handle],i) => <div className="suggestion" key={handle}><div className={`avatar mini mini-${i}`}>{letter}</div><div className="suggestion-name"><strong>{name}</strong><span>{handle}</span></div><button className="follow-btn" onClick={() => setNotice('El seguimiento estará disponible al conectar tu cuenta.')}>Seguir</button></div>)}
          </section>
          <section className="quote-card"><Sparkles size={18}/><p>“Las historias más interesantes son las que creamos juntos.”</p><span>— Zofreni'A</span></section>
          <div className="legal-links">Acerca de · Privacidad · Normas de comunidad<br/>© 2026 Zofreni'A</div>
        </aside>
      </div>
      {notice && <div className="toast">{notice}</div>}
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
