export interface Project {
  slug: string;
  name: string;
  headline: string;
  text: string;
  inside: string;
  stack: readonly string[];
  site?: string;
  code: readonly { label: string; href: string }[];
  alt: string;
  facts?: readonly { value: string; label: string }[];
  colors: { back: string; ink: string; accent: string };
}

const repository = (name: string) => `https://github.com/WesleyFreitsz/${name}`;
const code = (name: string) => [{ label: 'Ver o código', href: repository(name) }];

export const mainProjects: readonly Project[] = [
  {
    slug: 'stemshits',
    name: 'Stemshits',
    headline: 'Adivinhe a música só pela bateria.',
    text: 'Jogo de adivinhar a música pelos instrumentos. São 383 músicas, e cada uma começa só com a bateria. Errou, entra mais um instrumento no palco.',
    inside:
      'Separar os instrumentos de uma gravação deixava a voz vazar na bateria e entregava a resposta. Troquei por MIDI, tocado por um sintetizador no próprio navegador.',
    stack: ['Next.js', 'Three.js', 'Web Audio'],
    site: 'https://stemshits.vercel.app',
    code: code('stemshits'),
    alt: 'Página inicial do Stemshits, com um palco em 3D, cortina vermelha, guitarras, bateria e órgão',
    facts: [
      { value: '383', label: 'músicas' },
      { value: '13', label: 'pacotes, de samba a rock' },
      { value: '5', label: 'instrumentos por rodada' },
    ],
    colors: { back: '#4a070b', ink: '#fdeed7', accent: '#ffb15c' },
  },
  {
    slug: 'mipo',
    name: 'Mipo',
    headline: 'A loja de jogos inteira no bolso.',
    text: 'App de uma loja de jogos de tabuleiro em Londrina. O cliente pede pelo cardápio, acompanha a comanda e conversa. A equipe recebe tudo ao vivo num tablet.',
    inside:
      'O app é usado de pé, no Wi-Fi da loja, então toque duplo e pedido reenviado são normais. Cada pedido leva uma chave, e o banco devolve o que já existe em vez de criar outro.',
    stack: ['React Native', 'NestJS', 'PostgreSQL', 'Socket.IO'],
    site: 'https://mipo-app.vercel.app',
    code: [
      { label: 'Código do app', href: repository('MIPO-App-Frontend') },
      { label: 'Código da API', href: repository('MIPO-App-Backend') },
    ],
    alt: 'Demonstração do app da Mipo, com a tela inicial no celular e uma mesa de jogo ilustrada',
    facts: [
      { value: '319', label: 'testes no app' },
      { value: '4', label: 'perfis de acesso' },
      { value: '1', label: 'toque para chamar o monitor' },
    ],
    colors: { back: '#f4c832', ink: '#1d1420', accent: '#7a1433' },
  },
  {
    slug: 'topfilmes',
    name: 'TopFilmes',
    headline: 'O próximo filme cabe na sua noite?',
    text: 'Os filmes mais bem votados do IMDb, uma busca que entende nome digitado errado e, para quem tem hora para dormir, a lista do que cabe no tempo de hoje.',
    inside:
      'A cada publicação, um script cruza o arquivo oficial de notas do IMDb com o TMDB e ordena por média ponderada, para uma nota alta com poucos votos não ficar em primeiro.',
    stack: ['Angular', 'FastAPI', 'Python', 'Three.js'],
    site: 'https://top-filmes.vercel.app',
    code: code('topfilmes-angular-fastapi'),
    alt: 'Ranking do TopFilmes, com rolos de película em 3D e Um Sonho de Liberdade em primeiro lugar',
    facts: [
      { value: '7.400', label: 'filmes no ranking' },
      { value: '25 mil', label: 'votos para entrar' },
      { value: '99', label: 'testes automatizados' },
    ],
    colors: { back: '#dcd6c9', ink: '#16130f', accent: '#7a3b10' },
  },
  {
    slug: 'fitmind',
    name: 'FitMind',
    headline: 'Escreva o que comeu. A balança faz a conta.',
    text: 'Diário de comida que se escreve como mensagem. Você digita o que comeu, confere o que ele entendeu e o alimento cai no prato da balança.',
    inside:
      'Funciona sem IA. Um leitor próprio entende quantidade, medida caseira e erro de digitação, e as calorias vêm da tabela da Unicamp. O modelo só ajuda no que sobrar e nunca inventa número.',
    stack: ['Angular', 'FastAPI', 'PostgreSQL', 'Three.js'],
    site: 'https://fitmind-ai-blue.vercel.app',
    code: code('fitmind-angular-fastapi'),
    alt: 'FitMind com uma balança de cozinha em 3D, comida no prato e a comanda do dia ao lado',
    facts: [
      { value: '656', label: 'alimentos na tabela' },
      { value: '34', label: 'exercícios' },
      { value: '0', label: 'calorias inventadas' },
    ],
    colors: { back: '#2b4522', ink: '#f6efdc', accent: '#f3bd66' },
  },
  {
    slug: 'altgeekstore',
    name: 'AltGeekStore',
    headline: 'Da estampa ao Pix, sem furo no estoque.',
    text: 'Demonstração de loja com os 16 produtos reais da AltGeekStore: estoque por tamanho, cupom, checkout, Pix simulado e painel de administração.',
    inside:
      'O navegador nunca diz quanto custa. O servidor relê preço, cupom e estoque numa transação, e a última peça só sai para uma pessoa, mesmo com duas comprando juntas.',
    stack: ['Next.js', 'Prisma', 'PostgreSQL', 'Three.js'],
    site: 'https://loja-altgeek-store.vercel.app',
    code: code('Loja-AltgeekStore'),
    alt: 'Capa da AltGeekStore, com adesivos, camiseta, caneca e um dado em 3D sobre uma cartela',
    facts: [
      { value: '16', label: 'produtos reais' },
      { value: '30 min', label: 'de reserva no pedido' },
      { value: 'R$ 0', label: 'cobrado na demonstração' },
    ],
    colors: { back: '#f3b6da', ink: '#35096b', accent: '#8a0f4f' },
  },
  {
    slug: 'tranquei',
    name: 'Tranquei',
    headline: 'Tranquei a porta? Tranquei.',
    text: 'Para quem sai de casa e fica na dúvida se trancou a porta. Cada item é um gesto que prende a atenção, e na rua um botão mostra o que você conferiu, com a hora.',
    inside:
      'Um registro velho que parece novo é pior do que nenhum. A resposta é uma função pura, com teste para cada caso, e o que foi pulado aparece como pulado.',
    stack: ['Flutter', 'Angular', 'Three.js'],
    site: 'https://tranquei.vercel.app',
    code: code('tranquei'),
    alt: 'Prévia do Tranquei, com uma casinha em 3D à tardinha e o app aberto no celular',
    facts: [
      { value: '20 s', label: 'para conferir a casa' },
      { value: '0', label: 'dado sai do aparelho' },
      { value: '3 dias', label: 'e as fotos se apagam' },
    ],
    colors: { back: '#14264a', ink: '#f3ead9', accent: '#f3bd72' },
  },
];

