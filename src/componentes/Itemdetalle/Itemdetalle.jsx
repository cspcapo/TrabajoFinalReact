import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { readProductos } from "../../services/productosService";
import { useCarrito } from "../Context/CarritoContext";

function Itemdetalle() {
    const { id } = useParams();
    const [productos, setProductos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);

    const [cantidad, setCantidad] = useState(1);
    const [agregado, setAgregado] = useState(false);

    const { agregarAlCarrito } = useCarrito();

    useEffect(() => {
        readProductos()
            .then(setProductos)
            .catch((err) => setError(err.message))
            .finally(() => setCargando(false));
    }, []);

    if (cargando) return (
        <div className="d-flex justify-content-center my-5">
            <div className="spinner-border text-success" role="status"></div>
        </div>
    );

    if (error) return <div className="alert alert-danger m-4">Error al cargar el producto.</div>;

    const producto = productos.find((p) => p.id === id);

    if (!producto) {
        return (
            <div className="container my-5 text-center">
                <h2>Producto no encontrado</h2>
                <Link to="/productos" className="btn btn-success mt-3">Volver a Productos</Link>
            </div>
        );
    }

    const incrementar = () => { if (cantidad < producto.stock) setCantidad(cantidad + 1); };
    const decrementar = () => { if (cantidad > 1) setCantidad(cantidad - 1); };

    const manejarAgregar = () => {
        if (producto.stock === 0) return;
        agregarAlCarrito(producto, cantidad);
        setAgregado(true);
        setTimeout(() => setAgregado(false), 1500);
        setCantidad(1);
    };

    return (
        <div className="container my-5">
            <div className="card shadow-sm mx-auto" style={{ maxWidth: "900px" }}>
                <div className="row g-0">
                    <div className="col-md-5 d-flex align-items-center justify-content-center bg-light p-4">
                        <img
                            src={producto.imagen}
                            className="img-fluid"
                            alt={producto.nombre}
                            style={{ maxHeight: "300px", objectFit: "contain" }}
                        />
                    </div>
                    <div className="col-md-7">
                        <div className="card-body p-4">
                            {producto.oferta && <span className="badge bg-warning text-dark mb-2">🔥 En oferta</span>}
                            <h2 className="card-title">{producto.nombre}</h2>
                            <p className="text-muted mb-3">{producto.detalle}</p>
                            <h3 className="text-success mb-3">${producto.precio}</h3>
                            <p className="mb-4">Stock disponible: {producto.stock}</p>

                            {producto.stock > 0 && (
                                <div className="d-flex align-items-center gap-3 mb-4">
                                    <div className="input-group w-50">
                                        <button className="btn btn-outline-secondary" onClick={decrementar} disabled={cantidad <= 1}>-</button>
                                        <span className="form-control text-center">{cantidad}</span>
                                        <button className="btn btn-outline-secondary" onClick={incrementar} disabled={cantidad >= producto.stock}>+</button>
                                    </div>
                                </div>
                            )}

                            <button
                                className={`btn ${agregado ? 'btn-success' : 'btn-outline-success'} w-100 mb-3`}
                                onClick={manejarAgregar}
                                disabled={producto.stock === 0}
                            >
                                {producto.stock === 0 ? 'Sin stock' : agregado ? '¡Agregado! ✅' : 'Agregar al carrito'}
                            </button>

                            <Link to="/productos" className="text-decoration-none">← Volver a Productos</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Itemdetalle;