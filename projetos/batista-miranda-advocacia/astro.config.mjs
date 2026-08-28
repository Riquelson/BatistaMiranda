// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

import { remarkReadingTime } from './src/lib/remark-reading-time.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://batistamiranda.adv.br',
  integrations: [react(), sitemap(), mdx()],
  markdown: {
    remarkPlugins: [remarkReadingTime]
  },
  vite: {
    plugins: [tailwindcss()]
  },
  redirects: {
    // URLs do WordPress antigo (padrão /AAAA/MM/DD/slug/) preservadas como
    // 301 pro novo /blog/[slug] — evita perder SEO/backlinks já indexados.
    '/2025/05/25/conta-encerrada-em-razao-de-irregularidades-identificadas-em-seu-perfil':
      '/blog/conta-encerrada-irregularidades-perfil',
    '/2025/05/25/bloqueios-de-contas-da-pagseguro': '/blog/bloqueios-conta-pagseguro',
    '/2025/05/25/meu-pix-esta-com-mensagem-de-fraude-o-que-significa':
      '/blog/pix-mensagem-fraude-o-que-significa',
    '/2020/06/12/recebi-uma-citacao-de-execucao-fiscal-mas-nao-sou-mais-socio-da-empresa-o-que-fazer':
      '/blog/citacao-execucao-fiscal-nao-sou-mais-socio',
    '/2020/06/07/carro-arrematado-em-leilao-devo-pagar-o-ipva-e-o-iptu-de-imovel':
      '/blog/carro-arrematado-leilao-ipva-iptu',
    '/2020/05/30/lojas-renner-uma-aula-de-gestao-fiscal': '/blog/lojas-renner-gestao-fiscal',
    '/2020/05/21/restaurante-o-fisco-esta-te-lesando': '/blog/restaurante-fisco-esta-te-lesando',
    '/2020/05/14/templos-religiosos-tem-isencao-de-iptu-em-imoveis-alugados':
      '/blog/templos-religiosos-isencao-iptu-imoveis-alugados',
    '/2020/05/14/tfe-tfa-tla-tfilf-tfs-e-outras-taxas-quando-a-cobranca-pode-ser-feita':
      '/blog/tfe-tfa-tla-tfilf-tfs-outras-taxas',
    '/2020/05/14/empregador-o-inss-esta-te-enganando': '/blog/empregador-inss-esta-te-enganando',
    '/2020/05/14/a-importancia-da-impugnacao-ao-auto-de-infracao':
      '/blog/importancia-impugnacao-auto-infracao'
  }
});