import { toString } from "mdast-util-to-string";
import getReadingTime from "reading-time";

/**
 * Calcula tempo de leitura a partir do corpo real do artigo (contagem de
 * palavras), evitando campo manual no frontmatter. Resultado disponível
 * em `remarkPluginFrontmatter.minutesRead` via `render(entry)`.
 */
export function remarkReadingTime() {
  return (tree, { data }) => {
    const textOnPage = toString(tree);
    const readingTime = getReadingTime(textOnPage);
    data.astro.frontmatter.minutesRead = Math.max(1, Math.round(readingTime.minutes));
  };
}
