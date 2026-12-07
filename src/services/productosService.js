import {
    collection,
    doc,
    getDoc,
    getDocs,
    setDoc
} from "firebase/firestore";
import { db } from "../firestore/config";

const productosRef = collection(db, "productos");

//READ
export const readProductos = async () => {
    const resp = await getDocs(productosRef);

    return resp.docs.map((documento) => ({
        ...documento.data(),
        id: documento.id
    }));

};
//CREATE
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