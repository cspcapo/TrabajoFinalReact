import styles from "./ListadoProductos.module.css";

function ListadoProductos({ productos, onEditar, onEliminar }) {
    if (productos.length === 0) {
        return <p>No hay productos cargados.</p>;
    }

    return (
        // 👇 Envolver en un contenedor con ancho máximo
        <div className="mx-auto" style={{ maxWidth: "900px" }}>
            <div className="table-responsive">
                <table className="table table-hover align-middle">
                   
        
        <ul className={styles.lista}>
            {productos.map((producto) => (
                <li key={producto.id} className={styles.item}>
                    <span>{producto.nombre}</span>
                    <span>{producto.detalles}</span>
                    <span>${producto.precio}</span>
                    <span>Stock: {producto.stock}</span>
                    <span>Oferta: {producto.oferta ? "Sí" : "No"}</span>

                    <div className={styles.acciones}>
                        <button
                            className={styles.botonEditar}
                            onClick={() => onEditar(producto)}
                        >
                            Editar
                        </button>

                        {/*  botón de eliminar */}
                        <button
                            className={styles.botonEliminar}
                            onClick={() => onEliminar(producto)}
                        >
                            Eliminar
                        </button>
                    </div>
                </li>
            ))}
        </ul>
   
                </table>
            </div>
        </div>
    );
}

export default ListadoProductos;