/**
 * SICCP v2.0 - Sistema Integral de Contratación Por Consulta de Precios
 * Basado con exactitud en GENERICO 1.docx (Actas Legales) y GENERICO 2.xls (Planillas Financieras)
 * Dirección General de Administración y Finanzas - Lcdo. Carlos Bastidas
 */

const PASOS = [
    { id: 1, num: 1, title: "Requisición de Bienes o Servicios", tipo: "EXCEL", shortName: "1. Requisición", icon: "fa-shopping-cart", modelo: "GENERICO 2.xls (SOL)" },
    { id: 2, num: 2, title: "Certificado de Disponibilidad Presupuestaria", tipo: "WORD", shortName: "2. Disponibilidad", icon: "fa-calculator", modelo: "GENERICO 1.docx (Acta 1)" },
    { id: 3, num: 3, title: "Presupuesto Base Estimado", tipo: "EXCEL", shortName: "3. Ppto. Base", icon: "fa-coins", modelo: "GENERICO 2.xls (PPTO BASE)" },
    { id: 4, num: 4, title: "Acta de Selección de Participantes", tipo: "WORD", shortName: "4. Selección Part.", icon: "fa-users", modelo: "GENERICO 1.docx (Acta 2)" },
    { id: 5, num: 5, title: "Acta de Inicio del Procedimiento", tipo: "WORD", shortName: "5. Acta de Inicio", icon: "fa-file-signature", modelo: "GENERICO 1.docx (Acta 3)" },
    { id: 6, num: 6, title: "Solicitudes de Cotización (3 Empresas)", tipo: "EXCEL", shortName: "6. Solicitudes Cotiz.", icon: "fa-envelope-open-text", modelo: "GENERICO 2.xls (COT 1, 2, 3)" },
    { id: 7, num: 7, title: "Actas de Recepción de Ofertas (3 Empresas)", tipo: "WORD", shortName: "7. Actas Recepción", icon: "fa-inbox", modelo: "07_Actas_Recepcion_Ofertas_3Empresas.docx" },
    { id: 8, num: 8, title: "Análisis Cuantitativo de Precios y Recomendación", tipo: "EXCEL", shortName: "8. Análisis Precios", icon: "fa-chart-pie", modelo: "GENERICO 2.xls (ANALISIS)" },
    { id: 9, num: 9, title: "Notificación de Adjudicación", tipo: "WORD", shortName: "9. Notificación", icon: "fa-award", modelo: "GENERICO 1.docx (Acta 7)" },
    { id: 10, num: 10, title: "Orden de Compra o Servicio", tipo: "EXCEL", shortName: "10. Orden Compra/Serv.", icon: "fa-receipt", modelo: "GENERICO 2.xls (FORMATO DE ORDEN)" }
];

let currentStep = 1;
let subEmpresaCotizacion = 0; // Para el paso 6 (0, 1 o 2)
let subEmpresaRecepcion = 0; // Para el paso 7 (0, 1 o 2)

function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Inicialización de la Aplicación
document.addEventListener("DOMContentLoaded", () => {
    inicializarEstado();
    renderSidebar();
    cargarPaso(1);
    configurarEventosGlobales();
    inicializarGestionCasos();
});

// Configuración de Eventos del Header y Acciones Globales
function configurarEventosGlobales() {
    // Navegación Anterior / Siguiente
    document.getElementById("btn-prev-step").addEventListener("click", () => {
        if (currentStep > 1) cargarPaso(currentStep - 1);
    });

    document.getElementById("btn-next-step").addEventListener("click", async () => {
        if (currentStep < 10) {
            cargarPaso(currentStep + 1);
        } else if (currentStep === 10) {
            await ejecutarDescargaZipPaso10();
        }
    });

    // Restaurar Caso Predeterminado (Requisición 007-2026)
    document.getElementById("btn-reset-default").addEventListener("click", () => {
        if (confirm("¿Desea restaurar los datos oficiales del caso de referencia (Requisición 007-2026 de Viveres)?")) {
            restaurarPredeterminado();
            actualizarHeaderCasoActivo();
            cargarPaso(currentStep);
            mostrarToast("Caso oficial de referencia 007-2026 restaurado", "info");
        }
    });

    // Nueva Licitación en Blanco
    document.getElementById("btn-new-licitacion").addEventListener("click", () => {
        if (confirm("¿Desea crear un nuevo proceso de licitación en blanco?")) {
            crearNuevaLicitacionVacia();
            actualizarHeaderCasoActivo();
            cargarPaso(1);
            mostrarToast("Nueva licitación en blanco iniciada", "info");
        }
    });

    // Imprimir o Guardar como PDF (si los botones existen en la interfaz)
    const btnPrintDoc = document.getElementById("btn-print-doc");
    if (btnPrintDoc) {
        btnPrintDoc.addEventListener("click", () => {
            window.print();
        });
    }

    // Alternar Ancho Completo en Vista Previa
    const btnTogglePrev = document.getElementById("btn-toggle-preview");
    if (btnTogglePrev) {
        btnTogglePrev.addEventListener("click", () => {
            const sheet = document.getElementById("preview-sheet");
            if (sheet.classList.contains("expanded-width")) {
                sheet.classList.remove("expanded-width");
                sheet.style.transform = "";
            } else {
                sheet.classList.add("expanded-width");
            }
        });
    }
}

// Ejecuta la generación y descarga en ZIP de TODOS los documentos: TANTO en PDF como en sus Formatos Originales
async function ejecutarDescargaZipPaso10() {
    const modal = document.getElementById("zip-modal");
    const progressBar = document.getElementById("zip-progress-fill");
    const statusText = document.getElementById("zip-status-text");

    if (modal) modal.classList.add("active");
    if (progressBar) progressBar.style.width = "5%";
    if (statusText) statusText.innerText = "Iniciando generación de documentos oficiales (PDFs y Formatos Originales)...";

    try {
        await Exporter.descargarExpedienteTotalZip((actual, total, mensaje) => {
            const porcentaje = Math.round((actual / total) * 100);
            if (progressBar) progressBar.style.width = `${porcentaje}%`;
            if (statusText) statusText.innerText = `${mensaje} (${porcentaje}%)`;
        });

        setTimeout(() => {
            if (modal) modal.classList.remove("active");
        }, 1500);
    } catch (err) {
        console.error("Error al generar expediente total ZIP:", err);
        if (statusText) statusText.innerText = "Error: " + err.message;
        setTimeout(() => {
            if (modal) modal.classList.remove("active");
        }, 3500);
    }
}

// Renderizado del Sidebar con los 10 Pasos Legales y Financieros
function renderSidebar() {
    const list = document.getElementById("step-list");
    list.innerHTML = "";

    PASOS.forEach(p => {
        const li = document.createElement("li");
        li.className = `step-item ${p.num === currentStep ? "active" : ""}`;
        li.onclick = () => cargarPaso(p.num);

        const badgeFmt = p.tipo === "EXCEL" ? "badge-fmt-excel" : "badge-fmt-word";
        const fmtLabel = p.tipo === "EXCEL" ? ".xlsx (Excel)" : ".docx (Word)";

        li.innerHTML = `
            <div class="step-icon">
                <i class="fas ${p.icon}"></i>
            </div>
            <div class="step-details">
                <div class="step-title">${p.title}</div>
                <div class="step-meta">
                    <span class="badge ${badgeFmt}">${fmtLabel}</span>
                </div>
            </div>
        `;
        list.appendChild(li);
    });
}

// Carga y Activación de un Paso Específico
function cargarPaso(num) {
    currentStep = num;
    const pasoInfo = PASOS.find(p => p.num === num) || PASOS[0];

    // Actualizar Sidebar
    const items = document.querySelectorAll(".step-item");
    items.forEach((it, idx) => {
        if (idx + 1 === num) {
            it.classList.add("active");
            it.scrollIntoView({ behavior: "smooth", block: "nearest" });
        } else {
            it.classList.remove("active");
        }
    });

    // Actualizar Cabecera del Editor
    document.getElementById("current-step-badge").innerText = `Fase ${pasoInfo.num} de 10 • ${pasoInfo.tipo}`;
    document.getElementById("current-step-badge").className = `step-badge ${pasoInfo.tipo === 'EXCEL' ? 'badge-fmt-excel' : 'badge-fmt-word'}`;
    document.getElementById("current-step-title").innerText = `${pasoInfo.num}. ${pasoInfo.title}`;

    // Botones de Navegación
    const btnPrev = document.getElementById("btn-prev-step");
    const btnNext = document.getElementById("btn-next-step");

    btnPrev.disabled = (num === 1);
    
    if (num === 10) {
        btnNext.disabled = false;
        btnNext.className = "btn btn-success";
        btnNext.innerHTML = `<span>Descargar Expediente Completo (ZIP)</span> <i class="fas fa-file-archive"></i>`;
        btnNext.title = "Generar y descargar el paquete oficial .ZIP con todos los documentos en PDF y las actas en Word (.docx)";
    } else {
        btnNext.disabled = false;
        btnNext.className = "btn btn-primary";
        btnNext.innerHTML = `<span>Siguiente</span> <i class="fas fa-arrow-right"></i>`;
        btnNext.title = "Avanzar a la siguiente fase del proceso";
    }

    // Ajustar orientación y márgenes de la hoja en la vista previa
    const sheet = document.getElementById("preview-sheet");
    if (num === 8) {
        sheet.className = "document-page landscape";
    } else if (num === 2 || num === 4 || num === 5 || num === 7) {
        sheet.className = "document-page portrait sheet-reducida";
    } else {
        sheet.className = "document-page portrait";
    }

    // Renderizar Formulario y Vista Previa
    renderFormularioPaso(num);
    actualizarVistaPrevia(num);
}

// Actualiza el Contenido de la Hoja de Vista Previa
function actualizarVistaPrevia(num = currentStep) {
    const sheet = document.getElementById("preview-sheet");
    if (sheet) {
        if (num === 8) {
            sheet.className = "document-page landscape";
        } else if (num === 2 || num === 4 || num === 5 || num === 7) {
            sheet.className = "document-page portrait sheet-reducida";
        } else {
            sheet.className = "document-page portrait";
        }
    }
    const container = document.getElementById("doc-preview-content");
    let html = "";

    switch (num) {
        case 1:
            html = DocTemplates.doc1_Requisicion();
            break;
        case 2:
            html = DocTemplates.doc2_Disponibilidad();
            break;
        case 3:
            html = DocTemplates.doc3_PresupuestoBase();
            break;
        case 4:
            html = DocTemplates.doc4_ActaSeleccion();
            break;
        case 5:
            html = DocTemplates.doc5_ActaInicio();
            break;
        case 6:
            html = DocTemplates.doc6_SolicitudCotizacion(subEmpresaCotizacion);
            break;
        case 7:
            html = DocTemplates.doc7_ActaRecepcionIndividual(subEmpresaRecepcion);
            break;
        case 8:
            html = DocTemplates.doc8_AnalisisPrecios();
            break;
        case 9:
            html = DocTemplates.doc9_NotificacionAdjudicacion();
            break;
        case 10:
            html = DocTemplates.doc10_OrdenCompraServicio();
            break;
        default:
            html = "<p>Documento no disponible.</p>";
    }

    container.innerHTML = html;
}

// Disparador de Cambios en Datos y Persistencia
function alModificarDatos() {
    guardarEstado();
    actualizarVistaPrevia(currentStep);
}

// =============================================================================
// RENDERIZADORES DE FORMULARIOS POR PASO (1 al 10)
// =============================================================================

function renderFormularioPaso(num) {
    const container = document.getElementById("step-form-container");
    container.innerHTML = "";

    switch (num) {
        case 1: renderFormPaso1(container); break;
        case 2: renderFormPaso2(container); break;
        case 3: renderFormPaso3(container); break;
        case 4: renderFormPaso4(container); break;
        case 5: renderFormPaso5(container); break;
        case 6: renderFormPaso6(container); break;
        case 7: renderFormPaso7(container); break;
        case 8: renderFormPaso8(container); break;
        case 9: renderFormPaso9(container); break;
        case 10: renderFormPaso10(container); break;
    }
}