export const otherProjects: readonly Project[] = [
  {
    slug: 'rachai',
    name: 'Rachaí',
    headline: 'Dez dívidas na mesa. Quatro Pix no fim.',
    text: 'Conta de bar dividida justo. Cada um paga o que consumiu, e a mesa se acerta com o menor número de Pix.',
    inside: 'Dinheiro é centavo inteiro e a soma fecha sempre. O mínimo de transferências é conferido por força bruta nos testes.',
    stack: ['Angular', 'NestJS', 'Drizzle'],
    site: 'https://rachai-bar.vercel.app',
    code: code('rachai'),
    alt: 'Mesa de bar do Rachaí, com bolachas de chope, petiscos e a comanda ao lado',
    colors: { back: '#5c2a12', ink: '#fbeed6', accent: '#ffc163' },
  },
  {
    slug: 'vigia',
    name: 'Vigia',
    headline: 'O site caiu. O farol já avisou.',
    text: 'Um farol que avisa quando um site cai. Cada site é uma casa da vila, e a luz dela apaga quando ele sai do ar.',
    inside: 'O servidor visita endereços que outra pessoa digitou, então rede interna é bloqueada depois do DNS e em cada redirecionamento.',
    stack: ['Angular', 'Fastify', 'Drizzle'],
    site: 'https://vigia-farol.vercel.app',
    code: code('vigia'),
    alt: 'Vila à beira-mar do Vigia, à noite, com o facho do farol passando pelas casas',
    colors: { back: '#063b49', ink: '#e9f6f3', accent: '#ffd27a' },
  },
  {
    slug: 'miniblog',
    name: 'MiniBlog',
    headline: 'O comentário fica onde a dúvida nasceu.',
    text: 'Blog em que o comentário fica preso a um parágrafo e aparece na margem, como bilhete colado no caderno.',
    inside: 'Quando o autor edita o texto, a API reconhece cada parágrafo pelas palavras em comum, e o comentário continua no lugar.',
    stack: ['Angular', 'NestJS', 'PostgreSQL'],
    site: 'https://miniblog-sooty.vercel.app',
    code: code('miniblog'),
    alt: 'Caderno aberto do MiniBlog, com a lista de textos à esquerda e um texto à direita',
    colors: { back: '#1f3a94', ink: '#f4f1e8', accent: '#ffd84d' },
  },
  {
    slug: 'aranhaverso',
    name: 'Aranhaverso',
    headline: 'Sete dimensões, sete jeitos de imprimir.',
    text: 'Sete personagens em sete gibis 3D sobre uma mesa de desenhista. Cada dimensão imprime de um jeito.',
    inside: 'A página é HTML comum. A cena mede onde cada gibi está na tela e desenha o 3D exatamente ali.',
    stack: ['Next.js', 'Three.js', 'GLSL'],
    site: 'https://spiderverse-dio.vercel.app',
    code: code('Spiderverse-DIO'),
    alt: 'Sete capas de gibi do Aranhaverso espalhadas sobre uma base de corte verde',
    colors: { back: '#17483b', ink: '#f4f6ea', accent: '#ffd23c' },
  },
];

export const projects: readonly Project[] = [...mainProjects, ...otherProjects];
