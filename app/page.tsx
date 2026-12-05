import Chrome from './components/Chrome'

const GRUPO = 'https://chat.whatsapp.com/EwExsS6KfWQBst5kXAzFzi'
const TALLERES = 'https://talleres.ribelgestion.com'
const AULA = 'https://talleres.ribelgestion.com/aula.html'

const CSS = `
.band { background:var(--band); }
.band .in { padding-block:30px; text-align:center; }
.band h1 { font-size:2.3rem; line-height:1.2; font-weight:700; }
.subt { display:block; font-size:.58em; font-weight:500; margin-top:4px; }
.block { padding-block:38px; }
.cards { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:16px; max-width:940px; margin:auto; }
.card { border:1px solid var(--line); border-radius:10px; padding:10px; display:flex; flex-direction:column; gap:6px; box-shadow:0 2px 12px #3325330f; min-width:0; }
.card h3 { font-size:1.15rem; font-weight:700; }
.card .sub { font-size:.72rem; font-weight:600; text-transform:uppercase; letter-spacing:.06em; color:var(--plum); }
.card p { color:var(--muted); font-size:.85rem; }
.card .btn { margin-top:auto; }
.card .pre { color:var(--plum); font-size:.88rem; line-height:1.45; }
.card .pre s { color:var(--muted); font-size:.8rem; }
.cv { aspect-ratio:5/4; border-radius:7px; padding:13px; background:var(--band) center/cover no-repeat; margin-bottom:2px; }
.chip { display:inline-block; background:#ffffffeb; color:var(--plum); font-weight:600; font-size:.72rem; line-height:1; padding:6px 10px; border-radius:99px; }
.soft { background:var(--soft); }
.row { display:flex; justify-content:space-between; align-items:center; gap:20px; flex-wrap:wrap; }
.row h2, .sobre h2, .faq h2 { font-size:1.6rem; line-height:1.25; font-weight:700; }
.row p { color:var(--muted); margin-top:4px; }
.sobre { max-width:860px; display:grid; grid-template-columns:240px minmax(0,1fr); gap:0 36px; align-items:center; align-content:center; grid-template-rows:auto auto; }
.sobre h2 { grid-column:2; }
.sobre .ft { grid-row:1 / span 2; grid-column:1; width:100%; aspect-ratio:4/5; object-fit:cover; border-radius:10px; box-shadow:0 2px 12px #3325331a; }
.sobre p { grid-column:2; align-self:start; }
.sobre h2 { align-self:end; }
.prox { background:var(--plum); color:#fff; border-radius:10px; padding:20px 24px; display:flex; align-items:center; justify-content:space-between; gap:16px 24px; flex-wrap:wrap; max-width:940px; margin:0 auto 22px; box-shadow:0 4px 18px #6a476840; }
.prox .et { display:inline-block; background:#fff; color:var(--plum); font-weight:700; font-size:.72rem; letter-spacing:.06em; text-transform:uppercase; padding:5px 10px; border-radius:99px; }
.prox h2 { font-size:1.35rem; margin-top:8px; line-height:1.25; }
.prox p { margin-top:2px; opacity:.92; }
.prox .btn { background:#fff; color:var(--plum); border-color:#fff; }
.prox .btn:hover { background:var(--soft); }
.sobre p { color:var(--muted); margin-top:12px; font-size:1.02rem; }
.faq { max-width:760px; }
.faq details { border-bottom:1px solid var(--line); padding:14px 0; }
.faq summary { cursor:pointer; font-weight:600; }
.faq details p { padding-top:8px; color:var(--muted); }
.faq .lnk { color:var(--plum); font-weight:600; }
@media (max-width:900px) { .cards { grid-template-columns:repeat(2,minmax(0,1fr)); } }
@media (max-width:640px) { .sobre { grid-template-columns:1fr; } .sobre h2,.sobre p,.sobre .ft { grid-column:1; grid-row:auto; } .sobre .ft { max-width:260px; } }
@media (max-width:560px) { .cards { grid-template-columns:1fr; } .band h1 { font-size:1.9rem; } }
`

export default function Home() {
  return (
    <Chrome>
      <style>{CSS}</style>

      <div className="band"><div className="in"><h1>Formaciones y herramientas<span className="subt">para masajistas</span></h1></div></div>

      <div className="in block" id="aprender">
        <div className="prox">
          <div>
            <span className="et">Próximo taller en vivo</span>
            <h2>Masaje con piedras calientes</h2>
            <p>Sábado 16 de enero · 16:30 hs · por Zoom</p>
          </div>
          <a className="btn" href={AULA + '#registro'}>Quiero inscribirme</a>
        </div>
        <div className="cards">
          <article className="card">
            <div className="cv" style={{ backgroundImage: 'url(/card-talleres.jpg)' }}><span className="chip">En vivo por Zoom</span></div>
            <h3>Talleres</h3>
            <span className="sub">Perfeccionamiento online</span>
            <p>Próximas fechas y talleres grabados.</p>
            <a className="btn" href={TALLERES}>Ver talleres</a>
          </article>
          <article className="card">
            <div className="cv" style={{ backgroundImage: 'url(/card-academia.jpg)' }}><span className="chip">Disponible próximamente</span></div>
            <h3>Academia</h3>
            <span className="sub">El Club del Masaje</span>
            <p>Pago único y acceso de por vida.</p>
            <p className="pre"><b>Preventa $25.000 · USD 25</b><br /><s>Lanzamiento $55.000</s></p>
            <a className="btn" href="/academia">Ver el temario</a>
          </article>
          <article className="card">
            <div className="cv" style={{ backgroundImage: 'url(/card-app.jpg)' }}><span className="chip">Para tu negocio</span></div>
            <h3>App de turnos</h3>
            <span className="sub">Ribel Gestión</span>
            <p>Organizá tu agenda y tu gestión. 15 días de prueba gratis, sin cargar datos de pago.</p>
            <a className="btn" href="/app-de-turnos">Ver video y probar</a>
          </article>
        </div>
      </div>

      <div className="soft" id="grupo">
        <div className="in block row">
          <div><h2>Grupo gratuito de WhatsApp</h2><p>Sumate para estar en contacto y enterarte de las novedades.</p></div>
          <a className="btn" href={GRUPO} target="_blank" rel="noopener noreferrer">Sumarme al grupo</a>
        </div>
      </div>

      <div className="in block sobre" id="sobre">
        <img className="ft" src="/maribel.jpg" alt="Maribel" />
        <h2>Acerca de mí</h2>
        <p>Soy Maribel. Masajista, depiladora y profesora de masajes. Hace 9 años que tengo mi negocio propio y desde 2024 creé este espacio para ayudar a colegas que recién inician su recorrido en la profesión o que ya están trabajando y quieren crecer. Si sentís que necesitás acompañamiento o ayuda en tu negocio, este espacio es para vos.</p>
      </div>

      <div className="in block faq" id="faq">
        <h2>Preguntas frecuentes</h2>
        <details>
          <summary>¿Dónde veo los talleres y la Academia?</summary>
          <p>Dentro del aula virtual. Podés <a className="lnk" href={AULA + '#registro'}>registrarte gratis</a> para ver todas las opciones disponibles.</p>
        </details>
        <details>
          <summary>¿El pago de talleres y la Academia es único?</summary>
          <p>Sí, se paga por única vez, con acceso ilimitado.</p>
        </details>
        <details>
          <summary>¿Cuáles son las formas de pago?</summary>
          <p>Mercado Pago, transferencia y PayPal.</p>
        </details>
      </div>
    </Chrome>
  )
}