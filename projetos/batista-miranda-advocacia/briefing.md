# Briefing — Redesign Batista Miranda Advocacia

Site anterior: https://batistamiranda.adv.br/ (página única com âncoras
+ blog em `/blog`, sem estrutura de SEO). Reconstrução completa em
Astro + Tailwind, arquitetura de páginas reais (ver `CLAUDE.md`).

## Decisões tomadas com o cliente (Rickelson) durante o planejamento

1. Stack: Astro, ilhas React só onde há interatividade real.
2. Direito Tributário mantido como segunda área de atuação ativa
   (Direito Bancário é o foco principal e mais recente), mas a copy
   final depende de confirmação do Jaime — ver pendência 3 abaixo.
3. Logo: recebida em `public/images/logo.png` (cabeça de cavalo
   estilizada, azul-ciano). Cor exata amostrada do arquivo: `#00B9E2`,
   usada como `--color-brand-500` em `src/styles/global.css` (paleta
   inteira recalibrada a partir dela). Gerados automaticamente a partir
   do arquivo original: `public/images/logo-mark.png` (recorte justo,
   usado no header/footer) e os favicons (`favicon-16.png`,
   `favicon-32.png`, `favicon-180.png`). Pendência 4 resolvida — só falta
   confirmar se existe variação da logo pra fundo escuro, se for usar em
   algum contexto futuro.

## Pendências de confirmação antes de publicar

1. **Endereço físico** — "Rua Fradique Coutinho, 30/50, 3º andar,
   Pinheiros, São Paulo — SP" não aparece no site atual. Estruturado em
   `src/data/office.ts` com `confirmado: false`; só entra no JSON-LD e
   na página de contato depois de validado.
2. **Telefone fixo** — "(11) 3465-3486" não aparece no site atual (só o
   celular "(11) 95109-1986" está publicado). Confirmar qual é o
   principal e se ambos devem aparecer.
3. **Copy de Direito Tributário** — a página `/atuacao/direito-tributario`
   foi construída a partir de inferência do blog (8 dos 11 artigos,
   todos de 2020). Confirmar com o Jaime se a lista de serviços está
   correta e se a área segue realmente ativa.
4. **Logo — RESOLVIDA.** Recebida em `public/images/logo.png` e já
   conectada no header, footer e favicons. Falta apenas: (a) confirmar
   se existe uma variação da marca pra fundo escuro, caso o site venha
   a ter alguma seção escura futuramente; (b) se o cliente tiver o
   arquivo vetorial (SVG/AI) original, substituir o PNG por ele deixa a
   marca nítida em qualquer resolução — hoje é um recorte raster do
   arquivo enviado.
5. **OAB, formação, experiência e história do escritório** — nenhuma
   informação disponível hoje. `AutoridadeAdvogado.astro` já está pronto
   pra receber esses dados (variáveis `oab`, `formacao`,
   `anosExperiencia`), mas hoje renderiza só o nome do responsável.
6. **Política de privacidade / aviso legal** — inexistente hoje. Não
   linkado no rodapé até existir conteúdo real.
7. **Serviço de envio do formulário de contato** — v1 usa `mailto:`
   (sem backend). Definir Formspree/Resend/EmailJS ou outro serviço
   antes do go-live, se quiser envio direto sem abrir cliente de e-mail.
8. **Slugs dos 11 artigos migrados** — preservados via 301 (`redirects`
   em `astro.config.mjs`) dos padrões antigos do WordPress
   (`/AAAA/MM/DD/slug/`) para `/blog/[slug]`. Conferir se o Google já
   indexou alguma URL diferente das mapeadas.
9. **Domínio e deploy** — não bloqueia desenvolvimento, mas precisa ser
   decidido antes do go-live (Vercel com domínio próprio vs. subdomínio).

## Conteúdo migrado

Os 11 artigos do blog atual foram migrados com o corpo integral real
para `src/content/blog/*.md` (3 de Direito Bancário, 2025; 8 de Direito
Tributário, 2020). Nenhum texto foi inventado — pequenos ajustes de
formatação (parágrafos, `##` pra subtítulos) foram feitos, mas o
conteúdo é literal ao artigo original.
