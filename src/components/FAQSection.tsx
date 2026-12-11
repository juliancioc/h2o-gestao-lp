import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    // Sem preço de pacote de crédito por enquanto: a venda dos créditos ainda
    // espera a definição da nota fiscal. Quando liberar, os valores entram aqui.
    question: "O que é o Gota IA?",
    answer:
      "É o assistente de inteligência artificial do H2O Gestão. Você pergunta em português, do jeito que falaria com alguém (\"quanto vendi semana passada?\", \"qual produto me dá mais lucro?\", \"quem parou de comprar?\"), e o Gota responde na hora com os números do seu sistema: vendas, lucro, despesas, fiado, estoque, vasilhames e caixa. Ele usa só os seus dados, diz de qual relatório tirou cada número e não inventa nem altera nada. Fica no painel do administrador, e todo plano tem perguntas grátis por mês: 5 no Essencial, 15 no Operação e no Expansão, e 40 no Gestão. Se acabar a franquia antes do fim do mês, dá para comprar mais perguntas pelo próprio painel.",
  },
  {
    question: "Como funciona a integração com o WhatsApp?",
    answer:
      "Você conecta o número que já usa, pela API oficial do WhatsApp, e continua atendendo pelo aplicativo do celular normalmente — as conversas aparecem também dentro do sistema. Quando o cliente manda um pedido, o H2O Gestão reconhece o que ele pediu e deixa pronto na tela: você confere e confirma, e a venda e a entrega são criadas sem digitar tudo de novo. Nada é enviado ao cliente automaticamente e nenhuma venda é registrada sem alguém confirmar. Está no plano Operação.",
  },
  {
    question: "Preciso trocar de número para usar o WhatsApp integrado?",
    answer:
      "Não. É o mesmo número, e o aplicativo do WhatsApp Business continua funcionando no seu celular. Algumas funções do aplicativo deixam de funcionar nesse número por exigência do WhatsApp — grupos, listas de transmissão, chamadas de voz e vídeo e o catálogo do aplicativo — e a tela de conexão mostra essa lista antes de você confirmar.",
  },
  {
    // Números iguais aos da API (jarvis-finance-api/src/utils/order-limit.ts).
    question: "Existe limite de pedidos por mês?",
    answer:
      "Cada plano inclui uma quantidade de pedidos por mês: até 500 no Essencial, até 1.200 no Operação, até 3.000 no Expansão e ilimitados no Gestão. Você acompanha quanto já usou na tela de Assinatura e recebe um aviso quando estiver chegando perto. Os pedidos feitos pela loja online nunca são bloqueados: se a sua distribuidora cresceu além do plano, é só trocar de plano para continuar lançando pedidos no sistema.",
  },
  {
    question: "A loja online está inclusa nos planos?",
    answer:
      "A loja online própria faz parte do plano Operação, sem taxa por pedido e sem comissão de marketplace. Sua distribuidora ganha um link exclusivo para compartilhar com os clientes, e cada pedido feito na loja cai direto no sistema e no painel de entregas. No plano anual (Operação ou Expansão), a loja ainda ganha um domínio .com.br próprio, grátis: nós registramos e configuramos. No Gestão, o domínio próprio já vem incluso, no mensal ou no anual.",
  },
  {
    question: "O H2O Gestão emite nota fiscal?",
    answer:
      "Sim! A emissão de nota fiscal está disponível no plano Operação, direto pela plataforma. Você emite suas notas sem precisar de outro sistema e mantém sua distribuidora em dia com o fisco.",
  },
  {
    question: "Funciona com a bina do telefone?",
    answer:
      "Sim, nos planos Expansão e Gestão. Com a bina ligada no computador pela USB, quando o telefone toca aparece na tela quem está ligando, com o endereço, o último pedido e os vasilhames pendentes, e um clique já abre a venda. Funciona no Google Chrome ou no Microsoft Edge do computador, sem instalar programa.",
  },
  {
    question: "Preciso instalar algum programa?",
    answer:
      "Não. O H2O Gestão funciona 100% online, pelo celular ou computador. Basta acessar com seu login e começar a usar.",
  },
  {
    question: "Tem fidelidade ou taxa de adesão?",
    answer:
      "Não há fidelidade nem taxa de adesão. Você paga a mensalidade e pode cancelar quando quiser.",
  },
  {
    question: "Qual a diferença entre os planos?",
    answer:
      "O Essencial (R$ 59/mês, até 2 usuários) inclui toda a gestão da distribuidora: vendas, caixa, estoque, clientes, fiado e relatórios, e 5 perguntas por mês ao Gota IA. O Operação (R$ 99/mês, até 5 usuários) inclui tudo do Essencial mais o WhatsApp integrado, a loja online própria, o painel de entregas do dia, a emissão de nota fiscal e 15 perguntas por mês ao Gota. O Expansão (R$ 129/mês, até 8 usuários) é o Operação com mais folga, até 3.000 pedidos por mês, e com a bina, que mostra na tela quem está ligando. O Gestão (R$ 249/mês, usuários ilimitados) inclui tudo do Operação mais a bina, pedidos ilimitados, domínio próprio para a loja, entregadores ilimitados no aplicativo, até 100 notas fiscais por mês, 40 perguntas por mês ao Gota, onboarding assistido, importação dos seus dados e suporte prioritário. Usuários extras custam R$ 19/mês cada no Essencial, no Operação e no Expansão. Os quatro planos têm opção anual com 2 meses grátis, 12 meses pelo preço de 10, e no Operação e no Expansão o anual inclui um domínio .com.br grátis para a loja.",
  },
  {
    question: "Meus dados estão seguros?",
    answer:
      "Sim. Seus dados são criptografados, com backup diário automático e em total conformidade com a LGPD.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-4">
            Perguntas Frequentes
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Ainda com <span className="text-gradient">dúvidas?</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            As respostas para as perguntas que mais recebemos de donos de
            distribuidoras.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible defaultValue="item-0">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-lg font-heading">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
