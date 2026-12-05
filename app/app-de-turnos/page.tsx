'use client'
import { useEffect, useRef, useState } from 'react'
import Chrome from '../components/Chrome'

function useCountUp(end: number, duration = 1500, startWhenVisible: boolean) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!startWhenVisible) return
    let startTime: number | null = null
    let raf: number
    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setValue(Math.floor(progress * end))
      if (progress < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [startWhenVisible, end, duration])
  return value
}

function useInView() {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect() } },
      { threshold: 0.3 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return { ref, inView }
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, inView } = useInView()
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(24px)',
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  )
}

function NumeroAnimado({ end, suffix, label, desc, delay }: { end: number; suffix: string; label: string; desc: string; delay: number }) {
  const { ref, inView } = useInView()
  const valor = useCountUp(end, 1400, inView)
  return (
    <div ref={ref}>
      <p className="numero-grande">{valor}{suffix}</p>
      <p className="numero-label">{label}</p>
      <p className="numero-desc">{desc}</p>
    </div>
  )
}

function FitCarousel() {
  const slides = [
    {
      title: 'Es para vos si...',
      mark: '✓',
      markColor: 'var(--verde-ok)',
      items: [
        'Atendés clientes por turno (depilación, masajes, manicura, kinesiología, etc.)',
        'Hoy anotás turnos en un cuaderno, papel o WhatsApp',
        'Sos profesional independiente que gestiona su propio negocio',
        'Querés dejar de perder tiempo reorganizando todo a mano',
      ],
    },
    {
      title: 'No es para vos si...',
      mark: '✕',
      markColor: '#c94b4b',
      items: [
        'Tenés varias sucursales o un equipo grande de empleados',
        'Necesitás facturación electrónica integrada (todavía no la tenemos)',
        'Buscás un sistema con control de stock o venta de productos',
      ],
    },
  ]
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [])
  return (
    <div className="fit-wrap">
      <div className="fit-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {slides.map((s, i) => (
          <div className="fit-slide" key={i}>
            <p className="fit-slide-title">{s.title}</p>
            <ul className="fit-list">
              {s.items.map((item, j) => (
                <li key={j}>
                  <span className="fit-mark" style={{ color: s.markColor, borderColor: s.markColor }}>{s.mark}</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="carousel-dots">
        {slides.map((_, i) => (
          <span
            key={i}
            className={`carousel-dot ${i === index ? 'active' : ''}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  )
}

function VideoLite() {
  const [play, setPlay] = useState(false)
  return (
    <div className="video-wrap">
      {play ? (
        <iframe
          src="https://www.youtube-nocookie.com/embed/rFBvgoclv7A?autoplay=1&rel=0"
          title="Cómo funciona Ribel Gestión"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button className="video-poster" onClick={() => setPlay(true)} aria-label="Reproducir el video">
          <span className="video-play"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span>
          <span className="video-cap">Ver cómo funciona · 1 minuto</span>
        </button>
      )}
    </div>
  )
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [abierto, setAbierto] = useState(false)
  return (
    <div className="faq-item" onClick={() => setAbierto(!abierto)}>
      <div className="faq-q-row">
        <p className="faq-q">{q}</p>
        <span className={`faq-icon ${abierto ? 'open' : ''}`}>+</span>
      </div>
      <div className="faq-a-wrap" style={{ maxHeight: abierto ? '200px' : '0px' }}>
        <p className="faq-a">{a}</p>
      </div>
    </div>
  )
}

export default function Landing() {
  return (
    <Chrome>
      <style>{`
        :root {
          --blanco: #ffffff;
          --negro: #332533;
          --crema: #e9e1e9;
          --arena: #6a4768;
          --arena-oscuro: #5a3a58;
          --arena-claro: #f7f2f7;
          --banda: #ddcfdd;
          --gris: #6d5d6d;
          --verde-ok: #176b45;
        }

        .app-page { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; color: var(--negro); line-height: 1.5; }

        .badge-row {
          display: flex; align-items: center; justify-content: center;
          gap: 8px; margin-bottom: 28px;
          font-size: 13px; font-weight: 600; color: var(--gris);
        }

        .hero { padding: 64px 24px 80px; background: var(--blanco); text-align: center; }
        .hero h1 {
          font-size: clamp(34px, 5.5vw, 58px); font-weight: 700; line-height: 1.15;
          letter-spacing: -0.02em; max-width: 780px; margin: 0 auto 20px; color: var(--negro);
        }
        .hero h1 .hero-accent { color: var(--arena); }
        .hero-sub { font-size: 18px; font-weight: 500; color: var(--gris); max-width: 560px; margin: 0 auto 36px; line-height: 1.6; }
        .hero-ctas { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; margin-bottom: 20px; }
        .btn-primario {
          padding: 16px 36px; background: var(--arena); color: var(--blanco);
          font-size: 15px; font-weight: 700; text-decoration: none;
          border-radius: 6px; transition: transform 0.15s, background 0.2s;
          box-shadow: 0 4px 14px rgba(106,71,104,0.28);
        }
        .btn-primario:hover { background: var(--arena-oscuro); transform: translateY(-2px); }
        .btn-secundario {
          padding: 16px 36px; background: var(--blanco); color: var(--negro);
          font-size: 15px; font-weight: 700; text-decoration: none;
          border-radius: 6px; border: 2px solid var(--negro); transition: all 0.2s;
        }
        .btn-secundario:hover { background: var(--negro); color: var(--blanco); }
        .hero-nota { font-size: 13px; color: var(--gris); font-weight: 500; }

        .carousel-dots { display: flex; justify-content: center; gap: 8px; padding-bottom: 24px; }
        .carousel-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--crema); cursor: pointer; transition: background 0.2s, transform 0.2s; border: none; }
        .carousel-dot.active { background: var(--arena-oscuro); transform: scale(1.3); }

        .fit-wrap {
          max-width: 640px; margin: 48px auto 0; overflow: hidden;
          border-radius: 10px; border: 1px solid var(--crema); box-shadow: 0 4px 20px rgba(0,0,0,0.04); background: var(--blanco);
        }
        .fit-track { display: flex; transition: transform 0.6s ease; }
        .fit-slide { min-width: 100%; padding: 44px 40px; text-align: left; }
        .fit-slide-title { font-size: 20px; font-weight: 700; margin-bottom: 22px; text-align: center; }
        .fit-list { list-style: none; display: flex; flex-direction: column; gap: 16px; }
        .fit-list li { font-size: 15px; font-weight: 500; color: var(--negro); display: flex; gap: 12px; align-items: flex-start; line-height: 1.5; }
        .fit-mark {
          flex-shrink: 0; width: 22px; height: 22px; border-radius: 50%; border: 2px solid;
          display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700;
          margin-top: 1px;
        }

        .problema { padding: 90px 24px; background: var(--blanco); text-align: center; }
        .section-eyebrow { font-size: 13px; font-weight: 700; color: var(--arena-oscuro); margin-bottom: 14px; letter-spacing: 0.02em; }
        .section-title { font-size: clamp(28px, 4vw, 42px); font-weight: 700; line-height: 1.2; margin-bottom: 16px; letter-spacing: -0.01em; }
        .section-sub { font-size: 16px; color: var(--gris); max-width: 520px; margin: 0 auto 56px; font-weight: 500; }

        .problema-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; max-width: 1000px; margin: 0 auto; }
        .problema-card { background: var(--blanco); border: 1px solid var(--crema); border-radius: 12px; padding: 32px 24px; text-align: left; transition: box-shadow 0.2s, border-color 0.2s; }
        .problema-card:hover { border-color: var(--arena); box-shadow: 0 4px 16px rgba(106,71,104,0.08); }
        .problema-icon { font-size: 28px; margin-bottom: 16px; display: block; }
        .problema-card h4 { font-size: 16px; font-weight: 700; margin-bottom: 8px; }
        .problema-card p { font-size: 14px; color: var(--gris); font-weight: 500; line-height: 1.55; }

        .numeros { padding: 80px 24px; background: var(--banda); color: var(--negro); }
        .numeros-inner { max-width: 1000px; margin: 0 auto; display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; text-align: center; }
        .numero-grande { font-size: clamp(40px, 6vw, 64px); font-weight: 700; color: var(--arena); line-height: 1; margin-bottom: 12px; }
        .numero-label { font-size: 15px; font-weight: 600; color: var(--negro); }
        .numero-desc { font-size: 13px; color: var(--gris); margin-top: 6px; font-weight: 500; }

        .app-section { padding: 90px 24px; background: var(--blanco); }
        .section-inner { max-width: 1100px; margin: 0 auto; }
        .features-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-top: 56px; }
        
        .feature-card { background: linear-gradient(135deg,#fff 0%,var(--arena-claro) 100%); border: 1px solid var(--crema); border-radius: 10px; padding: 28px; display: flex; gap: 18px; align-items: flex-start; transition: box-shadow 0.2s, border-color 0.2s, transform 0.2s; }
        .feature-card:hover { border-color: var(--arena); box-shadow: 0 8px 22px rgba(106,71,104,0.16); transform: translateY(-3px); }
        .feature-icon {
          width: 46px; height: 46px; min-width: 46px; border-radius: 10px;
          background: linear-gradient(135deg,#6a4768,#9b7099); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 20px; box-shadow: 0 4px 10px rgba(106,71,104,0.25);
        }
        .feature-card h4 { font-size: 16px; font-weight: 700; margin-bottom: 6px; }
        .feature-card p { font-size: 14px; color: var(--gris); font-weight: 500; line-height: 1.55; }

        .testimonios { padding: 90px 24px; background: var(--arena-claro); text-align: center; }
        .testi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; max-width: 1000px; margin: 56px auto 0; text-align: left; }
        .testi-card { background: var(--blanco); border: 1px solid var(--crema); border-radius: 12px; padding: 28px; box-shadow: none; transition: box-shadow 0.2s, border-color 0.2s; }
        .testi-card:hover { border-color: var(--arena); box-shadow: 0 4px 16px rgba(106,71,104,0.08); }
        .testi-stars { color: #f5a623; font-size: 13px; margin-bottom: 14px; }
        .testi-quote { font-size: 14px; font-weight: 500; color: var(--negro); margin-bottom: 20px; line-height: 1.6; }
        .testi-person { display: flex; align-items: center; gap: 10px; }
        .testi-avatar {
          width: 42px; height: 42px; border-radius: 50%; background: var(--crema);
          display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px; color: var(--arena-oscuro);
          overflow: hidden; flex-shrink: 0;
        }
        .testi-avatar img { width: 100%; height: 100%; object-fit: cover; }
        .testi-name { font-size: 13px; font-weight: 700; }
        .testi-role { font-size: 12px; color: var(--gris); font-weight: 500; }

        .pricing-section { padding: 90px 24px; background: var(--blanco); }
        .planes-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; max-width: 1000px; margin: 0 auto; }
        .plan-card { border: 2px solid var(--crema); border-radius: 10px; padding: 32px 28px; position: relative; transition: transform 0.25s; }
        .plan-card:hover { transform: translateY(-6px); }
        .plan-card.destacado { position: relative; overflow: hidden; border-color: transparent; background: linear-gradient(135deg,#5a3a58 0%,#7d557b 55%,#9b7099 100%); color: #fff; box-shadow: 0 12px 32px rgba(106,71,104,0.34); }
        .plan-card.destacado::before { content: ""; position: absolute; right: -50px; top: -50px; width: 170px; height: 170px; border-radius: 50%; background: rgba(255,255,255,0.10); pointer-events: none; }
        .plan-card.destacado > * { position: relative; }
        .plan-card.destacado .plan-nombre, .plan-card.destacado .plan-usd { color: #f3e9f3; }
        .plan-card.destacado .plan-precio { color: #fff; }
        .plan-card.destacado .plan-precio span { color: #f3e9f3; }
        .plan-card.destacado .plan-feats li::before { color: #fff; }
        .plan-card.destacado .plan-tag { background: #fff; color: var(--arena-oscuro); }
        .plan-card.destacado .plan-btn.fill { background: #fff; color: var(--arena-oscuro); }
        .plan-card.destacado .plan-btn.fill:hover { background: var(--arena-claro); }
        .plan-tag {
          position: absolute; top: -13px; left: 50%; transform: translateX(-50%);
          background: var(--arena); color: var(--blanco); font-size: 11px; font-weight: 700;
          padding: 5px 16px; border-radius: 20px; white-space: nowrap;
        }
        .plan-nombre { font-size: 14px; font-weight: 700; color: var(--gris); margin-bottom: 8px; }
        .plan-precio { font-size: 36px; font-weight: 700; color: var(--negro); margin-bottom: 2px; }
        .plan-precio span { font-size: 14px; font-weight: 600; color: var(--gris); }
        .plan-usd { font-size: 13px; color: var(--gris); font-weight: 500; margin-bottom: 24px; }
        .plan-feats { list-style: none; margin-bottom: 28px; }
        .plan-feats li { font-size: 14px; font-weight: 500; padding: 8px 0; display: flex; gap: 10px; align-items: center; }
        .plan-feats li::before { content: '✓'; color: var(--verde-ok); font-weight: 700; }
        .plan-btn { display: block; text-align: center; padding: 13px; border-radius: 6px; font-size: 14px; font-weight: 700; text-decoration: none; transition: all 0.2s; }
        .plan-btn.fill { background: var(--arena); color: var(--blanco); }
        .plan-btn.fill:hover { background: var(--arena-oscuro); }
        .plan-btn.line { background: transparent; color: var(--negro); border: 2px solid var(--negro); }
        .plan-btn.line:hover { background: var(--negro); color: var(--blanco); }

        .prueba-aviso {
          text-align: center; max-width: 600px; margin: 40px auto 0;
          font-size: 14px; font-weight: 600; color: var(--arena-oscuro);
          background: var(--arena-claro); padding: 14px; border-radius: 10px;
        }

        .video-sec { padding: 20px 24px 90px; background: var(--blanco); text-align: center; }
        .video-wrap { position: relative; max-width: 760px; margin: 32px auto 0; aspect-ratio: 16 / 9; border-radius: 10px; overflow: hidden; background: linear-gradient(135deg,#5a3a58 0%,#7d557b 55%,#9b7099 100%); box-shadow: 0 10px 30px rgba(106,71,104,0.30); }
        .video-wrap iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
        .video-poster { position: absolute; inset: 0; width: 100%; border: 0; background: none; color: #fff; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; font-family: inherit; }
        .video-play { width: 76px; height: 76px; border-radius: 50%; background: #fff; color: var(--arena-oscuro); display: flex; align-items: center; justify-content: center; box-shadow: 0 6px 20px rgba(0,0,0,0.25); transition: transform 0.2s; }
        .video-poster:hover .video-play { transform: scale(1.08); }
        .video-cap { font-size: 15px; font-weight: 600; }
        .trial-box { position: relative; overflow: hidden; max-width: 760px; margin: 26px auto 0; background: linear-gradient(135deg,#5a3a58 0%,#7d557b 55%,#9b7099 100%); box-shadow: 0 10px 28px rgba(106,71,104,0.30); border-radius: 10px; padding: 22px 26px; display: flex; align-items: center; justify-content: space-between; gap: 16px 24px; flex-wrap: wrap; text-align: left; }
        .trial-box::before { content: ""; position: absolute; right: -40px; top: -50px; width: 160px; height: 160px; border-radius: 50%; background: rgba(255,255,255,0.10); pointer-events: none; }
        .trial-box > * { position: relative; }
        .trial-box b { display: block; font-size: 19px; color: #fff; }
        .trial-box span { font-size: 14px; color: #f3e9f3; font-weight: 500; }
        .trial-box .btn-primario { background: #fff; color: var(--arena-oscuro); box-shadow: none; }
        .trial-box .btn-primario:hover { background: var(--arena-claro); }

        .faq-section { padding: 90px 24px; background: var(--blanco); }
        .faq-list { max-width: 700px; margin: 48px auto 0; }
        .faq-item { border-bottom: 1px solid var(--crema); padding: 22px 0; cursor: pointer; }
        .faq-q-row { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
        .faq-q { font-size: 16px; font-weight: 700; }
        .faq-icon {
          font-size: 22px; font-weight: 400; color: var(--arena-oscuro);
          transition: transform 0.25s; flex-shrink: 0; line-height: 1;
        }
        .faq-icon.open { transform: rotate(45deg); }
        .faq-a-wrap { overflow: hidden; transition: max-height 0.3s ease; }
        .faq-a { font-size: 14px; color: var(--gris); font-weight: 500; line-height: 1.6; padding-top: 12px; }

        .cta-final { padding: 80px 24px; background: var(--banda); text-align: center; }
        .cta-final h2 { font-size: clamp(28px, 4vw, 40px); font-weight: 700; margin-bottom: 16px; }
        .cta-final p { font-size: 16px; color: var(--gris); margin-bottom: 32px; font-weight: 500; }


        @media (max-width: 860px) {
          .problema-grid, .features-grid, .testi-grid, .planes-grid { grid-template-columns: 1fr; }
          .numeros-inner { grid-template-columns: 1fr; gap: 32px; }
        }
      `}</style>

      <div className="app-page">


      <section className="hero">
        <Reveal>
          <div className="badge-row">
            <span>Pensado para profesionales de la belleza y el bienestar</span>
          </div>
          <h1>Gestioná turnos, clientes y finanzas <span className="hero-accent">sin perder tiempo ni plata.</span></h1>
          <p className="hero-sub">Ribel es la app que organiza tu negocio para que vos te enfoques en lo que sabés hacer: atender bien a tus clientes.</p>
          <div className="hero-ctas">
            <a href="/login" className="btn-primario">Probar 15 días gratis</a>
            <a href="#video" className="btn-secundario">Ver cómo funciona</a>
          </div>
          <p className="hero-nota">15 días de prueba gratis · Sin cargar datos de pago</p>
        </Reveal>

        <Reveal delay={0.15}>
          <FitCarousel />
        </Reveal>
      </section>

      <section className="video-sec" id="video">
        <Reveal>
          <p className="section-eyebrow">Ribel Gestión</p>
          <h2 className="section-title">Mirá cómo funciona</h2>
          <p className="section-sub" style={{ marginBottom: 0 }}>Un recorrido corto por la app, para que veas cómo organiza tu agenda, tus clientes y tus finanzas.</p>
        </Reveal>
        <VideoLite />
        <div className="trial-box">
          <div>
            <b>15 días de prueba gratis</b>
            <span>Sin cargar datos de pago.</span>
          </div>
          <a href="/login" className="btn-primario">Probar gratis</a>
        </div>
      </section>

      <section className="problema">
        <Reveal>
          <p className="section-eyebrow">La realidad sin un sistema</p>
          <h2 className="section-title">Esto te quita tiempo y plata</h2>
          <p className="section-sub">Gestionar un negocio de servicios a mano consume tiempo que podrías usar en atender clientes.</p>
        </Reveal>
        <div className="problema-grid">
          <Reveal delay={0}>
            <div className="problema-card">
              <span className="problema-icon">📋</span>
              <h4>Turnos en papel o WhatsApp</h4>
              <p>Perdés tiempo confirmando y reorganizando manualmente cada cambio.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="problema-card">
              <span className="problema-icon">💸</span>
              <h4>No sabés cuánto ganás</h4>
              <p>Los ingresos y gastos están dispersos y nunca tenés el número real a mano.</p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="problema-card">
              <span className="problema-icon">😮‍💨</span>
              <h4>Información de clientes perdida</h4>
              <p>Historial, preferencias y contacto de cada clienta en mil lugares distintos.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="numeros">
        <div className="numeros-inner">
          <NumeroAnimado end={5} suffix="+ hs" label="Recuperás por semana" desc="Menos tiempo organizando, más tiempo con clientes" delay={0} />
          <NumeroAnimado end={100} suffix="%" label="Organizado en un solo lugar" desc="Agenda, clientes y finanzas juntos" delay={0.1} />
          <NumeroAnimado end={15} suffix=" días" label="De prueba gratis" desc="Sin cargar datos de pago, sin compromiso" delay={0.2} />
        </div>
      </section>

      <section className="app-section" id="app">
        <div className="section-inner">
          <Reveal>
            <div style={{ textAlign: 'center' }}>
              <p className="section-eyebrow">Ribel Gestión</p>
              <h2 className="section-title">Todo lo que necesitás, en una sola app</h2>
              <p className="section-sub">Diseñada específicamente para profesionales independientes de la salud, belleza y bienestar.</p>
            </div>
          </Reveal>
          <div className="features-grid">
            {[
              { icon: '📅', title: 'Agenda inteligente', desc: 'Configurá turnos de mañana y tarde. Tus clientes reservan solos, sin que vos muevas un dedo.' },
              { icon: '👥', title: 'Gestión de clientes', desc: 'Historial completo, datos de contacto y seguimiento de cada clienta en un solo lugar.' },
              { icon: '💰', title: 'Control de finanzas', desc: 'Registrá ingresos y gastos. Sabé exactamente cómo está tu negocio cada mes.' },
              { icon: '🔔', title: 'Notificaciones al instante', desc: 'Te avisamos apenas alguien reserva, sin que tengas que estar revisando todo el día.' },
            ].map((f, i) => (
              <Reveal key={f.title} delay={i * 0.08}>
                <div className="feature-card">
                  <div className="feature-icon">{f.icon}</div>
                  <div><h4>{f.title}</h4><p>{f.desc}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonios" id="testimonios">
        <Reveal>
          <p className="section-eyebrow">Lo que dicen quienes ya usan Ribel</p>
          <h2 className="section-title">Profesionales reales, resultados reales</h2>
        </Reveal>
        <div className="testi-grid">
          {[
            { quote: '"Antes perdía la cuenta de mis turnos en el cuaderno. Ahora todo está ordenado y mis clientas reservan solas."', nombre: 'Adriana', rol: 'Masajista', foto: '/testimonios/adriana.jpg' },
            { quote: '"Saber cuánto gano cada mes cambió cómo manejo mi negocio. Antes no tenía idea."', nombre: 'Alejandro', rol: 'Kinesiólogo', foto: '/testimonios/alejandro.jpg' },
            { quote: '"Es simple de usar, no soy nada tecnológica y la entendí en el momento."', nombre: 'Pablo', rol: 'Reiki', foto: '/testimonios/pablo.jpg' },
          ].map((t, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="testi-card">
                <p className="testi-stars">★★★★★</p>
                <p className="testi-quote">{t.quote}</p>
                <div className="testi-person">
                  <div className="testi-avatar">
                    {t.foto ? <img src={t.foto} alt={t.nombre} /> : '??'}
                  </div>
                  <div><p className="testi-name">{t.nombre}</p><p className="testi-role">{t.rol}</p></div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pricing-section" id="precios">
        <Reveal>
          <div style={{ textAlign: 'center' }}>
            <p className="section-eyebrow">Precios</p>
            <h2 className="section-title">Elegí el plan que te conviene</h2>
            <p className="section-sub">Probá 15 días gratis. Sin cargar datos de pago.</p>
          </div>
        </Reveal>

        <div className="planes-grid">
          <Reveal delay={0}>
            <div className="plan-card">
              <p className="plan-nombre">Mensual</p>
              <p className="plan-precio">$7.999 <span>/ mes</span></p>
              <p className="plan-usd">USD 8 / mes</p>
              <ul className="plan-feats">
                <li>Agenda ilimitada</li>
                <li>Gestión de clientes</li>
                <li>Control de finanzas</li>
                <li>Notificaciones en tiempo real</li>
              </ul>
              <a href="/login" className="plan-btn line">Empezar prueba gratis</a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="plan-card destacado">
              <span className="plan-tag">Más elegido</span>
              <p className="plan-nombre">Anual</p>
              <p className="plan-precio">$47.999 <span>/ año</span></p>
              <p className="plan-usd">USD 48 / año · ahorrás 2 meses</p>
              <ul className="plan-feats">
                <li>Todo lo del plan mensual</li>
                <li>2 meses de descuento</li>
                <li>Soporte prioritario</li>
                <li>Actualizaciones incluidas</li>
              </ul>
              <a href="/login" className="plan-btn fill">Empezar prueba gratis</a>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="plan-card">
              <p className="plan-nombre">De por vida</p>
              <p className="plan-precio">$99.999</p>
              <p className="plan-usd">USD 100 · pago único</p>
              <ul className="plan-feats">
                <li>Todo lo del plan anual</li>
                <li>Un solo pago, para siempre</li>
                <li>Sin renovaciones</li>
                <li>Actualizaciones de por vida</li>
              </ul>
              <a href="/login" className="plan-btn line">Empezar prueba gratis</a>
            </div>
          </Reveal>
        </div>

        <p className="prueba-aviso">✦ Todos los planes incluyen 15 días de prueba gratis, sin cargar datos de pago</p>
      </section>

      <section className="faq-section" id="faqs">
        <Reveal>
          <div style={{ textAlign: 'center' }}>
            <p className="section-eyebrow">Preguntas frecuentes</p>
            <h2 className="section-title">Todo lo que necesitás saber</h2>
          </div>
        </Reveal>
        <div className="faq-list">
          <FaqItem q="¿Necesito tarjeta de crédito para probar Ribel?" a="No. Te registrás y tenés 15 días de prueba completa sin cargar ningún dato de pago." />
          <FaqItem q="¿Mis clientes necesitan descargar algo para reservar turno?" a="No, reservan directamente desde un link que vos les compartís, sin instalar nada." />
          <FaqItem q="¿Puedo cancelar cuando quiera?" a="Sí, no hay permanencia mínima. Cancelás tu suscripción cuando lo necesites." />
          <FaqItem q="¿La Academia está incluida en la app?" a="No, son dos productos independientes. La Academia es un pago único separado de la suscripción de la app." />
        </div>
      </section>

      <section className="cta-final">
        <Reveal>
          <h2>Empezá a organizar tu negocio hoy</h2>
          <p>15 días de prueba gratis. Sin cargar datos de pago.</p>
          <a href="/login" className="btn-primario">Probar Ribel gratis</a>
        </Reveal>
      </section>


      </div>
    </Chrome>
  )
}