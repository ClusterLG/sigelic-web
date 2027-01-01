/**
 * SIGELIC - Estado y Gestión de Datos
 * Precargado con el caso oficial de referencia (Requisición 007-2026)
 */

// Partidas Presupuestarias Más Frecuentes / Preferidas del Licenciado (Gobernación La Guaira 2026)
const PARTIDAS_PREFERIDAS_LICENCIADO = [
    {
        codigo: "4.02.01.01.00",
        nombre: "Alimentos y bebidas para personas",
        icono: "🍞",
        etiqueta: "Alimentos y Bebidas",
        detalle: "Marcada con ✓ | Saldo 2026: Bs. 3.393.100"
    },
    {
        codigo: "4.02.05.03.00",
        nombre: "Productos de papel y cartón para oficina",
        icono: "📄",
        etiqueta: "Papel y Cartón Oficina",
        detalle: "Marcada con [ 48 | Saldo 2026: Bs. 5.200.000"
    },
    {
        codigo: "4.02.06.03.00",
        nombre: "Tintas, pinturas y colorantes",
        icono: "🎨",
        etiqueta: "Tintas y Pinturas",
        detalle: "Marcada con ✓ | Saldo 2026: Bs. 804.000"
    },
    {
        codigo: "4.02.04.03.00",
        nombre: "Cauchos y tripas para vehículos",
        icono: "🛞",
        etiqueta: "Cauchos / Vehículos",
        detalle: "Presupuesto 2026: Bs. 456.000"
    },
    {
        codigo: "4.02.06.06.00",
        nombre: "Combustibles y lubricantes",
        icono: "⛽",
        etiqueta: "Combustibles",
        detalle: "Presupuesto 2026: Bs. 240.000"
    },
    {
        codigo: "4.02.06.05.00",
        nombre: "Productos de tocador",
        icono: "🧼",
        etiqueta: "Productos de Tocador",
        detalle: "Presupuesto 2026: Bs. 146.400"
    },
    {
        codigo: "4.02.05.01.00",
        nombre: "Pulpa de madera, papel y cartón",
        icono: "📦",
        etiqueta: "Pulpa, Papel y Cartón",
        detalle: "Presupuesto 2026: Bs. 818.400"
    },
    {
        codigo: "4.02.02.05.00",
        nombre: "Piedra, arcilla, arena y tierra",
        icono: "🧱",
        etiqueta: "Arena, Piedra y Tierra",
        detalle: "Presupuesto 2026: Bs. 76.800"
    },
    {
        codigo: "4.02.10.02.00",
        nombre: "Materiales y útiles de limpieza y aseo",
        icono: "🧹",
        etiqueta: "Limpieza y Aseo",
        detalle: "Aseo y desinfección institucional"
    },
    {
        codigo: "4.02.10.05.00",
        nombre: "Útiles de escritorio, oficina y materiales de instrucción",
        icono: "📎",
        etiqueta: "Útiles de Oficina",
        detalle: "Materiales de escritorio y oficina"
    },
    {
        codigo: "4.02.10.08.00",
        nombre: "Materiales para equipos de computación",
        icono: "💾",
        etiqueta: "Insumos Computación",
        detalle: "Consumibles de computación y toners"
    },
    {
        codigo: "4.04.09.01.00",
        nombre: "Mobiliario y equipos de oficina",
        icono: "🪑",
        etiqueta: "Mobiliario de Oficina",
        detalle: "Muebles, sillas, escritorios y archivadores"
    },
    {
        codigo: "4.04.09.02.00",
        nombre: "Equipos de computación",
        icono: "💻",
        etiqueta: "Equipos de Computación",
        detalle: "Computadoras, laptops, impresoras y servidores"
    },
    {
        codigo: "4.03.11.07.00",
        nombre: "Conservación y reparaciones menores de máquinas, muebles y equipos de oficina",
        icono: "🔧",
        etiqueta: "Mantenimiento Equipos",
        detalle: "Reparaciones menores y mantenimiento"
    },
    {
        codigo: "4.03.06.01.00",
        nombre: "Fletes y embalajes",
        icono: "🚚",
        etiqueta: "Fletes y Encomiendas",
        detalle: "Transporte y fletes de bienes"
    },
    {
        codigo: "4.01.08.01.00",
        nombre: "Prestaciones sociales e indemnizaciones al personal empleado",
        icono: "👥",
        etiqueta: "Prestaciones Empleados",
        detalle: "Marcada con ✓ | Saldo 2026: Bs. 30.330"
    },
    {
        codigo: "4.01.08.07.00",
        nombre: "Prestaciones sociales e indemnizaciones al personal de alto nivel y de dirección",
        icono: "👔",
        etiqueta: "Prestaciones Dirección",
        detalle: "Marcada con ✓ | Saldo 2026: Bs. 12.261"
    },
    {
        codigo: "4.01.06.13.00",
        nombre: "Aporte patronal al fondo de ahorro obligatorio para la vivienda al personal obrero",
        icono: "🏠",
        etiqueta: "FAOV Obrero",
        detalle: "Marcada con ✓ | Vivienda personal obrero"
    },
    {
        codigo: "4.01.06.26.00",
        nombre: "Aporte patronal al fondo de ahorro obligatorio para la vivienda por personal contratado",
        icono: "🏠",
        etiqueta: "FAOV Contratado",
        detalle: "Marcada con ✓ | Vivienda contratados"
    },
    {
        codigo: "4.01.06.42.00",
        nombre: "Aporte patronal al fondo de ahorro obligatorio para la vivienda por personal de alto nivel y de dirección",
        icono: "🏠",
        etiqueta: "FAOV Alto Nivel",
        detalle: "Marcada con ✓ | Vivienda directivos"
    }
];