// -----------------------------------------------------------------------------
// PASO 1: Requisición de Bienes o Servicios
// -----------------------------------------------------------------------------
function renderFormPaso1(container) {
    const p = appState.proceso;
    const inst = appState.institucion;
    const func = appState.funcionarios;
    if (func && func.maxima_autoridad_cargo && (func.maxima_autoridad_cargo.length > 25 || func.maxima_autoridad_cargo.includes('Fundación'))) {
        func.maxima_autoridad_cargo = 'Presidente';
    }

    let renglonesHtml = "";
    if (p.renglones && p.renglones.length > 0) {
        p.renglones.forEach((r, idx) => {
            const esEx = (r.es_exento !== undefined) ? !!r.es_exento : (p.impuesto_iva_porcentaje === 0);
            renglonesHtml += `
                <tr data-index="${idx}">
                    <td style="text-align: center; font-weight: bold; width: 38px;">${idx + 1}</td>
                    <td>
                        <input type="text" class="form-control p1-r-desc" value="${escapeHtml(r.descripcion || '')}" placeholder="Descripción del bien o servicio">
                    </td>
                    <td style="width: 125px;">
                        <input type="text" class="form-control p1-r-pres" value="${escapeHtml(r.presentacion || '')}" placeholder="UNIDAD / KILOS" style="text-align: center;">
                    </td>
                    <td style="width: 95px;">
                        <input type="number" step="any" min="0" class="form-control p1-r-cant font-mono" value="${r.cantidad ?? 1}" style="text-align: center;">
                    </td>
                    <td style="text-align: center; width: 105px;">
                        <label class="toggle-exento-lbl" title="Marque si este ítem está Exento de IVA">
                            <input type="checkbox" class="p1-r-exento" data-index="${idx}" ${esEx ? 'checked' : ''}>
                            <span class="badge-exento-btn ${esEx ? 'badge-exento-on' : 'badge-exento-off'}">
                                ${esEx ? '<i class="fas fa-shield-alt"></i> Exento' : '<i class="fas fa-tag"></i> Gravado'}
                            </span>
                        </label>
                    </td>
                    <td style="text-align: center; width: 45px;">
                        <button type="button" class="btn btn-sm btn-outline p1-btn-del-r" data-index="${idx}" title="Eliminar renglón ${idx + 1}" style="color: #ef4444; border-color: #fca5a5; padding: 2px 6px;">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    </td>
                </tr>
            `;
        });
    } else {
        renglonesHtml = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 22px 10px; color: #94a3b8;">
                    <i class="fas fa-boxes fa-2x" style="margin-bottom: 8px; display: block; opacity: 0.5;"></i>
                    No hay renglones cargados en esta requisición.<br>
                    <small>Haga clic en <strong>"+ Agregar Renglón"</strong> o utilice <strong>"Carga Rápida"</strong> para importar datos.</small>
                </td>
            </tr>
        `;
    }

    container.innerHTML = `
        <div class="form-section">
            <h4 class="form-section-title"><i class="fas fa-file-invoice"></i> Datos Básicos de la Requisición</h4>
            
            <div class="form-row">
                <div class="form-group col-6">
                    <label>Número de Requisición</label>
                    <input type="text" id="p1-num-req" class="form-control" value="${p.numero_requisicion || ''}" placeholder="Ej: 007-2026">
                </div>
                <div class="form-group col-6">
                    <label>Fecha de la Requisición</label>
                    <input type="date" id="p1-fecha-req" class="form-control" value="${p.fecha_requisicion || ''}">
                </div>
            </div>

            <div class="form-row">
                <div class="form-group col-6">
                    <label>Unidad o Dirección Solicitante</label>
                    <input type="text" id="p1-unidad" class="form-control" value="${p.unidad_solicitante || ''}" placeholder="Ej: ADMINISTRACIÓN">
                </div>
                <div class="form-group col-6">
                    <label>Modalidad de Contratación</label>
                    <select id="p1-modalidad" class="form-control">
                        <option value="bienes" ${p.modalidad === 'bienes' ? 'selected' : ''}>Adquisición de Bienes</option>
                        <option value="servicios" ${p.modalidad === 'servicios' ? 'selected' : ''}>Contratación de Servicios</option>
                    </select>
                </div>
            </div>

            <div class="form-group">
                <label>Especificaciones / Objeto del Requerimiento</label>
                <textarea id="p1-objeto" class="form-control" rows="2" placeholder="Describa el objeto de la adquisición...">${p.objeto || ''}</textarea>
            </div>
        </div>

        <!-- Tabla Oficial de Renglones de la Requisición -->
        <div class="form-section">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; flex-wrap: wrap; gap: 8px;">
                <h4 class="form-section-title" style="margin: 0; border: none; padding: 0;">
                    <i class="fas fa-list-ol"></i> Renglones de la Requisición (${p.renglones ? p.renglones.length : 0})
                </h4>
                <div style="display: flex; gap: 6px;">
                    <button type="button" id="p1-btn-toggle-bulk" class="btn btn-sm btn-outline" style="color: var(--primary); border-color: #cbd5e1;" title="Pegar lista de renglones desde Excel o texto">
                        <i class="fas fa-paste"></i> Carga Rápida
                    </button>
                    <button type="button" id="p1-btn-add-renglon" class="btn btn-sm btn-primary" title="Agregar una nueva fila a la requisición">
                        <i class="fas fa-plus"></i> Agregar Renglón
                    </button>
                </div>
            </div>

            <!-- Panel Ocultable para Carga Masiva / Pegar Texto -->
            <div id="p1-bulk-container" style="display: none; background: #f8fafc; border: 1px dashed #94a3b8; border-radius: 6px; padding: 12px; margin-bottom: 12px;">
                <label style="font-weight: 700; font-size: 0.78rem; color: #1e293b; display: block; margin-bottom: 4px;">
                    <i class="fas fa-clipboard-list"></i> Pegar Renglones en Bloque (desde Excel o texto)
                </label>
                <p style="font-size: 0.74rem; color: #64748b; margin-bottom: 8px;">
                    Pegue filas copiadas de Excel (columnas: <em>Descripción, Presentación, Cantidad</em>) o una descripción por línea.
                </p>
                <textarea id="p1-bulk-input" class="form-control" rows="4" placeholder="Ejemplo:&#10;Pan de Hamburguesa x 8&#9;PAQUETE&#9;50&#10;Mayonesa de 1 Kilo x 6&#9;UNIDAD&#9;3&#10;Sal x 1 Kilo x 20&#9;KILOS&#9;2"></textarea>
                <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 8px;">
                    <button type="button" id="p1-btn-bulk-cancel" class="btn btn-sm btn-outline" style="color: #64748b; border-color: #cbd5e1;">Cancelar</button>
                    <button type="button" id="p1-btn-bulk-process" class="btn btn-sm btn-success">
                        <i class="fas fa-check"></i> Importar Renglones
                    </button>
                </div>
            </div>

            <div style="overflow-x: auto; max-height: 380px; border: 1px solid #e2e8f0; border-radius: 6px;">
                <table class="table-compact">
                    <thead>
                        <tr>
                            <th style="width: 38px;">#</th>
                            <th>Descripción del Renglón</th>
                            <th style="width: 125px;">Presentación</th>
                            <th style="width: 95px;">Cantidad</th>
                            <th style="width: 105px; text-align: center;">¿Exento IVA?</th>
                            <th style="width: 45px;"></th>
                        </tr>
                    </thead>
                    <tbody id="p1-tbody-renglones">
                        ${renglonesHtml}
                    </tbody>
                </table>
            </div>

            <div style="margin-top: 8px; display: flex; justify-content: space-between; align-items: center; font-size: 0.75rem; color: #64748b;">
                <span><i class="fas fa-info-circle"></i> Los renglones ingresados se reflejan automáticamente en el documento oficial y en las fases posteriores.</span>
                <span><strong>${p.renglones ? p.renglones.length : 0}</strong> renglón(es)</span>
            </div>
        </div>

        <div class="form-section">
            <h4 class="form-section-title"><i class="fas fa-users-cog"></i> Funcionarios Responsables</h4>
            
            <div class="form-row">
                <div class="form-group col-6">
                    <label>Elaborado por (Asistente)</label>
                    <input type="text" id="p1-asistente" class="form-control" value="${func.asistente || ''}">
                </div>
                <div class="form-group col-6">
                    <label>Cargo del Asistente</label>
                    <input type="text" id="p1-asistente-cargo" class="form-control" value="${func.asistente_cargo || ''}">
                </div>
            </div>

            <div class="form-row">
                <div class="form-group col-6">
                    <label>Verificado por (Director de Administración)</label>
                    <input type="text" id="p1-director" class="form-control" value="${func.director || ''}">
                </div>
                <div class="form-group col-6">
                    <label>Cargo de quien Verifica</label>
                    <input type="text" id="p1-director-cargo" class="form-control" value="${func.director_cargo || ''}">
                </div>
            </div>

            <div class="form-row">
                <div class="form-group col-6">
                    <label>Autorizado por (Presidente)</label>
                    <input type="text" id="p1-max-aut" class="form-control" value="${func.maxima_autoridad || ''}">
                </div>
                <div class="form-group col-6">
                    <label>Cargo de quien Autoriza</label>
                    <input type="text" id="p1-max-aut-cargo" class="form-control" value="${func.maxima_autoridad_cargo || ''}">
                </div>
            </div>
        </div>
    `;

    // Listeners básicos
    document.getElementById("p1-num-req").addEventListener("input", e => { p.numero_requisicion = e.target.value; alModificarDatos(); });
    document.getElementById("p1-fecha-req").addEventListener("change", e => { p.fecha_requisicion = e.target.value; alModificarDatos(); });
    document.getElementById("p1-unidad").addEventListener("input", e => { p.unidad_solicitante = e.target.value; alModificarDatos(); });
    document.getElementById("p1-modalidad").addEventListener("change", e => {
        p.modalidad = e.target.value;
        if (!p.orden_compra) p.orden_compra = {};
        if (p.modalidad === "servicios") {
            p.orden_compra.tipo = "SERVICIO";
        } else {
            p.orden_compra.tipo = "COMPRAS";
        }
        alModificarDatos();
    });
    document.getElementById("p1-objeto").addEventListener("input", e => { p.objeto = e.target.value; alModificarDatos(); });
    document.getElementById("p1-asistente").addEventListener("input", e => { func.asistente = e.target.value; alModificarDatos(); });
    document.getElementById("p1-asistente-cargo").addEventListener("input", e => { func.asistente_cargo = e.target.value; alModificarDatos(); });
    document.getElementById("p1-director").addEventListener("input", e => { func.director = e.target.value; alModificarDatos(); });
    document.getElementById("p1-director-cargo").addEventListener("input", e => { func.director_cargo = e.target.value; alModificarDatos(); });
    document.getElementById("p1-max-aut").addEventListener("input", e => { func.maxima_autoridad = e.target.value; alModificarDatos(); });
    document.getElementById("p1-max-aut-cargo").addEventListener("input", e => { func.maxima_autoridad_cargo = e.target.value; alModificarDatos(); });

    // Renglones: edición en vivo en la tabla
    const tbody = document.getElementById("p1-tbody-renglones");
    tbody.addEventListener("input", e => {
        const tr = e.target.closest("tr");
        if (!tr) return;
        const idx = parseInt(tr.dataset.index, 10);
        if (isNaN(idx) || !p.renglones[idx]) return;
        const r = p.renglones[idx];
        if (e.target.classList.contains("p1-r-desc")) r.descripcion = e.target.value;
        if (e.target.classList.contains("p1-r-pres")) r.presentacion = e.target.value;
        if (e.target.classList.contains("p1-r-cant")) r.cantidad = parseFloat(e.target.value) || 0;
        alModificarDatos();
    });

    // Renglones: alternar exención individual
    tbody.addEventListener("change", e => {
        if (e.target.classList.contains("p1-r-exento")) {
            const tr = e.target.closest("tr");
            if (!tr) return;
            const idx = parseInt(tr.dataset.index, 10);
            if (p.renglones[idx]) {
                p.renglones[idx].es_exento = e.target.checked;
                alModificarDatos();
                renderFormPaso1(container);
            }
        }
    });

    // Renglones: eliminación
    tbody.addEventListener("click", e => {
        const btnDel = e.target.closest(".p1-btn-del-r");
        if (btnDel) {
            const idx = parseInt(btnDel.dataset.index, 10);
            if (confirm(`¿Eliminar el renglón ${idx + 1}?`)) {
                p.renglones.splice(idx, 1);
                // Mantener sincronizados los precios de empresas si existen
                if (p.empresas) {
                    p.empresas.forEach(emp => {
                        if (emp.precios && emp.precios.length > idx) {
                            emp.precios.splice(idx, 1);
                        }
                    });
                }
                alModificarDatos();
                renderFormPaso1(container);
            }
        }
    });

    // Agregar nuevo renglón
    document.getElementById("p1-btn-add-renglon").addEventListener("click", () => {
        if (!p.renglones) p.renglones = [];
        p.renglones.push({
            id: p.renglones.length + 1,
            descripcion: "",
            presentacion: "UNIDAD",
            cantidad: 1,
            precio_base: 0,
            es_exento: (p.impuesto_iva_porcentaje === 0)
        });
        if (p.empresas) {
            p.empresas.forEach(emp => {
                if (emp.precios) emp.precios.push(0);
            });
        }
        alModificarDatos();
        renderFormPaso1(container);
        const lastInput = container.querySelector("#p1-tbody-renglones tr:last-child .p1-r-desc");
        if (lastInput) lastInput.focus();
    });

    // Carga Masiva: toggle panel
    const btnToggleBulk = document.getElementById("p1-btn-toggle-bulk");
    const bulkContainer = document.getElementById("p1-bulk-container");
    const bulkInput = document.getElementById("p1-bulk-input");
    btnToggleBulk.addEventListener("click", () => {
        const isHidden = (bulkContainer.style.display === "none");
        bulkContainer.style.display = isHidden ? "block" : "none";
        if (isHidden) bulkInput.focus();
    });

    document.getElementById("p1-btn-bulk-cancel").addEventListener("click", () => {
        bulkContainer.style.display = "none";
        bulkInput.value = "";
    });

    // Carga Masiva: procesar
    document.getElementById("p1-btn-bulk-process").addEventListener("click", () => {
        const text = bulkInput.value.trim();
        if (!text) {
            alert("Pegue o escriba al menos una línea con datos.");
            return;
        }

        const lines = text.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
        if (lines.length === 0) return;

        if (!p.renglones) p.renglones = [];

        lines.forEach(line => {
            let parts = [];
            if (line.includes("\t")) {
                parts = line.split("\t").map(s => s.trim());
            } else if (line.includes("|")) {
                parts = line.split("|").map(s => s.trim());
            } else if (line.includes(";")) {
                parts = line.split(";").map(s => s.trim());
            } else {
                parts = [line];
            }

            let descripcion = "";
            let presentacion = "UNIDAD";
            let cantidad = 1;

            if (parts.length === 1) {
                descripcion = parts[0];
            } else if (parts.length === 2) {
                if (!isNaN(parseFloat(parts[0]))) {
                    cantidad = parseFloat(parts[0]);
                    descripcion = parts[1];
                } else if (!isNaN(parseFloat(parts[1]))) {
                    descripcion = parts[0];
                    cantidad = parseFloat(parts[1]);
                } else {
                    descripcion = parts[0];
                    presentacion = parts[1];
                }
            } else if (parts.length >= 3) {
                if (!isNaN(parseFloat(parts[0]))) {
                    cantidad = parseFloat(parts[0]);
                    descripcion = parts[1];
                    presentacion = parts[2];
                } else {
                    descripcion = parts[0];
                    presentacion = parts[1];
                    cantidad = parseFloat(parts[2]) || 1;
                }
            }

            p.renglones.push({
                id: p.renglones.length + 1,
                descripcion: descripcion,
                presentacion: presentacion || "UNIDAD",
                cantidad: cantidad || 1,
                precio_base: 0
            });

            if (p.empresas) {
                p.empresas.forEach(emp => {
                    if (emp.precios) emp.precios.push(0);
                });
            }
        });

        alModificarDatos();
        renderFormPaso1(container);
    });
}

// -----------------------------------------------------------------------------
// PASO 2: Certificado de Disponibilidad Presupuestaria
// -----------------------------------------------------------------------------
function renderFormPaso2(container) {
    const disp = appState.proceso.disponibilidad;
    const partidas = obtenerPartidasPresupuestarias();
    const totals = calcularTotalesPresupuestoBase();
    const totalDisponible = calcularTotalMontoDisponible();
    const haySuficiencia = totalDisponible >= totals.total;

    let partidasCardsHtml = "";
    partidas.forEach((part, idx) => {
        const canDelete = partidas.length > 1;
        partidasCardsHtml += `
            <div class="partida-card" style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px 12px; margin-bottom: 10px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                    <span style="font-weight: 700; font-size: 0.82rem; color: #1e3a8a;">
                        <i class="fas fa-bookmark"></i> Código Presupuestario #${idx + 1}
                    </span>
                    ${canDelete ? `
                        <button type="button" class="btn btn-sm btn-outline btn-del-partida" data-index="${idx}" style="color: #ef4444; border-color: #fca5a5; padding: 1px 7px; font-size: 0.75rem;" title="Eliminar este código presupuestario">
                            <i class="fas fa-trash-alt"></i> Eliminar
                        </button>
                    ` : ''}
                </div>

                <!-- Botones de Acceso Rápido / Partidas Preferidas del Licenciado -->
                <div style="margin-bottom: 8px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                        <span style="font-size: 0.74rem; font-weight: 700; color: #b45309; display: flex; align-items: center; gap: 4px;">
                            <i class="fas fa-star" style="color: #f59e0b;"></i> Partidas Más Utilizadas por el Licenciado (Acceso Rápido):
                        </span>
                        <span style="font-size: 0.70rem; color: #64748b;">(Clic para auto-seleccionar)</span>
                    </div>
                    <div style="display: flex; flex-wrap: wrap; gap: 4px; max-height: 85px; overflow-y: auto; padding: 5px 6px; background: #fffbeb; border: 1px solid #fde68a; border-radius: 6px;">
                        ${(typeof PARTIDAS_PREFERIDAS_LICENCIADO !== 'undefined' ? PARTIDAS_PREFERIDAS_LICENCIADO : []).map(p => `
                            <button type="button" class="btn-quick-partida" data-index="${idx}" data-codigo="${p.codigo}" data-nombre="${p.nombre}"
                                    title="${p.codigo} - ${p.nombre} (${p.detalle || ''})"
                                    style="font-size: 0.71rem; padding: 2px 7px; border-radius: 12px; border: 1px solid ${part.codigo === p.codigo ? '#b45309' : '#fcd34d'}; background: ${part.codigo === p.codigo ? '#fef3c7' : '#ffffff'}; color: #78350f; cursor: pointer; display: inline-flex; align-items: center; gap: 3px; font-weight: ${part.codigo === p.codigo ? '700' : '500'}; transition: all 0.15s ease;">
                                <span>${p.icono || '⭐'}</span>
                                <span><strong>${p.codigo.split('.').slice(0,3).join('.') + '...'}</strong> ${p.etiqueta || p.nombre}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>

                <!-- Selector de Catálogo ONAPRE -->
                <div class="form-group" style="margin-bottom: 8px;">
                    <label style="font-size: 0.78rem; font-weight: 600; color: #1e293b; display: flex; align-items: center; justify-content: space-between;">
                        <span><i class="fas fa-list-ul" style="color: #2563eb;"></i> Seleccionar Partida Presupuestaria:</span>
                        <span style="font-size: 0.70rem; color: #0284c7; font-weight: normal;">(Partidas preferidas + clasificador ONAPRE completo)</span>
                    </label>
                    <select class="form-control p2-part-selector" data-index="${idx}" style="font-size: 0.82rem; font-weight: 500; border-color: #93c5fd; background: #eff6ff;">
                        <option value="">-- Seleccione una Partida Presupuestaria --</option>
                        
                        <!-- Grupo de Preferidas del Licenciado -->
                        <optgroup label="⭐ PARTIDAS MÁS UTILIZADAS POR EL LICENCIADO (PREFERIDAS)">
                            ${(typeof PARTIDAS_PREFERIDAS_LICENCIADO !== 'undefined' ? PARTIDAS_PREFERIDAS_LICENCIADO : []).map(p => {
                                const match = (part.codigo === p.codigo);
                                return `<option value="${p.codigo}" data-nombre="${p.nombre}" ${match ? 'selected' : ''}>${p.icono || '⭐'} ${p.codigo} - ${p.nombre} (${p.etiqueta || ''})</option>`;
                            }).join('')}
                        </optgroup>

                        <!-- Catálogo Completo ONAPRE 2022 -->
                        <optgroup label="--- CLASIFICADOR OFICIAL ONAPRE COMPLETO (2022) ---" disabled></optgroup>
                        ${CATALOGO_PARTIDAS_ONAPRE.map(cat => `
                            <optgroup label="${cat.categoria}">
                                ${cat.partidas.map(p => {
                                    const match = (part.codigo === p.codigo);
                                    return `<option value="${p.codigo}" data-nombre="${p.nombre}" ${match ? 'selected' : ''}>${p.codigo} - ${p.nombre}</option>`;
                                }).join('')}
                            </optgroup>
                        `).join('')}
                        <option value="CUSTOM" ${(!buscarPartidaEnCatalogo(part.codigo) && part.codigo) ? 'selected' : ''}>[ Personalizada / Escribir manualmente... ]</option>
                    </select>
                </div>

                <div class="form-row" style="margin-bottom: 6px;">
                    <div class="form-group col-4" style="margin-bottom: 4px;">
                        <label style="font-size: 0.76rem; color: #64748b;">Código Presupuestario</label>
                        <input type="text" class="form-control p2-part-cod font-mono" data-index="${idx}" value="${part.codigo || ''}" placeholder="Ej: 4.02.01.01.00">
                    </div>
                    <div class="form-group col-8" style="margin-bottom: 4px;">
                        <label style="font-size: 0.76rem; color: #64748b;">Denominación de la Partida</label>
                        <input type="text" class="form-control p2-part-nom" data-index="${idx}" value="${part.nombre || ''}" placeholder="Ej: Alimentos y bebidas para personas">
                    </div>
                </div>

                <div class="form-row" style="margin-bottom: 0;">
                    <div class="form-group col-6" style="margin-bottom: 0;">
                        <label style="font-size: 0.8rem; font-weight: 700; color: #0f172a;">
                            <i class="fas fa-coins" style="color: #d97706;"></i> Monto Disponible en Certificado (Bs.)
                        </label>
                        <input type="number" step="0.01" class="form-control p2-part-monto font-mono font-bold" data-index="${idx}" value="${part.monto_disponible || 0}" style="font-size: 0.95rem; background: #ffffff; border: 1.5px solid #0284c7;">
                    </div>
                    <div class="form-group col-6" style="margin-bottom: 0; display: flex; align-items: flex-end;">
                        <div style="font-size: 0.74rem; color: #64748b; line-height: 1.3; background: #f1f5f9; padding: 6px 10px; border-radius: 4px; width: 100%;">
                            Desglose ONAPRE: <strong>${(() => {
                                const d = desglosarCodigoPresupuestario(part.codigo || '');
                                return `PAR: ${d.par} | GEN: ${d.gen} | ESP: ${d.esp} | SUB: ${d.sub_esp}`;
                            })()}</strong>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = `
        <div class="form-section">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                <h4 class="form-section-title" style="margin: 0;"><i class="fas fa-money-check-alt"></i> Imputaciones Presupuestarias del Proyecto</h4>
                <button type="button" id="btn-add-partida" class="btn btn-sm btn-primary" ${partidas.length >= 8 ? 'disabled' : ''} style="font-size: 0.8rem;">
                    <i class="fas fa-plus"></i> Agregar Código Presupuestario (${partidas.length}/8)
                </button>
            </div>

            <div class="form-row" style="margin-bottom: 10px;">
                <div class="form-group col-6">
                    <label>Fecha del Certificado</label>
                    <input type="date" id="p2-fecha" class="form-control" value="${disp.fecha || ''}">
                </div>
                <div class="form-group col-6">
                    <label>Total Presupuesto Base Estimado (Bs.)</label>
                    <input type="text" class="form-control font-mono font-bold" value="${totals.total.toLocaleString('es-VE', {minimumFractionDigits: 2})}" readonly style="background:#f8fafc;">
                </div>
            </div>

            <div id="p2-lista-partidas">
                ${partidasCardsHtml}
            </div>

            <div style="background: #e2e8f0; padding: 8px 12px; border-radius: 5px; display: flex; justify-content: space-between; align-items: center; font-size: 0.85rem; margin-top: 6px;">
                <span><strong>Total Disponible Consolidado:</strong></span>
                <span id="p2-total-disp-consolidado" class="font-mono" style="font-size: 0.95rem; font-weight: 800; color: #0f172a;">Bs. ${totalDisponible.toLocaleString('es-VE', {minimumFractionDigits: 2})}</span>
            </div>
        </div>

        <div class="form-section">
            <h4 class="form-section-title"><i class="fas fa-balance-scale"></i> Análisis y Dictamen Presupuestario</h4>
            
            <div id="p2-diag-container" class="alert ${haySuficiencia ? 'alert-info' : 'alert-warning'}" style="margin-bottom: 14px;">
                <i class="fas ${haySuficiencia ? 'fa-check-circle' : 'fa-exclamation-triangle'}"></i>
                <div>
                    <strong>Diagnóstico Automático:</strong> 
                    ${haySuficiencia ? 
                        `Existe holgura presupuestaria suficiente. El saldo consolidado excede en Bs. ${(totalDisponible - totals.total).toLocaleString('es-VE', {minimumFractionDigits: 2})} el presupuesto base.` : 
                        `¡Alerta! El monto disponible consolidado es inferior al presupuesto base por Bs. ${(totals.total - totalDisponible).toLocaleString('es-VE', {minimumFractionDigits: 2})}.`}
                </div>
            </div>

            <div class="form-group">
                <label>Decisión / Certificación de Disponibilidad</label>
                <select id="p2-decision" class="form-control">
                    <option value="aprobado" ${disp.decision_usuario === 'aprobado' ? 'selected' : ''}>Aprobado - Con Disponibilidad Presupuestaria</option>
                    <option value="rechazado" ${disp.decision_usuario === 'rechazado' ? 'selected' : ''}>Rechazado - Sin Disponibilidad Suficiente</option>
                </select>
            </div>

            <div class="form-group">
                <label>Observaciones / Fundamento Legal</label>
                <textarea id="p2-observaciones" class="form-control" rows="3">${disp.decision_observaciones || ''}</textarea>
            </div>
        </div>
    `;

    // Función de actualización reactiva inmediata en formulario
    const actualizarResumenPaso2 = () => {
        const totDisp = calcularTotalMontoDisponible();
        const baseTotals = calcularTotalesPresupuestoBase();
        const suf = totDisp >= baseTotals.total;
        const totEl = document.getElementById("p2-total-disp-consolidado");
        if (totEl) totEl.innerText = `Bs. ${totDisp.toLocaleString('es-VE', {minimumFractionDigits: 2})}`;
        const diagEl = document.getElementById("p2-diag-container");
        if (diagEl) {
            diagEl.className = `alert ${suf ? 'alert-info' : 'alert-warning'}`;
            diagEl.innerHTML = `
                <i class="fas ${suf ? 'fa-check-circle' : 'fa-exclamation-triangle'}"></i>
                <div>
                    <strong>Diagnóstico Automático:</strong> 
                    ${suf ? 
                        `Existe holgura presupuestaria suficiente. El saldo consolidado excede en Bs. ${(totDisp - baseTotals.total).toLocaleString('es-VE', {minimumFractionDigits: 2})} el presupuesto base.` : 
                        `¡Alerta! El monto disponible consolidado es inferior al presupuesto base por Bs. ${(baseTotals.total - totDisp).toLocaleString('es-VE', {minimumFractionDigits: 2})}.`}
                </div>
            `;
        }
    };

    // Eventos
    document.getElementById("p2-fecha").addEventListener("change", e => { disp.fecha = e.target.value; alModificarDatos(); });

    // Clic en botones de acceso rápido a partidas preferidas
    container.querySelectorAll(".btn-quick-partida").forEach(btn => {
        btn.addEventListener("click", e => {
            const idx = parseInt(btn.dataset.index, 10);
            if (partidas[idx]) {
                partidas[idx].codigo = btn.dataset.codigo;
                partidas[idx].nombre = btn.dataset.nombre;
                sincronizarCamposCompatibilidadDisponibilidad();
                renderFormPaso2(container);
                alModificarDatos();
            }
        });
    });

    container.querySelectorAll(".p2-part-selector").forEach(select => {
        select.addEventListener("change", e => {
            const idx = parseInt(e.target.dataset.index, 10);
            const val = e.target.value;
            if (partidas[idx]) {
                if (val && val !== "CUSTOM") {
                    const opt = e.target.selectedOptions[0];
                    partidas[idx].codigo = val;
                    partidas[idx].nombre = opt.dataset.nombre || "";
                } else if (val === "") {
                    partidas[idx].codigo = "";
                    partidas[idx].nombre = "";
                }
                sincronizarCamposCompatibilidadDisponibilidad();
                renderFormPaso2(container);
                alModificarDatos();
            }
        });
    });

    container.querySelectorAll(".p2-part-cod").forEach(input => {
        input.addEventListener("input", e => {
            const idx = parseInt(e.target.dataset.index, 10);
            if (partidas[idx]) {
                partidas[idx].codigo = e.target.value;
                sincronizarCamposCompatibilidadDisponibilidad();
                alModificarDatos();
            }
        });
    });

    container.querySelectorAll(".p2-part-nom").forEach(input => {
        input.addEventListener("input", e => {
            const idx = parseInt(e.target.dataset.index, 10);
            if (partidas[idx]) {
                partidas[idx].nombre = e.target.value;
                sincronizarCamposCompatibilidadDisponibilidad();
                alModificarDatos();
            }
        });
    });

    container.querySelectorAll(".p2-part-monto").forEach(input => {
        input.addEventListener("input", e => {
            const idx = parseInt(e.target.dataset.index, 10);
            if (partidas[idx]) {
                partidas[idx].monto_disponible = parseFloat(e.target.value) || 0;
                sincronizarCamposCompatibilidadDisponibilidad();
                actualizarResumenPaso2();
                alModificarDatos();
            }
        });
    });

    const btnAdd = document.getElementById("btn-add-partida");
    if (btnAdd) {
        btnAdd.addEventListener("click", () => {
            if (partidas.length < 8) {
                const maxId = partidas.reduce((m, p) => Math.max(m, p.id || 0), 0);
                partidas.push({
                    id: maxId + 1,
                    codigo: "4.02.05.01.00",
                    nombre: "Papelería, útiles de escritorio y suministros de oficina",
                    monto_disponible: 0
                });
                sincronizarCamposCompatibilidadDisponibilidad();
                renderFormPaso2(container);
                alModificarDatos();
            }
        });
    }

    container.querySelectorAll(".btn-del-partida").forEach(btn => {
        btn.addEventListener("click", e => {
            const idx = parseInt(btn.dataset.index, 10);
            if (partidas.length > 1 && confirm(`¿Desea eliminar la partida #${idx + 1}?`)) {
                partidas.splice(idx, 1);
                sincronizarCamposCompatibilidadDisponibilidad();
                renderFormPaso2(container);
                alModificarDatos();
            }
        });
    });

    document.getElementById("p2-decision").addEventListener("change", e => {
        disp.decision_usuario = e.target.value;
        const obsEl = document.getElementById("p2-observaciones");
        const plural = partidas.length > 1;
        if (e.target.value === "rechazado") {
            disp.decision_observaciones = plural
                ? "NO se certifica la disponibilidad presupuestaria. Las partidas presupuestarias no cuentan con los recursos suficientes para cubrir el requerimiento conforme al Art. 74 de la Ley de Contrataciones Públicas. No se autoriza la continuidad del procedimiento de contratación hasta tanto se tramite el traspaso o suplemento de créditos correspondiente."
                : "NO se certifica la disponibilidad presupuestaria. La partida presupuestaria no cuenta con los recursos suficientes para cubrir el requerimiento conforme al Art. 74 de la Ley de Contrataciones Públicas. No se autoriza la continuidad del procedimiento de contratación hasta tanto se tramite el traspaso o suplemento de créditos correspondiente.";
        } else {
            disp.decision_observaciones = plural
                ? "Disponibilidad presupuestaria certificada en las partidas correspondientes conforme al Art. 74 de la Ley de Contrataciones Públicas. Se autoriza continuar con el proceso."
                : "Disponibilidad presupuestaria certificada conforme al Art. 74 de la Ley de Contrataciones Públicas. Se autoriza continuar con el proceso.";
        }
        if (obsEl) obsEl.value = disp.decision_observaciones;
        alModificarDatos();
    });
    document.getElementById("p2-observaciones").addEventListener("input", e => { disp.decision_observaciones = e.target.value; alModificarDatos(); });
}

