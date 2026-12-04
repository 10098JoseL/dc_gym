import { ArrowIcon } from "./icons";

const ADDRESS = "Jr. Guillermo Caceres Tresierra 178, Andahuaylas 03701";
const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`;

export default function ContactSection() {
  return (
    <section className="closing-cta" id="contacto">
      <div className="closing-image" aria-hidden="true" />
      <div className="closing-content">
        <p className="eyebrow"><span /> HOY ES UN GRAN DÍA PARA EMPEZAR</p>
        <h2>¿LISTO PARA<br /><em>SENTIRTE</em><br />IMPARABLE?</h2>
        <p>
          Tu primera sesión puede ser el comienzo de algo enorme.<br />
          <span>{ADDRESS}</span>
        </p>
        <a className="button button-lime" href="#planes">DA EL PRIMER PASO <ArrowIcon /></a>
      </div>
      <div className="location-map">
        <iframe
          src={MAP_EMBED_URL}
          title="Mapa de ubicación de DC Gym en Google Maps"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <span className="closing-vertical">NO ESPERES A SENTIRTE LISTO. EMPIEZA.</span>
    </section>
  );
}
