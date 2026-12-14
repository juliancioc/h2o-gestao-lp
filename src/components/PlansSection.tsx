import { useEffect, useRef, useState } from "react";
import {
  Check,
  CreditCard,
  FileText,
  Globe,
  LifeBuoy,
  MessageCircle,
  PhoneCall,
  Smartphone,
  Sparkles,
  Store,
  Truck,
  Upload,
} from "lucide-react";
import { StartTrialButton } from "@/components/analytics/StartTrialButton";
import { pushDataLayer } from "@/lib/analytics";
import { trialCopy } from "@/lib/trial";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";

// As perguntas grátis do Gota por mês ("Gota IA: N perguntas") são as mesmas
// da API (jarvis-finance-api/src/utils/ai-limit.ts): mudou lá, muda aqui.
// Pedidos por mês idem (jarvis-finance-api/src/utils/order-limit.ts).
const essencialFeatures = [
  "Até 2 usuários",
  "Até 500 pedidos por mês",
  "Gestão de vendas e pedidos",
  "Financeiro completo",
  "Fechamento de caixa diário",
  "Gestão de clientes e fiado",
  "Controle de galões",
  "Relatórios e dashboards",
  "Análise de lucro por galão",
  "Aplicativo Android e iPhone com o resumo do dia",
  "Gota IA: 5 perguntas por mês",
];

const operacaoFeatures = [
  "Tudo do plano Essencial",
  "Até 5 usuários (R$ 19/mês por usuário extra)",
  "Até 1.200 pedidos por mês",
  "Gota IA: 15 perguntas por mês",
  "WhatsApp da distribuidora dentro do sistema",
  // "Sem digitar de novo", e não "automático": o pedido é reconhecido na
  // mensagem e vira venda quando alguém confirma na tela. Prometer venda
  // sozinha na tabela de preços é vender o que o sistema não faz.
  "Pedido do WhatsApp vira venda sem digitar de novo",
  "Loja online própria",
  "Integração com Mercado Pago",
  "Painel de entregas do dia",
  "Aplicativo Android e iPhone para os entregadores",
  "Taxas de entrega por bairro",
  "Emissão de nota fiscal",
];

// Bina no computador: o cliente aparece na tela quando o telefone toca.
const BINA_FEATURE = "Bina: veja quem está ligando na tela";

// Segundo número de WhatsApp conectado ao mesmo painel: só no Gestão
// (feature "whatsapp-multi" na API).
const WHATSAPP_MULTI_FEATURE = "2 números de WhatsApp no mesmo sistema";

// Expansão (26/11/2026): o Operação com mais folga de volume e de equipe.
const operacao2Features = [
  "Tudo do plano Operação",
  "Até 8 usuários (R$ 19/mês por usuário extra)",
  "Até 3.000 pedidos por mês",
  "Gota IA: 15 perguntas por mês",
  // Bina (11/12/2026): do Expansão para cima. O Gestão lista de novo porque
  // ele herda do Operação, não do Expansão.
  BINA_FEATURE,
];

const gestaoFeatures = [
  "Tudo do plano Operação",
  "Usuários ilimitados",
  "Pedidos ilimitados",
  "Domínio próprio para a loja online",
  WHATSAPP_MULTI_FEATURE,
  BINA_FEATURE,
  "Gota IA: 40 perguntas por mês",
  "Entregadores ilimitados no aplicativo",
  "Até 100 notas fiscais por mês",
  "Onboarding assistido",
  "Importação dos seus dados",
  "Suporte prioritário",
];

// Brinde do anual nos planos com loja online: a H2O registra e configura o
// domínio .com.br da loja (1º ano incluído, renovação grátis enquanto a
// assinatura seguir anual). Só aparece com o toggle em Anual.
const ANNUAL_DOMAIN_PERK = "Domínio .com.br grátis para a loja";

