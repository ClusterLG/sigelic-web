/**
 * SIGELIC v2.0 - Motor Unificado de Exportación
 * Soporta Formatos Nativos Oficiales:
 * - Excel (.xlsx) para planillas financieras y tabulares [Modelo GENERICO 2.xls]
 * - Word (.docx) nativo con encabezados y pies de página reales [Modelo GENERICO 1.docx]
 * - Descarga de libros consolidados y paquete completo .ZIP
 */

const Exporter = {
    // Determina si un paso de la cadena corresponde a Excel o a Word
    esPasoExcel(stepNum) {
        const n = parseInt(stepNum, 10);
        return [1, 3, 6, 8, 10].includes(n);
    },

    // Obtener metadatos del formato del paso
    getMetadatosPaso(stepNum) {
        const esExcel = this.esPasoExcel(stepNum);
        if (esExcel) {
            return {
                tipo: 'EXCEL',
                extension: '.xlsx',
                mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                icon: 'fas fa-file-excel',
                badgeClass: 'badge-fmt-excel',
                color: '#107c41',
                nombreModelo: 'GENERICO 2.xls'
            };
        } else {
            return {
                tipo: 'WORD',
                extension: '.docx',
                mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                icon: 'fas fa-file-word',
                badgeClass: 'badge-fmt-word',
                color: '#185abd',
                nombreModelo: 'GENERICO 1.docx'
            };
        }
    },

    // Descargar el paso activo en su formato nativo correspondiente (.xlsx o .docx)
    async descargarPasoActivo(stepNum) {
        const n = parseInt(stepNum, 10);
        if (this.esPasoExcel(n)) {
            await this.descargarDocExcel(n);
        } else {
            await this.descargarDocWord(n);
        }
    },

    // Obtener el blob de un documento Excel (.xlsx) generado 100% en navegador
    async obtenerBlobDocExcel(stepNum) {
        const n = parseInt(stepNum, 10);
        if (typeof ExcelExporter !== 'undefined') {
            const wb = (isNaN(n) || stepNum === 'all' || n === 0)
                ? ExcelExporter.generarLibroConsolidado()
                : ExcelExporter.generarLibroPaso(n);
            const arrayBuf = ExcelExporter.obtenerArrayBuffer(wb);
            return new Blob([arrayBuf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
        }
        throw new Error("ExcelExporter no está disponible.");
    },

    // Descargar un documento individual en Excel (.xlsx con formato oficial preservado)
    async descargarDocExcel(stepNum, nombreArchivo = "") {
        const n = parseInt(stepNum, 10);
        const reqNum = (appState && appState.proceso && appState.proceso.numero_requisicion) ? appState.proceso.numero_requisicion : "007-2026";
        const ocNum = (appState && appState.proceso && appState.proceso.orden_compra && appState.proceso.orden_compra.numero_orden) ? appState.proceso.orden_compra.numero_orden : "OC-004";

        if (!nombreArchivo) {
            const nombres = {
                1: `01_Requisicion_Bienes_Servicios_${reqNum}.xlsx`,
                3: `03_Presupuesto_Base_Estimado_${reqNum}.xlsx`,
                6: `06_Solicitudes_Cotizacion_3Empresas_${reqNum}.xlsx`,
                8: `08_Analisis_Precios_Recomendacion_${reqNum}.xlsx`,
                10: `10_Orden_Compra_Servicio_${ocNum}.xlsx`
            };
            nombreArchivo = nombres[n] || `Documento_Paso_${n}_${reqNum}.xlsx`;
        }

        const blob = await this.obtenerBlobDocExcel(n);
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = nombreArchivo;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    },

    // Descargar el documento individual en formato PDF (1 hoja carta exacta)
    async descargarPdfPaso(stepNum) {
        const n = parseInt(stepNum, 10);
        const reqNum = (appState && appState.proceso && appState.proceso.numero_requisicion) ? appState.proceso.numero_requisicion : "007-2026";
        let html = "";
        let isLandscape = false;
        let esPaso6 = false;
        let esPaso7 = false;
        let nombre = `Paso_${n}_${reqNum}.pdf`;

        switch (n) {
            case 1:
                html = DocTemplates.doc1_Requisicion();
                nombre = `01_Requisicion_Bienes_Servicios_${reqNum}.pdf`;
                break;
            case 2:
                html = DocTemplates.doc2_Disponibilidad();
                nombre = `02_Certificado_Disponibilidad_Presupuestaria_${reqNum}.pdf`;
                break;
            case 3:
                html = DocTemplates.doc3_PresupuestoBase();
                nombre = `03_Presupuesto_Base_Estimado_${reqNum}.pdf`;
                break;
            case 4:
                html = DocTemplates.doc4_ActaSeleccion();
                nombre = `04_Acta_Seleccion_Participantes_${reqNum}.pdf`;
                break;
            case 5:
                html = DocTemplates.doc5_ActaInicio();
                nombre = `05_Acta_Inicio_Procedimiento_${reqNum}.pdf`;
                break;
            case 6:
                esPaso6 = true;
                nombre = `06_Solicitudes_Cotizacion_3Empresas_${reqNum}.pdf`;
                break;
            case 7:
                esPaso7 = true;
                nombre = `07_Actas_Recepcion_Ofertas_3Empresas_${reqNum}.pdf`;
                break;
            case 8:
                html = DocTemplates.doc8_AnalisisPrecios();
                isLandscape = true;
                nombre = `08_Analisis_Precios_Recomendacion_${reqNum}.pdf`;
                break;
            case 9:
                html = DocTemplates.doc9_NotificacionAdjudicacion();
                nombre = `09_Notificacion_Adjudicacion_${reqNum}.pdf`;
                break;
            case 10:
                html = DocTemplates.doc10_OrdenCompraServicio();
                nombre = `10_Orden_Compra_Servicio_${reqNum}.pdf`;
                break;
        }

        const blob = await this.generarPdfBlobDocumento(html, isLandscape, esPaso6, esPaso7);
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = nombre;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    },

    // Obtener el blob de una plantilla Word (.docx) oficial directamente (versión web estática)
    async obtenerBlobDocWord(stepNum) {
        const n = parseInt(stepNum, 10);
        const templateMap = {
            2: 'documentos/word/02_Certificado_Disponibilidad_Presupuestaria.docx',
            4: 'documentos/word/04_Acta_Seleccion_Participantes.docx',
            5: 'documentos/word/05_Acta_Inicio.docx',
            7: 'documentos/word/07_Actas_Recepcion_Ofertas_3Empresas.docx',
            9: 'documentos/word/09_Notificacion_Adjudicacion.docx',
            all: 'documentos/word/00_GENERICO_1_Expediente_Legal_Completo.docx',
            0: 'documentos/word/00_GENERICO_1_Expediente_Legal_Completo.docx'
        };

        const fallbackUrl = templateMap[stepNum] || templateMap[n] || templateMap['all'];
        const fbResp = await fetch(fallbackUrl);
        return await fbResp.blob();
    },

    // Descargar un documento individual en Word (.docx real)
    async descargarDocWord(stepNum, nombreArchivo = "") {
        const n = parseInt(stepNum, 10);
        const reqNum = (appState && appState.proceso && appState.proceso.numero_requisicion) ? appState.proceso.numero_requisicion : "007-2026";

        if (!nombreArchivo) {
            const nombres = {
                2: `02_Certificado_Disponibilidad_Presupuestaria_${reqNum}.docx`,
                4: `04_Acta_Seleccion_Participantes_${reqNum}.docx`,
                5: `05_Acta_Inicio_${reqNum}.docx`,
                7: `07_Actas_Recepcion_Ofertas_3Empresas_${reqNum}.docx`,
                9: `09_Notificacion_Adjudicacion_${reqNum}.docx`
            };
            nombreArchivo = nombres[n] || `Documento_Paso_${n}_${reqNum}.docx`;
        }

        const blob = await this.obtenerBlobDocWord(n);
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = nombreArchivo;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    },

    // Descargar el Expediente Completo de Actas Legales en Word (.docx) [Modelo GENERICO 1.docx]
    async descargarExpedienteLegalWord(nombreArchivo = "") {
        const reqNum = (appState && appState.proceso && appState.proceso.numero_requisicion) ? appState.proceso.numero_requisicion : "007-2026";
        if (!nombreArchivo) {
            nombreArchivo = `Expediente_Legal_Actas_Word_${reqNum}.docx`;
        }

        const blob = await this.obtenerBlobDocWord('all');
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = nombreArchivo;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    },

    // Descargar el Libro Completo Financiero en Excel (.xlsx) [Modelo GENERICO 2.xls]
    descargarExpedienteFinancieroExcel(nombreArchivo = "") {
        ExcelExporter.descargarLibroConsolidadoCompleto(nombreArchivo);
    },

    // Descargar todo el Expediente Completo en archivo .ZIP (con .xlsx y .docx nativos)
    async descargarExpedienteZip(onProgreso = null) {
        if (typeof JSZip === 'undefined') {
            alert('Error: La librería JSZip no se ha cargado en el sistema.');
            return;
        }

        const zip = new JSZip();
        const p = appState.proceso;
        const reqNum = p.numero_requisicion || "007-2026";
        const ocNum = p.orden_compra.numero_orden || "OC-004";
        const carpeta = zip.folder(`Expediente_Licitacion_${reqNum}`);

        const listaArchivos = [
            // 1. Requisición (Excel)
            { tipo: 'EXCEL', step: 1, nombre: `01_Requisicion_Bienes_Servicios_${reqNum}.xlsx` },
            // 2. Disponibilidad (Word .docx)
            { tipo: 'WORD', step: 2, nombre: `02_Certificado_Disponibilidad_Presupuestaria_${reqNum}.docx` },
            // 3. Presupuesto Base (Excel)
            { tipo: 'EXCEL', step: 3, nombre: `03_Presupuesto_Base_${reqNum}.xlsx` },
            // 4. Selección Participantes (Word .docx)
            { tipo: 'WORD', step: 4, nombre: `04_Acta_Seleccion_Participantes_${reqNum}.docx` },
            // 5. Acta de Inicio (Word .docx)
            { tipo: 'WORD', step: 5, nombre: `05_Acta_Inicio_${reqNum}.docx` },
            // 6. Solicitudes de Cotización (Excel con 3 empresas)
            { tipo: 'EXCEL', step: 6, nombre: `06_Solicitudes_Cotizaciones_3Empresas_${reqNum}.xlsx` },
            // 7. Actas de Recepción (Word .docx con las 3 actas)
            { tipo: 'WORD', step: 7, nombre: `07_Actas_Recepcion_Ofertas_3Empresas_${reqNum}.docx` },
            // 8. Análisis de Precios (Excel)
            { tipo: 'EXCEL', step: 8, nombre: `08_Analisis_Precios_Recomendaciones_${reqNum}.xlsx` },
            // 9. Notificación Adjudicación (Word .docx)
            { tipo: 'WORD', step: 9, nombre: `09_Notificacion_Adjudicacion_${reqNum}.docx` },
            // 10. Orden de Compra/Servicio (Excel)
            { tipo: 'EXCEL', step: 10, nombre: `10_Orden_Compra_o_Servicio_${ocNum}.xlsx` }
        ];

        const totalItems = listaArchivos.length + 2;

        for (let i = 0; i < listaArchivos.length; i++) {
            const item = listaArchivos[i];
            if (onProgreso) {
                onProgreso(i + 1, totalItems, `Generando ${item.nombre}...`);
            }

            if (item.tipo === 'EXCEL') {
                const wb = ExcelExporter.generarLibroPaso(item.step);
                const arrayBuf = ExcelExporter.obtenerArrayBuffer(wb);
                carpeta.file(item.nombre, arrayBuf, { binary: true });
            } else {
                const blob = await this.obtenerBlobDocWord(item.step);
                const arrayBuf = await blob.arrayBuffer();
                carpeta.file(item.nombre, arrayBuf, { binary: true });
            }
        }

        // Agregar los 2 Archivos Consolidados Oficiales (Modelos GENERICO 1 y GENERICO 2 completos)
        if (onProgreso) {
            onProgreso(listaArchivos.length + 1, totalItems, "Empaquetando Libro Excel Consolidado (GENERICO 2)...");
        }
        const wbConsolidado = ExcelExporter.generarLibroConsolidado();
        const arrayBufConsolidado = ExcelExporter.obtenerArrayBuffer(wbConsolidado);
        carpeta.file(`00_Expediente_Financiero_Consolidado_Excel_${reqNum}.xlsx`, arrayBufConsolidado, { binary: true });

        if (onProgreso) {
            onProgreso(listaArchivos.length + 2, totalItems, "Empaquetando Actas Legales Consolidadas en Word (GENERICO 1)...");
        }
        const blobWordConsolidado = await this.obtenerBlobDocWord('all');
        const arrayBufWordConsolidado = await blobWordConsolidado.arrayBuffer();
        carpeta.file(`00_Expediente_Legal_Actas_Consolidado_Word_${reqNum}.docx`, arrayBufWordConsolidado, { binary: true });

        if (onProgreso) {
            onProgreso(totalItems, totalItems, "Comprimiendo archivo ZIP final...");
        }

        const zipBlob = await zip.generateAsync({ type: 'blob' }, (metadata) => {
            if (onProgreso) {
                onProgreso(totalItems, totalItems, `Comprimiendo: ${metadata.percent.toFixed(0)}%`);
            }
        });

        const link = document.createElement('a');
        link.href = URL.createObjectURL(zipBlob);
        link.download = `Expediente_Licitacion_${reqNum}_Completo.zip`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);

        if (onProgreso) onProgreso(totalItems, totalItems, "Descarga completada");
    },

    // Genera un Blob de PDF con márgenes perfectos y sin ningún tipo de recorte
    // Anclado estrictamente a exactamente 1 hoja carta con pie de página anclado al fondo
    async generarPdfBlobDocumento(html, isLandscape = false, esPaso6 = false, esPaso7 = false) {
        if (typeof html2pdf === 'undefined') {
            throw new Error("La librería html2pdf no está cargada.");
        }

        const optBase = {
            margin: 0,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: {
                scale: 2,
                useCORS: true,
                logging: false,
                scrollX: 0,
                scrollY: 0
            },
            jsPDF: {
                unit: 'mm',
                format: 'letter',
                orientation: isLandscape ? 'landscape' : 'portrait'
            }
        };

        const estilizarContenedor1Hoja = (div, landscape) => {
            const isActaReducida = div.querySelector(".doc-acta-inicio, .doc-acta-recepcion, .doc-disponibilidad, .doc-acta-seleccion") || 
                                   div.classList.contains("sheet-acta-inicio") || 
                                   div.classList.contains("sheet-acta-recepcion") ||
                                   div.classList.contains("sheet-reducida");
            const padX = isActaReducida ? '30mm' : (landscape ? '10mm' : '15mm');
            const padY = isActaReducida ? '25mm' : (landscape ? '6mm' : '12mm');
            div.className = landscape ? "document-page landscape" : (isActaReducida ? "document-page portrait sheet-acta-reducida" : "document-page portrait");
            div.style.cssText = `
                width: ${landscape ? '279.4mm' : '215.9mm'};
                height: ${landscape ? '215.9mm' : '279.4mm'};
                max-height: ${landscape ? '215.9mm' : '279.4mm'};
                padding: ${padY} ${padX};
                box-sizing: border-box;
                display: flex;
                flex-direction: column;
                justify-content: flex-start;
                background: #ffffff;
                color: #000000;
                overflow: hidden;
                margin: 0;
                font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;
                font-size: 9pt;
                line-height: 1.35;
            `;
            const bodyElem = div.querySelector(".document-body");
            if (bodyElem) {
                bodyElem.style.cssText = `
                    display: flex !important;
                    flex-direction: column !important;
                    height: 100% !important;
                    min-height: 100% !important;
                    justify-content: flex-start !important;
                    box-sizing: border-box !important;
                `;
            }
            // Asegurar que los encabezados de tablas nunca se deformen al estirarse en html2canvas/PDF
            div.querySelectorAll("table thead tr, table thead th, table thead td").forEach(el => {
                el.style.height = "24px";
                el.style.maxHeight = "26px";
                el.style.lineHeight = "1.2";
                el.style.boxSizing = "border-box";
                el.style.verticalAlign = "middle";
            });
            const footerAnchor = div.querySelector(".doc-footer-anchor");
            if (footerAnchor) {
                if (!footerAnchor.classList.contains("doc-footer-compact")) {
                    footerAnchor.style.marginTop = "auto";
                }
                footerAnchor.style.width = "100%";
            }
        };

        if (esPaso6) {
            // Generar 3 páginas consolidadas en un único PDF (cada cotización es exactamente 1 hoja carta con footer al fondo)
            const div1 = document.createElement("div");
            div1.innerHTML = DocTemplates.doc6_SolicitudCotizacion(0);
            estilizarContenedor1Hoja(div1, false);
            document.body.appendChild(div1);
            await new Promise(r => setTimeout(r, 60));

            const worker = html2pdf().set(optBase).from(div1);
            const pdf = await worker.toPdf().get('pdf');
            document.body.removeChild(div1);

            for (let empIdx = 1; empIdx < 3; empIdx++) {
                const divEmp = document.createElement("div");
                divEmp.innerHTML = DocTemplates.doc6_SolicitudCotizacion(empIdx);
                estilizarContenedor1Hoja(divEmp, false);
                document.body.appendChild(divEmp);
                await new Promise(r => setTimeout(r, 60));

                const canvasEmp = await html2pdf().set(optBase).from(divEmp).toCanvas().get('canvas');
                pdf.addPage('letter', 'portrait');
                const imgData = canvasEmp.toDataURL('image/jpeg', 0.98);
                pdf.addImage(imgData, 'JPEG', 0, 0, 215.9, 279.4);
                document.body.removeChild(divEmp);
            }

            return pdf.output('blob');
        }

        if (esPaso7) {
            // Generar 3 páginas consolidadas en un único PDF (cada acta individual es exactamente 1 hoja carta con footer al fondo)
            const div1 = document.createElement("div");
            div1.innerHTML = DocTemplates.doc7_ActaRecepcionIndividual(0);
            estilizarContenedor1Hoja(div1, false);
            document.body.appendChild(div1);
            await new Promise(r => setTimeout(r, 60));

            const worker = html2pdf().set(optBase).from(div1);
            const pdf = await worker.toPdf().get('pdf');
            document.body.removeChild(div1);

            for (let empIdx = 1; empIdx < 3; empIdx++) {
                const divEmp = document.createElement("div");
                divEmp.innerHTML = DocTemplates.doc7_ActaRecepcionIndividual(empIdx);
                estilizarContenedor1Hoja(divEmp, false);
                document.body.appendChild(divEmp);
                await new Promise(r => setTimeout(r, 60));

                const canvasEmp = await html2pdf().set(optBase).from(divEmp).toCanvas().get('canvas');
                pdf.addPage('letter', 'portrait');
                const imgData = canvasEmp.toDataURL('image/jpeg', 0.98);
                pdf.addImage(imgData, 'JPEG', 0, 0, 215.9, 279.4);
                document.body.removeChild(divEmp);
            }

            return pdf.output('blob');
        }

        const div = document.createElement("div");
        div.innerHTML = html;
        estilizarContenedor1Hoja(div, isLandscape);
        document.body.appendChild(div);

        try {
            await new Promise(r => setTimeout(r, 60));
            const worker = html2pdf().set(optBase).from(div);
            return await worker.output('blob');
        } finally {
            if (div.parentNode) div.parentNode.removeChild(div);
        }
    },

    async convertirHtmlAPdfBlob(elementOrHtml, isLandscape = false) {
        return this.generarPdfBlobDocumento(elementOrHtml, isLandscape);
    },

    // Descargar el Expediente Completo en ZIP: 10 documentos en PDF y Actas Legales en Word (.docx)
    async descargarExpedienteTotalZip(onProgreso = null) {
        if (typeof JSZip === 'undefined') {
            alert('Error: La librería JSZip no se ha cargado en el sistema.');
            return;
        }

        const zip = new JSZip();
        const p = appState.proceso;
        const reqNum = (p && p.numero_requisicion) ? p.numero_requisicion : "007-2026";

        const carpetaPdfs = zip.folder(`01_Documentos_PDF`);
        const carpetaWord = zip.folder(`02_Actas_Legales_Word`);

        const docsPdf = [
            { paso: 1, nombre: `01_Requisicion_Bienes_Servicios_${reqNum}.pdf`, html: DocTemplates.doc1_Requisicion(), landscape: false, label: "Paso 1: Requisición PDF", esPaso6: false, esPaso7: false },
            { paso: 2, nombre: `02_Certificado_Disponibilidad_Presupuestaria_${reqNum}.pdf`, html: DocTemplates.doc2_Disponibilidad(), landscape: false, label: "Paso 2: Disponibilidad PDF", esPaso6: false, esPaso7: false },
            { paso: 3, nombre: `03_Presupuesto_Base_Estimado_${reqNum}.pdf`, html: DocTemplates.doc3_PresupuestoBase(), landscape: false, label: "Paso 3: Presupuesto Base PDF", esPaso6: false, esPaso7: false },
            { paso: 4, nombre: `04_Acta_Seleccion_Participantes_${reqNum}.pdf`, html: DocTemplates.doc4_ActaSeleccion(), landscape: false, label: "Paso 4: Selección de Participantes PDF", esPaso6: false, esPaso7: false },
            { paso: 5, nombre: `05_Acta_Inicio_Procedimiento_${reqNum}.pdf`, html: DocTemplates.doc5_ActaInicio(), landscape: false, label: "Paso 5: Acta de Inicio PDF", esPaso6: false, esPaso7: false },
            { paso: 6, nombre: `06_Solicitudes_Cotizacion_3Empresas_${reqNum}.pdf`, html: "", landscape: false, label: "Paso 6: Solicitudes de Cotización PDF", esPaso6: true, esPaso7: false },
            { paso: 7, nombre: `07_Actas_Recepcion_Ofertas_3Empresas_${reqNum}.pdf`, html: "", landscape: false, label: "Paso 7: Actas de Recepción PDF", esPaso6: false, esPaso7: true },
            { paso: 8, nombre: `08_Analisis_Precios_Recomendacion_${reqNum}.pdf`, html: DocTemplates.doc8_AnalisisPrecios(), landscape: true, label: "Paso 8: Análisis de Precios PDF", esPaso6: false, esPaso7: false },
            { paso: 9, nombre: `09_Notificacion_Adjudicacion_${reqNum}.pdf`, html: DocTemplates.doc9_NotificacionAdjudicacion(), landscape: false, label: "Paso 9: Notificación de Adjudicación PDF", esPaso6: false, esPaso7: false },
            { paso: 10, nombre: `10_Orden_Compra_Servicio_${reqNum}.pdf`, html: DocTemplates.doc10_OrdenCompraServicio(), landscape: false, label: "Paso 10: Orden de Compra/Servicio PDF", esPaso6: false, esPaso7: false }
        ];

        const docsWord = [
            { step: 2, nombre: `02_Certificado_Disponibilidad_Presupuestaria_${reqNum}.docx`, label: "Certificado de Disponibilidad (.docx)" },
            { step: 4, nombre: `04_Acta_Seleccion_Participantes_${reqNum}.docx`, label: "Acta de Selección de Participantes (.docx)" },
            { step: 5, nombre: `05_Acta_Inicio_Procedimiento_${reqNum}.docx`, label: "Acta de Inicio (.docx)" },
            { step: 7, nombre: `07_Actas_Recepcion_Ofertas_3Empresas_${reqNum}.docx`, label: "Actas de Recepción de Ofertas (.docx)" },
            { step: 9, nombre: `09_Notificacion_Adjudicacion_${reqNum}.docx`, label: "Notificación de Adjudicación (.docx)" },
            { step: 'all', nombre: `00_Expediente_Legal_Actas_Consolidado_Word_${reqNum}.docx`, label: "Expediente Legal Consolidado (.docx)" }
        ];

        const totalSteps = docsPdf.length + docsWord.length;
        let pasoActual = 0;

        // 1. Generar los 10 Documentos PDF Oficiales
        for (let i = 0; i < docsPdf.length; i++) {
            pasoActual++;
            const item = docsPdf[i];
            if (onProgreso) onProgreso(pasoActual, totalSteps, `Generando ${item.label}...`);
            const pdfBlob = await this.generarPdfBlobDocumento(item.html, item.landscape, item.esPaso6, item.esPaso7);
            carpetaPdfs.file(item.nombre, pdfBlob);
        }

        // 2. Generar las Actas Legales en Word (.docx)
        for (let i = 0; i < docsWord.length; i++) {
            pasoActual++;
            const item = docsWord[i];
            if (onProgreso) onProgreso(pasoActual, totalSteps, `Preparando ${item.label}...`);
            const blob = await this.obtenerBlobDocWord(item.step);
            const arrayBuf = await blob.arrayBuffer();
            carpetaWord.file(item.nombre, arrayBuf, { binary: true });
        }

        // 3. Comprimir y descargar el ZIP completo
        if (onProgreso) onProgreso(totalSteps, totalSteps, "Comprimiendo archivo ZIP (PDFs + Actas Word)...");
        const zipBlob = await zip.generateAsync({ type: 'blob' }, (metadata) => {
            if (onProgreso && metadata.percent) {
                onProgreso(totalSteps, totalSteps, `Comprimiendo: ${metadata.percent.toFixed(0)}%`);
            }
        });

        const link = document.createElement('a');
        link.href = URL.createObjectURL(zipBlob);
        link.download = `Expediente_Licitacion_${reqNum}_Completo.zip`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);

        if (onProgreso) onProgreso(totalSteps, totalSteps, "¡Expediente Completo (PDFs + Actas Word) descargado con éxito!");
    },

    // Genera y descarga un archivo .ZIP con todos los PDF del Paso 1 al 10 correctamente cargados
    async descargarExpedientePdfZip(onProgreso) {
        if (typeof JSZip === 'undefined') {
            throw new Error("La librería JSZip no está disponible.");
        }

        const zip = new JSZip();
        const p = appState.proceso;
        const reqNum = (p && p.numero_requisicion) ? p.numero_requisicion : "007-2026";
        const carpeta = zip.folder(`Expediente_Licitacion_${reqNum}_PDFs`);

        const docs = [
            { paso: 1, nombre: `01_Requisicion_Bienes_Servicios_${reqNum}.pdf`, html: DocTemplates.doc1_Requisicion(), landscape: false, label: "Paso 1: Requisición", esPaso6: false, esPaso7: false },
            { paso: 2, nombre: `02_Certificado_Disponibilidad_Presupuestaria_${reqNum}.pdf`, html: DocTemplates.doc2_Disponibilidad(), landscape: false, label: "Paso 2: Disponibilidad Presupuestaria", esPaso6: false, esPaso7: false },
            { paso: 3, nombre: `03_Presupuesto_Base_Estimado_${reqNum}.pdf`, html: DocTemplates.doc3_PresupuestoBase(), landscape: false, label: "Paso 3: Presupuesto Base", esPaso6: false, esPaso7: false },
            { paso: 4, nombre: `04_Acta_Seleccion_Participantes_${reqNum}.pdf`, html: DocTemplates.doc4_ActaSeleccion(), landscape: false, label: "Paso 4: Selección de Participantes", esPaso6: false, esPaso7: false },
            { paso: 5, nombre: `05_Acta_Inicio_Procedimiento_${reqNum}.pdf`, html: DocTemplates.doc5_ActaInicio(), landscape: false, label: "Paso 5: Acta de Inicio", esPaso6: false, esPaso7: false },
            { paso: 6, nombre: `06_Solicitudes_Cotizacion_3Empresas_${reqNum}.pdf`, html: "", landscape: false, label: "Paso 6: Solicitudes de Cotización (3 Empresas)", esPaso6: true, esPaso7: false },
            { paso: 7, nombre: `07_Actas_Recepcion_Ofertas_3Empresas_${reqNum}.pdf`, html: "", landscape: false, label: "Paso 7: Actas de Recepción (3 Empresas)", esPaso6: false, esPaso7: true },
            { paso: 8, nombre: `08_Analisis_Precios_Recomendacion_${reqNum}.pdf`, html: DocTemplates.doc8_AnalisisPrecios(), landscape: true, label: "Paso 8: Análisis de Precios", esPaso6: false, esPaso7: false },
            { paso: 9, nombre: `09_Notificacion_Adjudicacion_${reqNum}.pdf`, html: DocTemplates.doc9_NotificacionAdjudicacion(), landscape: false, label: "Paso 9: Notificación de Adjudicación", esPaso6: false, esPaso7: false },
            { paso: 10, nombre: `10_Orden_Compra_Servicio_${reqNum}.pdf`, html: DocTemplates.doc10_OrdenCompraServicio(), landscape: false, label: "Paso 10: Orden de Compra/Servicio", esPaso6: false, esPaso7: false }
        ];

        const totalItems = docs.length;

        for (let i = 0; i < totalItems; i++) {
            const item = docs[i];
            if (onProgreso) {
                onProgreso(i + 1, totalItems, `Generando ${item.label}...`);
            }

            const pdfBlob = await this.generarPdfBlobDocumento(item.html, item.landscape, item.esPaso6, item.esPaso7);
            carpeta.file(item.nombre, pdfBlob);
        }

        if (onProgreso) {
            onProgreso(totalItems, totalItems, "Empaquetando archivo ZIP con los 10 PDF...");
        }

        const zipBlob = await zip.generateAsync({ type: 'blob' }, (metadata) => {
            if (onProgreso && metadata.percent) {
                onProgreso(totalItems, totalItems, `Comprimiendo ZIP: ${metadata.percent.toFixed(0)}%`);
            }
        });

        const link = document.createElement('a');
        link.href = URL.createObjectURL(zipBlob);
        link.download = `Expediente_Licitacion_${reqNum}_PDFs_Paso1_al_10.zip`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);

        if (onProgreso) onProgreso(totalItems, totalItems, "¡Expediente PDF descargado con éxito!");
    },

    // Genera el código HTML completo estructurado para Microsoft Word (.doc) con márgenes y estilos oficiales
    generarHtmlWordDoc(htmlContent, isLandscape = false, titulo = "Documento Oficial") {
        return `<!DOCTYPE html>
<html xmlns:o='urn:schemas-microsoft-com:office:office' 
      xmlns:w='urn:schemas-microsoft-com:office:word' 
      xmlns='http://www.w3.org/TR/REC-html40'>
<head>
<meta charset='utf-8'>
<title>${titulo}</title>
<!--[if gte mso 9]>
<xml>
<w:WordDocument>
  <w:View>Print</w:View>
  <w:Zoom>100</w:Zoom>
  <w:DoNotOptimizeForBrowser/>
</w:WordDocument>
</xml>
<![endif]-->
<style>
@page {
    size: 215.9mm 279.4mm;
    margin: 20mm 15mm 20mm 15mm;
    mso-header-margin: 10mm;
    mso-footer-margin: 10mm;
}
@page SectionLandscape {
    size: 279.4mm 215.9mm;
    margin: 12mm 15mm 12mm 15mm;
    mso-page-orientation: landscape;
}
div.SectionLandscape {
    page: SectionLandscape;
}
body {
    font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;
    font-size: 9.5pt;
    line-height: 1.35;
    color: #000000;
    background: #ffffff;
}
table {
    border-collapse: collapse;
    width: 100%;
}
td, th {
    vertical-align: top;
    font-family: Arial, sans-serif;
}
</style>
</head>
<body>
${isLandscape ? '<div class="SectionLandscape">' + htmlContent + '</div>' : htmlContent}
</body>
</html>`;
    },

    // Genera y descarga un archivo .ZIP con todos los documentos del Paso 1 al 10 en formato Word (.doc)
    async descargarExpedienteDocZip(onProgreso) {
        if (typeof JSZip === 'undefined') {
            throw new Error("La librería JSZip no está disponible.");
        }

        const zip = new JSZip();
        const p = appState.proceso;
        const reqNum = (p && p.numero_requisicion) ? p.numero_requisicion : "007-2026";
        const carpeta = zip.folder(`Expediente_Licitacion_${reqNum}_Documentos_DOC`);

        const docs = [
            { paso: 1, nombre: `01_Requisicion_Bienes_Servicios_${reqNum}.doc`, html: DocTemplates.doc1_Requisicion(), landscape: false, label: "Paso 1: Requisición" },
            { paso: 2, nombre: `02_Certificado_Disponibilidad_Presupuestaria_${reqNum}.doc`, html: DocTemplates.doc2_Disponibilidad(), landscape: false, label: "Paso 2: Disponibilidad Presupuestaria" },
            { paso: 3, nombre: `03_Presupuesto_Base_Estimado_${reqNum}.doc`, html: DocTemplates.doc3_PresupuestoBase(), landscape: false, label: "Paso 3: Presupuesto Base" },
            { paso: 4, nombre: `04_Acta_Seleccion_Participantes_${reqNum}.doc`, html: DocTemplates.doc4_ActaSeleccion(), landscape: false, label: "Paso 4: Selección de Participantes" },
            { paso: 5, nombre: `05_Acta_Inicio_Procedimiento_${reqNum}.doc`, html: DocTemplates.doc5_ActaInicio(), landscape: false, label: "Paso 5: Acta de Inicio" },
            { 
                paso: 6, 
                nombre: `06_Solicitudes_Cotizacion_3Empresas_${reqNum}.doc`, 
                html: `
                    ${DocTemplates.doc6_SolicitudCotizacion(0)}
                    <br clear="all" style="page-break-before: always; mso-break-type: section-break;" />
                    ${DocTemplates.doc6_SolicitudCotizacion(1)}
                    <br clear="all" style="page-break-before: always; mso-break-type: section-break;" />
                    ${DocTemplates.doc6_SolicitudCotizacion(2)}
                `, 
                landscape: false, 
                label: "Paso 6: Solicitudes de Cotización (3 Empresas)" 
            },
            { 
                paso: 7, 
                nombre: `07_Actas_Recepcion_Ofertas_3Empresas_${reqNum}.doc`, 
                html: `
                    ${DocTemplates.doc7_ActaRecepcionIndividual(0)}
                    <br clear="all" style="page-break-before: always; mso-break-type: section-break;" />
                    ${DocTemplates.doc7_ActaRecepcionIndividual(1)}
                    <br clear="all" style="page-break-before: always; mso-break-type: section-break;" />
                    ${DocTemplates.doc7_ActaRecepcionIndividual(2)}
                `, 
                landscape: false, 
                label: "Paso 7: Actas de Recepción de Ofertas (3 Empresas)" 
            },
            { paso: 8, nombre: `08_Analisis_Precios_Recomendacion_${reqNum}.doc`, html: DocTemplates.doc8_AnalisisPrecios(), landscape: true, label: "Paso 8: Análisis de Precios" },
            { paso: 9, nombre: `09_Notificacion_Adjudicacion_${reqNum}.doc`, html: DocTemplates.doc9_NotificacionAdjudicacion(), landscape: false, label: "Paso 9: Notificación de Adjudicación" },
            { paso: 10, nombre: `10_Orden_Compra_Servicio_${reqNum}.doc`, html: DocTemplates.doc10_OrdenCompraServicio(), landscape: false, label: "Paso 10: Orden de Compra/Servicio" }
        ];

        const totalItems = docs.length;

        for (let i = 0; i < totalItems; i++) {
            const item = docs[i];
            if (onProgreso) {
                onProgreso(i + 1, totalItems, `Generando ${item.label}...`);
            }

            const docContent = this.generarHtmlWordDoc(item.html, item.landscape, item.label);
            const blobContent = '\ufeff' + docContent;
            carpeta.file(item.nombre, blobContent);
            await new Promise(r => setTimeout(r, 40));
        }

        if (onProgreso) {
            onProgreso(totalItems, totalItems, "Empaquetando archivo ZIP con los 10 documentos en Word (.doc)...");
        }

        const zipBlob = await zip.generateAsync({ type: 'blob' }, (metadata) => {
            if (onProgreso && metadata.percent) {
                onProgreso(totalItems, totalItems, `Comprimiendo ZIP: ${metadata.percent.toFixed(0)}%`);
            }
        });

        const link = document.createElement('a');
        link.href = URL.createObjectURL(zipBlob);
        link.download = `Expediente_Licitacion_${reqNum}_DOCs_Paso1_al_10.zip`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);

        if (onProgreso) onProgreso(totalItems, totalItems, "¡Expediente Word (.doc) descargado con éxito!");
    }
};

const DocExporter = Exporter;

function descargarDocPaso(num) {
    return Exporter.descargarPasoActivo(num);
}

function descargarTodosZip(onProgreso) {
    return Exporter.descargarExpedienteZip(onProgreso);
}
