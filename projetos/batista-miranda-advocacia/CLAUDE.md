## Projeto: Batista Miranda Advocacia — redesign

Site institucional do escritório Batista Miranda Advocacia. Stack: Astro
+ Tailwind CSS v4 + ilhas React (menu mobile, busca do blog via Pagefind,
botão de WhatsApp). Ver `briefing.md` nesta pasta para o escopo completo,
as decisões de arquitetura e a lista de pendências de confirmação do
cliente antes de publicar.

Fonte única de verdade de dados de contato e áreas de atuação:
`src/data/office.ts` e `src/data/areas-atuacao.ts` — campos com
`confirmado: false` ainda não foram validados pelo Jaime e não devem
virar JSON-LD nem ser tratados como definitivos.

Depois de `npm run build`, rodar `npm run postbuild` (ou deixar o script
`postbuild` do `package.json` rodar automaticamente) para gerar o índice
de busca do Pagefind — sem isso a busca do blog fica indisponível mesmo
em produção.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
