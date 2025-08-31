
import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();
    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Champs requis manquants' }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const to = process.env.CONTACT_TO as string | undefined;
    const from = process.env.CONTACT_FROM || process.env.SMTP_USER;

    if (!to) {
      return NextResponse.json({ error: 'CONTACT_TO non configuré côté serveur' }, { status: 500 });
    }

    await transporter.sendMail({
      to,
      from,
      subject: `Nouveau message — Femmes & Droit`,
      replyTo: email,
      text: `Nom: ${name}\nEmail: ${email}\n\n${message}`,
    });

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || 'Erreur inconnue' }, { status: 500 });
  }
}
