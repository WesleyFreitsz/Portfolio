'use client';

import styles from './demos.module.css';
import { useScene, type Scene } from './use-scene';

const chat: Scene = (timeline) => {
  timeline
    .from('[data-say]', { autoAlpha: 0, y: 26, scale: 0.94, duration: 0.5, ease: 'back.out(1.6)', stagger: 1.25 })
    .from('[data-note]', { yPercent: 40, autoAlpha: 0, rotate: -5, duration: 0.7, ease: 'expo.out' }, '-=0.1');
};

export function ChatDemo() {
  const stage = useScene(chat);
  return (
    <div ref={stage} className={styles.chat}>
      <p data-say className={styles.mine}>
        Emite uma nota de R$ 1.200 para a Padaria da Praça, consultoria de outubro
      </p>
      <p data-say>Padaria da Praça, R$ 1.200,00, consultoria. Posso emitir?</p>
      <p data-say className={styles.mine}>
        Pode
      </p>
      <p data-say>Pronto, nota emitida. O PDF está aqui embaixo.</p>
      <div data-note className={styles.note}>
        <strong>Nota fiscal de serviço</strong>
        <span>Padaria da Praça</span>
        <span>R$ 1.200,00</span>
      </div>
      <small>Conversa ilustrativa.</small>
    </div>
  );
}

const TYPED = [...'vingadors'];
const FOUND = [
  ['Vingadores: Ultimato', '8,4'],
  ['Vingadores: Guerra Infinita', '8,4'],
  ['Os Vingadores', '8,0'],
];

const search: Scene = (timeline) => {
  timeline
    .from('[data-letter]', { display: 'none', duration: 0.01, stagger: 0.13 })
    .from('[data-hint]', { autoAlpha: 0, duration: 0.3 }, '+=0.25')
    .from('[data-found]', { autoAlpha: 0, x: -30, duration: 0.5, ease: 'expo.out', stagger: 0.1 }, '<0.05');
};

