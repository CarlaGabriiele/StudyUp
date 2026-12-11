export default function MensagemErro({ texto }: { texto: string }) {
  if (!texto) return null;
  return <div className="mensagem-erro">{texto}</div>;
}