// Features destacadas nos cards (ícone próprio + texto em evidência)
const featureIcons: Record<string, typeof Check> = {
  "Emissão de nota fiscal": FileText,
  "Até 100 notas fiscais por mês": FileText,
  "WhatsApp da distribuidora dentro do sistema": MessageCircle,
  "Pedido do WhatsApp vira venda sem digitar de novo": MessageCircle,
  [WHATSAPP_MULTI_FEATURE]: MessageCircle,
  "Loja online própria": Store,
  "Painel de entregas do dia": Truck,
  "Aplicativo Android e iPhone com o resumo do dia": Smartphone,
  "Aplicativo Android e iPhone para os entregadores": Smartphone,
  "Entregadores ilimitados no aplicativo": Truck,
  "Integração com Mercado Pago": CreditCard,
  "Domínio próprio para a loja online": Globe,
  [BINA_FEATURE]: PhoneCall,
  "Onboarding assistido": LifeBuoy,
  "Importação dos seus dados": Upload,
  "Gota IA: 5 perguntas por mês": Sparkles,
  "Gota IA: 15 perguntas por mês": Sparkles,
  "Gota IA: 40 perguntas por mês": Sparkles,
};

const plans = [
  {
    name: "Essencial",
    slug: "essencial",
    description: "Controle completo da sua distribuidora no dia a dia",
    monthlyPrice: 59,
    priceNote: null,
    badge: null,
    features: essencialFeatures,
    annualPerk: null,
    footnote: null,
    highlight: false,
  },
  {
    name: "Operação",
    slug: "operacao",
    description: "Para vender e entregar mais: WhatsApp + loja online + entregas",
    monthlyPrice: 99,
    priceNote: "Assine agora e garanta esse valor",
    badge: "Mais vendido",
    features: operacaoFeatures,
    annualPerk: ANNUAL_DOMAIN_PERK,
    footnote:
      "A emissão de nota fiscal inclui até 40 notas por mês. Precisando de mais, emissões extras podem ser contratadas por R$ 1,00 cada.",
    highlight: true,
  },
  {
    name: "Expansão",
    slug: "operacao2",
    description: "Tudo do Operação com bina e mais folga para quem vende mais",
    monthlyPrice: 129,
    priceNote: null,
    badge: null,
    features: operacao2Features,
    annualPerk: ANNUAL_DOMAIN_PERK,
    footnote:
      "A emissão de nota fiscal inclui até 40 notas por mês. Precisando de mais, emissões extras podem ser contratadas por R$ 1,00 cada.",
    highlight: false,
  },
  {
    name: "Gestão",
    slug: "gestao",
    description: "Para equipes maiores: usuários ilimitados, domínio próprio e suporte",
    monthlyPrice: 249,
    priceNote: null,
    badge: "Mais completo",
    features: gestaoFeatures,
    // Sem o brinde do anual: o domínio próprio já vem no plano.
    annualPerk: null,
    footnote:
      "Emissões acima de 100 notas no mês podem ser contratadas por R$ 1,00 cada. A importação dos seus dados e o onboarding são feitos pela nossa equipe na contratação.",
    highlight: false,
  },
];

// Anual = 12 meses pelo preço de 10 (2 mensalidades de economia)
const annualPrice = (monthly: number) => monthly * 10;

