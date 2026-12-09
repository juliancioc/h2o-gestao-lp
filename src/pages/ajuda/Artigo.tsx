import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Check,
  ChevronRight,
  Clock,
  HelpCircle,
  Lightbulb,
  Link2,
  ListChecks,
  MapPin,
  Share2,
} from "lucide-react";
import { toast } from "sonner";
import Seo from "@/components/Seo";
import HelpLayout from "@/components/ajuda/HelpLayout";
import RichText from "@/components/ajuda/RichText";
import { helpCategoryIcon } from "@/components/ajuda/categoryIcon";
import { Button } from "@/components/ui/button";
import NotFound from "@/pages/NotFound";
import {
  findHelpArticle,
  helpArticleTitle,
  helpCategories,
  helpPath,
} from "@/lib/ajuda";

const SITE_URL = "https://h2ogestao.com.br";

/** FAQPage com as dúvidas do artigo. O prerender escreve o mesmo bloco. */
const faqJsonLd = (faq: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer.replace(/\*\*/g, ""),
    },
  })),
});

/**
 * Um artigo da central de ajuda.
 *
 * Os botões de compartilhar existem para quem dá suporte: em vez de explicar
 * de novo no WhatsApp, manda o link. O preview do link mostra o título e o
 * resumo, que o prerender escreve no HTML de cada artigo.
 */
