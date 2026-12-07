import { redirect } from 'next/navigation'

// Ruta vieja (/agenda-publica?u=...). Se mantiene solo para no romper los
// links que los profesionales ya compartieron antes del cambio a rutas
// dinámicas. Cualquier visita acá redirige a la URL nueva /agenda-publica/[id].
export const dynamic = 'force-dynamic'

export default async function LegacyPage({ searchParams }: { searchParams: Promise<{ u?: string }> }) {
  const { u } = await searchParams

  if (u) {
    redirect(`/agenda-publica/${u}`)
  }

  return (
    <div style={{ fontFamily: "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif", textAlign: 'center', padding: '60px 24px', color: '#6d5d6d', backgroundColor: '#ffffff', minHeight: '100vh' }}>
      <p>El link no es válido. Pedile al profesional que te comparta su link correcto.</p>
    </div>
  )
}