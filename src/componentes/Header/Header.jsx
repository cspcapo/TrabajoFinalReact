import { Link, useNavigate } from "react-router-dom";
import styles from "./Header.module.css";
import { useCarrito } from "../Context/CarritoContext";
import { useAuth } from "../Context/AuthContext";       // 👈 NUEVO

function Header() {
    const { totalUnidades } = useCarrito();
    const { usuario, logout } = useAuth();               // 👈 NUEVO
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
                <Link to="/gestion" className={styles.enlace}>Gestión</Link>

                <Link to="/carrito" className={styles.carrito}>
                    🛒 Carrito {totalUnidades > 0 && <span className={styles.badge}>{totalUnidades}</span>}
                </Link>

                {/* 👇 NUEVO: login/logout */}
                {usuario ? (
                    <div className={styles.usuario}>
                        <span title={usuario.email}>👤 {usuario.email}</span>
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