import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import styles from "./Login.module.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const manejarEnvio = async (e) => {
        e.preventDefault();
        setError("");
        setCargando(true);

        try {
            await login(email, password);
            navigate("/inicio");   // o a donde quieras redirigir
        } catch (err) {
            if (err.code === "auth/invalid-credential") {
                setError("Email o contraseña incorrectos.");
            } else if (err.code === "auth/invalid-email") {
                setError("El email no es válido.");
            } else {
                setError("No se pudo iniciar sesión. Intentá de nuevo.");
            }
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className={styles.container}>
            <h2>Iniciar sesión</h2>

            <form onSubmit={manejarEnvio} className={styles.formulario}>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoComplete="email"
                    />
                </div>

                <div>
                    <label htmlFor="password">Contraseña:</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        autoComplete="current-password"
                        minLength={6}
                    />
                </div>

                {error && <p className={styles.error}>{error}</p>}

                <button type="submit" disabled={cargando}>
                    {cargando ? "Ingresando..." : "Ingresar"}
                </button>
            </form>

            <p className={styles.pie}>
                ¿No tenés cuenta? <Link to="/registro">Registrate</Link>
            </p>
        </div>
    );
}

export default Login;