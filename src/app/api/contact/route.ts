import nodemailer from 'nodemailer'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const { nombre, correo, telefono, servicio, mensaje } = await req.json()

    if (!nombre || !correo || !mensaje) {
      return NextResponse.json({ error: 'Faltan campos requeridos' }, { status: 400 })
    }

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
      subject: `Nuevo contacto de ${nombre} — ${servicio || 'Sin servicio especificado'}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #2C1A0E; padding: 24px; border-radius: 8px 8px 0 0;">
            <h2 style="color: #D4B896; margin: 0; font-size: 20px;">Nuevo mensaje desde pisosatm.com</h2>
          </div>
          <div style="background: #FDF8F0; padding: 24px; border: 1px solid #E8D9C4; border-top: none; border-radius: 0 0 8px 8px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; color: #A08060; font-size: 13px; width: 140px;">Nombre</td>
                <td style="padding: 8px 0; color: #2C1A0E; font-weight: 600;">${nombre}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #A08060; font-size: 13px;">Correo</td>
                <td style="padding: 8px 0; color: #2C1A0E;">${correo}</td>
              </tr>
              ${telefono ? `
              <tr>
                <td style="padding: 8px 0; color: #A08060; font-size: 13px;">Teléfono / WA</td>
                <td style="padding: 8px 0; color: #2C1A0E;">${telefono}</td>
              </tr>` : ''}
              ${servicio ? `
              <tr>
                <td style="padding: 8px 0; color: #A08060; font-size: 13px;">Servicio</td>
                <td style="padding: 8px 0; color: #2C1A0E;">${servicio}</td>
              </tr>` : ''}
            </table>
            <hr style="border: none; border-top: 1px solid #E8D9C4; margin: 16px 0;" />
            <p style="color: #A08060; font-size: 13px; margin: 0 0 8px 0;">Mensaje</p>
            <p style="color: #2C1A0E; white-space: pre-wrap; margin: 0;">${mensaje}</p>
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
    console.error('Error enviando correo:', error)
    return NextResponse.json({ error: 'Error al enviar el mensaje' }, { status: 500 })
  }
}
