import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCarrito } from '../Context/CarritoContext';

function Item({ id, nombre, precio, imagen, stock }) {
    const [cantidad, setCantidad] = useState(1);
    const [esFavorito, setEsFavorito] = useState(false);
    const [agregado, setAgregado] = useState(false);

    const { agregarAlCarrito } = useCarrito();

    const incrementar = () => {
        if (cantidad < stock) setCantidad(cantidad + 1);
    };

    const decrementar = () => {
        if (cantidad > 1) setCantidad(cantidad - 1);
    };

    const manejarAgregar = () => {
        if (stock === 0) return;
        agregarAlCarrito({ id, nombre, precio, imagen, stock }, cantidad);
        setAgregado(true);
        setTimeout(() => setAgregado(false), 1500);
        setCantidad(1);
    };

    const marcarComoFavorito = () => setEsFavorito(!esFavorito);

    return (
        <div className="card h-100 shadow-sm">
            <Link to={`/producto/${id}`}>
                <img
                    src={imagen}
                    className="card-img-top p-3"
                    alt={`Foto de ${nombre}`}
                    style={{ height: "200px", objectFit: "contain" }}
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://via.placeholder.com/200?text=Sin+imagen";
                    }}
                />
            </Link>

            <div className="card-body d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-2">
                    <Link to={`/producto/${id}`} className="text-decoration-none text-dark">
                        <h5 className="card-title mb-0">{nombre}</h5>
                    </Link>
                    <span
                        className="fs-4 text-warning"
                        style={{ cursor: 'pointer' }}
                        onClick={marcarComoFavorito}
                    >
                        {esFavorito ? '⭐' : '☆'}
                    </span>
                </div>

                <p className="card-text text-muted mb-1">Precio: ${precio}</p>
                <p className="card-text text-muted small mb-3">Stock: {stock}</p>

                <div className="mt-auto">
                    <div className="input-group input-group-sm mb-3 w-50 mx-auto">
                        <button className="btn btn-outline-secondary" onClick={decrementar} disabled={cantidad <= 1}>-</button>
                        <span className="form-control text-center">{cantidad}</span>
                        <button className="btn btn-outline-secondary" onClick={incrementar} disabled={cantidad >= stock}>+</button>
                    </div>

                    <button
                        className={`btn w-100 ${agregado ? 'btn-success' : 'btn-outline-success'}`}
                        onClick={manejarAgregar}
                        disabled={stock === 0}
                    >
                        {stock === 0 ? 'Sin stock' : agregado ? '¡Agregado! ✅' : 'Agregar al Carrito'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Item;