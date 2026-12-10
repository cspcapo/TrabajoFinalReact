import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../../firestore/config";
import styles from "./Registro.module.css";

function Registro() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmarPassword, setConfirmarPassword] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    const { registro } = useAuth();
    const navigate = useNavigate();

    const manejarEnvio = async (e) => {
        e.preventDefault();
        setError("");

        if (password !== confirmarPassword) {
            setError("Las contraseñas no coinciden.");
            return;
        }

        if (password.length < 6) {
            setError("La contraseña debe tener al menos 6 caracteres.");
            return;
        }

        setCargando(true);

        try {
            // 1. Creamos el usuario en Firebase Auth
            const credencial = await registro(email, password);
            const user = credencial.user;

            // 2. Creamos su documento en la colección "usuarios" con rol "cliente"
            await setDoc(doc(db, "usuarios", user.uid), {
                email: user.email,
                rol: "cliente",
                creadoEn: new Date().toISOString(),
            });

            navigate("/inicio");
        } catch (err) {
            console.error("Error completo de Firebase:", err);
            if (err.code === "auth/email-already-in-use") {
                setError("Ya existe una cuenta con ese email.");
            } else if (err.code === "auth/invalid-email") {
                setError("El email no es válido.");
            } else if (err.code === "auth/weak-password") {
                setError("La contraseña es muy débil (mínimo 6 caracteres).");
            } else {
                setError(`Error inesperado: ${err.code || err.message}`);
            }
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className={styles.container}>
            <h2>Crear cuenta</h2>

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
                        autoComplete="new-password"
                        minLength={6}
                    />
                </div>

                <div>
                    <label htmlFor="confirmar">Confirmar contraseña:</label>
                    <input
                        id="confirmar"
                        type="password"
                        value={confirmarPassword}
                        onChange={(e) => setConfirmarPassword(e.target.value)}
                        required
                        autoComplete="new-password"
                        minLength={6}
                    />
                </div>

                {error && <p className={styles.error}>{error}</p>}

                <button type="submit" disabled={cargando}>
                    {cargando ? "Creando cuenta..." : "Registrarme"}
                </button>
            </form>

            <p className={styles.pie}>
                ¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
            </p>
        </div>
    );
}

export default Registro;