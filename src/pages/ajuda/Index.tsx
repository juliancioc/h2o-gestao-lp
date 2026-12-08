import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Search } from "lucide-react";
import Seo from "@/components/Seo";
import HelpLayout from "@/components/ajuda/HelpLayout";
import { Input } from "@/components/ui/input";
import {
  articlesOf,
  helpCategories,
  helpPath,
  searchHelp,
  type HelpArticle,
} from "@/lib/ajuda";

const ArticleLink = ({ article }: { article: HelpArticle }) => (
  <Link
    to={helpPath(article.slug)}
    className="group flex items-center gap-3 py-3 border-b border-border/60 last:border-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
  >
    <span className="flex-1">
      <span className="block font-medium text-foreground group-hover:text-primary transition-colors">
        {article.title}
      </span>
      <span className="block text-sm text-muted-foreground mt-0.5">
        {article.summary}
      </span>
    </span>
    <ChevronRight className="w-4 h-4 shrink-0 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
  </Link>
);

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

  return (
    <>
      <Seo path="/ajuda" />

      <HelpLayout backTo="/" backLabel="Voltar ao site">
        <section className="relative overflow-hidden pt-12 pb-8 md:pt-16 md:pb-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/30 rounded-full blur-3xl -z-10" />
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-4">
                Central de ajuda
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
                Como podemos <span className="text-gradient">ajudar?</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Passo a passo das principais funções do H2O Gestão, no
                computador e no aplicativo.
              </p>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                <Input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Busque: fechar caixa, fiado, entregador..."
                  aria-label="Buscar na central de ajuda"
                  className="h-14 pl-12 text-base rounded-xl bg-card"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4">
          {searching ? (
            <div className="max-w-3xl">
              <p className="text-sm text-muted-foreground mb-2">
                {results.length === 0
                  ? "Nenhum artigo com essas palavras. Tente outra palavra ou fale com o suporte logo abaixo."
                  : `${results.length} ${results.length === 1 ? "artigo encontrado" : "artigos encontrados"}`}
              </p>
              <div>
                {results.map((article) => (
                  <ArticleLink key={article.slug} article={article} />
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-10">
              {categories.map((category) => (
                <div key={category.slug} id={category.slug}>
                  <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground">
                    {category.title}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1 mb-2">
                    {category.description}
                  </p>
                  <div>
                    {articlesOf(category.slug).map((article) => (
                      <ArticleLink key={article.slug} article={article} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </HelpLayout>
    </>
  );
};

export default AjudaIndex;
