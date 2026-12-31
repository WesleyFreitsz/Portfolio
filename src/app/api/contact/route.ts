import nodemailer from 'nodemailer';
import { createLimiter, readMessage } from '../../../contact/message';

const HOUR = 60 * 60 * 1000;
// shortcut: o limite vale por instância da função; usar um contador externo se aparecer abuso.
const allow = createLimiter(3, HOUR);

const answer = (status: number, detail: string) => Response.json({ detail }, { status });

export async function POST(request: Request): Promise<Response> {
  const { GMAIL_USER: user, GMAIL_APP_PASSWORD: pass } = process.env;
  if (!user || !pass) return answer(503, 'O formulário está desligado. Me escreva por e-mail.');
  if (Number(request.headers.get('content-length')) > 20_000) return answer(413, 'Mensagem grande demais.');

  const reading = readMessage(await request.json().catch(() => null));
  if ('trap' in reading) return answer(200, 'Mensagem enviada.');
  if ('problem' in reading) return answer(400, reading.problem);

  const address = request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'local';
  if (!allow(address)) return answer(429, 'Você já mandou algumas mensagens. Tente de novo daqui a uma hora.');

  const { name, email, text } = reading.message;
  try {
    await nodemailer.createTransport({ service: 'gmail', auth: { user, pass } }).sendMail({
      from: { name: 'Portfólio', address: user },
      to: user,
      replyTo: { name, address: email },
      subject: `Portfólio: mensagem de ${name}`,
      text: `${text}\n\n${name}\n${email}`,
    });
  } catch (error) {
    console.error('O e-mail do formulário não saiu', error instanceof Error ? error.message : error);
    return answer(502, 'A mensagem não saiu. Tente de novo ou me escreva por e-mail.');
  }
  return answer(200, 'Mensagem enviada. Respondo por e-mail.');
}
