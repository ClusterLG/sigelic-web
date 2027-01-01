/**
 * SIGELIC - Plantillas Oficiales de Documentos (HTML / Word / Excel Preview)
 * Basado con exactitud en los modelos oficiales GENERICO 1.docx y GENERICO 2.xls
 */

const DocTemplates = {
    // Encabezado institucional estándar con logos de la Fundación y Procuraduría
    generarEncabezadoInstitucional(tituloDoc = "", numDoc = "", fechaDoc = "") {
        const inst = appState.institucion;
        const cfg = (appState.proceso && appState.proceso.configuracion) || { incluir_logos: true, incluir_firma_digital: true };
        const logoFundHtml = (cfg.incluir_logos && typeof LOGO_FUNDACION_B64 !== 'undefined' && LOGO_FUNDACION_B64) 
            ? `<img src="${LOGO_FUNDACION_B64}" style="width: 78px; height: auto; max-height: 50px; object-fit: contain; display: block;">` 
            : '';
        const logoProcHtml = (cfg.incluir_logos && typeof LOGO_BANNER_B64 !== 'undefined' && LOGO_BANNER_B64) 
            ? `<img src="${LOGO_BANNER_B64}" style="width: 115px; height: auto; max-height: 46px; object-fit: contain; display: block; margin-left: auto;">` 
            : '';

        let cuadroDerecho = '';
        if (numDoc || fechaDoc) {
            cuadroDerecho = `
                <table style="width: 140px; border-collapse: collapse; font-size: 8pt; margin-left: auto; margin-top: 2px;">
                    ${numDoc ? `<tr><td style="border: 1px solid #000; padding: 2px 4px; font-weight: bold; background: #f0f0f0; width: 35%; text-align: center;">No.</td><td style="border: 1px solid #000; padding: 2px 4px; text-align: center; font-weight: bold;">${numDoc}</td></tr>` : ''}
                    ${fechaDoc ? `<tr><td style="border: 1px solid #000; padding: 2px 4px; font-weight: bold; background: #f0f0f0; text-align: center;">Fecha</td><td style="border: 1px solid #000; padding: 2px 4px; text-align: center;">${fechaDoc}</td></tr>` : ''}
                </table>
            `;
        }

        return `
            <table style="width: 100%; table-layout: fixed; border-collapse: collapse; margin-bottom: 6px; border: none;">
                <tr style="border: none;">
                    <td style="width: 22%; text-align: left; vertical-align: middle; border: none; padding: 0;">
                        ${logoFundHtml}
                    </td>
                    <td style="width: 56%; text-align: center; vertical-align: middle; border: none; padding: 0 6px;">
                        <div style="font-size: 7.5pt; font-weight: bold; line-height: 1.18; text-transform: uppercase;">
                            ${inst.republica}<br>
                            ${inst.fundacion}<br>
                            <span style="font-size: 7pt;">${inst.direccion_admin}</span>
                        </div>
                    </td>
                    <td style="width: 22%; text-align: right; vertical-align: middle; border: none; padding: 0;">
                        ${logoProcHtml}
                        ${cuadroDerecho}
                    </td>
                </tr>
            </table>
        `;
    },

    // Pie de página institucional estándar con al menos 3 líneas de separación respecto a la firma
    generarPiePaginaInstitucional() {
        const inst = appState.institucion;
        return `
            <div style="margin-top: 48px; mso-margin-top-alt: 36pt; padding-top: 8px; border-top: 1px solid #555; text-align: center; font-size: 7.5pt; color: #222; line-height: 1.3;">
                ${inst.direccion_fisica}<br>
                Teléfono: ${inst.telefono}, ${inst.correo_web}
            </div>
        `;
    },

    // Bloque de firma del Lcdo. Carlos Bastidas
    generarFirmaCarlosBastidas(compacto = false) {
        const func = appState.funcionarios;
        const cfg = appState.proceso.configuracion;
        const firmaImg = (cfg.incluir_firma_digital && typeof FIRMA_BASTIDAS_B64 !== 'undefined' && FIRMA_BASTIDAS_B64) ? 
            `<div style="height: ${compacto ? '36px' : '60px'}; margin-bottom: ${compacto ? '-8px' : '-15px'};"><img src="${FIRMA_BASTIDAS_B64}" style="max-height: ${compacto ? '48px' : '75px'}; max-width: ${compacto ? '130px' : '160px'};"></div>` : 
            `<div style="height: ${compacto ? '22px' : '45px'};"></div>`;

        return `
            <div style="text-align: center; margin-top: ${compacto ? '2px' : '20px'}; display: inline-block; min-width: 260px;">
                ${firmaImg}
                <div style="font-weight: bold; font-size: ${compacto ? '8.5pt' : '9.5pt'};">${func.director}</div>
                <div style="font-size: ${compacto ? '7.5pt' : '8.5pt'};">${func.director_cargo}</div>
            </div>
        `;
    },

    // =========================================================================
    // PASO 1: REQUISICIÓN (Hoja SOL de GENERICO 2.xls)
    // =========================================================================
    doc1_Requisicion() {
        const p = appState.proceso;
        const f = appState.funcionarios;
        const fechaCorta = formatearFechaCorta(p.fecha_requisicion);
        const header = this.generarEncabezadoInstitucional("REQUISICION", p.numero_requisicion, fechaCorta);

        let filasRenglones = "";
        p.renglones.forEach((r, idx) => {
            filasRenglones += `
                <tr style="height: 24px;">
                    <td style="height: 24px; border: none; border-bottom: 1px solid #000; border-right: 1px solid #000; text-align: center; padding: 3px 4px; vertical-align: middle; font-size: 8.5pt;">${idx + 1}</td>
                    <td style="height: 24px; border: none; border-bottom: 1px solid #000; border-right: 1px solid #000; text-align: left; padding: 3px 8px; vertical-align: middle; font-size: 8.5pt;">${r.descripcion}</td>
                    <td style="height: 24px; border: none; border-bottom: 1px solid #000; border-right: 1px solid #000; text-align: center; padding: 3px 4px; vertical-align: middle; font-size: 8.5pt;">${r.presentacion}</td>
                    <td style="height: 24px; border: none; border-bottom: 1px solid #000; text-align: center; padding: 3px 4px; font-weight: bold; vertical-align: middle; font-size: 8.5pt;">${r.cantidad}</td>
                </tr>
            `;
        });

        return `
            <div class="document-body">
                ${header}
                
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 6px;">
                    <tr style="height: 24px;">
                        <td style="height: 24px; border: 1px solid #000; background: #e0e0e0; text-align: center; font-weight: bold; font-size: 9.5pt; padding: 3px 4px; vertical-align: middle;">
                            REQUISICION
                        </td>
                    </tr>
                </table>

                <table style="width: 100%; border-collapse: collapse; margin-bottom: 6px; font-size: 8.5pt;">
                    <tr>
                        <td style="border: 1px solid #000; padding: 4px 6px; font-weight: bold; width: 35%;">UNIDAD/DIRECCION SOLICITANTE:</td>
                        <td style="border: 1px solid #000; padding: 4px 6px; text-transform: uppercase;">${p.unidad_solicitante}</td>
                    </tr>
                    <tr>
                        <td colspan="2" style="border: 1px solid #000; padding: 5px 6px;">
                            <div style="font-weight: bold; margin-bottom: 3px;">ESPECIFICACIONES DEL REQUERIMIENTO:</div>
                            <div style="padding-left: 10px; font-style: italic;">"${p.objeto}".</div>
                        </td>
                    </tr>
                </table>

                <div style="width: 100%; margin-bottom: 10px;">
                    <table style="width: 100%; border-collapse: collapse; margin-bottom: 0; font-size: 8.5pt; border: 1px solid #000;">
                        <thead>
                            <tr style="height: 22px; max-height: 24px;">
                                <td colspan="4" style="height: 22px; max-height: 24px; border-bottom: 1px solid #000; background: #e8e8e8; text-align: center; font-weight: bold; padding: 2px 4px; font-size: 8pt; line-height: 1.2; box-sizing: border-box; vertical-align: middle;">
                                    RENGLONES DE LA SOLICITUD DE MATERIALES, SUMINISTROS, MERCANCIAS, BIENES Y/O SERVICIOS
                                </td>
                            </tr>
                            <tr style="height: 24px; max-height: 26px; background: #f4f4f4; font-weight: bold; text-align: center; line-height: 1.2;">
                                <td style="height: 24px; max-height: 26px; border-bottom: 1px solid #000; border-right: 1px solid #000; width: 8%; padding: 2px 4px; font-size: 8pt; vertical-align: middle; box-sizing: border-box;">Renglón</td>
                                <td style="height: 24px; max-height: 26px; border-bottom: 1px solid #000; border-right: 1px solid #000; width: 62%; padding: 2px 4px; font-size: 8pt; vertical-align: middle; box-sizing: border-box;">Descripción del Renglón</td>
                                <td style="height: 24px; max-height: 26px; border-bottom: 1px solid #000; border-right: 1px solid #000; width: 18%; padding: 2px 4px; font-size: 8pt; vertical-align: middle; box-sizing: border-box;">Presentación</td>
                                <td style="height: 24px; max-height: 26px; border-bottom: 1px solid #000; width: 12%; padding: 2px 4px; font-size: 8pt; vertical-align: middle; box-sizing: border-box;">Cantidad</td>
                            </tr>
                        </thead>
                        <tbody>
                            ${filasRenglones}
                        </tbody>
                    </table>
                </div>

                <div class="doc-footer-inmediato" style="margin-top: 8px; width: 100%;">
                    <table style="width: 100%; border-collapse: collapse; margin-top: -1px; font-size: 8.5pt;">
                        <tr>
                            <td colspan="2" style="border: 1px solid #000; background: #e0e0e0; text-align: center; font-weight: bold; padding: 3px;">
                                CONFORMACIÓN
                            </td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid #000; width: 50%; padding: 8px; vertical-align: top;">
                                <div style="font-weight: bold; margin-bottom: 6px;">Elaborado por:</div>
                                <div><strong>Nombre:</strong> ${f.asistente}</div>
                                <div><strong>Cargo:</strong> ${f.asistente_cargo}</div>
                                <div style="margin-top: 35px; text-align: center; border-top: 1px dashed #777; padding-top: 4px; font-size: 8pt;">
                                    Firma y Sello
                                </div>
                            </td>
                            <td style="border: 1px solid #000; width: 50%; padding: 8px; vertical-align: top;">
                                <div style="font-weight: bold; margin-bottom: 6px;">Firma Autorizada:</div>
                                <div><strong>Nombre:</strong> ${f.director}</div>
                                <div><strong>Cargo:</strong> ${f.director_cargo}</div>
                                <div style="margin-top: 35px; text-align: center; border-top: 1px dashed #777; padding-top: 4px; font-size: 8pt;">
                                    Firma y Sello
                                </div>
                            </td>
                        </tr>
                    </table>

                    <div style="text-align: center; margin-top: 6px; font-size: 8pt; color: #555;">Página 1 de 1 &bull; Planilla Excel (SOL)</div>
                </div>
            </div>
        `;
    },

    // =========================================================================
    // PASO 2: CERTIFICADO DISPONIBILIDAD PRESUPUESTARIA (Doc 1 de GENERICO 1.docx)
    // =========================================================================
    doc2_Disponibilidad() {
        const p = appState.proceso;
        const d = p.disponibilidad;
        const inst = appState.institucion;
        const header = this.generarEncabezadoInstitucional();
        const fechaCiudad = formatearFechaCiudad(inst.ciudad, d.fecha);

        const partidas = obtenerPartidasPresupuestarias();
        const totalDisponible = calcularTotalMontoDisponible();
        const esPlural = partidas.length > 1;

        const esRechazado = (d.decision_usuario === 'rechazado');
        const tituloCert = esRechazado ? "CERTIFICADO DE NO DISPONIBILIDAD PRESUPUESTARIA" : "CERTIFICADO DISPONIBILIDAD PRESUPUESTARIA";
        const parrafoCert = esRechazado
            ? `Con el propósito de cumplir con lo establecido en el <strong>artículo 74 de la Ley de Contrataciones Públicas vigente</strong>. Certifico que ${esPlural ? 'las partidas presupuestarias abajo descritas' : 'la partida presupuestaria abajo descrita'} <strong>NO CUENTAN CON DISPONIBILIDAD PRESUPUESTARIA SUFICIENTE</strong> para amparar la presente contratación. A continuación, se detalla:`
            : `Con el propósito de cumplir con lo establecido en el <strong>artículo 74 de la Ley de Contrataciones Públicas vigente</strong>. Certifico que ${esPlural ? 'las partidas presupuestarias abajo descritas cuentan' : 'la partida presupuestaria abajo descrita cuenta'} con disponibilidad presupuestaria. A continuación, se detalla:`;

        const bloqueObs = d.decision_observaciones ? `
            <div style="font-size: 8.5pt; line-height: 1.35; margin-bottom: ${partidas.length > 2 ? '10px' : '16px'}; padding: 6px 10px; background: ${esRechazado ? '#fff1f2' : '#f0fdf4'}; border: 1px solid ${esRechazado ? '#fecdd3' : '#bbf7d0'}; border-radius: 4px;">
                <strong>Dictamen / Observaciones:</strong> ${d.decision_observaciones}
            </div>
        ` : '';

        // Ajustes adaptativos para que 1 a 8 códigos presupuestarios quepan perfectamente y aprovechen armónicamente la hoja carta
        const rowPad = partidas.length > 5 ? "3px 6px" : (partidas.length > 2 ? "5px 8px" : "8px 10px");
        const fontSizeTabla = partidas.length > 5 ? "7.5pt" : (partidas.length > 3 ? "8pt" : "9pt");
        const marginInferiorBloques = partidas.length > 5 ? "10px" : (partidas.length > 2 ? "18px" : "26px");
        const marginDespedida = partidas.length > 5 ? "10px" : (partidas.length > 2 ? "18px" : "28px");
        const marginFecha = partidas.length > 5 ? "10px" : (partidas.length > 2 ? "18px" : "26px");
        const marginTitulo = partidas.length > 5 ? "10px" : (partidas.length > 2 ? "18px" : "26px");

        let filasPartidasHtml = "";
        partidas.forEach(part => {
            filasPartidasHtml += `
                <tr style="text-align: center;">
                    <td style="border: 1px solid #000; padding: ${rowPad}; font-family: monospace; font-weight: bold;">${part.codigo || ''}</td>
                    <td style="border: 1px solid #000; padding: ${rowPad}; text-align: left;">${part.nombre || ''}</td>
                    <td style="border: 1px solid #000; padding: ${rowPad}; font-weight: bold; text-align: right; font-family: monospace;">Bs ${formatearBs(part.monto_disponible || 0)}</td>
                </tr>
            `;
        });

        if (esPlural) {
            filasPartidasHtml += `
                <tr style="background: #f1f5f9; font-weight: bold; text-align: center;">
                    <td colspan="2" style="border: 1px solid #000; padding: ${rowPad}; text-align: right; font-size: ${fontSizeTabla};">TOTAL DISPONIBILIDAD PRESUPUESTARIA:</td>
                    <td style="border: 1px solid #000; padding: ${rowPad}; text-align: right; font-family: monospace; color: #1e3a8a;">Bs ${formatearBs(totalDisponible)}</td>
                </tr>
            `;
        }

        return `
            <div class="document-body doc-disponibilidad">
                ${header}

                <div style="text-align: right; margin-bottom: ${marginFecha}; font-size: 9.5pt;">
                    ${fechaCiudad}
                </div>

                <div style="text-align: center; font-weight: bold; font-size: 11pt; margin-bottom: ${marginTitulo}; text-decoration: underline; color: ${esRechazado ? '#b91c1c' : '#000000'};">
                    ${tituloCert}
                </div>

                <div style="text-align: justify; text-indent: 32px; font-size: 9.5pt; line-height: 1.6; margin-bottom: ${marginInferiorBloques};">
                    ${parrafoCert}
                </div>

                <div style="font-size: 9.5pt; font-weight: bold; margin-bottom: 6px;">
                    1.- OBJETO:
                </div>
                <div style="border: 1px solid #000; padding: ${partidas.length > 2 ? '8px 12px' : '10px 14px'}; margin-bottom: ${marginInferiorBloques}; font-style: italic; font-size: 9.5pt;">
                    " ${p.objeto} ".
                </div>

                <div style="font-size: 9.5pt; font-weight: bold; margin-bottom: 6px;">
                    2.- RUBRO PRESUPUESTARIO Y DISPONIBILIDAD (${partidas.length} ${esPlural ? 'Partidas' : 'Partida'})
                </div>
                <table style="width: 100%; border-collapse: collapse; margin-bottom: ${marginInferiorBloques}; font-size: ${fontSizeTabla};">
                    <thead>
                        <tr style="background: #e8e8e8; text-align: center; font-weight: bold;">
                            <td style="border: 1px solid #000; padding: 6px; width: 28%;">Código Presupuestario</td>
                            <td style="border: 1px solid #000; padding: 6px; width: 44%;">Nombre de las partidas</td>
                            <td style="border: 1px solid #000; padding: 6px; width: 28%;">Monto Disponible (Bs.)</td>
                        </tr>
                    </thead>
                    <tbody>
                        ${filasPartidasHtml}
                    </tbody>
                </table>

                ${bloqueObs}

                <div style="font-size: 9.5pt; margin-bottom: ${marginDespedida};">
                    Sin otro particular al cual hacer referencia, queda de usted
                </div>

                <div class="doc-footer-anchor" style="margin-top: auto; width: 100%;">
                    <div style="text-align: center; margin-top: ${partidas.length > 2 ? '10px' : '22px'};">
                        <div style="font-size: 9.5pt; margin-bottom: 6px;">Atentamente,</div>
                        ${this.generarFirmaCarlosBastidas()}
                    </div>

                    ${this.generarPiePaginaInstitucional()}
                </div>
            </div>
        `;
    },

    // =========================================================================
    // PASO 3: PRESUPUESTO BASE (Hoja PPTO BASE de GENERICO 2.xls)
    // =========================================================================
    doc3_PresupuestoBase() {
        const p = appState.proceso;
        const tot = calcularTotalesPresupuestoBase();
        const fechaCorta = formatearFechaCorta(p.fecha_requisicion);
        const header = this.generarEncabezadoInstitucional("", "", fechaCorta);

        let filas = "";
        p.renglones.forEach((r) => {
            const totalRenglon = (parseFloat(r.cantidad) || 0) * (parseFloat(r.precio_base) || 0);
            const esEx = (r.es_exento !== undefined) ? !!r.es_exento : (tot.ivaPorc === 0);
            const badgeIva = esEx 
                ? '<span style="font-size: 7.2pt; font-weight: bold; color: #15803d; background: #dcfce7; padding: 1px 4px; border-radius: 3px; border: 1px solid #86efac; margin-left: 5px;">(E - Exento)</span>'
                : `<span style="font-size: 7.2pt; font-weight: bold; color: #1e40af; background: #dbeafe; padding: 1px 4px; border-radius: 3px; border: 1px solid #93c5fd; margin-left: 5px;">(G - Gravado ${tot.ivaPorc > 0 ? tot.ivaPorc + '%' : 'IVA'})</span>`;
            filas += `
                <tr style="height: 22px;">
                    <td style="height: 22px; border: none; border-bottom: 1px solid #000; border-right: 1px solid #000; text-align: center; padding: 3px 4px; vertical-align: middle;">${r.cantidad}</td>
                    <td style="height: 22px; border: none; border-bottom: 1px solid #000; border-right: 1px solid #000; text-align: left; padding: 3px 8px; vertical-align: middle;">${r.descripcion}${badgeIva}</td>
                    <td style="height: 22px; border: none; border-bottom: 1px solid #000; border-right: 1px solid #000; text-align: right; padding: 3px 8px; vertical-align: middle;">Bs ${formatearBs(r.precio_base)}</td>
                    <td style="height: 22px; border: none; border-bottom: 1px solid #000; text-align: right; padding: 3px 8px; font-weight: bold; vertical-align: middle;">Bs ${formatearBs(totalRenglon)}</td>
                </tr>
            `;
        });

        return `
            <div class="document-body">
                ${header}

                <table style="width: 100%; border-collapse: collapse; margin-bottom: 4px;">
                    <tr>
                        <td style="border: 1px solid #000; background: #e0e0e0; text-align: center; font-weight: bold; font-size: 9.5pt; padding: 3px 4px; line-height: 1.2;">
                            PRESUPUESTO BASE
                        </td>
                    </tr>
                </table>

                <table style="width: 100%; border-collapse: collapse; margin-bottom: 4px; font-size: 8.5pt;">
                    <tr>
                        <td style="border: 1px solid #000; padding: 4px 8px; line-height: 1.25;">
                            <span style="font-weight: bold;">REQUERIMIENTO:</span>
                            <span style="padding-left: 6px; font-style: italic;">"${p.objeto}".</span>
                        </td>
                    </tr>
                </table>

                <div style="width: 100%; margin-bottom: 0;">
                    <table style="width: 100%; border-collapse: collapse; border: 1px solid #000; font-size: 8.5pt;">
                        <thead>
                            <tr style="height: 22px; max-height: 24px;">
                                <td colspan="4" style="height: 22px; max-height: 24px; border-bottom: 1px solid #000; background: #e8e8e8; text-align: center; font-weight: bold; padding: 2px 4px; font-size: 8pt; line-height: 1.2; box-sizing: border-box; vertical-align: middle;">
                                    RENGLONES A SOLICITAR MATERIALES, SUMINISTROS, MERCANCIAS, BIENES Y/O SERVICIOS COMO PRESUPUESTO BASE
                                </td>
                            </tr>
                            <tr style="height: 24px; max-height: 26px; background: #f4f4f4; font-weight: bold; text-align: center; font-size: 8pt; line-height: 1.2;">
                                <td style="height: 24px; max-height: 26px; border-bottom: 1px solid #000; border-right: 1px solid #000; width: 10%; padding: 2px 4px; vertical-align: middle; box-sizing: border-box;">Cantidad</td>
                                <td style="height: 24px; max-height: 26px; border-bottom: 1px solid #000; border-right: 1px solid #000; width: 54%; padding: 2px 6px; vertical-align: middle; box-sizing: border-box;">Descripción del Renglón</td>
                                <td style="height: 24px; max-height: 26px; border-bottom: 1px solid #000; border-right: 1px solid #000; width: 18%; padding: 2px 6px; vertical-align: middle; box-sizing: border-box;">Precio</td>
                                <td style="height: 24px; max-height: 26px; border-bottom: 1px solid #000; width: 18%; padding: 2px 6px; vertical-align: middle; box-sizing: border-box;">Total</td>
                            </tr>
                        </thead>
                        <tbody>
                            ${filas}
                            <!-- Filas de Subtotal, IVA y Total en disposición vertical alineadas al flujo de la tabla -->
                            ${tot.esMixto ? `
                            <tr style="height: 20px;">
                                <td colspan="2" style="border-top: 1px solid #000; border-right: 1px solid #000; background: #ffffff;"></td>
                                <td style="border-top: 1px solid #000; border-right: 1px solid #000; padding: 2px 6px; font-weight: bold; background: #f0f0f0; font-size: 7.5pt; text-align: left;">Sub Total Bruto</td>
                                <td style="border-top: 1px solid #000; padding: 2px 6px; text-align: right; font-family: monospace; font-size: 7.5pt; font-weight: bold;">Bs ${formatearBs(tot.subtotal)}</td>
                            </tr>
                            <tr style="height: 20px;">
                                <td colspan="2" style="border-top: 1px solid #000; border-right: 1px solid #000; background: #ffffff;"></td>
                                <td style="border-top: 1px solid #000; border-right: 1px solid #000; padding: 2px 6px; font-weight: bold; background: #f0fdf4; font-size: 7.5pt; text-align: left; color: #166534;">Monto Exento (0% IVA)</td>
                                <td style="border-top: 1px solid #000; padding: 2px 6px; text-align: right; font-family: monospace; font-size: 7.5pt; color: #166534;">Bs ${formatearBs(tot.montoExento)}</td>
                            </tr>
                            <tr style="height: 20px;">
                                <td colspan="2" style="border-top: 1px solid #000; border-right: 1px solid #000; background: #ffffff;"></td>
                                <td style="border-top: 1px solid #000; border-right: 1px solid #000; padding: 2px 6px; font-weight: bold; background: #eff6ff; font-size: 7.5pt; text-align: left; color: #1e40af;">Base Imponible Gravada</td>
                                <td style="border-top: 1px solid #000; padding: 2px 6px; text-align: right; font-family: monospace; font-size: 7.5pt; color: #1e40af;">Bs ${formatearBs(tot.baseImponible)}</td>
                            </tr>
                            <tr style="height: 20px;">
                                <td colspan="2" style="border-top: 1px solid #000; border-right: 1px solid #000; background: #ffffff;"></td>
                                <td style="border-top: 1px solid #000; border-right: 1px solid #000; padding: 2px 6px; font-weight: bold; background: #eff6ff; font-size: 7.5pt; text-align: left; color: #1e40af;">Impuesto (IVA ${tot.ivaPorc}%)</td>
                                <td style="border-top: 1px solid #000; padding: 2px 6px; text-align: right; font-family: monospace; font-size: 7.5pt; font-weight: bold; color: #1e40af;">Bs ${formatearBs(tot.iva)}</td>
                            </tr>
                            <tr style="height: 22px;">
                                <td colspan="2" style="border-top: 1px solid #000; border-right: 1px solid #000; background: #ffffff;"></td>
                                <td style="border-top: 1px solid #000; border-right: 1px solid #000; padding: 3px 6px; font-weight: bold; background: #e0e0e0; font-size: 8pt; text-align: left;">Total Presupuesto Base</td>
                                <td style="border-top: 1px solid #000; padding: 3px 6px; text-align: right; font-weight: bold; background: #e0e0e0; font-family: monospace; font-size: 8pt;">Bs ${formatearBs(tot.total)}</td>
                            </tr>
                            ` : (tot.cantGravados > 0 || tot.iva > 0) ? `
                            <tr style="height: 20px;">
                                <td colspan="2" style="border-top: 1px solid #000; border-right: 1px solid #000; background: #ffffff;"></td>
                                <td style="border-top: 1px solid #000; border-right: 1px solid #000; padding: 2px 6px; font-weight: bold; background: #f0f0f0; font-size: 7.5pt; text-align: left;">Sub Total Base</td>
                                <td style="border-top: 1px solid #000; padding: 2px 6px; text-align: right; font-family: monospace; font-size: 7.5pt; font-weight: bold;">Bs ${formatearBs(tot.subtotal)}</td>
                            </tr>
                            <tr style="height: 20px;">
                                <td colspan="2" style="border-top: 1px solid #000; border-right: 1px solid #000; background: #ffffff;"></td>
                                <td style="border-top: 1px solid #000; border-right: 1px solid #000; padding: 2px 6px; font-weight: bold; background: #eff6ff; font-size: 7.5pt; text-align: left; color: #1e40af;">Impuesto (IVA ${tot.ivaPorc}%)</td>
                                <td style="border-top: 1px solid #000; padding: 2px 6px; text-align: right; font-family: monospace; font-size: 7.5pt; font-weight: bold; color: #1e40af;">Bs ${formatearBs(tot.iva)}</td>
                            </tr>
                            <tr style="height: 22px;">
                                <td colspan="2" style="border-top: 1px solid #000; border-right: 1px solid #000; background: #ffffff;"></td>
                                <td style="border-top: 1px solid #000; border-right: 1px solid #000; padding: 3px 6px; font-weight: bold; background: #e0e0e0; font-size: 8pt; text-align: left;">Total Presupuesto Base</td>
                                <td style="border-top: 1px solid #000; padding: 3px 6px; text-align: right; font-weight: bold; background: #e0e0e0; font-family: monospace; font-size: 8pt;">Bs ${formatearBs(tot.total)}</td>
                            </tr>
                            ` : `
                            <tr style="height: 20px;">
                                <td colspan="2" style="border-top: 1px solid #000; border-right: 1px solid #000; background: #ffffff;"></td>
                                <td style="border-top: 1px solid #000; border-right: 1px solid #000; padding: 2px 6px; font-weight: bold; background: #f0f0f0; font-size: 7.5pt; text-align: left;">Sub Total</td>
                                <td style="border-top: 1px solid #000; padding: 2px 6px; text-align: right; font-family: monospace; font-size: 7.5pt; font-weight: bold;">Bs ${formatearBs(tot.subtotal)}</td>
                            </tr>
                            <tr style="height: 20px;">
                                <td colspan="2" style="border-top: 1px solid #000; border-right: 1px solid #000; background: #ffffff;"></td>
                                <td style="border-top: 1px solid #000; border-right: 1px solid #000; padding: 2px 6px; font-weight: bold; background: #f0fdf4; font-size: 7.5pt; text-align: left; color: #166534;">Impuesto (IVA)</td>
                                <td style="border-top: 1px solid #000; padding: 2px 6px; text-align: right; font-family: monospace; font-size: 7.5pt; color: #166534;">0,00 (Exento)</td>
                            </tr>
                            <tr style="height: 22px;">
                                <td colspan="2" style="border-top: 1px solid #000; border-right: 1px solid #000; background: #ffffff;"></td>
                                <td style="border-top: 1px solid #000; border-right: 1px solid #000; padding: 3px 6px; font-weight: bold; background: #e0e0e0; font-size: 8pt; text-align: left;">Total General</td>
                                <td style="border-top: 1px solid #000; padding: 3px 6px; text-align: right; font-weight: bold; background: #e0e0e0; font-family: monospace; font-size: 8pt;">Bs ${formatearBs(tot.total)}</td>
                            </tr>
                            `}
                        </tbody>
                    </table>
                </div>

                <div class="doc-footer-inmediato" style="margin-top: 0; width: 100%;">
                    <!-- Bloque Legal "PRESUPUESTO BASE" en disposición vertical a todo lo ancho inmediatamente contiguo -->
                    <div style="border: 1px solid #000; border-top: none; padding: 7px 10px; text-align: justify; font-size: 7.5pt; line-height: 1.3; background: #ffffff;">
                        <strong>"PRESUPUESTO BASE"</strong> DE ACUERDO A LO ESTABLECIDO EN EL ARTÍCULO N° 59 DEL DECRETO CON RANGO, VALOR Y FUERZA DE LA LEY DE CONTRATACIONES PÚBLICAS, PUBLICADO EN LA GACETA OFICIAL DE LA REPÚBLICA BOLIVARIANA DE VENEZUELA N° 6.154 (E) EN FECHA 19/11/2014; Y EN CONCORDANCIA CON EL ARTÍCULO 93 DEL REGLAMENTO DE LA PRESENTE LEY, PUBLICADO EN LA GACETA OFICIAL DE LA REPÚBLICA BOLIVARIANA DE VENEZUELA N° 39.181 EN FECHA 19/05/2009 DECRETO PRESIDENCIAL N° 6.708.
                    </div>

                    <!-- Bloque de Firma en disposición vertical inmediatamente contiguo -->
                    <div style="border: 1px solid #000; border-top: none; padding: 12px 6px 14px 6px; text-align: center; background: #fafafa;">
                        <div style="font-size: 8.5pt; font-weight: bold; margin-bottom: 2px;">POR (UNIDAD SOLICITANTE)</div>
                        <div style="font-size: 8pt; border-top: 1px solid #000; display: inline-block; padding: 3px 50px; margin-top: 36px; font-weight: bold;">
                            PRESIDENTE (A) / DIRECTOR (A)
                        </div>
                    </div>

                    <div style="text-align: center; margin-top: 6px; font-size: 7.5pt; color: #64748b;">
                        Página 1 de 1 &bull; Planilla Excel (PPTO BASE)
                    </div>
                </div>
            </div>
        `;
    },

    // =========================================================================
    // PASO 4: ACTA DE SELECCIÓN DE PARTICIPANTE (Doc 2 de GENERICO 1.docx)
    // =========================================================================
    doc4_ActaSeleccion() {
        const p = appState.proceso;
        const f = appState.funcionarios;
        const fh = p.fechas_horas;
        const header = this.generarEncabezadoInstitucional();
        const fechaTexto = formatearFechaLegal(fh.acta_seleccion_fecha);
        const horaTexto = formatearHoraLegal(fh.acta_seleccion_hora);

        let filasEmpresas = "";
        p.empresas.forEach((emp, idx) => {
            filasEmpresas += `
                <tr>
                    <td style="border: 1px solid #000; text-align: center; padding: 5px;">0${idx + 1}</td>
                    <td style="border: 1px solid #000; padding: 5px; font-weight: bold;">${emp.nombre}</td>
                    <td style="border: 1px solid #000; text-align: center; padding: 5px;">${emp.objeto}</td>
                    <td style="border: 1px solid #000; text-align: center; padding: 5px;">${emp.rif}</td>
                    <td style="border: 1px solid #000; text-align: center; padding: 5px;">${emp.telefono}</td>
                    <td style="border: 1px solid #000; padding: 5px; font-size: 8pt;">${emp.correo}</td>
                </tr>
            `;
        });

        return `
            <div class="document-body doc-acta-seleccion">
                ${header}

                <div style="text-align: center; font-weight: bold; font-size: 11.5pt; margin-bottom: 26px; letter-spacing: 0.5px;">
                    ACTA DE SELECCIÓN DE PARTICIPANTE
                </div>

                <div style="text-align: justify; text-indent: 32px; font-size: 9.5pt; line-height: 1.65; margin-bottom: 18px;">
                    En macuto ${fechaTexto}, ${horaTexto}, reunido en la Dirección de Administración y Finanzas, de la Fundación de Altos Estudios Jurídico del Edo. Vargas, ubicada en Av. álamo. Quinta Elizabeth. parroquia macuto, Municipio Vargas. Estado La Guaira, el funcionario <strong>${f.director}</strong>, titular de la cédula de identidad N.º <strong>${f.director_ci}</strong>, actuando en su condición de director de Administración y Finanzas; procede a dejar constancia de lo siguiente: Se consulto la base de datos (htt://rncenlinea.snc.gob.ve/) del Registro Nacional de Contratista (RNC), a los fines de seleccionar o calificar a las empresas (participantes) que serán invitadas al referido <strong>${p.tipo_proceso}</strong>.
                </div>

                <div style="font-size: 9.5pt; font-weight: bold; margin-bottom: 10px;">
                    En tal sentido, serán invitadas las siguientes empresas:
                </div>

                <table style="width: 100%; border-collapse: collapse; font-size: 8.5pt; margin-bottom: 22px;">
                    <thead>
                        <tr style="background: #e0e0e0; text-align: center; font-weight: bold;">
                            <td style="border: 1px solid #000; width: 6%; padding: 5px;">N°</td>
                            <td style="border: 1px solid #000; width: 34%; padding: 5px;">EMPRESAS</td>
                            <td style="border: 1px solid #000; width: 16%; padding: 5px;">OBJETO O RAZON SOCIAL</td>
                            <td style="border: 1px solid #000; width: 14%; padding: 5px;">RIF</td>
                            <td style="border: 1px solid #000; width: 14%; padding: 5px;">TELÉFONO</td>
                            <td style="border: 1px solid #000; width: 16%; padding: 5px;">CORREO ELECTRONICO</td>
                        </tr>
                    </thead>
                    <tbody>
                        ${filasEmpresas}
                    </tbody>
                </table>

                <div style="text-align: justify; text-indent: 32px; font-size: 9.5pt; line-height: 1.65; margin-bottom: 16px;">
                    ${(() => {
                        const totalEmp = p.empresas.length;
                        const totalHab = p.empresas.filter(e => e.rnc_habilitado !== false).length;
                        if (totalHab === totalEmp && totalEmp > 0) {
                            return "Las empresas seleccionadas se encuentran inscritas y habilitadas en el RNC, su experiencia y razón social se adapta al objeto de la contratación y están domiciliadas en el Estado La Guaira.";
                        } else if (totalHab > 0) {
                            return `Las empresas seleccionadas se encuentran calificadas, constatándose que ${totalHab === 1 ? 'una (01)' : 'dos (02)'} de ellas se encuentra debidamente inscrita y habilitada en el RNC, su experiencia y razón social se adapta al objeto de la contratación y están domiciliadas en el Estado La Guaira.`;
                        } else {
                            return "Las empresas seleccionadas cuentan con experiencia y razón social adaptada al objeto de la contratación y están domiciliadas en el Estado La Guaira.";
                        }
                    })()}
                </div>

                <div style="text-align: justify; text-indent: 32px; font-size: 9.5pt; line-height: 1.65; margin-bottom: 16px;">
                    Acta que se levante, en cumplimiento de lo establecido en el <strong>artículo 47, del DRVFLCP</strong>.
                </div>

                <div style="text-align: justify; text-indent: 32px; font-size: 9.5pt; line-height: 1.65; margin-bottom: 26px;">
                    Se elabora un (01) ejemplar de un mismo tenor y a un sólo efecto, en La Guaira a la fecha de su suscripción.
                </div>

                <div class="doc-footer-anchor" style="margin-top: auto; width: 100%;">
                    <div style="text-align: center; margin-top: 25px;">
                        ${this.generarFirmaCarlosBastidas()}
                    </div>

                    ${this.generarPiePaginaInstitucional()}
                </div>
            </div>
        `;
    },

    // =========================================================================
    // PASO 5: ACTA DE INICIO (Doc 3 de GENERICO 1.docx)
    // =========================================================================
    doc5_ActaInicio() {
        const p = appState.proceso;
        const f = appState.funcionarios;
        const fh = p.fechas_horas;
        const header = this.generarEncabezadoInstitucional();
        const fechaTexto = formatearFechaLegal(fh.acta_inicio_fecha);
        const horaTexto = formatearHoraLegal(fh.acta_inicio_hora);
        const nombresEmpresas = p.empresas.map(e => `<strong>${e.nombre}</strong>`).join(", ");

        return `
            <div class="document-body doc-acta-inicio">
                ${header}

                <div style="text-align: center; font-weight: bold; font-size: 11.5pt; margin-bottom: 30px; letter-spacing: 0.5px;">
                    ACTA DE INICIO
                </div>

                <div style="text-align: justify; text-indent: 32px; font-size: 9.5pt; line-height: 1.7; margin-bottom: 20px;">
                    En macuto ${fechaTexto}, ${horaTexto}, reunido en la Dirección de Administración, Presupuesto y Finanzas, de la Fundación de Altos Estudios Jurídico del Edo. Vargas, ubicada en Av. alamo. Quinta Elizabeth. parroquia macuto, Municipio Vargas. Estado La Guaira, el funcionario <strong>${f.director}</strong>, titular de la cédula de identidad N.º <strong>${f.director_ci}</strong>, actuando en su condición de director de Administración y Finanzas; procede a dejar constancia de lo siguiente:
                </div>

                <div style="text-align: justify; text-indent: 32px; font-size: 9.5pt; line-height: 1.7; margin-bottom: 20px;">
                    <strong>PRIMERO:</strong> Mediante requisición N° <strong>${p.numero_requisicion}</strong> de fecha <strong>${formatearFechaCorta(p.fecha_requisicion)}</strong>, formuló requerimiento relacionado con la <strong>"${p.objeto}"</strong>.
                </div>

                <div style="text-align: justify; text-indent: 32px; font-size: 9.5pt; line-height: 1.7; margin-bottom: 20px;">
                    ${(() => {
                        const totalEmp = p.empresas.length;
                        const habilitadas = p.empresas.filter(e => e.rnc_habilitado !== false);
                        const cantHab = habilitadas.length;
                        let textoRncConstancia = "";
                        if (cantHab === totalEmp && totalEmp > 0) {
                            textoRncConstancia = `, encontrándose todas (${totalEmp === 3 ? 'tres (03)' : totalEmp}) debidamente inscritas y habilitadas para contratar con Entes y Órganos del Estado.`;
                        } else if (cantHab === 2) {
                            textoRncConstancia = `, y solo dos (02) se encuentran debidamente inscritas y habilitadas para contratar con Entes y Órganos del Estado.`;
                        } else if (cantHab === 1) {
                            textoRncConstancia = `, y solo una (01) se encuentra debidamente inscrita y habilitada para contratar con Entes y Órganos del Estado.`;
                        } else {
                            textoRncConstancia = `, no encontrándose debidamente inscritas ni habilitadas en el Registro Nacional de Contratistas para contratar con Entes y Órganos del Estado.`;
                        }
                        return `<strong>SEGUNDO:</strong> Al <strong>${p.tipo_proceso}</strong>; serán invitadas tres (03) sociedades mercantiles: ${nombresEmpresas}, participantes que han sido previamente calificados (Ver Acta de Selección de Participantes), luego de consultar la página web del Servicio Nacional de Contrataciones, en donde se verificó que las mismas es proveedor especializados en el suministro del servicio requerido, y que además poseen capacidad legal y financiera${textoRncConstancia}`;
                    })()}
                </div>

                <div style="text-align: justify; text-indent: 32px; font-size: 9.5pt; line-height: 1.7; margin-bottom: 30px;">
                    Acta que se levante, en cumplimiento de lo establecido en el <strong>artículo 32, numeral 2 del Reglamento de la Ley de Contrataciones Públicas</strong>.
                </div>

                <div class="doc-footer-anchor" style="margin-top: auto; width: 100%;">
                    <div style="text-align: center; margin-top: 30px;">
                        ${this.generarFirmaCarlosBastidas()}
                    </div>

                    ${this.generarPiePaginaInstitucional()}
                </div>
            </div>
        `;
    },

    // =========================================================================
    // PASO 6: SOLICITUD DE COTIZACIÓN (Hojas COT de GENERICO 2.xls)
    // =========================================================================
    doc6_SolicitudCotizacion(empresaIndex = 0) {
        const p = appState.proceso;
        const f = appState.funcionarios;
        const emp = p.empresas[empresaIndex] || p.empresas[0];
        const fechaCorta = formatearFechaCorta(p.fechas_horas.solicitud_cotizacion_fecha);
        const header = this.generarEncabezadoInstitucional("", "", fechaCorta);

        let filasRenglones = "";
        p.renglones.forEach((r, idx) => {
            filasRenglones += `
                <tr style="height: 20px;">
                    <td style="height: 20px; border: none; border-bottom: 1px solid #000; border-right: 1px solid #000; text-align: center; padding: 2px 4px; vertical-align: middle; font-size: 7.5pt;">${idx + 1}</td>
                    <td style="height: 20px; border: none; border-bottom: 1px solid #000; border-right: 1px solid #000; text-align: left; padding: 2px 6px; vertical-align: middle; font-size: 7.5pt;">${r.descripcion}</td>
                    <td style="height: 20px; border: none; border-bottom: 1px solid #000; border-right: 1px solid #000; text-align: center; padding: 2px 4px; vertical-align: middle; font-size: 7.5pt;">${r.presentacion}</td>
                    <td style="height: 20px; border: none; border-bottom: 1px solid #000; text-align: center; padding: 2px 4px; font-weight: bold; vertical-align: middle; font-size: 7.5pt;">${r.cantidad}</td>
                </tr>
            `;
        });

        return `
            <div class="document-body">
                ${header}

                <table style="width: 100%; border-collapse: collapse; margin-bottom: 4px;">
                    <tr>
                        <td style="border: 1px solid #000; background: #e0e0e0; text-align: center; font-weight: bold; font-size: 9pt; padding: 3px;">
                            COMPROBANTE DE SOLICITUD DE COTIZACIÓN, OFERTA Y/O PRESUPUESTO
                        </td>
                    </tr>
                </table>

                <table style="width: 100%; border-collapse: collapse; margin-bottom: 4px; font-size: 7.8pt;">
                    <tr>
                        <td style="border: 1px solid #000; padding: 3px 4px; font-weight: bold; width: 30%;">UNIDAD SOLICITANTE:</td>
                        <td style="border: 1px solid #000; padding: 3px 4px; text-transform: uppercase;">${p.unidad_solicitante}</td>
                    </tr>
                    <tr>
                        <td colspan="2" style="border: 1px solid #000; padding: 3px 4px;">
                            <span style="font-weight: bold;">ESPECIFICACIONES DEL REQUERIMIENTO:</span>
                            <span style="padding-left: 8px; font-style: italic;">"${p.objeto}".</span>
                        </td>
                    </tr>
                </table>

                <table style="width: 100%; border-collapse: collapse; margin-bottom: 4px; font-size: 7.8pt;">
                    <tr>
                        <td colspan="2" style="border: 1px solid #000; background: #e8e8e8; text-align: center; font-weight: bold; padding: 2px;">
                            DATOS DE LA EMPRESA O RAZÓN SOCIAL
                        </td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #000; padding: 3px 4px; width: 70%;"><strong>Nombre del Proveedor y/o Contratista:</strong> ${emp.nombre}</td>
                        <td style="border: 1px solid #000; padding: 3px 4px; width: 30%;"><strong>RIF:</strong> ${emp.rif}</td>
                    </tr>
                    <tr>
                        <td colspan="2" style="border: 1px solid #000; padding: 3px 4px;"><strong>Dirección:</strong> ${emp.direccion}</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #000; padding: 3px 4px;"><strong>Teléfonos:</strong> ${emp.telefono}</td>
                        <td style="border: 1px solid #000; padding: 3px 4px;"><strong>Email:</strong> ${emp.correo}</td>
                    </tr>
                </table>

                <div style="text-align: justify; font-size: 7.2pt; line-height: 1.2; margin-bottom: 4px; border: 1px solid #000; padding: 4px;">
                    Al saludarle muy cordialmente nos dirijo a usted en la oportunidad de solicitar tenga a bien cotizar, en un plazo no mayor de TRES (03) días hábiles, señalando: Disponibilidad del Bien o Material Solicitado, Condiciones de Pago, Tiempo de Entrega, Forma de Entrega. Igualmente, la oferta deberá contener el N° RIF de la empresa, así como también, firmas autorizadas, garantía de suministro, características y/o especificaciones técnicas, y cualquier otra información adicional que considere importante para la evaluación de su oferta.
                </div>

                <div style="width: 100%; margin-bottom: 6px;">
                    <table style="width: 100%; border-collapse: collapse; border: 1px solid #000; font-size: 7.8pt;">
                        <thead>
                            <tr style="height: 20px; max-height: 22px;">
                                <td colspan="4" style="height: 20px; max-height: 22px; border-bottom: 1px solid #000; background: #e8e8e8; text-align: center; font-weight: bold; padding: 2px 3px; font-size: 7.2pt; line-height: 1.2; box-sizing: border-box; vertical-align: middle;">
                                    RENGLONES DE SOLICITUD DE COTIZACIÓN Y/O PRESUPUESTO
                                </td>
                            </tr>
                            <tr style="height: 22px; max-height: 24px; background: #f4f4f4; font-weight: bold; text-align: center; line-height: 1.2;">
                                <td style="height: 22px; max-height: 24px; border-bottom: 1px solid #000; border-right: 1px solid #000; width: 8%; padding: 2px 3px; font-size: 7.2pt; vertical-align: middle; box-sizing: border-box;">Renglón</td>
                                <td style="height: 22px; max-height: 24px; border-bottom: 1px solid #000; border-right: 1px solid #000; width: 62%; padding: 2px 3px; font-size: 7.2pt; vertical-align: middle; box-sizing: border-box;">Descripción del Renglón</td>
                                <td style="height: 22px; max-height: 24px; border-bottom: 1px solid #000; border-right: 1px solid #000; width: 18%; padding: 2px 3px; font-size: 7.2pt; vertical-align: middle; box-sizing: border-box;">Presentación</td>
                                <td style="height: 22px; max-height: 24px; border-bottom: 1px solid #000; width: 12%; padding: 2px 3px; font-size: 7.2pt; vertical-align: middle; box-sizing: border-box;">Cantidad</td>
                            </tr>
                        </thead>
                        <tbody>
                            ${filasRenglones}
                        </tbody>
                    </table>
                </div>

                <div class="doc-footer-inmediato" style="margin-top: 6px; width: 100%;">
                    <!-- Cuadro desde Condiciones de Entrega hasta Compromiso de Responsabilidad Social con fuente compacta -->
                    <table style="width: 100%; border-collapse: collapse; margin-top: -1px; font-size: 6.8pt; line-height: 1.15;">
                        <tr>
                            <td style="border: 1px solid #000; padding: 2px 4px; font-weight: bold; width: 35%;">CONDICIONES DE ENTREGA:</td>
                            <td style="border: 1px solid #000; padding: 2px 4px;">${p.orden_compra.condiciones_entrega}</td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid #000; padding: 2px 4px; font-weight: bold;">VALIDEZ DE LA OFERTA:</td>
                            <td style="border: 1px solid #000; padding: 2px 4px;">${p.orden_compra.validez_oferta}</td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid #000; padding: 2px 4px; font-weight: bold;">LAPSO PARA SOLICITAR LAS ACLARATORIAS:</td>
                            <td style="border: 1px solid #000; padding: 2px 4px;">UN (01) DÍA HÁBIL</td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid #000; padding: 2px 4px; font-weight: bold;">LUGAR PARA SOLICITAR LAS ACLARATORIAS:</td>
                            <td style="border: 1px solid #000; padding: 2px 4px;">DIRECCION DE ADMINISTRACION</td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid #000; padding: 2px 4px; font-weight: bold;">CRITERIO DE EVALUACIÓN:</td>
                            <td style="border: 1px solid #000; padding: 2px 4px;">ASPECTOS LEGALES, TÉCNICO, ECONÓMICOS Y FINANCIEROS</td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid #000; padding: 2px 4px; font-weight: bold;">COMPROMISO DE RESPONSABILIDAD SOCIAL:</td>
                            <td style="border: 1px solid #000; padding: 2px 4px;">SE APLICARÁ DE ACUERDO AL MONTO A CONTRATAR</td>
                        </tr>
                    </table>

                    <!-- Bloque CONFORMACIÓN pegado inmediatamente debajo -->
                    <table style="width: 100%; border-collapse: collapse; margin-top: -1px; font-size: 6.8pt;">
                        <tr>
                            <td colspan="3" style="border: 1px solid #000; background: #e0e0e0; text-align: center; font-weight: bold; padding: 2px;">
                                CONFORMACIÓN
                            </td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid #000; width: 33%; padding: 3px; vertical-align: top; text-align: center;">
                                <div style="font-weight: bold; margin-bottom: 2px;">Elaborado por:</div>
                                <div>${f.asistente}</div>
                                <div style="font-size: 6.5pt; color: #555;">${f.asistente_cargo}</div>
                                <div style="margin-top: 18px; border-top: 1px dashed #777; font-size: 6.5pt; padding-top: 2px;">Firma</div>
                            </td>
                            <td style="border: 1px solid #000; width: 34%; padding: 3px; vertical-align: top; text-align: center;">
                                <div style="font-weight: bold; margin-bottom: 2px;">Director de Administración y Finanzas</div>
                                <div>${f.director}</div>
                                <div style="margin-top: 18px; border-top: 1px dashed #777; font-size: 6.5pt; padding-top: 2px;">Firma</div>
                            </td>
                            <td style="border: 1px solid #000; width: 33%; padding: 3px; vertical-align: top; text-align: center;">
                                <div style="font-weight: bold; margin-bottom: 2px;">Firma del Proveedor y/o Contratista</div>
                                <div style="margin-top: 28px; border-top: 1px dashed #777; font-size: 6.5pt; padding-top: 2px;">Firma y Sello</div>
                            </td>
                        </tr>
                    </table>

                    <div style="text-align: center; margin-top: 4px; font-size: 7pt; color: #555;">Página 1 de 1 &bull; Planilla Excel (COT ${empresaIndex + 1})</div>
                </div>
            </div>
        `;
    },

    // =========================================================================
    // =========================================================================
    // PASO 7: ACTAS DE RECEPCIÓN DE OFERTAS (3 Actas Individuales - Art. 32 Num. 7 RLCP)
    // =========================================================================
    doc7_ActaRecepcionIndividual(empresaIndex = 0) {
        const p = appState.proceso;
        const f = appState.funcionarios;
        const fh = p.fechas_horas;
        const header = this.generarEncabezadoInstitucional();
        const fechaTexto = formatearFechaLegal(fh.acta_recepcion_fecha);
        const horasDefault = ["09:05", "11:15", "12:40"];
        const horaEmp = (fh.acta_recepcion_horas && fh.acta_recepcion_horas[empresaIndex]) || horasDefault[empresaIndex] || "10:00";
        const horaTexto = formatearHoraLegal(horaEmp);
        const nombresEmpresas = p.empresas.map(e => `<strong>${e.nombre}</strong>`).join(", ");
        
        const emp = p.empresas[empresaIndex] || p.empresas[0];
        const tot = calcularTotalesEmpresa(empresaIndex);
        const montoLetras = numeroALetras(tot.total);

        let fechaRequiTexto = "";
        if (p.fecha_requisicion) {
            const fRequi = new Date(p.fecha_requisicion + "T00:00:00");
            if (!isNaN(fRequi.getTime())) {
                const dia = fRequi.getDate();
                const mes = NOMBRES_MESES[fRequi.getMonth()];
                const anio = fRequi.getFullYear();
                const diaPalabra = numeroAPalabraSimple(dia);
                const diaPadded = dia < 10 ? '0' + dia : dia;
                fechaRequiTexto = `El día ${diaPalabra} (${diaPadded}) del mes de ${mes} de ${anio}`;
            } else {
                fechaRequiTexto = `El día ${p.fecha_requisicion}`;
            }
        } else {
            fechaRequiTexto = "El día nueve (09) del mes de febrero de 2026";
        }

        const domicilioTexto = (p.empresas_domicilio_custom && p.empresas_domicilio_custom.trim())
            ? p.empresas_domicilio_custom.trim()
            : (p.empresas_domiciliadas_laguaira === false ? "no domiciliadas en el Estado La Guaira" : "domiciliadas en el Estado La Guaira");

        const objetoEmpresas = (p.objeto_empresas && p.objeto_empresas.trim())
            ? p.objeto_empresas.trim()
            : "La Adquisicion de Bienes";

        const objetoProceso = p.objeto ? p.objeto.trim() : "ADQUISICIÓN DE VÍVERES";

        const ivaPorc = parseFloat(p.impuesto_iva_porcentaje) || 0;
        const ivaTexto = ivaPorc > 0 
            ? `incluyendo la alícuota del Impuesto al Valor Agregado (IVA) del ${ivaPorc}%` 
            : `exento del Impuesto al Valor Agregado (IVA)`;

        return `
            <div class="document-body doc-acta-recepcion">
                ${header}

                <div style="text-align: center; font-weight: bold; font-size: 11.5pt; margin-bottom: 28px; text-decoration: underline; letter-spacing: 0.5px;">
                    ACTA DE RECEPCIÓN DE OFERTA
                </div>

                <div style="text-align: justify; text-indent: 32px; font-size: 9.5pt; line-height: 1.7; margin-bottom: 20px;">
                    En Macuto ${fechaTexto}, ${horaTexto}, reunido en la sede de la Dirección General de Administración y Finanzas de la Fundación Centro de Altos Estudios Jurídicos del Estado Vargas "Dr. Carlos Escarrá Malavé", ubicada en Av. Álamo, Quinta Elizabeth, parroquia Macuto, Municipio Vargas, Estado La Guaira; el funcionario <strong>${f.director}</strong>, titular de la cédula de identidad N° <strong>${f.director_ci}</strong>, actuando en su carácter de Director General de Administración y Finanzas; procede a dejar formal constancia de lo suscitado:
                </div>

                <div style="text-align: justify; text-indent: 32px; font-size: 9.5pt; line-height: 1.7; margin-bottom: 20px;">
                    <strong>PRIMERO:</strong> ${fechaRequiTexto}, formuló requerimiento relacionado con la <strong>"${objetoProceso}"</strong>, para la cual fueron invitadas tres (03) empresas: ${nombresEmpresas}, ${domicilioTexto}, inscritas y habilitadas para contratar con el Estado, las cuales tienen por objeto, ${objetoEmpresas}.
                </div>

                <div style="text-align: justify; text-indent: 32px; font-size: 9.5pt; line-height: 1.7; margin-bottom: 20px;">
                    <strong>SEGUNDO:</strong> Se recibió la oferta comercial presentada por la empresa: <strong>${emp.nombre}</strong>; (RIF) N° <strong>${emp.rif}</strong>; por la cantidad de: <strong>${montoLetras} (Bs. ${formatearBs(tot.total)})</strong>, ${ivaTexto}.
                </div>

                <div style="text-align: justify; text-indent: 32px; font-size: 9.5pt; line-height: 1.7; margin-bottom: 28px;">
                    Acta que se levanta, en cumplimiento de lo establecido en el <strong>artículo 32, numeral 7 del Reglamento de la Ley de Contrataciones Públicas</strong>.
                </div>

                <div class="doc-footer-anchor" style="margin-top: auto; width: 100%;">
                    <div style="text-align: center; margin-top: 28px;">
                        ${this.generarFirmaCarlosBastidas()}
                    </div>

                    ${this.generarPiePaginaInstitucional()}
                </div>
            </div>
        `;
    },

    doc7_ActaRecepcion(empresaIndex) {
        const idx = (typeof empresaIndex === 'number' && empresaIndex >= 0)
            ? empresaIndex
            : ((typeof subEmpresaRecepcion !== 'undefined' && subEmpresaRecepcion >= 0) ? subEmpresaRecepcion : 0);
        return this.doc7_ActaRecepcionIndividual(idx);
    },

    // =========================================================================
    // PASO 8: ANÁLISIS DE PRECIOS Y RECOMENDACIONES (Hoja ANALISIS de GENERICO 2.xls)
    // =========================================================================
    doc8_AnalisisPrecios() {
        const p = appState.proceso;
        const f = appState.funcionarios;
        const fh = p.fechas_horas;
        const header = this.generarEncabezadoInstitucional();
        const adj = obtenerEmpresaAdjudicada();
        const empGanadora = adj ? adj.empresa : p.empresas[1];
        const totGanador = adj ? adj.totales : calcularTotalesEmpresa(1);

        const emp1 = p.empresas[0];
        const emp2 = p.empresas[1];
        const emp3 = p.empresas[2];

        const tot1 = calcularTotalesEmpresa(0);
        const tot2 = calcularTotalesEmpresa(1);
        const tot3 = calcularTotalesEmpresa(2);

        let filasMatriz = "";
        const ivaPorc = parseFloat(p.impuesto_iva_porcentaje) || 0;

        p.renglones.forEach((r, idx) => {
            const cant = parseFloat(r.cantidad) || 0;
            const esEx = (r.es_exento !== undefined) ? !!r.es_exento : (ivaPorc === 0);

            const p1 = (emp1.precios && emp1.precios[idx] !== undefined) ? parseFloat(emp1.precios[idx]) : 0;
            const net1 = cant * p1;
            const iva1 = esEx ? 0 : (net1 * (ivaPorc / 100));
            const tot1 = net1 + iva1;

            const p2 = (emp2.precios && emp2.precios[idx] !== undefined) ? parseFloat(emp2.precios[idx]) : 0;
            const net2 = cant * p2;
            const iva2 = esEx ? 0 : (net2 * (ivaPorc / 100));
            const tot2 = net2 + iva2;

            const p3 = (emp3.precios && emp3.precios[idx] !== undefined) ? parseFloat(emp3.precios[idx]) : 0;
            const net3 = cant * p3;
            const iva3 = esEx ? 0 : (net3 * (ivaPorc / 100));
            const tot3 = net3 + iva3;

            filasMatriz += `
                <tr>
                    <td style="border: 1px solid #000; text-align: center; padding: 2px;">${idx + 1}</td>
                    <td style="border: 1px solid #000; text-align: left; padding: 2px 5px;">${r.descripcion}${esEx ? ' <span style="font-size: 6.5pt; font-weight: bold; color: #15803d; background: #dcfce7; padding: 0 3px; border-radius: 2px;">(E)</span>' : ''}</td>
                    <td style="border: 1px solid #000; text-align: center; padding: 2px;">${r.presentacion}</td>
                    <td style="border: 1px solid #000; text-align: center; padding: 2px;">${cant}</td>
                    
                    <td style="border: 1px solid #000; text-align: right; padding: 2px 4px;">${formatearBs(p1)}</td>
                    <td style="border: 1px solid #000; text-align: right; padding: 2px 4px;">${formatearBs(net1)}</td>
                    <td style="border: 1px solid #000; text-align: right; padding: 2px 4px;">${ivaPorc > 0 ? formatearBs(iva1) : '0'}</td>
                    <td style="border: 1px solid #000; text-align: right; padding: 2px 4px; font-weight: bold;">${formatearBs(tot1)}</td>
                    
                    <td style="border: 1px solid #000; text-align: right; padding: 2px 4px;">${formatearBs(p2)}</td>
                    <td style="border: 1px solid #000; text-align: right; padding: 2px 4px;">${formatearBs(net2)}</td>
                    <td style="border: 1px solid #000; text-align: right; padding: 2px 4px;">${ivaPorc > 0 ? formatearBs(iva2) : '0'}</td>
                    <td style="border: 1px solid #000; text-align: right; padding: 2px 4px; font-weight: bold; background: #f0fdf4;">${formatearBs(tot2)}</td>
                    
                    <td style="border: 1px solid #000; text-align: right; padding: 2px 4px;">${formatearBs(p3)}</td>
                    <td style="border: 1px solid #000; text-align: right; padding: 2px 4px;">${formatearBs(net3)}</td>
                    <td style="border: 1px solid #000; text-align: right; padding: 2px 4px;">${ivaPorc > 0 ? formatearBs(iva3) : '0'}</td>
                    <td style="border: 1px solid #000; text-align: right; padding: 2px 4px; font-weight: bold;">${formatearBs(tot3)}</td>
                </tr>
            `;
        });

        const montoGanadorLetras = numeroALetras(totGanador.total);
        const montoGanadorBs = formatearBs(totGanador.total);

        return `
            <div class="document-body">
                ${header}

                <div style="text-align: center; font-weight: bold; font-size: 9.5pt; margin-bottom: 4px;">
                    ANÁLISIS DE COTIZACIONES, OFERTAS Y/O PRESUPUESTOS
                </div>

                <table style="width: 100%; border-collapse: collapse; font-size: 7pt; margin-bottom: 4px;">
                    <thead>
                        <tr>
                            <td colspan="4" style="border: 1px solid #000; background: #e0e0e0; text-align: center; font-weight: bold; padding: 2px;">
                                DATOS DE LOS RENGLONES
                            </td>
                            <td colspan="4" style="border: 1px solid #000; background: #d9e1f2; text-align: center; font-weight: bold; padding: 2px;">
                                ${emp1 ? emp1.nombre : 'EMPRESA 1'}
                            </td>
                            <td colspan="4" style="border: 1px solid #000; background: #e2efda; text-align: center; font-weight: bold; padding: 2px;">
                                ${emp2 ? emp2.nombre : 'EMPRESA 2'}
                            </td>
                            <td colspan="4" style="border: 1px solid #000; background: #fce4d6; text-align: center; font-weight: bold; padding: 2px;">
                                ${emp3 ? emp3.nombre : 'EMPRESA 3'}
                            </td>
                        </tr>
                        <tr style="background: #f2f2f2; text-align: center; font-weight: bold; font-size: 6.5pt;">
                            <td style="border: 1px solid #000; width: 3%;">Reng</td>
                            <td style="border: 1px solid #000; width: 17%;">Descripción del Renglón</td>
                            <td style="border: 1px solid #000; width: 5%;">Pres</td>
                            <td style="border: 1px solid #000; width: 4%;">Cant</td>
                            
                            <td style="border: 1px solid #000; width: 6%;">Precio Unit.</td>
                            <td style="border: 1px solid #000; width: 7%;">Monto Neto</td>
                            <td style="border: 1px solid #000; width: 3%;">${ivaPorc > 0 ? `IVA (${ivaPorc}%)` : 'IVA'}</td>
                            <td style="border: 1px solid #000; width: 8%;">Monto Total</td>
                            
                            <td style="border: 1px solid #000; width: 6%;">Precio Unit.</td>
                            <td style="border: 1px solid #000; width: 7%;">Monto Neto</td>
                            <td style="border: 1px solid #000; width: 3%;">${ivaPorc > 0 ? `IVA (${ivaPorc}%)` : 'IVA'}</td>
                            <td style="border: 1px solid #000; width: 8%;">Monto Total</td>
                            
                            <td style="border: 1px solid #000; width: 6%;">Precio Unit.</td>
                            <td style="border: 1px solid #000; width: 7%;">Monto Neto</td>
                            <td style="border: 1px solid #000; width: 3%;">${ivaPorc > 0 ? `IVA (${ivaPorc}%)` : 'IVA'}</td>
                            <td style="border: 1px solid #000; width: 8%;">Monto Total</td>
                        </tr>
                    </thead>
                    <tbody>
                        ${filasMatriz}
                        <tr style="background: #e8e8e8; font-weight: bold; font-size: 7.2pt;">
                            <td colspan="4" style="border: 1px solid #000; text-align: right; padding: 2.5px 4px;">Total:</td>
                            <td style="border: 1px solid #000; padding: 2.5px 4px;"></td>
                            <td style="border: 1px solid #000; text-align: right; padding: 2.5px 4px;">Bs ${formatearBs(tot1.subtotal)}</td>
                            <td style="border: 1px solid #000; text-align: right; padding: 2.5px 4px;">${ivaPorc > 0 ? 'Bs ' + formatearBs(tot1.iva) : '0'}</td>
                            <td style="border: 1px solid #000; text-align: right; padding: 2.5px 4px;">Bs ${formatearBs(tot1.total)}</td>
                            
                            <td style="border: 1px solid #000; padding: 2.5px 4px;"></td>
                            <td style="border: 1px solid #000; text-align: right; padding: 2.5px 4px;">Bs ${formatearBs(tot2.subtotal)}</td>
                            <td style="border: 1px solid #000; text-align: right; padding: 2.5px 4px;">${ivaPorc > 0 ? 'Bs ' + formatearBs(tot2.iva) : '0'}</td>
                            <td style="border: 1px solid #000; text-align: right; padding: 2.5px 4px; background: #c6efce;">Bs ${formatearBs(tot2.total)}</td>
                            
                            <td style="border: 1px solid #000; padding: 2.5px 4px;"></td>
                            <td style="border: 1px solid #000; text-align: right; padding: 2.5px 4px;">Bs ${formatearBs(tot3.subtotal)}</td>
                            <td style="border: 1px solid #000; text-align: right; padding: 2.5px 4px;">${ivaPorc > 0 ? 'Bs ' + formatearBs(tot3.iva) : '0'}</td>
                            <td style="border: 1px solid #000; text-align: right; padding: 2.5px 4px;">Bs ${formatearBs(tot3.total)}</td>
                        </tr>
                    </tbody>
                </table>

                <div style="border: 1px solid #000; background: #e0e0e0; text-align: center; font-weight: bold; font-size: 7.2pt; padding: 2px; margin-bottom: 2px;">
                    INFORME DE RECOMENDACIÓN, OBSERVACIONES Y ADJUDICACIÓN
                </div>

                <div style="font-size: 7pt; text-align: justify; line-height: 1.12; margin-bottom: 2px;">
                    La unidad contratante "Dirección de Administración y Finanzas, de la Fundación de Altos Estudios Jurídicos del Edo. Vargas" representado por el <strong>${f.director}</strong>, a objeto de dar cumplimiento a lo establecido en el <strong>artículo 99 del Decreto con Rango, Valor y Fuerza de la Ley de Contrataciones Públicas</strong> y en concordancia con los Artículos 22 y 111 del Reglamento de la presente Ley Vigente, emite el presente informe de recomendación sobre el proceso de <strong>"${p.objeto}"</strong>, en la modalidad de <strong>"CONSULTA DE PRECIOS"</strong>, señalado en el artículo 96 del Decreto con Rango, Valor y Fuerza de la Ley de Contrataciones Públicas Vigente.
                </div>

                <div style="font-size: 7pt; text-align: justify; line-height: 1.12; margin-bottom: 2px;">
                    De conformidad con lo establecido en el artículo 97 del Decreto con Rango, Valor y Fuerza de la Ley de Contrataciones Públicas Vigente, se solicitó por escrito la presentación de las ofertas requeridas por este ente contratante, a TRES (03) personas jurídicas entre las cuales se enumeran: <strong>${emp1.nombre}</strong>, <strong>${emp2.nombre}</strong>, y <strong>${emp3.nombre}</strong>. Todas las empresas recibieron las invitaciones de Solicitud de Cotizaciones, tal como se evidencia en el expediente.
                </div>

                <div style="font-size: 7pt; text-align: justify; line-height: 1.12; margin-bottom: 2px;">
                    Para dar cumplimiento al precepto legal establecido en el artículo 95 del Decreto con Rango, Valor y Fuerza de la Ley de Contrataciones Públicas y en concordancia con el Artículo 97 del Reglamento de la presente Ley Vigente, se evaluaron tanto los aspectos legales, técnicos y económicos-financieros de cada uno de los participantes. Obteniendo como resultados, que los participantes cumplen con los criterios de calibración legal, tienen experiencia en el área con respecto al suministro de lo solicitado o requerido y poseen la capacidad financiera estimada y aceptable según el análisis de sus Registros Mercantiles.
                </div>

                <div style="font-size: 7pt; text-align: justify; line-height: 1.12; margin-bottom: 2px;">
                    Una vez realizado el análisis de los aspectos antes mencionados y tomando en referencia las especificaciones requeridas por esta Fundación, se recomienda adjudicar el presente proceso a la empresa <strong>${empGanadora.nombre}</strong>, de acuerdo a lo establecido en el artículo 109 del Decreto con Rango, Valor y Fuerza de la Ley de Contrataciones Públicas Vigente, por considerar la oferta más conveniente a los intereses de este órgano ya que cumple con los requisitos solicitados.
                </div>

                <div style="font-size: 7pt; text-align: justify; line-height: 1.12; margin-bottom: 2px;">
                    No obstante, se somete a estudio, consideración y aprobación de la Máxima Autoridad del Órgano <strong>${f.maxima_autoridad}</strong>, de conformidad a lo establecido en el artículo 110 del Decreto con Rango, Valor y Fuerza de la Ley de Contrataciones Públicas Vigente, otorgar la adjudicación a la empresa <strong>"${empGanadora.nombre}"</strong>, por un monto de <strong>${montoGanadorLetras} (Bs ${montoGanadorBs})</strong>${ivaPorc > 0 ? ` (incluyendo el ${ivaPorc}% de I.V.A.)` : ' (exento de I.V.A.)'}, por resultar como la opción económica y técnicamente más conveniente para los intereses de la institución.
                </div>

                <div style="font-size: 6.5pt; text-align: justify; line-height: 1.08; margin-bottom: 2px; color: #444;">
                    Sin menoscabo de velar por la transparencia y el principio de eficiencia, eficacia y efectividad y la economía de la Institución y no incurrir en un hecho generador de responsabilidad administrativa señalado en el artículo 91, numeral 10 de la Ley de la Contraloría General de la República y del Sistema Nacional del Control Fiscal.
                </div>

                <div style="font-size: 7pt; margin-bottom: 2px;">
                    En Macuto, ${formatearFechaLegal(fh.analisis_fecha)}.
                </div>

                <div class="doc-footer-anchor" style="margin-top: auto; width: 100%;">
                    <div style="text-align: center; margin-top: 2px;">
                        <div style="font-size: 7pt; font-weight: bold;">CONFORMACIÓN</div>
                        ${this.generarFirmaCarlosBastidas(true)}
                    </div>

                    <div style="text-align: center; margin-top: 4px; font-size: 6.5pt; color: #555;">Página 1 de 1 &bull; Planilla Excel (ANALISIS)</div>
                </div>
            </div>
        `;
    },

    // =========================================================================
    // PASO 9: NOTIFICACIÓN DE ADJUDICACIÓN (Doc 7 de GENERICO 1.docx)
    // =========================================================================
    doc9_NotificacionAdjudicacion() {
        const p = appState.proceso;
        const f = appState.funcionarios;
        const fh = p.fechas_horas;
        const adj = obtenerEmpresaAdjudicada();
        const emp = adj ? adj.empresa : p.empresas[1];
        const tot = adj ? adj.totales : calcularTotalesEmpresa(1);

        const header = this.generarEncabezadoInstitucional();
        const fechaCiudad = formatearFechaCiudad("La Guaira", fh.notificacion_fecha);
        const montoLetras = numeroALetras(tot.total);
        const montoBs = formatearBs(tot.total);

        const ivaPorcNotif = parseFloat(p.impuesto_iva_porcentaje) || 0;
        const ivaNota = ivaPorcNotif > 0 ? ` (incluyendo el ${ivaPorcNotif}% de I.V.A.)` : ' (exento de I.V.A.)';

        return `
            <div class="document-body">
                ${header}

                <div style="text-align: right; margin-bottom: 25px; font-size: 9.5pt;">
                    ${fechaCiudad}
                </div>

                <div style="margin-bottom: 20px; font-size: 9.5pt; line-height: 1.4;">
                    Representante<br>
                    <strong>${emp.nombre}</strong><br>
                    Presente. -
                </div>

                <div style="text-align: justify; text-indent: 32px; font-size: 9.5pt; line-height: 1.55; margin-bottom: 15px;">
                    Muy respetuosamente me dirijo a usted, en la oportunidad de hacer de su conocimiento la decisión adoptada por el presidente de la Fundación de Altos Estudios Jurídico del Edo. Vargas, con motivo del <strong>${p.tipo_proceso}</strong>, que tiene por objeto seleccionar a la empresa que usted representa para la <strong>"${p.objeto}"</strong>. Una vez efectuada la evaluación de la oferta consignada por su representada, de conformidad con lo establecido en el Decreto con Rango, Valor y Fuerza de Ley de Contrataciones Públicas, en el Reglamento de la Ley de Contrataciones Públicas, la Máxima Autoridad de esta fundación, decidió mediante análisis de cotización de fecha ${formatearFechaCorta(fh.analisis_fecha)}, otorgarle la <strong>ADJUDICACIÓN TOTAL</strong> a su empresa, por la cantidad de: <strong>${montoLetras}, (Bs ${montoBs})</strong>${ivaNota}, de conformidad con lo establecido en los artículos 109 y 111 del Decreto Ley anteriormente citado.
                </div>

                <div style="text-align: justify; text-indent: 32px; font-size: 9.5pt; line-height: 1.55; margin-bottom: 15px;">
                    En ese sentido, se le concede un plazo máximo de cinco (5) días hábiles contados a partir de la fecha de notificación, para que consigne la documentación necesaria para la formalización del contrato, de conformidad con lo establecido en los artículos 116 y 117 del indicado Decreto Ley, tales como:
                </div>

                <div style="font-size: 9pt; line-height: 1.5; margin-left: 20px; margin-bottom: 15px;">
                    <div><strong>a)</strong> Fotocopia del Acta Constitutiva y últimas modificaciones estatutarias, en caso de haber alguna reforma estatutaria a la fecha de la presente notificación.</div>
                    <div><strong>b)</strong> Fotocopia de la cédula de identidad del Representante Legal de la Empresa.</div>
                    <div><strong>c)</strong> Fotocopia del RIF Actualizado.</div>
                    <div><strong>d)</strong> Número de cuenta bancaria con veinte (20) dígitos, requisito exigido por el Sistema Integrado de Control y Gestión de las Finanzas Públicas (SIGECOF), para efectuar las transferencias bancarias.</div>
                </div>

                <div style="text-align: justify; text-indent: 32px; font-size: 9.5pt; line-height: 1.55; margin-bottom: 25px;">
                    Notificación que se practica, de conformidad con lo establecido en el <strong>artículo 115 del Decreto con Rango, Valor y Fuerza de Ley de Contrataciones Públicas</strong>.
                </div>

                <div class="doc-footer-anchor" style="margin-top: auto; width: 100%;">
                    <div style="text-align: center; margin-top: 15px;">
                        ${this.generarFirmaCarlosBastidas()}
                    </div>

                    ${this.generarPiePaginaInstitucional()}
                </div>
            </div>
        `;
    },

    // =========================================================================
    // PASO 10: ORDEN DE COMPRA O SERVICIO (Hoja FORMATO DE ORDEN de GENERICO 2.xls)
    // =========================================================================
    doc10_OrdenCompraServicio() {
        const p = appState.proceso;
        const f = appState.funcionarios;
        const oc = p.orden_compra;
        const fh = p.fechas_horas;
        const adj = obtenerEmpresaAdjudicada();
        const emp = adj ? adj.empresa : p.empresas[1];
        const tot = adj ? adj.totales : calcularTotalesEmpresa(1);
        const empIndex = adj ? adj.index : 1;
        const partidas = obtenerPartidasPresupuestarias();

        const header = this.generarEncabezadoInstitucional();
        const montoLetras = numeroALetras(tot.total);
        const preciosEmp = emp.precios || [];

        let filasRenglones = "";
        p.renglones.forEach((r, idx) => {
            const cant = parseFloat(r.cantidad) || 0;
            const prec = (preciosEmp[idx] !== undefined) ? parseFloat(preciosEmp[idx]) : (parseFloat(r.precio_base) || 0);
            const sub = cant * prec;
            filasRenglones += `
                <tr style="height: 20px;">
                    <td style="height: 20px; border: 1px solid #000; text-align: center; padding: 2px; vertical-align: middle;">${idx + 1}</td>
                    <td style="height: 20px; border: 1px solid #000; padding: 2px 4px; vertical-align: middle;">${r.descripcion}</td>
                    <td style="height: 20px; border: 1px solid #000; text-align: center; padding: 2px; vertical-align: middle;">${r.presentacion}</td>
                    <td style="height: 20px; border: 1px solid #000; text-align: center; padding: 2px; vertical-align: middle;">${cant}</td>
                    <td style="height: 20px; border: 1px solid #000; text-align: right; padding: 2px 4px; vertical-align: middle;">Bs ${formatearBs(prec)}</td>
                    <td style="height: 20px; border: 1px solid #000; text-align: right; padding: 2px 4px; font-weight: bold; vertical-align: middle;">Bs ${formatearBs(sub)}</td>
                </tr>
            `;
        });

        return `
            <div class="document-body">
                ${header}

                <!-- Fila 1: Título y Modalidad -->
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 2px; font-size: 7.8pt;">
                    <tr>
                        <td style="width: 65%; border: 1px solid #000; background: #e8e8e8; font-weight: bold; padding: 2px 4px;">
                            1. ORDEN DE COMPRA O SERVICIO
                        </td>
                        <td style="width: 35%; border: 1px solid #000; padding: 2px; text-align: center;">
                            <span style="margin-right: 15px;"><strong>COMPRAS:</strong> ${oc.tipo === 'COMPRAS' ? '[ X ]' : '[ &nbsp; ]'}</span>
                            <span><strong>SERVICIO:</strong> ${oc.tipo === 'SERVICIO' ? '[ X ]' : '[ &nbsp; ]'}</span>
                        </td>
                    </tr>
                </table>

                <!-- Fila 2: Datos Proveedor y Orden -->
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 2px; font-size: 7.2pt;">
                    <tr>
                        <td colspan="2" style="border: 1px solid #000; width: 65%; padding: 2px 3px;">
                            <strong>2. PROVEEDOR O CONTRATISTA:</strong> ${emp.nombre}
                        </td>
                        <td style="border: 1px solid #000; width: 18%; padding: 2px 3px;">
                            <strong>3. Nº DE ORDEN:</strong> ${oc.numero_orden}
                        </td>
                        <td style="border: 1px solid #000; width: 17%; padding: 2px 3px;">
                            <strong>4. FECHA:</strong> ${formatearFechaCorta(fh.orden_compra_fecha)}
                        </td>
                    </tr>
                    <tr>
                        <td colspan="2" style="border: 1px solid #000; padding: 2px 3px;">
                            <strong>5. DIRECCIÓN FISCAL:</strong> ${emp.direccion}
                        </td>
                        <td style="border: 1px solid #000; padding: 2px 3px;">
                            <strong>6. REQUISICIÓN N°:</strong> ${p.numero_requisicion}
                        </td>
                        <td style="border: 1px solid #000; padding: 2px 3px;">
                            <strong>FECHA:</strong> ${formatearFechaCorta(p.fecha_requisicion)}
                        </td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #000; width: 35%; padding: 2px 3px;">
                            <strong>7. TELÉFONO:</strong> ${emp.telefono}
                        </td>
                        <td style="border: 1px solid #000; width: 30%; padding: 2px 3px;">
                            <strong>CORREO:</strong> ${emp.correo}
                        </td>
                        <td style="border: 1px solid #000; padding: 2px 3px;">
                            <strong>RIF:</strong> ${emp.rif}
                        </td>
                        <td style="border: 1px solid #000; padding: 2px 3px;">
                            <strong>RNC:</strong> ${emp.rnc_habilitado !== false ? 'HABILITADO' : 'NO HABILITADO'}
                        </td>
                    </tr>
                    <tr>
                        <td colspan="4" style="border: 1px solid #000; padding: 2px 3px;">
                            <strong>8. ESPECIFICACIONES DE LA ORDEN:</strong> "${p.objeto}".
                        </td>
                    </tr>
                    <tr>
                        <td colspan="4" style="border: 1px solid #000; padding: 2px 3px;">
                            <strong>10. LUGAR DE ENTREGA:</strong> ${oc.lugar_entrega}
                        </td>
                    </tr>
                </table>

                <!-- Fila 3: Código Presupuestario, Forma de Pago y Entrega -->
                <table style="width: 100%; border-collapse: collapse; font-size: 7.2pt; margin-bottom: 2px;">
                    <tr>
                        <td colspan="6" style="border: 1px solid #000; background: #e0e0e0; font-weight: bold; padding: 2px; text-align: center; width: 60%;">
                            11. CÓDIGO PRESUPUESTARIO (${partidas.length} ${partidas.length > 1 ? 'Partidas' : 'Partida'})
                        </td>
                        <td style="border: 1px solid #000; background: #e0e0e0; font-weight: bold; padding: 2px; text-align: center; width: 18%;">
                            12. FORMA DE PAGO
                        </td>
                        <td style="border: 1px solid #000; background: #e0e0e0; font-weight: bold; padding: 2px; text-align: center; width: 22%;">
                            14. ENTREGA
                        </td>
                    </tr>
                    <tr style="text-align: center; font-size: 6.8pt; background: #fafafa;">
                        <td style="border: 1px solid #000; padding: 2px; width: 10%;">SEC-PROG-ACT</td>
                        <td style="border: 1px solid #000; padding: 2px; width: 8%;">PAR</td>
                        <td style="border: 1px solid #000; padding: 2px; width: 8%;">GEN</td>
                        <td style="border: 1px solid #000; padding: 2px; width: 8%;">ESP</td>
                        <td style="border: 1px solid #000; padding: 2px; width: 8%;">SUB-ESP</td>
                        <td style="border: 1px solid #000; padding: 2px; width: 18%;">MONTO EN Bs.</td>
                        <td rowspan="${partidas.length + 1}" style="border: 1px solid #000; padding: 3px; vertical-align: middle;">
                            <strong>${oc.forma_pago}</strong>
                        </td>
                        <td rowspan="${partidas.length + 1}" style="border: 1px solid #000; padding: 3px; vertical-align: middle;">
                            <div><strong>TIEMPO:</strong> ${oc.tiempo_entrega}</div>
                            <div><strong>CONDICIONES:</strong> ${oc.condiciones_entrega}</div>
                        </td>
                    </tr>
                    ${(() => {
                        const mapaTotales = calcularTotalesPorPartida(empIndex);
                        let filas = "";
                        const padPart10 = partidas.length > 5 ? '1px 2px' : '1.5px 2px';
                        const fontPart10 = partidas.length > 5 ? '6.4pt' : '6.8pt';
                        partidas.forEach((part) => {
                            const des = desglosarCodigoPresupuestario(part.codigo || '');
                            let totPartida = (mapaTotales[part.id] && typeof mapaTotales[part.id].total === 'number')
                                ? mapaTotales[part.id].total
                                : (partidas.length === 1 ? tot.total : 0);

                            filas += `
                                <tr style="text-align: center; font-weight: bold; font-size: ${fontPart10};">
                                    <td style="border: 1px solid #000; padding: ${padPart10};">${oc.sec_prog_act || '01-01-52'}</td>
                                    <td style="border: 1px solid #000; padding: ${padPart10};">${des.par || oc.par || '402'}</td>
                                    <td style="border: 1px solid #000; padding: ${padPart10};">${des.gen || oc.gen || '01'}</td>
                                    <td style="border: 1px solid #000; padding: ${padPart10};">${des.esp || oc.esp || '01'}</td>
                                    <td style="border: 1px solid #000; padding: ${padPart10};">${des.sub_esp || oc.sub_esp || '00'}</td>
                                    <td style="border: 1px solid #000; padding: ${padPart10}; text-align: right; font-family: monospace;">Bs ${formatearBs(totPartida)}</td>
                                </tr>
                            `;
                        });
                        return filas;
                    })()}
                </table>

                <!-- Tabla de Renglones -->
                <div style="width: 100%; margin-bottom: 2px;">
                    <table style="width: 100%; border-collapse: collapse; font-size: 7pt;">
                        <thead>
                            <tr style="height: 20px; max-height: 22px; background: #e8e8e8; font-weight: bold; text-align: center;">
                                <td style="height: 20px; max-height: 22px; border: 1px solid #000; width: 5%; padding: 2px; vertical-align: middle; box-sizing: border-box;">RENGLÓN</td>
                                <td style="height: 20px; max-height: 22px; border: 1px solid #000; width: 47%; padding: 2px; vertical-align: middle; box-sizing: border-box;">16. ESPECIFICACIONES DE LA COMPRA Y/O SERVICIO (DESCRIPCIÓN)</td>
                                <td style="height: 20px; max-height: 22px; border: 1px solid #000; width: 12%; padding: 2px; vertical-align: middle; box-sizing: border-box;">UNIDAD DE MEDIDA</td>
                                <td style="height: 20px; max-height: 22px; border: 1px solid #000; width: 8%; padding: 2px; vertical-align: middle; box-sizing: border-box;">CANTIDAD</td>
                                <td style="height: 20px; max-height: 22px; border: 1px solid #000; width: 14%; padding: 2px; vertical-align: middle; box-sizing: border-box;">PRECIO UNITARIO</td>
                                <td style="height: 20px; max-height: 22px; border: 1px solid #000; width: 14%; padding: 2px; vertical-align: middle; box-sizing: border-box;">TOTAL (Bs.)</td>
                            </tr>
                        </thead>
                        <tbody>
                            ${filasRenglones}
                            <tr>
                                <td colspan="4" rowspan="4" style="border: 1px solid #000; padding: 2px 4px; vertical-align: top; font-size: 6.5pt; line-height: 1.15;">
                                    <strong>17. MONTO TOTAL DE LA COMPRA Y/O SERVICIO (EN LETRAS):</strong><br>
                                    <span style="font-weight: bold; text-transform: uppercase;">${montoLetras}</span>
                                </td>
                                <td style="border: 1px solid #000; padding: 1.5px 3px; font-weight: bold; font-size: 6.5pt; background: #f0f0f0;">18. SUBTOTAL BASE:</td>
                                <td style="border: 1px solid #000; padding: 1.5px 3px; text-align: right; font-weight: bold; font-size: 6.8pt;">Bs ${formatearBs(tot.baseImponible > 0 ? tot.baseImponible : tot.subtotal)}</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid #000; padding: 1.5px 3px; font-weight: bold; font-size: 6.5pt; background: #f0f0f0;">19. EXENTO IVA:</td>
                                <td style="border: 1px solid #000; padding: 1.5px 3px; text-align: right; font-size: 6.8pt;">Bs ${formatearBs(tot.montoExento)}</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid #000; padding: 1.5px 3px; font-weight: bold; font-size: 6.5pt; background: #f0f0f0;">20. IVA (${parseFloat(p.impuesto_iva_porcentaje) || 0}%):</td>
                                <td style="border: 1px solid #000; padding: 1.5px 3px; text-align: right; font-size: 6.8pt;">${tot.iva > 0 ? 'Bs ' + formatearBs(tot.iva) : '0,00 (Exento)'}</td>
                            </tr>
                            <tr style="background: #e0e0e0;">
                                <td style="border: 1px solid #000; padding: 2px 3px; font-weight: bold; font-size: 6.8pt;">21. TOTAL:</td>
                                <td style="border: 1px solid #000; padding: 2px 3px; text-align: right; font-weight: bold; font-size: 7.2pt;">Bs ${formatearBs(tot.total)}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="doc-footer-inmediato" style="margin-top: 6px; width: 100%;">
                    <!-- Cláusulas 25 y 26 con fuente compacta (5.5pt) para evitar sobreposición -->
                    <table style="width: 100%; border-collapse: collapse; font-size: 5.5pt; line-height: 1.1; margin-bottom: 2px;">
                        <tr>
                            <td style="width: 50%; border: 1px solid #000; padding: 2px 3px; text-align: justify; vertical-align: top;">
                                <strong>25. MODALIDAD DE LA CONTRATACIÓN:</strong> LA MODALIDAD APLICADA PARA LA ADQUISICIÓN ES "${(p.tipo_proceso || 'CONSULTA DE PRECIOS').toUpperCase()}" DE ACUERDO A LO ESTABLECIDO EN EL ARTÍCULO 96 DEL DECRETO CON RANGO, VALOR Y FUERZA DE LA LEY DE CONTRATACIONES PÚBLICAS, PUBLICADO EN LA GACETA OFICIAL DE LA REPÚBLICA BOLIVARIANA DE VENEZUELA Nº 6.154 (E) EN FECHA 19/11/2014; Y EN CONCORDANCIA CON EL ARTÍCULO 109 DEL REGLAMENTO DE LA PRESENTE LEY, PUBLICADO EN LA GACETA OFICIAL DE LA REPÚBLICA BOLIVARIANA DE VENEZUELA Nº 39.181 EN FECHA 19/05/2009 DECRETO PRESIDENCIAL Nº 6.708.
                            </td>
                            <td style="width: 50%; border: 1px solid #000; padding: 2px 3px; text-align: justify; vertical-align: top;">
                                <strong>26. CLÁUSULA ESPECIAL:</strong> SE RESERVA EL DERECHO DE ANULAR LA PRESENTE ORDEN DE COMPRA Y/O SERVICIO, DE CONFORMIDAD CON LO DISPUESTO EN EL ARTÍCULO 101 DEL DECRETO CON RANGO, VALOR Y FUERZA DE LA LEY DE CONTRATACIONES PÚBLICAS Y EL ARTÍCULO 99 DE SU REGLAMENTO.
                            </td>
                        </tr>
                    </table>

                    <!-- Cajas de Firmas (4 Firmantes Oficiales con línea de firma al mismo nivel uniforme) -->
                    <table style="width: 100%; border-collapse: collapse; font-size: 6.2pt;">
                        <tr style="background: #f0f0f0; text-align: center; font-weight: bold;">
                            <td style="width: 25%; border: 1px solid #000; padding: 1.5px;">ELABORADO</td>
                            <td style="width: 25%; border: 1px solid #000; padding: 1.5px;">VERIFICADO</td>
                            <td style="width: 25%; border: 1px solid #000; padding: 1.5px;">AUTORIZADO</td>
                            <td style="width: 25%; border: 1px solid #000; padding: 1.5px;">RECIBIDO Y CONFORME</td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid #000; border-bottom: none; padding: 3px 2px 1px 2px; text-align: center; vertical-align: top; height: 30px;">
                                <div style="font-weight: bold; margin-bottom: 1px;">${f.asistente}</div>
                                <div style="font-size: 5.6pt; color: #555; line-height: 1.15;">${f.asistente_cargo}</div>
                            </td>
                            <td style="border: 1px solid #000; border-bottom: none; padding: 3px 2px 1px 2px; text-align: center; vertical-align: top; height: 30px;">
                                <div style="font-weight: bold; margin-bottom: 1px;">${f.director}</div>
                                <div style="font-size: 5.6pt; color: #555; line-height: 1.15;">${f.director_cargo}</div>
                            </td>
                            <td style="border: 1px solid #000; border-bottom: none; padding: 3px 2px 1px 2px; text-align: center; vertical-align: top; height: 30px;">
                                <div style="font-weight: bold; margin-bottom: 1px;">${f.maxima_autoridad || 'Abogado Alberto Bellorín'}</div>
                                <div style="font-size: 5.6pt; color: #555; line-height: 1.15;">Presidente</div>
                            </td>
                            <td style="border: 1px solid #000; border-bottom: none; padding: 3px 2px 1px 2px; text-align: center; vertical-align: top; height: 30px;">
                                <div style="font-weight: bold; margin-bottom: 1px;">${emp.nombre}</div>
                                <div style="font-size: 5.6pt; color: #555; line-height: 1.15;">RIF: ${emp.rif}</div>
                            </td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid #000; border-top: none; padding: 0 4px 2px 4px; text-align: center; vertical-align: bottom;">
                                <div style="border-top: 1px dashed #777; padding-top: 2px; font-size: 5.6pt;">Firma</div>
                            </td>
                            <td style="border: 1px solid #000; border-top: none; padding: 0 4px 2px 4px; text-align: center; vertical-align: bottom;">
                                <div style="border-top: 1px dashed #777; padding-top: 2px; font-size: 5.6pt;">Firma y Sello</div>
                            </td>
                            <td style="border: 1px solid #000; border-top: none; padding: 0 4px 2px 4px; text-align: center; vertical-align: bottom;">
                                <div style="border-top: 1px dashed #777; padding-top: 2px; font-size: 5.6pt;">Firma y Sello</div>
                            </td>
                            <td style="border: 1px solid #000; border-top: none; padding: 0 4px 2px 4px; text-align: center; vertical-align: bottom;">
                                <div style="border-top: 1px dashed #777; padding-top: 2px; font-size: 5.6pt;">Firma y Sello del Proveedor</div>
                            </td>
                        </tr>
                    </table>

                    <div style="text-align: center; margin-top: 3px; font-size: 6.8pt; color: #555;">PAG N° 1 DE 1 &bull; Planilla Excel (FORMATO DE ORDEN)</div>
                </div>
            </div>
        `;
    },

    // =========================================================================
    // EXPEDIENTE LEGAL CONSOLIDADO EN WORD (Equivalente oficial a GENERICO 1.docx)
    // =========================================================================
    docConsolidadoWord() {
        const breakPage = `
            <div style="page-break-before: always; mso-break-type: section-break; height: 1px; clear: both; margin: 40px 0; border-top: 1px dashed #bbb;"></div>
        `;

        return `
            ${this.doc2_Disponibilidad()}
            ${breakPage}
            ${this.doc4_ActaSeleccion()}
            ${breakPage}
            ${this.doc5_ActaInicio()}
            ${breakPage}
            ${this.doc7_ActaRecepcionIndividual(0)}
            ${breakPage}
            ${this.doc7_ActaRecepcionIndividual(1)}
            ${breakPage}
            ${this.doc7_ActaRecepcionIndividual(2)}
            ${breakPage}
            ${this.doc9_NotificacionAdjudicacion()}
        `;
    }
};
