import { useEffect, useState } from "react";
import { readEquipo } from "../../services/equipoService";
import styles from "./EquipoContainer.module.css";

function EquipoContainer() {
    const [equipo, setEquipo] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        readEquipo()
            .then(setEquipo)
            .catch((error) => {
                setError(error.message);
            })
            .finally(() => {
                setCargando(false);
            });
    }, []);

    if (cargando) {
        return <p role="status">Cargando equipo...</p>;
    }

    if (error) {
        return <p role="alert">Error al cargar el equipo: {error}</p>;
    }

    return (
        <section className={styles.container} aria-labelledby="equipo-titulo">
            <h1 id="equipo-titulo">Nuestro equipo</h1>
            {equipo.length === 0 ? (
                <p>No hay integrantes del equipo para mostrar.</p>
            ) : (
                <ul className={styles.lista}>
                    {equipo.map((miembro) => {
                        const nombreImagen = miembro.imagen?.split("/").pop();

                        return (
                            <li key={miembro.id} className={styles.tarjeta}>
                                {nombreImagen && (
                                    <img
                                        className={styles.imagen}
                                        src={`/Imagenes/${nombreImagen}`}
                                        alt={`Foto de ${miembro.nombre}`}
                                    />
                                )}
                                <div className={styles.informacion}>
                                    <h2>{miembro.nombre}</h2>
                                    <p className={styles.puesto}>{miembro.puesto}</p>
                                    {miembro.edad != null && (
                                        <p>{miembro.edad} años</p>
                                    )}
                                    {miembro.email && (
                                        <a href={`mailto:${miembro.email}`}>
                                            {miembro.email}
                                        </a>
                                    )}
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}
        </section>
    );
}

export default EquipoContainer;
