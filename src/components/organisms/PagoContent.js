import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCarrito } from "../../context/CarritoContext";
import "../../estilothegoalstore.css"; 

export default function PagoContent({ exito }) {
  const navigate = useNavigate();
  const { clearCart } = useCarrito(); 
  const [pedido, setPedido] = useState(null);
  const formatPrice = (n) => `$${(n ?? 0).toLocaleString("es-CL")}`;

  useEffect(() => {
    const data = localStorage.getItem("ultimoPedido");
    if (data) setPedido(JSON.parse(data));
  }, []);

  if (!pedido) {
    return (
      <div className="pago-exitoso-container">
        <div className="pago-card">
          <h2>No hay datos de compra.</h2>
          <button
            className="pago-btn-volver"
            onClick={() => navigate("/productos")}
          >
            Volver a la tienda
          </button>
        </div>
      </div>
    );
  }

  const { carrito = [], total = 0, form = {} } = pedido;
  const numeroOrden = Math.floor(Math.random() * 900000) + 100000;

  const volverTienda = () => {
    clearCart(); 
    navigate("/productos"); 
  };

  return (
    <div className="pago-exitoso-container">
      <div className="pago-card">
        {exito ? (
          <>
            <h2 className="pago-titulo">
              ✅ Se ha realizado la compra.{" "}
              <span className="pago-num-orden">nro #{numeroOrden}</span>
            </h2>
            <p className="pago-codigo-orden">
              Código de orden: ORDER{numeroOrden}
            </p>

            <h3 className="pago-subtitulo">Datos del comprador</h3>
            <div className="pago-info-cliente">
              <p><strong>Nombre:</strong> {form.nombre}</p>
              <p><strong>Correo:</strong> {form.email}</p>
              <p><strong>Dirección:</strong> {form.direccion}</p>
              <p><strong>Ciudad:</strong> {form.ciudad}</p>
            </div>

            <h3 className="pago-subtitulo">Resumen de productos</h3>
            <table className="pago-tabla">
              <thead>
                <tr>
                  <th>Imagen</th>
                  <th>Nombre</th>
                  <th>Precio</th>
                  <th>Cantidad</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {carrito.map((item) => (
                  <tr key={item.nombre}>
                    <td>
                      <img src={item.imagen} alt={item.nombre} />
                    </td>
                    <td>{item.nombre}</td>
                    <td>{formatPrice(item.precio)}</td>
                    <td>x{item.cantidad}</td>
                    <td>{formatPrice(item.precio * item.cantidad)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h3 className="pago-total">Total pagado: {formatPrice(total)}</h3>

            <div className="pago-botones">
            </div>

            <button onClick={volverTienda} className="pago-btn-volver">
              Volver a la tienda
            </button>
          </>
        ) : (
          <h2>❌ Error al procesar la compra</h2>
        )}
      </div>
    </div>
  );
}
