import { ArrowIcon, SparkIcon } from "./icons";

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a className={`brand${footer ? " brand-footer" : ""}`} href="#inicio" aria-label="DC Gym, inicio">
      <span className="brand-mark">DC</span>
      <span className="brand-name">
        <strong>DC</strong>
        <span>GYM</span>
      </span>
    </a>
  );
}

export function SiteHeader() {
  return (
    <>
      <div className="announcement">
        <span className="announcement-dot" />
        TU CAMBIO NO EMPIEZA EL LUNES. EMPIEZA HOY.
        <a href="#planes">ENTRENA CON NOSOTROS <span aria-hidden="true">↗</span></a>
      </div>

      <header className="site-header">
        <Brand />
        <nav className="main-nav" aria-label="Navegación principal">
          <a href="#experiencia">El club</a>
          <a href="#entrenamientos">Entrenamientos</a>
          <a href="#planes">Tienda</a>
        </nav>
        <a className="header-cta" href="#planes">EMPIEZA AHORA <ArrowIcon /></a>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <Brand footer />
          <p>ENTRENA A TU MANERA.<br />CRECE A TU RITMO.</p>
        </div>
        <div className="footer-links">
          <span>DESCUBRE DC</span>
          <a href="#experiencia">El club</a>
          <a href="#entrenamientos">Entrenamientos</a>
          <a href="#planes">Tienda</a>
        </div>
        <div className="footer-links footer-contact">
          <span>¿EMPEZAMOS?</span>
          <a href="#contacto">Ver mapa y dirección <span>↗</span></a>
          <a href="#planes">Encuentra tu plan</a>
          <a href="#inicio">Volver arriba ↑</a>
        </div>
        <div className="footer-signoff">MOVE<br /><em>WITH</em><br />INTENT.</div>
      </div>
      <div className="footer-bottom">
        <span>© DC GYM. MUÉVETE CON INTENCIÓN.</span>
        <span>HECHO PARA QUIENES NO SE RINDEN. <SparkIcon className="footer-spark-icon" /></span>
      </div>
    </footer>
  );
}
