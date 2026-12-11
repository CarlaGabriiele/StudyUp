import type { InputHTMLAttributes, ReactNode } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  children?: ReactNode; // lista de resultados (usada no dashboard)
};

export default function BarraDeBusca({ children, ...inputProps }: Props) {
  return (
    <div className="barra-busca">
      <div className="barra-busca__caixa">
        <svg
          className="barra-busca__icone"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#64748b"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <line x1="16.5" y1="16.5" x2="21" y2="21" />
        </svg>
        <input
          type="text"
          placeholder="Buscar questões, aulas, temas..."
          className="barra-busca__input"
          {...inputProps}
        />
      </div>
      {children}
    </div>
  );
}
