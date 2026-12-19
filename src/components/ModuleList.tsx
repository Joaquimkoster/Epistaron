import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { levels, modules, type MathModule } from "../lib/modules";

export default function ModuleList() {
  const [level, setLevel] = useState<(typeof levels)[number]>("Todos");
  const displayed = modules.filter(
    (module) => level === "Todos" || module.level === level,
  );
  return (
    <section className="modules-section" aria-labelledby="modules-heading">
      <div className="section-heading">
        <h1 id="modules-heading">Explore os módulos</h1>
      </div>
      <div
        className="level-filters"
        role="group"
        aria-label="Filtrar módulos por etapa"
      >
        {levels.map((item) => (
          <button
            key={item}
            className={level === item ? "selected" : ""}
            aria-pressed={level === item}
            onClick={() => setLevel(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <ol className="module-list" role="list">
        {displayed.map((module) => (
          <li key={module.id}>
            <ModuleRow module={module} index={modules.indexOf(module)} />
          </li>
        ))}
      </ol>
      {!displayed.length && (
        <div className="empty-state">
          <h2>Nenhum módulo por aqui.</h2>
          <p>Escolha uma etapa diferente para ver outros módulos.</p>
          <button
            className="button secondary"
            onClick={() => setLevel("Todos")}
          >
            Limpar filtros
          </button>
        </div>
      )}
    </section>
  );
}

function ModuleRow({ module, index }: { module: MathModule; index: number }) {
  return (
    <a className="module-row" href={`#/modulos/${module.id}`}>
      <span className="module-index" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="module-copy">
        <h2>{module.name}</h2>
        <p>{module.description}</p>
      </div>
      <div className="module-meta">
        <span>{module.level}</span>
        <small>{module.topics.length} tópicos previstos</small>
      </div>
      <ChevronRight className="row-chevron" size={18} />
    </a>
  );
}
