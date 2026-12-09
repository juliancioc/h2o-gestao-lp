import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, MessageCircle } from "lucide-react";
import Logo from "@/components/Logo";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { company } from "@/lib/company";

interface HelpLayoutProps {
  /** Para onde volta o link do cabeçalho. */
  backTo: string;
  backLabel: string;
  /** Centraliza o convite do suporte (a página de lista é centralizada). */
  centered?: boolean;
  children: ReactNode;
}

/**
 * Casca da central de ajuda. Diferente da das ferramentas, o convite do fim
 * não é para testar o sistema: quem lê aqui quase sempre já é cliente, então o
 * que serve é o caminho para o suporte quando o artigo não resolveu.
 */
const HelpLayout = ({ backTo, backLabel, centered = false, children }: HelpLayoutProps) => (
  <div className="min-h-screen bg-background flex flex-col">
    <header className="border-b border-border/50">
      <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between gap-4">
        <Link to="/" className="shrink-0">
          <Logo />
        </Link>
        <Link
          to={backTo}
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          {backLabel}
        </Link>
      </div>
    </header>

    <main className="flex-1">
      {children}

      <section className="container mx-auto px-4 mt-16">
        <div className={`max-w-3xl ${centered ? "mx-auto" : ""} rounded-2xl border border-border bg-accent/30 p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5`}>
          <div className="flex-1">
            <h2 className="text-xl font-heading font-semibold text-foreground mb-1">
              Não achou o que procurava?
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Chama a gente no WhatsApp ou abra um chamado em Ajuda, dentro do
              sistema.
            </p>
          </div>
          <Button asChild variant="hero" size="lg" className="shrink-0">
            <a href={company.whatsappLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2" /> Falar com o suporte
            </a>
          </Button>
        </div>
      </section>
    </main>

    <div className="mt-16">
      <Footer />
    </div>
  </div>
);

export default HelpLayout;