// -----------------------------------------------------------------------------
// PASO 3: Presupuesto Base Estimado (Renglones)
// -----------------------------------------------------------------------------
function renderFormPaso3(container) {
    const p = appState.proceso;
    const totals = calcularTotalesPresupuestoBase();
    const partidas = obtenerPartidasPresupuestarias();
    const partidasGasto = partidas.filter(part => !esPartidaIva(part));
    const tieneMultiples = partidas.length > 1;

    // Auto-asignación inteligente por palabras clave si algún renglón no tiene partida válida
    if (tieneMultiples) {
        p.renglones.forEach(r => {
            if (!r.partida_id || !partidasGasto.some(pg => pg.id === r.partida_id)) {
                r.partida_id = sugerirPartidaParaRenglon(r.descripcion, partidas);
            }
        });
    }

    let renglonesHtml = "";
    p.renglones.forEach((r, idx) => {
        const cant = parseFloat(r.cantidad) || 0;
        const prec = parseFloat(r.precio_base) || 0;
        const tot = cant * prec;
        const esEx = (r.es_exento !== undefined) ? !!r.es_exento : (totals.ivaPorc === 0);

        let partidaSelectHtml = "";
        if (tieneMultiples) {
            let options = "";
            partidasGasto.forEach(part => {
                const sel = (r.partida_id === part.id) ? 'selected' : '';
                const nomCorto = part.nombre.length > 22 ? part.nombre.substring(0, 22) + '...' : part.nombre;
                options += `<option value="${part.id}" ${sel}>${part.codigo} - ${nomCorto}</option>`;
            });
            partidaSelectHtml = `<td style="background: #eff6ff; border-left: 2px solid #3b82f6; border-right: 2px solid #3b82f6;"><select class="form-control r-partida" style="padding: 4px 6px; font-size: 0.80rem; font-weight: 600; color: #1e3a8a; border: 1.5px solid #93c5fd; background: #ffffff;">${options}</select></td>`;
        }

        renglonesHtml += `
            <tr data-index="${idx}">
                <td style="text-align: center; font-weight: bold;">${idx + 1}</td>
                <td><input type="text" class="form-control r-desc" value="${r.descripcion || ''}" style="padding: 4px 6px; font-size: 0.82rem;"></td>
                ${tieneMultiples ? partidaSelectHtml : ''}
                <td><input type="text" class="form-control r-pres" value="${r.presentacion || ''}" style="padding: 4px 6px; font-size: 0.82rem; width: 85px; text-align: center;"></td>
                <td><input type="number" step="any" class="form-control r-cant font-mono" value="${r.cantidad || 0}" style="padding: 4px 6px; font-size: 0.82rem; width: 75px; text-align: center;"></td>
                <td><input type="number" step="0.01" class="form-control r-prec font-mono" value="${r.precio_base || 0}" style="padding: 4px 6px; font-size: 0.82rem; width: 95px; text-align: right;"></td>
                <td style="text-align: center; vertical-align: middle;">
                    <label class="toggle-exento-lbl" title="Marque si el producto está Exento de IVA (0%) o desmarque si es Gravado (+${totals.ivaPorc}% IVA)">
                        <input type="checkbox" class="r-exento-check" data-index="${idx}" ${esEx ? 'checked' : ''}>
                        <span class="badge-exento-btn ${esEx ? 'badge-exento-on' : 'badge-exento-off'}">
                            ${esEx ? '<i class="fas fa-shield-alt"></i> Exento' : '<i class="fas fa-tag"></i> Gravado'}
                        </span>
                    </label>
                </td>
                <td class="r-total-col" style="text-align: right; font-weight: bold; font-family: monospace; font-size: 0.85rem;">${tot.toLocaleString('es-VE', {minimumFractionDigits: 2})}</td>
                <td style="text-align: center;">
                    <button type="button" class="btn btn-sm btn-outline btn-del-r" data-index="${idx}" style="color: #ef4444; border-color: #fca5a5; padding: 2px 6px;">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </td>
            </tr>
        `;
    });

    let distribucionHtml = "";
    let alertaPartidasVaciasHtml = "";
    if (tieneMultiples) {
        const mapaTotales = calcularTotalesPorPartida();
        const partidasVacias = partidasGasto.filter(pg => {
            const tot = mapaTotales[pg.id];
            return !tot || tot.cantidadRenglones === 0 || tot.total === 0;
        });

        if (partidasVacias.length > 0) {
            alertaPartidasVaciasHtml = `
                <div style="background: #fffbeb; border: 1.5px solid #f59e0b; border-left: 5px solid #d97706; padding: 10px 14px; border-radius: 6px; margin-bottom: 12px; font-size: 0.82rem; color: #92400e;">
                    <div style="font-weight: bold; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
                        <i class="fas fa-exclamation-triangle" style="color: #d97706;"></i> Atención: Hay Códigos Presupuestarios sin productos asignados (Monto: Bs. 0,00)
                    </div>
                    <div>
                        La(s) partida(s) <strong>${partidasVacias.map(p => p.codigo + ' - ' + p.nombre).join(', ')}</strong> aún no tienen ningún producto asociado.
                        Por favor verifique y asigne los productos correspondientes en la columna destacada en azul <strong>"Partida Presup."</strong> de la tabla.
                    </div>
                </div>
            `;
        }

        let filasDist = "";
        partidas.forEach(part => {
            const totPart = mapaTotales[part.id] || { subtotal: 0, iva: 0, total: 0, cantidadRenglones: 0 };
            const dispMonto = parseFloat(part.monto_disponible) || 0;
            const suficiente = dispMonto >= totPart.total;
            filasDist += `
                <tr style="border-bottom: 1px solid #e2e8f0;">
                    <td style="padding: 5px 8px; font-family: monospace; font-weight: bold; color: #1e3a8a;">${part.codigo}</td>
                    <td style="padding: 5px 8px;">${part.nombre} <span style="color: #64748b; font-size: 0.75rem;">(${totPart.cantidadRenglones} renglón${totPart.cantidadRenglones === 1 ? '' : 'es'})</span></td>
                    <td style="padding: 5px 8px; text-align: right; font-family: monospace; font-weight: bold;">Bs. ${totPart.total.toLocaleString('es-VE', {minimumFractionDigits: 2})}</td>
                    <td style="padding: 5px 8px; text-align: right; font-family: monospace;">Bs. ${dispMonto.toLocaleString('es-VE', {minimumFractionDigits: 2})}</td>
                    <td style="padding: 5px 8px; text-align: center;">
                        <span style="font-size: 0.72rem; padding: 2px 8px; border-radius: 4px; font-weight: bold; background: ${suficiente ? '#dcfce7; color: #15803d;' : '#fee2e2; color: #b91c1c;'}">
                            ${suficiente ? 'Suficiente' : 'Alerta Déficit'}
                        </span>
                    </td>
                </tr>
            `;
        });

        distribucionHtml = `
            ${alertaPartidasVaciasHtml}
            <div style="margin-top: 14px; background: #ffffff; padding: 12px; border-radius: 6px; border: 1px solid #cbd5e1;">
                <h5 style="margin: 0 0 8px 0; font-size: 0.82rem; color: #1e3a8a; display: flex; align-items: center; gap: 6px;">
                    <i class="fas fa-chart-pie"></i> Distribución del Presupuesto Base por Código Presupuestario (${partidas.length} partidas)
                </h5>
                <table style="width: 100%; font-size: 0.78rem; border-collapse: collapse;">
                    <thead>
                        <tr style="background: #f1f5f9; text-align: left; border-bottom: 2px solid #cbd5e1;">
                            <th style="padding: 4px 8px;">Código</th>
                            <th style="padding: 4px 8px;">Denominación</th>
                            <th style="padding: 4px 8px; text-align: right;">Total Base Asignado</th>
                            <th style="padding: 4px 8px; text-align: right;">Disponible en Certificado</th>
                            <th style="padding: 4px 8px; text-align: center;">Estado</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${filasDist}
                    </tbody>
                </table>
            </div>
        `;
    }

    container.innerHTML = `
        <div class="form-section">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
                <h4 class="form-section-title" style="margin: 0;"><i class="fas fa-list-ol"></i> Renglones del Presupuesto Base</h4>
                <div style="display: flex; gap: 6px; align-items: center; flex-wrap: wrap;">
                    <button type="button" id="btn-p3-todos-exentos" class="btn btn-sm btn-outline" style="color: #15803d; border-color: #86efac; font-size: 0.76rem;" title="Marcar todos los renglones como Exentos de IVA">
                        <i class="fas fa-check-double"></i> Todos Exentos
                    </button>
                    <button type="button" id="btn-p3-todos-gravados" class="btn btn-sm btn-outline" style="color: #1e40af; border-color: #bfdbfe; font-size: 0.76rem;" title="Marcar todos los renglones como Gravados con IVA">
                        <i class="fas fa-tags"></i> Todos Gravados
                    </button>
                    <button type="button" id="btn-add-renglon" class="btn btn-sm btn-primary">
                        <i class="fas fa-plus"></i> Agregar Renglón
                    </button>
                </div>
            </div>

            <div style="overflow-x: auto; max-height: 380px;">
                <table class="table-compact" style="width: 100%; font-size: 0.82rem;">
                    <thead>
                        <tr style="background: #f1f5f9; text-align: center;">
                            <th style="width: 35px;">#</th>
                            <th>Descripción</th>
                            ${tieneMultiples ? '<th style="width: 175px; background: #dbeafe; color: #1e40af; border-left: 2px solid #3b82f6; border-right: 2px solid #3b82f6; font-weight: bold;"><i class="fas fa-sitemap"></i> Partida Presup.</th>' : ''}
                            <th style="width: 90px;">Presentación</th>
                            <th style="width: 80px;">Cantidad</th>
                            <th style="width: 100px;">P. Base (Bs.)</th>
                            <th style="width: 105px; text-align: center;">¿Exento IVA?</th>
                            <th style="width: 110px;">Total (Bs.)</th>
                            <th style="width: 40px;"></th>
                        </tr>
                    </thead>
                    <tbody id="p3-tbody-renglones">
                        ${renglonesHtml}
                    </tbody>
                </table>
            </div>

            <div style="margin-top: 14px; background: #f8fafc; padding: 12px; border-radius: 6px; border: 1px solid #e2e8f0;">
                <div class="form-row" style="align-items: center;">
                    <div class="form-group col-5" style="margin-bottom: 0;">
                        <label><i class="fas fa-percent"></i> Alícuota I.V.A. (para productos gravados)</label>
                        <select id="p3-iva-porc" class="form-control" style="font-weight: bold;">
                            <option value="16" ${p.impuesto_iva_porcentaje == 16 ? 'selected' : ''}>16% - Alícuota General (Ley de IVA)</option>
                            <option value="8" ${p.impuesto_iva_porcentaje == 8 ? 'selected' : ''}>8% - Alícuota Reducida</option>
                            <option value="0" ${p.impuesto_iva_porcentaje == 0 ? 'selected' : ''}>0% - Todo Exento (Cesta Básica / Víveres)</option>
                        </select>
                        <small style="color: #64748b; font-size: 0.74rem; display: block; margin-top: 3px;">
                            ${totals.esMixto 
                                ? `Proceso Mixto: <strong>${totals.cantExentos} exentos</strong> (0% IVA) y <strong>${totals.cantGravados} gravados</strong> (+${totals.ivaPorc}% IVA).`
                                : (p.impuesto_iva_porcentaje > 0 ? `Aplica ${p.impuesto_iva_porcentaje}% de IVA a los productos no exentos.` : 'Configurado como Exento General (0% IVA).')}
                        </small>
                    </div>
                    <div class="col-7" style="text-align: right; font-family: monospace;">
                        <div style="font-size: 0.85rem; color: #475569;">Subtotal Bruto: <strong>Bs. ${totals.subtotal.toLocaleString('es-VE', {minimumFractionDigits: 2})}</strong></div>
                        ${totals.cantExentos > 0 ? `<div style="font-size: 0.82rem; color: #15803d;">Monto Exento (${totals.cantExentos} ítem${totals.cantExentos === 1 ? '' : 's'}): <strong>Bs. ${totals.montoExento.toLocaleString('es-VE', {minimumFractionDigits: 2})}</strong></div>` : ''}
                        ${totals.cantGravados > 0 ? `<div style="font-size: 0.82rem; color: #1e40af;">Base Imponible (${totals.cantGravados} ítem${totals.cantGravados === 1 ? '' : 's'}): <strong>Bs. ${totals.baseImponible.toLocaleString('es-VE', {minimumFractionDigits: 2})}</strong></div>` : ''}
                        <div style="font-size: 0.85rem; color: ${totals.iva > 0 ? '#1e40af' : '#64748b'};">I.V.A. (${totals.ivaPorc}%): <strong>${totals.iva > 0 ? 'Bs. ' + totals.iva.toLocaleString('es-VE', {minimumFractionDigits: 2}) : 'Bs. 0,00 (Exento)'}</strong></div>
                        <div style="font-size: 1.05rem; font-weight: 800; color: var(--primary); margin-top: 4px; border-top: 1px dashed #cbd5e1; padding-top: 4px;">Total Presupuesto Base: Bs. ${totals.total.toLocaleString('es-VE', {minimumFractionDigits: 2})}</div>
                    </div>
                </div>
            </div>

            ${distribucionHtml}
        </div>
    `;

    // Eventos de edición en vivo
    const tbody = document.getElementById("p3-tbody-renglones");
    tbody.addEventListener("input", (e) => {
        const tr = e.target.closest("tr");
        if (!tr) return;
        const idx = parseInt(tr.dataset.index, 10);
        const r = p.renglones[idx];
        if (e.target.classList.contains("r-desc")) r.descripcion = e.target.value;
        if (e.target.classList.contains("r-pres")) r.presentacion = e.target.value;
        if (e.target.classList.contains("r-cant")) r.cantidad = parseFloat(e.target.value) || 0;
        if (e.target.classList.contains("r-prec")) r.precio_base = parseFloat(e.target.value) || 0;
        
        // Actualizar total en la fila
        const cant = parseFloat(r.cantidad) || 0;
        const prec = parseFloat(r.precio_base) || 0;
        const totCell = tr.querySelector(".r-total-col");
        if (totCell) totCell.innerText = (cant * prec).toLocaleString('es-VE', {minimumFractionDigits: 2});
        
        alModificarDatos();
    });

    tbody.addEventListener("change", (e) => {
        if (e.target.classList.contains("r-partida")) {
            const tr = e.target.closest("tr");
            if (!tr) return;
            const idx = parseInt(tr.dataset.index, 10);
            if (p.renglones[idx]) {
                p.renglones[idx].partida_id = parseInt(e.target.value, 10);
                alModificarDatos();
                renderFormPaso3(container);
            }
        }
        if (e.target.classList.contains("r-exento-check")) {
            const tr = e.target.closest("tr");
            if (!tr) return;
            const idx = parseInt(tr.dataset.index, 10);
            if (p.renglones[idx]) {
                p.renglones[idx].es_exento = e.target.checked;
                // Si el usuario marca un producto como gravado pero la alícuota general está en 0%, la sugerimos a 16%
                if (!e.target.checked && p.impuesto_iva_porcentaje === 0) {
                    p.impuesto_iva_porcentaje = 16;
                }
                alModificarDatos();
                renderFormPaso3(container);
            }
        }
    });

    tbody.addEventListener("click", (e) => {
        const btnDel = e.target.closest(".btn-del-r");
        if (btnDel) {
            const idx = parseInt(btnDel.dataset.index, 10);
            if (confirm(`¿Eliminar el renglón ${idx + 1}?`)) {
                p.renglones.splice(idx, 1);
                // Ajustar precios en empresas
                p.empresas.forEach(emp => {
                    if (emp.precios && emp.precios.length > idx) {
                        emp.precios.splice(idx, 1);
                    }
                });
                renderFormPaso3(container);
                alModificarDatos();
            }
        }
    });

    document.getElementById("btn-add-renglon").addEventListener("click", () => {
        const nuevoId = p.renglones.length + 1;
        p.renglones.push({
            id: nuevoId,
            descripcion: "Nuevo Renglón",
            presentacion: "UNIDAD",
            cantidad: 1,
            precio_base: 0,
            partida_id: partidasGasto[0] ? partidasGasto[0].id : (partidas[0] ? partidas[0].id : 1),
            es_exento: (p.impuesto_iva_porcentaje === 0)
        });
        p.empresas.forEach(emp => {
            if (emp.precios) emp.precios.push(0);
        });
        renderFormPaso3(container);
        alModificarDatos();
    });

    document.getElementById("btn-p3-todos-exentos").addEventListener("click", () => {
        p.renglones.forEach(r => r.es_exento = true);
        alModificarDatos();
        renderFormPaso3(container);
    });

    document.getElementById("btn-p3-todos-gravados").addEventListener("click", () => {
        p.renglones.forEach(r => r.es_exento = false);
        if (p.impuesto_iva_porcentaje === 0) p.impuesto_iva_porcentaje = 16;
        alModificarDatos();
        renderFormPaso3(container);
    });

    document.getElementById("p3-iva-porc").addEventListener("change", (e) => {
        p.impuesto_iva_porcentaje = parseFloat(e.target.value) || 0;
        renderFormPaso3(container);
        alModificarDatos();
    });
}

