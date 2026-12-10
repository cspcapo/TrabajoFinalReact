import ItemList from "../ItemList/ItemList";
import { useState, useEffect } from "react";
import { readProductos } from "../../services/productosService";

function ItemListContainer({ titulo = "Nuestros Productos", filtro = null }) {
    const [productos, setProductos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        readProductos()
            .then(setProductos)
            .catch((err) => {
                console.error("Error al cargar productos:", err);
                setError(err.message);
            })
            .finally(() => setCargando(false));
    }, []);

    if (cargando) {
        return (
            <div className="d-flex justify-content-center my-5">
                <div className="spinner-border text-success" role="status">
                    <span className="visually-hidden">Cargando...</span>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container my-5">
                <div className="alert alert-danger text-center">
                    No pudimos cargar los productos. Intentá de nuevo en unos minutos.
                </div>
            </div>
        );
    }

    const productosFiltrados = filtro
        ? productos.filter((p) => p[filtro.campo] === filtro.valor)
        : productos;

    if (productosFiltrados.length === 0) {
        return (
            <div className="container my-5">
                <h2 className="text-center mb-4">{titulo}</h2>
                <p className="text-center text-muted">No hay productos disponibles en este momento.</p>
            </div>
        );
    }

    return (
        <div className="container my-4">
            <ItemList productos={productosFiltrados} mensaje={titulo} />
        </div>
    );
}

export default ItemListContainer;