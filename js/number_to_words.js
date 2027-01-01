/**
 * SIGELIC - Conversor de Números, Monedas y Fechas a formato Legal Venezolano
 */

function numeroALetras(monto, incluirCentimos = true) {
    if (monto === null || monto === undefined || isNaN(monto)) return "CERO BOLIVARES";
    
    monto = parseFloat(monto);
    const partes = monto.toFixed(2).split(".");
    let entero = parseInt(partes[0], 10);
    let centimos = partes[1] || "00";

    if (entero === 0) {
        return incluirCentimos ? `CERO BOLIVARES CON ${centimos}/100 CENTIMOS` : "CERO";
    }

    function unidades(num) {
        switch (num) {
            case 1: return "UN";
            case 2: return "DOS";
            case 3: return "TRES";
            case 4: return "CUATRO";
            case 5: return "CINCO";
            case 6: return "SEIS";
            case 7: return "SIETE";
            case 8: return "OCHO";
            case 9: return "NUEVE";
            default: return "";
        }
    }

    function decenasYUnidades(num) {
        if (num < 10) return unidades(num);
        if (num === 10) return "DIEZ";
        if (num === 11) return "ONCE";
        if (num === 12) return "DOCE";
        if (num === 13) return "TRECE";
        if (num === 14) return "CATORCE";
        if (num === 15) return "QUINCE";
        if (num < 20) return "DIECI" + unidades(num - 10);
        if (num === 20) return "VEINTE";
        if (num < 30) return "VEINTI" + unidades(num - 20);
        
        let dec = Math.floor(num / 10);
        let uni = num % 10;
        let decText = "";
        switch (dec) {
            case 3: decText = "TREINTA"; break;
            case 4: decText = "CUARENTA"; break;
            case 5: decText = "CINCUENTA"; break;
            case 6: decText = "SESENTA"; break;
            case 7: decText = "SETENTA"; break;
            case 8: decText = "OCHENTA"; break;
            case 9: decText = "NOVENTA"; break;
        }
        return uni > 0 ? `${decText} Y ${unidades(uni)}` : decText;
    }

    function centenas(num) {
        if (num === 100) return "CIEN";
        if (num > 100 && num < 200) return "CIENTO " + decenasYUnidades(num - 100);
        let cent = Math.floor(num / 100);
        let resto = num % 100;
        let centText = "";
        switch (cent) {
            case 1: centText = "CIENTO"; break;
            case 2: centText = "DOSCIENTOS"; break;
            case 3: centText = "TRESCIENTOS"; break;
            case 4: centText = "CUATROCIENTOS"; break;
            case 5: centText = "QUINIENTOS"; break;
            case 6: centText = "SEISCIENTOS"; break;
            case 7: centText = "SETECIENTOS"; break;
            case 8: centText = "OCHOCIENTOS"; break;
            case 9: centText = "NOVECIENTOS"; break;
            default: return decenasYUnidades(resto);
        }
        return resto > 0 ? `${centText} ${decenasYUnidades(resto)}` : centText;
    }

    let millones = Math.floor(entero / 1000000);
    let miles = Math.floor((entero % 1000000) / 1000);
    let restoEntero = entero % 1000;

    let resultado = "";

    if (millones > 0) {
        if (millones === 1) resultado += "UN MILLON";
        else resultado += centenas(millones) + " MILLONES";
    }

    if (miles > 0) {
        if (resultado !== "") resultado += " ";
        if (miles === 1) resultado += "MIL";
        else resultado += centenas(miles) + " MIL";
    }

    if (restoEntero > 0) {
        if (resultado !== "") resultado += " ";
        resultado += centenas(restoEntero);
    }

    resultado = resultado.trim();

    if (incluirCentimos) {
        return `${resultado} BOLIVARES CON ${centimos}/100 CENTIMOS`;
    }
    return resultado;
}