// -----------------------------------------------------------------------------
// PASO 4: Acta de Selección de Participantes
// -----------------------------------------------------------------------------
function renderFormPaso4(container) {
    const p = appState.proceso;
    const fh = p.fechas_horas;

    let empresasHtml = "";
    p.empresas.forEach((emp, idx) => {
        empresasHtml += `
            <div class="form-section" style="border-left: 4px solid var(--primary); padding-left: 12px; margin-bottom: 16px;">
                <h5 style="margin: 0 0 10px 0; font-size: 0.9rem; color: var(--primary);">
                    <i class="fas fa-building"></i> Empresa ${idx + 1}: ${emp.nombre}
                </h5>
                <div class="form-row">
                    <div class="form-group col-8">
                        <label>Razón Social</label>
                        <input type="text" class="form-control emp-nombre" data-emp="${idx}" value="${emp.nombre || ''}">
                    </div>
                    <div class="form-group col-4">
                        <label>R.I.F.</label>
                        <input type="text" class="form-control emp-rif" data-emp="${idx}" value="${emp.rif || ''}">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group col-4">
                        <label>Teléfono</label>
                        <input type="text" class="form-control emp-tel" data-emp="${idx}" value="${emp.telefono || ''}">
                    </div>
                    <div class="form-group col-8">
                        <label>Correo Electrónico</label>
                        <input type="text" class="form-control emp-correo" data-emp="${idx}" value="${emp.correo || ''}">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group col-8" style="margin-bottom: 0;">
                        <label>Dirección Fiscal</label>
                        <input type="text" class="form-control emp-dir" data-emp="${idx}" value="${emp.direccion || ''}">
                    </div>
                    <div class="form-group col-4" style="margin-bottom: 0;">
                        <label><i class="fas fa-id-card"></i> Estado en el RNC</label>
                        <select class="form-control emp-rnc" data-emp="${idx}" style="font-weight: 600; color: ${emp.rnc_habilitado !== false ? '#15803d' : '#b91c1c'}; background: ${emp.rnc_habilitado !== false ? '#f0fdf4' : '#fef2f2'}; border: 1.5px solid ${emp.rnc_habilitado !== false ? '#86efac' : '#fca5a5'};">
                            <option value="true" ${emp.rnc_habilitado !== false ? 'selected' : ''}>Inscrita y Habilitada</option>
                            <option value="false" ${emp.rnc_habilitado === false ? 'selected' : ''}>No Inscrita / No Habilitada</option>
                        </select>
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = `
        <div class="form-section">
            <h4 class="form-section-title"><i class="fas fa-calendar-alt"></i> Fecha y Hora del Acta de Selección</h4>
            <div class="form-row">
                <div class="form-group col-6">
                    <label>Fecha del Acta</label>
                    <input type="date" id="p4-fecha" class="form-control" value="${fh.acta_seleccion_fecha || ''}">
                </div>
                <div class="form-group col-6">
                    <label>Hora Formal</label>
                    <input type="time" id="p4-hora" class="form-control" value="${fh.acta_seleccion_hora || ''}">
                </div>
            </div>
        </div>

        <h4 class="form-section-title" style="margin-top: 20px;"><i class="fas fa-user-friends"></i> Tres (3) Empresas Participantes Seleccionadas</h4>
        <div id="p4-empresas-container">
            ${empresasHtml}
        </div>
    `;

    document.getElementById("p4-fecha").addEventListener("change", e => { fh.acta_seleccion_fecha = e.target.value; alModificarDatos(); });
    document.getElementById("p4-hora").addEventListener("change", e => { fh.acta_seleccion_hora = e.target.value; alModificarDatos(); });

    const empCont = document.getElementById("p4-empresas-container");
    empCont.addEventListener("input", e => {
        const empIdx = parseInt(e.target.dataset.emp, 10);
        if (isNaN(empIdx)) return;
        const emp = p.empresas[empIdx];
        if (e.target.classList.contains("emp-nombre")) emp.nombre = e.target.value;
        if (e.target.classList.contains("emp-rif")) emp.rif = e.target.value;
        if (e.target.classList.contains("emp-tel")) emp.telefono = e.target.value;
        if (e.target.classList.contains("emp-correo")) emp.correo = e.target.value;
        if (e.target.classList.contains("emp-dir")) emp.direccion = e.target.value;
        alModificarDatos();
    });

    empCont.addEventListener("change", e => {
        if (e.target.classList.contains("emp-rnc")) {
            const empIdx = parseInt(e.target.dataset.emp, 10);
            if (isNaN(empIdx)) return;
            const emp = p.empresas[empIdx];
            if (emp) {
                emp.rnc_habilitado = (e.target.value === "true");
                e.target.style.color = emp.rnc_habilitado ? '#15803d' : '#b91c1c';
                e.target.style.background = emp.rnc_habilitado ? '#f0fdf4' : '#fef2f2';
                e.target.style.borderColor = emp.rnc_habilitado ? '#86efac' : '#fca5a5';
                alModificarDatos();
            }
        }
    });
}

// -----------------------------------------------------------------------------
// PASO 5: Acta de Inicio del Procedimiento
// -----------------------------------------------------------------------------
function renderFormPaso5(container) {
    const p = appState.proceso;
    const fh = p.fechas_horas;
    const func = appState.funcionarios;

    container.innerHTML = `
        <div class="form-section">
            <h4 class="form-section-title"><i class="fas fa-calendar-check"></i> Fecha y Hora de Apertura del Proceso</h4>
            <div class="form-row">
                <div class="form-group col-6">
                    <label>Fecha del Acta de Inicio</label>
                    <input type="date" id="p5-fecha" class="form-control" value="${fh.acta_inicio_fecha || ''}">
                </div>
                <div class="form-group col-6">
                    <label>Hora Formal de Inicio</label>
                    <input type="time" id="p5-hora" class="form-control" value="${fh.acta_inicio_hora || ''}">
                </div>
            </div>
        </div>

        <div class="form-section">
            <h4 class="form-section-title"><i class="fas fa-gavel"></i> Marco Legal y Autoridad Actuante</h4>
            <div class="form-group">
                <label>Tipo de Procedimiento</label>
                <input type="text" id="p5-tipo-proceso" class="form-control" value="${p.tipo_proceso || ''}">
            </div>

            <div class="form-row">
                <div class="form-group col-6">
                    <label>Máxima Autoridad</label>
                    <input type="text" id="p5-max-aut" class="form-control" value="${func.maxima_autoridad || ''}">
                </div>
                <div class="form-group col-6">
                    <label>Director de Administración</label>
                    <input type="text" id="p5-director" class="form-control" value="${func.director || ''}">
                </div>
            </div>
        </div>
    `;

    document.getElementById("p5-fecha").addEventListener("change", e => { fh.acta_inicio_fecha = e.target.value; alModificarDatos(); });
    document.getElementById("p5-hora").addEventListener("change", e => { fh.acta_inicio_hora = e.target.value; alModificarDatos(); });
    document.getElementById("p5-tipo-proceso").addEventListener("input", e => { p.tipo_proceso = e.target.value; alModificarDatos(); });
    document.getElementById("p5-max-aut").addEventListener("input", e => { func.maxima_autoridad = e.target.value; alModificarDatos(); });
    document.getElementById("p5-director").addEventListener("input", e => { func.director = e.target.value; alModificarDatos(); });
}

// -----------------------------------------------------------------------------
// PASO 6: Solicitudes de Cotización (3 Empresas)
// -----------------------------------------------------------------------------
function renderFormPaso6(container) {
    const p = appState.proceso;
    const fh = p.fechas_horas;
    const emp = p.empresas[subEmpresaCotizacion];
    const totEmp = calcularTotalesEmpresa(subEmpresaCotizacion);

    let rowsHtml = "";
    p.renglones.forEach((r, idx) => {
        const cant = parseFloat(r.cantidad) || 0;
        const prec = (emp.precios && emp.precios[idx] !== undefined) ? parseFloat(emp.precios[idx]) : 0;
        const tot = cant * prec;

        rowsHtml += `
            <tr data-index="${idx}">
                <td style="text-align: center; font-weight: bold;">${idx + 1}</td>
                <td>${r.descripcion}</td>
                <td style="text-align: center;">${r.presentacion}</td>
                <td style="text-align: center; font-weight: bold;">${r.cantidad}</td>
                <td>
                    <input type="number" step="0.01" class="form-control p6-prec font-mono" value="${prec}" style="padding: 4px 6px; font-size: 0.82rem; width: 110px; text-align: right;">
                </td>
                <td style="text-align: right; font-weight: bold; font-family: monospace;">${tot.toLocaleString('es-VE', {minimumFractionDigits: 2})}</td>
            </tr>
        `;
    });

    container.innerHTML = `
        <div class="form-section">
            <h4 class="form-section-title"><i class="fas fa-calendar-day"></i> Fecha de Emisión de la Solicitud</h4>
            <div class="form-group col-6" style="padding-left: 0;">
                <label>Fecha en Planilla</label>
                <input type="date" id="p6-fecha-sol" class="form-control" value="${fh.solicitud_cotizacion_fecha || ''}">
            </div>
        </div>

        <div class="form-section">
            <h4 class="form-section-title"><i class="fas fa-building"></i> Seleccionar Empresa para Cargar / Ver Cotización</h4>
            
            <div style="display: flex; gap: 8px; margin-bottom: 14px;">
                ${p.empresas.map((e, idx) => `
                    <button type="button" class="btn btn-sm ${subEmpresaCotizacion === idx ? 'btn-primary' : 'btn-outline'} btn-tab-emp" data-emp="${idx}">
                        <i class="fas fa-store"></i> ${idx + 1}. ${e.nombre.split(',')[0]}
                    </button>
                `).join('')}
            </div>

            <div style="background: #f8fafc; padding: 10px; border-radius: 6px; margin-bottom: 12px; font-size: 0.83rem;">
                <strong>Proveedor:</strong> ${emp.nombre} &bull; <strong>RIF:</strong> ${emp.rif}<br>
                <strong>Teléfono:</strong> ${emp.telefono} &bull; <strong>Correo:</strong> ${emp.correo}
            </div>

            <div style="overflow-x: auto; max-height: 360px;">
                <table class="table-compact" style="width: 100%; font-size: 0.82rem;">
                    <thead>
                        <tr style="background: #f1f5f9; text-align: center;">
                            <th style="width: 35px;">#</th>
                            <th>Descripción</th>
                            <th style="width: 90px;">Presentación</th>
                            <th style="width: 80px;">Cant.</th>
                            <th style="width: 115px;">Precio Unit. Cotizado (Bs.)</th>
                            <th style="width: 110px;">Total (Bs.)</th>
                        </tr>
                    </thead>
                    <tbody id="p6-tbody">
                        ${rowsHtml}
                    </tbody>
                </table>
            </div>

            <div class="p6-totales-box" style="margin-top: 12px; background: #f8fafc; padding: 12px 16px; border-radius: 6px; border: 1px solid #e2e8f0; text-align: right; font-family: monospace;">
                ${totEmp.esMixto ? `
                    <div style="font-size: 0.85rem; color: #475569;">Subtotal Neto Cotizado: <strong>Bs. ${totEmp.subtotal.toLocaleString('es-VE', {minimumFractionDigits: 2})}</strong></div>
                    <div style="font-size: 0.82rem; color: #15803d;">Monto Exento (${totEmp.cantExentos} ítems): <strong>Bs. ${totEmp.montoExento.toLocaleString('es-VE', {minimumFractionDigits: 2})}</strong></div>
                    <div style="font-size: 0.82rem; color: #1e40af;">Base Imponible (${totEmp.cantGravados} ítems): <strong>Bs. ${totEmp.baseImponible.toLocaleString('es-VE', {minimumFractionDigits: 2})}</strong></div>
                    <div style="font-size: 0.85rem; color: #1e40af;">I.V.A. (${totEmp.ivaPorc}%): <strong>Bs. ${totEmp.iva.toLocaleString('es-VE', {minimumFractionDigits: 2})}</strong></div>
                    <div style="font-size: 1.05rem; font-weight: 800; color: var(--primary); margin-top: 4px; border-top: 1px dashed #cbd5e1; padding-top: 4px;">Monto Total Cotizado: Bs. ${totEmp.total.toLocaleString('es-VE', {minimumFractionDigits: 2})}</div>
                ` : `
                    <div style="font-size: 0.85rem; color: #64748b;">Subtotal Neto Cotizado: <strong>Bs. ${totEmp.subtotal.toLocaleString('es-VE', {minimumFractionDigits: 2})}</strong></div>
                    ${totEmp.iva > 0 ? `<div style="font-size: 0.85rem; color: #1e40af;">I.V.A. (${totEmp.ivaPorc}%): <strong>Bs. ${totEmp.iva.toLocaleString('es-VE', {minimumFractionDigits: 2})}</strong></div>` : `<div style="font-size: 0.82rem; color: #64748b;">I.V.A.: <strong>Exento (0%)</strong></div>`}
                    <div style="font-size: 1.05rem; font-weight: 800; color: var(--primary);">Monto Total Cotizado: Bs. ${totEmp.total.toLocaleString('es-VE', {minimumFractionDigits: 2})}</div>
                `}
            </div>
        </div>
    `;

    document.getElementById("p6-fecha-sol").addEventListener("change", e => {
        fh.solicitud_cotizacion_fecha = e.target.value;
        alModificarDatos();
    });

    const tabBtns = container.querySelectorAll(".btn-tab-emp");
    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            subEmpresaCotizacion = parseInt(btn.dataset.emp, 10);
            renderFormPaso6(container);
            actualizarVistaPrevia(6);
        });
    });

    const tbody = document.getElementById("p6-tbody");
    tbody.addEventListener("input", e => {
        if (!e.target.classList.contains("p6-prec")) return;
        const tr = e.target.closest("tr");
        const idx = parseInt(tr.dataset.index, 10);
        const val = parseFloat(e.target.value) || 0;
        
        if (!emp.precios) emp.precios = [];
        emp.precios[idx] = val;

        const cant = parseFloat(p.renglones[idx].cantidad) || 0;
        tr.cells[5].innerText = (cant * val).toLocaleString('es-VE', {minimumFractionDigits: 2});

        // Actualizar resumen de totales en vivo
        const totActual = calcularTotalesEmpresa(subEmpresaCotizacion);
        const boxTot = container.querySelector(".p6-totales-box");
        if (boxTot) {
            boxTot.innerHTML = totActual.esMixto ? `
                <div style="font-size: 0.85rem; color: #475569;">Subtotal Neto Cotizado: <strong>Bs. ${totActual.subtotal.toLocaleString('es-VE', {minimumFractionDigits: 2})}</strong></div>
                <div style="font-size: 0.82rem; color: #15803d;">Monto Exento (${totActual.cantExentos} ítems): <strong>Bs. ${totActual.montoExento.toLocaleString('es-VE', {minimumFractionDigits: 2})}</strong></div>
                <div style="font-size: 0.82rem; color: #1e40af;">Base Imponible (${totActual.cantGravados} ítems): <strong>Bs. ${totActual.baseImponible.toLocaleString('es-VE', {minimumFractionDigits: 2})}</strong></div>
                <div style="font-size: 0.85rem; color: #1e40af;">I.V.A. (${totActual.ivaPorc}%): <strong>Bs. ${totActual.iva.toLocaleString('es-VE', {minimumFractionDigits: 2})}</strong></div>
                <div style="font-size: 1.05rem; font-weight: 800; color: var(--primary); margin-top: 4px; border-top: 1px dashed #cbd5e1; padding-top: 4px;">Monto Total Cotizado: Bs. ${totActual.total.toLocaleString('es-VE', {minimumFractionDigits: 2})}</div>
            ` : `
                <div style="font-size: 0.85rem; color: #64748b;">Subtotal Neto Cotizado: <strong>Bs. ${totActual.subtotal.toLocaleString('es-VE', {minimumFractionDigits: 2})}</strong></div>
                ${totActual.iva > 0 ? `<div style="font-size: 0.85rem; color: #1e40af;">I.V.A. (${totActual.ivaPorc}%): <strong>Bs. ${totActual.iva.toLocaleString('es-VE', {minimumFractionDigits: 2})}</strong></div>` : `<div style="font-size: 0.82rem; color: #64748b;">I.V.A.: <strong>Exento (0%)</strong></div>`}
                <div style="font-size: 1.05rem; font-weight: 800; color: var(--primary);">Monto Total Cotizado: Bs. ${totActual.total.toLocaleString('es-VE', {minimumFractionDigits: 2})}</div>
            `;
        }

        alModificarDatos();
    });
}

// -----------------------------------------------------------------------------
// PASO 7: Actas de Recepción de Ofertas (3 Empresas Individuales)
// -----------------------------------------------------------------------------
function renderFormPaso7(container) {
    const p = appState.proceso;
    const fh = p.fechas_horas;
    const horasDefault = ["09:05", "11:15", "12:40"];
    const empActiva = p.empresas[subEmpresaRecepcion] || p.empresas[0];
    const totActiva = calcularTotalesEmpresa(subEmpresaRecepcion);

    container.innerHTML = `
        <div class="form-section">
            <h4 class="form-section-title"><i class="fas fa-file-signature"></i> Actas de Recepción Individuales (3 Empresas)</h4>
            <div style="display: flex; gap: 8px; margin-bottom: 12px; flex-wrap: wrap;">
                ${p.empresas.map((e, idx) => `
                    <button type="button" class="btn btn-sm ${subEmpresaRecepcion === idx ? 'btn-primary' : 'btn-outline'} btn-tab-recep" data-emp="${idx}">
                        <i class="fas fa-file-contract"></i> Acta ${idx + 1}: ${e.nombre.split(',')[0]}
                    </button>
                `).join('')}
            </div>
            <div style="background: #f1f5f9; padding: 8px 12px; border-radius: 6px; font-size: 0.82rem; color: #334155; border: 1px solid #cbd5e1;">
                Visualizando en Vista Previa: <strong>Acta individual N° ${subEmpresaRecepcion + 1} (${empActiva.nombre})</strong> &bull; Total: <strong>Bs. ${formatearBs(totActiva.total)}</strong>
            </div>
        </div>

        <div class="form-section">
            <h4 class="form-section-title"><i class="fas fa-calendar-day"></i> Fecha y Domicilio Legal</h4>
            <div class="form-row">
                <div class="form-group col-6">
                    <label>Fecha de Consignación de Sobres</label>
                    <input type="date" id="p7-fecha-recep" class="form-control" value="${fh.acta_recepcion_fecha || ''}">
                </div>
                <div class="form-group col-6">
                    <label>¿Empresas Domiciliadas en La Guaira?</label>
                    <select id="p7-domicilio-sel" class="form-control">
                        <option value="si" ${p.empresas_domiciliadas_laguaira !== false && !p.empresas_domicilio_custom ? 'selected' : ''}>Sí (domiciliadas en el Estado La Guaira)</option>
                        <option value="no" ${p.empresas_domiciliadas_laguaira === false && !p.empresas_domicilio_custom ? 'selected' : ''}>No (no domiciliadas en el Estado La Guaira)</option>
                        <option value="custom" ${p.empresas_domicilio_custom ? 'selected' : ''}>Personalizado (especificar...)</option>
                    </select>
                </div>
            </div>

            <div class="form-group" id="p7-custom-domicilio-wrap" style="${p.empresas_domicilio_custom ? '' : 'display: none;'} margin-top: 4px;">
                <label>Texto del Domicilio en el Acta</label>
                <input type="text" id="p7-custom-domicilio-inp" class="form-control" value="${escapeHtml(p.empresas_domicilio_custom || '')}" placeholder="ej. domiciliadas en la ciudad de Caracas / domiciliadas en el Distrito Capital">
                <small style="color: #64748b; font-size: 0.74rem;">Se insertará textualmente en la cláusula PRIMERO del acta.</small>
            </div>

            <div class="form-group" style="margin-top: 10px;">
                <label>Objeto Social de las Empresas (Cláusula PRIMERO)</label>
                <input type="text" id="p7-objeto-empresas" class="form-control" value="${escapeHtml(p.objeto_empresas || 'La Adquisicion de Bienes')}" placeholder="La Adquisicion de Bienes">
            </div>
        </div>

        <div class="form-section">
            <h4 class="form-section-title"><i class="fas fa-clock"></i> Hora de Recepción por Empresa Participante</h4>
            <p style="font-size: 0.8rem; color: #64748b; margin-top: -6px; margin-bottom: 12px;">
                Establezca la hora legal en la que cada empresa consignó su oferta para su respectiva acta individual (Art. 32 Num. 7 RLCP):
            </p>

            ${p.empresas.map((emp, idx) => {
                const tot = calcularTotalesEmpresa(idx);
                const h = (fh.acta_recepcion_horas && fh.acta_recepcion_horas[idx]) || horasDefault[idx] || "10:00";
                const isSelected = subEmpresaRecepcion === idx;
                return `
                    <div class="form-row" style="align-items: center; background: ${isSelected ? '#e0f2fe' : '#f8fafc'}; padding: 10px 14px; border-radius: 6px; margin-bottom: 10px; border: 1px solid ${isSelected ? '#38bdf8' : '#e2e8f0'}; transition: all 0.2s ease;">
                        <div class="col-7">
                            <div style="font-weight: bold; font-size: 0.85rem; color: var(--primary);">
                                ${idx + 1}. ${emp.nombre} ${isSelected ? '<span class="badge" style="background: #0284c7; color: #fff; font-size: 0.68rem; margin-left: 6px;">Activa</span>' : ''}
                            </div>
                            <div style="font-size: 0.75rem; color: #64748b;">RIF: ${emp.rif} &bull; Oferta: <strong>Bs. ${formatearBs(tot.total)}</strong></div>
                        </div>
                        <div class="col-5">
                            <label style="font-size: 0.75rem; margin-bottom: 2px;">Hora de Consignación</label>
                            <input type="time" class="form-control p7-hora font-mono" data-emp="${idx}" value="${h}">
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;

    document.getElementById("p7-fecha-recep").addEventListener("change", e => {
        fh.acta_recepcion_fecha = e.target.value;
        alModificarDatos();
    });

    const domSel = document.getElementById("p7-domicilio-sel");
    const domWrap = document.getElementById("p7-custom-domicilio-wrap");
    const domInp = document.getElementById("p7-custom-domicilio-inp");
    const objEmpInp = document.getElementById("p7-objeto-empresas");

    domSel.addEventListener("change", e => {
        const val = e.target.value;
        if (val === "si") {
            p.empresas_domiciliadas_laguaira = true;
            p.empresas_domicilio_custom = "";
            domWrap.style.display = "none";
        } else if (val === "no") {
            p.empresas_domiciliadas_laguaira = false;
            p.empresas_domicilio_custom = "";
            domWrap.style.display = "none";
        } else {
            domWrap.style.display = "block";
            p.empresas_domicilio_custom = domInp.value || "domiciliadas fuera del Estado La Guaira";
        }
        alModificarDatos();
    });

    domInp.addEventListener("input", e => {
        p.empresas_domicilio_custom = e.target.value;
        alModificarDatos();
    });

    objEmpInp.addEventListener("input", e => {
        p.objeto_empresas = e.target.value;
        alModificarDatos();
    });

    const tabBtns = container.querySelectorAll(".btn-tab-recep");
    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            subEmpresaRecepcion = parseInt(btn.dataset.emp, 10);
            renderFormPaso7(container);
            actualizarVistaPrevia(7);
        });
    });

    const horaInputs = container.querySelectorAll(".p7-hora");
    horaInputs.forEach(inp => {
        inp.addEventListener("change", e => {
            const idx = parseInt(e.target.dataset.emp, 10);
            if (!fh.acta_recepcion_horas) fh.acta_recepcion_horas = ["09:05", "11:15", "12:40"];
            fh.acta_recepcion_horas[idx] = e.target.value;
            alModificarDatos();
        });
    });
}

// -----------------------------------------------------------------------------
// PASO 8: Análisis Cuantitativo de Precios y Recomendaciones
// -----------------------------------------------------------------------------
function renderFormPaso8(container) {
    const p = appState.proceso;
    const fh = p.fechas_horas;
    const adj = p.adjudicacion;
    const ppto = calcularTotalesPresupuestoBase();

    const totEmp1 = calcularTotalesEmpresa(0);
    const totEmp2 = calcularTotalesEmpresa(1);
    const totEmp3 = calcularTotalesEmpresa(2);
    const totalesObj = [totEmp1, totEmp2, totEmp3];

    const totales = [totEmp1.total, totEmp2.total, totEmp3.total];
    let menorTotal = Infinity;
    let indexMenor = 1;
    totales.forEach((t, idx) => {
        if (t > 0 && t < menorTotal) {
            menorTotal = t;
            indexMenor = idx;
        }
    });

    const ivaPorc = parseFloat(p.impuesto_iva_porcentaje) || 0;

    container.innerHTML = `
        <div class="form-section">
            <h4 class="form-section-title"><i class="fas fa-calendar-check"></i> Fecha del Informe de Análisis</h4>
            <div class="form-group col-6" style="padding-left: 0;">
                <label>Fecha de Elaboración</label>
                <input type="date" id="p8-fecha" class="form-control" value="${fh.analisis_fecha || ''}">
            </div>
        </div>

        <div class="form-section">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; flex-wrap: wrap; gap: 10px;">
                <h4 class="form-section-title" style="margin: 0;"><i class="fas fa-percent"></i> Tratamiento de Impuesto (I.V.A.) en el Análisis</h4>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <label for="p8-iva-porc" style="margin: 0; font-weight: 600; font-size: 0.85rem;">Aplicar I.V.A.:</label>
                    <select id="p8-iva-porc" class="form-control" style="width: auto; font-weight: bold; font-size: 0.85rem; padding: 4px 10px;">
                        <option value="0" ${ivaPorc == 0 ? 'selected' : ''}>0% - Exento (Cesta Básica / Víveres)</option>
                        <option value="16" ${ivaPorc == 16 ? 'selected' : ''}>16% - Con I.V.A. (Alícuota General)</option>
                    </select>
                </div>
            </div>
            <div style="font-size: 0.8rem; color: #475569; background: #f8fafc; padding: 8px 12px; border-radius: 6px; border: 1px solid #e2e8f0; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
                <div>
                    <i class="fas fa-info-circle text-primary"></i> 
                    ${ivaPorc > 0 ? 
                        `Las ofertas y el análisis económico se calculan <strong>con el 16% de I.V.A.</strong> (heredado del Paso 3 o modificado aquí).` : 
                        `Las ofertas y el análisis económico se calculan <strong>EXENTAS de I.V.A. (0%)</strong> (heredado del Paso 3 o modificado aquí).`}
                </div>
                <div>
                    <span class="badge" style="${ivaPorc > 0 ? 'background: #dbeafe; color: #1e40af;' : 'background: #f1f5f9; color: #475569; border: 1px solid #cbd5e1;'}">
                        <i class="fas ${ivaPorc > 0 ? 'fa-check-circle' : 'fa-ban'}"></i> ${ivaPorc > 0 ? '16% I.V.A. Aplicado' : '0% Exento de I.V.A.'}
                    </span>
                </div>
            </div>
        </div>

        <div class="form-section">
            <h4 class="form-section-title"><i class="fas fa-balance-scale"></i> Matriz Comparativa Económica</h4>
            
            <div style="overflow-x: auto;">
                <table class="table-compact" style="width: 100%; font-size: 0.82rem; margin-bottom: 14px;">
                    <thead>
                        <tr style="background: #f1f5f9; text-align: center;">
                            <th style="text-align: left;">Participante / Base</th>
                            <th>Subtotal Neto (Bs.)</th>
                            <th>I.V.A. (${ivaPorc}%)</th>
                            <th>Total Ofertado (Bs.)</th>
                            <th>Diferencia vs Base</th>
                            <th>Estatus</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="background: #fffbeb;">
                            <td style="font-weight: bold; color: #b45309;"><i class="fas fa-landmark"></i> Presupuesto Base Oficial</td>
                            <td style="text-align: right; font-family: monospace;">Bs. ${ppto.subtotal.toLocaleString('es-VE', {minimumFractionDigits: 2})}</td>
                            <td style="text-align: right; font-family: monospace; color: #64748b;">${ppto.iva > 0 ? 'Bs. ' + ppto.iva.toLocaleString('es-VE', {minimumFractionDigits: 2}) : '0,00'}</td>
                            <td style="text-align: right; font-family: monospace; font-weight: bold; color: #b45309;">Bs. ${ppto.total.toLocaleString('es-VE', {minimumFractionDigits: 2})}</td>
                            <td style="text-align: center; color: #64748b;">Referencia (0.00%)</td>
                            <td style="text-align: center;"><span class="badge" style="background: #fde68a; color: #92400e;">Techo Estimado</span></td>
                        </tr>
                        ${p.empresas.map((emp, idx) => {
                            const empTot = totalesObj[idx];
                            const tot = empTot.total;
                            const diffMonto = tot - ppto.total;
                            const diffPorc = ppto.total > 0 ? ((diffMonto / ppto.total) * 100).toFixed(2) : '0.00';
                            const esMenor = (idx === indexMenor);

                            return `
                                <tr style="${esMenor ? 'background: #f0fdf4;' : ''}">
                                    <td>
                                        <strong>${idx + 1}. ${emp.nombre}</strong><br>
                                        <small style="color: #64748b;">RIF: ${emp.rif}</small>
                                    </td>
                                    <td style="text-align: right; font-family: monospace;">
                                        Bs. ${empTot.subtotal.toLocaleString('es-VE', {minimumFractionDigits: 2})}
                                    </td>
                                    <td style="text-align: right; font-family: monospace; color: #64748b;">
                                        ${empTot.iva > 0 ? 'Bs. ' + empTot.iva.toLocaleString('es-VE', {minimumFractionDigits: 2}) : '0,00'}
                                    </td>
                                    <td style="text-align: right; font-family: monospace; font-weight: bold; ${esMenor ? 'color: #15803d;' : ''}">
                                        Bs. ${tot.toLocaleString('es-VE', {minimumFractionDigits: 2})}
                                    </td>
                                    <td style="text-align: center; font-family: monospace; ${diffMonto <= 0 ? 'color: #15803d;' : 'color: #b91c1c;'}">
                                        ${diffMonto > 0 ? '+' : ''}${diffPorc}%
                                    </td>
                                    <td style="text-align: center;">
                                        ${esMenor ? 
                                            '<span class="badge" style="background: #bbf7d0; color: #166534;"><i class="fas fa-check"></i> Oferta Más Baja</span>' : 
                                            '<span class="badge" style="background: #e2e8f0; color: #475569;">Ofertada</span>'}
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <div class="form-section">
            <h4 class="form-section-title"><i class="fas fa-gavel"></i> Dictamen y Adjudicación Recomendada</h4>
            
            <div class="form-group">
                <label>Empresa Adjudicada</label>
                <select id="p8-adjudicada" class="form-control font-bold">
                    ${p.empresas.map(emp => `
                        <option value="${emp.id}" ${adj.empresa_seleccionada_id === emp.id ? 'selected' : ''}>
                            ${emp.nombre} (RIF: ${emp.rif})
                        </option>
                    `).join('')}
                </select>
            </div>
        </div>
    `;

    document.getElementById("p8-fecha").addEventListener("change", e => {
        fh.analisis_fecha = e.target.value;
        alModificarDatos();
    });

    document.getElementById("p8-iva-porc").addEventListener("change", e => {
        p.impuesto_iva_porcentaje = parseFloat(e.target.value) || 0;
        renderFormPaso8(container);
        alModificarDatos();
    });

    document.getElementById("p8-adjudicada").addEventListener("change", e => {
        adj.empresa_seleccionada_id = parseInt(e.target.value, 10);
        adj.es_decision_manual = true;
        alModificarDatos();
    });
}

// -----------------------------------------------------------------------------
// PASO 9: Notificación de Adjudicación
// -----------------------------------------------------------------------------
function renderFormPaso9(container) {
    const p = appState.proceso;
    const fh = p.fechas_horas;
    const adjInfo = obtenerEmpresaAdjudicada();

    container.innerHTML = `
        <div class="form-section">
            <h4 class="form-section-title"><i class="fas fa-calendar-day"></i> Datos de la Notificación Oficial</h4>
            
            <div class="form-row">
                <div class="form-group col-6">
                    <label>Fecha de Notificación</label>
                    <input type="date" id="p9-fecha" class="form-control" value="${fh.notificacion_fecha || ''}">
                </div>
                <div class="form-group col-6">
                    <label>Empresa Beneficiaria</label>
                    <input type="text" class="form-control font-bold" value="${adjInfo.empresa.nombre}" readonly style="background: #f8fafc;">
                </div>
            </div>

            <div class="alert alert-info">
                <i class="fas fa-info-circle"></i>
                <div>
                    Se notifica formalmente a <strong>${adjInfo.empresa.nombre}</strong> (RIF: ${adjInfo.empresa.rif}) de la adjudicación del contrato por un monto total de <strong>Bs. ${adjInfo.totales.total.toLocaleString('es-VE', {minimumFractionDigits: 2})}</strong> para dar inicio a la emisión de la respectiva orden de compra.
                </div>
            </div>
        </div>
    `;

    document.getElementById("p9-fecha").addEventListener("change", e => {
        fh.notificacion_fecha = e.target.value;
        alModificarDatos();
    });
}

// -----------------------------------------------------------------------------
// PASO 10: Orden de Compra o Servicio
// -----------------------------------------------------------------------------
function renderFormPaso10(container) {
    const p = appState.proceso;
    const oc = p.orden_compra;
    const fh = p.fechas_horas;
    const adjInfo = obtenerEmpresaAdjudicada();
    const partidas = obtenerPartidasPresupuestarias();
    const tieneMultiples = partidas.length > 1;

    let imputacionHtml = "";
    if (tieneMultiples) {
        const empAdjudicadaIdx = p.empresas.findIndex(e => e.id === (p.adjudicacion.empresa_seleccionada_id || adjInfo.empresa.id));
        const mapaTotales = calcularTotalesPorPartida(empAdjudicadaIdx >= 0 ? empAdjudicadaIdx : 1);

        let filasImp = "";
        partidas.forEach((part) => {
            const des = desglosarCodigoPresupuestario(part.codigo || '');
            const totPart = (mapaTotales[part.id] && typeof mapaTotales[part.id].total === 'number')
                ? mapaTotales[part.id].total
                : (partidas.length === 1 ? adjInfo.totales.total : 0);

            filasImp += `
                <tr style="border-bottom: 1px solid #e2e8f0; font-size: 0.8rem;">
                    <td style="padding: 5px 8px; font-weight: bold; font-family: monospace; color: #1e3a8a;">${part.codigo}</td>
                    <td style="padding: 5px 8px;">${part.nombre}</td>
                    <td style="padding: 5px 8px; text-align: center; font-family: monospace;">${oc.sec_prog_act || '01-01-52'}</td>
                    <td style="padding: 5px 8px; text-align: center; font-family: monospace;">${des.par || '402'}</td>
                    <td style="padding: 5px 8px; text-align: center; font-family: monospace;">${des.gen || '01'}</td>
                    <td style="padding: 5px 8px; text-align: center; font-family: monospace;">${des.esp || '01'}</td>
                    <td style="padding: 5px 8px; text-align: center; font-family: monospace;">${des.sub_esp || '00'}</td>
                    <td style="padding: 5px 8px; text-align: right; font-family: monospace; font-weight: bold;">Bs. ${totPart.toLocaleString('es-VE', {minimumFractionDigits: 2})}</td>
                </tr>
            `;
        });

        imputacionHtml = `
            <div class="form-row" style="margin-bottom: 8px;">
                <div class="form-group col-4">
                    <label>Sec. Prog. Act. (Común)</label>
                    <input type="text" id="p10-sec-prog" class="form-control font-mono" value="${oc.sec_prog_act || ''}" placeholder="01-01-52">
                </div>
                <div class="col-8" style="display: flex; align-items: center; font-size: 0.8rem; color: #64748b;">
                    <span><i class="fas fa-info-circle"></i> Se detectaron <strong>${partidas.length} códigos presupuestarios</strong> en este proyecto. Cada uno se imputará en la orden de compra con su respectivo desglose ONAPRE. Si requiere redistribuir productos entre partidas, puede regresar al <a href="javascript:void(0)" onclick="cargarPaso(3)" style="color: #2563eb; font-weight: bold; text-decoration: underline;">Paso 3 (Presupuesto Base)</a>.</span>
                </div>
            </div>
            <div style="overflow-x: auto; margin-top: 6px;">
                <table style="width: 100%; border-collapse: collapse; font-size: 0.78rem;">
                    <thead>
                        <tr style="background: #f1f5f9; text-align: center; border-bottom: 2px solid #cbd5e1;">
                            <th style="padding: 5px 8px; text-align: left;">Código</th>
                            <th style="padding: 5px 8px; text-align: left;">Denominación</th>
                            <th style="padding: 5px 8px;">Sec-Prog-Act</th>
                            <th style="padding: 5px 8px;">Par</th>
                            <th style="padding: 5px 8px;">Gen</th>
                            <th style="padding: 5px 8px;">Esp</th>
                            <th style="padding: 5px 8px;">Sub-Esp</th>
                            <th style="padding: 5px 8px; text-align: right;">Total Imputado</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${filasImp}
                    </tbody>
                </table>
            </div>
        `;
    } else {
        imputacionHtml = `
            <div class="form-row">
                <div class="form-group col-4">
                    <label>Sec. Prog. Act.</label>
                    <input type="text" id="p10-sec-prog" class="form-control font-mono" value="${oc.sec_prog_act || ''}" placeholder="01-01-52">
                </div>
                <div class="form-group col-2">
                    <label>Partida (Par)</label>
                    <input type="text" id="p10-par" class="form-control font-mono" value="${oc.par || ''}" placeholder="402">
                </div>
                <div class="form-group col-2">
                    <label>Gen</label>
                    <input type="text" id="p10-gen" class="form-control font-mono" value="${oc.gen || ''}" placeholder="01">
                </div>
                <div class="form-group col-2">
                    <label>Esp</label>
                    <input type="text" id="p10-esp" class="form-control font-mono" value="${oc.esp || ''}" placeholder="01">
                </div>
                <div class="form-group col-2">
                    <label>Sub-Esp</label>
                    <input type="text" id="p10-subesp" class="form-control font-mono" value="${oc.sub_esp || ''}" placeholder="00">
                </div>
            </div>
        `;
    }

    container.innerHTML = `
        <div class="form-section">
            <h4 class="form-section-title"><i class="fas fa-receipt"></i> Identificación de la Orden</h4>
            
            <div class="form-row">
                <div class="form-group col-4">
                    <label>Número de Orden</label>
                    <input type="text" id="p10-num-orden" class="form-control font-bold" value="${oc.numero_orden || ''}" placeholder="Ej: OC-004">
                </div>
                <div class="form-group col-4">
                    <label>Tipo de Orden</label>
                    <select id="p10-tipo" class="form-control">
                        <option value="COMPRAS" ${oc.tipo === 'COMPRAS' ? 'selected' : ''}>COMPRAS</option>
                        <option value="SERVICIO" ${oc.tipo === 'SERVICIO' ? 'selected' : ''}>SERVICIO</option>
                    </select>
                </div>
                <div class="form-group col-4">
                    <label>Fecha de la Orden</label>
                    <input type="date" id="p10-fecha" class="form-control" value="${fh.orden_compra_fecha || ''}">
                </div>
            </div>

            <div class="form-group">
                <label>Proveedor Adjudicado</label>
                <input type="text" class="form-control font-bold" value="${adjInfo.empresa.nombre} (${adjInfo.empresa.rif})" readonly style="background: #f8fafc;">
            </div>
        </div>

        <div class="form-section">
            <h4 class="form-section-title"><i class="fas fa-file-invoice-dollar"></i> Imputación Presupuestaria de la Orden</h4>
            ${imputacionHtml}
        </div>

        <div class="form-section">
            <h4 class="form-section-title"><i class="fas fa-handshake"></i> Condiciones Comerciales y de Entrega</h4>
            
            <div class="form-row">
                <div class="form-group col-6">
                    <label>Forma de Pago</label>
                    <input type="text" id="p10-pago" class="form-control" value="${oc.forma_pago || ''}" placeholder="ABONO EN CUENTA">
                </div>
                <div class="form-group col-6">
                    <label>Tiempo de Entrega</label>
                    <input type="text" id="p10-tiempo" class="form-control" value="${oc.tiempo_entrega || ''}" placeholder="INMEDIATA">
                </div>
            </div>

            <div class="form-row">
                <div class="form-group col-6">
                    <label>Condiciones de Entrega</label>
                    <input type="text" id="p10-condiciones" class="form-control" value="${oc.condiciones_entrega || ''}" placeholder="A CONVENIR">
                </div>
                <div class="form-group col-6">
                    <label>Validez de la Oferta</label>
                    <input type="text" id="p10-validez" class="form-control" value="${oc.validez_oferta || ''}" placeholder="MÍNIMO TRES (03) DÍAS HÁBILES">
                </div>
            </div>

            <div class="form-group">
                <label>Lugar de Entrega</label>
                <textarea id="p10-lugar" class="form-control" rows="2">${oc.lugar_entrega || ''}</textarea>
            </div>
        </div>

        <div class="form-section" style="background: linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%); border: 2px solid #86efac; border-radius: 8px; padding: 22px 20px; text-align: center; margin-top: 15px;">
            <div style="font-size: 2.2rem; color: #16a34a; margin-bottom: 8px;">
                <i class="fas fa-file-archive"></i>
            </div>
            <h4 style="color: #166534; margin: 0 0 6px 0; font-size: 1.15rem; font-weight: 700;">
                Expediente Completo de la Licitación
            </h4>
            <p style="margin: 0 auto 16px auto; font-size: 0.88rem; color: #475569; max-width: 520px; line-height: 1.45;">
                Todos los documentos oficiales (los 10 pasos en formato <strong>PDF oficial</strong> y las actas legales en formato <strong>Word .docx</strong>) se obtienen exclusivamente empaquetados en este archivo comprimido <strong>.ZIP</strong>.
            </p>
            <button type="button" id="btn-p10-descargar-zip" class="btn btn-success" style="padding: 10px 26px; font-size: 0.95rem; font-weight: bold; border-radius: 6px; box-shadow: 0 4px 6px -1px rgba(22, 101, 52, 0.25); display: inline-flex; align-items: center; gap: 8px; cursor: pointer;">
                <i class="fas fa-download"></i>
                <span>Descargar Expediente Completo (.ZIP)</span>
            </button>
        </div>
    `;

    document.getElementById("p10-num-orden").addEventListener("input", e => { oc.numero_orden = e.target.value; alModificarDatos(); });
    document.getElementById("p10-tipo").addEventListener("change", e => { oc.tipo = e.target.value; alModificarDatos(); });
    document.getElementById("p10-fecha").addEventListener("change", e => { fh.orden_compra_fecha = e.target.value; alModificarDatos(); });
    const secProgEl = document.getElementById("p10-sec-prog");
    if (secProgEl) secProgEl.addEventListener("input", e => { oc.sec_prog_act = e.target.value; alModificarDatos(); });

    const parEl = document.getElementById("p10-par");
    if (parEl) parEl.addEventListener("input", e => { oc.par = e.target.value; alModificarDatos(); });
    const genEl = document.getElementById("p10-gen");
    if (genEl) genEl.addEventListener("input", e => { oc.gen = e.target.value; alModificarDatos(); });
    const espEl = document.getElementById("p10-esp");
    if (espEl) espEl.addEventListener("input", e => { oc.esp = e.target.value; alModificarDatos(); });
    const subespEl = document.getElementById("p10-subesp");
    if (subespEl) subespEl.addEventListener("input", e => { oc.sub_esp = e.target.value; alModificarDatos(); });

    document.getElementById("p10-pago").addEventListener("input", e => { oc.forma_pago = e.target.value; alModificarDatos(); });
    document.getElementById("p10-tiempo").addEventListener("input", e => { oc.tiempo_entrega = e.target.value; alModificarDatos(); });
    document.getElementById("p10-condiciones").addEventListener("input", e => { oc.condiciones_entrega = e.target.value; alModificarDatos(); });
    document.getElementById("p10-validez").addEventListener("input", e => { oc.validez_oferta = e.target.value; alModificarDatos(); });
    document.getElementById("p10-lugar").addEventListener("input", e => { oc.lugar_entrega = e.target.value; alModificarDatos(); });

    const btnP10Zip = document.getElementById("btn-p10-descargar-zip");
    if (btnP10Zip) {
        btnP10Zip.addEventListener("click", async () => {
            await ejecutarDescargaZipPaso10();
        });
    }
}

// =============================================================================
// MÓDULO DE GESTIÓN DE CASOS (Guardar y Cargar en la carpeta casos/)
// =============================================================================

function actualizarHeaderCasoActivo() {
    const el = document.getElementById("header-nombre-caso");
    if (!el) return;
    const activo = CasoManager.getCasoActivo();
    el.innerText = activo.nombre || "Caso Sin Guardar";
    el.title = `Caso Activo: ${activo.nombre} (Carpeta: casos/${activo.id || 'sin_guardar'}/)`;
}

function mostrarToast(mensaje, tipo = "success") {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = `toast-item toast-${tipo}`;
    
    let icon = "fa-check-circle";
    if (tipo === "error") icon = "fa-exclamation-circle";
    if (tipo === "warning") icon = "fa-exclamation-triangle";
    if (tipo === "info") icon = "fa-info-circle";

    toast.innerHTML = `<i class="fas ${icon}"></i> <span>${escapeHtml(mensaje)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(10px)";
        toast.style.transition = "all 0.3s ease";
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

function sugerirNombreCarpetaCaso() {
    const p = appState.proceso || {};
    const req = (p.numero_requisicion || '').trim().replace(/[^a-zA-Z0-9_-]/g, '_');
    const obj = (p.objeto || '').trim().substring(0, 35).replace(/[^a-zA-Z0-9_-]/g, '_');
    if (req && obj) return `REQ_${req}_${obj}`;
    if (req) return `REQ_${req}`;
    return `CASO_${new Date().toISOString().slice(0, 10).replace(/-/g, '')}_${Date.now().toString().slice(-4)}`;
}

function abrirModalGuardarCaso() {
    const modal = document.getElementById("modal-guardar-caso");
    if (!modal) return;

    const p = appState.proceso || {};
    const totals = calcularTotalesPresupuestoBase();
    const activo = CasoManager.getCasoActivo();

    const inputCarpeta = document.getElementById("input-guardar-carpeta");
    const previewCarpeta = document.getElementById("preview-nombre-carpeta");
    const alertaExistente = document.getElementById("guardar-alerta-existente");

    const sugerido = activo.id && activo.id !== "caso_referencia_007-2026" 
        ? activo.id 
        : sugerirNombreCarpetaCaso();

    inputCarpeta.value = sugerido;
    previewCarpeta.innerText = sugerido;
    if (alertaExistente) alertaExistente.style.display = "none";

    document.getElementById("resumen-guardar-req").innerText = p.numero_requisicion || "Sin Número";
    document.getElementById("resumen-guardar-fecha").innerText = p.fecha_requisicion || "N/A";
    document.getElementById("resumen-guardar-objeto").innerText = p.objeto || "Sin Objeto Especificado";
    document.getElementById("resumen-guardar-renglones").innerText = `${(p.renglones || []).length} renglones (${totals.cantExentos} exentos, ${totals.cantGravados} gravados)`;
    document.getElementById("resumen-guardar-monto").innerText = `Bs. ${totals.total.toLocaleString('es-VE', {minimumFractionDigits: 2})}`;

    modal.classList.add("active");
    inputCarpeta.focus();
}

function cerrarModalGuardarCaso() {
    const modal = document.getElementById("modal-guardar-caso");
    if (modal) modal.classList.remove("active");
}

function abrirModalCasos() {
    const modal = document.getElementById("modal-casos");
    if (!modal) return;
    modal.classList.add("active");
    cargarListaCasosModal();
}

function cerrarModalCasos() {
    const modal = document.getElementById("modal-casos");
    if (modal) modal.classList.remove("active");
}

async function cargarListaCasosModal(filtro = "") {
    const container = document.getElementById("lista-casos-container");
    if (!container) return;

    container.innerHTML = `
        <div style="text-align: center; padding: 24px; color: #64748b;">
            <i class="fas fa-spinner fa-spin fa-2x"></i>
            <p style="margin-top: 8px; font-size: 0.85rem;">Consultando casos en el servidor...</p>
        </div>
    `;

    try {
        const casos = await CasoManager.listar();
        const activo = CasoManager.getCasoActivo();

        const filtroNorm = filtro.trim().toLowerCase();
        const filtrados = casos.filter(c => {
            if (!filtroNorm) return true;
            const req = (c.numero_requisicion || "").toLowerCase();
            const obj = (c.objeto || "").toLowerCase();
            const id = (c.id || "").toLowerCase();
            return req.includes(filtroNorm) || obj.includes(filtroNorm) || id.includes(filtroNorm);
        });

        if (filtrados.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 32px 10px; color: #94a3b8;">
                    <i class="fas fa-folder-open fa-3x" style="opacity: 0.4; margin-bottom: 8px; display: block;"></i>
                    <p style="font-size: 0.9rem; margin-bottom: 4px;">No se encontraron casos ${filtroNorm ? 'que coincidan con la búsqueda' : 'guardados en la carpeta casos/'}.</p>
                    <small>Utilice el botón <strong>"Guardar Caso"</strong> en la cabecera para archivar la licitación actual.</small>
                </div>
            `;
            return;
        }

        let html = "";
        filtrados.forEach(c => {
            const esActivo = (c.id === activo.id);
            const totalBs = parseFloat(c.monto_total) || 0;
            const tieneExentos = (c.cant_exentos > 0);
            const tieneGravados = (c.cant_gravados > 0);
            let tipoIvaBadge = '<span class="badge" style="background: #dcfce7; color: #166534; font-size: 0.7rem;"><i class="fas fa-shield-alt"></i> Exento</span>';
            if (tieneExentos && tieneGravados) {
                tipoIvaBadge = '<span class="badge" style="background: #fef3c7; color: #92400e; font-size: 0.7rem;"><i class="fas fa-adjust"></i> Mixto</span>';
            } else if (!tieneExentos && tieneGravados) {
                tipoIvaBadge = '<span class="badge" style="background: #eff6ff; color: #1e40af; font-size: 0.7rem;"><i class="fas fa-tag"></i> Gravado</span>';
            }

            html += `
                <div class="caso-card ${esActivo ? 'caso-card-activo' : ''}" data-id="${escapeHtml(c.id)}">
                    <div class="caso-card-info">
                        <div class="caso-card-title">
                            <span><i class="fas fa-file-invoice"></i> Requisición N° <strong>${escapeHtml(c.numero_requisicion || 'S/N')}</strong></span>
                            ${esActivo ? '<span class="badge" style="background: #10b981; color: #fff; font-size: 0.68rem; padding: 2px 6px;">ABIERTO</span>' : ''}
                            ${tipoIvaBadge}
                        </div>
                        <div class="caso-card-obj" title="${escapeHtml(c.objeto)}">
                            "${escapeHtml(c.objeto)}"
                        </div>
                        <div class="caso-card-meta">
                            <span><i class="fas fa-boxes"></i> <strong>${c.renglones_count || 0}</strong> renglón(es)</span>
                            <span><i class="fas fa-coins"></i> Total: <strong>Bs. ${totalBs.toLocaleString('es-VE', {minimumFractionDigits: 2})}</strong></span>
                            ${c.empresa_ganadora ? `<span><i class="fas fa-trophy text-warning"></i> ${escapeHtml(c.empresa_ganadora)}</span>` : ''}
                            <span><i class="fas fa-clock"></i> ${c.fecha_guardado || ''}</span>
                            <span><i class="fas fa-folder"></i> <code>casos/${escapeHtml(c.id)}/</code></span>
                        </div>
                    </div>
                    <div class="caso-card-actions">
                        <button type="button" class="btn btn-sm btn-primary btn-cargar-este-caso" data-id="${escapeHtml(c.id)}" title="Cargar este caso en el editor">
                            <i class="fas fa-folder-open"></i> <span>Cargar</span>
                        </button>
                        <button type="button" class="btn btn-sm btn-outline btn-descargar-json-caso" data-id="${escapeHtml(c.id)}" title="Descargar archivo caso.json de respaldo" style="color: #475569; border-color: #cbd5e1; padding: 4px 8px;">
                            <i class="fas fa-download"></i>
                        </button>
                        ${c.id !== 'caso_referencia_007-2026' ? `
                            <button type="button" class="btn btn-sm btn-outline btn-eliminar-caso" data-id="${escapeHtml(c.id)}" title="Eliminar este caso" style="color: #ef4444; border-color: #fca5a5; padding: 4px 8px;">
                                <i class="fas fa-trash-alt"></i>
                            </button>
                        ` : ''}
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;

        // Listeners para los botones de las tarjetas
        container.querySelectorAll(".btn-cargar-este-caso").forEach(btn => {
            btn.addEventListener("click", async () => {
                const id = btn.dataset.id;
                try {
                    await CasoManager.cargar(id);
                    actualizarHeaderCasoActivo();
                    cargarPaso(currentStep);
                    cerrarModalCasos();
                    mostrarToast(`Caso '${id}' cargado exitosamente`);
                } catch (err) {
                    alert(`Error al cargar el caso: ${err.message}`);
                }
            });
        });

        container.querySelectorAll(".btn-descargar-json-caso").forEach(btn => {
            btn.addEventListener("click", () => {
                const id = btn.dataset.id;
                CasoManager.exportarArchivoJson(id);
            });
        });

        container.querySelectorAll(".btn-eliminar-caso").forEach(btn => {
            btn.addEventListener("click", async () => {
                const id = btn.dataset.id;
                if (confirm(`¿Está seguro de eliminar el caso '${id}' de la caché local del navegador?`)) {
                    try {
                        await CasoManager.eliminar(id);
                        mostrarToast(`Caso '${id}' eliminado`, "warning");
                        cargarListaCasosModal(document.getElementById("input-buscar-caso").value);
                    } catch (err) {
                        alert(`Error al eliminar caso: ${err.message}`);
                    }
                }
            });
        });

    } catch (err) {
        container.innerHTML = `
            <div style="text-align: center; padding: 20px; color: #ef4444;">
                <i class="fas fa-exclamation-triangle fa-2x"></i>
                <p style="margin-top: 6px; font-size: 0.85rem;">Error al listar casos: ${err.message}</p>
            </div>
        `;
    }
}

function inicializarGestionCasos() {
    actualizarHeaderCasoActivo();

    // Botón Guardar Caso (Header)
    const btnGuardar = document.getElementById("btn-guardar-caso");
    if (btnGuardar) {
        btnGuardar.addEventListener("click", abrirModalGuardarCaso);
    }

    // Botón Casos Guardados (Header)
    const btnAbrir = document.getElementById("btn-abrir-casos");
    if (btnAbrir) {
        btnAbrir.addEventListener("click", abrirModalCasos);
    }

    // Modal Guardar
    const btnCerrarGuardar = document.getElementById("btn-cerrar-modal-guardar");
    if (btnCerrarGuardar) btnCerrarGuardar.addEventListener("click", cerrarModalGuardarCaso);

    const btnCancelarGuardar = document.getElementById("btn-cancelar-guardar");
    if (btnCancelarGuardar) btnCancelarGuardar.addEventListener("click", cerrarModalGuardarCaso);

    const inputCarpeta = document.getElementById("input-guardar-carpeta");
    const previewCarpeta = document.getElementById("preview-nombre-carpeta");
    if (inputCarpeta && previewCarpeta) {
        inputCarpeta.addEventListener("input", () => {
            const clean = inputCarpeta.value.replace(/[^a-zA-Z0-9_-]/g, '_');
            previewCarpeta.innerText = clean || '...';
        });
    }

    const btnConfirmarGuardar = document.getElementById("btn-confirmar-guardar");
    if (btnConfirmarGuardar) {
        btnConfirmarGuardar.addEventListener("click", async () => {
            const id = (inputCarpeta.value || '').trim();
            if (!id) {
                alert("Por favor indique un nombre para la carpeta del caso.");
                return;
            }
            btnConfirmarGuardar.disabled = true;
            btnConfirmarGuardar.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Guardando...`;

            try {
                const res = await CasoManager.guardar(id);
                cerrarModalGuardarCaso();
                actualizarHeaderCasoActivo();
                mostrarToast(`Caso '${res.id}' guardado exitosamente en carpeta casos/${res.id}/`);
            } catch (err) {
                alert(`Error al guardar caso: ${err.message}`);
            } finally {
                btnConfirmarGuardar.disabled = false;
                btnConfirmarGuardar.innerHTML = `<i class="fas fa-save"></i> Guardar en Carpeta casos/`;
            }
        });
    }

    // Modal Casos Guardados
    const btnCerrarCasos = document.getElementById("btn-cerrar-modal-casos");
    if (btnCerrarCasos) btnCerrarCasos.addEventListener("click", cerrarModalCasos);

    const btnCerrarCasosFooter = document.getElementById("btn-cerrar-casos-footer");
    if (btnCerrarCasosFooter) btnCerrarCasosFooter.addEventListener("click", cerrarModalCasos);

    const inputBuscar = document.getElementById("input-buscar-caso");
    if (inputBuscar) {
        inputBuscar.addEventListener("input", () => {
            cargarListaCasosModal(inputBuscar.value);
        });
    }

    const btnRefrescar = document.getElementById("btn-refrescar-casos");
    if (btnRefrescar) {
        btnRefrescar.addEventListener("click", () => {
            cargarListaCasosModal(inputBuscar ? inputBuscar.value : '');
            mostrarToast("Lista de casos actualizada", "info");
        });
    }

    // Importar JSON
    const btnTriggerImportar = document.getElementById("btn-trigger-importar");
    const inputImportar = document.getElementById("input-importar-caso");
    if (btnTriggerImportar && inputImportar) {
        btnTriggerImportar.addEventListener("click", () => inputImportar.click());
        inputImportar.addEventListener("change", async (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = async (ev) => {
                try {
                    const res = await CasoManager.importarDesdeJson(ev.target.result, file.name);
                    actualizarHeaderCasoActivo();
                    cargarPaso(currentStep);
                    cerrarModalCasos();
                    mostrarToast(`Caso importado exitosamente desde '${file.name}'`);
                } catch (err) {
                    alert(`Error al importar caso: ${err.message}`);
                }
                inputImportar.value = "";
            };
            reader.readAsText(file, "UTF-8");
        });
    }
}
