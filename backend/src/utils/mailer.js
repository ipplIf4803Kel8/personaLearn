import nodemailer from 'nodemailer'
import 'dotenv/config'

const FONT = "'Google Sans',Roboto,Helvetica,Arial,sans-serif"

// Tabel + style inline: satu-satunya layout yang konsisten di Gmail, Outlook, dan Apple Mail.
export function renderOtpHtml(otp) {
  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>Kode atur ulang kata sandi</title>
</head>
<body style="margin:0;padding:0;background:#f1f3f4;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">Kode verifikasi Anda ${otp}. Berlaku 10 menit.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f3f4;">
<tr><td align="center" style="padding:32px 12px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#ffffff;border:1px solid #dadce0;border-radius:8px;">
    <tr><td style="padding:36px 40px 0;font-family:${FONT};font-size:20px;font-weight:600;color:#1a73e8;">personaLearn</td></tr>
    <tr><td style="padding:24px 40px 0;font-family:${FONT};font-size:24px;line-height:32px;color:#202124;">Atur ulang kata sandi</td></tr>
    <tr><td style="padding:12px 40px 0;font-family:${FONT};font-size:14px;line-height:22px;color:#5f6368;">Gunakan kode berikut untuk mengatur ulang kata sandi akun personaLearn Anda.</td></tr>
    <tr><td align="center" style="padding:28px 40px;">
      <table role="presentation" cellpadding="0" cellspacing="0" style="background:#f8f9fa;border:1px solid #dadce0;border-radius:8px;">
        <tr><td style="padding:16px 32px;font-family:'Roboto Mono',Menlo,Consolas,monospace;font-size:32px;line-height:40px;font-weight:500;letter-spacing:8px;color:#202124;">${otp}</td></tr>
      </table>
    </td></tr>
    <tr><td style="padding:0 40px;font-family:${FONT};font-size:14px;line-height:22px;color:#5f6368;">Kode berlaku selama <b style="color:#202124;">10 menit</b> dan hanya dapat digunakan satu kali. Jangan berikan kode ini kepada siapa pun.</td></tr>
    <tr><td style="padding:24px 40px 36px;font-family:${FONT};font-size:14px;line-height:22px;color:#5f6368;">Jika Anda tidak meminta ini, abaikan email ini. Kata sandi Anda tidak akan berubah.</td></tr>
  </table>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;">
    <tr><td align="center" style="padding:16px 0 0;font-family:${FONT};font-size:12px;line-height:18px;color:#80868b;">Email otomatis dari personaLearn. Mohon tidak membalas email ini.</td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`
}

// Tanpa SMTP_HOST, kode dicetak ke console supaya alur lupa kata sandi tetap bisa dicoba.
export async function sendOtpEmail(to, otp) {
  if (!process.env.SMTP_HOST) {
    console.log(`[OTP] ${to}: ${otp}`)
    return
  }
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  })
  await transport.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER || 'no-reply@personalearn.id',
    to,
    subject: 'Kode atur ulang kata sandi personaLearn',
    text: `Kode untuk mengatur ulang kata sandi personaLearn: ${otp}. Berlaku 10 menit. Abaikan email ini jika bukan Anda yang meminta.`,
    html: renderOtpHtml(otp),
  })
}
