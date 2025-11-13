import React from "react";
import Logo from "../atoms/Logo";
import MenuNavegacion from "../molecules/MenuNavegacion";
import { useCarrito } from "../../context/CarritoContext";

export default function Header() {
  const { carrito } = useCarrito();
  const cantidadTotal = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <header>
      <div className="container">
        <div className="logo-container">
          <Logo />
        </div>

        <nav>
          <ul>
            <MenuNavegacion destino="/" texto="Inicio" />
            <MenuNavegacion destino="/productos" texto="Productos" />
            <MenuNavegacion destino="/nosotros" texto="Nosotros" />
            <MenuNavegacion destino="/blogs" texto="Blogs" />
            <MenuNavegacion destino="/contacto" texto="Contacto" />

            <li>
              <a href="/carrito" className="btn carrito-btn">
                <span className="icono-carrito">🛒</span>
                <span className="contador-carrito">{cantidadTotal}</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
