"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { API_URL } from "../lib/api";
import BarraDeBusca from "../components/BarraDeBusca";
import LayoutPrincipal from "../components/LayoutPrincipal";
import Carregando from "../components/Carregando";
import MensagemErro from "../components/MensagemErro";

interface Aula {
  id: number;
  titulo: string;
  disciplina?: string;
  url_video: string;
  descricao?: string;
  professor?: string;
}

export default function AulasPage() {
  const router = useRouter();

  const [aulas, setAulas] = useState<Aula[]>([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");
  const [usuario, setUsuario] = useState<any>(null);
  const [disciplinaAtiva, setDisciplinaAtiva] = useState("Todas");
  const [busca, setBusca] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("studyup_token");
    if (!token) {
      router.push("/login");
      return;
    }

    async function carregarDados() {
      try {
        const headers = { Authorization: `Bearer ${token}` };

        const [resMe, resAulas] = await Promise.all([
          fetch(`${API_URL}/me`, { headers }),
          fetch(`${API_URL}/conteudos/videoaulas`, { headers }),
        ]);

        if (resMe.status === 401 || resAulas.status === 401) {
          localStorage.removeItem("studyup_token");
          router.push("/login");
          return;
        }

        if (resMe.ok) setUsuario(await resMe.json());
        if (resAulas.ok) setAulas(await resAulas.json());
      } catch (err: any) {
        setErro("Não foi possível conectar com o servidor. Verifique se o backend está rodando.");
      } finally {
        setLoading(false);
      }
    }

    carregarDados();
  }, [router]);

  const disciplinas = [
    "Todas",
    "Linguagens",
    "Ciências Humanas",
    "Ciências da Natureza",
    "Matemática",
    "Redação",
  ];

  const mapaCategorias: Record<string, string[]> = {
    "Linguagens": ["linguagens", "português", "literatura", "inglês", "espanhol", "artes"],
    "Ciências Humanas": ["ciências humanas", "história", "geografia", "filosofia", "sociologia"],
    "Ciências da Natureza": ["ciências da natureza", "física", "química", "biologia"],
    "Matemática": ["matemática"],
    "Redação": ["redação"],
  };

  const aulasFiltradas = aulas.filter((aula) => {
    const disciplinaAula = aula.disciplina?.toLowerCase() || "";

    let atendeDisciplina = false;
    if (disciplinaAtiva === "Todas") {
      atendeDisciplina = true;
    } else {
      const materiasAceitas = mapaCategorias[disciplinaAtiva] || [disciplinaAtiva.toLowerCase()];
      atendeDisciplina = materiasAceitas.includes(disciplinaAula);
    }

    const atendeBusca =
      aula.titulo.toLowerCase().includes(busca.toLowerCase()) ||
      disciplinaAula.includes(busca.toLowerCase());

    return atendeDisciplina && atendeBusca;
  });

  if (loading) {
    return <Carregando />;
  }

  return (
    <LayoutPrincipal
      nomeUsuario={usuario?.nome}
      busca={
        <BarraDeBusca value={busca} onChange={(e) => setBusca(e.target.value)} />
      }
    >
      <div>
        <h2 style={{ fontSize: "1.6rem", fontWeight: 800, color: "#0f172a", margin: 0 }}>Aulas</h2>
        <p style={{ color: "#64748b", margin: "4px 0 0", fontSize: "0.95rem" }}>
          Assista a videoaulas e aprimore seus conhecimentos.
        </p>
      </div>

      {/* FILTROS DE DISCIPLINAS */}
      <div>
        <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#0f172a", marginBottom: "12px" }}>Disciplinas</h3>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {disciplinas.map((disc) => (
            <button
              key={disc}
              onClick={() => setDisciplinaAtiva(disc)}
              style={{
                padding: "8px 16px",
                borderRadius: "8px",
                border: "1px solid #e2e8f0",
                backgroundColor: disciplinaAtiva === disc ? "#0b1326" : "#ffffff",
                color: disciplinaAtiva === disc ? "#ffffff" : "#475569",
                fontWeight: 600,
                cursor: "pointer",
                fontSize: "0.85rem",
                boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
              }}
            >
              {disc}
            </button>
          ))}
        </div>
      </div>

      {/* LISTAGEM DE AULAS */}
      <div className="cartao" style={{ padding: "24px" }}>
        <h3 style={{ margin: "0 0 16px", fontSize: "1.05rem", fontWeight: 700, color: "#0f172a" }}>
          {disciplinaAtiva === "Todas" ? "Todas as aulas" : `Aulas de ${disciplinaAtiva}`}
        </h3>

        <MensagemErro texto={erro} />

        {!erro && aulasFiltradas.length === 0 && (
          <p style={{ color: "#64748b", fontSize: "0.85rem", margin: 0 }}>
            Nenhuma aula encontrada para este filtro.
          </p>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {aulasFiltradas.map((aula) => (
            <div
              key={aula.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                padding: "12px",
                borderRadius: "10px",
                border: "1px solid #f1f5f9",
                backgroundColor: "#fafafa",
              }}
            >
              <div style={{ width: "160px", height: "90px", backgroundColor: "#000000", borderRadius: "8px", overflow: "hidden", flexShrink: 0 }}>
                <iframe
                  src={aula.url_video}
                  title={aula.titulo}
                  style={{ width: "100%", height: "100%", border: "none" }}
                  allowFullScreen
                />
              </div>

              <div>
                <h4 style={{ margin: "0 0 4px", fontSize: "0.95rem", fontWeight: 700, color: "#0f172a" }}>
                  {aula.titulo}
                </h4>
                <p style={{ margin: 0, fontSize: "0.8rem", color: "#64748b" }}>
                  {aula.disciplina || "Geral"} {aula.professor ? `• Prof. ${aula.professor}` : ""}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </LayoutPrincipal>
  );
}