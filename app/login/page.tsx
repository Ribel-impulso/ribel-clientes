'use client'
import { useState } from 'react'
import { supabase } from '../../lib/supabase'

type Vista = 'login' | 'registro' | 'recuperar'

// Paleta y tipografía compartidas con el resto de la app.
const INK = '#332533'
const PAPER = '#f7f2f7'
const PAPER_2 = '#ffffff'
const BRASS = '#6a4768'
const BRASS_LIGHT = '#9b7099'
const SAGE = '#176b45'
const LINE = '#e9e1e9'
const MUTED = '#6d5d6d'
const FUENTE = "'Plus Jakarta Sans', sans-serif"

export default function Login() {
  const [vista, setVista] = useState<Vista>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [nombre, setNombre] = useState('')
  const [error, setError] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [cargando, setCargando] = useState(false)
  const [mostrarPasswordPrincipal, setMostrarPasswordPrincipal] = useState(false)

  // Flujo de recuperación con código
  const [otpEnviado, setOtpEnviado] = useState(false)
  const [codigo, setCodigo] = useState('')
  const [nuevaPassword, setNuevaPassword] = useState('')
  const [confirmarPassword, setConfirmarPassword] = useState('')
  const [mostrarPassword, setMostrarPassword] = useState(false)
  const [mostrarConfirmar, setMostrarConfirmar] = useState(false)

  const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    borderRadius: '8px',
    border: `1.5px solid ${LINE}`,
    marginBottom: '14px',
    fontSize: '14px',
    fontFamily: FUENTE,
    color: INK,
    backgroundColor: PAPER_2,
    boxSizing: 'border-box' as const,
    outline: 'none'
  }

  const labelStyle = {
    display: 'block',
    fontSize: '12px',
    fontWeight: 600,
    color: INK,
    marginBottom: '6px',
    fontFamily: FUENTE
  }

  async function handleLogin() {
    setCargando(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError('Email o contraseña incorrectos')
      setCargando(false)
    } else {
      window.location.href = '/dashboard'
    }
  }

  async function handleRegistro() {
    setCargando(true)
    setError('')
    if (!nombre || !email || !password) {
      setError('Completá todos los campos')
      setCargando(false)
      return
    }
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres')
      setCargando(false)
      return
    }
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) {
      setError('Error al registrarse: ' + error.message)
      setCargando(false)
      return
    }
    if (data.user) {
      const hoy = new Date()
      const fechaVencimiento = new Date()
      fechaVencimiento.setDate(hoy.getDate() + 15)

      await supabase.from('profiles').insert({
        id: data.user.id,
        nombre: nombre
      })

      await supabase.from('suscripciones').insert({
        user_id: data.user.id,
        plan: 'prueba',
        estado: 'activa',
        fecha_inicio: hoy.toISOString().split('T')[0],
        fecha_vencimiento: fechaVencimiento.toISOString().split('T')[0]
      })

      await fetch('/api/email/bienvenida', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, nombre })
      })
    }
    setMensaje('¡Registro exitoso! Ya podés ingresar a tu cuenta.')
    setCargando(false)
  }

  // Paso 1 de recuperar: pide el email y envía el código
  async function handleEnviarCodigo() {
    setCargando(true)
    setError('')
    const { error } = await supabase.auth.resetPasswordForEmail(email)
    if (error) {
      setError('Error al enviar el código')
    } else {
      setOtpEnviado(true)
    }
    setCargando(false)
  }

  // Paso 2 de recuperar: valida el código e ingresa la nueva clave
  async function handleConfirmarCodigo() {
    setCargando(true)
    setError('')

    if (!codigo) {
      setError('Ingresá el código que te enviamos por email')
      setCargando(false)
      return
    }
    if (nuevaPassword.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres')
      setCargando(false)
      return
    }
    if (nuevaPassword !== confirmarPassword) {
      setError('Las contraseñas no coinciden')
      setCargando(false)
      return
    }

    const { error: errorVerify } = await supabase.auth.verifyOtp({
      email,
      token: codigo,
      type: 'recovery'
    })

    if (errorVerify) {
      setError('Código incorrecto o vencido. Pedí uno nuevo.')
      setCargando(false)
      return
    }

    const { error: errorUpdate } = await supabase.auth.updateUser({ password: nuevaPassword })

    if (errorUpdate) {
      setError('Error al actualizar la contraseña: ' + errorUpdate.message)
      setCargando(false)
      return
    }

    setMensaje('¡Contraseña actualizada! Ya podés ingresar.')
    setCargando(false)
    setTimeout(() => { window.location.href = '/login' }, 1500)
  }

  function volverALogin() {
    setVista('login')
    setError('')
    setMensaje('')
    setOtpEnviado(false)
    setCodigo('')
    setNuevaPassword('')
    setConfirmarPassword('')
  }

  // Íconos de ojo en SVG (prolijos, no emojis)
  function IconoOjo() {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    )
  }

  function IconoOjoTachado() {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a13.16 13.16 0 0 1-1.67 2.68M6.61 6.61A13.52 13.52 0 0 0 1 12s4 8 11 8a9.26 9.26 0 0 0 5.39-1.61M14.12 14.12a3 3 0 1 1-4.24-4.24" />
        <path d="M1 1l22 22" />
      </svg>
    )
  }

  function OjitoToggle({ mostrar, onClick }: { mostrar: boolean; onClick: () => void }) {
    return (
      <button
        type="button"
        onClick={onClick}
        style={{
          position: 'absolute',
          right: '12px',
          top: '13px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: MUTED,
          padding: 0,
          lineHeight: 0,
          display: 'flex'
        }}
        tabIndex={-1}
        aria-label={mostrar ? 'Ocultar contraseña' : 'Mostrar contraseña'}
      >
        {mostrar ? <IconoOjoTachado /> : <IconoOjo />}
      </button>
    )
  }

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <style jsx>{`
        .shell {
          min-height: 100vh;
          background-color: ${PAPER};
          font-family: 'Plus Jakarta Sans', sans-serif;
          padding: 24px 16px 48px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .backpill-row {
          width: 100%;
          max-width: 1040px;
          margin-bottom: 24px;
        }
        .grid {
          width: 100%;
          max-width: 1040px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 40px;
          flex: 1;
        }
        .brand-panel {
          display: block;
          width: 100%;
          max-width: 400px;
          position: relative;
          overflow: hidden;
          border-radius: 10px;
          padding: 26px 24px;
          background: linear-gradient(135deg, #5a3a58 0%, #7d557b 55%, #9b7099 100%);
          box-shadow: 0 12px 34px rgba(106,71,104,0.34);
        }
        .brand-panel::before {
          content: '';
          position: absolute;
          right: -60px;
          top: -60px;
          width: 230px;
          height: 230px;
          border-radius: 50%;
          background: rgba(255,255,255,0.10);
          pointer-events: none;
        }
        .brand-panel::after {
          content: '';
          position: absolute;
          left: 35%;
          bottom: -90px;
          width: 180px;
          height: 180px;
          border-radius: 50%;
          background: rgba(255,255,255,0.07);
          pointer-events: none;
        }
        .brand-panel > * {
          position: relative;
          z-index: 1;
        }
        .feat-list {
          display: none;
        }
        .pill-star {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #fff;
          color: #5a3a58;
          font-weight: 700;
          font-size: 11.5px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          border-radius: 99px;
          padding: 6px 12px;
          margin-bottom: 14px;
        }
        .pill-star::before {
          content: '\\2605';
          color: #c9893f;
          font-size: 13px;
        }
        .form-col {
          width: 100%;
          max-width: 400px;
        }
        .form-col {
          order: 1;
        }
        .brand-panel {
          order: 2;
        }
        @media (min-width: 960px) {
          .shell {
            justify-content: center;
            padding: 40px 32px;
          }
          .grid {
            flex-direction: row;
            align-items: center;
            gap: 64px;
          }
          .brand-panel {
            flex: 1;
            max-width: 480px;
            padding: 44px 40px;
          }
          .feat-list {
            display: block;
          }
          .form-col {
            flex: 0 0 400px;
            order: 0;
          }
          .brand-panel {
            order: 0;
          }
        }
        .feature-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 18px;
        }
        .feature-check {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: rgba(255,255,255,0.20);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
        }
      `}</style>

      <main className="shell">
        <div className="backpill-row">
          <button
            onClick={() => (window.location.href = '/')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: PAPER_2,
              border: `1px solid ${LINE}`,
              padding: '9px 16px 9px 12px',
              borderRadius: '6px',
              fontSize: '13px',
              fontWeight: 600,
              color: INK,
              cursor: 'pointer',
              boxShadow: '0 2px 6px rgba(106,71,104,0.12)'
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Volver al inicio
          </button>
        </div>

        <div className="grid">
          <div className="brand-panel">
            <span className="pill-star">15 días gratis · Sin cargar datos de pago</span>
            <h2
              style={{
                fontFamily: FUENTE,
                fontWeight: 700,
                fontSize: 'clamp(24px, 3.4vw, 36px)',
                lineHeight: 1.15,
                color: '#ffffff',
                margin: '0 0 16px',
                letterSpacing: '-0.01em'
              }}
            >
              Tu negocio, tus turnos y tus finanzas en un solo lugar.
            </h2>
            <p style={{ color: '#f3e9f3', fontSize: '15px', lineHeight: 1.6, margin: '0 0 28px', maxWidth: '420px' }}>
              Ribel Gestión te ayuda a organizar tu agenda, controlar ingresos y egresos, y llevar tu negocio con claridad, desde un panel privado.
            </p>

            <div className="feat-list">
              <div className="feature-item">
                <div className="feature-check">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <div>
                  <p style={{ margin: '0 0 2px', fontSize: '14px', fontWeight: 700, color: '#ffffff' }}>Agenda y turnos</p>
                  <p style={{ margin: 0, fontSize: '13px', color: '#f3e9f3' }}>Organizá tu disponibilidad y evitá superposiciones.</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-check">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <div>
                  <p style={{ margin: '0 0 2px', fontSize: '14px', fontWeight: 700, color: '#ffffff' }}>Finanzas claras</p>
                  <p style={{ margin: 0, fontSize: '13px', color: '#f3e9f3' }}>Registrá ingresos y egresos, y mirá tu balance al instante.</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-check">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <div>
                  <p style={{ margin: '0 0 2px', fontSize: '14px', fontWeight: 700, color: '#ffffff' }}>Todo en un panel privado</p>
                  <p style={{ margin: 0, fontSize: '13px', color: '#f3e9f3' }}>Acceso exclusivo para vos, sin vueltas.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="form-col">
            <div style={{ marginBottom: '20px' }}>
              <img src="/ribel-logo.png" alt="Ribel" style={{ height: '46px', width: 'auto', display: 'block', marginBottom: '14px' }} />
              <h1
                style={{
                  fontFamily: FUENTE,
                  fontWeight: 700,
                  fontSize: '22px',
                  color: INK,
                  margin: '0 0 4px'
                }}
              >
                Ribel Gestión
              </h1>
              <p style={{ color: SAGE, margin: 0, fontSize: '12px', fontWeight: 600, letterSpacing: '0.02em' }}>
                Orden y claridad para tu negocio
              </p>
            </div>

            <div
              style={{
                backgroundColor: PAPER_2,
                border: `1px solid ${LINE}`,
                borderRadius: '10px',
                padding: '28px 24px',
                boxShadow: '0 10px 30px rgba(106,71,104,0.14)'
              }}
            >
              <p
                style={{
                  display: 'inline-block',
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: BRASS,
                  backgroundColor: 'rgba(106,71,104,0.1)',
                  padding: '5px 12px',
                  borderRadius: '100px',
                  margin: '0 0 16px'
                }}
              >
                {vista === 'login' && 'Acceso profesional'}
                {vista === 'registro' && 'Prueba gratuita'}
                {vista === 'recuperar' && 'Recuperar acceso'}
              </p>

              <h2
                style={{
                  fontFamily: FUENTE,
                  fontWeight: 600,
                  fontSize: '24px',
                  color: INK,
                  margin: '0 0 8px'
                }}
              >
                {vista === 'login' && 'Ingresá a tu cuenta'}
                {vista === 'registro' && 'Creá tu cuenta'}
                {vista === 'recuperar' && !otpEnviado && 'Recuperá tu contraseña'}
                {vista === 'recuperar' && otpEnviado && 'Ingresá el código'}
              </h2>

              <p style={{ color: MUTED, margin: '0 0 24px', fontSize: '13.5px', lineHeight: 1.5 }}>
                {vista === 'login' && 'Gestioná tus ingresos, turnos y agenda desde un solo lugar.'}
                {vista === 'registro' && '15 días gratis, sin cargar datos de pago.'}
                {vista === 'recuperar' && !otpEnviado && 'Te enviamos un código de 6 dígitos a tu email.'}
                {vista === 'recuperar' && otpEnviado && `Revisá el email que enviamos a ${email} y completá los datos.`}
              </p>

              {mensaje ? (
                <div
                  style={{
                    backgroundColor: '#eaf3ee',
                    border: '1px solid #c9dfd2',
                    borderRadius: '10px',
                    padding: '14px 16px',
                    marginBottom: '16px'
                  }}
                >
                  <p style={{ color: SAGE, fontSize: '13.5px', margin: 0, fontWeight: 600 }}>{mensaje}</p>
                </div>
              ) : (
                <>
                  {vista === 'registro' && (
                    <div>
                      <label style={labelStyle}>Nombre completo</label>
                      <input
                        type="text"
                        placeholder="Tu nombre"
                        value={nombre}
                        onChange={e => setNombre(e.target.value)}
                        style={inputStyle}
                      />
                    </div>
                  )}

                  {vista !== 'recuperar' && (
                    <div>
                      <label style={labelStyle}>Email</label>
                      <input
                        type="email"
                        placeholder="tu@email.com"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        style={inputStyle}
                      />
                    </div>
                  )}

                  {vista === 'recuperar' && !otpEnviado && (
                    <div>
                      <label style={labelStyle}>Email</label>
                      <input
                        type="email"
                        placeholder="tu@email.com"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleEnviarCodigo()}
                        style={inputStyle}
                      />
                    </div>
                  )}

                  {vista === 'recuperar' && otpEnviado && (
                    <>
                      <div>
                        <label style={labelStyle}>Código recibido por email</label>
                        <input
                          type="text"
                          inputMode="numeric"
                          placeholder="123456"
                          value={codigo}
                          onChange={e => setCodigo(e.target.value)}
                          style={{ ...inputStyle, letterSpacing: '4px', fontWeight: 700 }}
                        />
                      </div>
                      <div style={{ position: 'relative' }}>
                        <label style={labelStyle}>Nueva contraseña</label>
                        <input
                          type={mostrarPassword ? 'text' : 'password'}
                          placeholder="Tu nueva contraseña"
                          value={nuevaPassword}
                          onChange={e => setNuevaPassword(e.target.value)}
                          style={{ ...inputStyle, paddingRight: '40px' }}
                        />
                        <OjitoToggle mostrar={mostrarPassword} onClick={() => setMostrarPassword(!mostrarPassword)} />
                      </div>
                      <div style={{ position: 'relative' }}>
                        <label style={labelStyle}>Confirmar contraseña</label>
                        <input
                          type={mostrarConfirmar ? 'text' : 'password'}
                          placeholder="Repetí la contraseña"
                          value={confirmarPassword}
                          onChange={e => setConfirmarPassword(e.target.value)}
                          onKeyDown={e => e.key === 'Enter' && handleConfirmarCodigo()}
                          style={{ ...inputStyle, paddingRight: '40px' }}
                        />
                        <OjitoToggle mostrar={mostrarConfirmar} onClick={() => setMostrarConfirmar(!mostrarConfirmar)} />
                      </div>
                    </>
                  )}

                  {vista !== 'recuperar' && (
                    <div style={{ position: 'relative' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                        <label style={{ ...labelStyle, marginBottom: '6px' }}>Contraseña</label>
                        {vista === 'login' && (
                          <button
                            onClick={() => { setVista('recuperar'); setError(''); setMensaje('') }}
                            style={{ background: 'none', border: 'none', color: BRASS, cursor: 'pointer', fontSize: '12px', fontWeight: 600, padding: 0 }}
                          >
                            ¿La olvidaste?
                          </button>
                        )}
                      </div>
                      <input
                        type={mostrarPasswordPrincipal ? 'text' : 'password'}
                        placeholder="Tu contraseña"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && vista === 'login' && handleLogin()}
                        style={{ ...inputStyle, paddingRight: '40px' }}
                      />
                      <span style={{ position: 'absolute', right: '12px', top: '35px' }}>
                        <OjitoToggle mostrar={mostrarPasswordPrincipal} onClick={() => setMostrarPasswordPrincipal(!mostrarPasswordPrincipal)} />
                      </span>
                    </div>
                  )}

                  {error && (
                    <p style={{ color: '#b3342f', fontSize: '13px', marginBottom: '14px', fontWeight: 600 }}>{error}</p>
                  )}

                  <button
                    onClick={
                      vista === 'login' ? handleLogin :
                      vista === 'registro' ? handleRegistro :
                      !otpEnviado ? handleEnviarCodigo :
                      handleConfirmarCodigo
                    }
                    disabled={cargando}
                    style={{
                      width: '100%',
                      padding: '14px',
                      background: cargando ? BRASS_LIGHT : 'linear-gradient(135deg, #5a3a58 0%, #7d557b 100%)',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '14.5px',
                      fontFamily: FUENTE,
                      cursor: cargando ? 'not-allowed' : 'pointer',
                      fontWeight: 600,
                      marginBottom: '18px'
                    }}
                  >
                    {cargando ? 'Espera...' :
                      vista === 'login' ? 'Entrar a mi cuenta' :
                      vista === 'registro' ? 'Comenzar prueba gratis' :
                      !otpEnviado ? 'Enviar código' : 'Guardar contraseña'}
                  </button>

                  {vista === 'recuperar' && otpEnviado && (
                    <button
                      onClick={handleEnviarCodigo}
                      disabled={cargando}
                      style={{
                        width: '100%',
                        background: 'none',
                        border: 'none',
                        color: BRASS,
                        cursor: cargando ? 'not-allowed' : 'pointer',
                        fontSize: '12.5px',
                        fontWeight: 600,
                        padding: 0,
                        marginTop: '-10px',
                        marginBottom: '18px'
                      }}
                    >
                      ¿No te llegó? Reenviar código
                    </button>
                  )}
                </>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', textAlign: 'center' }}>
                {vista === 'login' && (
                  <p style={{ margin: 0, fontSize: '13px', color: MUTED }}>
                    ¿No tenés cuenta?{' '}
                    <button
                      onClick={() => { setVista('registro'); setError(''); setMensaje('') }}
                      style={{ background: 'none', border: 'none', color: INK, cursor: 'pointer', fontSize: '13px', fontWeight: 700, padding: 0, borderBottom: `1.5px solid ${BRASS_LIGHT}` }}
                    >
                      Creála gratis
                    </button>
                  </p>
                )}
                {vista !== 'login' && (
                  <button
                    onClick={volverALogin}
                    style={{ background: 'none', border: 'none', color: BRASS, cursor: 'pointer', fontSize: '13px', fontWeight: 600 }}
                  >
                    ← Volver al login
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <a
        href="https://wa.me/message/D2OSPHASBRUXE1"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: 'fixed',
          right: '16px',
          bottom: '16px',
          background: '#176b45',
          color: '#fff',
          borderRadius: '30px',
          padding: '11px 18px',
          fontSize: '13.6px',
          fontWeight: 600,
          fontFamily: FUENTE,
          textDecoration: 'none',
          boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
          zIndex: 20
        }}
      >
        Soporte por WhatsApp
      </a>
    </>
  )
}