const AjudaArtigo = () => {
  const { slug } = useParams();
  const article = findHelpArticle(slug);

  const jsonLd = useMemo(
    () => (article && article.faq.length > 0 ? faqJsonLd(article.faq) : undefined),
    [article],
  );

  if (!article) return <NotFound />;

  const path = helpPath(article.slug);
  const url = `${SITE_URL}${path}`;
  const category = helpCategories.find((item) => item.slug === article.category);
  const related = article.related
    .map((relatedSlug) => findHelpArticle(relatedSlug))
    .filter((item) => item !== undefined);

  const shareOnWhatsapp = `https://wa.me/?text=${encodeURIComponent(
    `${article.title}: ${url}`,
  )}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Link copiado");
    } catch {
      toast.error("Não deu para copiar. Copie o endereço da barra do navegador.");
    }
  };

  const CategoryIcon = helpCategoryIcon(category?.slug);
  // Leitura em voz de quem lê devagar no celular: ~180 palavras por minuto.
  const words = [article.summary, ...article.steps, ...article.faq.map((f) => f.answer)]
    .join(" ")
    .split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 180));

  return (
    <>
      <Seo
        path={path}
        title={helpArticleTitle(article)}
        description={article.description}
        jsonLd={jsonLd}
      />

      <HelpLayout backTo="/ajuda" backLabel="Central de ajuda">
        <article>
          <header className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-accent/50 via-accent/20 to-background">
            <div className="absolute -top-40 -right-32 w-[520px] h-[520px] rounded-full bg-secondary/20 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-48 -left-40 w-[420px] h-[420px] rounded-full bg-primary/10 blur-3xl pointer-events-none" />

            <div className="relative container mx-auto px-4 pt-8 pb-10 md:pt-12 md:pb-14">
              <div className="max-w-3xl">
                <nav
                  aria-label="Você está em"
                  className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground mb-6"
                >
                  <Link to="/ajuda" className="hover:text-primary transition-colors">
                    Ajuda
                  </Link>
                  {category && (
                    <>
                      <ChevronRight className="w-3.5 h-3.5" />
                      <Link
                        to={`/ajuda#${category.slug}`}
                        className="hover:text-primary transition-colors"
                      >
                        {category.title}
                      </Link>
                    </>
                  )}
                </nav>

                <div className="flex items-center gap-3 mb-5">
                  <span className="w-11 h-11 rounded-2xl bg-gradient-hero text-primary-foreground flex items-center justify-center shadow-medium">
                    <CategoryIcon className="w-5 h-5" />
                  </span>
                  {category && (
                    <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                      {category.title}
                    </span>
                  )}
                </div>

                <h1 className="text-[2rem] leading-[1.15] md:text-5xl md:leading-[1.1] font-heading font-bold tracking-tight text-foreground mb-4">
                  {article.title}
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
                  {article.summary}
                </p>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground mb-8">
                  <span className="inline-flex items-center gap-1.5">
                    <ListChecks className="w-4 h-4 text-primary" />
                    {article.steps.length} passos
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-primary" />
                    {minutes} min de leitura
                  </span>
                </div>

                <div className="flex items-start gap-3 rounded-2xl bg-card/90 backdrop-blur border border-border/70 shadow-soft px-4 py-4 md:px-5">
                  <span className="w-9 h-9 shrink-0 rounded-xl bg-accent/60 text-accent-foreground flex items-center justify-center">
                    <MapPin className="w-[18px] h-[18px]" />
                  </span>
                  <p className="text-sm md:text-[15px] text-foreground/90 leading-relaxed pt-1.5">
                    <span className="font-semibold text-foreground">Onde fica:</span>{" "}
                    {article.where}
                  </p>
                </div>
              </div>
            </div>
          </header>

          <div className="container mx-auto px-4 pt-10 md:pt-14">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,48rem)_18rem] lg:justify-between">
              <div className="min-w-0">
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-8">
                  Passo a passo
                </h2>
                <ol className="mb-14">
                  {article.steps.map((step, index) => {
                    const image = article.images?.[String(index + 1)];
                    const last = index === article.steps.length - 1;
                    return (
                      <li key={index} className="relative flex gap-4 md:gap-5 pb-8 last:pb-0">
                        {/* Linha que liga um passo ao próximo. */}
                        {!last && (
                          <span
                            aria-hidden
                            className="absolute left-[19px] top-11 bottom-0 w-0.5 rounded-full bg-gradient-to-b from-primary/30 to-border"
                          />
                        )}
                        <span className="relative z-10 w-10 h-10 shrink-0 rounded-full bg-gradient-hero text-primary-foreground font-heading font-bold flex items-center justify-center shadow-medium ring-4 ring-background">
                          {index + 1}
                        </span>
                        <div className="flex-1 min-w-0 pt-2">
                          <p className="text-foreground/85 text-[17px] leading-relaxed">
                            <RichText text={step} />
                          </p>
                          {image && (
                            <div className="mt-4 inline-block max-w-full rounded-2xl bg-gradient-to-br from-accent/60 to-muted p-1.5 md:p-2 shadow-soft">
                              <img
                                src={image}
                                alt={`Passo ${index + 1}: ${step.replace(/\*\*/g, "")}`}
                                loading="lazy"
                                // Altura limitada: print de celular, em pé, não pode
                                // ocupar a tela toda; o da web, deitado, fica na largura.
                                className="block w-auto max-w-full max-h-[540px] rounded-xl border border-border/60 bg-card"
                              />
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>

                {article.notes && (
                  <section className="relative overflow-hidden rounded-2xl border border-primary/15 bg-gradient-card p-5 md:p-7 mb-14 shadow-soft">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                        <Lightbulb className="w-5 h-5" />
                      </span>
                      <h2 className="text-lg md:text-xl font-heading font-bold text-foreground">
                        {article.notes.title}
                      </h2>
                    </div>
                    <ul className="space-y-2.5">
                      {article.notes.items.map((item, index) => (
                        <li key={index} className="flex gap-3 text-foreground/85 leading-relaxed">
                          <Check className="w-4 h-4 mt-1 shrink-0 text-primary" />
                          <span>
                            <RichText text={item} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {article.faq.length > 0 && (
                  <section className="mb-4">
                    <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-6">
                      Dúvidas comuns
                    </h2>
                    <div className="space-y-3">
                      {article.faq.map((item) => (
                        <div
                          key={item.question}
                          className="rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-soft"
                        >
                          <h3 className="flex gap-3 font-semibold text-foreground mb-1.5">
                            <HelpCircle className="w-5 h-5 shrink-0 text-primary mt-0.5" />
                            {item.question}
                          </h3>
                          <p className="pl-8 text-foreground/80 leading-relaxed">
                            <RichText text={item.answer} />
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              <aside className="space-y-5 lg:sticky lg:top-8 lg:self-start">
                <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                  <h2 className="font-heading font-bold text-foreground mb-1">
                    Vai explicar para alguém?
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    Mande este passo a passo direto no WhatsApp.
                  </p>
                  <div className="flex flex-col gap-2">
                    <Button asChild variant="hero">
                      <a href={shareOnWhatsapp} target="_blank" rel="noopener noreferrer">
                        <Share2 className="mr-2 w-4 h-4" /> Enviar no WhatsApp
                      </a>
                    </Button>
                    <Button variant="outline" onClick={copyLink}>
                      <Link2 className="mr-2 w-4 h-4" /> Copiar link
                    </Button>
                  </div>
                </div>

                {related.length > 0 && (
                  <div className="rounded-2xl border border-border bg-card p-5">
                    <h2 className="font-heading font-bold text-foreground mb-3">Veja também</h2>
                    <ul className="-mx-2">
                      {related.map((item) => {
                        const Icon = helpCategoryIcon(item.category);
                        return (
                          <li key={item.slug}>
                            <Link
                              to={helpPath(item.slug)}
                              className="group flex items-start gap-3 rounded-xl px-2 py-2.5 hover:bg-accent/30 transition-colors"
                            >
                              <span className="w-8 h-8 shrink-0 rounded-lg bg-accent/50 text-accent-foreground flex items-center justify-center">
                                <Icon className="w-4 h-4" />
                              </span>
                              <span className="flex-1 text-sm font-medium text-foreground group-hover:text-primary leading-snug pt-1.5 transition-colors">
                                {item.title}
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </article>
      </HelpLayout>
    </>
  );
};

export default AjudaArtigo;