const PlansSection = () => {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const isAnnual = billing === "annual";

  const sectionRef = useRef<HTMLElement | null>(null);
  const pricingViewed = useRef(false);

  // "Viu os planos" é a etapa entre chegar na página e clicar no CTA, e numa
  // landing de página única não existe URL para marcá-la: só o momento em que a
  // seção entra na tela. Dispara uma vez por visita; rolar de volta não conta
  // de novo.
  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        if (!visible || pricingViewed.current) return;

        pricingViewed.current = true;
        pushDataLayer({
          event: "view_pricing",
          billing: isAnnual ? "anual" : "mensal",
        });
        observer.disconnect();
      },
      // Metade da seção à vista: passar raspando ao rolar rápido não é ter
      // olhado o preço.
      { threshold: 0.5 }
    );

    observer.observe(element);
    return () => observer.disconnect();
    // `isAnnual` fora das deps de propósito: o evento sai uma vez, com a
    // periodicidade que estava marcada na hora. Reagir à troca remontaria o
    // observador sem necessidade.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      id="planos"
      ref={sectionRef}
      className="py-24 bg-background relative overflow-hidden"
    >
      {/* Decorative Background */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent/20 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-4">
            Planos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Escolha o plano{" "}
            <span className="text-gradient">ideal para você</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Comece pelo Essencial e destrave a loja online e as entregas quando
            quiser vender mais. Sem fidelidade, cancele quando quiser.
          </p>

          {/* Toggle Mensal / Anual */}
          <div className="mt-8 inline-flex items-center rounded-full bg-accent p-1">
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                !isAnnual
                  ? "bg-background text-foreground shadow-medium"
                  : "text-muted-foreground"
              }`}
            >
              Mensal
            </button>
            <button
              type="button"
              onClick={() => setBilling("annual")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                isAnnual
                  ? "bg-background text-foreground shadow-medium"
                  : "text-muted-foreground"
              }`}
            >
              Anual
              <span className="ml-2 rounded-full bg-gradient-to-r from-primary to-secondary px-2 py-0.5 text-xs font-semibold text-primary-foreground">
                2 meses grátis
              </span>
            </button>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            No anual do Operação e do Expansão, o domínio .com.br da sua loja
            sai grátis.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              variant="pricing"
              className={`relative ${
                plan.highlight ? "border-primary shadow-glow lg:scale-105" : ""
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1 bg-gradient-to-r from-primary to-secondary text-primary-foreground text-sm font-medium rounded-full shadow-medium">
                  {plan.badge}
                </div>
              )}

              <CardHeader className="text-center pb-0">
                <CardTitle className="text-2xl mb-2 flex items-center justify-center gap-2">
                  {plan.highlight ? (
                    <Sparkles className="w-5 h-5 text-primary" />
                  ) : null}
                  {plan.name}
                </CardTitle>
                <CardDescription className="text-base">
                  {plan.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-6">
                <div className="text-center mb-8">
                  <span className="text-sm text-muted-foreground">R$ </span>
                  <span className="text-5xl font-heading font-bold text-foreground">
                    {isAnnual ? annualPrice(plan.monthlyPrice) : plan.monthlyPrice}
                  </span>
                  <span className="text-muted-foreground">
                    {isAnnual ? "/ano" : "/mês"}
                  </span>
                  {isAnnual ? (
                    <p className="text-xs text-primary font-medium mt-2">
                      12 meses pelo preço de 10 — economia de R${" "}
                      {plan.monthlyPrice * 2}
                    </p>
                  ) : (
                    plan.priceNote && (
                      <p className="text-xs text-primary font-medium mt-2">
                        {plan.priceNote}
                      </p>
                    )
                  )}
                  {!isAnnual && plan.annualPerk && (
                    <p className="text-xs text-muted-foreground mt-1">
                      No anual: domínio .com.br grátis
                    </p>
                  )}
                </div>

                <ul className="space-y-3">
                  {isAnnual && plan.annualPerk && (
                    <li className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Globe className="w-3 h-3 text-primary-foreground" />
                      </div>
                      <span className="font-semibold text-primary">
                        {plan.annualPerk}
                      </span>
                    </li>
                  )}
                  {plan.features.map((feature) => {
                    const FeatureIcon = featureIcons[feature] ?? Check;
                    const isHighlighted = feature in featureIcons;
                    return (
                      <li key={feature} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                          <FeatureIcon className="w-3 h-3 text-primary" />
                        </div>
                        <span
                          className={`text-muted-foreground ${
                            isHighlighted ? "font-semibold text-foreground" : ""
                          }`}
                        >
                          {feature}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                {plan.footnote && (
                  <p className="mt-6 text-[11px] leading-snug text-muted-foreground">
                    {plan.footnote}
                  </p>
                )}
              </CardContent>

              <CardFooter className="pt-4">
                <StartTrialButton
                  variant={plan.highlight ? "hero" : "outline"}
                  size="lg"
                  className="w-full"
                  source="planos"
                  plan={plan.slug}
                  billing={isAnnual ? "anual" : "mensal"}
                >
                  {trialCopy.plansCta}
                </StartTrialButton>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlansSection;
