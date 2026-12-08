import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import styles from "./ItemDetalle.module.css";
import { readProductos } from "../../services/productosService";

function Itemdetalle() {
    const { id } = useParams();
    const [productos, setProductos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        readProductos()
            .then(setProductos)
            .catch((e) => setError(e.message))
            .finally(() => setCargando(false));
    }, []);

    if (cargando) return <p>Cargando producto...</p>;
    if (error) return <p>Error: {error}</p>;

    const productoId = productos.find((producto) => producto.id === id);

    // 👇 GUARD: si no existe, mensaje claro
    if (!productoId) {
        return (
            <div>
                <h2>Producto no encontrado</h2>
                <Link to="/productos">Volver a Productos</Link>
            </div>
        );
    }

    return (
        <div className={styles.card}>
            <img src={productoId.imagen} className={styles.imagen} alt={`Foto de ${productoId.nombre}`} />
            <div className={styles.cardTitle}>
                <h2>{productoId.nombre}</h2>
            </div>
            <h3>{productoId.detalles}</h3>
            <p>Precio: ${productoId.precio}</p>
            <p>Stock: {productoId.stock}</p>
            {productoId.oferta && <p>🔥 En oferta</p>}
            <Link to="/productos">Volver a Productos</Link>
        </div>
    );
}

export default Itemdetalle;