// Catálogo Oficial de Partidas Presupuestarias ONAPRE 2022 (G.O. 6.682 Extraordinario)
const CATALOGO_PARTIDAS_ONAPRE = [
    {
        categoria: "4.01.06 - Aportes Patronales (FAOV, IVSS, Jubilaciones)",
        partidas: [
            { codigo: "4.01.06.13.00", nombre: "Aporte patronal al fondo de ahorro obligatorio para la vivienda al personal obrero" },
            { codigo: "4.01.06.25.00", nombre: "Aporte legal al Instituto Venezolano de los Seguros Sociales (IVSS) por personal contratado" },
            { codigo: "4.01.06.26.00", nombre: "Aporte patronal al fondo de ahorro obligatorio para la vivienda por personal contratado" },
            { codigo: "4.01.06.27.00", nombre: "Aporte patronal al fondo contributivo del régimen prestacional de empleo al personal contratado" },
            { codigo: "4.01.06.28.00", nombre: "Aporte patronal al fondo de jubilaciones por personal contratado" },
            { codigo: "4.01.06.39.00", nombre: "Aporte patronal al Instituto Venezolano de los Seguros Sociales (IVSS) por personal de alto nivel y de dirección" },
            { codigo: "4.01.06.41.00", nombre: "Aporte patronal al fondo de jubilaciones por personal de alto nivel y de dirección" },
            { codigo: "4.01.06.42.00", nombre: "Aporte patronal al fondo de ahorro obligatorio para la vivienda por personal de alto nivel y de dirección" },
            { codigo: "4.01.06.43.00", nombre: "Aporte patronal al fondo contributivo del régimen prestacional de empleo por personal de alto nivel y de dirección" }
        ]
    },
    {
        categoria: "4.01.07 - Subvenciones y Asistencia al Personal (Cajas de Ahorro)",
        partidas: [
            { codigo: "4.01.07.07.00", nombre: "Aporte patronal a cajas de ahorro al personal empleado" },
            { codigo: "4.01.07.23.00", nombre: "Aporte patronal a cajas de ahorro al personal obrero" },
            { codigo: "4.01.07.68.00", nombre: "Aporte patronal a cajas de ahorro por personal de alto nivel y de dirección" },
            { codigo: "4.01.07.80.00", nombre: "Aporte patronal a cajas de ahorro por personal contratado" },
            { codigo: "4.01.07.95.00", nombre: "Otras subvenciones al personal de alto nivel y de dirección" },
            { codigo: "4.01.07.96.00", nombre: "Otras subvenciones al personal empleado" },
            { codigo: "4.01.07.97.00", nombre: "Otras subvenciones al personal obrero" },
            { codigo: "4.01.07.99.00", nombre: "Otras subvenciones al personal contratado" }
        ]
    },
    {
        categoria: "4.01.08 - Prestaciones Sociales e Indemnizaciones al Personal",
        partidas: [
            { codigo: "4.01.08.01.00", nombre: "Prestaciones sociales e indemnizaciones al personal empleado" },
            { codigo: "4.01.08.02.00", nombre: "Prestaciones sociales e indemnizaciones al personal obrero" },
            { codigo: "4.01.08.03.00", nombre: "Prestaciones sociales e indemnizaciones al personal contratado" },
            { codigo: "4.01.08.07.00", nombre: "Prestaciones sociales e indemnizaciones al personal de alto nivel y de dirección" }
        ]
    },
    {
        categoria: "4.02.01 - Alimentos, Bebidas y Productos Agropecuarios",
        partidas: [
            { codigo: "4.02.01.01.00", nombre: "Alimentos y bebidas para personas" },
            { codigo: "4.02.01.02.00", nombre: "Alimentos para animales" },
            { codigo: "4.02.01.03.00", nombre: "Productos agrícolas y pecuarios" },
            { codigo: "4.02.01.04.00", nombre: "Productos de la caza y pesca" },
            { codigo: "4.02.01.99.00", nombre: "Otros productos alimenticios y agropecuarios" }
        ]
    },
    {
        categoria: "4.02.02 - Minerales, Carbón, Gas, Petróleo y Arena",
        partidas: [
            { codigo: "4.02.02.01.00", nombre: "Carbón mineral" },
            { codigo: "4.02.02.02.00", nombre: "Petróleo crudo y gas natural" },
            { codigo: "4.02.02.03.00", nombre: "Mineral de hierro" },
            { codigo: "4.02.02.04.00", nombre: "Mineral no ferroso" },
            { codigo: "4.02.02.05.00", nombre: "Piedra, arcilla, arena y tierra" },
            { codigo: "4.02.02.06.00", nombre: "Mineral para la fabricación de productos químicos" },
            { codigo: "4.02.02.07.00", nombre: "Sal para uso industrial" },
            { codigo: "4.02.02.99.00", nombre: "Otros productos de minas, canteras y yacimientos" }
        ]
    },
    {
        categoria: "4.02.03 - Textiles, Prendas de Vestir y Calzado",
        partidas: [
            { codigo: "4.02.03.01.00", nombre: "Textiles" },
            { codigo: "4.02.03.02.00", nombre: "Prendas de vestir" },
            { codigo: "4.02.03.03.00", nombre: "Calzados" },
            { codigo: "4.02.03.99.00", nombre: "Otros productos textiles y vestuarios" }
        ]
    },
    {
        categoria: "4.02.04 - Cuero, Caucho y Neumáticos para Vehículos",
        partidas: [
            { codigo: "4.02.04.01.00", nombre: "Cueros y pieles" },
            { codigo: "4.02.04.02.00", nombre: "Productos de cuero y sucedáneos del cuero" },
            { codigo: "4.02.04.03.00", nombre: "Cauchos y tripas para vehículos" },
            { codigo: "4.02.04.99.00", nombre: "Otros productos de cuero y caucho" }
        ]
    },
    {
        categoria: "4.02.05 - Papel, Cartón, Libros e Impresos de Oficina",
        partidas: [
            { codigo: "4.02.05.01.00", nombre: "Pulpa de madera, papel y cartón" },
            { codigo: "4.02.05.02.00", nombre: "Envases y cajas de papel y cartón" },
            { codigo: "4.02.05.03.00", nombre: "Productos de papel y cartón para oficina" },
            { codigo: "4.02.05.04.00", nombre: "Libros, revistas y periódicos" },
            { codigo: "4.02.05.05.00", nombre: "Material de enseñanza" },
            { codigo: "4.02.05.06.00", nombre: "Productos de papel y cartón para computación" },
            { codigo: "4.02.05.07.00", nombre: "Productos de papel y cartón para la imprenta y reproducción" },
            { codigo: "4.02.05.99.00", nombre: "Otros productos de pulpa, papel y cartón" }
        ]
    },
    {
        categoria: "4.02.06 - Químicos, Pinturas, Medicinas y Combustibles",
        partidas: [
            { codigo: "4.02.06.01.00", nombre: "Sustancias químicas y de uso industrial" },
            { codigo: "4.02.06.02.00", nombre: "Abonos, plaguicidas y otros" },
            { codigo: "4.02.06.03.00", nombre: "Tintas, pinturas y colorantes" },
            { codigo: "4.02.06.04.00", nombre: "Productos farmacéuticos y medicamentos" },
            { codigo: "4.02.06.05.00", nombre: "Productos de tocador" },
            { codigo: "4.02.06.06.00", nombre: "Combustibles y lubricantes" },
            { codigo: "4.02.06.07.00", nombre: "Productos diversos derivados del petróleo y del carbón" },
            { codigo: "4.02.06.08.00", nombre: "Productos plásticos" },
            { codigo: "4.02.06.09.00", nombre: "Mezclas explosivas" },
            { codigo: "4.02.06.99.00", nombre: "Otros productos de la industria química y conexos" }
        ]
    },
    {
        categoria: "4.02.07 - Vidrio, Cemento, Cal, Yeso y Cerámica",
        partidas: [
            { codigo: "4.02.07.01.00", nombre: "Productos de barro, loza y porcelana" },
            { codigo: "4.02.07.02.00", nombre: "Vidrios y productos de vidrio" },
            { codigo: "4.02.07.03.00", nombre: "Productos de arcilla para construcción" },
            { codigo: "4.02.07.04.00", nombre: "Cemento, cal  y yeso" },
            { codigo: "4.02.07.99.00", nombre: "Otros productos minerales no metálicos" }
        ]
    },
    {
        categoria: "4.02.08 - Metálicos, Ferretería, Repuestos y Accesorios",
        partidas: [
            { codigo: "4.02.08.01.00", nombre: "Productos primarios de hierro y acero" },
            { codigo: "4.02.08.02.00", nombre: "Productos de metales no ferrosos" },
            { codigo: "4.02.08.03.00", nombre: "Herramientas menores, cuchillería y artículos generales de ferretería" },
            { codigo: "4.02.08.04.00", nombre: "Productos metálicos estructurales" },
            { codigo: "4.02.08.05.00", nombre: "Materiales de orden público, seguridad y defensa" },
            { codigo: "4.02.08.07.00", nombre: "Material de señalamiento" },
            { codigo: "4.02.08.08.00", nombre: "Material de educación" },
            { codigo: "4.02.08.09.00", nombre: "Repuestos y accesorios para equipos de transporte" },
            { codigo: "4.02.08.10.00", nombre: "Repuestos y accesorios para otros equipos" },
            { codigo: "4.02.08.99.00", nombre: "Otros productos metálicos" }
        ]
    },
    {
        categoria: "4.02.09 - Madera y Mobiliario de Madera",
        partidas: [
            { codigo: "4.02.09.01.00", nombre: "Productos primarios de madera" },
            { codigo: "4.02.09.02.00", nombre: "Muebles y accesorios de madera para edificaciones" },
            { codigo: "4.02.09.99.00", nombre: "Otros productos de madera" }
        ]
    },
    {
        categoria: "4.02.10 - Útiles de Oficina, Limpieza, Computación y Eléctricos",
        partidas: [
            { codigo: "4.02.10.01.00", nombre: "Artículos de deporte, recreación y juguetes" },
            { codigo: "4.02.10.02.00", nombre: "Materiales y útiles de limpieza y aseo" },
            { codigo: "4.02.10.03.00", nombre: "Utensilios de cocina y comedor" },
            { codigo: "4.02.10.04.00", nombre: "Útiles menores médico - quirúrgicos de laboratorio, dentales y de veterinaria" },
            { codigo: "4.02.10.05.00", nombre: "Útiles de escritorio, oficina y materiales de instrucción" },
            { codigo: "4.02.10.06.00", nombre: "Condecoraciones, ofrendas y similares" },
            { codigo: "4.02.10.07.00", nombre: "Productos de seguridad en el trabajo" },
            { codigo: "4.02.10.08.00", nombre: "Materiales para equipos de computación" },
            { codigo: "4.02.10.09.00", nombre: "Especies timbradas y valores" },
            { codigo: "4.02.10.10.00", nombre: "Útiles religiosos" },
            { codigo: "4.02.10.11.00", nombre: "Materiales eléctricos" },
            { codigo: "4.02.10.12.00", nombre: "Materiales para instalaciones sanitarias" },
            { codigo: "4.02.10.13.00", nombre: "Materiales fotográficos" },
            { codigo: "4.02.10.99.00", nombre: "Otros productos y útiles diversos" }
        ]
    },
    {
        categoria: "4.02.11 - Bienes y Artículos para la Venta",
        partidas: [
            { codigo: "4.02.11.01.00", nombre: "Productos y artículos para la venta" },
            { codigo: "4.02.11.02.00", nombre: "Maquinarias y equipos para la venta" },
            { codigo: "4.02.11.03.00", nombre: "Inmuebles para la venta" },
            { codigo: "4.02.11.04.00", nombre: "Tierras y terrenos para la venta" },
            { codigo: "4.02.11.99.00", nombre: "Otros bienes para la venta" }
        ]
    },
    {
        categoria: "4.02.99 - Otros Materiales y Suministros Diversos",
        partidas: [
            { codigo: "4.02.99.01.00", nombre: "Otros materiales y suministros" }
        ]
    },
    {
        categoria: "4.03.01 - Alquileres de Inmuebles, Edificios y Terrenos",
        partidas: [
            { codigo: "4.03.01.01.00", nombre: "Alquileres de edificios y locales" },
            { codigo: "4.03.01.02.00", nombre: "Alquileres de instalaciones culturales y recreativas" },
            { codigo: "4.03.01.03.00", nombre: "Alquileres de tierras y terrenos" }
        ]
    },
    {
        categoria: "4.03.02 - Alquileres de Maquinarias, Equipos y Vehículos",
        partidas: [
            { codigo: "4.03.02.01.00", nombre: "Alquileres de maquinaria y demás equipos de construcción, campo, industria y taller" },
            { codigo: "4.03.02.02.00", nombre: "Alquileres de equipos de transporte, tracción y elevación" },
            { codigo: "4.03.02.03.00", nombre: "Alquileres de equipos de comunicaciones y de señalamiento" },
            { codigo: "4.03.02.04.00", nombre: "Alquileres de equipos médico - quirúrgicos, dentales y de veterinaria" },
            { codigo: "4.03.02.05.00", nombre: "Alquileres de equipos científicos, religiosos, de enseñanza y recreación" },
            { codigo: "4.03.02.06.00", nombre: "Alquileres de máquinas, muebles y demás equipos de oficina y alojamiento" },
            { codigo: "4.03.02.99.00", nombre: "Alquileres de otras maquinaria y equipos" }
        ]
    },
    {
        categoria: "4.03.03 - Derechos Intangibles, Software y Patentes",
        partidas: [
            { codigo: "4.03.03.01.00", nombre: "Marcas de fábrica y patentes de invención" },
            { codigo: "4.03.03.02.00", nombre: "Derechos de autor" },
            { codigo: "4.03.03.03.00", nombre: "Paquetes y programas de computación" },
            { codigo: "4.03.03.04.00", nombre: "Concesión de bienes y servicios" }
        ]
    },
    {
        categoria: "4.03.04 - Servicios Básicos (Electricidad, Gas, Agua, Teléfono, Aseo)",
        partidas: [
            { codigo: "4.03.04.01.00", nombre: "Electricidad" },
            { codigo: "4.03.04.02.00", nombre: "Gas" },
            { codigo: "4.03.04.03.00", nombre: "Agua" },
            { codigo: "4.03.04.04.00", nombre: "Teléfonos 4.03.04.04.01 4.03.04.04.02 4.03.04.05.00 Servicios de telefonía prestados por organismos públicos Servicios de telefonía prestados por instituciones privadas Servicio de comunicaciones" },
            { codigo: "4.03.04.06.00", nombre: "Servicio de aseo urbano y domiciliario" },
            { codigo: "4.03.04.07.00", nombre: "Servicio de condominio" }
        ]
    },
    {
        categoria: "4.03.05 - Vigilancia y Conservación de Servicios Básicos",
        partidas: [
            { codigo: "4.03.05.01.00", nombre: "Servicio de administración, vigilancia y mantenimiento del servicio de electricidad" },
            { codigo: "4.03.05.02.00", nombre: "Servicio de administración, vigilancia y mantenimiento del servicio de gas" },
            { codigo: "4.03.05.03.00", nombre: "Servicio de administración, vigilancia y mantenimiento del servicio de agua" },
            { codigo: "4.03.05.04.00", nombre: "Servicio de administración, vigilancia y mantenimiento del servicio de teléfonos" },
            { codigo: "4.03.05.05.00", nombre: "Servicio de administración, vigilancia y mantenimiento del servicio de comunicaciones" },
            { codigo: "4.03.05.06.00", nombre: "Servicio de administración, vigilancia y mantenimiento del servicio de aseo urbano y domiciliario" }
        ]
    },
    {
        categoria: "4.03.06 - Transporte, Fletes, Encomiendas, Mudanzas y Peaje",
        partidas: [
            { codigo: "4.03.06.01.00", nombre: "Fletes y embalajes" },
            { codigo: "4.03.06.02.00", nombre: "Almacenaje" },
            { codigo: "4.03.06.03.00", nombre: "Estacionamiento" },
            { codigo: "4.03.06.04.00", nombre: "Peaje" },
            { codigo: "4.03.06.05.00", nombre: "Servicios de protección en traslado de fondos y de mensajería" }
        ]
    },
    {
        categoria: "4.03.07 - Publicidad, Propaganda, Imprenta y Relaciones Sociales",
        partidas: [
            { codigo: "4.03.07.01.00", nombre: "Publicidad y propaganda" },
            { codigo: "4.03.07.02.00", nombre: "Imprenta y reproducción" },
            { codigo: "4.03.07.03.00", nombre: "Relaciones sociales" },
            { codigo: "4.03.07.04.00", nombre: "Avisos" }
        ]
    },
    {
        categoria: "4.03.08 - Primas de Seguros, Comisiones Bancarias y Fianzas",
        partidas: [
            { codigo: "4.03.08.01.00", nombre: "Primas y gastos de seguros" },
            { codigo: "4.03.08.02.00", nombre: "Comisiones y gastos bancarios" },
            { codigo: "4.03.08.03.00", nombre: "Comisiones y gastos de adquisición de seguros" }
        ]
    },
    {
        categoria: "4.03.09 - Viáticos y Pasajes Nacionales e Internacionales",
        partidas: [
            { codigo: "4.03.09.01.00", nombre: "Viáticos y pasajes dentro del país" },
            { codigo: "4.03.09.02.00", nombre: "Viáticos y pasajes fuera del país" },
            { codigo: "4.03.09.03.00", nombre: "Asignación por kilómetros recorridos" }
        ]
    },
    {
        categoria: "4.03.10 - Servicios Profesionales, Técnicos, Vigilancia y Catering (Comidas)",
        partidas: [
            { codigo: "4.03.10.01.00", nombre: "Servicios jurídicos" },
            { codigo: "4.03.10.02.00", nombre: "Servicios de contabilidad y auditoría" },
            { codigo: "4.03.10.03.00", nombre: "Servicios de procesamiento de datos" },
            { codigo: "4.03.10.04.00", nombre: "Servicios de ingeniería y arquitectónicos" },
            { codigo: "4.03.10.05.00", nombre: "Servicios médicos, odontológicos y otros servicios de sanidad" },
            { codigo: "4.03.10.06.00", nombre: "Servicios de veterinaria" },
            { codigo: "4.03.10.07.00", nombre: "Servicios de capacitación y adiestramiento" },
            { codigo: "4.03.10.08.00", nombre: "Servicios presupuestarios" },
            { codigo: "4.03.10.09.00", nombre: "Servicios de lavandería y tintorería" },
            { codigo: "4.03.10.10.00", nombre: "Servicios de vigilancia y seguridad" },
            { codigo: "4.03.10.11.00", nombre: "Servicios para la elaboración y suministro de comida" },
            { codigo: "4.03.10.99.00", nombre: "Otros servicios profesionales y técnicos" }
        ]
    },
    {
        categoria: "4.03.11 - Conservación y Reparación Menor de Maquinarias y Equipos",
        partidas: [
            { codigo: "4.03.11.01.00", nombre: "Conservación y reparaciones menores de maquinaria y demás equipos de construcción, campo, industria y taller" },
            { codigo: "4.03.11.02.00", nombre: "Conservación y reparaciones menores de equipos de transporte, tracción y elevación" },
            { codigo: "4.03.11.03.00", nombre: "Conservación y reparaciones menores de equipos de comunicaciones y de señalamiento" },
            { codigo: "4.03.11.04.00", nombre: "Conservación y reparaciones menores de equipos médico - quirúrgicos, dentales y de veterinaria" },
            { codigo: "4.03.11.05.00", nombre: "Conservación y reparaciones menores de equipos científicos, religiosos, de enseñanza y recreación" },
            { codigo: "4.03.11.06.00", nombre: "Conservación y reparaciones menores de equipos y armamentos de orden público, seguridad y defensa nacional" },
            { codigo: "4.03.11.07.00", nombre: "Conservación y repara ciones menores de máquinas, muebles y demás equipos de oficina y alojamiento" },
            { codigo: "4.03.11.99.00", nombre: "Conservación y reparaciones menores de otras maquinaria y equipos" }
        ]
    },
    {
        categoria: "4.03.12 - Conservación y Reparación Menor de Obras e Inmuebles",
        partidas: [
            { codigo: "4.03.12.01.00", nombre: "Conservación y reparaciones menores de obras en bienes del dominio privado" },
            { codigo: "4.03.12.02.00", nombre: "Conservación y reparaciones menores de obras en bienes del dominio público" }
        ]
    },
    {
        categoria: "4.03.13 - Servicios de Construcción Temporal",
        partidas: [
            { codigo: "4.03.13.01.00", nombre: "Servicios de construcciones temporales" }
        ]
    },
    {
        categoria: "4.03.14 - Bienes y Servicios",
        partidas: [
            { codigo: "4.03.14.01.00", nombre: "Servicios de construcción de edificaciones para la venta" }
        ]
    },
    {
        categoria: "4.03.15 - Servicios Fiscales, Aduaneros y Timbre Fiscal",
        partidas: [
            { codigo: "4.03.15.01.00", nombre: "Derechos de importación y servicios aduaneros" },
            { codigo: "4.03.15.02.00", nombre: "Tasas y otros derechos obligatorios" },
            { codigo: "4.03.15.03.00", nombre: "Asignación a  agentes de especies fiscales" },
            { codigo: "4.03.15.99.00", nombre: "Otros servicios fiscales" }
        ]
    },
    {
        categoria: "4.03.16 - Servicios de Diversión, Recreación y Cultura",
        partidas: [
            { codigo: "4.03.16.01.00", nombre: "Servicios de diversión, esparcimiento y culturales" }
        ]
    },
    {
        categoria: "4.03.17 - Gestión Administrativa y Asistencia Técnica",
        partidas: [
            { codigo: "4.03.17.01.00", nombre: "Servicios de gestión administrativa prestados por organismos de asistencia técnica" }
        ]
    },
    {
        categoria: "4.03.18 - Impuestos Indirectos (IVA, IGTF)",
        partidas: [
            { codigo: "4.03.18.01.00", nombre: "Impuesto al valor agregado" },
            { codigo: "4.03.18.02.00", nombre: "Impuesto a las grandes transacciones financieras" },
            { codigo: "4.03.18.99.00", nombre: "Otros impuestos indirectos" }
        ]
    },
    {
        categoria: "4.03.19 - Comisiones y Beneficios Sociales",
        partidas: [
            { codigo: "4.03.19.01.00", nombre: "Comisiones por servicios para cumplir con los beneficios sociales" }
        ]
    },
    {
        categoria: "4.03.99 - Otros Servicios No Personales Diversos",
        partidas: [
            { codigo: "4.03.99.01.00", nombre: "Otros servicios no personales" }
        ]
    },
    {
        categoria: "4.04.01 - Repuestos Mayores, Reparaciones y Mejoras de Bienes",
        partidas: [
            { codigo: "4.04.01.01.00", nombre: "Repuestos mayores" },
            { codigo: "4.04.01.01.01", nombre: "Repuestos mayores para maquinaria y demás equipos de construcción, campo, industria y taller" },
            { codigo: "4.04.01.01.02", nombre: "Repuestos mayores para equipos de transporte, tracción y elevación" },
            { codigo: "4.04.01.01.03", nombre: "Repuestos mayores para equipos de comunicaciones y de señalamiento" },
            { codigo: "4.04.01.01.04", nombre: "Repuestos mayores para equipos médico -quirúrgicos, dentales y de veterinaria" },
            { codigo: "4.04.01.01.05", nombre: "Repuestos mayores para equipos científicos, religiosos, de enseñanza y recreación" },
            { codigo: "4.04.01.01.06", nombre: "Repuestos mayores para equipos y armamentos de orden público, seguridad y defensa" },
            { codigo: "4.04.01.01.07", nombre: "Repuestos mayores para máquinas, muebles y demás equipos de oficina y alojamiento" },
            { codigo: "4.04.01.01.99", nombre: "Repuestos mayores para otras maquinaria y equipos" },
            { codigo: "4.04.01.02.00", nombre: "Reparaciones, mejoras y adiciones mayores de maquinaria y equipos" },
            { codigo: "4.04.01.02.01", nombre: "Reparaciones, mejoras y adiciones mayores de maquinaria y demás equipos de construcción, campo, industria y taller" },
            { codigo: "4.04.01.02.02", nombre: "Reparaciones, mejoras y adiciones mayores de equipos de transporte, tracción y elevación" },
            { codigo: "4.04.01.02.03", nombre: "Reparaciones, mejoras y adiciones mayores de equipos de comunicaciones y de señalamiento" },
            { codigo: "4.04.01.02.04", nombre: "Reparaciones, mejoras y adiciones mayores de equipos médico - quirúrgicos, dentales y de veterinaria" },
            { codigo: "4.04.01.02.05", nombre: "Reparaciones, mejoras y adiciones mayores de equipos científicos, religiosos, de enseñanza y recreación" },
            { codigo: "4.04.01.02.06", nombre: "Reparaciones, mejoras y adiciones mayores de equipos y armamentos de orden público, seguridad y defensa nacional" },
            { codigo: "4.04.01.02.07", nombre: "Reparaciones, mejoras y adiciones mayores de máquinas, muebles y demás equipos de oficina y alojamiento" },
            { codigo: "4.04.01.02.99", nombre: "Reparaciones, mejoras y adiciones mayores de otras maquinaria y equipos" }
        ]
    },
    {
        categoria: "4.04.02 - Conservación y Mejoras Mayores de Obras",
        partidas: [
            { codigo: "4.04.02.01.00", nombre: "Conservación, ampliaciones y mejoras mayores de obras en bienes del dominio privado" },
            { codigo: "4.04.02.02.00", nombre: "Conservación, ampliaciones y mejoras mayores de obras en bienes del dominio público" }
        ]
    },
    {
        categoria: "4.04.03 - Maquinarias y Equipos de Construcción, Campo e Industria",
        partidas: [
            { codigo: "4.04.03.01.00", nombre: "Maquinaria y demás equipos de construcción y mantenimiento" },
            { codigo: "4.04.03.02.00", nombre: "Maquinaria y equipos para mantenimiento de automotores" },
            { codigo: "4.04.03.03.00", nombre: "Maquinaria y equipos agrícolas y pecuarios" },
            { codigo: "4.04.03.04.00", nombre: "Maquinaria y equipos de artes gráficas y reproducción" },
            { codigo: "4.04.03.05.00", nombre: "Maquinaria y equipos industriales y de taller" },
            { codigo: "4.04.03.06.00", nombre: "Maquinaria y equipos de energía" },
            { codigo: "4.04.03.07.00", nombre: "Maquinaria y equipos de riego y acueductos" },
            { codigo: "4.04.03.08.00", nombre: "Equipos de almacén" },
            { codigo: "4.04.03.99.00", nombre: "Otra maquinaria y demás equipos de construcción, campo, industria y taller" }
        ]
    },
    {
        categoria: "4.04.04 - Equipos de Transporte, Tracción y Elevación (Vehículos)",
        partidas: [
            { codigo: "4.04.04.01.00", nombre: "Vehículos automotores terrestres" },
            { codigo: "4.04.04.02.00", nombre: "Equipos ferroviarios y de cables aéreos" },
            { codigo: "4.04.04.03.00", nombre: "Equipos marítimos de transporte" },
            { codigo: "4.04.04.04.00", nombre: "Equipos aéreos de transporte" },
            { codigo: "4.04.04.05.00", nombre: "Vehículos de tracción no motorizados" },
            { codigo: "4.04.04.06.00", nombre: "Equipos auxiliares de transporte" },
            { codigo: "4.04.04.99.00", nombre: "Otros equipos de transporte, tracción y elevación" }
        ]
    },
    {
        categoria: "4.04.05 - Equipos de Comunicaciones, Señalamiento y Tráfico",
        partidas: [
            { codigo: "4.04.05.01.00", nombre: "Equipos de telecomunicaciones" },
            { codigo: "4.04.05.02.00", nombre: "Equipos de señalamiento" },
            { codigo: "4.04.05.03.00", nombre: "Equipos de control de tráfico aéreo" },
            { codigo: "4.04.05.04.00", nombre: "Equipos de correo" },
            { codigo: "4.04.05.99.00", nombre: "Otros equipos de comunicaciones y de señalamiento" }
        ]
    },
    {
        categoria: "4.04.06 - Equipos Médico-Quirúrgicos, Dentales y Veterinarios",
        partidas: [
            { codigo: "4.04.06.01.00", nombre: "Equipos médico - quirúrgicos, dentales y de veterinaria" },
            { codigo: "4.04.06.99.00", nombre: "Otros equipos médico - quirúrgicos, dentales y de veterinaria" }
        ]
    },
    {
        categoria: "4.04.07 - Equipos Científicos, de Enseñanza, Deporte y Arte",
        partidas: [
            { codigo: "4.04.07.01.00", nombre: "Equipos científicos y de laboratorio" },
            { codigo: "4.04.07.02.00", nombre: "Equipos de enseñanza, deporte y recreación" },
            { codigo: "4.04.07.03.00", nombre: "Obras de arte" },
            { codigo: "4.04.07.04.00", nombre: "Libros, revistas y otros instrumentos de enseñanzas" },
            { codigo: "4.04.07.05.00", nombre: "Equipos religiosos" },
            { codigo: "4.04.07.06.00", nombre: "Instrumentos musicales y equipos de audio" },
            { codigo: "4.04.07.99.00", nombre: "Otros equipos científicos, religiosos, de enseñanza y recreación" }
        ]
    },
    {
        categoria: "4.04.08 - Equipos y Armamentos de Seguridad y Resguardo Personal",
        partidas: [
            { codigo: "4.04.08.01.00", nombre: "Equipos y armamentos de orden público, seguridad y defensa nacional" },
            { codigo: "4.04.08.02.00", nombre: "Equipos y armamen tos de seguridad para la custodia y resguardo personal" },
            { codigo: "4.04.08.99.00", nombre: "Otros equipos y armamentos de orden público,  seguridad y defensa" }
        ]
    },
    {
        categoria: "4.04.09 - Mobiliario de Oficina y Equipos de Computación (PC, Laptops)",
        partidas: [
            { codigo: "4.04.09.01.00", nombre: "Mobiliario y equipos de oficina" },
            { codigo: "4.04.09.02.00", nombre: "Equipos de computación" },
            { codigo: "4.04.09.03.00", nombre: "Mobiliario y equipos de alojamiento" },
            { codigo: "4.04.09.99.00", nombre: "Otras máquinas, muebles y demás equipos de oficina y alojamiento" }
        ]
    },
    {
        categoria: "4.04.10 - Semovientes y Animales de Producción",
        partidas: [
            { codigo: "4.04.10.01.00", nombre: "Semovientes" }
        ]
    },
    {
        categoria: "4.04.11 - Tierras, Terrenos, Edificios y Equipos Usados",
        partidas: [
            { codigo: "4.04.11.01.00", nombre: "Adquisición de tierras y terrenos" },
            { codigo: "4.04.11.02.00", nombre: "Adquisición de edificios e instalaciones" },
            { codigo: "4.04.11.03.00", nombre: "Expropiación de tierras y terrenos" },
            { codigo: "4.04.11.04.00", nombre: "Expropiación de edificios e instalaciones" },
            { codigo: "4.04.11.05.00", nombre: "Adquisición de maquinaria y equipos usados" },
            { codigo: "4.04.11.05.01", nombre: "Maquinaria y demás equipos de construcción, campo, industria y taller" },
            { codigo: "4.04.11.05.02", nombre: "Equipos de transporte, tracción y elevación" },
            { codigo: "4.04.11.05.03", nombre: "Equipos de comunicaciones y de señalamiento" },
            { codigo: "4.04.11.05.04", nombre: "Equipos médico - quirúrgicos, dentales y  de veterinaria" },
            { codigo: "4.04.11.05.05", nombre: "Equipos científicos, religiosos, de enseñanza y recreación" },
            { codigo: "4.04.11.05.06", nombre: "Equipos para seguridad pública" },
            { codigo: "4.04.11.05.07", nombre: "Máquinas, muebles y demás equipos de oficina y alojamiento" },
            { codigo: "4.04.11.05.99", nombre: "Otras maquinaria y equipos usados" }
        ]
    },
    {
        categoria: "4.04.12 - Activos Intangibles (Software, Paquetes de Computación)",
        partidas: [
            { codigo: "4.04.12.01.00", nombre: "Marcas de fábrica y patentes de invención" },
            { codigo: "4.04.12.02.00", nombre: "Derechos de autor" },
            { codigo: "4.04.12.03.00", nombre: "Gastos de organización" },
            { codigo: "4.04.12.04.00", nombre: "Paquetes y programas de computación" },
            { codigo: "4.04.12.05.00", nombre: "Estudios y proyectos" },
            { codigo: "4.04.12.99.00", nombre: "Otros activos intangibles" }
        ]
    },
    {
        categoria: "4.04.13 - Estudios y Proyectos de Obras",
        partidas: [
            { codigo: "4.04.13.01.00", nombre: "Estudios y proyectos aplicables a bienes del dominio privado" },
            { codigo: "4.04.13.02.00", nombre: "Estudios y proyectos aplicables a bienes del dominio público" }
        ]
    },
    {
        categoria: "4.04.14 - Inspección y Supervisión de Obras",
        partidas: [
            { codigo: "4.04.14.01.00", nombre: "Contratación de inspección de obras de bienes del dominio privado" },
            { codigo: "4.04.14.02.00", nombre: "Contratación de inspección de obras de bienes del dominio público" }
        ]
    },
    {
        categoria: "4.04.15 - Construcciones de Obras y Edificaciones (Salud, Educación)",
        partidas: [
            { codigo: "4.04.15.01.00", nombre: "Construcciones de edificaciones médico-asistenciales" },
            { codigo: "4.04.15.02.00", nombre: "Construcciones de edificaciones militares y de seguridad" },
            { codigo: "4.04.15.03.00", nombre: "Construcciones de edificaciones educativas, religiosas y recreativas" },
            { codigo: "4.04.15.04.00", nombre: "Construcciones de edificaciones culturales y deportivas" },
            { codigo: "4.04.15.05.00", nombre: "Construcciones de edificaciones para oficina" },
            { codigo: "4.04.15.06.00", nombre: "Construcciones de edificaciones industriales" },
            { codigo: "4.04.15.07.00", nombre: "Construcciones de edificaciones habitacionales" },
            { codigo: "4.04.15.99.00", nombre: "Otras construcciones del dominio privado" }
        ]
    },
    {
        categoria: "4.04.16 - Construcciones Viales, Hidráulicas y Parques",
        partidas: [
            { codigo: "4.04.16.01.00", nombre: "Construcción de vialidad" },
            { codigo: "4.04.16.02.00", nombre: "Construcción de plazas, parques y similares" },
            { codigo: "4.04.16.03.00", nombre: "Construcciones de instalaciones hidráulicas" },
            { codigo: "4.04.16.04.00", nombre: "Construcciones de puertos y aeropuertos" },
            { codigo: "4.04.16.99.00", nombre: "Otras construcciones del dominio público" }
        ]
    },
    {
        categoria: "4.04.99 - Otros Activos Reales No Especificados",
        partidas: [
            { codigo: "4.04.99.01.00", nombre: "Otros activos reales" }
        ]
    }
];

