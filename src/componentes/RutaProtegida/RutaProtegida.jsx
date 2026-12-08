import { Navigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

function RutaProtegida({ children }) {
    const { usuario, cargando } = useAuth();

    // Mientras Firebase verifica si hay sesión, mostramos "cargando"
    if (cargando) {
        return <p>Cargando...</p>;
    }

    // Si no hay usuario, redirige a /login
    if (!usuario) {
        return <Navigate to="/login" replace />;
    }

    // Si hay usuario, renderiza el hijo (Gestion)
    return children;
}

export default RutaProtegida;