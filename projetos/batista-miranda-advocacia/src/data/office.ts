/**
 * Fonte única de verdade dos dados institucionais e de contato.
 *
 * `confirmado: false` bloqueia o campo de aparecer em JSON-LD estruturado
 * (onde a exposição pública é mais sensível que na própria página) — ver
 * uso em `src/components/seo/JsonLd.astro`. Marcar como `true` somente
 * depois de confirmação explícita do Jaime.
 *
 * Telefone celular, e-mail, Instagram e LinkedIn já estavam publicados no
 * site atual (batistamiranda.adv.br) e por isso entram como confirmados.
 * Telefone fixo e endereço físico foram fornecidos à parte e ainda não
 * aparecem no site em produção — tratados como pendentes até o Jaime
 * validar.
 */

interface ContactField<T> {
  value: T;
  confirmado: boolean;
}

export const office = {
  nome: "Batista Miranda Advocacia",
  responsavel: "Jaime Batista Miranda",
  slogan: "Entender, adaptar e evoluir!",

  contato: {
    email: { value: "jaime@batistamiranda.adv.br", confirmado: true } satisfies ContactField<string>,
    telefoneCelular: { value: "+55 11 95109-1986", confirmado: true } satisfies ContactField<string>,
    telefoneFixo: { value: "+55 11 3465-3486", confirmado: false } satisfies ContactField<string>,
    whatsapp: { value: "5511951091986", confirmado: true } satisfies ContactField<string>,
    instagram: { value: "@jaimemiranda.adv", confirmado: true } satisfies ContactField<string>,
    linkedin: {
      value: "https://www.linkedin.com/in/jaime-batista-miranda-3b883065/",
      confirmado: true,
    } satisfies ContactField<string>,
  },

  endereco: {
    logradouro: "Rua Fradique Coutinho, 30/50, 3º andar",
    bairro: "Pinheiros",
    cidade: "São Paulo",
    estado: "SP",
    confirmado: false,
  },
} as const;

export type Office = typeof office;