function numeroAPalabraSimple(n) {
    const palabras = {
        1: "un", 2: "dos", 3: "tres", 4: "cuatro", 5: "cinco",
        6: "seis", 7: "siete", 8: "ocho", 9: "nueve", 10: "diez",
        11: "once", 12: "doce", 13: "trece", 14: "catorce", 15: "quince",
        16: "dieciséis", 17: "diecisiete", 18: "dieciocho", 19: "diecinueve", 20: "veinte",
        21: "veintiuno", 22: "veintidós", 23: "veintitrés", 24: "veinticuatro", 25: "veinticinco",
        26: "veintiséis", 27: "veintisiete", 28: "veintiocho", 29: "veintinueve", 30: "treinta",
        31: "treinta y uno", 32: "treinta y dos", 33: "treinta y tres", 34: "treinta y cuatro", 35: "treinta y cinco",
        36: "treinta y seis", 37: "treinta y siete", 38: "treinta y ocho", 39: "treinta y nueve", 40: "cuarenta",
        41: "cuarenta y uno", 42: "cuarenta y dos", 43: "cuarenta y tres", 44: "cuarenta y cuatro", 45: "cuarenta y cinco",
        46: "cuarenta y seis", 47: "cuarenta y siete", 48: "cuarenta y ocho", 49: "cuarenta y nueve", 50: "cincuenta",
        51: "cincuenta y uno", 52: "cincuenta y dos", 53: "cincuenta y tres", 54: "cincuenta y cuatro", 55: "cincuenta y cinco",
        56: "cincuenta y seis", 57: "cincuenta y siete", 58: "cincuenta y ocho", 59: "cincuenta y nueve"
    };
    return palabras[n] || n.toString();
}

const NOMBRES_MESES = [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
];

function formatearFechaLegal(fechaStr) {
    if (!fechaStr) return "";
    const f = new Date(fechaStr + "T00:00:00");
    if (isNaN(f.getTime())) return fechaStr;
    const dia = f.getDate();
    const mes = NOMBRES_MESES[f.getMonth()];
    const anio = f.getFullYear();
    const diaPalabra = numeroAPalabraSimple(dia);
    return `a los ${diaPalabra} (${dia < 10 ? '0' + dia : dia}) días del mes de ${mes} de ${anio}`;
}

function formatearFechaCorta(fechaStr) {
    if (!fechaStr) return "";
    const [y, m, d] = fechaStr.split("-");
    if (!d || !m || !y) return fechaStr;
    return `${d}/${m}/${y}`;
}

function formatearFechaCiudad(ciudad, fechaStr) {
    if (!fechaStr) return ciudad || "";
    const f = new Date(fechaStr + "T00:00:00");
    if (isNaN(f.getTime())) return fechaStr;
    const dia = f.getDate();
    const mes = NOMBRES_MESES[f.getMonth()];
    const anio = f.getFullYear();
    return `${ciudad}, ${dia < 10 ? '0' + dia : dia} de ${mes} del ${anio}`;
}

function formatearHoraLegal(horaStr) {
    if (!horaStr) return "";
    const [hStr, mStr] = horaStr.split(":");
    let h = parseInt(hStr, 10);
    const m = parseInt(mStr, 10);
    const ampm = h >= 12 ? "p.m." : "a.m.";
    const h12 = h % 12 === 0 ? 12 : h % 12;

    const horasPalabras = {
        1: "la una", 2: "las dos", 3: "las tres", 4: "las cuatro", 5: "las cinco",
        6: "las seis", 7: "las siete", 8: "las ocho", 9: "las nueve", 10: "las diez",
        11: "las once", 12: "las doce"
    };

    let minutosTexto = "";
    if (m === 0) minutosTexto = "en punto";
    else if (m === 15) minutosTexto = "y cuarto";
    else if (m === 30) minutosTexto = "y media";
    else minutosTexto = "y " + numeroAPalabraSimple(m);

    let periodo = h < 12 ? "de la mañana" : (h < 18 ? "de la tarde" : "de la noche");
    let h12Padded = h12 < 10 ? "0" + h12 : h12;
    let mPadded = m < 10 ? "0" + m : m;

    return `siendo ${horasPalabras[h12]} ${minutosTexto} ${periodo} (${h12Padded}:${mPadded} ${ampm})`;
}

function formatearBs(num) {
    if (num === null || num === undefined || isNaN(num)) return "0,00";
    return parseFloat(num).toLocaleString("es-VE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}
