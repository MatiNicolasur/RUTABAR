'use client'

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import {
  ELEGIBLES_A_MEDIDA,
  ESTILOS,
  MAX_TRAGOS_A_MEDIDA,
  MIN_TRAGOS_A_MEDIDA,
  ORDEN_ESTILOS,
  PRECIOS,
  SERVICIO_A_MEDIDA,
  asistentesEnRango,
  calcularPrecio,
  contenidoServicio,
  esDuracion,
  opcionesServicio,
  packsPorTemporada,
  resumenServicio,
  servicioPorId,
  servicioPublico,
  type Duracion,
  type ItemCarta,
  type Servicio,
} from '@/data/oferta'
import Image from 'next/image'
import { ILUSTRACIONES } from '@/data/ilustraciones'
import { ArteServicio } from './ArteServicio'
import { IlustracionTrago } from './IlustracionTrago'
import { leerOrigen, medirInicioCotizador, medirLead, medirPasoCotizador, medirWhatsApp, nuevoEventoId } from '@/lib/medicion'
import { SITIO } from '@/lib/seo'

type Props = {
  servicioInicial?: string
  asistentesIniciales?: number
  duracionInicial?: number
  tragosIniciales?: string[]
  /** En las páginas de pack: muestra solo ese servicio, con opción de cambiarlo. */
  enfocado?: boolean
}

const OTRA_COMUNA = 'otra'
const COMUNAS_POR_PROVINCIA = [
  { provincia: 'Provincia de Santiago', comunas: ['Cerrillos', 'Cerro Navia', 'Conchalí', 'El Bosque', 'Estación Central', 'Huechuraba', 'Independencia', 'La Cisterna', 'La Florida', 'La Granja', 'La Pintana', 'La Reina', 'Las Condes', 'Lo Barnechea', 'Lo Espejo', 'Lo Prado', 'Macul', 'Maipú', 'Ñuñoa', 'Pedro Aguirre Cerda', 'Peñalolén', 'Providencia', 'Pudahuel', 'Quilicura', 'Quinta Normal', 'Recoleta', 'Renca', 'San Joaquín', 'San Miguel', 'San Ramón', 'Santiago', 'Vitacura'] },
  { provincia: 'Chacabuco', comunas: ['Colina', 'Lampa', 'Tiltil'] },
  { provincia: 'Cordillera', comunas: ['Pirque', 'Puente Alto', 'San José de Maipo'] },
  { provincia: 'Maipo', comunas: ['Buin', 'Calera de Tango', 'Paine', 'San Bernardo'] },
  { provincia: 'Melipilla', comunas: ['Alhué', 'Curacaví', 'María Pinto', 'Melipilla', 'San Pedro'] },
  { provincia: 'Talagante', comunas: ['El Monte', 'Isla de Maipo', 'Padre Hurtado', 'Peñaflor', 'Talagante'] },
] as const

const DURACION_MIN = PRECIOS.duraciones[0]
const DURACION_MAX = PRECIOS.duraciones[PRECIOS.duraciones.length - 1]

function fechaHoySantiago(): string {
  const partes = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Santiago', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date())
  const valores = Object.fromEntries(partes.map(({ type, value }) => [type, value]))
  return `${valores.year}-${valores.month}-${valores.day}`
}

