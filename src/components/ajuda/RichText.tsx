import { Fragment } from "react";

/**
 * Texto dos artigos da ajuda com **negrito** para nome de botão e de campo.
 * Só isso: o resto do texto sai como está, sem HTML vindo do JSON.
 */
const RichText = ({ text }: { text: string }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={index} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      ) : (
        <Fragment key={index}>{part}</Fragment>
      ),
    )}
  </>
);

export default RichText;
