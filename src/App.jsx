import { useState } from "react";
import "./index.css";

const productosIniciales = [
  { id: 1, nombre: "Camiseta básica", precio_actual: 25000 },
  { id: 2, nombre: "Zapatos deportivos", precio_actual: 80000 },
  { id: 3, nombre: "Pantalón jean", precio_actual: 60000 },
  { id: 4, nombre: "Chaqueta impermeable", precio_actual: 120000 },
  { id: 5, nombre: "Gorra", precio_actual: 15000 },
  { id: 6, nombre: "Sudadera", precio_actual: 70000 },
  { id: 7, nombre: "Falda", precio_actual: 40000 },
  { id: 8, nombre: "Bufanda", precio_actual: 20000 },
  { id: 9, nombre: "Camisa formal", precio_actual: 50000 },
  { id: 10, nombre: "Zapatos elegantes", precio_actual: 95000 },
];

function formatoPrecio(valor) {
  return `$${valor.toLocaleString("es-CO")}`;
}

export const Productos = () => {
  const [productos, setProductos] = useState(productosIniciales);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [nuevoPrecio, setNuevoPrecio] = useState("");

  const handleActualizarPrecio = async () => {
    if (!nuevoPrecio || isNaN(nuevoPrecio) || Number(nuevoPrecio) <= 0) {
      alert("Ingresa un precio válido");
      return;
    }

    const producto = productos.find((p) => p.id === selectedProductId);
    const nuevoPrecioNumerico = parseFloat(nuevoPrecio);

    if (!producto) {
      alert("Selecciona un producto primero.");
      return;
    }

    const body = {
      id: String(producto.id),
      precio_actual: nuevoPrecioNumerico,
    };

    console.log("Enviando a Lambda:", body);

    try {
      const response = await fetch(
        "https://9x9gv0p1b7.execute-api.us-east-1.amazonaws.com/prod/actualizar-precio",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(body),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Error al actualizar el precio");
      }

      const nuevosProductos = productos.map((prod) =>
        prod.id === producto.id
          ? { ...prod, precio_actual: nuevoPrecioNumerico }
          : prod
      );

      setProductos(nuevosProductos);
      setNuevoPrecio("");
      alert("✅ Precio actualizado y alerta enviada.");
    } catch (error) {
      console.error("Error:", error.message);
      alert("❌ No se pudo actualizar el precio.");
    }
  };

  const productoSeleccionado = productos.find(
    (prod) => prod.id === selectedProductId
  );

  return (
    <div>
      <h1 className="titulo">Lista de Productos</h1>
      <div className="contenedor-principal">
        <div className="lista-productos">
          {productos.map((prod) => (
            <div
              key={prod.id}
              className={`producto ${
                selectedProductId === prod.id ? "producto-seleccionado" : ""
              }`}
              onClick={() => setSelectedProductId(prod.id)}
            >
              <span>{prod.nombre}</span>
              <span>{formatoPrecio(prod.precio_actual)}</span>
            </div>
          ))}
        </div>

        {productoSeleccionado && (
          <div className="actualizar-seccion">
            <p>
              Actualizar precio de:{" "}
              <strong>{productoSeleccionado.nombre}</strong>
            </p>
            <input
              type="number"
              placeholder="Nuevo precio"
              value={nuevoPrecio}
              onChange={(e) => setNuevoPrecio(e.target.value)}
            />
            <button onClick={handleActualizarPrecio}>Actualizar</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Productos;
