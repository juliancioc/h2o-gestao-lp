import { useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, ChevronRight, Search } from "lucide-react";
import Seo from "@/components/Seo";
import HelpLayout from "@/components/ajuda/HelpLayout";
import { helpCategoryIcon } from "@/components/ajuda/categoryIcon";
import { Input } from "@/components/ui/input";
import {
  articlesOf,
  helpArticles,
  helpCategories,
  helpPath,
  searchHelp,
  type HelpArticle,
  type HelpCategory,
} from "@/lib/ajuda";

/**
 * Reparte as categorias em duas colunas, cada uma na coluna mais curta até
 * ali (peso: cabeçalho + artigos), mantendo a ordem dentro de cada coluna.
 */
const splitInColumns = (categories: HelpCategory[]) => {
  const columns: { category: HelpCategory; order: number }[][] = [[], []];
  const heights = [0, 0];
  categories.forEach((category, order) => {
    const target = heights[0] <= heights[1] ? 0 : 1;
    columns[target].push({ category, order });
    heights[target] += 2 + articlesOf(category.slug).length;
  });
  return columns;
};

const ArticleLink = ({
  article,
  showIcon = false,
}: {
  article: HelpArticle;
  showIcon?: boolean;
}) => {
  const Icon = helpCategoryIcon(article.category);
  return (
    <Link
      to={helpPath(article.slug)}
      className="group flex items-center gap-3 rounded-xl px-3 py-3 -mx-3 hover:bg-accent/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {showIcon && (
        <span className="w-9 h-9 shrink-0 rounded-lg bg-accent/50 text-accent-foreground flex items-center justify-center">
          <Icon className="w-4 h-4" />
        </span>
      )}
      <span className="flex-1 min-w-0">
        <span className="block font-semibold text-foreground group-hover:text-primary transition-colors">
          {article.title}
        </span>
        <span className="block text-sm text-muted-foreground mt-0.5 leading-relaxed">
          {article.summary}
        </span>
      </span>
      <ChevronRight className="w-4 h-4 shrink-0 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
    </Link>
  );
};

/**
 * Lista da central de ajuda, agrupada por área do sistema, com busca.
 *
 * A busca roda no navegador sobre o próprio JSON dos artigos: são poucas
 * dezenas, e assim ela funciona sem servidor e na hora. O HTML do build sai
 * com a busca vazia, ou seja, com todos os artigos e os links para eles.
 */
const AjudaIndex = () => {
  const [query, setQuery] = useState("");
  const searching = query.trim().length > 0;
  const results = searching ? searchHelp(query) : [];
  const categories = helpCategories.filter(
    (category) => articlesOf(category.slug).length > 0,
  );
  const columns = splitInColumns(categories);

  return (
    <>
      <Seo path="/ajuda" />

      <HelpLayout backTo="/" backLabel="Voltar ao site" centered>
        <section className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-accent/50 via-accent/20 to-background">
          <div className="absolute -top-40 -right-32 w-[520px] h-[520px] rounded-full bg-secondary/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-48 -left-40 w-[420px] h-[420px] rounded-full bg-primary/10 blur-3xl pointer-events-none" />

          <div className="relative container mx-auto px-4 pt-12 pb-12 md:pt-20 md:pb-16">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-card/80 border border-border/70 text-primary text-sm font-semibold mb-5 shadow-soft">
                <BookOpen className="w-4 h-4" />
                Central de ajuda
              </span>
              <h1 className="text-[2.25rem] leading-[1.1] md:text-6xl font-heading font-bold tracking-tight text-foreground mb-4">
                Como podemos <span className="text-gradient">ajudar?</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
                Passo a passo das principais funções do H2O Gestão, no
                computador e no aplicativo.
              </p>
              <div className="relative max-w-2xl mx-auto">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-primary pointer-events-none" />
                <Input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Busque: fechar caixa, fiado, entregador..."
                  aria-label="Buscar na central de ajuda"
                  className="h-14 md:h-16 pl-14 text-base md:text-lg rounded-2xl bg-card border-border/70 shadow-medium"
                />
              </div>

              {!searching && (
                <div className="flex flex-wrap justify-center gap-2 mt-6">
                  {categories.map((category) => {
                    const Icon = helpCategoryIcon(category.slug);
                    return (
                      <a
                        key={category.slug}
                        href={`#${category.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-card/80 border border-border/70 px-3.5 py-1.5 text-sm font-medium text-foreground/80 hover:text-primary hover:border-primary/40 transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5 text-primary" />
                        {category.title}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 pt-10 md:pt-14">
          {searching ? (
            <div className="max-w-3xl mx-auto">
              <p className="text-sm text-muted-foreground mb-4">
                {results.length === 0
                  ? "Nenhum artigo com essas palavras. Tente outra palavra ou fale com o suporte logo abaixo."
                  : `${results.length} ${results.length === 1 ? "artigo encontrado" : "artigos encontrados"}`}
              </p>
              {results.length > 0 && (
                <div className="rounded-2xl border border-border bg-card px-5 py-2 shadow-soft">
                  {results.map((article) => (
                    <ArticleLink
                      key={article.slug}
                      article={article}
                      showIcon
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <>
              <p className="text-sm text-muted-foreground mb-6">
                {helpArticles.length} artigos em {categories.length} áreas do
                sistema
              </p>
              {/*
                Duas colunas independentes no desktop: numa grade, o cartão
                curto ao lado do comprido deixava um buraco embaixo. No celular
                as colunas somem (contents) e o order devolve a ordem original.
              */}
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                {columns.map((column, columnIndex) => (
                  <div
                    key={columnIndex}
                    className="contents lg:flex lg:flex-1 lg:min-w-0 lg:flex-col lg:gap-6"
                  >
                    {column.map(({ category, order }) => {
                      const Icon = helpCategoryIcon(category.slug);
                      const articles = articlesOf(category.slug);
                      return (
                        <div
                          key={category.slug}
                          id={category.slug}
                          style={{ order }}
                          className="scroll-mt-6 rounded-2xl border border-border bg-card p-5 md:p-6 shadow-soft"
                        >
                          <div className="flex items-start gap-4 mb-3">
                            <span className="w-12 h-12 shrink-0 rounded-2xl bg-gradient-hero text-primary-foreground flex items-center justify-center shadow-medium">
                              <Icon className="w-6 h-6" />
                            </span>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground">
                                  {category.title}
                                </h2>
                                <span className="rounded-full bg-accent/60 text-accent-foreground text-xs font-semibold px-2 py-0.5">
                                  {articles.length}
                                </span>
                              </div>
                              <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                                {category.description}
                              </p>
                            </div>
                          </div>
                          <div className="border-t border-border/60 pt-2 px-3">
                            {articles.map((article) => (
                              <ArticleLink
                                key={article.slug}
                                article={article}
                              />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      </HelpLayout>
    </>
  );
};

export default AjudaIndex;
