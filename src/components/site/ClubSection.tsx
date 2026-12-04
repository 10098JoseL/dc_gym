import { ArrowIcon, SparkIcon } from "./icons";

export function StatsStrip() {
  return (
    <section className="stats-strip" aria-label="Lo que nos mueve">
      <div><strong>01</strong><span>UNA COMUNIDAD<br />QUE TE IMPULSA</span></div>
      <div><strong>02</strong><span>ENTRENAMIENTO<br />A TU MEDIDA</span></div>
      <div><strong>03</strong><span>ENERGÍA QUE<br />SE CONTAGIA</span></div>
      <div className="stats-tagline">TU ESFUERZO.<br /><em>TU HISTORIA.</em></div>
    </section>
  );
}

export function ClubSection() {
  return (
    <section className="experience section-pad" id="experiencia">
      <div className="experience-photo" aria-hidden="true">
        <span className="photo-caption">CADA DÍA CUENTA <i>— DC GYM</i></span>
      </div>
      <div className="experience-copy">
        <p className="eyebrow eyebrow-dark"><span /> BIENVENIDO A DC</p>
        <h2>A 2,926 m<br />CADA REP<br /><em>PESA MÁS.</em></h2>
        <p className="body-copy">
          Entrenar en la altura pide aire, cabeza y constancia. Ven a tu ritmo,
          empieza con lo que puedas hoy y súmale un poco cada semana.
        </p>
        <a className="dark-link" href="#entrenamientos">CONOCE NUESTRO MÉTODO <ArrowIcon /></a>
        <div className="experience-stamp" aria-label="Entrena con intención">
          <span>ENTRENA</span><strong>CON<br />INTENCIÓN</strong><SparkIcon className="stamp-icon" />
        </div>
      </div>
    </section>
  );
}

export function ManifestoSection() {
  return (
    <section className="manifesto">
      <span className="manifesto-mark" aria-hidden="true">“</span>
      <p>EL MEJOR ENTRENAMIENTO<br />ES EL QUE <em>DISFRUTAS.</em></p>
      <span className="manifesto-caption">Y EL MEJOR MOMENTO PARA EMPEZAR ES AHORA.</span>
    </section>
  );
}