function buscarPartidaEnCatalogo(codigo) {
    if (!codigo) return null;
    const cod = String(codigo).trim();
    // 1. Buscar primero en preferidas
    if (typeof PARTIDAS_PREFERIDAS_LICENCIADO !== 'undefined') {
        const pref = PARTIDAS_PREFERIDAS_LICENCIADO.find(p => p.codigo === cod || (cod.length === 10 && p.codigo === cod + '.00') || (cod.endsWith('.00') && p.codigo === cod.slice(0, -3)));
        if (pref) return pref;
    }
    // 2. Buscar en catálogo completo ONAPRE
    for (const cat of CATALOGO_PARTIDAS_ONAPRE) {
        const encontrada = cat.partidas.find(p => p.codigo === cod || (cod.length === 10 && p.codigo === cod + '.00') || (cod.endsWith('.00') && p.codigo === cod.slice(0, -3)));
        if (encontrada) return encontrada;
    }
    return null;
}

const DEFAULT_STATE = {
    institucion: {
        republica: "REPÚBLICA BOLIVARIANA DE VENEZUELA",
        fundacion: "FUNDACIÓN CENTROS DE ALTOS ESTUDIOS JURIDICOS DEL ESTADO VARGAS “DR CARLOS ESCARRA MALAVE” JURÍDICOS DEL ESTADO LA GUAIRA “DR CARLOS ESCARRA MALAVE”",
        direccion_admin: "DIRECCIÓN GENERAL DE ADMINISTRACIÓN Y FINANZAS",
        direccion_fisica: "Av. alamo. Quinta Elizabeth. parroquia macuto, Municipio Vargas. Estado La Guaira.",
        telefono: "0212-355.40.18",
        correo_web: "Web:http://fundaciondaej@gmail.com",
        rif: "G-20010815-6",
        ciudad: "Macuto",
        estado: "Estado La Guaira"
    },
    funcionarios: {
        director: "Lcdo. Carlos Bastidas",
        director_cargo: "Director de Administración y Finanzas",
        director_ci: "V-9.997.031",
        asistente: "Pedro Escobar",
        asistente_cargo: "Asistente Administrativo",
        maxima_autoridad: "Abogado Alberto Bellorín",
        maxima_autoridad_cargo: "Presidente"
    },
    proceso: {
        tipo_proceso: "Procedimiento de Contratación por consulta de precios",
        modalidad: "bienes", // "bienes" o "servicios"
        objeto: "ADQUISICIÓN DE VIVERES",
        unidad_solicitante: "ADMINISTRACION",
        numero_requisicion: "007-2026",
        fecha_requisicion: "2026-02-09",
        
        // PASO 2: Disponibilidad Presupuestaria (Soporte de 1 a 5 códigos presupuestarios)
        disponibilidad: {
            fecha: "2026-02-09",
            codigo_presupuestario: "4.02.01.01.00",
            nombre_partida: "Alimentos y bebidas para personas",
            monto_disponible: 2480262.46,
            partidas: [
                {
                    id: 1,
                    codigo: "4.02.01.01.00",
                    nombre: "Alimentos y bebidas para personas",
                    monto_disponible: 2480262.46
                }
            ],
            recomendacion_sistema: "La partida cuenta con holgura suficiente (disponibilidad excede con creces el presupuesto base estimado). Se recomienda proceder con el trámite.",
            decision_usuario: "aprobado",
            decision_observaciones: "Disponibilidad presupuestaria certificada conforme al Art. 74 de la Ley de Contrataciones Públicas. Se autoriza continuar con el proceso."
        },

        // PASO 3: Presupuesto Base (Renglones)
        renglones: [
            { id: 1, descripcion: "Pan de Hamburguesa x 8", presentacion: "PAQUETE", cantidad: 50, precio_base: 555.00, es_exento: true },
            { id: 2, descripcion: "Mayonesa de 1 Kilo x 6", presentacion: "UNIDAD", cantidad: 3, precio_base: 2050.00, es_exento: true },
            { id: 3, descripcion: "Mantequilla de 1/2 Kilo x 10", presentacion: "UNIDAD", cantidad: 3, precio_base: 1910.00, es_exento: true },
            { id: 4, descripcion: "Sal x 1 Kilo x 20", presentacion: "KILOS", cantidad: 2, precio_base: 670.50, es_exento: true },
            { id: 5, descripcion: "Tomate, Cebolla, Repollo x1", presentacion: "KILOS", cantidad: 60, precio_base: 285.00, es_exento: true },
            { id: 6, descripcion: "Papas x Kilo", presentacion: "KILOS", cantidad: 33, precio_base: 320.00, es_exento: true },
            { id: 7, descripcion: "Queso Llanero x 3 Kilo", presentacion: "KILOS", cantidad: 20, precio_base: 1862.00, es_exento: true },
            { id: 8, descripcion: "Huevo x caja", presentacion: "CAJA", cantidad: 8, precio_base: 4005.00, es_exento: true },
            { id: 9, descripcion: "Aliño surtido x Kilos", presentacion: "KILOS", cantidad: 50, precio_base: 182.00, es_exento: true },
            { id: 10, descripcion: "Papelón x Panela", presentacion: "UNIDAD", cantidad: 99, precio_base: 130.00, es_exento: true },
            { id: 11, descripcion: "Limón x Kilos", presentacion: "KILOS", cantidad: 8, precio_base: 476.00, es_exento: true }
        ],
        impuesto_iva_porcentaje: 0, // Cesta básica exento (0%), o 16% si aplica alícuota general

        // PASO 4: 3 Empresas para Selección
        empresas: [
            {
                id: 1,
                nombre: "MULTISERVICIOS BOQUINFRUT, C. A",
                objeto: "Actividades Variadas",
                rif: "J-50198662-2",
                telefono: "(0412)-581.53.75",
                correo: "Serviciosboquinfrut@gmail.com",
                direccion: "Calle el rio, Local Piso Planta Baja, N° 1. Urbanizacion Los Corales , Caraballeda , Estado La Guaira.",
                precios: [560.00, 2100.00, 1865.00, 672.00, 255.50, 317.25, 1870.00, 4050.00, 182.50, 130.00, 482.50]
            },
            {
                id: 2,
                nombre: "MULTISERVICIOS RAMIL, R.A, C.A.",
                objeto: "Actividades Variadas",
                rif: "J-40638167-5",
                telefono: "(0212)-331.26.50",
                correo: "multiserviciosramil@gmail.com",
                direccion: "Calle Principal Gimon Sterling, Sector Punta de Mulato",
                precios: [550.00, 2000.00, 1860.00, 659.93, 250.00, 314.00, 1800.00, 4000.00, 178.88, 130.00, 476.33]
            },
            {
                id: 3,
                nombre: "COOPERATIVA SUMINISTROS JOSE MARIA VARGAS",
                objeto: "Actividades Variadas",
                rif: "J-29479266-9",
                telefono: "(0414)-233.61.47",
                correo: "suministrosjosemaria@gmail.com",
                direccion: "Callejon Glorieta, Casa No 5. Parroquia La Guaira, Estado La Guaira",
                precios: [572.00, 2180.00, 1910.00, 676.50, 245.50, 328.25, 1880.00, 4050.25, 182.50, 130.00, 482.50]
            }
        ],

        // Configuración de Domicilio y Objeto de las Empresas en Actas
        empresas_domiciliadas_laguaira: true,
        empresas_domicilio_custom: "",
        objeto_empresas: "La Adquisicion de Bienes",

        // Fechas y horas formales
        fechas_horas: {
            acta_seleccion_fecha: "2026-02-10",
            acta_seleccion_hora: "15:09",
            acta_inicio_fecha: "2026-02-11",
            acta_inicio_hora: "09:11",
            solicitud_cotizacion_fecha: "2026-02-05",
            acta_recepcion_fecha: "2026-02-13",
            acta_recepcion_hora: "12:40",
            acta_recepcion_horas: ["09:05", "11:15", "12:40"],
            analisis_fecha: "2026-02-16",
            notificacion_fecha: "2026-02-16",
            orden_compra_fecha: "2026-02-16"
        },

        // PASO 8: Adjudicación
        adjudicacion: {
            empresa_seleccionada_id: 2, // Empresa 2 (Multiservicios Ramil)
            es_decision_manual: false,
            motivo_adjudicacion: "Se adjudica por haber presentado la oferta económica más conveniente que cumple integralmente con los requisitos técnicos y legales solicitados."
        },

        // PASO 10: Orden de Compra o Servicio
        orden_compra: {
            numero_orden: "OC-004",
            tipo: "COMPRAS", // "COMPRAS" | "SERVICIO"
            sec_prog_act: "01-01-52",
            par: "402",
            gen: "01",
            esp: "01",
            sub_esp: "00",
            forma_pago: "ABONO EN CUENTA",
            tiempo_entrega: "INMEDIATA",
            condiciones_entrega: "A CONVENIR",
            validez_oferta: "MÍNIMO TRES (03) DÍAS HÁBILES",
            lugar_entrega: "AVENIDA ÁLAMO, QUINTA ELIZABETH, SEDE ADMINISTRATIVA DE LA FUNDACIÓN DE ALTOS ESTUDIOS JURÍDICOS, PARROQUIA MACUTO - MUNICIPIO VARGAS DEL ESTADO LA GUAIRA"
        },

        configuracion: {
            incluir_firma_digital: true,
            incluir_logos: true
        }
    }
};

