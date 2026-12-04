"use client";

import { FormEvent, useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

// Número de WhatsApp del gym con código de país, solo dígitos. Ej.: "519XXXXXXXX"
const WHATSAPP = "";

// Para vender más cosas (suplementos, polos, guantes), agrégalas aquí.
const productos = [
    { id: "diario", name: "PASE DIARIO", price: 7, period: "por día", description: "Ideal para entrenar cuando lo necesites." },
    { id: "mensual", name: "MENSUAL", price: 60, period: "al mes", description: "Todo el mes para alcanzar tus objetivos.", featured: true },
    { id: "interdiario", name: "INTERDIARIO", price: 40, period: "al mes", description: "Entrena con flexibilidad entre días." },
];

function readSavedCart(): Record<string, number> {
    if (typeof window === "undefined") return {};

    try {
        const saved: unknown = JSON.parse(localStorage.getItem("dc-carrito") ?? "{}");
        if (typeof saved !== "object" || saved === null || Array.isArray(saved)) return {};

        return Object.fromEntries(
            productos.flatMap(({ id }) => {
                const quantity = (saved as Record<string, unknown>)[id];
                return typeof quantity === "number" && Number.isInteger(quantity) && quantity > 0
                    ? [[id, quantity]]
                    : [];
            }),
        );
    } catch (error) {
        console.warn("No se pudo cargar el carrito guardado.", error);
        return {};
    }
}

const subscribeToMount = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function Tienda() {
    const [cart, setCart] = useState<Record<string, number>>(readSavedCart);
    const [open, setOpen] = useState(false);
    const ready = useSyncExternalStore(subscribeToMount, getClientSnapshot, getServerSnapshot);
    const [order, setOrder] = useState("");

    useEffect(() => {
        if (!ready) return;
        try {
            localStorage.setItem("dc-carrito", JSON.stringify(cart));
        } catch (error) {
            console.warn("No se pudo guardar el carrito.", error);
        }
    }, [cart, ready]);

    const items = productos.filter((p) => cart[p.id] > 0);
    const count = items.reduce((n, p) => n + cart[p.id], 0);
    const total = items.reduce((n, p) => n + p.price * cart[p.id], 0);

    function change(id: string, delta: number) {
        setOrder("");
        setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) + delta) }));
    }

    function checkout(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const text = [
            "Hola DC Gym, quiero hacer este pedido:",
            ...items.map((p) => `- ${cart[p.id]} x ${p.name}: S/ ${p.price * cart[p.id]}`),
            `Total: S/ ${total}`,
            `Nombre: ${data.get("nombre")}`,
            `Celular: ${data.get("celular")}`,
            `Pago: ${data.get("pago")}`,
        ].join("\n");
        setOrder(text);
        if (WHATSAPP) window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }

    return (
        <>
            <div className="plan-grid">
                {productos.map((p) => (
                    <article className={`plan-card${p.featured ? " plan-featured" : ""}`} key={p.id}>
                        <div className="plan-top">
                            <span>MEMBRESÍA DC</span>
                            {p.featured && <span className="popular-tag">EL FAVORITO</span>}
                        </div>
                        <h3>{p.name}</h3>
                        <div className="plan-price"><strong>S/ {p.price}</strong><span>{p.period}</span></div>
                        <p>{p.description}</p>
                        <div className="plan-divider" />
                        <ul className="plan-benefits">
                            <li><span aria-hidden="true">✓</span>Sala de entrenamiento</li>
                            <li><span aria-hidden="true">✓</span>Zona de cardio</li>
                        </ul>
                        <button type="button" className="button button-lime" onClick={() => { change(p.id, 1); setOpen(true); }}>
                            <span>AGREGAR AL CARRITO</span>
                            <span className="plan-button-icon" aria-hidden="true">+</span>
                        </button>
                    </article>
                ))}
            </div>

            {ready && createPortal(
                <>
                    <button
                        type="button"
                        className="cart-fab"
                        onClick={() => setOpen(true)}
                        aria-label={`Abrir carrito (${count} ${count === 1 ? "producto" : "productos"})`}
                        aria-haspopup="dialog"
                        title="Abrir carrito"
                    >
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.4a2 2 0 0 0 1.9-1.4L22 8H6" />
                            <circle cx="10" cy="20" r="1" />
                            <circle cx="18" cy="20" r="1" />
                        </svg>
                        <b aria-hidden="true">{count}</b>
                    </button>

                    {open && (
                        <div className="cart-overlay" onClick={() => setOpen(false)}>
                            <aside className="cart" role="dialog" aria-modal="true" aria-label="Tu carrito" onClick={(e) => e.stopPropagation()}>
                                <div className="cart-head">
                                    <h3>TU CARRITO</h3>
                                    <button type="button" onClick={() => setOpen(false)} aria-label="Cerrar">✕</button>
                                </div>

                                {items.length === 0 ? (
                                    <p>Tu carrito está vacío. Elige un plan para empezar.</p>
                                ) : (
                                    <>
                                        {items.map((p) => (
                                            <div className="cart-row" key={p.id}>
                                                <div><strong>{p.name}</strong><span>S/ {p.price} {p.period}</span></div>
                                                <div className="qty">
                                                    <button type="button" onClick={() => change(p.id, -1)} aria-label={`Quitar ${p.name}`}>−</button>
                                                    <b>{cart[p.id]}</b>
                                                    <button type="button" onClick={() => change(p.id, 1)} aria-label={`Sumar ${p.name}`}>+</button>
                                                </div>
                                            </div>
                                        ))}
                                        <div className="cart-total"><span>TOTAL</span><strong>S/ {total}</strong></div>
                                        <form onSubmit={checkout}>
                                            <label>Nombre<input name="nombre" required autoComplete="name" /></label>
                                            <label>Celular<input name="celular" required type="tel" inputMode="numeric" pattern="9[0-9]{8}" title="9 dígitos, empieza en 9" autoComplete="tel-national" /></label>
                                            <label>Forma de pago
                                                <select name="pago">
                                                    <option>Pago en el local</option>
                                                    <option>Yape (coordinar por WhatsApp)</option>
                                                </select>
                                            </label>
                                            <button type="submit" className="button button-lime">
                                                {WHATSAPP ? "ENVIAR PEDIDO POR WHATSAPP" : "VER MI PEDIDO"}
                                            </button>
                                        </form>
                                        {order && (
                                            <div className="cart-order" role="status">
                                                {!WHATSAPP && <p>Pedido sin enviar: falta configurar el WhatsApp del gym.</p>}
                                                <pre>{order}</pre>
                                            </div>
                                        )}
                                    </>
                                )}
                            </aside>
                        </div>
                    )}
                </>,
                document.body,
            )}
        </>
    );
}
