export interface Message {
  name: string;
  email: string;
  text: string;
}

export type Reading = { message: Message } | { problem: string } | { trap: true };

const LIMITS = { name: 80, email: 160, text: 3000 };
const EMAIL = /^[^\s@<>"',;:]+@[^\s@<>"',;:]+\.[^\s@<>"',;:]+$/;

const field = (body: Record<string, unknown>, name: string) => {
  const value = body[name];
  return typeof value === 'string' ? value.trim() : '';
};

export function readMessage(body: unknown): Reading {
  if (typeof body !== 'object' || body === null) return { problem: 'Não entendi a mensagem.' };
  const fields = body as Record<string, unknown>;
  if (field(fields, 'site')) return { trap: true };
  const message = {
    name: field(fields, 'name').replace(/\s+/g, ' '),
    email: field(fields, 'email'),
    text: field(fields, 'text'),
  };
  if (!message.name || !message.text) return { problem: 'Preencha seu nome e a mensagem.' };
  if (!EMAIL.test(message.email)) return { problem: 'Confira o e-mail: preciso dele para responder.' };
  for (const [name, limit] of Object.entries(LIMITS)) {
    if (message[name as keyof Message].length > limit) return { problem: `Passou do limite de ${limit} letras.` };
  }
  return { message };
}

export function createLimiter(attempts: number, windowMs: number, now: () => number = Date.now) {
  const seen = new Map<string, number[]>();
  return (key: string): boolean => {
    const since = now() - windowMs;
    for (const [other, times] of seen) if (times.at(-1)! <= since) seen.delete(other);
    const recent = (seen.get(key) ?? []).filter((time) => time > since);
    if (recent.length >= attempts) return false;
    seen.set(key, [...recent, now()]);
    return true;
  };
}
