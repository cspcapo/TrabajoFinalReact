import { Link } from "react-router-dom";
import styles from "./Header.module.css";
import { useCarrito } from "../Context/CarritoContext";

function Header() {
  const { totalUnidades } = useCarrito();  // 👈 NUEVO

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
      </nav>
    </header>
  );
}

export default Header;