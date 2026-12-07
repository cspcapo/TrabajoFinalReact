import { collection, getDocs } from "firebase/firestore";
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