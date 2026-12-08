import styles from "./ListadoProductos.module.css";

function ListadoProductos({ productos, onEditar }) {
    if (productos.length === 0) {
        return <p>No hay productos cargados.</p>;
    }

    return (
        <ul className={styles.lista}>
            {productos.map((producto) => (
                <li key={producto.id} className={styles.item}>
                    <span>{producto.nombre}</span>
                    <span>{producto.detalles}</span>
                    <span>${producto.precio}</span>
                    <span>Stock: {producto.stock}</span>
                    <span>Oferta: {producto.oferta ? "Sí" : "No"}</span>

                    {/* 👇 Botón para editar */}
                    <button
                        className={styles.botonEditar}
                        onClick={() => onEditar(producto)}
                    >
                        Editar
                    </button>
                </li>
            ))}
        </ul>
    );
}

export default ListadoProductos;