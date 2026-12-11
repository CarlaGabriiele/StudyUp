export type Alternativa = { letra: string; texto: string };

export type Questao = {
  id: number;
  enunciado: string;
  alternativas: string;
  resposta_correta: string;
  nivel_dificuldade: string;
  disciplina: string;
};

// Converte "A) H2O, B) CO2, C) O2" em [{ letra: "A", texto: "H2O" }, ...]
export function parseAlternativas(bruto: string): Alternativa[] {
  const regex = /([A-Za-z])\)\s*([\s\S]*?)(?=(?:,\s*[A-Za-z]\))|$)/g;
  const alternativas: Alternativa[] = [];
  let match;
  while ((match = regex.exec(bruto)) !== null) {
    const texto = match[2].trim().replace(/,+$/, "").trim();
    if (texto) {
      alternativas.push({ letra: match[1].toUpperCase(), texto });
    }
  }
  return alternativas;
}
