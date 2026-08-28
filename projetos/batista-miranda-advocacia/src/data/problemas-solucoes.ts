/**
 * Seção "Problema → Solução" da home — situações em linguagem do
 * cliente leigo, cada uma linkando pra área de atuação correspondente
 * (`src/data/areas-atuacao.ts`). Frases herdadas diretamente do
 * briefing do escritório, não inventadas.
 */

export interface ProblemaSolucao {
  problema: string;
  areaSlug: "direito-bancario" | "direito-tributario";
}

export const problemasSolucoes: ProblemaSolucao[] = [
  { problema: "Minha conta bancária foi bloqueada", areaSlug: "direito-bancario" },
  { problema: "Meu banco encerrou minha conta sem explicação", areaSlug: "direito-bancario" },
  { problema: "Meu PIX aparece com alerta de fraude", areaSlug: "direito-bancario" },
  { problema: "Não consigo movimentar meu dinheiro", areaSlug: "direito-bancario" },
  { problema: "Recebi uma execução fiscal", areaSlug: "direito-tributario" },
  { problema: "Minha empresa está pagando tributos indevidamente", areaSlug: "direito-tributario" },
];
