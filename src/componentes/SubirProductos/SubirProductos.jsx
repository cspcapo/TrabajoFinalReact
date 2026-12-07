import React, { useState } from 'react';
import { collection, doc, writeBatch } from 'firebase/firestore';
import { db } from '../firestore/config';
import productosData from '../data/productos.json';

const SubirProductos = () => {
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState('');

  const handleSubirProductos = async () => {
    setCargando(true);
    setMensaje('');

    try {
      const batch = writeBatch(db);
      const productosRef = collection(db, 'productos');

      productosData.forEach((producto) => {
        const docId = String(producto.id);
        const docRef = doc(productosRef, docId);

        batch.set(docRef, {
          detalle: String(producto.detalle),
          imagen: String(producto.imagen),
          nombre: String(producto.nombre),
          oferta: Boolean(producto.oferta),
          precio: Number(producto.precio),
          stock: Number(producto.stock),
        });
      });

      await batch.commit();
      setMensaje(`¡Éxito! Se subieron ${productosData.length} productos a Firestore.`);
    } catch (error) {
      console.error('Error al subir productos:', error);
      setMensaje(`Error al subir: ${error.message}`);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '450px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h2>Carga Masiva — TiendaGreenNet</h2>
      <p>Productos listos para subir: <strong>{productosData.length}</strong></p>

      <button
        onClick={handleSubirProductos}
        disabled={cargando}
        style={{
          padding: '10px 20px',
          backgroundColor: cargando ? '#ccc' : '#007bff',
          color: '#fff',
          border: 'none',
          borderRadius: '5px',
          cursor: cargando ? 'not-allowed' : 'pointer',
          fontSize: '16px',
        }}
      >
        {cargando ? 'Subiendo a Firestore...' : 'Subir productos'}
      </button>

      {mensaje && (
        <p
          style={{
            marginTop: '15px',
            padding: '10px',
            backgroundColor: mensaje.includes('Error') ? '#ffebee' : '#e8f5e9',
            color: mensaje.includes('Error') ? '#c62828' : '#2e7d32',
            borderRadius: '4px',
          }}
        >
          {mensaje}
        </p>
      )}
    </div>
  );
};

export default SubirProductos;