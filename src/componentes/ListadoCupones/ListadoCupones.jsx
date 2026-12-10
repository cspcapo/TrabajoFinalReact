import styles from "./ListadoCupones.module.css";

function ListadoCupones({ cupones, onEditar, onEliminar }) {
    if (cupones.length === 0) {
        return <p className={styles.vacio}>No hay cupones creados todavía.</p>;
    }

    return (
        <ul className={styles.lista}>
            {cupones.map((cupon) => (
                <li
                    key={cupon.codigo}
                    className={`${styles.item} ${!cupon.activo ? styles.inactivo : ""}`}
                >
                    <div className={styles.info}>
                        <strong className={styles.codigo}>{cupon.codigo}</strong>
                        <span className={styles.descuento}>
                            {cupon.tipo === "porcentaje"
                                ? `${cupon.valor}% off`
                                : `-$${cupon.valor}`}
                        </span>
                        {cupon.montoMinimo > 0 && (
                            <span className={styles.extra}>
                                Mín: ${cupon.montoMinimo}
                            </span>
                        )}
                        {cupon.fechaExpiracion && (
                            <span className={styles.extra}>
                                Vence: {cupon.fechaExpiracion}
                            </span>
                        )}
                        <span
                            className={
                                cupon.activo ? styles.estadoActivo : styles.estadoInactivo
                            }
                        >
                            {cupon.activo ? "✅ Activo" : "❌ Inactivo"}
                        </span>
                    </div>

                    <div className={styles.acciones}>
                        <button
                            className={styles.botonEditar}
                            onClick={() => onEditar(cupon)}
                        >
                            Editar
                        </button>
                        <button
                            className={styles.botonEliminar}
                            onClick={() => onEliminar(cupon)}
                        >
                            Eliminar
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    );
}

export default ListadoCupones;