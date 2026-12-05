import Chrome from '../components/Chrome'

// Esta página va en app/academia/page.tsx
// Para cambiar el temario, se edita la lista MODULOS (un módulo con sus clases).
const MODULOS: { titulo: string; clases: string[] }[] = [
  {
    titulo: 'Aspectos legales y profesionales',
    clases: [
      'Habilitación de gabinete (requisitos legales)',
      'Inscripciones fiscales',
      'Seguro y responsabilidad profesional',
      'Consentimiento informado y ficha de cliente',
    ],
  },
  {
    titulo: 'Administración y finanzas',
    clases: [
      'Cómo calcular el precio de tus servicios',
      'Control de ingresos y egresos',
      'Registro de turnos y pagos',
      'Planificación financiera',
    ],
  },
  {
    titulo: 'Atención y experiencia del cliente',
    clases: [
      'Cómo trabaja la mente del cliente',
      'Cómo trabaja nuestra mente profesional',
      'Comunicación profesional',
      'Captación de clientes nuevos',
      'Fidelización y seguimiento',
      'Recuperar clientes perdidos',
    ],
  },
  {
    titulo: 'Organización y gestión de gabinete',
    clases: [
      'Organización del espacio',
      'Organización de materiales y equipos de trabajo',
      'Gestión del tiempo',
      'Gestión de la agenda',
    ],
  },
  {
    titulo: 'Marketing y comunicación',
    clases: [
      'Construcción de marca profesional',
      'Instagram profesional',
      'WhatsApp Business',
      'Creación de contenido',
      'Fotografías y videos: CapCut y edición',
      'Publicidad y promociones',
      'Google Maps y presencia digital',
    ],
  },
  {
    titulo: 'Ventas y desarrollo comercial',
    clases: [
      'Cómo ofrecer los servicios',
      'Cómo generar ingresos recurrentes',
      'Cómo planificar objetivos',
      'Cierre de autoevaluación',
    ],
  },
]

const CSS = `
.page { max-width:760px; padding-block:40px 90px; }
.page h1 { font-size:1.9rem; line-height:1.2; font-weight:700; }
.page .lead { color:var(--muted); margin:12px 0 18px; }
.soon { background:var(--soft); border:1px solid var(--line); border-radius:10px; padding:16px 18px; margin:18px 0 8px; color:var(--plum); font-weight:600; }
.mods details { border-bottom:1px solid var(--line); padding:12px 0; }
.mods summary { cursor:pointer; font-weight:600; }
.mods .n { color:var(--muted); font-weight:400; font-size:.85rem; }
.mods ul { list-style:none; margin:8px 0 0; }
.mods li { display:flex; align-items:center; gap:10px; padding:8px 0 8px 14px; border-bottom:1px solid var(--line); font-size:.93rem; color:var(--muted); }
.mods li:last-child { border-bottom:0; }
.lk { width:15px; height:15px; flex:none; fill:none; stroke:var(--plum); stroke-width:2; stroke-linecap:round; stroke-linejoin:round; opacity:.75; }
.page .volver { margin-top:26px; }
`

function Candado() {
  return (
    <svg className="lk" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  )
}

export default function Academia() {
  const total = MODULOS.reduce((n, m) => n + m.clases.length, 0)
  return (
    <Chrome>
      <style>{CSS}</style>
      <div className="in page mods">
        <h1>Academia El Club del Masaje</h1>
        <p className="lead">Aprendé a gestionar tu negocio desde el primer día. {MODULOS.length} módulos y {total} clases, a tu ritmo. Pago único y acceso de por vida.</p>
        <div className="soon">Accedé al contenido actual más la actualización sin costo extra.</div>
        <p className="lead" style={{ marginTop: 14 }}><b style={{ color: 'var(--plum)' }}>Preventa: $25.000 · USD 25.</b> <s>Precio de lanzamiento: $55.000.</s></p>
        {MODULOS.map((m, i) => (
          <details key={m.titulo} open={i === 0}>
            <summary>Módulo {i + 1}. {m.titulo} <span className="n">({m.clases.length} clases)</span></summary>
            <ul>
              {m.clases.map((c) => (
                <li key={c}><Candado />{c}</li>
              ))}
            </ul>
          </details>
        ))}
        <a className="btn sec volver" href="/">Volver al inicio</a>
      </div>
    </Chrome>
  )
}