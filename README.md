# Portfólio de Wesley Junior

Site em Next.js com os meus projetos. Cada um aparece como um anúncio de tela cheia, na cor dele, com print, link do site no ar e link do código.

No ar: https://portfolio-eta-plum-95.vercel.app

## Como foi feito

- **Conteúdo fora do código da página.** Projetos em `src/content/projects.ts` e currículo em `src/content/resume.json`. O mesmo arquivo do currículo gera o PDF (`npm run curriculo`), então site e PDF nunca se contradizem.
- **A página existe sem JavaScript.** O servidor entrega todo o texto e as imagens. O GSAP só acrescenta movimento por cima, e nada disso liga para quem pede menos movimento no sistema.
- **As demonstrações são HTML e SVG.** A busca que perdoa erro, a divisão de Pix e a disputa pela última peça mostram regras que existem nos projetos, sem vídeo nem captura de tela.
- **Formulário que não vira spam.** A rota só escreve para mim, nunca para o endereço digitado, valida no servidor e limita tentativas.

## Rodar

Precisa de Node 22.

```sh
npm install
npm run dev
```

Abre em http://localhost:3109.

| Comando | O que faz |
|---|---|
| `npm test` | Confere o formulário e se todo projeto tem print, site e código |
| `npm run lint` | Confere o estilo do código |
| `npm run build` e `npm start` | Gera e serve a versão de produção |
| `npm run curriculo` | Refaz `public/curriculo.pdf` (precisa de [uv](https://docs.astral.sh/uv/)) |

## Variáveis de ambiente

| Nome | Para que serve |
|---|---|
| `GMAIL_USER`, `GMAIL_APP_PASSWORD` | Conta que recebe as mensagens. Sem as duas, o formulário some e fica o botão de e-mail |
| `SITE_URL` | Endereço público, usado nas prévias de link. Na Vercel, vale o domínio de produção |

O formulário aparece conforme as variáveis existentes no build.

## Limites conhecidos

- O limite de mensagens vale por instância da função.
- Os prints são imagens paradas. Depois de mudar um projeto, troque o arquivo em `public/prints`.
