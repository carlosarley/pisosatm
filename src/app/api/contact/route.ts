import nodemailer from 'nodemailer'
import { NextResponse } from 'next/server'

const MAX = { nombre: 100, correo: 254, telefono: 30, servicio: 100, mensaje: 2000 } as const
const EMAIL_RE = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/
const ALLOWED_ORIGINS = ['https://pisosatm.com', 'https://www.pisosatm.com']

// Rate limit en memoria: 5 envios cada 10 min por IP (se reinicia al reiniciar el proceso)
const WINDOW_MS = 10 * 60 * 1000
const LIMIT = 5
const hits = new Map<string, number[]>()

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= LIMIT) {
    hits.set(ip, recent)
    return true
  }
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k)
  }
  return false
}

function clientIp(req: Request): string {
  const fwd = req.headers.get('x-forwarded-for')
  return (fwd ? fwd.split(',')[0].trim() : req.headers.get('x-real-ip')) || 'unknown'
}

function originOk(req: Request): boolean {
  const origin = req.headers.get('origin')
  if (!origin) return false
  if (ALLOWED_ORIGINS.includes(origin)) return true
  if (process.env.NODE_ENV !== 'production') {
    try {
      const h = new URL(origin).hostname
      return h === 'localhost' || h === '127.0.0.1'
    } catch {
      return false
    }
  }
  return false
}

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

// Quita saltos de linea para campos que van en el asunto
const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').trim()

export async function POST(req: Request) {
  if (!originOk(req)) {
    return NextResponse.json({ error: 'Solicitud no permitida' }, { status: 403 })
  }
  if (rateLimited(clientIp(req))) {
    return NextResponse.json({ error: 'Demasiados intentos, intenta mas tarde' }, { status: 429 })
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Solicitud invalida' }, { status: 400 })
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Solicitud invalida' }, { status: 400 })
  }
  const raw = body as Record<string, unknown>

  // Honeypot: si viene lleno, fingir exito sin enviar
  if (raw.website !== undefined && raw.website !== '') {
    return NextResponse.json({ ok: true })
  }

  const fields: Record<string, string> = {}
  for (const key of Object.keys(MAX) as (keyof typeof MAX)[]) {
    const v = raw[key]
    if (v === undefined || v === null) {
      fields[key] = ''
    } else if (typeof v === 'string') {
      fields[key] = v.trim()
    } else {
      return NextResponse.json({ error: 'Datos invalidos' }, { status: 400 })
    }
    if (fields[key].length > MAX[key]) {
      return NextResponse.json({ error: 'Datos invalidos' }, { status: 400 })
    }
  }
  const { nombre, correo, telefono, servicio, mensaje } = fields

  if (!nombre || !correo || !mensaje) {
    return NextResponse.json({ error: 'Faltan campos requeridos' }, { status: 400 })
  }
  if (!EMAIL_RE.test(correo)) {
    return NextResponse.json({ error: 'Correo invalido' }, { status: 400 })
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: true, // SSL puerto 465
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    await transporter.sendMail({
      from: `"Formulario Pisos ATM" <${process.env.SMTP_USER}>`,
      to: [process.env.SMTP_TO, 'pisosatm@hotmail.com', 'pisosatm@gmail.com'].filter(Boolean).join(', '),
      replyTo: correo,
      subject: `Nuevo contacto de ${oneLine(nombre)} — ${oneLine(servicio) || 'Sin servicio especificado'}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #2C1A0E; padding: 24px; border-radius: 8px 8px 0 0;">
            <h2 style="color: #D4B896; margin: 0; font-size: 20px;">Nuevo mensaje desde pisosatm.com</h2>
          </div>
          <div style="background: #FDF8F0; padding: 24px; border: 1px solid #E8D9C4; border-top: none; border-radius: 0 0 8px 8px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; color: #A08060; font-size: 13px; width: 140px;">Nombre</td>
                <td style="padding: 8px 0; color: #2C1A0E; font-weight: 600;">${esc(nombre)}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #A08060; font-size: 13px;">Correo</td>
                <td style="padding: 8px 0; color: #2C1A0E;">${esc(correo)}</td>
              </tr>
              ${telefono ? `
              <tr>
                <td style="padding: 8px 0; color: #A08060; font-size: 13px;">Teléfono / WA</td>
                <td style="padding: 8px 0; color: #2C1A0E;">${esc(telefono)}</td>
              </tr>` : ''}
              ${servicio ? `
              <tr>
                <td style="padding: 8px 0; color: #A08060; font-size: 13px;">Servicio</td>
                <td style="padding: 8px 0; color: #2C1A0E;">${esc(servicio)}</td>
              </tr>` : ''}
            </table>
            <hr style="border: none; border-top: 1px solid #E8D9C4; margin: 16px 0;" />
            <p style="color: #A08060; font-size: 13px; margin: 0 0 8px 0;">Mensaje</p>
            <p style="color: #2C1A0E; white-space: pre-wrap; margin: 0;">${esc(mensaje)}</p>
            <hr style="border: none; border-top: 1px solid #E8D9C4; margin: 16px 0;" />
            <p style="color: #A08060; font-size: 12px; margin: 0;">
              Responde directamente a este correo para contactar al cliente.
            </p>
          </div>
        </div>
      `,
    })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Error enviando correo:', error instanceof Error ? error.message : 'desconocido')
    return NextResponse.json({ error: 'Error al enviar el mensaje' }, { status: 500 })
  }
}
