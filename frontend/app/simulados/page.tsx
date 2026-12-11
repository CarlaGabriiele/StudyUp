"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { API_URL } from "../lib/api";
import BarraDeBusca from "../components/BarraDeBusca";
import LayoutPrincipal from "../components/LayoutPrincipal";
import Carregando from "../components/Carregando";
import MensagemErro from "../components/MensagemErro";

type Simulado = {
  id: number;
  titulo: string;
  descricao?: string | null;
  questoes?: { id: number }[];
};

export default function SimuladosPage() {
  const router = useRouter();

  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const [usuario, setUsuario] = useState<any>(null);
  const [simulados, setSimulados] = useState<Simulado[]>([]);
  const [busca, setBusca] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("studyup_token");
    if (!token) {
      router.push("/login");
      return;
    }

    async function carregarSimulados() {
      try {
        const headers = { Authorization: `Bearer ${token}` };

        const [resMe, resSimulados] = await Promise.all([
          fetch(`${API_URL}/me`, { headers }),
          fetch(`${API_URL}/simulados`, { headers }),
        ]);

        if (resMe.status === 401 || resSimulados.status === 401) {
          localStorage.removeItem("studyup_token");
          router.push("/login");
          return;
        }

        if (resMe.ok) setUsuario(await resMe.json());

        if (resSimulados.ok) {
          setSimulados(await resSimulados.json());
        } else {
          setErro("Não foi possível carregar os simulados.");
        }
      } catch (error) {
        setErro("Não foi possível conectar com o servidor. Verifique se o backend está rodando.");
      } finally {
        setCarregando(false);
      }
    }

    carregarSimulados();
  }, [router]);

  if (carregando) {
    return <Carregando />;
  }

  const termo = busca.trim().toLowerCase();
  const simuladosFiltrados = simulados.filter((s) =>
    `${s.titulo} ${s.descricao ?? ""}`.toLowerCase().includes(termo)
  );

  return (
    <LayoutPrincipal
      nomeUsuario={usuario?.nome}
      busca={
        <BarraDeBusca value={busca} onChange={(e) => setBusca(e.target.value)} />
      }
    >
      <MensagemErro texto={erro} />

      <div>
        <h2 style={{ fontSize: "1.6rem", fontWeight: 800, color: "#0f172a", margin: 0 }}>Simulados</h2>
        <p style={{ color: "#64748b", margin: "4px 0 0", fontSize: "0.95rem" }}>
          Faça uma prova completa, cronometrada, e veja sua nota final ao terminar.
        </p>
      </div>

      {simuladosFiltrados.length === 0 ? (
        <div className="cartao" style={{ padding: "40px", textAlign: "center" }}>
          <p style={{ color: "#64748b", fontSize: "0.9rem", margin: 0 }}>
            {termo ? `Nenhum simulado encontrado para "${busca.trim()}".` : "Nenhum simulado disponível no momento."}
          </p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "18px" }}>
          {simuladosFiltrados.map((simulado) => {
            const totalQuestoes = simulado.questoes?.length ?? 0;
            return (
              <div
                key={simulado.id}
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: "14px",
                  padding: "22px",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <div
                    style={{
                      backgroundColor: "#aed2ff",
                      width: "40px",
                      height: "40px",
                      borderRadius: "10px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      fontSize: "1.1rem",
                    }}
                  >
                    🖥️
                  </div>
                  <div>
                    <p style={{ margin: 0, fontWeight: 700, fontSize: "0.95rem", color: "#0f172a" }}>{simulado.titulo}</p>
                    {simulado.descricao && (
                      <p style={{ margin: "4px 0 0", fontSize: "0.8rem", color: "#64748b", lineHeight: 1.5 }}>{simulado.descricao}</p>
                    )}
                  </div>
                </div>

                <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "#64748b", backgroundColor: "#f1f5f9", padding: "5px 10px", borderRadius: "12px", alignSelf: "flex-start" }}>
                  {totalQuestoes > 0 ? `${totalQuestoes} questões` : "Questões a definir"}
                </span>

                <Link
                  href={`/simulados/${simulado.id}`}
                  style={{
                    textAlign: "center",
                    backgroundColor: "#0b1326",
                    color: "#ffffff",
                    padding: "10px 0",
                    borderRadius: "8px",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    textDecoration: "none",
                    marginTop: "auto",
                  }}
                >
                  Iniciar simulado
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </LayoutPrincipal>
  );
}
