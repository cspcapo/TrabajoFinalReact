import styles from "./FormularioCupon.module.css";

function FormularioCupon({
    datosForm,
    manejarCambio,
    manejarEnvio,
    modoEdicion = false,
    onCancelar,
}) {
    return (
        <form onSubmit={manejarEnvio} className={styles.formulario}>
            <h3>{modoEdicion ? "Editar cupón" : "Crear nuevo cupón"}</h3>

            <div className={styles.campo}>
                <label htmlFor="codigo">Código</label>
                <input
                    id="codigo"
                    type="text"
                    name="codigo"
                    value={datosForm.codigo}
                    onChange={manejarCambio}
                    disabled={modoEdicion}
                    placeholder="Ej: VERANO10"
                    required
                />
            </div>

            <div className={styles.campo}>
                <label htmlFor="tipo">Tipo de descuento</label>
                <select
                    id="tipo"
                    name="tipo"
                    value={datosForm.tipo}
                    onChange={manejarCambio}
                >
                    <option value="porcentaje">Porcentaje (%)</option>
                    <option value="monto">Monto fijo ($)</option>
                </select>
            </div>

            <div className={styles.campo}>
                <label htmlFor="valor">
                    Valor ({datosForm.tipo === "porcentaje" ? "%" : "$"})
                </label>
                <input
                    id="valor"
                    type="number"
                    name="valor"
                    value={datosForm.valor}
                    onChange={manejarCambio}
                    min="1"
                    required
                />
            </div>

            <div className={styles.campo}>
                <label htmlFor="montoMinimo">Monto mínimo de compra (opcional)</label>
                <input
                    id="montoMinimo"
                    type="number"
                    name="montoMinimo"
                    value={datosForm.montoMinimo}
                    onChange={manejarCambio}
                    min="0"
                />
            </div>

            <div className={styles.campo}>
                <label htmlFor="fechaExpiracion">Fecha de expiración (opcional)</label>
                <input
                    id="fechaExpiracion"
                    type="date"
                    name="fechaExpiracion"
                    value={datosForm.fechaExpiracion}
                    onChange={manejarCambio}
                />
            </div>

            <div className={styles.checkbox}>
                <input
                    id="activo"
                    type="checkbox"
                    name="activo"
                    checked={datosForm.activo}
                    onChange={manejarCambio}
                />
                <label htmlFor="activo">Cupón activo</label>
            </div>

            <div className={styles.acciones}>
                <button type="submit" className={styles.botonPrincipal}>
                    {modoEdicion ? "Actualizar cupón" : "Crear cupón"}
                </button>

                {modoEdicion && (
                    <button
                        type="button"
                        onClick={onCancelar}
                        className={styles.botonCancelar}
                    >
                        Cancelar
                    </button>
                )}
            </div>
        </form>
    );
}

export default FormularioCupon;