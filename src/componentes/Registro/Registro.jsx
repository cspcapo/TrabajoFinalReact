import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../../firestore/config";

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
            const credencial = await registro(email, password);
            const user = credencial.user;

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
        <div className="container my-5" style={{ maxWidth: "400px" }}>
            <div className="card shadow-sm">
                <div className="card-body p-4">
                    <h2 className="card-title text-center mb-4">Crear cuenta</h2>

                    <form onSubmit={manejarEnvio}>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email:</label>
                            <input
                                id="email"
                                type="email"
                                className="form-control"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                autoComplete="email"
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="password" className="form-label">Contraseña:</label>
                            <input
                                id="password"
                                type="password"
                                className="form-control"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                autoComplete="new-password"
                                minLength={6}
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="confirmar" className="form-label">Confirmar contraseña:</label>
                            <input
                                id="confirmar"
                                type="password"
                                className="form-control"
                                value={confirmarPassword}
                                onChange={(e) => setConfirmarPassword(e.target.value)}
                                required
                                autoComplete="new-password"
                                minLength={6}
                            />
                        </div>

                        {error && (
                            <div className="alert alert-danger py-2" role="alert">
                                {error}
                            </div>
                        )}

                        <button type="submit" className="btn btn-success w-100" disabled={cargando}>
                            {cargando ? (
                                <>
                                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                    Creando cuenta...
                                </>
                            ) : (
                                "Registrarme"
                            )}
                        </button>
                    </form>

                    <p className="text-center mt-3 mb-0">
                        ¿Ya tenés cuenta? <Link to="/login" className="text-decoration-none">Iniciá sesión</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Registro;