export type Level = "Base matemática" | "Ensino fundamental" | "Ensino médio";
export type MathModule = {
  id: string;
  name: string;
  description: string;
  level: Level;
  topics: string[];
  formulas: string[];
};

export const modules: MathModule[] = [
  {
    id: "fundamentos",
    name: "Fundamentos matemáticos",
    description:
      "Comece pelos números e construa uma base para tudo o que vem depois.",
    level: "Base matemática",
    topics: [
      "Números e conjuntos numéricos",
      "As quatro operações",
      "Frações e números decimais",
      "Potências e raízes",
    ],
    formulas: [
      "Propriedades das operações",
      "Operações com frações",
      "Propriedades das potências",
    ],
  },
  {
    id: "matematica-aplicada",
    name: "Matemática aplicada",
    description: "Entenda a matemática nas situações e decisões do dia a dia.",
    level: "Ensino fundamental",
    topics: [
      "Razão e proporção",
      "Regra de três",
      "Porcentagens",
      "Educação financeira",
    ],
    formulas: [
      "Proporcionalidade direta e inversa",
      "Cálculo de porcentagens",
      "Juros simples e compostos",
    ],
  },
  {
    id: "algebra",
    name: "Álgebra",
    description:
      "Descubra padrões, trabalhe com expressões e encontre as incógnitas.",
    level: "Ensino fundamental",
    topics: [
      "Expressões algébricas",
      "Equações do primeiro grau",
      "Produtos notáveis e fatoração",
      "Sistemas de equações",
    ],
    formulas: [
      "Produtos notáveis",
      "Propriedade distributiva",
      "Métodos de resolução de sistemas",
    ],
  },
  {
    id: "geometria",
    name: "Geometria",
    description: "Explore formas, medidas e as relações entre elas.",
    level: "Ensino fundamental",
    topics: [
      "Pontos, retas e ângulos",
      "Polígonos e circunferências",
      "Áreas e perímetros",
      "Geometria espacial",
    ],
    formulas: [
      "Áreas de figuras planas",
      "Comprimento da circunferência",
      "Áreas e volumes de sólidos",
    ],
  },
  {
    id: "funcoes",
    name: "Funções",
    description:
      "Veja como grandezas se relacionam por meio de leis e gráficos.",
    level: "Ensino médio",
    topics: [
      "Conceito, domínio e imagem",
      "Função afim",
      "Função quadrática",
      "Funções exponenciais e logarítmicas",
    ],
    formulas: [
      "Lei da função afim",
      "Raízes e vértice da parábola",
      "Propriedades dos logaritmos",
    ],
  },
  {
    id: "trigonometria",
    name: "Trigonometria",
    description: "Conecte ângulos, triângulos e fenômenos periódicos.",
    level: "Ensino médio",
    topics: [
      "O triângulo retângulo",
      "Seno, cosseno e tangente",
      "Ciclo trigonométrico",
      "Funções trigonométricas",
    ],
    formulas: [
      "Razões trigonométricas",
      "Relação fundamental",
      "Leis dos senos e dos cossenos",
    ],
  },
  {
    id: "probabilidade",
    name: "Probabilidade",
    description: "Investigue o acaso e aprenda a calcular possibilidades.",
    level: "Ensino médio",
    topics: [
      "Princípios de contagem",
      "Espaço amostral e eventos",
      "Probabilidade de um evento",
      "Probabilidade condicional",
    ],
    formulas: [
      "Arranjos e combinações",
      "Probabilidade em espaços equiprováveis",
      "Probabilidade condicional",
    ],
  },
  {
    id: "estatistica",
    name: "Estatística",
    description: "Organize dados e transforme informação em compreensão.",
    level: "Ensino médio",
    topics: [
      "Tabelas e gráficos",
      "Média, mediana e moda",
      "Medidas de dispersão",
      "Interpretação de dados",
    ],
    formulas: ["Média simples e ponderada", "Variância", "Desvio padrão"],
  },
  {
    id: "topicos-avancados",
    name: "Tópicos avançados",
    description:
      "Aprofunde as conexões e complete sua jornada no ensino médio.",
    level: "Ensino médio",
    topics: [
      "Sequências e progressões",
      "Matrizes e determinantes",
      "Sistemas lineares",
      "Números complexos",
    ],
    formulas: [
      "Termo geral e soma de progressões",
      "Determinantes de matrizes",
      "Operações com números complexos",
    ],
  },
];

export const levels = [
  "Todos",
  "Base matemática",
  "Ensino fundamental",
  "Ensino médio",
] as const;
export function findModule(id: string) {
  return modules.find((module) => module.id === id);
}
