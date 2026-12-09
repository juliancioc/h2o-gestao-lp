/**
 * Código de parceira que chega no link (?ref=MARIA ou ?cupom=MARIA).
 *
 * Fica num cookie do domínio inteiro (.h2ogestao.com.br) por 60 dias: é o que
 * deixa o painel (app.h2ogestao.com.br) achar o código no cadastro sem que cada
 * botão da LP precise repassar o parâmetro. O nome e o formato precisam bater
 * com `src/utils/partner-ref.js` do jarvis-finance-front.
 *
 * Último link vence: quem chega pela parceira B depois de ter vindo pela A é
 * indicação da B.
 */
const COOKIE_NAME = "h2o_ref";
const MAX_AGE_SECONDS = 60 * 24 * 60 * 60;

function normalize(raw: string | null) {
  const code = String(raw ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, "");

  return code.length >= 3 && code.length <= 30 ? code : null;
}

export function capturePartnerRef() {
  if (typeof window === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  // `get` devolve "" para `?ref=` vazio: normalizar cada um antes de cair no
  // outro, senão um ref vazio ou inválido escondia o cupom.
  const code = normalize(params.get("ref")) ?? normalize(params.get("cupom"));

  if (!code) return;

  // Em localhost o atributo domain quebraria o cookie: lá ele fica no host.
  const isProd = window.location.hostname.endsWith("h2ogestao.com.br");
  const domain = isProd ? "; domain=.h2ogestao.com.br" : "";
  const secure = window.location.protocol === "https:" ? "; secure" : "";

  document.cookie =
    `${COOKIE_NAME}=${encodeURIComponent(code)}; max-age=${MAX_AGE_SECONDS}` +
    `; path=/; samesite=lax${domain}${secure}`;
}
