import Image from 'next/image';
import type { CSSProperties } from 'react';
import { ContactForm } from '../contact/contact-form';
import { mainProjects, otherProjects, projects, type Project } from '../content/projects';
import resume from '../content/resume.json';
import { ChatDemo, SearchDemo, SplitDemo, StockDemo, WatchDemo } from '../demos/demos';
import { Motion } from '../motion/motion';
import styles from './page.module.css';

const { LinkedIn: linkedin, GitHub: github } = resume.links;

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: resume.name,
  jobTitle: 'Desenvolvedor full stack',
  worksFor: { '@type': 'Organization', name: resume.jobs[0].company },
  address: { '@type': 'PostalAddress', addressLocality: 'Londrina', addressRegion: 'PR', addressCountry: 'BR' },
  sameAs: [linkedin, github],
};

const NUMBERS = [
  { count: 10, label: 'projetos no ar, todos com código aberto' },
  { count: 900, sign: '+', label: 'testes automatizados nesses projetos' },
  { count: 6, label: 'experiências profissionais desde 2022' },
  { count: 4, label: 'linguagens na bagagem: TypeScript, Python, C# e Java' },
];

const TOOLS = [
  ['Angular', 'React', 'Next.js', 'React Native', 'Flutter', 'Three.js', 'TypeScript', 'Tailwind CSS'],
  ['NestJS', 'FastAPI', '.NET', 'PostgreSQL', 'Redis', 'Docker', 'AWS', 'Claude e MCP'],
];

const WALL = [
  [0, 3, 6, 9, 2, 5],
  [4, 7, 1, 8, 0, 3],
  [2, 5, 9, 6, 4, 1],
].map((row) => row.map((index) => projects[index]));

const colorsOf = ({ colors }: Project) => ({ '--back': colors.back, '--ink': colors.ink, '--accent': colors.accent, '--button': colors.ink, '--button-ink': colors.back }) as CSSProperties;

function Links({ site, code }: Pick<Project, 'site' | 'code'>) {
  return (
    <div className={styles.links}>
      <a className="button main" href={site} target="_blank" rel="noopener">
        Abrir o site
      </a>
      {code.map(({ label, href }) => (
        <a key={href} className="button" href={href} target="_blank" rel="noopener">
          {label}
        </a>
      ))}
    </div>
  );
}

function Ad({ project }: { project: Project }) {
  const { slug, name, headline, text, inside, stack, site, code, alt, facts = [] } = project;
  return (
    <article className={styles.ad} id={slug} data-ad style={colorsOf(project)}>
      <div className={styles.adBody}>
        <div className={styles.adText}>
          <p className={styles.adName}>{name}</p>
          <h3 data-title>{headline}</h3>
          <p>{text}</p>
          <p className={styles.inside}>{inside}</p>
          <dl className={styles.facts}>
            {facts.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.stack}>{stack.join(', ')}</p>
          <Links {...{ site, code }} />
        </div>
        <a className={styles.adPrint} href={site} target="_blank" rel="noopener" aria-label={`Abrir o site ${name}`}>
          <Image data-ad-print src={`/prints/${slug}.webp`} alt={alt} width={1280} height={800} sizes="(min-width: 900px) 62vw, 94vw" />
        </a>
      </div>
    </article>
  );
}

function Slide({ project }: { project: Project }) {
  const { slug, name, headline, text, inside, stack, site, code, alt } = project;
  return (
    <article className={styles.slide} id={slug} style={colorsOf(project)}>
      <a className={styles.slidePrint} href={site} target="_blank" rel="noopener" aria-label={`Abrir o site ${name}`}>
        <Image data-drift src={`/prints/${slug}.webp`} alt={alt} width={1280} height={800} sizes="(min-width: 900px) 46vw, 94vw" />
      </a>
      <div className={styles.slideText}>
        <p className={styles.adName}>{name}</p>
        <h3>{headline}</h3>
        <p>{text}</p>
        <p className={styles.inside}>{inside}</p>
        <p className={styles.stack}>{stack.join(', ')}</p>
        <Links {...{ site, code }} />
      </div>
    </article>
  );
}

