import styles from "./ItemListContainer.module.css";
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
            .catch((error) => {
                setError(error.message);
            })
            .finally(() => {
                setCargando(false);
            });
    }, []);

    if (cargando) return <p>Cargando productos, por favor espere...</p>;
    if (error) return <p>Error: {error}</p>;

   
    const productosFiltrados = filtro
        ? productos.filter((p) => p[filtro.campo] === filtro.valor)
        : productos;

    return (
        <div className={styles.container}>
            <ItemList productos={productosFiltrados} mensaje={titulo} />
        </div>
    );
}

export default ItemListContainer;