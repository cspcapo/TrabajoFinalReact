import { Link } from "react-router-dom";
import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <h1>Tienda Greennet</h1>
      <nav className={styles.nav}>
        <Link to="/" className={styles.enlace}>
          Inicio
        </Link>

        <Link to="/productos" className={styles.enlace}>
          Productos
        </Link>

        <Link to="/nosotros" className={styles.enlace}>
          Nosotros
        </Link>

        <Link to="/nuevo" className={styles.enlace}>
          Nuevo Producto
        </Link>

        <Link to="/carrito" className={styles.carrito}>
          🛒 Carrito
        </Link>
      </nav>
    </header>
  );
}

export default Header;
