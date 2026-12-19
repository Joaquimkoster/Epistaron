import { useEffect, useRef } from "react";
import { ArrowLeft, Layers } from "lucide-react";
import ModuleList from "./components/ModuleList";
import ModuleContent, { ModuleHeading } from "./components/ModuleContent";
import { findModule } from "./lib/modules";
import { useHashRoute } from "./lib/useHashRoute";

export default function App() {
  const route = useHashRoute();
  const moduleId = /^\/modulos\/([^/]+)$/.exec(route)?.[1];
  const module = moduleId ? findModule(moduleId) : undefined;
  const notFound = !module && route !== "/modulos";
  const previousRoute = useRef(route);
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    document.title = module
      ? `${module.name} — Epistaron`
      : notFound
        ? "Módulo não encontrado — Epistaron"
        : "Módulos — Epistaron";
    if (previousRoute.current !== route) {
      window.scrollTo({ top: 0, behavior: "instant" });
      main.current?.focus({ preventScroll: true });
      previousRoute.current = route;
    }
  }, [route, module, notFound]);

  return (
    <div className="app">
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          main.current?.focus();
          main.current?.scrollIntoView({ block: "start" });
        }}
      >
        Pular para o conteúdo
      </a>
      <main id="main" className="page-container" ref={main} tabIndex={-1}>
        {notFound ? (
          <div className="not-found">
            <Layers size={36} />
            <h1>Este módulo não foi encontrado.</h1>
            <p>Volte para a lista e encontre seu próximo assunto.</p>
            <a className="button primary" href="#/modulos">
              <ArrowLeft size={16} /> Voltar aos módulos
            </a>
          </div>
        ) : module ? (
          <>
            <a className="back-link" href="#/modulos">
              <ArrowLeft size={15} /> Voltar aos módulos
            </a>
            <ModuleHeading module={module} />
            <div className="learning-layout">
              <ModuleContent key={module.id} module={module} />
            </div>
          </>
        ) : (
          <ModuleList />
        )}
      </main>
    </div>
  );
}
