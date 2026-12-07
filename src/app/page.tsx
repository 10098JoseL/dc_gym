"use client";

import { useEffect, useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import Image from "next/image";

const address = "Jr. Guillermo Caceres Tresierra 178, Andahuaylas 03701";
const whatsappNumber = "51983659001";
const whatsappUrl = (message = "Hola, DC Gym. Quisiera información sobre sus servicios, planes y horarios.") =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
const services = [
  ["01", "Musculación y fuerza", "Entrena con intención y progresa a tu propio ritmo.", "dumbbell"],
  ["02", "Entrenamiento funcional", "Fuerza, movilidad y energía para tu día a día.", "spark"],
  ["03", "Cardio", "Activa tu cuerpo y construye resistencia sesión a sesión.", "pulse"],
  ["04", "Entrenamiento personal", "Acompañamiento cercano para trabajar tus objetivos.", "person"],
  ["05", "Clases grupales", "Comparte el esfuerzo y encuentra motivación en equipo.", "group"],
  ["06", "Acondicionamiento físico", "Mejora tu capacidad física con un trabajo integral.", "activity"],
];
const plans = [
  { name: "Pase diario", tag: "ACCESO POR UN DÍA", price: "S/ 7", period: "por día", description: "Entrena un día en DC Gym." },
  { name: "Interdiario mensual", tag: "ACCESO INTERDIARIO", price: "S/ 40", period: "al mes", description: "Entrena en días intercalados durante un mes." },
  { name: "Diario mensual", tag: "ACCESO DIARIO", price: "S/ 60", period: "al mes", description: "Entrena cada día durante un mes.", featured: true },
];
const gallery = [
  { name: "Entrena con propósito", image: "photo-strength" },
  { name: "Espacio para crecer", image: "photo-gym" },
  { name: "Energía en movimiento", image: "photo-class" },
  { name: "Tu siguiente repetición", image: "photo-training" },
];
const testimonials = [
  { photo: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=180&h=180&q=80", quote: "Llegué sin saber por dónde empezar y ahora entrenar ya es parte de mi semana." },
  { photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=180&h=180&q=80", quote: "Me gusta venir a mi ritmo, sentirme con más energía y celebrar cada pequeño avance." },
  { photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=180&h=180&q=80", quote: "Encontré un espacio donde puedo enfocarme en mí y mantener la constancia." },
  { photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=180&h=180&q=80", quote: "Cada sesión me deja con ganas de seguir superándome. Me encanta entrenar aquí." },
  { photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=180&h=180&q=80", quote: "Volví a disfrutar el ejercicio y estoy creando un hábito que sí puedo mantener." },
];

type IconName = "arrow-up-right" | "arrow-down" | "arrow-up" | "infinity" | "dumbbell" | "spark" | "pulse" | "person" | "group" | "activity" | "check" | "pin" | "clock" | "mail" | "phone" | "star" | "instagram" | "facebook";
type RevealStyle = CSSProperties & { "--reveal-delay"?: string };

function SvgIcon({ name }: { name: IconName }) {
  return <svg className="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === "arrow-up-right" && <><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>}
    {name === "arrow-down" && <><path d="M12 4v15" /><path d="m6 13 6 6 6-6" /></>}
    {name === "arrow-up" && <><path d="M12 20V5" /><path d="m6 11 6-6 6 6" /></>}
    {name === "infinity" && <path d="M6.5 16a4 4 0 1 1 3.2-1.6l4.6-4.8A4 4 0 1 1 17.5 16a4 4 0 0 1-3.2-1.6l-4.6-4.8A4 4 0 1 0 6.5 16Z" />}
    {name === "dumbbell" && <><path d="M6.5 6.5v11M3 9v6m18-6v6m-3.5-8.5v11M6.5 12h11" /></>}
    {name === "spark" && <path d="m12 3 1.9 5.7L20 11l-6.1 2.3L12 19l-1.9-5.7L4 11l6.1-2.3L12 3Z" />}
    {name === "pulse" && <><path d="M3 12h4l3-7 4 14 3-7h4" /></>}
    {name === "person" && <><circle cx="12" cy="8" r="3.5" /><path d="M5 21v-1a7 7 0 0 1 14 0v1" /></>}
    {name === "group" && <><path d="M16 21v-1a5 5 0 0 0-10 0v1" /><circle cx="11" cy="8" r="3" /><path d="M19 21v-1a5 5 0 0 0-3.5-4.8M16 5.2a3 3 0 0 1 0 5.6" /></>}
    {name === "activity" && <><path d="M4 19V5m0 14h16" /><path d="m7 15 4-5 3 3 5-7" /></>}
    {name === "check" && <path d="m5 12 4 4L19 6" />}
    {name === "pin" && <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>}
    {name === "clock" && <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>}
    {name === "mail" && <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>}
    {name === "phone" && <><path d="M7 3h3l1.5 4-2 1.5a15 15 0 0 0 6 6l1.5-2 4 1.5v3c0 1.1-.9 2-2 2C11 19 5 13 5 5c0-1.1.9-2 2-2Z" /></>}
    {name === "star" && <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z" />}
    {name === "instagram" && <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>}
    {name === "facebook" && <path d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h2V1.5c-.7-.1-1.7-.2-3-.2-3.2 0-5 1.9-5 5.3V9H7v4h3v8h4Z" />}
  </svg>;
}

function Icon({ name }: { name: IconName }) {
  return <span className="service-icon"><SvgIcon name={name} /></span>;
}

function Brand() {
  return <a className="brand" href="#inicio" aria-label="DC Gym, inicio"><Image className="brand-logo" src="/images/dc-gym-logo.jpg" alt="" width={54} height={54} /><span className="brand-copy"><b>DC GYM</b><small>ANDAHUAYLAS · APURÍMAC</small></span></a>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -35px 0px" });

    revealItems.forEach((item, index) => {
      item.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 90}ms`);
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormSent(true);
    event.currentTarget.reset();
  }

  return (
    <>
      <header className="site-header">
        <Brand />
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
        <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Navegación principal">
          {[["Inicio", "inicio"], ["Nosotros", "nosotros"], ["Servicios", "servicios"], ["Planes", "planes"], ["Contacto", "contacto"]].map(([label, id]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
          <a className="button button-primary nav-join" href="#planes" onClick={closeMenu}>Únete ahora <span className="button-icon"><SvgIcon name="arrow-up-right" /></span></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-backdrop" />
          <div className="hero-content">
            <p className="eyebrow"><span className="eyebrow-line" /> TU CLUB DE ENTRENAMIENTO EN ANDAHUAYLAS</p>
            <h1>TRANSFORMA TU CUERPO.<br /><span>SUPERA TUS LÍMITES.</span></h1>
            <p className="hero-copy">Entrena con propósito, alcanza tus objetivos y descubre tu mejor versión.</p>
            <div className="hero-actions"><a className="button button-primary" href="#planes">Comenzar ahora <span className="button-icon"><SvgIcon name="arrow-up-right" /></span></a><a className="button button-outline" href="#planes">Conocer planes <span className="button-icon"><SvgIcon name="arrow-down" /></span></a></div>
          </div>
          <div className="hero-note"><span className="live-dot" /> TU CAMBIO EMPIEZA HOY</div>
          <div className="hero-stats"><div><b>2,926 <small>m s. n. m.</small></b><span>ENTRENA EN ALTURA</span></div><div><b>01</b><span>COMUNIDAD QUE TE IMPULSA</span></div><div><b><SvgIcon name="infinity" /></b><span>FORMAS DE SUPERARTE</span></div></div>
          <a className="hero-scroll" href="#nosotros" aria-label="Desliza para descubrir">DESLIZA <SvgIcon name="arrow-down" /></a>
        </section>

        <section className="intro section-wrap" id="nosotros" data-reveal>
          <div className="intro-visual"><div className="intro-photo" /><div className="intro-badge"><span>DC</span><b>FUERZA<br />CON PROPÓSITO</b></div><span className="image-caption">ANDAHUAYLAS · APURÍMAC</span></div>
          <div className="intro-copy"><p className="eyebrow"><span className="eyebrow-line" /> CONOCE DC GYM</p><h2>Más que un gimnasio,<br /><em>una comunidad.</em></h2><p>Creemos que cada persona tiene su propio punto de partida. Aquí encontrarás el espacio, el equipo y la energía para dar el siguiente paso a tu manera.</p><p>Entrenar en la altura pide constancia. Te acompañamos para que cada sesión cuente, desde tu primera visita hasta cada nuevo objetivo.</p><a className="text-cta" href="#servicios">Descubre lo que puedes lograr <SvgIcon name="arrow-up-right" /></a>
            <div className="feature-list"><div><span>01</span><b>Instalaciones para entrenar</b></div><div><span>02</span><b>Equipamiento profesional</b></div><div><span>03</span><b>Un ambiente que motiva</b></div></div>
          </div>
        </section>

        <section className="services section-wrap" id="servicios" data-reveal>
          <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> ENCUENTRA TU FORMA</p><h2>Entrena a tu manera.<br /><em>Crece a tu ritmo.</em></h2></div><p>Un espacio para moverte, fortalecerte<br />y descubrir hasta dónde puedes llegar.</p></div>
          <div className="service-grid">{services.map(([number, title, description, icon], index) => <article className="service-card" data-reveal key={number} style={{ "--reveal-delay": `${index * 70}ms` } as RevealStyle}><div className="service-top"><Icon name={icon as IconName} /><span>{number}</span></div><h3>{title}</h3><p>{description}</p><a href="#planes" aria-label={`Ver planes para ${title}`}><SvgIcon name="arrow-up-right" /></a></article>)}</div>
        </section>

        <section className="quote-band"><p>NO HAY UNA SOLA FORMA DE SER FUERTE.<br /><em>ENCUENTRA LA TUYA.</em></p><span>DC GYM · ANDAHUAYLAS</span></section>

        <section className="plans section-wrap" id="planes" data-reveal>
          <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> TU SIGUIENTE PASO</p><h2>Elige cómo quieres<br /><em>sentirte más fuerte.</em></h2></div><p>Encuentra el plan que encaje contigo.<br />Consulta disponibilidad y tarifas en el club.</p></div>
          <div className="plan-grid">{plans.map((plan, index) => <article className={`plan-card${plan.featured ? " plan-featured" : ""}`} data-reveal key={plan.name} style={{ "--reveal-delay": `${index * 100}ms` } as RevealStyle}><div className="plan-kicker"><span>{plan.tag}</span></div><h3>{plan.name}</h3><p className="plan-description">{plan.description}</p><div className="plan-price"><b>{plan.price}</b><span>{plan.period}</span></div><div className="plan-divider" /><ul><li><span><SvgIcon name="check" /></span>Acceso al gimnasio</li></ul><a className={`button ${plan.featured ? "button-primary" : "button-outline"}`} href={whatsappUrl(`Hola, DC Gym. Quisiera información sobre el plan ${plan.name}: ${plan.price} ${plan.period}.`)} target="_blank" rel="noreferrer">Consultar este plan <span className="button-icon"><SvgIcon name="arrow-up-right" /></span></a></article>)}</div>
          <p className="editable-note">Consulta disponibilidad directamente con DC Gym.</p>
        </section>


        <section className="gallery section-wrap" id="galeria" data-reveal><div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> UN VISTAZO A DC</p><h2>Un lugar para<br /><em>ponerte en movimiento.</em></h2></div><p>Ven a conocer nuestras instalaciones<br />y encuentra tu espacio favorito.</p></div><div className="gallery-grid">{gallery.map((item, index) => <div className={`gallery-item ${item.image}`} data-reveal key={item.image} role="img" aria-label={item.name} style={{ "--reveal-delay": `${index * 90}ms` } as RevealStyle}><span>0{index + 1}</span><b>{item.name}</b></div>)}</div></section>

        <section className="testimonials section-wrap" id="comunidad" data-reveal><p className="eyebrow"><span className="eyebrow-line" /> VOCES DE LA COMUNIDAD</p><h2>Tu historia también<br /><em>empieza aquí.</em></h2><div className="testimonial-marquee" aria-label="Opiniones de la comunidad"><div className="testimonial-track">{[...testimonials, ...testimonials].map((testimonial, index) => <article className="testimonial-card" key={`${testimonial.photo}-${index}`} aria-hidden={index >= testimonials.length}><Image className="testimonial-photo" src={testimonial.photo} width={76} height={76} alt="Foto de una persona de la comunidad" unoptimized /><blockquote>“{testimonial.quote}”</blockquote></article>)}</div></div></section>

        <section className="contact section-wrap" id="contacto" data-reveal><div className="contact-copy"><p className="eyebrow"><span className="eyebrow-line" /> DA EL PRIMER PASO</p><h2>¿Listo para<br /><em>empezar?</em></h2><p>Ven a conocernos o escríbenos para consultar planes y disponibilidad.</p><div className="contact-details"><div><span className="detail-icon"><SvgIcon name="pin" /></span><p><b>Visítanos</b><span>{address}</span></p></div><div><span className="detail-icon"><SvgIcon name="clock" /></span><p><b>Horarios</b><span>Lunes a sábado: 6:00 a. m. a 1:00 p. m. y 3:00 p. m. a 10:00 p. m.</span></p></div><div><span className="detail-icon"><SvgIcon name="phone" /></span><p><b>WhatsApp</b><a href={whatsappUrl("Hola, DC Gym. Quisiera consultar sus planes y horarios.")} target="_blank" rel="noreferrer">983 659 001</a></p></div></div><div className="map-frame"><iframe title="Mapa de DC Gym en Andahuaylas" src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></div>
          <form className="contact-form" onSubmit={submitContact}><div><span className="form-kicker">HABLEMOS</span><h3>Cuéntanos qué buscas.</h3><p>Completa el formulario para preparar tu consulta.</p></div><label>Tu nombre<input name="name" autoComplete="name" placeholder="Nombre y apellido" required /></label><label>Correo electrónico<input name="email" type="email" autoComplete="email" placeholder="tu@correo.com" required /></label><label>¿En qué podemos ayudarte?<select name="interest" defaultValue=""><option value="" disabled>Selecciona una opción</option><option>Consultar planes</option><option>Conocer el gimnasio</option><option>Entrenamiento personal</option><option>Otra consulta</option></select></label><label>Mensaje<textarea name="message" rows={3} placeholder="Cuéntanos un poco más (opcional)" /></label><button className="button button-primary" type="submit">Enviar consulta <span className="button-icon"><SvgIcon name="arrow-up-right" /></span></button>{formSent && <p className="form-feedback" role="status">Formulario completado. Para recibir mensajes, configura el destino de envío del gimnasio.</p>}<small>El formulario aún no envía datos. Conecta un correo o servicio de recepción antes de publicarlo.</small></form>
        </section>
      </main>

      <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><Brand /><p>Entrena a tu manera.<br />Crece a tu ritmo.</p></div><div className="footer-links"><b>EXPLORA</b><a href="#nosotros">Nosotros</a><a href="#servicios">Servicios</a><a href="#planes">Planes</a></div><div className="footer-links"><b>ENCUÉNTRANOS</b><a href="#contacto">{address}</a><a href={whatsappUrl()} target="_blank" rel="noreferrer">WhatsApp: 983 659 001</a><span>[Correo por confirmar]</span></div><div className="footer-social"><b>SÍGUENOS</b><div><a href="#contacto" aria-label="Instagram, enlace pendiente"><SvgIcon name="instagram" /></a><a href="#contacto" aria-label="Facebook, enlace pendiente"><SvgIcon name="facebook" /></a></div><span>Redes sociales por confirmar</span></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} DC GYM ANDAHUAYLAS</span><span>FUERZA · CONSTANCIA · COMUNIDAD</span><a href="#inicio">VOLVER ARRIBA <SvgIcon name="arrow-up" /></a></div></footer>
      <a className="whatsapp-fab" href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="Abrir chat de WhatsApp con DC Gym"><SvgIcon name="phone" /><b>Contactar</b></a>
    </>
  );
}
