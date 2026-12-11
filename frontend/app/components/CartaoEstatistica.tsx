export default function CartaoEstatistica({ icone, cor, valor, label, corValor }: { icone: string; cor: string; valor: string; label: string; corValor?: string }) {
  return (
    <div className="cartao-estatistica">
      <div style={{ backgroundColor: cor, width: "40px", height: "40px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", flexShrink: 0 }}>
        {icone}
      </div>
      <div>
        <p style={{ margin: 0, fontWeight: 700, fontSize: "0.95rem", color: corValor ?? "#0f172a" }}>{valor}</p>
        <p style={{ margin: "2px 0 0", fontSize: "0.75rem", color: "#64748b" }}>{label}</p>
      </div>
    </div>
  );
}
