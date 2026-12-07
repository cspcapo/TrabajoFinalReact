import { collection, getDocs } from "firebase/firestore";
import { db } from "../firestore/config";

const equipoRef = collection(db, "equipo");

export const readEquipo = async () => {
    const resp = await getDocs(equipoRef);

    return resp.docs.map((documento) => ({
        ...documento.data(),
        id: documento.id
    }));
};
