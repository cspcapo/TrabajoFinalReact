import { useEffect, useState } from "react";
import {
    readProductos,
    crearProducto,
    actualizarProducto,
    eliminarProducto,
} from "../../services/productosService";
import ListadoProductos from "../ListadoProductos/ListadoProductos";
import FormularioProducto from "../FormularioProducto/FormularioProducto";
import styles from "./Gestion.module.css";

const estadoInicialForm = {
    id: "",
    nombre: "",
    precio: "",
    stock: "",
    imagen: "",
    detalles: "",
    oferta: false,
};

function Gestion() {
    // ─── ESTADOS ────────────────────────────────────────────
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const [datosForm, setDatosForm] = useState(estadoInicialForm);
    const [productoEditando, setProductoEditando] = useState(null);

    // ─── CARGA INICIAL (READ) ───────────────────────────────
    useEffect(() => {
        const cargarProductos = async () => {
            try {
                const datos = await readProductos();
                setProductos(datos);
            } catch (error) {
                setError(error.message);
            } finally {
                setCargando(false);
            }
        };
        cargarProductos();
    }, []);

    // ─── MANEJO DE CAMBIOS DEL FORM ─────────────────────────
    const manejarCambio = (evento) => {
        const { name, value, type, checked } = evento.target;
        setDatosForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    // ─── INICIAR EDICIÓN (UPDATE) ───────────────────────────
    const iniciarEdicion = (producto) => {
        setProductoEditando(producto);
        setDatosForm({
            id: producto.id ?? "",
            nombre: producto.nombre ?? "",
            precio: producto.precio ?? "",
            stock: producto.stock ?? "",
            imagen: producto.imagen ?? "",
            detalles: producto.detalles ?? "",
            oferta: producto.oferta ?? false,
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // ─── CANCELAR EDICIÓN ───────────────────────────────────
    const cancelarEdicion = () => {
        setProductoEditando(null);
        setDatosForm(estadoInicialForm);
    };

    // ─── ENVÍO DEL FORM (CREATE / UPDATE) ───────────────────
    const manejarEnvio = async (evento) => {
        evento.preventDefault();

        const producto = {
            id: datosForm.id.trim(),
            nombre: datosForm.nombre.trim(),
            precio: Number(datosForm.precio),
            stock: Number(datosForm.stock),
            imagen: datosForm.imagen.trim(),
            detalles: datosForm.detalles.trim(),
            oferta: datosForm.oferta,
        };

        // Validaciones
        if (
            !producto.id ||
            !producto.nombre ||
            datosForm.precio === "" ||
            !Number.isFinite(producto.precio) ||
            producto.precio <= 0 ||
            datosForm.stock === "" ||
            !Number.isInteger(producto.stock) ||
            producto.stock < 0
        ) {
            alert("Verifique los datos ingresados.");
            return;
        }

        try {
            if (productoEditando) {
                // 🔄 UPDATE
                const actualizado = await actualizarProducto(producto.id, {
                    nombre: producto.nombre,
                    precio: producto.precio,
                    stock: producto.stock,
                    imagen: producto.imagen,
                    detalles: producto.detalles,
                    oferta: producto.oferta,
                });

                setProductos((prev) =>
                    prev.map((p) => (p.id === actualizado.id ? actualizado : p))
                );

                alert("Producto actualizado correctamente.");
            } else {
                // ➕ CREATE
                const creado = await crearProducto(producto);
                if (!creado) {
                    alert("Ya existe un producto con ese ID.");
                    return;
                }
                setProductos((prev) => [...prev, creado]);
                alert("Producto creado correctamente.");
            }

            cancelarEdicion();
        } catch (error) {
            console.error(error);
            alert(`No se pudo ${productoEditando ? "actualizar" : "crear"} el producto.`);
        }
    };

    // ─── ELIMINAR PRODUCTO (DELETE) ─────────────────────────
    const manejarEliminar = async (producto) => {
        const confirmar = window.confirm(
            `¿Seguro que querés eliminar "${producto.nombre}"?`
        );
        if (!confirmar) return;

        try {
            await eliminarProducto(producto.id);

            // Refrescamos la lista sin el producto eliminado
            setProductos((prev) => prev.filter((p) => p.id !== producto.id));

            // Si justo estaba editando ese producto, salimos del modo edición
            if (productoEditando?.id === producto.id) {
                cancelarEdicion();
            }

            alert("Producto eliminado correctamente.");
        } catch (error) {
            console.error(error);
            alert(`No se pudo eliminar: ${error.message}`);
        }
    };

    // ─── RENDERS CONDICIONALES ──────────────────────────────
    if (cargando) return <p>Cargando productos...</p>;
    if (error) return <p>Error: {error}</p>;

    // ─── RETURN PRINCIPAL ───────────────────────────────────
    return (
        <div className={styles.container}>
            <h2>Gestión de productos</h2>

            <FormularioProducto
                datosForm={datosForm}
                manejarCambio={manejarCambio}
                manejarEnvio={manejarEnvio}
                modoEdicion={Boolean(productoEditando)}
                onCancelar={cancelarEdicion}
            />

            <ListadoProductos
                productos={productos}
                onEditar={iniciarEdicion}
                onEliminar={manejarEliminar}
            />
        </div>
    );
}

export default Gestion;