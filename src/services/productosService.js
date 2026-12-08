import {
    collection,
    doc,
    getDoc,
    getDocs,
    setDoc,
    updateDoc,
    deleteDoc
} from "firebase/firestore";
import { db } from "../firestore/config";

const productosRef = collection(db, "productos");

// READ
export const readProductos = async () => {
    const resp = await getDocs(productosRef);
    return resp.docs.map((documento) => ({
        ...documento.data(),
        id: documento.id
    }));
};

// CREATE
export const crearProducto = async (producto) => {
    const { id, ...datosProducto } = producto;

    if (!id?.trim()) {
        throw new Error("El ID es obligatorio.");
    }

    const idLimpio = id.trim();
    const docRef = doc(db, "productos", idLimpio);
    const documentoExistente = await getDoc(docRef);

    if (documentoExistente.exists()) {
        return null;
    }

    await setDoc(docRef, datosProducto);

    return { ...datosProducto, id: idLimpio };
};

// UPDATE
export const actualizarProducto = async (id, datos) => {
    if (!id?.trim()) {
        throw new Error("El ID es obligatorio para actualizar.");
    }

    const docRef = doc(db, "productos", id.trim());

    // Opcional: verificar que exista antes de actualizar
    const documento = await getDoc(docRef);
    if (!documento.exists()) {
        throw new Error("El producto no existe.");
    }

    // updateDoc solo actualiza los campos enviados,
    // pero nosotros mandamos todo el objeto por comodidad
    await updateDoc(docRef, datos);

    return { ...datos, id: id.trim() };
};
// DELETE
export const eliminarProducto = async (id) => {
    if (!id?.trim()) {
        throw new Error("El ID es obligatorio para eliminar.");
    }

    const docRef = doc(db, "productos", id.trim());
    const documento = await getDoc(docRef);

    if (!documento.exists()) {
        throw new Error("El producto no existe.");
    }

    await deleteDoc(docRef);
    return id.trim();
};