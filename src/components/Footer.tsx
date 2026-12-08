import { Link } from "react-router-dom";
import Logo from "@/components/Logo";
import { DownloadAppLink } from "@/components/analytics/DownloadAppLink";
import { company } from "@/lib/company";
import { availableTools } from "@/lib/tools";

const Footer = () => {
  const year = new Date().getFullYear();

  const footerLinks = {
    produto: [
      { label: "Funcionalidades", href: "/#funcionalidades", external: false },
      { label: "Como Funciona", href: "/#como-funciona", external: false },
      { label: "Depoimentos", href: "/#depoimentos", external: false },
      { label: "FAQ", href: "/#faq", external: false },
    ],
    ferramentas: [
      ...availableTools.map((tool) => ({
        label: tool.shortTitle,
        to: tool.path,
      })),
      { label: "Ver todas", to: "/ferramentas" },
    ],
    contato: [
      { label: "Central de ajuda", href: "/ajuda", external: false },
      { label: company.email, href: `mailto:${company.email}`, external: true },
      { label: "WhatsApp", href: company.whatsappLink, external: true },
      { label: "Instagram", href: company.instagram, external: true },
    ],
    legal: [
      { label: "Política de Privacidade", to: "/privacidade" },
      { label: "Termos de Uso", to: "/termos" },
    ],
  };

  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          <div className="col-span-2">
            <div className="mb-4">
              <Logo />
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6 max-w-xs">
              O ERP completo para distribuidoras de água. Gerencie seu negócio
              de forma simples e eficiente.
            </p>
            <div className="flex gap-4 mb-6">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={company.instagram}
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                </svg>
              </a>
              <a
                href={company.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                >
                  <path
                    fill="#FF0000"
                    d="M23.5 6.2a2.95 2.95 0 0 0-2.08-2.08C19.57 3.6 12 3.6 12 3.6s-7.57 0-9.42.52A2.95 2.95 0 0 0 .5 6.2 30.6 30.6 0 0 0 0 12a30.6 30.6 0 0 0 .5 5.8 2.95 2.95 0 0 0 2.08 2.08C4.43 20.4 12 20.4 12 20.4s7.57 0 9.42-.52a2.95 2.95 0 0 0 2.08-2.08A30.6 30.6 0 0 0 24 12a30.6 30.6 0 0 0-.5-5.8z"
                  />
                  <path fill="#FFF" d="M9.6 15.5v-7l6.2 3.5-6.2 3.5z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Produto */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Produto</h4>
            <ul className="space-y-3">
              {footerLinks.produto.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              {/*
                Fora do array porque não são âncoras da página: são as lojas
                (Google Play e App Store), em outra aba e com evento próprio.
                Ficam aqui porque o cliente que já assina volta ao site para
                instalar o app no celular do entregador, e o rodapé é onde ele
                procura.
              */}
              <li>
                <DownloadAppLink
                  source="rodape"
                  store="android"
                  className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  Baixar o app (Android)
                </DownloadAppLink>
              </li>
              <li>
                <DownloadAppLink
                  source="rodape"
                  store="ios"
                  className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  Baixar o app (iPhone)
                </DownloadAppLink>
              </li>
            </ul>
          </div>

          {/* Ferramentas */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Ferramentas</h4>
            <ul className="space-y-3">
              {footerLinks.ferramentas.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Contato</h4>
            <ul className="space-y-3">
              {footerLinks.contato.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors break-words"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors break-words"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Company Identification */}
        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-sm text-primary-foreground/60 space-y-1">
          <p>{company.razaoSocial}</p>
          <p>CNPJ: {company.cnpj}</p>
        </div>

        {/* Bottom Bar */}
        <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/60">
            © {year} {company.fantasia}. Todos os direitos reservados.
          </p>
          <p className="text-sm text-primary-foreground/60">
            Feito com 💧 para distribuidoras de água
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
