import { Link, useNavigate } from "react-router-dom";
import styles from "./Header.module.css";
import { useCarrito } from "../Context/CarritoContext";
import { useAuth } from "../Context/AuthContext";

function Header() {
    const { totalUnidades } = useCarrito();
    const { usuario, rol, logout } = useAuth();   // 👈 rol
    const navigate = useNavigate();

    const manejarLogout = async () => {
        await logout();
        navigate("/inicio");
    };

    return (
        <header className={styles.header}>
            <h1>Tienda Greennet</h1>
            <nav className={styles.nav}>
                <Link to="/inicio" className={styles.enlace}>Inicio</Link>
                <Link to="/productos" className={styles.enlace}>Productos</Link>
                <Link to="/nosotros" className={styles.enlace}>Nosotros</Link>

                {/* 👇 Solo admin */}
                {rol === "admin" && (
                    <>
                        <Link to="/gestion" className={styles.enlace}>Gestión</Link>
                        <Link to="/cupones" className={styles.enlace}>Cupones</Link>
                    </>
                )}

                <Link to="/carrito" className={styles.carrito}>
                    🛒 Carrito {totalUnidades > 0 && <span className={styles.badge}>{totalUnidades}</span>}
                </Link>

                {usuario ? (
                    <div className={styles.usuario}>
                        <span title={usuario.email}>
                            👤 {usuario.email}
                            {rol === "admin" && " (admin)"}
                        </span>
                        <button onClick={manejarLogout}>Cerrar sesión</button>
                    </div>
                ) : (
                    <Link to="/login" className={styles.enlace}>Login</Link>
                )}
            </nav>
        </header>
    );
}

export default Header;