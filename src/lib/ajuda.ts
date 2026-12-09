import ajudaData from "./ajuda.json";

/**
 * Central de ajuda: um artigo por função do sistema.
 *
 * Existe para a resposta da dúvida repetida virar um link que abre no celular,
 * sem login, direto do WhatsApp. Os textos ficam no JSON porque o
 * `scripts/prerender.mjs` também lê de lá para gerar o HTML, o title e o
 * sitemap de cada artigo: publicar um artigo novo é só acrescentar a entrada.
 *
 * Nos textos, **trecho** sai em negrito (nome de botão ou campo da tela).
 */

export interface HelpCategory {
  slug: string;
  title: string;
  description: string;
}

export interface HelpFaq {
  question: string;
  answer: string;
}

export interface HelpArticle {
  slug: string;
  category: string;
  title: string;
  /** Meta description e texto do card na busca. */
  description: string;
  /** Uma ou duas frases no topo do artigo. */
  summary: string;
  /** Onde a função fica, na web e no app. */
  where: string;
  steps: string[];
  /** Prints na pasta public/ajuda/<slug>/, um por passo (1.png, 2.png...). */
  images?: Record<string, string>;
  notes?: { title: string; items: string[] };
  faq: HelpFaq[];
  related: string[];
}

export const helpCategories: HelpCategory[] = ajudaData.categories;
export const helpArticles = ajudaData.articles as HelpArticle[];

export const helpPath = (slug: string) => `/ajuda/${slug}`;

export const findHelpArticle = (slug: string | undefined) =>
  helpArticles.find((article) => article.slug === slug);

export const articlesOf = (category: string) =>
  helpArticles.filter((article) => article.category === category);

/** Title da aba e do preview do WhatsApp. O prerender monta o mesmo texto. */
export const helpArticleTitle = (article: HelpArticle) =>
  `${article.title} | Ajuda H2O Gestão`;

/** Sem acento e minúsculo, para "caixa" achar "Caixa" e "fiado" achar "Fiado". */
const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

/**
 * Busca simples por palavras: o artigo entra se tiver todas elas em algum
 * lugar (título, resumo, passos ou dúvidas). Título conta mais na ordem.
 */
export const searchHelp = (query: string): HelpArticle[] => {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  return helpArticles
    .map((article) => {
      const title = normalize(article.title);
      const body = normalize(
        [
          article.description,
          article.summary,
          article.where,
          ...article.steps,
          ...(article.notes?.items ?? []),
          ...article.faq.flatMap((faq) => [faq.question, faq.answer]),
        ].join(" "),
      );
      if (!words.every((word) => title.includes(word) || body.includes(word))) {
        return null;
      }
      const score = words.filter((word) => title.includes(word)).length;
      return { article, score };
    })
    .filter((hit): hit is { article: HelpArticle; score: number } => hit !== null)
    .sort((a, b) => b.score - a.score)
    .map((hit) => hit.article);
};
