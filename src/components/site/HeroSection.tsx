import { ArrowIcon } from "./icons";

export default function HeroSection() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-image" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-content">
        <p className="eyebrow"><span /> DC GYM · ANDAHUAYLAS, APURÍMAC</p>
        <h1>
          <span className="l1">AQUÍ SE</span>
          <span className="l2">ENTRENA</span>
          <span className="l3">CON GANAS</span>
        </h1>
        <p className="hero-copy">
          No entrenas para ser alguien más.<br />
          Entrenas para convertirte en quien eres.
        </p>
        <div className="hero-actions">
          <a className="button button-lime" href="#planes">ENCUENTRA TU PLAN <ArrowIcon /></a>
          <a className="text-link" href="#experiencia"><span className="play-icon">↓</span> DESCUBRE DC GYM</a>
        </div>
      </div>
      <a className="burst" href="#planes" aria-label="Pase diario a 7 soles">
        <span>PASE DIARIO</span><strong>S/7</strong><span>VEN HOY</span>
      </a>
      <div className="hero-bottom">
        <span>ENTRENA A TU MANERA. CRECE A TU RITMO.</span>
        <span className="scroll-cue">DESLIZA PARA DESCUBRIR <span>↓</span></span>
      </div>
    </section>
  );
}
