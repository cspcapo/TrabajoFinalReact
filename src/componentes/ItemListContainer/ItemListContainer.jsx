import styles from "./ItemListContainer.module.css";
import ItemList from "../ItemList/ItemList";
import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firestore/config";

function ItemListContainer({ titulo = "Nuestros Productos", filtro = null }) {
    const [productos, setProductos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const productosDB = collection(db, "productos");
        getDocs(productosDB)
            .then((respuesta) => {
                const data = respuesta.docs.map((doc) => ({
                    ...doc.data(),
                    id: doc.id,
                }));
                setProductos(data);
            })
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