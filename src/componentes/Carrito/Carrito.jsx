import { Link } from "react-router-dom";
import { useCarrito } from "../Context/CarritoContext";
import styles from "./Carrito.module.css";

function Carrito() {
    const {
        carrito,
        eliminarDelCarrito,
        vaciarCarrito,
        totalUnidades,
        totalPrecio,
    } = useCarrito();

    if (carrito.length === 0) {
        return (
            <div className={styles.vacio}>
                <h2>Tu carrito está vacío</h2>
                <Link to="/productos">Ir a productos</Link>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <h2>Carrito de compras</h2>

            <ul className={styles.lista}>
                {carrito.map((item) => (
                    <li key={item.id} className={styles.item}>
                        <img
                            src={item.imagen}
                            alt={item.nombre}
                            className={styles.imagen}
                        />
                        <div className={styles.info}>
                            <h3>{item.nombre}</h3>
                            <p>Precio unitario: ${item.precio}</p>
                            <p>Cantidad: {item.cantidad}</p>
                            <p>
                                <strong>
                                    Subtotal: ${item.precio * item.cantidad}
                                </strong>
                            </p>
                        </div>
                        <button
                            className={styles.botonEliminar}
                            onClick={() => eliminarDelCarrito(item.id)}
                        >
                            Eliminar
                        </button>
                    </li>
                ))}
            </ul>

            <div className={styles.resumen}>
                <p>Total unidades: {totalUnidades}</p>
                <p>Total a pagar: <strong>${totalPrecio}</strong></p>

                <div className={styles.acciones}>
                    <button
                        className={styles.botonVaciar}
                        onClick={vaciarCarrito}
                    >
                        Vaciar carrito
                    </button>
                    <Link to="/productos" className={styles.botonSeguir}>
                        Seguir comprando
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Carrito;