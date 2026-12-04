import { ArrowIcon } from "./icons";

const classes = [
  {
    number: "01",
    name: "Fuerza",
    description: "Construye músculo. Gana confianza. Supera tus límites.",
    label: "POTENCIA",
    image: "strength",
  },
  {
    number: "02",
    name: "Funcional",
    description: "Movimientos reales para sentirte imparable cada día.",
    label: "ENERGÍA",
    image: "functional",
  },
  {
    number: "03",
    name: "Boxeo",
    description: "Suelta todo. Encuentra tu ritmo. Vuelve más fuerte.",
    label: "ACTITUD",
    image: "boxing",
  },
];

export default function TrainingSection() {
  return (
    <section className="training section-pad" id="entrenamientos">
      <div className="section-heading">
        <div>
          <p className="eyebrow"><span /> ENCUENTRA TU FORMA</p>
          <h2>MUCHAS FORMAS.<br /><em>UN MISMO OBJETIVO.</em></h2>
        </div>
        <p className="heading-note">ELIGE TU RETO.<br />NOSOTROS TE ACOMPAÑAMOS.</p>
      </div>
      <div className="class-grid">
        {classes.map((item) => (
          <a className={`class-card ${item.image}`} href="#planes" key={item.number}>
            <span className="class-number">{item.number}</span>
            <span className="class-label">{item.label}</span>
            <div className="class-info">
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <span className="card-arrow"><ArrowIcon /></span>
            </div>
          </a>
        ))}
      </div>
      <div className="training-foot">
        <span>NO HAY UNA SOLA FORMA DE SER FUERTE.</span>
        <span>ENCUENTRA LA TUYA <span aria-hidden="true">↗</span></span>
      </div>
    </section>
  );
}
