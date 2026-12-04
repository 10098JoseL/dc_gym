import Tienda from "../store/Tienda";

export default function MembershipSection() {
  return (
    <section className="membership section-pad" id="planes">
      <div className="section-heading">
        <div>
          <p className="eyebrow eyebrow-dark"><span /> TU SIGUIENTE PASO</p>
          <h2>ELIGE CÓMO<br /><em>QUIERES CRECER.</em></h2>
        </div>
        <p className="heading-note heading-note-dark">SIN ATAJOS.<br />A TU RITMO. A TU MANERA.</p>
      </div>
      <Tienda />
      <p className="plan-note">¿NO SABES CUÁL ELEGIR? <a href="#contacto">HABLEMOS Y LO DESCUBRIMOS JUNTOS <span>↗</span></a></p>
    </section>
  );
}
