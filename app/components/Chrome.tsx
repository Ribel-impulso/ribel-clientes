'use client'
import { useEffect, useState } from 'react'

// Encabezado, menú, franja superior, pie y botón de soporte que comparten
// la página principal, la página de la Academia y la de la App de turnos.
// Si algún día cambia un link, se cambia acá y queda en todas las páginas.
const AULA = 'https://talleres.ribelgestion.com/aula.html'
const TALLERES = 'https://talleres.ribelgestion.com'
const GRUPO = 'https://chat.whatsapp.com/EwExsS6KfWQBst5kXAzFzi'
const LOGIN_APP = '/login'
const SOPORTE = 'https://wa.me/message/D2OSPHASBRUXE1'

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root { --bg:#fff; --soft:#f7f2f7; --band:#ddcfdd; --plum:#6a4768; --plum2:#5a3a58; --ink:#332533; --muted:#6d5d6d; --line:#e9e1e9; }
html { scroll-behavior: smooth; }
body { background:var(--bg); color:var(--ink); font:15px/1.6 'Plus Jakarta Sans', system-ui, sans-serif; }
a { color: inherit; }
:focus-visible { outline:2px solid var(--ink); outline-offset:3px; }
.in { max-width:1140px; margin:auto; padding-left:max(20px,env(safe-area-inset-left,0px)); padding-right:max(20px,env(safe-area-inset-right,0px)); }
.promo { background:var(--plum); color:#fff; text-align:center; font-weight:600; font-size:.85rem; padding:8px 16px; }
.promo a { color:#fff; }
header.top { border-bottom:1px solid var(--line); background:#fff; position:sticky; top:0; z-index:30; }
header.top .in { display:grid; grid-template-columns:1fr auto 1fr; align-items:center; gap:6px 12px; padding-block:10px; }
.burger { justify-self:start; background:none; border:0; padding:12px 4px; cursor:pointer; }
.burger i, .burger i:before, .burger i:after { display:block; width:22px; height:2px; background:var(--ink); content:""; position:relative; }
.burger i:before { position:absolute; top:-7px; } .burger i:after { position:absolute; top:7px; }
.lg { display:block; height:54px; width:auto; }
.access { justify-self:end; display:flex; align-items:center; color:var(--muted); }
.access a { color:var(--ink); padding:8px; text-transform:uppercase; font-size:.75rem; font-weight:600; text-decoration:none; }
.veil { position:fixed; inset:0; background:#33253377; z-index:40; }
nav.menu { position:fixed; top:0; bottom:0; left:0; width:min(300px,86vw); background:#fff; z-index:41; padding:18px 24px 24px; overflow:auto; }
nav.menu .item { display:block; width:100%; text-align:left; background:none; color:var(--ink); border:0; border-bottom:1px solid var(--line); padding:15px 0; font:600 .98rem 'Plus Jakarta Sans',sans-serif; text-decoration:none; }
nav.menu .cerrar { margin-bottom:8px; background:#fff; color:var(--plum); border:1px solid var(--plum); border-radius:6px; padding:9px 16px; font:600 .86rem 'Plus Jakarta Sans',sans-serif; cursor:pointer; }
.btn { display:inline-block; font:600 .86rem 'Plus Jakarta Sans',sans-serif; background:var(--plum); color:#fff; border:1px solid var(--plum); border-radius:6px; padding:11px 18px; cursor:pointer; text-decoration:none; text-align:center; }
.btn:hover { background:var(--plum2); }
.btn.sec { background:#fff; color:var(--plum); }
.btn.sec:hover { background:var(--soft); }
.float { position:fixed; right:16px; bottom:calc(16px + env(safe-area-inset-bottom,0px)); background:#176b45; border-color:#176b45; border-radius:30px; box-shadow:0 4px 14px #0003; z-index:20; color:#fff; }
.float:hover { background:#135a3a; }
footer.pie { border-top:1px solid var(--line); font-size:.78rem; color:var(--muted); margin-top:40px; }
footer.pie .in { padding-block:20px 84px; }
footer.pie a { color:var(--plum2); text-decoration:none; font-weight:600; }
.access a.btn-login { background:var(--plum); color:#fff; border-radius:6px; padding:10px 18px; font-size:.78rem; letter-spacing:.04em; box-shadow:0 3px 10px #6a476840; transition:background .2s; }
.access a.btn-login:hover { background:var(--plum2); }
@media (max-width:520px) { .access a.btn-login { padding:9px 12px; font-size:.7rem; } }
@media (max-width:520px) { .lg { height:46px; } .access a { padding:8px 5px; font-size:.68rem; } }
`

export default function Chrome({ children, acceso }: { children: React.ReactNode; acceso?: 'app' }) {
  const [abierto, setAbierto] = useState(false)
  useEffect(() => {
    const f = (e: KeyboardEvent) => { if (e.key === 'Escape') setAbierto(false) }
    window.addEventListener('keydown', f)
    return () => window.removeEventListener('keydown', f)
  }, [])
  const cerrar = () => setAbierto(false)
  return (
    <>
      <style>{CSS}</style>
      <div className="promo">Grupo gratuito de WhatsApp · <a href={GRUPO} target="_blank" rel="noopener noreferrer">Sumate</a></div>
      <header className="top">
        <div className="in">
          <button className="burger" aria-label="Abrir menú" aria-expanded={abierto} onClick={() => setAbierto(true)}><i /></button>
          <a href="/" aria-label="Ribel"><img className="lg" src="/ribel-logo.png" alt="Ribel" /></a>
          {acceso === 'app' ? (
            <span className="access"><a className="btn-login" href={LOGIN_APP}>Iniciar sesión</a></span>
          ) : (
            <span className="access"><a href={AULA}>Ya soy alumna</a><span aria-hidden="true">|</span><a href={AULA + '#registro'}>Registrarme</a></span>
          )}
        </div>
      </header>
      {abierto && (
        <>
          <div className="veil" onClick={cerrar} />
          <nav className="menu" aria-label="Menú principal">
            <button className="cerrar" onClick={cerrar}>Cerrar</button>
            <a className="item" href="/" onClick={cerrar}>Inicio</a>
            <a className="item" href={TALLERES} onClick={cerrar}>Talleres</a>
            <a className="item" href="/academia" onClick={cerrar}>Academia</a>
            <a className="item" href="/app-de-turnos" onClick={cerrar}>App de turnos</a>
            <a className="item" href="/#grupo" onClick={cerrar}>Grupo gratuito de WhatsApp</a>
            <a className="item" href="/#sobre" onClick={cerrar}>Acerca de mí</a>
            <a className="item" href="/#faq" onClick={cerrar}>Preguntas frecuentes</a>
            <a className="item" href={AULA} onClick={cerrar}>Ya soy alumna</a>
          </nav>
        </>
      )}
      <main>{children}</main>
      <footer className="pie">
        <div className="in">©️ 2026 Ribel Gestión · <a href="mailto:hola@ribelgestion.com">hola@ribelgestion.com</a></div>
      </footer>
      <a className="btn float" href={SOPORTE} target="_blank" rel="noopener noreferrer">Soporte por WhatsApp</a>
    </>
  )
}