export function CotizacionForm({ servicioInicial, asistentesIniciales, duracionInicial, tragosIniciales, enfocado = false }: Props) {
  // Sin ruta marcada al entrar; solo se preselecciona si el enlace trae una (p. ej. desde la página de un pack).
  const inicial = servicioPublico(servicioInicial) ?? null
  const [servicioId, setServicioId] = useState<string | null>(inicial?.id ?? null)
  // Se ve la lista completa salvo que llegue un pack desde su página o la ruta a medida (que muestra sus tragos).
  const [verTodos, setVerTodos] = useState(!inicial || (inicial.tipo !== 'medida' && !enfocado))
  const [asistentes, setAsistentes] = useState(String(asistentesIniciales ?? PRECIOS.personasReferencia))
  const [duracion, setDuracion] = useState<Duracion>(esDuracion(duracionInicial) ? duracionInicial : PRECIOS.horasReferencia)
  const [tragosElegidos, setTragosElegidos] = useState<string[]>(
    () => (tragosIniciales ?? []).filter((id) => ELEGIBLES_A_MEDIDA.some((trago) => trago.id === id)).slice(0, MAX_TRAGOS_A_MEDIDA),
  )
  const [paso, setPaso] = useState<1 | 2 | 3>(1)
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [fecha, setFecha] = useState('')
  const [fechaMinima, setFechaMinima] = useState('')
  const [ciudad, setCiudad] = useState('')
  const [otraCiudad, setOtraCiudad] = useState('')
  const [solicitaCartaDigital, setSolicitaCartaDigital] = useState(false)
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [enviado, setEnviado] = useState(false)
  const interactuo = useRef(false)
  const flujoRef = useRef<HTMLDivElement>(null)

  const servicio: Servicio | null = servicioPorId(servicioId) ?? null
  const nombreServicio = servicio?.nombre ?? 'Sin elegir'
  const esMedida = servicio?.tipo === 'medida'
  const numeroAsistentes = Number(asistentes)
  const asistentesValidos = asistentesEnRango(numeroAsistentes)
  const medidaLista = !esMedida || tragosElegidos.length >= MIN_TRAGOS_A_MEDIDA
  const precio = servicio && asistentesValidos && medidaLista ? calcularPrecio(servicio, numeroAsistentes, duracion, tragosElegidos) : null
  const ciudadFinal = ciudad === OTRA_COMUNA ? otraCiudad.trim() : ciudad
  const packs = useMemo(() => packsPorTemporada(), [])

  useEffect(() => setFechaMinima(fechaHoySantiago()), [])

  function marcarInteraccion() {
    if (interactuo.current) return
    interactuo.current = true
    medirInicioCotizador({ servicio: nombreServicio })
  }

  function elegirServicio(id: string) {
    marcarInteraccion()
    setServicioId(id)
    setError('')
    // Al elegir la ruta a medida se ocultan los packs para dejar a la vista los tragos.
    setVerTodos(id !== SERVICIO_A_MEDIDA.id)
  }

  function cambiarAsistentes(valor: number) {
    marcarInteraccion()
    const acotado = Math.min(PRECIOS.asistentesMax, Math.max(PRECIOS.asistentesMin, valor))
    setAsistentes(String(acotado))
  }

  function cambiarDuracion(cambio: number) {
    marcarInteraccion()
    const siguiente = Math.min(DURACION_MAX, Math.max(DURACION_MIN, duracion + cambio))
    if (esDuracion(siguiente)) setDuracion(siguiente)
  }

  function alternarTrago(id: string) {
    marcarInteraccion()
    setTragosElegidos((actuales) => {
      if (actuales.includes(id)) return actuales.filter((actual) => actual !== id)
      if (actuales.length >= MAX_TRAGOS_A_MEDIDA) return actuales
      return [...actuales, id]
    })
  }

  const mensajeWhatsApp = [
    'Hola, quiero cotizar una barra libre RUTABAR.',
    '',
    servicio ? `Ruta: ${servicio.nombre} (${duracion} horas)` : `Horas: ${duracion}`,
    servicio && esMedida && tragosElegidos.length ? `Tragos: ${resumenServicio(servicio, tragosElegidos)}` : '',
    `Invitados: ${asistentesValidos ? numeroAsistentes : '—'}`,
    fecha ? `Fecha: ${fecha.split('-').reverse().join('/')}` : 'Fecha: por confirmar',
    ciudadFinal ? `Comuna: ${ciudadFinal}` : '',
    nombre.trim() ? `Nombre: ${nombre.trim()}` : '',
  ].filter((linea) => linea !== '').join('\n')
  const numeroWhatsApp = SITIO.telefono.replace(/\D/g, '')
  const enlaceWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensajeWhatsApp)}`

  function irAPaso(siguiente: 1 | 2 | 3) {
    setError('')
    setPaso(siguiente)
    medirPasoCotizador({ servicio: nombreServicio, paso: String(siguiente) })
    requestAnimationFrame(() => flujoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  function continuar() {
    marcarInteraccion()
    if (paso === 1) {
      if (!servicio) return setError('Elige Ruta a tu medida o uno de los packs.')
      if (!medidaLista) return setError(`Elige al menos ${MIN_TRAGOS_A_MEDIDA} tragos para tu ruta a medida.`)
      return irAPaso(2)
    }
    if (!asistentesValidos) return setError(`Elige entre ${PRECIOS.asistentesMin} y ${PRECIOS.asistentesMax} invitados.`)
    if (fecha && fechaMinima && fecha < fechaMinima) return setError('La fecha no puede ser anterior a hoy.')
    irAPaso(3)
  }

  async function enviar() {
    if (nombre.trim().length < 2) return setError('Escribe tu nombre.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) return setError('Revisa tu correo: ahí te llega el PDF.')
    const digitos = whatsapp.replace(/\D/g, '')
    if (whatsapp.trim() && (digitos.length < 8 || digitos.length > 15)) return setError('Revisa el número de WhatsApp.')
    if (fecha && fechaMinima && fecha < fechaMinima) return setError('La fecha no puede ser anterior a hoy.')

    setError('')
    setEnviando(true)
    const eventoId = nuevoEventoId()
    try {
      const respuesta = await fetch('/api/cotizaciones', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          servicioId: servicio?.id,
          tragosElegidos,
          asistentes: numeroAsistentes,
          duracion,
          nombre: nombre.trim(),
          correo: correo.trim(),
          whatsapp: whatsapp.trim(),
          fecha,
          ciudad: ciudadFinal,
          lugar: '',
          solicitaCartaDigital,
          origen: leerOrigen(),
          eventoId,
        }),
      })
      const resultado = await respuesta.json().catch(() => null) as { error?: string; total?: number } | null
      if (!respuesta.ok) {
        setError(resultado?.error ?? 'No pudimos enviar la cotización. Inténtalo otra vez o escríbenos por WhatsApp.')
        return
      }
      medirLead({ servicio: nombreServicio, valor: resultado?.total ?? precio?.total, eventoId, correo: correo.trim(), telefono: whatsapp.trim() })
      setEnviado(true)
    } catch {
      setError('No pudimos conectar con el servicio de correo. Inténtalo otra vez o escríbenos por WhatsApp.')
    } finally {
      setEnviando(false)
    }
  }

  const botonWhatsApp = (ubicacion: string) => (
    <a
      className="cotizador2__whatsapp"
      href={enlaceWhatsApp}
      target="_blank"
      rel="noopener noreferrer"
      data-medido="propio"
      onClick={() => medirWhatsApp({ servicio: nombreServicio, paso: ubicacion })}
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M16 3.5a12.1 12.1 0 0 0-10.4 18.3L4 28l6.4-1.7A12.1 12.1 0 1 0 16 3.5Z" /></svg>
      <span className="texto-largo">Hablar por WhatsApp</span><span className="texto-corto">WhatsApp</span>
    </a>
  )

  if (enviado) {
    return (
      <div className="cotizador2 cotizador2--exito" ref={flujoRef}>
        <section className="cotizacion-flujo__exito" role="status" aria-labelledby="cotizacion-enviada-titulo">
          <div className="cotizacion-flujo__confeti" aria-hidden="true">
            {Array.from({ length: 20 }, (_, indice) => (
              <span
                className={`cotizacion-flujo__confeti-pieza cotizacion-flujo__confeti-pieza--${indice % 4}`}
                key={indice}
                style={{
                  left: `${(indice * 31) % 100}%`,
                  animationDelay: `${(indice % 8) * 65}ms`,
                  '--confeti-deriva': `${((indice * 17) % 70) - 35}px`,
                  '--confeti-giro': `${((indice * 53) % 240) - 120}deg`,
                } as CSSProperties}
              />
            ))}
          </div>
          <figure className="cotizacion-flujo__exito-gif">
            {/* GIF animado: se sirve tal cual (next/image lo dejaría estático). */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/celebracion-cotizacion.webp" alt="Jimmy Fallon aplaude para celebrar el envío de la cotización" width={480} height={270} />
          </figure>
          <div className="cotizacion-flujo__exito-contenido">
            <h2 className="h2" id="cotizacion-enviada-titulo">¡Cotización enviada!</h2>
            <p className="lead">{`Gracias, ${nombre.trim()}. Te enviamos el PDF con el precio y la carta a ${correo.trim()}. Si no aparece, revisa la carpeta de spam.`}</p>
            <p>Te vamos a contactar para confirmar la fecha. Si quieres asegurarla ya, escríbenos.</p>
            <div className="cotizador2__acciones">
              {botonWhatsApp('exito')}
              <button className="boton boton--fantasma" type="button" onClick={() => { setEnviado(false); setPaso(1); interactuo.current = false }}>Cotizar otro evento</button>
            </div>
          </div>
        </section>
      </div>
    )
  }

  const contenido = servicio && !esMedida ? contenidoServicio(servicio) : null

  const fotoTrago = (trago: ItemCarta) => (
    <span className="cotizador2__chip-foto" aria-hidden="true">
      {trago.imagen
        ? <Image src={trago.imagen} alt="" width={32} height={32} sizes="32px" quality={65} />
        : <IlustracionTrago receta={ILUSTRACIONES[trago.id]} />}
    </span>
  )

  const tarjetaServicio = (opcion: Servicio) => {
    const activo = opcion.id === servicio?.id
    return (
      <button
        type="button"
        role="radio"
        aria-checked={activo}
        className={activo ? 'cotizador2__opcion cotizador2__opcion--activa' : 'cotizador2__opcion'}
        key={opcion.id}
        onClick={() => elegirServicio(opcion.id)}
      >
        <ArteServicio className="cotizador2__opcion-foto" servicio={opcion} variante="mini" sizes="64px" />
        <span className="cotizador2__opcion-texto">
          <strong>{opcion.nombre}</strong>
          <span>{opcion.tipo === 'medida' ? 'Elige 4 a 8 tragos' : `${opcionesServicio(opcion)} opciones · ${opcion.bajada}`}</span>
        </span>
      </button>
    )
  }

  const resumenFecha = fecha ? fecha.split('-').reverse().join('/') : 'Por confirmar'
  const pasos = ['Tu barra', 'Tu evento', 'Tus datos']

  return (
    <div className="cotizador2" ref={flujoRef}>
      <div className="cotizador2__principal">
        <ol className="cotizador2__progreso" aria-label="Pasos de la cotización">
          {pasos.map((nombrePaso, indice) => (
            <li key={nombrePaso} className={indice + 1 === paso ? 'activo' : indice + 1 < paso ? 'hecho' : undefined} aria-current={indice + 1 === paso ? 'step' : undefined}>
              <span>{indice + 1}</span>{nombrePaso}
            </li>
          ))}
        </ol>

        {paso === 1 ? (
          <section className="cotizador2__bloque" aria-labelledby="cotizador-servicio">
            <h2 className="h3" id="cotizador-servicio">Elige tu barra</h2>
            {verTodos ? (
              <div className="cotizador2__grupos">
                <div role="radiogroup" aria-label="Arma tu carta" className="cotizador2__grupo">
                  <p className="micro">Arma tu carta</p>
                  {tarjetaServicio(SERVICIO_A_MEDIDA)}
                </div>
                <div role="radiogroup" aria-label="Packs por estilo" className="cotizador2__grupo">
                  <p className="micro">O elige un pack por estilo</p>
                  {packs.map(tarjetaServicio)}
                </div>
              </div>
            ) : (
              <div className="cotizador2__grupo" role="radiogroup" aria-label="Servicio elegido">
                {servicio ? tarjetaServicio(servicio) : null}
                <button type="button" className="cotizador2__cambiar" onClick={() => { setVerTodos(true); if (esMedida) setServicioId(null) }}>{esMedida ? 'Prefiero ver los packs' : 'Ver otras rutas y packs'}</button>
              </div>
            )}

            {esMedida ? (
              <fieldset className="cotizador2__medida">
                <legend>
                  Elige de {MIN_TRAGOS_A_MEDIDA} a {MAX_TRAGOS_A_MEDIDA} tragos <span>({tragosElegidos.length}/{MAX_TRAGOS_A_MEDIDA})</span>
                </legend>
                {ORDEN_ESTILOS.filter((estilo) => ELEGIBLES_A_MEDIDA.some((trago) => trago.estilo === estilo)).map((estilo) => (
                  <div className="cotizador2__medida-estilo" key={estilo}>
                    <p>{ESTILOS[estilo].nombre}</p>
                    <div className="cotizador2__chips">
                      {ELEGIBLES_A_MEDIDA.filter((trago) => trago.estilo === estilo).map((trago) => {
                        const elegido = tragosElegidos.includes(trago.id)
                        const lleno = !elegido && tragosElegidos.length >= MAX_TRAGOS_A_MEDIDA
                        return (
                          <button
                            type="button"
                            key={trago.id}
                            className={elegido ? 'cotizador2__chip cotizador2__chip--activo' : 'cotizador2__chip'}
                            aria-pressed={elegido}
                            disabled={lleno}
                            onClick={() => alternarTrago(trago.id)}
                          >
                            {fotoTrago(trago)}
                            {trago.nombre}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </fieldset>
            ) : servicio ? (
              <div className="cotizador2__incluye-pack">
                <p className="cotizador2__incluye-titulo">Qué trae {servicio.nombre}</p>
                <ul className="cotizador2__chips" aria-label={`Tragos de ${servicio.nombre}`}>
                  {contenido!.tragos.map((trago) => <li className="cotizador2__chip cotizador2__chip--fija" key={trago.id}>{fotoTrago(trago)}{trago.nombre}</li>)}
                </ul>
                {contenido!.mocktails ? (
                  <>
                    <p className="cotizador2__incluye-titulo">Más {contenido!.mocktails.cantidad} {contenido!.mocktails.cantidad === 1 ? 'mocktail' : 'mocktails'} a elección entre</p>
                    <ul className="cotizador2__chips" aria-label="Mocktails a elección">
                      {contenido!.mocktails.opciones.map((trago) => <li className="cotizador2__chip cotizador2__chip--fija" key={trago.id}>{fotoTrago(trago)}{trago.nombre}</li>)}
                    </ul>
                  </>
                ) : null}
                <p className="cotizador2__incluye-titulo">Y además</p>
                <ul className="cotizador2__chips" aria-label="Bebidas incluidas">
                  {contenido!.bebidas.map((bebida) => <li className="cotizador2__chip cotizador2__chip--fija" key={bebida.id}>{fotoTrago(bebida)}{bebida.nombre}</li>)}
                </ul>
              </div>
            ) : null}
          </section>
        ) : null}

        {paso === 2 ? (
          <section className="cotizador2__bloque" aria-labelledby="cotizador-evento">
            <h2 className="h3" id="cotizador-evento">Cuéntanos de tu evento</h2>
            <div className="cotizador2__controles">
              <div className="cotizador2__control">
                <label htmlFor="cotizador-invitados">Invitados</label>
                <div className="cotizador2__stepper">
                  <button type="button" aria-label="Restar 5 invitados" onClick={() => cambiarAsistentes((asistentesValidos ? numeroAsistentes : PRECIOS.personasReferencia) - 5)}>−</button>
                  <input
                    id="cotizador-invitados"
                    type="number"
                    inputMode="numeric"
                    min={PRECIOS.asistentesMin}
                    max={PRECIOS.asistentesMax}
                    value={asistentes}
                    onChange={(evento) => { marcarInteraccion(); setAsistentes(evento.target.value); setError('') }}
                    onBlur={() => { if (asistentes && !asistentesValidos) cambiarAsistentes(Math.round(numeroAsistentes) || PRECIOS.personasReferencia) }}
                  />
                  <button type="button" aria-label="Sumar 5 invitados" onClick={() => cambiarAsistentes((asistentesValidos ? numeroAsistentes : PRECIOS.personasReferencia) + 5)}>+</button>
                </div>
                <small>Entre {PRECIOS.asistentesMin} y {PRECIOS.asistentesMax}</small>
              </div>
              <div className="cotizador2__control">
                <span id="cotizador-horas">Horas de barra libre</span>
                <div className="cotizador2__stepper" role="group" aria-labelledby="cotizador-horas">
                  <button type="button" aria-label="Restar una hora" onClick={() => cambiarDuracion(-1)} disabled={duracion <= DURACION_MIN}>−</button>
                  <output aria-live="polite">{duracion} h</output>
                  <button type="button" aria-label="Sumar una hora" onClick={() => cambiarDuracion(1)} disabled={duracion >= DURACION_MAX}>+</button>
                </div>
                <small>Entre {DURACION_MIN} y {DURACION_MAX} horas</small>
              </div>
            </div>
            <div className="cotizador2__campos">
              <label className="campo">
                <span className="campo__label">Fecha del evento <span className="campo__opcional">Si ya la tienes</span></span>
                <input className="campo__input" type="date" lang="es-CL" min={fechaMinima || undefined} value={fecha} onChange={(evento) => setFecha(evento.target.value)} />
              </label>
              <label className="campo">
                <span className="campo__label">Comuna <span className="campo__opcional">Si ya la tienes</span></span>
                <select className="campo__input" value={ciudad} onChange={(evento) => setCiudad(evento.target.value)} autoComplete="address-level2">
                  <option value="">Por confirmar</option>
                  {COMUNAS_POR_PROVINCIA.map((grupo) => (
                    <optgroup label={grupo.provincia} key={grupo.provincia}>
                      {grupo.comunas.map((comuna) => <option value={comuna} key={comuna}>{comuna}</option>)}
                    </optgroup>
                  ))}
                  <option value={OTRA_COMUNA}>Otra ciudad o comuna</option>
                </select>
              </label>
              {ciudad === OTRA_COMUNA ? (
                <label className="campo">
                  <span className="campo__label">¿Dónde?</span>
                  <input className="campo__input" value={otraCiudad} onChange={(evento) => setOtraCiudad(evento.target.value)} autoComplete="address-level2" />
                </label>
              ) : null}
            </div>
          </section>
        ) : null}

        {paso === 3 ? (
          <section className="cotizador2__bloque" aria-labelledby="cotizador-datos">
            <h2 className="h3" id="cotizador-datos">¿A quién le enviamos la cotización?</h2>
            <p className="cotizador2__nota">Te llega por correo en minutos: precio final con IVA, carta en PDF y condiciones.</p>
            <div className="cotizador2__campos">
              <label className="campo">
                <span className="campo__label">Nombre</span>
                <input className="campo__input" value={nombre} onChange={(evento) => setNombre(evento.target.value)} autoComplete="name" required />
              </label>
              <label className="campo">
                <span className="campo__label">Correo</span>
                <input className="campo__input" type="email" value={correo} onChange={(evento) => setCorreo(evento.target.value)} autoComplete="email" inputMode="email" placeholder="tu@correo.cl" required />
              </label>
              <label className="campo">
                <span className="campo__label">WhatsApp <span className="campo__opcional">Para coordinar más rápido</span></span>
                <input className="campo__input" type="tel" value={whatsapp} onChange={(evento) => setWhatsapp(evento.target.value)} autoComplete="tel" inputMode="tel" placeholder="+56 9 1234 5678" />
              </label>
            </div>
            <label className="cotizacion-flujo__beneficio">
              <input type="checkbox" checked={solicitaCartaDigital} onChange={(evento) => setSolicitaCartaDigital(evento.target.checked)} />
              <span><strong>Quiero la carta digital con mi branding.</strong> Sin costo, con al menos 5 días de anticipación.</span>
            </label>
          </section>
        ) : null}
      </div>

      <aside className="cotizador2__resumen" aria-labelledby="cotizador-resumen">
        <p className="micro" id="cotizador-resumen">Tu cotización</p>
        <p className="cotizador2__elegido">{servicio ? servicio.nombre : 'Elige tu ruta'}</p>
        <p className="cotizador2__servicio">
          {paso === 1 ? (servicio ? `${opcionesServicio(servicio, tragosElegidos)} opciones · ${servicio.bajada}` : 'Arma tu carta o elige un pack por estilo') : `${asistentesValidos ? numeroAsistentes : '—'} invitados · ${duracion} h · ${resumenFecha}`}
        </p>
        <ul className="cotizador2__garantias">
          <li>Barra libre las {duracion} horas</li>
          <li>Bartenders, barra, cristalería, hielo e insumos</li>
          <li>Traslado en Santiago, montaje y desmontaje</li>
          <li>Precio final con IVA y PDF a tu correo</li>
        </ul>
        {error ? <p className="cotizacion-flujo__error" role="alert">{error}</p> : null}
        <div className="cotizador2__acciones">
          {paso < 3 ? (
            <button className="boton" type="button" onClick={continuar}>Continuar</button>
          ) : (
            <button className="boton" type="button" onClick={enviar} disabled={enviando}>{enviando ? 'Enviando…' : <><span className="texto-largo">Recibir mi cotización</span><span className="texto-corto">Recibir cotización</span></>}</button>
          )}
          {botonWhatsApp(`paso-${paso}`)}
          {paso > 1 ? <button className="cotizador2__cambiar" type="button" onClick={() => irAPaso((paso - 1) as 1 | 2)}>← Volver</button> : null}
        </div>
      </aside>
    </div>
  )
}
