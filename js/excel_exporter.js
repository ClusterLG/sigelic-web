/**
 * SIGELIC - Generador de Hojas y Libros de Cálculo Excel (.xlsx)
 * Basado fielmente en el modelo oficial GENERICO 2.xls
 * Utiliza SheetJS (XLSX)
 */

const ExcelExporter = {
    // Configuración de anchos de columna estándar
    setColWidths(ws, widths) {
        ws['!cols'] = widths.map(w => ({ wch: w }));
    },

    // 1. HOJA SOL (Requisición / Solicitud de Bienes o Servicios)
    crearHojaSOL(p, inst, func) {
        const data = [];
        data.push(["REPÚBLICA BOLIVARIANA DE VENEZUELA", "", "", "", "", "", "", "No.", p.numero_requisicion || "007-2026"]);
        data.push([inst.fundacion, "", "", "", "", "", "", "", ""]);
        data.push([inst.direccion_admin, "", "", "", "", "", "", "Fecha", formatearFechaCorta(p.fecha_requisicion)]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["REQUISICION", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["UNIDAD/DIRECCION SOLICITANTE:", "", "", p.unidad_solicitante || "ADMINISTRACION", "", "", "", "", ""]);
        data.push(["ESPECIFICACIONES DEL REQUERIMIENTO:", "", "", "", "", "", "", "", ""]);
        data.push([`" ${p.objeto}”.`, "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["RENGLONES DE LA SOLICITUD DE MATERIALES, SUMINISTROS, MERCANCIAS, BIENES Y/O SERVICIOS", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["Renglón", "Descripción del Renglón", "", "", "", "", "", "Presentación", "Cantidad"]);
        data.push(["", "", "", "", "", "", "", "", ""]);

        p.renglones.forEach((r, idx) => {
            data.push([
                idx + 1,
                r.descripcion,
                "", "", "", "", "",
                r.presentacion || "UNIDAD",
                parseFloat(r.cantidad) || 0
            ]);
        });

        for (let i = 0; i < 4; i++) {
            data.push(["", "", "", "", "", "", "", "", ""]);
        }

        data.push(["CONFORMACIÓN", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["Elaborado por:", "", "", "", "", "Firma Autorizada:", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["Nombre:", func.asistente || "PEDRO ESCOBAR", "", "", "", "Nombre:", func.director || "LCDO. CARLOS BASTIDAS", "", ""]);
        data.push(["Cargo:", func.asistente_cargo || "ASISTENTE ADMINISTRATIVO.", "", "", "", "Cargo:", func.director_cargo || "DIRECTOR DE ADMINISTRACIÓN Y FINANZAS.", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["Firma y Sello", "", "", "", "", "Firma y Sello", "", "", ""]);

        const ws = XLSX.utils.aoa_to_sheet(data);
        this.setColWidths(ws, [10, 36, 12, 18, 12, 14, 12, 16, 14]);
        return ws;
    },

    // 2. HOJA PPTO BASE (Presupuesto Base)
    crearHojaPptoBase(p, inst, func) {
        const data = [];
        data.push(["REPÚBLICA BOLIVARIANA DE VENEZUELA", "", "", "", "", "", "", "", ""]);
        data.push([inst.fundacion, "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "Fecha", formatearFechaCorta(p.fecha_requisicion)]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["PRESUPUESTO BASE", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["REQUERIMIENTO:", "", "", "", "", "", "", "", ""]);
        data.push([`" ${p.objeto}”.`, "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["RENGLONES A SOLICITAR MATERIALES, SUMINISTROS, MERCANCIAS, BIENES Y/O SERVICIOS COMO PRESUPUESTO BASE", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["Cantidad", "Descripción del Renglón", "", "", "", "", "", "Precio", "Total"]);
        data.push(["", "", "", "", "", "", "", "", ""]);

        let subtotal = 0;
        const totCalculado = calcularTotalesPresupuestoBase();
        p.renglones.forEach(r => {
            const cant = parseFloat(r.cantidad) || 0;
            const prec = parseFloat(r.precio_base) || 0;
            const tot = cant * prec;
            subtotal += tot;
            const esEx = (r.es_exento !== undefined) ? !!r.es_exento : (totCalculado.ivaPorc === 0);
            const badge = esEx ? " (E - Exento)" : (totCalculado.ivaPorc > 0 ? ` (G - IVA ${totCalculado.ivaPorc}%)` : "");
            data.push([
                cant,
                r.descripcion + badge,
                "", "", "", "", "",
                prec,
                tot
            ]);
        });

        const ivaPorc = totCalculado.ivaPorc;
        const ivaMonto = totCalculado.iva;
        const totalGen = totCalculado.total;

        for (let i = 0; i < 3; i++) {
            data.push(["", "", "", "", "", "", "", "", ""]);
        }

        if (totCalculado.esMixto) {
            data.push([
                `"PRESUPUESTO BASE" DE ACUERDO A LO ESTABLECIDO EN EL ARTÍCULO Nº 59 DEL DECRETO CON RANGO, VALOR Y FUERZA DE LA LEY DE CONTRATACIONES PÚBLICAS, PUBLICADO EN LA GACETA OFICIAL DE LA REPUBLICA BOLIVARIANA DE VENEZUELA Nº 6.154 (E) EN FECHA 19/11/2014; Y EN CONCORDANCIA CON EL ARTÍCULO 93 DEL REGLAMENTO DE LA PRESENTE LEY, PUBLICADO EN LA GACETA OFICIAL DE LA REPUBLICA BOLIVARIANA DE VENEZUELA Nº 39.181 EN FECHA 19/05/2009 DECRETO PRESIDENCIAL Nº 6.708`,
                "", "", "", "",
                "Sub Total Bruto",
                "",
                totCalculado.subtotal
            ]);
            data.push(["", "", "", "", "", "Monto Exento (0% IVA)", "", totCalculado.montoExento]);
            data.push(["", "", "", "", "", "Base Imponible Gravada", "", totCalculado.baseImponible]);
            data.push(["", "", "", "", "", `Impuesto (${ivaPorc}%)`, "", ivaMonto]);
            data.push(["", "", "", "", "", "Total Presupuesto Base", "", totalGen]);
        } else if (totCalculado.cantGravados > 0 || totCalculado.iva > 0) {
            data.push([
                `"PRESUPUESTO BASE" DE ACUERDO A LO ESTABLECIDO EN EL ARTÍCULO Nº 59 DEL DECRETO CON RANGO, VALOR Y FUERZA DE LA LEY DE CONTRATACIONES PÚBLICAS, PUBLICADO EN LA GACETA OFICIAL DE LA REPUBLICA BOLIVARIANA DE VENEZUELA Nº 6.154 (E) EN FECHA 19/11/2014; Y EN CONCORDANCIA CON EL ARTÍCULO 93 DEL REGLAMENTO DE LA PRESENTE LEY, PUBLICADO EN LA GACETA OFICIAL DE LA REPUBLICA BOLIVARIANA DE VENEZUELA Nº 39.181 EN FECHA 19/05/2009 DECRETO PRESIDENCIAL Nº 6.708`,
                "", "", "", "",
                "Sub Total Base",
                "",
                subtotal
            ]);
            data.push(["", "", "", "", "", `Impuesto (${ivaPorc}%)`, "", ivaMonto]);
            data.push(["", "", "", "", "", "Total Presupuesto Base", "", totalGen]);
        } else {
            data.push([
                `"PRESUPUESTO BASE" DE ACUERDO A LO ESTABLECIDO EN EL ARTÍCULO Nº 59 DEL DECRETO CON RANGO, VALOR Y FUERZA DE LA LEY DE CONTRATACIONES PÚBLICAS, PUBLICADO EN LA GACETA OFICIAL DE LA REPUBLICA BOLIVARIANA DE VENEZUELA Nº 6.154 (E) EN FECHA 19/11/2014; Y EN CONCORDANCIA CON EL ARTÍCULO 93 DEL REGLAMENTO DE LA PRESENTE LEY, PUBLICADO EN LA GACETA OFICIAL DE LA REPUBLICA BOLIVARIANA DE VENEZUELA Nº 39.181 EN FECHA 19/05/2009 DECRETO PRESIDENCIAL Nº 6.708`,
                "", "", "", "",
                "Sub Total",
                "",
                subtotal
            ]);
            data.push(["", "", "", "", "", "Impuesto (IVA)", "", "0,00 (Exento)"]);
            data.push(["", "", "", "", "", "Total General", "", totalGen]);
        }
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "POR (UNIDAD SOLICITANTE)", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", func.director || "Lcdo. Carlos Bastidas", "", "", ""]);
        data.push(["", "", "", "", "", func.director_cargo || "DIRECTOR DE ADMINISTRACIÓN Y FINANZAS", "", "", ""]);

        const ws = XLSX.utils.aoa_to_sheet(data);
        this.setColWidths(ws, [12, 38, 12, 12, 12, 16, 12, 14, 16]);
        return ws;
    },

    // 3. HOJAS COT (Solicitud de Cotización por Empresa)
    crearHojaCotizacion(p, inst, func, empIdx = 0) {
        const emp = p.empresas[empIdx] || { nombre: "EMPRESA", rif: "", direccion: "", telefono: "", correo: "" };
        const fechaCot = p.fechas_horas.solicitud_cotizacion_fecha || p.fecha_requisicion;
        const data = [];

        data.push(["REPÚBLICA BOLIVARIANA DE VENEZUELA", "", "", "", "", "", "", "", ""]);
        data.push([inst.fundacion, "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "Fecha", formatearFechaCorta(fechaCot)]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["COMPROBANTE DE SOLICITUD DE COTIZACIÓN, OFERTA Y/O PRESUPUESTO", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["UNIDAD SOLICITANTE:", "", p.unidad_solicitante || "ADMINISTRACION", "", "", "", "", "", ""]);
        data.push(["ESPECIFICACIONES DEL REQUERIMIENTO:", "", "", "", "", "", "", "", ""]);
        data.push([`" ${p.objeto}”.`, "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["DATOS DE LA EMPRESA O RAZÓN SOCIAL", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["Nombre del Proveedor y/o Contratista:", "", "", emp.nombre, "", "", "", "RIF:", emp.rif]);
        data.push(["Dirección:", emp.direccion || "La Guaira, Estado La Guaira", "", "", "", "", "", "", ""]);
        data.push(["Teléfonos:", emp.telefono || "", "", "", "", "Email:", emp.correo || "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["Al saludarle muy cordialmente nos dirijo a usted en la oportunidad de solicitar tenga a bien cotizar, en un plazo no mayor de TRES (03) días hábiles, señalando: Disponibilidad del Bien o Material Solicitado, Condiciones de Pago, Tiempo de Entrega, Forma de Entrega. Igualmente, la oferta deberá contener el Nº RIF de la empresa, así como también, firmas autorizadas, garantía de suministro, características y/o especificaciones técnicas, y cualquier otra información adicional que considere importante para la evaluación de su oferta.", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["RENGLONES DE SOLICITUD DE COTIZACIÓN Y/O PRESUPUESTO", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["Renglón", "Descripción del Renglón", "", "", "", "", "", "Presentación", "Cantidad"]);
        data.push(["", "", "", "", "", "", "", "", ""]);

        p.renglones.forEach((r, idx) => {
            data.push([
                idx + 1,
                r.descripcion,
                "", "", "", "", "",
                r.presentacion || "UNIDAD",
                parseFloat(r.cantidad) || 0
            ]);
        });

        for (let i = 0; i < 3; i++) {
            data.push(["", "", "", "", "", "", "", "", ""]);
        }

        data.push(["", "CONDICIONES DE ENTREGA:", "", "A CONVENIR", "", "", "", "", ""]);
        data.push(["", "VALIDEZ DE LA OFERTA:", "", "MÍNIMO TRES (03) DÍAS HÁBILES", "", "", "", "", ""]);
        data.push(["", "LAPSO PARA SOLICITAR LAS ACLARATORIAS:", "", "UN (01) DÍA HÁBIL", "", "", "", "", ""]);
        data.push(["", "LUGAR PARA SOLICITAR LAS ACLARATORIAS:", "", "DIRECCION DE ADMINISTRACION", "", "", "", "", ""]);
        data.push(["", "CRITERIO DE EVALUACIÓN:", "", "ASPECTOS LEGALES, TÉCNICO, ECONÓMICOS Y FINANCIEROS", "", "", "", "", ""]);
        data.push(["", "COMPROMISO DE RESPONSABILIDAD SOCIAL:", "", "SE APLICARÁ DE ACUERDO AL MONTO A CONTRATAR", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["CONFORMACIÓN", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", ""]);
        data.push(["Elaborado por:", "", "", "Director de Administración y Finanzas", "", "", "Firma del Proveedor y/o Contratista", "", ""]);
        data.push(["Nombre:", func.asistente || "PEDRO ESCOBAR", "", func.director || "Lcdo. Carlos Bastidas", "", "", "", "", ""]);
        data.push(["Cargo:", func.asistente_cargo || "ASISTENTE ADMINISTRATIVO.", "", "", "", "", "", "", ""]);

        const ws = XLSX.utils.aoa_to_sheet(data);
        this.setColWidths(ws, [10, 36, 12, 22, 12, 10, 22, 14, 16]);
        return ws;
    },

    // 4. HOJA ANALISIS (Cuadro Comparativo e Informe Legal de Adjudicación)
    crearHojaAnalisis(p, inst, func) {
        const data = [];
        const emp1 = p.empresas[0] || { nombre: "EMPRESA 1", precios: [] };
        const emp2 = p.empresas[1] || { nombre: "EMPRESA 2", precios: [] };
        const emp3 = p.empresas[2] || { nombre: "EMPRESA 3", precios: [] };

        data.push(["REPÚBLICA BOLIVARIANA DE VENEZUELA", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push([inst.fundacion, "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push([inst.direccion_admin, "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "ANÁLISIS DE COTIZACIONES, OFERTAS Y/O PRESUPUESTOS", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["PROVEEDORES / CONTRATISTAS", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", emp1.nombre, "", "", "", emp2.nombre, "", "", "", emp3.nombre, "", "", ""]);
        data.push([
            "Reng", "Descripción del Renglón", "Pres", "Cant",
            "Precio Unitario", "Monto Neto", "IVA", "Monto Total",
            "Precio Unitario", "Monto Neto", "IVA", "Monto Total",
            "Precio Unitario", "Monto Neto", "IVA", "Monto Total"
        ]);

        let totEmp1Neto = 0, totEmp1Iva = 0, totEmp1Total = 0;
        let totEmp2Neto = 0, totEmp2Iva = 0, totEmp2Total = 0;
        let totEmp3Neto = 0, totEmp3Iva = 0, totEmp3Total = 0;
        const ivaPorc = parseFloat(p.impuesto_iva_porcentaje) || 0;

        p.renglones.forEach((r, idx) => {
            const cant = parseFloat(r.cantidad) || 0;
            const esExento = (r.es_exento !== undefined) ? !!r.es_exento : (ivaPorc === 0);

            const p1 = (emp1.precios && emp1.precios[idx] !== undefined) ? parseFloat(emp1.precios[idx]) : 0;
            const net1 = cant * p1;
            const iva1 = esExento ? 0 : (net1 * (ivaPorc / 100));
            const t1 = net1 + iva1;
            totEmp1Neto += net1; totEmp1Iva += iva1; totEmp1Total += t1;

            const p2 = (emp2.precios && emp2.precios[idx] !== undefined) ? parseFloat(emp2.precios[idx]) : 0;
            const net2 = cant * p2;
            const iva2 = esExento ? 0 : (net2 * (ivaPorc / 100));
            const t2 = net2 + iva2;
            totEmp2Neto += net2; totEmp2Iva += iva2; totEmp2Total += t2;

            const p3 = (emp3.precios && emp3.precios[idx] !== undefined) ? parseFloat(emp3.precios[idx]) : 0;
            const net3 = cant * p3;
            const iva3 = esExento ? 0 : (net3 * (ivaPorc / 100));
            const t3 = net3 + iva3;
            totEmp3Neto += net3; totEmp3Iva += iva3; totEmp3Total += t3;

            data.push([
                idx + 1,
                r.descripcion + (esExento ? " (E)" : ""),
                r.presentacion || "UND",
                cant,
                p1, net1, iva1, t1,
                p2, net2, iva2, t2,
                p3, net3, iva3, t3
            ]);
        });

        data.push([
            "", "", "", "Total:",
            "", totEmp1Neto, totEmp1Iva, totEmp1Total,
            "", totEmp2Neto, totEmp2Iva, totEmp2Total,
            "", totEmp3Neto, totEmp3Iva, totEmp3Total
        ]);

        const empAdjudicada = p.empresas.find(e => e.id === p.adjudicacion.empresa_seleccionada_id) || emp2;
        const totalAdjudicado = p.adjudicacion.empresa_seleccionada_id === 1 ? totEmp1Total : (p.adjudicacion.empresa_seleccionada_id === 3 ? totEmp3Total : totEmp2Total);
        const montoLetras = numeroALetras(totalAdjudicado);
        const fechaAnalisis = formatearFechaLegal(p.fechas_horas.analisis_fecha || p.fecha_requisicion);

        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["INFORME DE RECOMENDACIÓN, OBSERVACONES Y ADJUDICACIÓN", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push([`La unidad contratante "Dirección de Administracion y Finanzas, de la Fundacion de Altos Estudios Juridicos del Edo. Vargas" representado por el ${func.director}, a objeto de dar cumplimiento a lo establecido en el artículo 99 del Decreto con Rango, Valor y Fuerza de la Ley de Contrataciones Públicas y en concordancia con los Artículos 22 y 111 del Reglamento de la presente Ley Vigente, emite el presente informe de recomendación sobre el proceso de ${p.objeto}, en la modalidad de "CONSULTA DE PRECIOS", señalado en el artículo 96 del Decreto con Rango, Valor y Fuerza de la Ley de Contrataciones Públicas Vigente.`, "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push([`De conformidad con lo establecido en el artículo 97 del Decreto con Rango, Valor y Fuerza de la Ley de Contrataciones Públicas Vigente, se solicitó por escrito la presentación de las ofertas requeridas por este ente contratante, a TRES (03) personas jurídicas entre las cuales se enumeran: ${emp1.nombre}, ${emp2.nombre} e ${emp3.nombre}. Todas las empresas recibieron las invitaciones de Solicitud de Cotizaciones, tal como se evidencia en el expediente.`, "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push([`Para dar cumplimiento al precepto legal establecido en el artículo 95 del Decreto con Rango, Valor y Fuerza de la Ley de Contrataciones Públicas y en concordancia con el Artículo 97 del Reglamento de la presente Ley Vigente, se evaluaron tanto los aspectos legales, técnicos y económicos-financieros de cada uno de los participantes. Obteniendo como resultados, que los participantes cumplen con los criterios de calibración legal, tienen experiencia en el área con respecto al suministro de lo solicitado o requerido y poseen la capacidad financiera estimada y aceptable según el análisis de sus Registros Mercantiles.`, "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push([`Una vez realizado el análisis de los aspectos antes mencionados y tomando en referencia las especificaciones requeridas por esta Fundacion, se recomienda adjudicar el presente proceso a la empresa ${empAdjudicada.nombre}, de acuerdo a lo establecido en el artículo 109 del Decreto con Rango, Valor y Fuerza de la Ley de Contrataciones Públicas Vigente, por considerar la oferta más conveniente a los intereses de este órgano ya que cumple con los requisitos solicitados.`, "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push([`No obstante, se somete a estudio, consideración y aprobación de la Máxima Autoridad del Órgano ${func.maxima_autoridad}, de conformidad a lo establecido en el artículo 110 del Decreto con Rango, Valor y Fuerza de la Ley de Contrataciones Públicas Vigente, otorgar la adjudicación a la empresa “${empAdjudicada.nombre}”, por un monto de ${montoLetras} (Bs ${formatearBs(totalAdjudicado)})${ivaPorc > 0 ? ` (incluyendo el ${ivaPorc}% de I.V.A.)` : ' (exento de I.V.A.)'}.`, "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push([`Sin menoscabo de velar por la transparencia y el principio de eficiencia, eficacia y efectividad y la economía de la Institución y no incurrir en un hecho generado de responsabilidad administrativa señalado en el artículo 91, numeral 10 de la Ley de la Contraloría General de la República y del Sistema Nacional del Control Fiscal.`, "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push([`En Macuto, ${fechaAnalisis}.`, "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["CONFORMACIÓN", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push([`${func.director} - ${func.director_cargo}`, "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);

        const ws = XLSX.utils.aoa_to_sheet(data);
        this.setColWidths(ws, [6, 32, 10, 8, 14, 14, 8, 14, 14, 14, 8, 14, 14, 14, 8, 14]);
        return ws;
    },

    // 5. HOJA FORMATO DE ORDEN (Orden de Compra o Servicio)
    crearHojaFormatoOrden(p, inst, func) {
        const oc = p.orden_compra;
        const empAdjudicada = p.empresas.find(e => e.id === p.adjudicacion.empresa_seleccionada_id) || p.empresas[1] || p.empresas[0];
        const data = [];

        data.push(["REPÚBLICA BOLIVARIANA DE VENEZUELA", "", "", "", "", "", "", "", "", "", "", "", "1.", "ORDEN DE COMPRA O SERVICIO", "", "", ""]);
        data.push([inst.fundacion, "", "", "", "", "", "", "", "", "", "", "", "", oc.tipo === 'COMPRAS' ? "[ X ] COMPRAS" : "[   ] COMPRAS", "", "", ""]);
        data.push([inst.direccion_admin, "", "", "", "", "", "", "", "", "", "", "", "", oc.tipo === 'SERVICIO' ? "[ X ] SERVICIO" : "[   ] SERVICIO", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["2. PROVEEDOR O CONTRATISTA:", "", "", "", empAdjudicada.nombre, "", "", "", "", "", "", "", "3. Nº ORDEN:", oc.numero_orden || "OC-004", "4. FECHA:", formatearFechaCorta(p.fechas_horas.orden_compra_fecha), ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["5. DIRECCIÓN FISCAL DEL PROVEEDOR O CONTRATISTA:", "", "", "", empAdjudicada.direccion || "La Guaira, Edo. La Guaira", "", "", "", "", "", "", "", "6. REQUISICIÓN:", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "Nº DOC:", p.numero_requisicion || "007-2026", "FECHA:", formatearFechaCorta(p.fecha_requisicion), ""]);
        data.push(["7. TELÉFONO Y CORREO ELECTRÓNICO:", "", "", "", `${empAdjudicada.telefono || ''} - ${empAdjudicada.correo || ''}`, "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "9. REGISTRO:", "", "", "", ""]);
        data.push(["8. ESPECIFICACIONES DE LA ORDEN:", "", "", "", `"${p.objeto}”.`, "", "", "", "", "", "", "", "RIF:", empAdjudicada.rif, "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["10. LUGAR DE ENTREGA:", "", "", "", oc.lugar_entrega || "AVENIDA ÁLAMO, QUINTA ELIZABETH, SEDE ADMINISTRATIVA DE LA FUNDACIÓN", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["11. CÓDIGO PRESUPUESTARIO:", "", "", "", "", "", "", "", "", "12. FORMA DE PAGO:", "", "", "", "", "", "", ""]);
        data.push(["SEC-PROG-ACT", "", "PAR", "GEN", "ESP", "SUB- ESP", "MONTO EN Bs.", "", "", oc.forma_pago || "ABONO EN CUENTA", "", "", "", "", "", "", ""]);

        let subtotal = 0;
        const preciosEmp = empAdjudicada.precios || [];
        p.renglones.forEach((r, idx) => {
            const cant = parseFloat(r.cantidad) || 0;
            const prec = (preciosEmp[idx] !== undefined) ? parseFloat(preciosEmp[idx]) : (parseFloat(r.precio_base) || 0);
            subtotal += cant * prec;
        });

        const empAdjudicadaIdx = p.empresas.findIndex(e => e.id === (p.adjudicacion.empresa_seleccionada_id || empAdjudicada.id));
        const totAdjudicado = calcularTotalesEmpresa(empAdjudicadaIdx >= 0 ? empAdjudicadaIdx : 1);
        subtotal = totAdjudicado.subtotal;
        const ivaPorc = totAdjudicado.ivaPorc;
        const ivaMonto = totAdjudicado.iva;
        const totalGen = totAdjudicado.total;

        const partidas = obtenerPartidasPresupuestarias();
        const mapaTotales = calcularTotalesPorPartida(empAdjudicadaIdx >= 0 ? empAdjudicadaIdx : 1);

        partidas.forEach((part, idx) => {
            const des = desglosarCodigoPresupuestario(part.codigo || '');
            let totPartida = (mapaTotales[part.id] && typeof mapaTotales[part.id].total === 'number')
                ? mapaTotales[part.id].total
                : (partidas.length === 1 ? totalGen : 0);

            if (idx === 0) {
                data.push([oc.sec_prog_act || "01-01-52", "", des.par || oc.par || "402", des.gen || oc.gen || "01", des.esp || oc.esp || "01", des.sub_esp || oc.sub_esp || "00", totPartida, "", "", oc.forma_pago || "CHEQUE / CARTA CREDITO", "", "", "14. ENTREGA:", "TOTAL [ X ]", "PARCIAL [ ]", "", ""]);
            } else {
                data.push([oc.sec_prog_act || "01-01-52", "", des.par || oc.par || "402", des.gen || oc.gen || "01", des.esp || oc.esp || "01", des.sub_esp || oc.sub_esp || "00", totPartida, "", "", "", "", "", "", "", "", "", ""]);
            }
        });

        data.push(["", "", "", "", "", "", "", "", "", "13. SEGURO: NO [ X ]", "", "", "15. TIEMPO:", oc.tiempo_entrega || "INMEDIATA", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "CONDICIONES:", oc.condiciones_entrega || "A CONVENIR", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["16. ESPECIFICACIONES DE LA COMPRA Y/O SERVICIO:", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["RENGLÓN", "DESCRIPCIÓN", "", "", "", "", "", "", "", "UNIDAD DE MEDIDA", "", "CANTIDAD", "PRECIO UNITARIO (Bs.)", "", "TOTAL (Bs.)", "", ""]);

        p.renglones.forEach((r, idx) => {
            const cant = parseFloat(r.cantidad) || 0;
            const prec = (preciosEmp[idx] !== undefined) ? parseFloat(preciosEmp[idx]) : (parseFloat(r.precio_base) || 0);
            const tot = cant * prec;
            const esExento = (r.es_exento !== undefined) ? !!r.es_exento : (ivaPorc === 0);
            data.push([
                idx + 1,
                r.descripcion + (esExento ? " (E)" : ""),
                "", "", "", "", "", "", "",
                r.presentacion || "UNIDAD",
                "",
                cant,
                prec,
                "",
                tot,
                "", ""
            ]);
        });

        for (let i = 0; i < 2; i++) {
            data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        }

        data.push(["17. MONTO TOTAL EN LETRAS:", "", "", "", "", "", "", "", "", "", "", "", "18. SUBTOTAL:", "", (totAdjudicado.baseImponible > 0 ? totAdjudicado.baseImponible : subtotal), "", ""]);
        data.push([numeroALetras(totalGen), "", "", "", "", "", "", "", "", "", "", "", "19. EXENTO IVA:", "", totAdjudicado.montoExento, "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", `20. IVA (${ivaPorc}%):`, "", ivaMonto, "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "21. TOTAL GENERAL:", "", totalGen, "", ""]);
        data.push(["25. MODALIDAD DE LA CONTRATACIÓN:", "", "", "", "", "", "", "", "", "26. CLÁUSULA ESPECIAL:", "", "", "", "", "", "", ""]);
        data.push([
            `LA MODALIDAD APLICADA PARA LA ADQUISICIÓN ES "${(p.tipo_proceso || 'CONSULTA DE PRECIOS').toUpperCase()}" DE ACUERDO A LO ESTABLECIDO EN EL ARTÍCULO 96 DEL DECRETO CON RANGO, VALOR Y FUERZA DE LA LEY DE CONTRATACIONES PÚBLICAS, PUBLICADO EN LA GACETA OFICIAL DE LA REPÚBLICA BOLIVARIANA DE VENEZUELA Nº 6.154 (E) EN FECHA 19/11/2014; Y EN CONCORDANCIA CON EL ARTÍCULO 109 DEL REGLAMENTO DE LA PRESENTE LEY, PUBLICADO EN LA GACETA OFICIAL DE LA REPÚBLICA BOLIVARIANA DE VENEZUELA Nº 39.181 EN FECHA 19/05/2009 DECRETO PRESIDENCIAL Nº 6.708.`,
            "", "", "", "", "", "", "", "",
            "EL ORGANISMO SE RESERVA EL DERECHO DE ANULAR UNILATERALMENTE LA PRESENTE ORDEN DE CONFORMIDAD CON LO DISPUESTO EN EL REGLAMENTO QUE RIGE LA MATERIA.",
            "", "", "", "", "", "", ""
        ]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["28. CONFORMACIÓN Y FUNCIONARIOS AUTORIZADOS:", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push(["ELABORADO:", "", "", "VERIFICADO:", "", "", "AUTORIZADO:", "", "", "RECIBIDO Y CONFORME:", "", "", "", "", "", "", ""]);
        data.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
        data.push([
            func.asistente || "PEDRO ESCOBAR", "", "",
            func.director || "LCDO. CARLOS BASTIDAS", "", "",
            func.maxima_autoridad || "ABOGADO ALBERTO BELLORÍN", "", "",
            empAdjudicada ? empAdjudicada.nombre : "PROVEEDOR ADJUDICADO", "", "", "", "", "", "", ""
        ]);
        data.push([
            "POR ASISTENTE ADMINISTRATIVO", "", "",
            "POR DIRECCIÓN DE ADMINISTRACIÓN", "", "",
            "POR PRESIDENCIA DE LA FUNDACIÓN", "", "",
            `RIF: ${empAdjudicada ? empAdjudicada.rif : ""}`, "", "", "", "", "", "", ""
        ]);

        const ws = XLSX.utils.aoa_to_sheet(data);
        this.setColWidths(ws, [8, 32, 8, 8, 8, 8, 14, 6, 6, 16, 6, 10, 16, 12, 16, 6, 6]);
        return ws;
    },

    // Generar el Libro Consolidado con todas las 7 hojas de GENERICO 2
    generarLibroConsolidado() {
        if (typeof XLSX === 'undefined') {
            throw new Error("Librería SheetJS (XLSX) no está cargada en el navegador.");
        }
        const p = appState.proceso;
        const inst = appState.institucion;
        const func = appState.funcionarios;

        const wb = XLSX.utils.book_new();

        const wsSol = this.crearHojaSOL(p, inst, func);
        XLSX.utils.book_append_sheet(wb, wsSol, "SOL");

        const wsPpto = this.crearHojaPptoBase(p, inst, func);
        XLSX.utils.book_append_sheet(wb, wsPpto, "PPTO  BASE");

        const wsCot1 = this.crearHojaCotizacion(p, inst, func, 0);
        XLSX.utils.book_append_sheet(wb, wsCot1, "COT 1");

        const wsCot2 = this.crearHojaCotizacion(p, inst, func, 1);
        XLSX.utils.book_append_sheet(wb, wsCot2, "COT 1 (2)");

        const wsCot3 = this.crearHojaCotizacion(p, inst, func, 2);
        XLSX.utils.book_append_sheet(wb, wsCot3, "COT 1 (3)");

        const wsAnalisis = this.crearHojaAnalisis(p, inst, func);
        XLSX.utils.book_append_sheet(wb, wsAnalisis, "ANALISIS");

        const wsOrden = this.crearHojaFormatoOrden(p, inst, func);
        XLSX.utils.book_append_sheet(wb, wsOrden, "FORMATO DE ORDEN");

        return wb;
    },

    // Generar un libro individual para un paso específico de tipo Excel
    generarLibroPaso(stepNum) {
        if (typeof XLSX === 'undefined') {
            throw new Error("Librería SheetJS (XLSX) no está cargada en el navegador.");
        }
        const p = appState.proceso;
        const inst = appState.institucion;
        const func = appState.funcionarios;

        const wb = XLSX.utils.book_new();

        switch (parseInt(stepNum, 10)) {
            case 1: { // Requisición
                const ws = this.crearHojaSOL(p, inst, func);
                XLSX.utils.book_append_sheet(wb, ws, "REQUISICION");
                break;
            }
            case 3: { // Presupuesto Base
                const ws = this.crearHojaPptoBase(p, inst, func);
                XLSX.utils.book_append_sheet(wb, ws, "PPTO_BASE");
                break;
            }
            case 6: { // Solicitudes de Cotización (3 Empresas)
                const ws1 = this.crearHojaCotizacion(p, inst, func, 0);
                XLSX.utils.book_append_sheet(wb, ws1, "COT_EMPRESA_1");
                const ws2 = this.crearHojaCotizacion(p, inst, func, 1);
                XLSX.utils.book_append_sheet(wb, ws2, "COT_EMPRESA_2");
                const ws3 = this.crearHojaCotizacion(p, inst, func, 2);
                XLSX.utils.book_append_sheet(wb, ws3, "COT_EMPRESA_3");
                break;
            }
            case 8: { // Análisis de Precios y Recomendaciones
                const ws = this.crearHojaAnalisis(p, inst, func);
                XLSX.utils.book_append_sheet(wb, ws, "ANALISIS_PRECIOS");
                break;
            }
            case 10: { // Formato de Orden de Compra/Servicio
                const ws = this.crearHojaFormatoOrden(p, inst, func);
                XLSX.utils.book_append_sheet(wb, ws, "ORDEN_COMPRA_SERVICIO");
                break;
            }
            default: {
                throw new Error(`El paso ${stepNum} no corresponde a un archivo Excel.`);
            }
        }

        return wb;
    },

    // Descargar directamente en el navegador un archivo .xlsx de un paso
    descargarExcelPaso(stepNum, nombreArchivo = "") {
        const wb = this.generarLibroPaso(stepNum);
        const reqNum = appState.proceso.numero_requisicion || "007-2026";
        const ocNum = appState.proceso.orden_compra.numero_orden || "OC-004";

        if (!nombreArchivo) {
            const nombres = {
                1: `01_Requisicion_Bienes_Servicios_${reqNum}.xlsx`,
                3: `03_Presupuesto_Base_${reqNum}.xlsx`,
                6: `06_Solicitudes_Cotizacion_3Empresas_${reqNum}.xlsx`,
                8: `08_Analisis_Precios_Recomendaciones_${reqNum}.xlsx`,
                10: `10_Orden_Compra_Servicio_${ocNum}.xlsx`
            };
            nombreArchivo = nombres[stepNum] || `Paso_${stepNum}.xlsx`;
        }

        XLSX.writeFile(wb, nombreArchivo);
    },

    // Descargar el libro consolidado completo de Excel
    descargarLibroConsolidadoCompleto(nombreArchivo = "") {
        const wb = this.generarLibroConsolidado();
        const reqNum = appState.proceso.numero_requisicion || "007-2026";
        if (!nombreArchivo) {
            nombreArchivo = `Expediente_Financiero_Tablas_${reqNum}.xlsx`;
        }
        XLSX.writeFile(wb, nombreArchivo);
    },

    // Obtener ArrayBuffer de un libro para JSZip
    obtenerArrayBuffer(wb) {
        return XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    }
};
