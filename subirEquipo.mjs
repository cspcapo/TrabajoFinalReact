import { readFile } from 'node:fs/promises';
import { collection, doc, writeBatch } from 'firebase/firestore';
import { db } from './src/firestore/config.js';

const rawJson = await readFile(new URL('./src/data/equipo.json', import.meta.url), 'utf-8');
const equipoData = JSON.parse(rawJson);

export async function subirEquipo() {
  try {
    const batch = writeBatch(db);
    const equipoRef = collection(db, 'equipo');

    for (const miembro of equipoData) {
      const docId = String(miembro.id);
      const docRef = doc(equipoRef, docId);

      batch.set(docRef, {
        nombre: String(miembro.nombre),
        edad: Number(miembro.edad),
        puesto: String(miembro.puesto),
        email: String(miembro.email),
        imagen: String(miembro.imagen),
        activo: Boolean(miembro.activo),
      });
    }

    await batch.commit();
    console.log(`¡Éxito! Se subieron ${equipoData.length} miembros a la colección "equipo".`);
  } catch (error) {
    console.error('Error al subir el equipo:', error);
  } finally {
    process.exit(0);
  }
}

subirEquipo();