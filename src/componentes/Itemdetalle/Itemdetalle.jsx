import { useEffect, useState } from 'react';
import styles from './ItemDetalle.module.css';
import { useParams } from "react-router-dom";
import { Link } from 'react-router-dom';

function ItemDetalle() {

    const { id } = useParams();

    const [productos, setProductos] = useState([]);

    const [error, setError] = useState(null);

    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        fetch('/data/productos.json')
            .then((respuesta) => {
                if (!respuesta.ok) {
                    throw new Error('No se pudo cargar la información de los productos');
                }
                return respuesta.json();
            })
            .then((datos) => {
                setProductos(datos);
            })
            .catch((error) => {
                setError(error.message);
            })
            .finally(() => {
                setCargando(false);
            });
    }, []);

    if (cargando) {
        return <p>Cargando producto...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    const productoId = productos.find((producto) => producto.id === id);

    return (
        <div className={styles.card}>
            <img src={productoId.imagen} className={styles.imagen} alt="" />
            <div className={styles.cardTitle}>
                <h2>{productoId.nombre}</h2>
            </div>
            <h3>{productoId.detalles}</h3>
            <p>Precio: ${productoId.precio}</p>
            <Link to='/productos'>Volver a Productos</Link>
        </div>
    );
}

export default ItemDetalle;