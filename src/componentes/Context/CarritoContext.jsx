import { createContext, useContext, useState } from "react";


const CarritoContext = createContext();

//Provider: mantiene el estado global y expone funciones
export function CarritoProvider({ children }) {
    const [carrito, setCarrito] = useState([]);

    // Agregar producto (si ya existe, sumamos cantidad)
    const agregarAlCarrito = (producto, cantidad = 1) => {
        setCarrito((prev) => {
            const existe = prev.find((item) => item.id === producto.id);

            if (existe) {
                // Sumamos la cantidad y respetamos el stock máximo
                const nuevaCantidad = Math.min(
                    existe.cantidad + cantidad,
                    producto.stock
                );
                return prev.map((item) =>
                    item.id === producto.id
                        ? { ...item, cantidad: nuevaCantidad }
                        : item
                );
            }

            // Si no existe, lo agregamos
            return [...prev, { ...producto, cantidad }];
        });
    };

    // Eliminar un producto del carrito
    const eliminarDelCarrito = (id) => {
        setCarrito((prev) => prev.filter((item) => item.id !== id));
    };

    // Vaciar todo el carrito
    const vaciarCarrito = () => {
        setCarrito([]);
    };

    // Total de unidades (para el badge del header)
    const totalUnidades = carrito.reduce(
        (acc, item) => acc + item.cantidad,
        0
    );

    // Total en dinero
    const totalPrecio = carrito.reduce(
        (acc, item) => acc + item.precio * item.cantidad,
        0
    );

    return (
        <CarritoContext.Provider
            value={{
                carrito,
                agregarAlCarrito,
                eliminarDelCarrito,
                vaciarCarrito,
                totalUnidades,
                totalPrecio,
            }}
        >
            {children}
        </CarritoContext.Provider>
    );
}

//  Hook personalizado para consumir el contexto
export function useCarrito() {
    const contexto = useContext(CarritoContext);
    if (!contexto) {
        throw new Error("useCarrito debe usarse dentro de <CarritoProvider>");
    }
    return contexto;
}