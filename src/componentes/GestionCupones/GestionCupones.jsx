import { useEffect, useState } from "react";
import {
    readCupones,
    crearCupon,
    actualizarCupon,
    eliminarCupon,
} from "../../services/cuponesService";
import FormularioCupon from "../FormularioCupon/FormularioCupon";
import ListadoCupones from "../ListadoCupones/ListadoCupones";
import styles from "./GestionCupones.module.css";

const cuponVacio = {
    codigo: "",
    tipo: "porcentaje",
    valor: "",
    montoMinimo: 0,
    fechaExpiracion: "",
    activo: true,
};

function GestionCupones() {
    const [cupones, setCupones] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const [datosForm, setDatosForm] = useState(cuponVacio);
    const [cuponEditando, setCuponEditando] = useState(null);
    const [mensaje, setMensaje] = useState(null);

    useEffect(() => {
        readCupones()
            .then(setCupones)
            .catch((err) => {
                console.error("Error al cargar cupones:", err);
                setError(err.message);
            })
            .finally(() => setCargando(false));
    }, []);

    const manejarCambio = (e) => {
        const { name, value, type, checked } = e.target;
        setDatosForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const iniciarEdicion = (cupon) => {
        setCuponEditando(cupon);
        setDatosForm({
            codigo: cupon.codigo ?? "",
            tipo: cupon.tipo ?? "porcentaje",
            valor: cupon.valor ?? "",
            montoMinimo: cupon.montoMinimo ?? 0,
            fechaExpiracion: cupon.fechaExpiracion ?? "",
            activo: cupon.activo ?? true,
        });
        setMensaje(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const cancelarEdicion = () => {
        setCuponEditando(null);
        setDatosForm(cuponVacio);
        setMensaje(null);
    };

    const manejarEnvio = async (e) => {
        e.preventDefault();
        setMensaje(null);

        const cupon = {
            codigo: datosForm.codigo.trim().toUpperCase(),
            tipo: datosForm.tipo,
            valor: Number(datosForm.valor),
            montoMinimo: Number(datosForm.montoMinimo) || 0,
            fechaExpiracion: datosForm.fechaExpiracion,
            activo: datosForm.activo,
        };

        if (!cupon.codigo || !cupon.valor || cupon.valor <= 0) {
            setMensaje({ tipo: "error", texto: "Código y valor son obligatorios." });
            return;
        }

        if (cupon.tipo === "porcentaje" && cupon.valor > 100) {
            setMensaje({ tipo: "error", texto: "El porcentaje no puede superar 100%." });
            return;
        }

        try {
            if (cuponEditando) {
                const actualizado = await actualizarCupon(cupon.codigo, cupon);
                setCupones((prev) =>
                    prev.map((c) => (c.codigo === actualizado.codigo ? actualizado : c))
                );
                setMensaje({ tipo: "ok", texto: "Cupón actualizado correctamente." });
            } else {
                const creado = await crearCupon(cupon);
                if (!creado) {
                    setMensaje({ tipo: "error", texto: "Ya existe un cupón con ese código." });
                    return;
                }
                setCupones((prev) => [...prev, creado]);
                setMensaje({ tipo: "ok", texto: "Cupón creado correctamente." });
            }

            cancelarEdicion();
        } catch (err) {
            console.error(err);
            setMensaje({ tipo: "error", texto: "No se pudo guardar el cupón." });
        }
    };

    const manejarEliminar = async (cupon) => {
        if (!window.confirm(`¿Eliminar el cupón "${cupon.codigo}"?`)) return;

        try {
            await eliminarCupon(cupon.codigo);
            setCupones((prev) => prev.filter((c) => c.codigo !== cupon.codigo));

            if (cuponEditando?.codigo === cupon.codigo) {
                cancelarEdicion();
            }

            setMensaje({ tipo: "ok", texto: "Cupón eliminado." });
        } catch (err) {
            console.error(err);
            setMensaje({ tipo: "error", texto: "No se pudo eliminar el cupón." });
        }
    };

    if (cargando) return <p className={styles.container}>Cargando cupones...</p>;

    if (error) {
        return (
            <p className={styles.container}>
                No pudimos cargar los cupones. Intentá de nuevo.
            </p>
        );
    }

    return (
        <div className={styles.container}>
            <h2>Gestión de cupones</h2>

            {mensaje && (
                <p
                    className={
                        mensaje.tipo === "ok" ? styles.mensajeOk : styles.mensajeError
                    }
                >
                    {mensaje.texto}
                </p>
            )}

            <FormularioCupon
                datosForm={datosForm}
                manejarCambio={manejarCambio}
                manejarEnvio={manejarEnvio}
                modoEdicion={Boolean(cuponEditando)}
                onCancelar={cancelarEdicion}
            />

            <ListadoCupones
                cupones={cupones}
                onEditar={iniciarEdicion}
                onEliminar={manejarEliminar}
            />
        </div>
    );
}

export default GestionCupones;