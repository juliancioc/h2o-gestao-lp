import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight, Link2, MapPin, Share2 } from "lucide-react";
import { toast } from "sonner";
import Seo from "@/components/Seo";
import HelpLayout from "@/components/ajuda/HelpLayout";
import RichText from "@/components/ajuda/RichText";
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

  return (
    <>
      <Seo
        path={path}
        title={helpArticleTitle(article)}
        description={article.description}
        jsonLd={jsonLd}
      />

      <HelpLayout backTo="/ajuda" backLabel="Central de ajuda">
        <article className="container mx-auto px-4 pt-8 md:pt-12">
          <div className="max-w-3xl">
            <nav
              aria-label="Você está em"
              className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground mb-4"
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

            <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">
              {article.title}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              {article.summary}
            </p>

            <div className="flex items-start gap-3 rounded-xl bg-accent/40 px-4 py-3 mb-10">
              <MapPin className="w-5 h-5 shrink-0 text-primary mt-0.5" />
              <p className="text-sm text-foreground/90 leading-relaxed">
                <span className="font-semibold">Onde fica:</span> {article.where}
              </p>
            </div>

            <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-5">
              Passo a passo
            </h2>
            <ol className="space-y-6 mb-10">
              {article.steps.map((step, index) => {
                const image = article.images?.[String(index + 1)];
                return (
                  <li key={index} className="flex gap-4">
                    <span className="w-8 h-8 shrink-0 rounded-full bg-gradient-to-br from-primary to-secondary text-primary-foreground text-sm font-semibold flex items-center justify-center">
                      {index + 1}
                    </span>
                    <div className="flex-1 pt-1 min-w-0">
                      <p className="text-foreground/80 leading-relaxed">
                        <RichText text={step} />
                      </p>
                      {image && (
                        <img
                          src={image}
                          alt={`Passo ${index + 1}: ${step.replace(/\*\*/g, "")}`}
                          loading="lazy"
                          className="mt-3 w-full rounded-xl border border-border shadow-soft"
                        />
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>

            {article.notes && (
              <div className="rounded-2xl border border-border p-5 md:p-6 mb-10">
                <h2 className="text-lg font-heading font-semibold text-foreground mb-3">
                  {article.notes.title}
                </h2>
                <ul className="space-y-2">
                  {article.notes.items.map((item, index) => (
                    <li key={index} className="text-foreground/80 leading-relaxed">
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {article.faq.length > 0 && (
              <>
                <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-5">
                  Dúvidas comuns
                </h2>
                <div className="space-y-6 mb-10">
                  {article.faq.map((item) => (
                    <div key={item.question}>
                      <h3 className="font-semibold text-foreground mb-1">
                        {item.question}
                      </h3>
                      <p className="text-foreground/80 leading-relaxed">
                        <RichText text={item.answer} />
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-border">
              <Button asChild variant="outline">
                <a href={shareOnWhatsapp} target="_blank" rel="noopener noreferrer">
                  <Share2 className="mr-2 w-4 h-4" /> Enviar no WhatsApp
                </a>
              </Button>
              <Button variant="outline" onClick={copyLink}>
                <Link2 className="mr-2 w-4 h-4" /> Copiar link
              </Button>
            </div>

            {related.length > 0 && (
              <div className="mt-12">
                <h2 className="text-lg font-heading font-semibold text-foreground mb-3">
                  Veja também
                </h2>
                <ul className="space-y-2">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link
                        to={helpPath(item.slug)}
                        className="inline-flex items-center gap-1 text-primary font-medium hover:underline underline-offset-4"
                      >
                        {item.title}
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </article>
      </HelpLayout>
    </>
  );
};

export default AjudaArtigo;
