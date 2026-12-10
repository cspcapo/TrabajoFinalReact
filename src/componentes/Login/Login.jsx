import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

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
            navigate("/inicio");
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
        <div className="container my-5" style={{ maxWidth: "400px" }}>
            <div className="card shadow-sm">
                <div className="card-body p-4">
                    <h2 className="card-title text-center mb-4">Iniciar sesión</h2>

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
                                autoComplete="current-password"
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
                                    Ingresando...
                                </>
                            ) : (
                                "Ingresar"
                            )}
                        </button>
                    </form>

                    <p className="text-center mt-3 mb-0">
                        ¿No tenés cuenta? <Link to="/registro" className="text-decoration-none">Registrate</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Login;