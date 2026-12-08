import { createContext, useContext, useEffect, useState } from "react";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
} from "firebase/auth";
import { auth } from "../../firestore/config";

// 1. Creamos el contexto
const AuthContext = createContext();

// 2. Provider: mantiene el usuario logueado y expone funciones
export function AuthProvider({ children }) {
    const [usuario, setUsuario] = useState(null);
    const [cargando, setCargando] = useState(true);

    // Cuando la app arranca, Firebase avisa si hay sesión activa
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setUsuario(user);
            setCargando(false);
        });

        // Cleanup: cuando se desmonta el Provider
        return () => unsubscribe();
    }, []);

    // Registro de un usuario nuevo
    const registro = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    };

    // Login de un usuario existente
    const login = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    };

    // Logout
    const logout = () => {
        return signOut(auth);
    };

    return (
        <AuthContext.Provider
            value={{
                usuario,
                cargando,
                registro,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// 3. Hook personalizado
export function useAuth() {
    const contexto = useContext(AuthContext);
    if (!contexto) {
        throw new Error("useAuth debe usarse dentro de <AuthProvider>");
    }
    return contexto;
}