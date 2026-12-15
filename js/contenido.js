/* Contenido del dosier digital · Vivienda Vallines */
window.CONTENIDO = {

  estancias_actual: [
    ["Salón comedor", "27,60"], ["Cocina", "7,81"], ["Dormitorio I", "13,11"],
    ["Dormitorio II", "10,33"], ["Dormitorio III", "14,97"], ["Baño I", "4,18"],
    ["Baño II", "5,05"], ["Distribuidor", "7,58"], ["Entrada", "1,44"]
  ],

  galeria_actual: [
    { src: "img/fotos/salon.webp", mini: "img/fotos/salon-640.webp", titulo: "Salón", espacio: "Interior" },
    { src: "img/fotos/dormitorio.webp", mini: "img/fotos/dormitorio-640.webp", titulo: "Dormitorio bajo cubierta", espacio: "Interior" },
    { src: "img/fotos/bano.webp", mini: "img/fotos/bano-640.webp", titulo: "Baño", espacio: "Interior" }
  ],

  programa: {
    noche: [
      ["Dormitorio noroeste", "12,05", "Nuevo"], ["Dormitorio suroeste", "12,18", "Nuevo"],
      ["Baño noroeste", "4,99", "Nuevo"], ["Baño suroeste", "5,19", "Nuevo"],
      ["Dormitorio I", "11,51", "13,11"], ["Dormitorio II", "11,16", "10,33"],
      ["Dormitorio III", "14,39", "14,97"], ["Baño I", "4,18", "4,18"],
      ["Baño II", "5,06", "5,05"], ["Distribuidor", "9,98", "7,58"]
    ],
    dia: [
      ["Comedor y estar (incluye el porche actual)", "38,08", "27,60"],
      ["Ampliación este del estar", "15,26", "Nuevo"],
      ["Cocina", "8,83", "7,81"], ["Ampliación de cocina", "9,11", "Nuevo"],
      ["Entrada y hall", "4,72", "1,44"]
    ]
  },

  variante: [
    { src: "img/render/obra-fachada.webp", titulo: "Fachada sur con el porche de obra y cubierta de teja" },
    { src: "img/render/obra-perspectiva.webp", titulo: "Porche de obra con cubierta de teja, en perspectiva" }
  ],

  modelo: [
    { fecha: "Porche con pérgola", nota: "Renders orientativos de la propuesta", foto: true, imagenes: [
      { src: "img/render/fachada-perg.webp", titulo: "Fachada sur con la pérgola y el hall exterior acristalado" },
      { src: "img/render/porche-perg.webp", titulo: "Porche con pérgola, visto hacia el oeste" },
      { src: "img/render/testero-azul.webp", titulo: "Testero este de la ampliación del estar" },
      { src: "img/render/detalle-perg.webp", titulo: "Detalle de la pérgola y la carpintería" }
    ]},
    { fecha: "Interior", nota: "Estar y comedor con la cubierta de madera vista", foto: true, imagenes: [
      { src: "img/render/interior-1.webp", titulo: "Comedor y estar bajo la cubierta de madera" },
      { src: "img/render/interior-2.webp", titulo: "Comedor y estar, con cortinas y estores" }
    ]},
    { fecha: "Maqueta y boceto", nota: "Maqueta de la propuesta y dibujo a mano", foto: true, imagenes: [
      { src: "img/render/maqueta-frontal.webp", titulo: "Maqueta: fachada sur" },
      { src: "img/render/maqueta-3-4.webp", titulo: "Maqueta: vista desde el sureste" },
      { src: "img/render/boceto.webp", titulo: "Boceto de la propuesta" }
    ]},
    { fecha: "Variante de color", nota: "Testero este con la madera exterior en verde grisáceo", foto: true, imagenes: [
      { src: "img/render/testero-verde.webp", titulo: "Testero este, variante de color" }
    ]},
    { fecha: "Modelo 3D", nota: "Capturas del modelo tridimensional", carrusel: true, imagenes: [
      { src: "img/modelo-2026-12-15/vista-01.webp", titulo: "Vista aérea desde el sureste" },
      { src: "img/modelo-2026-12-15/vista-02.webp", titulo: "Fachada sur con la pérgola y el estar" },
      { src: "img/modelo-2026-12-15/vista-03.webp", titulo: "Porche con pérgola y zona de estar exterior" },
      { src: "img/modelo-2026-12-15/vista-04.webp", titulo: "Bajo la pérgola, con el salón al fondo" },
      { src: "img/modelo-2026-12-15/vista-05.webp", titulo: "Cocina y comedor desde el interior" },
      { src: "img/modelo-2026-12-15/vista-06.webp", titulo: "Comedor y estar bajo la cubierta de madera vista" },
      { src: "img/modelo-2026-12-15/vista-07.webp", titulo: "Estar visto desde el comedor" }
    ]}
  ],

  /* Estado actual: proyecto reformado (visado 19.02.2021). */
  paqueteA: [
    { grupo: "Índice", planos: [
      ["000PIND", "Índice de planos", "000PIND_Indice_de_planos.pdf"] ]},
    { grupo: "Arquitectura", planos: [
      ["01_01PU01", "Situación y normativa", "01_01PU01_SITUACION_Y_NORMATIVA.pdf"],
      ["02_01PU_02", "Urbanización", "02_01PU_02_URBANIZACION.pdf"],
      ["03_02PA_01", "Planta baja · mobiliario", "03_02PA_01_PLANTA_BAJA_MOBILIARIO.pdf"],
      ["04_02PA_02", "Planta baja · cotas", "04_02PA_02_PLANTA_BAJA_COTAS.pdf"],
      ["05_02PA 03", "Planta de cubierta", "05_02PA_03_PLANTA_CUBIERTA.pdf"],
      ["06_02PA 0401", "Alzados sur y oeste", "06_02PA_0401_ALZADOS_SUR_Y_OESTE.pdf"],
      ["07_02PA 0402", "Alzados norte y este", "07_02PA_0402_ALZADOS_NORTE_Y_ESTE.pdf"],
      ["08_02PA 0403", "Secciones", "08_02PA_0403_SECCIONES.pdf"],
      ["09_11PMG 01", "Memoria de carpintería", "09_11PMG_01_MEMORIA_DE_CARPINTERIA.pdf"] ]},
    { grupo: "Instalaciones", planos: [
      ["10_09PINS 01", "Instalación de electricidad", "10_09PINS_01_INSTALACION_DE_ELECTRICIDAD.pdf"],
      ["11_09PINS 02", "Instalación de fontanería", "11_09PINS_02_INSTALACION_DE_FONTANERIA.pdf"],
      ["12_09PINS 03", "Instalación de saneamiento", "12_09PINS_03_INSTALACION_DE_SANEAMIENTO.pdf"],
      ["13_09PINS 04", "Instalación de ventilación", "13_09PINS_04_INSTALACION_VENTILACION.pdf"],
      ["14_09PINS 05", "Instalación de calefacción", "14_09PINS_05_INSTALACION_DE_CALEFACCION.pdf"] ]},
    { grupo: "Construcción y estructura", planos: [
      ["15_05PDC", "Detalle constructivo", "15_05PDC_DETALLE_CONSTRUCTIVO.pdf"],
      ["16_16PO", "Gestión de residuos", "16_16PO_GESTION_DE_RESIDUOS.pdf"],
      ["17_08PSE01", "Cimentación", "17_08PSE01_CIMENTACION.pdf"],
      ["18_08PSE03", "Forjado I", "18_08PSE03_FORJADO_I.pdf"],
      ["19_08PSE03", "Forjado II", "19_08PSE03_FORJADO_II.pdf"],
      ["20_08PSE03", "Forjado III", "20_08PSE03_FORJADO_III.pdf"] ]}
  ],

  /* Propuesta: PDF de 8 láminas A2 (06.12.2026). */
  paqueteB: {
    archivo: "20261206_vallines_PROPUESTA_AMPLIACION.pdf",
    nombreOriginal: "Vivienda_Vallines_Propuesta_2026-12-06.pdf",
    miniPrefijo: "img/miniaturas/B6_p",
    laminas: [
      ["02_01PU_02", "Urbanización", 1],
      ["03_02PA_01", "Planta baja · mobiliario y distribución", 2],
      ["04_02PA_02", "Planta baja · cotas y superficies", 3],
      ["05_02PA 03", "Planta de cubierta", 4],
      ["06_02PA 0401", "Alzados sur y oeste", 5],
      ["07_02PA 0402", "Alzados norte y este", 6],
      ["08_02PA 0403", "Secciones · axonometría", 7],
      ["08_02PA 0403", "Secciones · sección BB", 8]
    ],
    pendientes: []
  }
};