export function SearchDemo() {
  const stage = useScene(search);
  return (
    <div ref={stage} className={styles.search}>
      <p className={styles.field}>
        <span className={styles.spoken}>vingadors</span>
        <span aria-hidden="true">
          {TYPED.map((letter, index) => (
            <span key={index} data-letter>
              {letter}
            </span>
          ))}
        </span>
        <i aria-hidden="true" />
      </p>
      <p data-hint className={styles.hint}>
        Você quis dizer
      </p>
      <ul>
        {FOUND.map(([name, rating]) => (
          <li key={name} data-found>
            <span>{name}</span>
            <strong>{rating}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

const SEATS = Array.from({ length: 5 }, (_, seat) => {
  const angle = (seat / 5) * Math.PI * 2 - Math.PI / 2;
  return [150 + Math.cos(angle) * 108, 132 + Math.sin(angle) * 108].map((value) => Math.round(value * 10) / 10);
});
const DEBTS = SEATS.flatMap((_, from) => SEATS.slice(from + 1).map((_, step) => [from, from + 1 + step]));
const KEPT = new Set(['0-1', '0-3', '2-3', '2-4']);

const split: Scene = (timeline) => {
  timeline
    .from('[data-debt]', { autoAlpha: 0, duration: 0.35, stagger: 0.07 })
    .from('[data-seat]', { scale: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2)', stagger: 0.05 }, 0)
    .to('[data-debt="extra"]', { autoAlpha: 0, duration: 0.4, stagger: 0.07 }, '+=0.7')
    .to('[data-debt="kept"]', { attr: { 'stroke-width': 7 }, duration: 0.4 }, '<0.2')
    .fromTo('[data-many]', { autoAlpha: 1, yPercent: 0 }, { autoAlpha: 0, yPercent: -60, duration: 0.35 }, '<')
    .fromTo('[data-few]', { autoAlpha: 0, yPercent: 60 }, { autoAlpha: 1, yPercent: 0, duration: 0.45, ease: 'back.out(2)' }, '<0.12');
};

export function SplitDemo() {
  const stage = useScene(split);
  return (
    <div ref={stage} className={styles.split}>
      <svg viewBox="0 0 300 270" role="img" aria-label="Cinco pessoas ligadas por dez dívidas, que viram quatro pagamentos">
        {DEBTS.map(([from, to]) => {
          const kept = KEPT.has(`${from}-${to}`);
          return <line key={`${from}-${to}`} data-debt={kept ? 'kept' : 'extra'} x1={SEATS[from][0]} y1={SEATS[from][1]} x2={SEATS[to][0]} y2={SEATS[to][1]} strokeWidth={kept ? 5 : 2} />;
        })}
        {SEATS.map(([x, y], seat) => (
          <circle key={seat} data-seat cx={x} cy={y} r="19" />
        ))}
      </svg>
      <p className={styles.tally} aria-hidden="true">
        <b data-many>10</b>
        <b data-few>4</b>
      </p>
    </div>
  );
}

const stock: Scene = (timeline) => {
  timeline
    .to('[data-buy]', { scale: 0.93, duration: 0.12, yoyo: true, repeat: 1 }, 0.7)
    .from('[data-won]', { autoAlpha: 0, y: 18, scale: 0.8, duration: 0.5, ease: 'back.out(2)' }, 1.25)
    .from('[data-lost]', { autoAlpha: 0, y: 18, duration: 0.5, ease: 'expo.out' }, 1.4)
    .fromTo('[data-left]', { textContent: '1' }, { textContent: '0', snap: { textContent: 1 }, duration: 0.01 }, 1.25);
};

export function StockDemo() {
  const stage = useScene(stock);
  return (
    <div ref={stage} className={styles.stock}>
      <p className={styles.shelf}>
        Em estoque: <b data-left>0</b>
      </p>
      {[
        { who: 'Ana', won: true, answer: 'É sua' },
        { who: 'Bruno', won: false, answer: 'Acabou agora' },
      ].map(({ who, won, answer }) => (
        <div key={who}>
          <span>{who}</span>
          <span data-buy className={styles.buy}>
            Comprar
          </span>
          <strong {...(won ? { 'data-won': '' } : { 'data-lost': '' })}>{answer}</strong>
        </div>
      ))}
    </div>
  );
}

const watch: Scene = (timeline) => {
  timeline
    .fromTo('[data-pulse]', { strokeDashoffset: 1 }, { strokeDashoffset: 0.5, duration: 2, ease: 'none' })
    .fromTo('[data-up]', { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2 }, 1.9)
    .fromTo('[data-down]', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'back.out(2)' }, 2)
    .to('[data-pulse]', { strokeDashoffset: 0, duration: 2, ease: 'none' }, 2)
    .to('[data-down]', { autoAlpha: 0, duration: 0.2 }, 3.3)
    .fromTo('[data-back]', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'back.out(2)' }, 3.4);
};

export function WatchDemo() {
  const stage = useScene(watch);
  return (
    <div ref={stage} className={styles.watch}>
      <svg viewBox="0 0 900 140" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 62C40 50 60 78 100 66S170 44 210 60s60 22 100 6 60-14 90-2l22 0 16 66 88 0 16-66 24 0c40 14 60-18 100-6s60 20 100 4 74-14 134 2" />
        <path data-pulse pathLength="1" d="M0 62C40 50 60 78 100 66S170 44 210 60s60 22 100 6 60-14 90-2l22 0 16 66 88 0 16-66 24 0c40 14 60-18 100-6s60 20 100 4 74-14 134 2" />
      </svg>
      <p className={styles.status}>
        <span data-up>No ar, 203 ms</span>
        <span data-down>Fora do ar, 14h02</span>
        <span data-back>De volta em 25 s</span>
      </p>
    </div>
  );
}