let appState = null;

function inicializarEstado() {
    const saved = localStorage.getItem("SIGELIC_ESTADO_V2");
    if (saved) {
        try {
            appState = JSON.parse(saved);
        } catch (e) {
            console.error("Error al cargar estado de localStorage, usando predeterminado", e);
            appState = JSON.parse(JSON.stringify(DEFAULT_STATE));
        }
    } else {
        appState = JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
    if (appState && appState.funcionarios) {
        if (!appState.funcionarios.maxima_autoridad_cargo || appState.funcionarios.maxima_autoridad_cargo.length > 25 || appState.funcionarios.maxima_autoridad_cargo.includes("Fundación") || appState.funcionarios.maxima_autoridad_cargo.includes("Escarra")) {
            appState.funcionarios.maxima_autoridad_cargo = "Presidente";
        }
    }
    if (appState && appState.proceso) {
        if (appState.proceso.impuesto_iva_porcentaje === undefined) {
            appState.proceso.impuesto_iva_porcentaje = 0;
        }
        if (!appState.proceso.orden_compra) {
            appState.proceso.orden_compra = JSON.parse(JSON.stringify(DEFAULT_STATE.proceso.orden_compra));
        }
        // Asegurar que cada renglón tenga su indicador de exención definido
        if (Array.isArray(appState.proceso.renglones)) {
            appState.proceso.renglones.forEach(r => {
                if (r.es_exento === undefined) {
                    // Si el impuesto_iva_porcentaje era 0, por defecto se considera exento (como la cesta básica)
                    r.es_exento = (appState.proceso.impuesto_iva_porcentaje === 0);
                } else {
                    r.es_exento = !!r.es_exento;
                }
            });
        }
        if (!appState.metadata) {
            appState.metadata = {
                caso_id: "caso_referencia_007-2026",
                nombre_caso: "Caso 007-2026 (Referencia)"
            };
        }
        obtenerPartidasPresupuestarias();
        sincronizarCamposCompatibilidadDisponibilidad();
    }
    return appState;
}

function obtenerPartidasPresupuestarias() {
    const disp = appState && appState.proceso && appState.proceso.disponibilidad;
    if (!disp) return [];
    if (Array.isArray(disp.partidas) && disp.partidas.length > 0) {
        return disp.partidas;
    }
    const cod = disp.codigo_presupuestario || "4.02.01.01.00";
    const nom = disp.nombre_partida || "Alimentos y bebidas para personas";
    const mont = parseFloat(disp.monto_disponible) || 0;
    disp.partidas = [{
        id: 1,
        codigo: cod,
        nombre: nom,
        monto_disponible: mont
    }];
    return disp.partidas;
}

function calcularTotalMontoDisponible() {
    const partidas = obtenerPartidasPresupuestarias();
    return partidas.reduce((acc, p) => acc + (parseFloat(p.monto_disponible) || 0), 0);
}

function sincronizarCamposCompatibilidadDisponibilidad() {
    const disp = appState && appState.proceso && appState.proceso.disponibilidad;
    if (!disp) return;
    const partidas = obtenerPartidasPresupuestarias();
    disp.monto_disponible = calcularTotalMontoDisponible();
    if (partidas.length > 0) {
        disp.codigo_presupuestario = partidas.map(p => p.codigo).filter(Boolean).join(" / ");
        disp.nombre_partida = partidas.map(p => p.nombre).filter(Boolean).join(" / ");
    }
}

function guardarEstado() {
    if (appState) {
        localStorage.setItem("SIGELIC_ESTADO_V2", JSON.stringify(appState));
    }
}

function restaurarPredeterminado() {
    appState = JSON.parse(JSON.stringify(DEFAULT_STATE));
    appState.metadata = {
        caso_id: "caso_referencia_007-2026",
        nombre_caso: "Caso 007-2026 (Referencia)"
    };
    guardarEstado();
    return appState;
}

function crearNuevaLicitacionVacia() {
    const nuevo = JSON.parse(JSON.stringify(DEFAULT_STATE));
    nuevo.proceso.numero_requisicion = "";
    nuevo.proceso.objeto = "";
    nuevo.proceso.renglones = [];
    nuevo.proceso.empresas.forEach(emp => {
        emp.precios = [];
    });
    nuevo.proceso.adjudicacion.empresa_seleccionada_id = null;
    nuevo.proceso.orden_compra.numero_orden = "";
    nuevo.metadata = {
        caso_id: null,
        nombre_caso: "Nueva Licitación (Sin Guardar)"
    };
    appState = nuevo;
    guardarEstado();
    return appState;
}

/**
 * Calcula los totales del Presupuesto Base considerando la exención individual por producto.
 * Si un renglón tiene es_exento: true, no genera IVA (0%).
 * Si un renglón tiene es_exento: false, tributa la alícuota general de IVA indicada (ej: 16%).
 */
function calcularTotalesPresupuestoBase() {
    const renglones = (appState && appState.proceso && appState.proceso.renglones) || [];
    const ivaPorc = parseFloat(appState.proceso.impuesto_iva_porcentaje) || 0;
    
    let subtotal = 0;
    let baseImponible = 0;
    let montoExento = 0;
    let cantExentos = 0;
    let cantGravados = 0;

    renglones.forEach(r => {
        const cant = parseFloat(r.cantidad) || 0;
        const prec = parseFloat(r.precio_base) || 0;
        const itemTot = cant * prec;
        subtotal += itemTot;

        const exento = (r.es_exento !== undefined) ? !!r.es_exento : (ivaPorc === 0);
        if (exento) {
            montoExento += itemTot;
            cantExentos++;
        } else {
            baseImponible += itemTot;
            cantGravados++;
        }
    });

    const iva = baseImponible * (ivaPorc / 100);
    const total = subtotal + iva;

    return {
        subtotal,
        baseImponible,
        montoExento,
        iva,
        total,
        ivaPorc,
        cantExentos,
        cantGravados,
        esMixto: (cantExentos > 0 && cantGravados > 0)
    };
}

/**
 * Calcula los totales de la oferta económica de una empresa respetando la exención individual de cada producto.
 */
function calcularTotalesEmpresa(empresaIndex) {
    const p = appState.proceso;
    const emp = p.empresas[empresaIndex];
    if (!emp || !emp.precios) {
        return { subtotal: 0, baseImponible: 0, montoExento: 0, iva: 0, total: 0, ivaPorc: 0, cantExentos: 0, cantGravados: 0, esMixto: false };
    }

    const ivaPorc = parseFloat(p.impuesto_iva_porcentaje) || 0;
    let subtotal = 0;
    let baseImponible = 0;
    let montoExento = 0;
    let cantExentos = 0;
    let cantGravados = 0;

    p.renglones.forEach((r, idx) => {
        const cant = parseFloat(r.cantidad) || 0;
        const prec = (emp.precios[idx] !== undefined) ? parseFloat(emp.precios[idx]) : 0;
        const itemTot = cant * prec;
        subtotal += itemTot;

        const exento = (r.es_exento !== undefined) ? !!r.es_exento : (ivaPorc === 0);
        if (exento) {
            montoExento += itemTot;
            cantExentos++;
        } else {
            baseImponible += itemTot;
            cantGravados++;
        }
    });

    const iva = baseImponible * (ivaPorc / 100);
    const total = subtotal + iva;

    return {
        subtotal,
        baseImponible,
        montoExento,
        iva,
        total,
        ivaPorc,
        cantExentos,
        cantGravados,
        esMixto: (cantExentos > 0 && cantGravados > 0)
    };
}

function obtenerEmpresaAdjudicada() {
    const p = appState.proceso;
    const id = p.adjudicacion.empresa_seleccionada_id;
    const emp = p.empresas.find(e => e.id === id) || p.empresas[1] || p.empresas[0];
    const idx = p.empresas.findIndex(e => e.id === emp.id);
    const totales = calcularTotalesEmpresa(idx >= 0 ? idx : 1);
    return { empresa: emp, totales, index: idx };
}

function desglosarCodigoPresupuestario(codigo = "") {
    const clean = String(codigo).trim();
    const partes = clean.replace(/^4\./, '4').split('.');
    if (partes.length >= 4) {
        return {
            par: partes[0] || '402',
            gen: partes[1] || '01',
            esp: partes[2] || '01',
            sub_esp: partes[3] || '00'
        };
    }
    const digits = clean.replace(/\D/g, '');
    if (digits.length >= 7) {
        return {
            par: digits.slice(0, 3),
            gen: digits.slice(3, 5),
            esp: digits.slice(5, 7),
            sub_esp: digits.slice(7, 9) || '00'
        };
    }
    return { par: '402', gen: '01', esp: '01', sub_esp: '00' };
}

function esPartidaIva(partida) {
    if (!partida) return false;
    const cod = String(partida.codigo || '').replace(/\D/g, '');
    const nom = String(partida.nombre || '').toLowerCase();
    return cod.startsWith('40318') || nom.includes('impuesto al valor') || nom.includes('valor agregado') || (nom.includes('iva') && (nom.includes('impuesto') || nom.includes('partida')));
}

function sugerirPartidaParaRenglon(descripcion = "", partidas = []) {
    if (!partidas || partidas.length === 0) return 1;
    const desc = String(descripcion).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    
    // Filtrar partidas válidas de gasto (excluir IVA)
    const partidasGasto = partidas.filter(p => !esPartidaIva(p));
    if (partidasGasto.length <= 1) {
        return partidasGasto[0] ? partidasGasto[0].id : partidas[0].id;
    }

    // Reglas de coincidencia inteligente por palabras clave según catálogo presupuestario ONAPRE
    const reglas = [
        {
            keywords: ["pintura", "tinta", "colorante", "barniz", "esmalte", "fondo", "thinner", "solvente", "brocha", "rodillo", "sellador", "anticorrosivo"],
            matchPartida: p => {
                const nom = (p.nombre + " " + p.codigo).toLowerCase();
                return nom.includes("pintura") || nom.includes("tinta") || nom.includes("colorante") || nom.includes("402.06.03") || nom.includes("4.02.06.03");
            }
        },
        {
            keywords: ["cerrojo", "cerradura", "pomo", "candado", "lija", "herramienta", "cuchilleria", "disco", "martillo", "alicate", "destornillador", "llave de tubo", "taladro", "broca", "tornillo", "clavo", "ferreteria"],
            matchPartida: p => {
                const nom = (p.nombre + " " + p.codigo).toLowerCase();
                return nom.includes("herramienta") || nom.includes("cuchilleria") || nom.includes("ferreteria") || nom.includes("402.08.03") || nom.includes("4.02.08.03");
            }
        },
        {
            keywords: ["griferia", "fregadero", "lavamano", "canilla", "sanitaria", "poceta", "inodoro", "tuberia", "tubo", "codo", "valvula", "llave", "ducha", "bifurcacion", "teflon", "flotante", "plomeria", "grifo"],
            matchPartida: p => {
                const nom = (p.nombre + " " + p.codigo).toLowerCase();
                return nom.includes("sanitaria") || nom.includes("instalaciones sanitarias") || nom.includes("plomeria") || nom.includes("402.10.12") || nom.includes("4.02.10.12");
            }
        },
        {
            keywords: ["plastico", "bolsa", "polietileno", "pipote", "tobo", "balde", "envase"],
            matchPartida: p => {
                const nom = (p.nombre + " " + p.codigo).toLowerCase();
                return nom.includes("plastico") || nom.includes("productos plasticos") || nom.includes("402.06.08") || nom.includes("4.02.06.08");
            }
        },
        {
            keywords: ["cable", "electrico", "electricidad", "breaker", "tomacorriente", "interruptor", "bombillo", "balastro", "lampara", "alambre"],
            matchPartida: p => {
                const nom = (p.nombre + " " + p.codigo).toLowerCase();
                return nom.includes("electrico") || nom.includes("materiales electricos") || nom.includes("402.10.11") || nom.includes("4.02.10.11");
            }
        },
        {
            keywords: ["teipe", "tirro", "cinta", "pega", "silicon", "adhesivo", "utiles diversos", "diversos", "otros productos", "guantes"],
            matchPartida: p => {
                const nom = (p.nombre + " " + p.codigo).toLowerCase();
                return nom.includes("utiles diversos") || nom.includes("otros productos") || nom.includes("diversos") || nom.includes("402.10.99") || nom.includes("4.02.10.99");
            }
        },
        {
            keywords: ["alimento", "bebida", "comida", "refrigerio", "agua", "cafe", "azucar"],
            matchPartida: p => {
                const nom = (p.nombre + " " + p.codigo).toLowerCase();
                return nom.includes("alimento") || nom.includes("bebida") || nom.includes("402.01.01") || nom.includes("4.02.01.01");
            }
        },
        {
            keywords: ["papel", "resma", "carpeta", "oficina", "toner", "tinta de impresora", "grapas", "boligrafo"],
            matchPartida: p => {
                const nom = (p.nombre + " " + p.codigo).toLowerCase();
                return nom.includes("papel") || nom.includes("oficina") || nom.includes("402.05.03") || nom.includes("4.02.05.03");
            }
        }
    ];

    for (const regla of reglas) {
        const coincideDesc = regla.keywords.some(kw => desc.includes(kw));
        if (coincideDesc) {
            const partidaEncontrada = partidasGasto.find(p => regla.matchPartida(p));
            if (partidaEncontrada) {
                return partidaEncontrada.id;
            }
        }
    }

    for (const p of partidasGasto) {
        const nomP = p.nombre.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const tokens = nomP.split(/\s+/).filter(w => w.length > 4 && !["para", "otros", "articulos", "generales"].includes(w));
        if (tokens.some(t => desc.includes(t))) {
            return p.id;
        }
    }

    return partidasGasto[0] ? partidasGasto[0].id : partidas[0].id;
}

function calcularTotalesPorPartida(empresaIndex = null) {
    const p = appState.proceso;
    const partidas = obtenerPartidasPresupuestarias();
    const ivaPorc = parseFloat(p.impuesto_iva_porcentaje) || 0;
    
    const mapa = {};
    partidas.forEach(part => {
        mapa[part.id] = { partida: part, subtotal: 0, baseImponible: 0, montoExento: 0, iva: 0, total: 0, cantidadRenglones: 0 };
    });

    // Detectar si existe una partida específica para el IVA (ONAPRE 4.03.18.01.00)
    const partidaIva = partidas.find(part => esPartidaIva(part));
    const tienePartidaIva = !!partidaIva;

    // Buscar una primera partida por defecto para renglones que no sea la de IVA
    const primeraPartidaGasto = partidas.find(part => !esPartidaIva(part)) || partidas[0];
    const primeraPartidaId = primeraPartidaGasto ? primeraPartidaGasto.id : (partidas[0] ? partidas[0].id : 1);

    p.renglones.forEach((r, idx) => {
        const cant = parseFloat(r.cantidad) || 0;
        let prec = parseFloat(r.precio_base) || 0;
        if (empresaIndex !== null && p.empresas[empresaIndex] && p.empresas[empresaIndex].precios) {
            prec = (p.empresas[empresaIndex].precios[idx] !== undefined) ? parseFloat(p.empresas[empresaIndex].precios[idx]) : prec;
        }
        const rengSubtotal = cant * prec;
        let targetId = (r.partida_id && mapa[r.partida_id]) ? r.partida_id : sugerirPartidaParaRenglon(r.descripcion, partidas);
        // Si el targetId apuntaba a la partida de IVA, reasignar inteligentemente
        if (tienePartidaIva && targetId === partidaIva.id) {
            targetId = sugerirPartidaParaRenglon(r.descripcion, partidas);
        }

        if (mapa[targetId]) {
            mapa[targetId].subtotal += rengSubtotal;
            mapa[targetId].cantidadRenglones += 1;
            const exento = (r.es_exento !== undefined) ? !!r.es_exento : (ivaPorc === 0);
            if (exento) {
                mapa[targetId].montoExento += rengSubtotal;
            } else {
                mapa[targetId].baseImponible += rengSubtotal;
            }
        }
    });

    if (tienePartidaIva) {
        // En contrataciones con partida de IVA separada (ONAPRE 4.03.18.01.00):
        // Las partidas de bienes/servicios reflejan su gasto neto en la orden (subtotal sin IVA)
        // y la partida de IVA refleja el monto total del impuesto generado por la orden de compra
        let totalIvaAcumulado = 0;
        Object.values(mapa).forEach(m => {
            if (m.partida.id !== partidaIva.id) {
                m.iva = 0;
                m.total = m.subtotal;
                totalIvaAcumulado += m.baseImponible * (ivaPorc / 100);
            }
        });

        mapa[partidaIva.id].subtotal = 0;
        mapa[partidaIva.id].baseImponible = 0;
        mapa[partidaIva.id].montoExento = 0;
        mapa[partidaIva.id].iva = totalIvaAcumulado;
        mapa[partidaIva.id].total = totalIvaAcumulado;
    } else {
        // Si NO hay partida de IVA separada, cada partida refleja su total con IVA (o si hay 1 sola, el total general)
        Object.values(mapa).forEach(m => {
            m.iva = m.baseImponible * (ivaPorc / 100);
            m.total = m.subtotal + m.iva;
        });
    }

    return mapa;
}

/**
 * Gestor Centralizado de Casos (CasoManager - Versión Web)
 * Guarda casos como archivo .json descargable en el dispositivo del usuario,
 * mantiene caché local en el navegador y envía una copia de respaldo a Supabase.
 */
const CasoManager = {
    apiEndpoint: null,

    // Obtener información del caso actualmente cargado
    getCasoActivo() {
        if (!appState || !appState.metadata) {
            return {
                id: "caso_referencia_007-2026",
                nombre: "Caso 007-2026 (Referencia)"
            };
        }
        return {
            id: appState.metadata.caso_id || null,
            nombre: appState.metadata.nombre_caso || (appState.proceso && appState.proceso.numero_requisicion ? `Caso ${appState.proceso.numero_requisicion}` : "Caso Sin Guardar")
        };
    },

    setCasoActivo(id, nombre) {
        if (!appState.metadata) appState.metadata = {};
        appState.metadata.caso_id = id;
        appState.metadata.nombre_caso = nombre;
        guardarEstado();
    },

    // Listar casos guardados en caché local del navegador
    async listar() {
        return this._listarFallbackLocal();
    },

    // Cargar un caso por su ID local
    async cargar(casoId) {
        return this._cargarFallbackLocal(casoId);
    },

    // Guardar caso actual: descarga JSON al dispositivo + guarda respaldo en Supabase
    async guardar(idSolicitado = null) {
        if (!appState) throw new Error("No hay estado activo para guardar");

        const req = (appState.proceso && appState.proceso.numero_requisicion) ? appState.proceso.numero_requisicion : "SIN_NUM";
        const safeReq = String(req).replace(/[^a-zA-Z0-9_-]/g, "_");
        const casoId = idSolicitado || (appState.metadata && appState.metadata.caso_id) || `caso_${safeReq}_${Date.now()}`;
        const nombreVisible = req ? `Caso ${req}` : casoId;

        if (!appState.metadata) appState.metadata = {};
        appState.metadata.caso_id = casoId;
        appState.metadata.nombre_caso = nombreVisible;
        appState.metadata.fecha_guardado = new Date().toISOString();

        this._guardarFallbackLocal(casoId, appState);
        this.setCasoActivo(casoId, nombreVisible);

        // Descargar el archivo .json directamente al dispositivo del usuario
        this.exportarArchivoJson(casoId);

        // Respaldar copia del JSON en Supabase (para auditoría del superusuario)
        let synced = false;
        if (window.sigelicAuth && typeof window.sigelicAuth.syncSavedCase === "function") {
            const syncRes = await window.sigelicAuth.syncSavedCase(appState);
            synced = Boolean(syncRes && syncRes.ok);
        }

        return {
            success: true,
            id: casoId,
            message: synced
                ? `Caso ${req} descargado como JSON y respaldado en la nube`
                : `Caso ${req} descargado como JSON en su dispositivo`,
            esWeb: true
        };
    },

    // Eliminar caso de caché local
    async eliminar(casoId) {
        this._eliminarFallbackLocal(casoId);
        return { success: true, message: "Eliminado localmente" };
    },

    // Descargar el archivo caso.json directamente
    exportarArchivoJson(casoId = null) {
        const id = casoId || (appState.metadata && appState.metadata.caso_id) || "caso_licitacion";
        const stateToExport = (casoId && casoId !== this.getCasoActivo().id) ? null : appState;
        
        const jsonStr = JSON.stringify(stateToExport || appState, null, 2);
        const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${id}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    },

    // Importar un archivo JSON seleccionado por el usuario
    async importarDesdeJson(jsonString, nombreArchivo = "") {
        try {
            const parsed = JSON.parse(jsonString);
            if (!parsed.proceso || !parsed.institucion) {
                throw new Error("El archivo no tiene el formato válido de caso de licitación SICCP.");
            }
            appState = parsed;
            // Asegurar exención
            if (Array.isArray(appState.proceso.renglones)) {
                appState.proceso.renglones.forEach(r => {
                    if (r.es_exento === undefined) {
                        r.es_exento = (appState.proceso.impuesto_iva_porcentaje === 0);
                    }
                });
            }
            const idSugerido = nombreArchivo.replace(/\.json$/i, "").replace(/[^a-zA-Z0-9_-]/g, "_") || `caso_importado_${Date.now()}`;
            this.setCasoActivo(idSugerido, `Caso ${appState.proceso.numero_requisicion || idSugerido}`);
            guardarEstado();
            // Guardar en la carpeta casos/ a través de la API
            await this.guardar(idSugerido);
            return { success: true, id: idSugerido };
        } catch (e) {
            throw new Error(`Error al procesar archivo JSON: ${e.message}`);
        }
    },

    // Métodos auxiliares de fallback en localStorage
    _listarFallbackLocal() {
        const casos = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key.startsWith("SIGELIC_CASO_")) {
                try {
                    const st = JSON.parse(localStorage.getItem(key));
                    const id = key.replace("SIGELIC_CASO_", "");
                    const p = st.proceso || {};
                    casos.push({
                        id: id,
                        numero_requisicion: p.numero_requisicion || 'Sin N°',
                        objeto: p.objeto || 'Sin objeto',
                        modalidad: p.modalidad || 'bienes',
                        fecha_requisicion: p.fecha_requisicion || '',
                        renglones_count: (p.renglones || []).length,
                        monto_total: 0,
                        fecha_guardado: 'Local',
                        timestamp: Date.now()
                    });
                } catch (e) {}
            }
        }
        return casos;
    },

    _guardarFallbackLocal(id, estado) {
        try {
            localStorage.setItem(`SIGELIC_CASO_${id}`, JSON.stringify(estado));
        } catch (e) {}
    },

    _cargarFallbackLocal(id) {
        const raw = localStorage.getItem(`SIGELIC_CASO_${id}`);
        if (!raw) throw new Error(`El caso local ${id} no existe`);
        appState = JSON.parse(raw);
        this.setCasoActivo(id, (appState.proceso && appState.proceso.numero_requisicion) ? `Caso ${appState.proceso.numero_requisicion}` : id);
        guardarEstado();
        return { success: true, id };
    },

    _eliminarFallbackLocal(id) {
        localStorage.removeItem(`SIGELIC_CASO_${id}`);
    }
};


