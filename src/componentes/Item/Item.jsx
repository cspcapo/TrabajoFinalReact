import styles from './Item.module.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCarrito } from '../Context/CarritoContext';

function Item({ id, nombre, precio, imagen, stock }) {
    const [cantidad, setCantidad] = useState(1);  // 👈 arranca en 1 (no en 0)
    const [esFavorito, setEsFavorito] = useState(false);
    const [agregado, setAgregado] = useState(false);

    const { agregarAlCarrito } = useCarrito();     // 👈 consumimos el hook

    const incrementar = () => {
        if (cantidad < stock) setCantidad(cantidad + 1);
    };

    const decrementar = () => {
        if (cantidad > 1) setCantidad(cantidad - 1);
    };

    const manejarAgregar = () => {
        if (stock === 0) return;

        agregarAlCarrito({ id, nombre, precio, imagen, stock }, cantidad);

        // Feedback visual breve
        setAgregado(true);
        setTimeout(() => setAgregado(false), 1500);

        setCantidad(1);  // reiniciamos el contador local
    };

    const marcarComoFavorito = () => setEsFavorito(!esFavorito);

    return (
        <div className={styles.card}>
            <Link to={`/producto/${id}`}>
                <img src={imagen} className={styles.imagen} alt={`Foto de ${nombre}`} />
            </Link>

            <div className={styles.cardTitle}>
                <Link to={`/producto/${id}`} className={styles.tituloLink}>
                    <h3>{nombre}</h3>
                </Link>
                <span className={styles.favorito} onClick={marcarComoFavorito}>
                    {esFavorito ? '⭐' : '☆'}
                </span>
            </div>

            <p>Precio: ${precio}</p>
            <p>Stock: {stock}</p>

            <div className={styles.contador}>
                <button onClick={decrementar} disabled={cantidad <= 1}>-</button>
                <p>{cantidad}</p>
                <button onClick={incrementar} disabled={cantidad >= stock}>+</button>
            </div>

            <button
                onClick={manejarAgregar}
                disabled={stock === 0}
            >
                {stock === 0
                    ? 'Sin stock'
                    : agregado
                        ? '¡Agregado! ✅'
                        : 'Agregar al Carrito'}
            </button>
        </div>
    );
}

export default Item;