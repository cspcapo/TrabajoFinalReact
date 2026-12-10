// src/componentes/FormularioProducto/FormularioProducto.jsx
function FormularioProducto({
    datosForm,
    manejarCambio,
    manejarEnvio,
    modoEdicion = false,
    onCancelar
}) {
    return (
        // 👇 mx-auto y maxWidth para centrar y limitar el ancho
        <div className="mx-auto mb-4" style={{ maxWidth: "800px" }}>
            <form onSubmit={manejarEnvio} className="card shadow-sm">
                <div className="card-body p-4">
                    <h3 className="card-title text-center mb-4">
                        {modoEdicion ? "Editar producto" : "Agregar nuevo producto"}
                    </h3>

                    <div className="row g-3">
                        <div className="col-md-6">
                            <label htmlFor="id" className="form-label">ID:</label>
                            <input
                                id="id"
                                type="text"
                                className="form-control"
                                name="id"
                                value={datosForm.id}
                                onChange={manejarCambio}
                                disabled={modoEdicion}
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label htmlFor="nombre" className="form-label">Nombre:</label>
                            <input
                                id="nombre"
                                type="text"
                                className="form-control"
                                name="nombre"
                                value={datosForm.nombre}
                                onChange={manejarCambio}
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label htmlFor="precio" className="form-label">Precio:</label>
                            <input
                                id="precio"
                                type="number"
                                className="form-control"
                                name="precio"
                                value={datosForm.precio}
                                onChange={manejarCambio}
                                min="0.01"
                                step="0.01"
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label htmlFor="stock" className="form-label">Stock:</label>
                            <input
                                id="stock"
                                type="number"
                                className="form-control"
                                name="stock"
                                value={datosForm.stock}
                                onChange={manejarCambio}
                                min="0"
                                step="1"
                                required
                            />
                        </div>

                        <div className="col-12">
                            <label htmlFor="imagen" className="form-label">Imagen (URL):</label>
                            <input
                                id="imagen"
                                type="url"
                                className="form-control"
                                name="imagen"
                                value={datosForm.imagen}
                                onChange={manejarCambio}
                            />
                        </div>

                        <div className="col-12">
                            <label htmlFor="detalles" className="form-label">Detalles:</label>
                            <textarea
                                id="detalles"
                                className="form-control"
                                name="detalles"
                                value={datosForm.detalles}
                                onChange={manejarCambio}
                                rows="3"
                            />
                        </div>

                        <div className="col-12">
                            <div className="form-check">
                                <input
                                    id="oferta"
                                    type="checkbox"
                                    className="form-check-input"
                                    name="oferta"
                                    checked={datosForm.oferta}
                                    onChange={manejarCambio}
                                />
                                <label htmlFor="oferta" className="form-check-label">
                                    Producto en oferta
                                </label>
                            </div>
                        </div>
                    </div>

                    <div className="d-flex gap-2 mt-4">
                        <button type="submit" className="btn btn-success flex-grow-1">
                            {modoEdicion ? "Actualizar producto" : "Guardar producto"}
                        </button>

                        {modoEdicion && (
                            <button
                                type="button"
                                onClick={onCancelar}
                                className="btn btn-secondary"
                            >
                                Cancelar edición
                            </button>
                        )}
                    </div>
                </div>
            </form>
        </div>
    );
}

export default FormularioProducto;