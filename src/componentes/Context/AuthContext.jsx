import { createContext, useContext, useEffect, useState } from "react";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";   // 👈 NUEVO
import { auth, db } from "../../firestore/config"; // 👈 NUEVO

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [usuario, setUsuario] = useState(null);
    const [rol, setRol] = useState(null);           // 👈 NUEVO
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            setUsuario(user);

            if (user) {
                // 👇 Buscamos el rol en Firestore
                try {
                    const docRef = doc(db, "usuarios", user.uid);
                    const docSnap = await getDoc(docRef);

                    if (docSnap.exists()) {
                        setRol(docSnap.data().rol);
                    } else {
                        setRol("cliente"); // por si no se creó el documento
                    }
                } catch (err) {
                    console.error("Error al obtener rol:", err);
                    setRol("cliente");
                }
            } else {
                setRol(null);
            }

            setCargando(false);
        });

        return () => unsubscribe();
    }, []);

    const registro = (email, password) =>
        createUserWithEmailAndPassword(auth, email, password);

    const login = (email, password) =>
        signInWithEmailAndPassword(auth, email, password);

    const logout = () => signOut(auth);

    return (
        <AuthContext.Provider
            value={{
                usuario,
                rol,              // 👈 NUEVO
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

export function useAuth() {
    const contexto = useContext(AuthContext);
    if (!contexto) {
        throw new Error("useAuth debe usarse dentro de <AuthProvider>");
    }
    return contexto;
}