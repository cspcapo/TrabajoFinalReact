import { useEffect, useState } from "react";
import { readEquipo } from "../../services/equipoService";

function EquipoContainer() {
    const [equipo, setEquipo] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        readEquipo()
            .then(setEquipo)
            .catch((err) => setError(err.message))
            .finally(() => setCargando(false));
    }, []);

    if (cargando) return (
        <div className="d-flex justify-content-center my-5">
            <div className="spinner-border text-success" role="status"></div>
        </div>
    );

    if (error) return <div className="alert alert-danger m-4 text-center">Error al cargar el equipo.</div>;

    return (
        <div className="container my-5">
            <h1 className="text-center mb-5">Nuestro equipo</h1>
            {equipo.length === 0 ? (
                <p className="text-center text-muted">No hay integrantes para mostrar.</p>
            ) : (
                <div className="row g-4 justify-content-center">
                    {equipo.map((miembro) => {
                        const nombreImagen = miembro.imagen?.split("/").pop();
                        return (
                            <div key={miembro.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                                <div className="card h-100 shadow-sm text-center">
                                    {nombreImagen && (
                                        <img
                                            src={`/Imagenes/${nombreImagen}`}
                                            className="card-img-top"
                                            alt={`Foto de ${miembro.nombre}`}
                                            style={{ height: "200px", objectFit: "cover" }}
                                            onError={(e) => { e.target.src = "https://via.placeholder.com/200?text=Sin+foto"; }}
                                        />
                                    )}
                                    <div className="card-body">
                                        <h5 className="card-title">{miembro.nombre}</h5>
                                        <p className="card-text text-muted small">{miembro.puesto}</p>
                                        {miembro.edad != null && <p className="small mb-2">{miembro.edad} años</p>}
                                        {miembro.email && (
                                            <a href={`mailto:${miembro.email}`} className="text-decoration-none small">
                                                {miembro.email}
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default EquipoContainer;
