import { Link, useNavigate } from "react-router-dom";
import { useCarrito } from "../Context/CarritoContext";
import { useAuth } from "../Context/AuthContext";

function Header() {
    const { totalUnidades } = useCarrito();
    const { usuario, rol, logout } = useAuth();
    const navigate = useNavigate();

    const manejarLogout = async () => {
        await logout();
        navigate("/inicio");
    };

    return (
        <header className="bg-white border-bottom shadow-sm">
            <div className="container py-3">
                <h1 className="text-center text-dark mb-3 fw-bold fs-1">
                    Tienda GreenNet
                </h1>

                <nav className="d-flex flex-wrap justify-content-center align-items-center gap-3">
                    <Link to="/inicio" className="text-decoration-none text-dark fw-semibold fs-5">Inicio</Link>
                    <Link to="/productos" className="text-decoration-none text-dark fw-semibold fs-5">Productos</Link>
                    <Link to="/nosotros" className="text-decoration-none text-dark fw-semibold fs-5">Nosotros</Link>

                    {rol === "admin" && (
                        <>
                            <Link to="/gestion" className="text-decoration-none text-dark fw-semibold fs-5">Gestión</Link>
                            <Link to="/cupones" className="text-decoration-none text-dark fw-semibold fs-5">Cupones</Link>
                        </>
                    )}

                    <Link to="/carrito" className="position-relative text-decoration-none text-dark fw-semibold fs-5">
                        🛒 Carrito
                        {totalUnidades > 0 && (
                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                {totalUnidades}
                            </span>
                        )}
                    </Link>

                    {usuario ? (
                        <div className="d-flex align-items-center gap-2">
                            <span className="text-dark small" title={usuario.email}>
                                👤 {usuario.email}
                                {rol === "admin" && " (admin)"}
                            </span>
                            <button
                                onClick={manejarLogout}
                                className="btn btn-sm btn-outline-danger"
                            >
                                Cerrar sesión
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="btn btn-sm btn-success">Login</Link>
                    )}
                </nav>
            </div>
        </header>
    );
}

export default Header;