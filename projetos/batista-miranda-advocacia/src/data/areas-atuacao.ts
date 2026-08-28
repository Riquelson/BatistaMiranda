/**
 * Áreas de atuação. `confirmado: false` sinaliza copy construída a partir
 * de inferência da auditoria do site/blog atual, ainda sem validação
 * direta do Jaime — ver pendência #3 em `briefing.md`. Direito Bancário é
 * a única área hoje comunicada ativamente no site em produção; Direito
 * Tributário aparece só no histórico do blog (2020), mas foi mantida como
 * área ativa por decisão do cliente até nova confirmação.
 */

export interface AreaAtuacao {
  slug: string;
  categoria: "direito-bancario" | "direito-tributario";
  titulo: string;
  resumo: string;
  itens: string[];
  confirmado: boolean;
}

export const areasAtuacao: AreaAtuacao[] = [
  {
    slug: "direito-bancario",
    categoria: "direito-bancario",
    titulo: "Direito Bancário",
    resumo:
      "Atuação em conflitos entre clientes e instituições financeiras, com foco em bloqueios e encerramentos de conta e problemas relacionados ao PIX.",
    itens: [
      "Bloqueio de contas bancárias",
      "Encerramento unilateral de contas",
      "Exclusão de marcação de fraude na chave PIX",
      "Limitação de transações e movimentações",
      "Questões envolvendo instituições financeiras em geral",
    ],
    confirmado: true,
  },
  {
    slug: "direito-tributario",
    categoria: "direito-tributario",
    titulo: "Direito Tributário",
    resumo:
      "Atuação em contencioso e consultoria tributária, incluindo execução fiscal, autuações e recuperação de tributos pagos indevidamente.",
    itens: [
      "Execução fiscal",
      "Impugnação de Auto de Infração",
      "Recuperação e restituição de tributos",
      "Consultoria e planejamento tributário",
      "Contencioso administrativo e judicial fiscal",
    ],
    confirmado: false,
  },
];