export default function Home() {
  const canWrite = Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);
  return (
    <Motion>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <header className={styles.bar}>
        <a className={styles.name} href="#inicio">
          Wesley <span>&nbsp;Junior</span>
        </a>
        <nav aria-label="Principal">
          <a href="#projetos">Projetos</a>
          <a href="#experiencia">Experiência</a>
          <a className={styles.call} href="#contato">
            Contato
          </a>
        </nav>
      </header>

      <main>
        <section id="inicio" className={styles.hero} data-hero>
          <div className={styles.screen}>
            <div className={styles.wallView} aria-hidden="true">
              <div className={styles.wall} data-wall>
                {WALL.map((row, index) => (
                  <div key={index} className={styles.row} data-row={index % 2 ? 'even' : 'odd'}>
                    {row.map(({ slug }) => (
                      <Image key={slug} src={`/prints/${slug}.webp`} alt="" width={640} height={400} sizes="(min-width: 900px) 34vw, 60vw" />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.shade} data-hero-shade />
            <Image
              data-hero-face
              className={styles.face}
              src="/perfil.jpg"
              alt="Retrato de Wesley Junior, de óculos redondos e camisa polo preta"
              width={781}
              height={818}
              sizes="(min-width: 900px) 52vw, 100vw"
              priority
            />
            <div className={styles.pitch} data-hero-text>
              <h1>
                <span>Software que</span> <span>dá gosto</span> <span>de usar.</span>
              </h1>
              <p>
                Sou Wesley Junior, desenvolvedor full stack em Londrina. Faço do banco de dados à tela, com teste, deploy e acabamento. Hoje, na
                Fortmobile.
              </p>
              <div className={styles.links}>
                <a className="button main" href="#projetos">
                  Ver os projetos
                </a>
                <a className="button" href="/curriculo.pdf" target="_blank">
                  Currículo
                </a>
                <a className="button" href={github} target="_blank" rel="noopener">
                  GitHub
                </a>
                <a className="button" href={linkedin} target="_blank" rel="noopener">
                  LinkedIn
                </a>
              </div>
            </div>
            <div className={styles.claim} data-hero-claim>
              <p className={styles.big}>Dez projetos no ar.</p>
              <p>Jogo, loja, app, ranking, farol. Abra qualquer um agora.</p>
            </div>
          </div>
        </section>

        <section className={styles.numbers} aria-label="Em números">
          {NUMBERS.map(({ count, sign, label }) => (
            <p key={label}>
              <strong>
                <span data-count={count}>{count}</span>
                {sign}
              </strong>
              {label}
            </p>
          ))}
        </section>

        <section className={styles.detail} aria-labelledby="detalhe">
          <h2 id="detalhe" data-title>
            O detalhe é que vende.
          </h2>
          <div className={styles.bento} data-rise>
            <article className={styles.tileChat}>
              <h3>Nota fiscal por mensagem</h3>
              <p>Na Fortmobile, o cliente escreve no WhatsApp e a nota sai. A IA entende o pedido, e as regras fiscais conferem antes de emitir.</p>
              <ChatDemo />
            </article>
            <article className={styles.tileSearch}>
              <h3>Busca que perdoa o dedo</h3>
              <p>No TopFilmes, digitar errado também acha o filme certo.</p>
              <SearchDemo />
            </article>
            <article className={styles.tileSplit}>
              <h3>Menos Pix, mesma conta</h3>
              <p>O Rachaí acha o menor número de pagamentos que zera a mesa.</p>
              <SplitDemo />
            </article>
            <article className={styles.tileStock}>
              <h3>A última peça sai uma vez só</h3>
              <p>Na AltGeekStore, dois cliques juntos nunca vendem o mesmo item.</p>
              <StockDemo />
            </article>
            <article className={styles.tileWatch}>
              <h3>Caiu, avisou</h3>
              <p>O Vigia só declara queda depois de conferir duas vezes, e avisa quando o site volta.</p>
              <WatchDemo />
            </article>
          </div>
        </section>

        <section id="projetos" aria-labelledby="projetos-titulo">
          <header className={styles.opening}>
            <h2 id="projetos-titulo" data-title>
              Seis campanhas, um desenvolvedor.
            </h2>
            <p>Cada projeto resolve um problema de verdade, tem cara própria e está no ar.</p>
          </header>
          {mainProjects.map((project) => (
            <Ad key={project.slug} project={project} />
          ))}
          <div className={styles.strip} data-strip>
            <div className={styles.track} data-track>
              <h2 className={styles.stripTitle}>E tem mais quatro.</h2>
              {otherProjects.map((project) => (
                <Slide key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section id="experiencia" className={styles.career} aria-labelledby="experiencia-titulo">
          <div className={styles.careerHead}>
            <h2 id="experiencia-titulo" data-title>
              Experiência que se mede em produção.
            </h2>
            <a className="button main" href="/curriculo.pdf" target="_blank">
              Abrir o currículo
            </a>
          </div>
          <div className={styles.jobs} data-jobs>
            <span className={styles.line} data-line aria-hidden="true" />
            <ol>
              {resume.jobs.map(({ company, role, start, end, items, stack }) => (
              <li key={company}>
                <div className={styles.when}>
                  <h3>{company}</h3>
                  <p>{role}</p>
                  <p>{end === 'Atual' ? `Desde ${start}` : `${start} a ${end}`}</p>
                </div>
                <div className={styles.did} data-rise>
                  <ul>
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className={styles.stack}>{stack.join(', ')}</p>
                </div>
              </li>
            ))}
            </ol>
          </div>
          <dl className={styles.school} data-rise>
            <div>
              <dt>Formação</dt>
              {resume.education.map(({ course, school, period }) => (
                <dd key={course}>
                  {course}, {school}, {period}
                </dd>
              ))}
            </div>
            <div>
              <dt>Certificados e cursos</dt>
              {[...resume.certificates, ...resume.courses].map((item) => (
                <dd key={item}>{item}</dd>
              ))}
            </div>
            <div>
              <dt>Idiomas</dt>
              {resume.languages.map((language) => (
                <dd key={language}>{language}</dd>
              ))}
            </div>
          </dl>
        </section>

        <section className={styles.tools} aria-label="Ferramentas">
          {TOOLS.map((row) => (
            <p key={row[0]} data-tools>
              {[...row, ...row].map((tool, index) => (
                <span key={index} aria-hidden={index >= row.length || undefined}>
                  {tool}
                </span>
              ))}
            </p>
          ))}
        </section>

        <section id="contato" className={styles.contact} aria-labelledby="contato-titulo">
          <div data-rise>
            <h2 id="contato-titulo">Tem uma ideia? Eu ponho no ar.</h2>
            <p>Vaga, projeto ou dúvida: conte o que você precisa. Respondo por e-mail.</p>
            <div className={styles.links}>
              <a className="button main" href={`mailto:${resume.email}`}>
                Escrever um e-mail
              </a>
              <a className="button" href={linkedin} target="_blank" rel="noopener">
                LinkedIn
              </a>
              <a className="button" href={github} target="_blank" rel="noopener">
                GitHub
              </a>
            </div>
          </div>
          {canWrite && <ContactForm />}
        </section>
      </main>

      <footer className={styles.footer}>
        <p>Wesley Junior, Londrina, Paraná. Projetos de portfólio, sem fins comerciais.</p>
        <a className="button" href="https://github.com/WesleyFreitsz/Portfolio" target="_blank" rel="noopener">
          Código desta página
        </a>
      </footer>
    </Motion>
  );
}
