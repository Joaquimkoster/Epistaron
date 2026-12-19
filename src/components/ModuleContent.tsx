import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { MathModule } from "../lib/modules";

type ContentGroup = {
  id: "explicacoes" | "formulas" | "exercicios" | "materiais";
  title: string;
  description: string;
  items: string[];
};

export function ModuleHeading({ module }: { module: MathModule }) {
  return (
    <div className="module-page-heading">
      <div className="detail-heading-copy">
        <div className="page-eyebrow">
          MÓDULO {module.level.toLocaleUpperCase("pt-BR")}
        </div>
        <h1>{module.name}</h1>
        <p>{module.description}</p>
      </div>
    </div>
  );
}

export default function ModuleContent({ module }: { module: MathModule }) {
  const [expanded, setExpanded] = useState<ContentGroup["id"] | null>(null);
  const groups: ContentGroup[] = [
    {
      id: "explicacoes",
      title: "Explicações",
      description: "Entenda cada conceito, passo a passo.",
      items: module.topics,
    },
    {
      id: "formulas",
      title: "Fórmulas",
      description: "As relações essenciais e o significado de cada uma.",
      items: module.formulas,
    },
    {
      id: "exercicios",
      title: "Exercícios",
      description: "Coloque as ideias em prática e teste sua compreensão.",
      items: module.topics.map(
        (topic) => `Prática: ${topic.charAt(0).toLowerCase()}${topic.slice(1)}`,
      ),
    },
    {
      id: "materiais",
      title: "Materiais de apoio",
      description: "Resumos e referências para consultar quando precisar.",
      items: [
        "Resumo do módulo",
        "Mapa de conceitos",
        "Sugestões para revisão",
      ],
    },
  ];
  return (
    <section className="content-section" aria-labelledby="content-heading">
      <div className="section-heading">
        <h2 id="content-heading">
          Conteúdos do módulo
          <span>{groups.length.toString().padStart(2, "0")}</span>
        </h2>
        <span className="content-section-caption">EXPLORE POR CATEGORIA</span>
      </div>
      <p className="content-intro">
        Escolha o tipo de conteúdo para ver os assuntos previstos.
      </p>
      <ul className="content-list" role="list">
        {groups.map((group, index) => {
          const open = expanded === group.id;
          return (
            <li
              key={group.id}
              className={`content-group ${open ? "is-open" : ""}`}
            >
              <button
                id={`toggle-${group.id}`}
                className="content-row"
                aria-expanded={open}
                aria-controls={`category-${group.id}`}
                onClick={() => {
                  setExpanded(open ? null : group.id);
                }}
              >
                <span className="module-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="content-copy">
                  <strong>{group.title}</strong>
                  <span>{group.description}</span>
                </span>
                <span className="content-count">
                  {group.items.length}{" "}
                  {group.id === "formulas" ? "referências" : "itens"}
                  <span>previstos</span>
                </span>
                <ChevronDown size={18} className="category-chevron" />
              </button>
              <div
                id={`category-${group.id}`}
                role="region"
                aria-labelledby={`toggle-${group.id}`}
                hidden={!open}
                className="category-panel"
              >
                <div className="category-panel-label">
                  <span>ASSUNTOS DESTA CATEGORIA</span>
                  <span>STATUS</span>
                </div>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>
                      <span className="topic-file">{item}</span>
                      <span className="preparation-badge">Em preparação</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
