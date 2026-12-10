import {
    collection,
    doc,
    getDoc,
    getDocs,
    setDoc,
    updateDoc,
    deleteDoc,
} from "firebase/firestore";
import { db } from "../firestore/config";

const cuponesRef = collection(db, "cupones");

// READ todos los cupones
export const readCupones = async () => {
    const resp = await getDocs(cuponesRef);
    return resp.docs.map((d) => ({ ...d.data(), id: d.id }));
};

// READ un cupón por código (el ID es el código en mayúsculas)
export const buscarCuponPorCodigo = async (codigo) => {
    const codigoLimpio = codigo.trim().toUpperCase();
    if (!codigoLimpio) return null;

    const docRef = doc(db, "cupones", codigoLimpio);
    const snap = await getDoc(docRef);

    if (!snap.exists()) return null;

    return { ...snap.data(), id: snap.id };
};

// CREATE
export const crearCupon = async (cupon) => {
    const codigo = cupon.codigo.trim().toUpperCase();
    if (!codigo) throw new Error("El código es obligatorio.");

    const docRef = doc(db, "cupones", codigo);
    const existe = await getDoc(docRef);
    if (existe.exists()) return null;

    const cuponAGuardar = { ...cupon, codigo };
    await setDoc(docRef, cuponAGuardar);
    return { ...cuponAGuardar, id: codigo };
};

// UPDATE
export const actualizarCupon = async (codigo, datos) => {
    const docRef = doc(db, "cupones", codigo.trim().toUpperCase());
    await updateDoc(docRef, datos);
    return { ...datos, codigo, id: codigo };
};

// DELETE
export const eliminarCupon = async (codigo) => {
    const docRef = doc(db, "cupones", codigo.trim().toUpperCase());
    await deleteDoc(docRef);
};

// VALIDAR un cupón contra el subtotal del carrito
export const validarCupon = (cupon, subtotal) => {
    if (!cupon.activo) {
        return { valido: false, mensaje: "Este cupón ya no está activo." };
    }

    if (cupon.fechaExpiracion) {
        const hoy = new Date();
        const expira = new Date(cupon.fechaExpiracion);
        if (expira < hoy) {
            return { valido: false, mensaje: "Este cupón está vencido." };
        }
    }

    if (cupon.montoMinimo && subtotal < cupon.montoMinimo) {
        return {
            valido: false,
            mensaje: `El cupón requiere una compra mínima de $${cupon.montoMinimo}.`,
        };
    }

    return { valido: true, mensaje: "¡Cupón aplicado!" };
};