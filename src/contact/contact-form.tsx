'use client';

import { useActionState } from 'react';
import styles from './contact-form.module.css';

interface Result {
  sent: boolean;
  detail: string;
  typed: Record<string, string>;
}

async function send(_: Result | null, form: FormData): Promise<Result> {
  const typed = Object.fromEntries(form) as Record<string, string>;
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(typed),
    });
    const { detail } = (await response.json()) as { detail: string };
    return { sent: response.ok, detail, typed };
  } catch {
    return { sent: false, detail: 'Não consegui falar com o servidor. Confira sua conexão e tente de novo.', typed };
  }
}

export function ContactForm() {
  const [result, submit, sending] = useActionState(send, null);
  if (result?.sent) {
    return (
      <p className={styles.result} role="status">
        {result.detail}
      </p>
    );
  }
  return (
    <form className={styles.form} action={submit}>
      <label>
        Seu nome
        <input name="name" defaultValue={result?.typed.name} autoComplete="name" maxLength={80} required />
      </label>
      <label>
        Seu e-mail
        <input name="email" defaultValue={result?.typed.email} type="email" autoComplete="email" maxLength={160} required />
      </label>
      <label className={styles.wide}>
        Mensagem
        <textarea name="text" defaultValue={result?.typed.text} rows={4} maxLength={3000} required />
      </label>
      <label className={styles.trap} aria-hidden="true">
        Site
        <input name="site" tabIndex={-1} autoComplete="off" />
      </label>
      <button className="button main" disabled={sending}>
        {sending ? 'Enviando' : 'Enviar mensagem'}
      </button>
      {result && (
        <p className={styles.result} role="alert">
          {result.detail}
        </p>
      )}
    </form>
  );
}
