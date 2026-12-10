import { Navigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

function RutaAdmin({ children }) {
    const { usuario, rol, cargando } = useAuth();

    if (cargando) return <p>Cargando...</p>;

    if (!usuario) return <Navigate to="/login" replace />;

    if (rol !== "admin") {
        return (
            <div style={{ padding: "3rem", textAlign: "center" }}>
                <h2>Acceso denegado</h2>
                <p>No tenés permisos para acceder a esta sección.</p>
            </div>
        );
    }

    return children;
}

export default RutaAdmin;