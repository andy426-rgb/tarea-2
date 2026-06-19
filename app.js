// ==========================================
// NEXUS TECH - E-COMMERCE MAIN APP SCRIPT
// ==========================================

// --- PRODUCTS DATABASE (LOCAL SIMULATION) ---
const PRODUCTS = [
  // CPUs
  {
    id: "cpu-ryzen7",
    name: "AMD Ryzen 7 7800X3D",
    category: "Procesadores",
    brand: "AMD",
    price: 389.00,
    rating: 4.9,
    reviews: 142,
    specs: {
      "Núcleos / Hilos": "8 / 16",
      "Frecuencia Base": "4.2 GHz",
      "Frecuencia Turbo": "5.0 GHz",
      "Socket": "AM5",
      "TDP (Consumo)": "120W",
      "Memoria Soportada": "DDR5",
      "Caché L3": "96MB 3D V-Cache"
    },
    description: "El procesador gaming definitivo. Con la tecnología 3D V-Cache de AMD, ofrece el rendimiento más alto en videojuegos de la actualidad, manteniendo una eficiencia energética de primer nivel bajo el socket AM5.",
    featured: true,
    stock: 12
  },
  {
    id: "cpu-corei9",
    name: "Intel Core i9-14900K",
    category: "Procesadores",
    brand: "Intel",
    price: 529.00,
    rating: 4.8,
    reviews: 95,
    specs: {
      "Núcleos / Hilos": "24 (8 P + 16 E) / 32",
      "Frecuencia Base": "3.2 GHz",
      "Frecuencia Turbo": "6.0 GHz",
      "Socket": "LGA1700",
      "TDP (Consumo)": "253W",
      "Memoria Soportada": "DDR5",
      "Caché L3": "36MB"
    },
    description: "Desata el máximo rendimiento en productividad y videojuegos. Con 24 núcleos de procesamiento y una frecuencia turbo de hasta 6.0 GHz de fábrica, es ideal para renderizado, creación de contenido y overclocking.",
    featured: true,
    stock: 8
  },
  {
    id: "cpu-ryzen5",
    name: "AMD Ryzen 5 7600X",
    category: "Procesadores",
    brand: "AMD",
    price: 219.00,
    rating: 4.7,
    reviews: 64,
    specs: {
      "Núcleos / Hilos": "6 / 12",
      "Frecuencia Base": "4.7 GHz",
      "Frecuencia Turbo": "5.3 GHz",
      "Socket": "AM5",
      "TDP (Consumo)": "105W",
      "Memoria Soportada": "DDR5",
      "Caché L3": "32MB"
    },
    description: "La puerta de entrada ideal a la plataforma AM5. Ofrece un rendimiento excepcional por cada dólar invertido, perfecto para armar una computadora gaming de gama media-alta capaz de manejar cualquier tarea moderna.",
    featured: false,
    stock: 20
  },
  {
    id: "cpu-corei5",
    name: "Intel Core i5-14600K",
    category: "Procesadores",
    brand: "Intel",
    price: 299.00,
    rating: 4.7,
    reviews: 81,
    specs: {
      "Núcleos / Hilos": "14 (6 P + 8 E) / 20",
      "Frecuencia Base": "3.5 GHz",
      "Frecuencia Turbo": "5.3 GHz",
      "Socket": "LGA1700",
      "TDP (Consumo)": "180W",
      "Memoria Soportada": "DDR5",
      "Caché L3": "24MB"
    },
    description: "El rey indiscutible de la gama media para creadores y jugadores. Rendimiento multinúcleo sobresaliente a un precio competitivo, con amplia compatibilidad de enfriamiento y capacidades de overclock.",
    featured: false,
    stock: 15
  },

  // Motherboards
  {
    id: "mb-x670",
    name: "ASUS ROG STRIX X670E-E Gaming WiFi",
    category: "Tarjetas Madre",
    brand: "ASUS",
    price: 459.00,
    rating: 4.8,
    reviews: 37,
    specs: {
      "Socket": "AM5",
      "Chipset": "AMD X670E",
      "Formato": "ATX",
      "Tipo de Memoria": "DDR5",
      "Ranuras RAM": "4x DDR5 (Hasta 192GB)",
      "PCIe Soportado": "PCIe 5.0 x16",
      "Conectividad": "WiFi 6E + Ethernet 2.5Gb"
    },
    description: "Placa base premium diseñada para exprimir al máximo los procesadores Ryzen 7000/8000. Cuenta con VRM de 18+2 fases de poder, puertos PCIe 5.0 completos para GPU y SSD M.2, y una estética futurista ROG con luces Aura Sync.",
    featured: true,
    stock: 6
  },
  {
    id: "mb-z790",
    name: "MSI MPG Z790 CARBON WIFI",
    category: "Tarjetas Madre",
    brand: "MSI",
    price: 369.00,
    rating: 4.6,
    reviews: 29,
    specs: {
      "Socket": "LGA1700",
      "Chipset": "Intel Z790",
      "Formato": "ATX",
      "Tipo de Memoria": "DDR5",
      "Ranuras RAM": "4x DDR5 (Hasta 192GB)",
      "PCIe Soportado": "PCIe 5.0 x16",
      "Conectividad": "WiFi 6E + Ethernet 2.5Gb"
    },
    description: "Una obra maestra de ingeniería para la 14ª generación de Intel. Cuenta con disipadores masivos para unidades M.2, alimentación robusta VRM de 19+1+1 fases, y soporte para overclocking extremo de memorias RAM DDR5.",
    featured: false,
    stock: 9
  },
  {
    id: "mb-b650",
    name: "Gigabyte B650 AORUS ELITE AX",
    category: "Tarjetas Madre",
    brand: "Gigabyte",
    price: 199.00,
    rating: 4.5,
    reviews: 73,
    specs: {
      "Socket": "AM5",
      "Chipset": "AMD B650",
      "Formato": "ATX",
      "Tipo de Memoria": "DDR5",
      "Ranuras RAM": "4x DDR5 (Hasta 192GB)",
      "PCIe Soportado": "PCIe 4.0 x16",
      "Conectividad": "WiFi 6E + Ethernet 2.5Gb"
    },
    description: "Rendimiento térmico sobresaliente y excelente balance de especificaciones. Cuenta con blindaje metálico en los slots de memoria, puerto PCIe 5.0 para SSD M.2 y antena integrada de WiFi de alta velocidad.",
    featured: false,
    stock: 14
  },
  {
    id: "mb-b760",
    name: "ASUS Prime B760M-A WiFi DDR5",
    category: "Tarjetas Madre",
    brand: "ASUS",
    price: 149.00,
    rating: 4.4,
    reviews: 42,
    specs: {
      "Socket": "LGA1700",
      "Chipset": "Intel B760",
      "Formato": "Micro-ATX",
      "Tipo de Memoria": "DDR5",
      "Ranuras RAM": "4x DDR5 (Hasta 192GB)",
      "PCIe Soportado": "PCIe 4.0 x16",
      "Conectividad": "WiFi 6 + Bluetooth"
    },
    description: "Formato compacto y conectividad total. Ideal para ensambles en gabinetes medianos que requieran una base sólida para procesadores Intel Core i5 o i7 sin incurrir en altos costos de chipsets de gama entusiasta.",
    featured: false,
    stock: 18
  },

  // GPUs
  {
    id: "gpu-rtx5090",
    name: "NVIDIA GeForce RTX 5090 Xtreme",
    category: "Tarjetas de Video",
    brand: "NVIDIA",
    price: 2499.00,
    rating: 5.0,
    reviews: 18,
    specs: {
      "Memoria de Video": "32GB GDDR7",
      "Interfaz de Memoria": "512-bit",
      "Consumo (TDP)": "450W",
      "PSU Recomendada": "850W+",
      "Conector de Poder": "1x 16-pin (12V-2x6)",
      "Largo de Tarjeta": "340 mm",
      "Puertos": "3x DisplayPort 2.1, 1x HDMI 2.1a"
    },
    description: "La cúspide del trazado de rayos y la inteligencia artificial en renderizado. Equipada con 32GB de memoria GDDR7 y arquitectura Blackwell, diseñada para redefinir el gaming en resolución 4K y 8K a altas tasas de FPS.",
    featured: true,
    stock: 3
  },
  {
    id: "gpu-rtx4070tis",
    name: "NVIDIA GeForce RTX 4070 Ti Super",
    category: "Tarjetas de Video",
    brand: "NVIDIA",
    price: 799.00,
    rating: 4.7,
    reviews: 88,
    specs: {
      "Memoria de Video": "16GB GDDR6X",
      "Interfaz de Memoria": "256-bit",
      "Consumo (TDP)": "285W",
      "PSU Recomendada": "700W+",
      "Conector de Poder": "1x 16-pin (12VHPWR)",
      "Largo de Tarjeta": "305 mm",
      "Puertos": "3x DisplayPort 1.4a, 1x HDMI 2.1a"
    },
    description: "El punto dulce para jugar en 1440p con todo en ultra y trazado de rayos. Sus 16GB de memoria de video aseguran longevidad y soporte absoluto en las texturas de los videojuegos más exigentes de mundo abierto.",
    featured: true,
    stock: 11
  },
  {
    id: "gpu-rx7800xt",
    name: "AMD Radeon RX 7800 XT Challenger",
    category: "Tarjetas de Video",
    brand: "AMD",
    price: 499.00,
    rating: 4.6,
    reviews: 104,
    specs: {
      "Memoria de Video": "16GB GDDR6",
      "Interfaz de Memoria": "256-bit",
      "Consumo (TDP)": "263W",
      "PSU Recomendada": "700W+",
      "Conector de Poder": "2x 8-pin PCIe",
      "Largo de Tarjeta": "280 mm",
      "Puertos": "3x DisplayPort 2.1, 1x HDMI 2.1"
    },
    description: "Excelente rendimiento rasterizado puro a precio inigualable. Con 16GB de memoria VRAM, supera consistentemente a sus rivales de rango de precio en juegos tradicionales y ofrece soporte de códecs AV1 de codificación de video.",
    featured: false,
    stock: 16
  },
  {
    id: "gpu-rtx4060",
    name: "NVIDIA GeForce RTX 4060 WindForce",
    category: "Tarjetas de Video",
    brand: "NVIDIA",
    price: 299.00,
    rating: 4.5,
    reviews: 120,
    specs: {
      "Memoria de Video": "8GB GDDR6",
      "Interfaz de Memoria": "128-bit",
      "Consumo (TDP)": "115W",
      "PSU Recomendada": "500W+",
      "Conector de Poder": "1x 8-pin PCIe",
      "Largo de Tarjeta": "210 mm",
      "Puertos": "2x DisplayPort 1.4a, 2x HDMI 2.1a"
    },
    description: "Bajísimo consumo energético y tecnología DLSS 3 de generación de fotogramas. Perfecta para ensambles económicos enfocados en resolución 1080p competitivo en juegos como Fortnite, Valorant o League of Legends.",
    featured: false,
    stock: 25
  },

  // RAM
  {
    id: "ram-corsair32",
    name: "Corsair Vengeance DDR5 32GB (2x16GB) 6000MHz",
    category: "Memoria RAM",
    brand: "Corsair",
    price: 119.00,
    rating: 4.8,
    reviews: 153,
    specs: {
      "Capacidad": "32 GB (2 x 16GB)",
      "Tipo de Memoria": "DDR5",
      "Frecuencia": "6000 MHz",
      "Latencia": "CL30",
      "Voltaje": "1.35V",
      "Perfil OC": "AMD EXPO / Intel XMP 3.0",
      "Disipador": "Aluminio anodizado"
    },
    description: "Optimizada para máxima compatibilidad con placas AMD e Intel. Con una latencia ultrabaja CL30, provee el ancho de banda ideal requerido por los procesadores de última generación para evitar cuellos de botella en la tasa de FPS.",
    featured: true,
    stock: 30
  },
  {
    id: "ram-gskill32",
    name: "G.Skill Trident Z5 Neo RGB DDR5 32GB (2x16GB) 6400MHz",
    category: "Memoria RAM",
    brand: "G.Skill",
    price: 139.00,
    rating: 4.9,
    reviews: 87,
    specs: {
      "Capacidad": "32 GB (2 x 16GB)",
      "Tipo de Memoria": "DDR5",
      "Frecuencia": "6400 MHz",
      "Latencia": "CL32",
      "Voltaje": "1.40V",
      "Perfil OC": "Intel XMP 3.0",
      "Iluminación": "RGB Personalizable"
    },
    description: "Módulos de memoria de grado entusiasta seleccionados a mano. Cuentan con un diseño agresivo de disipador con barra de luz RGB de gran brillo y chips integrados estables para alcanzar altas frecuencias de overclocking.",
    featured: false,
    stock: 15
  },
  {
    id: "ram-kingston16",
    name: "Kingston FURY Beast DDR4 16GB (2x8GB) 3200MHz",
    category: "Memoria RAM",
    brand: "Kingston",
    price: 49.00,
    rating: 4.7,
    reviews: 215,
    specs: {
      "Capacidad": "16 GB (2 x 8GB)",
      "Tipo de Memoria": "DDR4",
      "Frecuencia": "3200 MHz",
      "Latencia": "CL16",
      "Voltaje": "1.35V",
      "Perfil OC": "Intel XMP 2.0",
      "Disipador": "Perfil bajo negro"
    },
    description: "Actualización clásica y confiable para plataformas anteriores. De bajo perfil para evitar interferencias físicas con ventiladores de CPU grandes, ofreciendo estabilidad y rendimiento contrastado en DDR4.",
    featured: false,
    stock: 45
  },

  // Storage
  {
    id: "ssd-samsung2tb",
    name: "Samsung 990 Pro NVMe SSD 2TB M.2 PCIe 4.0",
    category: "Almacenamiento",
    brand: "Samsung",
    price: 169.00,
    rating: 4.9,
    reviews: 162,
    specs: {
      "Capacidad": "2 TB",
      "Formato": "M.2 2280",
      "Interfaz": "PCIe Gen 4.0 x4, NVMe 2.0",
      "Lectura Secuencial": "Hasta 7,450 MB/s",
      "Escritura Secuencial": "Hasta 6,900 MB/s",
      "Caché": "2GB Low Power DDR4 SDRAM",
      "Vida Útil (TBW)": "1200 TBW"
    },
    description: "La unidad de almacenamiento más rápida de su clase. Ideal para reducir tiempos de carga de videojuegos pesados, transferencias masivas de archivos y edición de video 4K en tiempo real con una disipación de calor eficiente.",
    featured: true,
    stock: 22
  },
  {
    id: "ssd-crucial1tb",
    name: "Crucial P3 Plus M.2 NVMe SSD 1TB PCIe 4.0",
    category: "Almacenamiento",
    brand: "Crucial",
    price: 79.00,
    rating: 4.6,
    reviews: 94,
    specs: {
      "Capacidad": "1 TB",
      "Formato": "M.2 2280",
      "Interfaz": "PCIe Gen 4.0 x4, NVMe 1.4",
      "Lectura Secuencial": "Hasta 5,000 MB/s",
      "Escritura Secuencial": "Hasta 3,600 MB/s",
      "Vida Útil (TBW)": "350 TBW"
    },
    description: "Almacenamiento de estado sólido NVMe confiable de alta capacidad a precio de ganga. Aumenta drásticamente la velocidad de arranque del sistema operativo sobre los discos duros mecánicos tradicionales.",
    featured: false,
    stock: 35
  },

  // Power Supplies
  {
    id: "psu-seasonic1000",
    name: "Seasonic PRIME PX-1000 80+ Platinum Modular",
    category: "Fuentes de Poder",
    brand: "Seasonic",
    price: 259.00,
    rating: 4.9,
    reviews: 41,
    specs: {
      "Potencia": "1000W",
      "Certificación": "80 PLUS Platinum",
      "Modularidad": "100% Full Modular",
      "Ventilador": "135mm FDB con modo Semi-Pasivo",
      "Formato": "ATX",
      "Garantía": "12 años del fabricante",
      "Protecciones": "OPP, OVP, UVP, OCP, OTP, SCP"
    },
    description: "Energía ultra limpia para componentes de nivel industrial o gaming entusiasta. Su certificación Platinum asegura una eficiencia de hasta el 94% reduciendo el desperdicio eléctrico y la temperatura operativa general.",
    featured: true,
    stock: 8
  },
  {
    id: "psu-corsair850",
    name: "Corsair RM850x Shift 80+ Gold Modular",
    category: "Fuentes de Poder",
    brand: "Corsair",
    price: 149.00,
    rating: 4.8,
    reviews: 67,
    specs: {
      "Potencia": "850W",
      "Certificación": "80 PLUS Gold",
      "Modularidad": "100% Modular (Conexión lateral)",
      "Ventilador": "140mm FDB silencioso",
      "Formato": "ATX (ATX 3.0 / PCIe 5.0 compatible)",
      "Protecciones": "OVP, UVP, SCP, OTP, OPP"
    },
    description: "La revolucionaria fuente con conectores en el lateral para facilitar el cableado del gabinete de PC. Totalmente compatible con la norma ATX 3.0, incluye el cable nativo de 16 pines para alimentar tarjetas RTX 40/50.",
    featured: false,
    stock: 12
  },
  {
    id: "psu-evga600",
    name: "EVGA 600 W1 80+ White 600W",
    category: "Fuentes de Poder",
    brand: "EVGA",
    price: 54.99,
    rating: 4.4,
    reviews: 138,
    specs: {
      "Potencia": "600W",
      "Certificación": "80 PLUS Standard",
      "Modularidad": "Cableado Fijo",
      "Ventilador": "120mm estándar",
      "Formato": "ATX",
      "Protecciones": "OVP, UVP, OCP, OPP, SCP"
    },
    description: "Fuente de poder de entrada para configuraciones económicas. Ofrece una entrega estable de energía certificada con protecciones contra sobrevoltajes, ideal para gabinetes sencillos con GPUs de bajo consumo.",
    featured: false,
    stock: 19
  }
];

// --- APP GLOBAL STATE ---
const STATE = {
  cart: [],
  pcBuild: {
    "Procesadores": null,
    "Tarjetas Madre": null,
    "Tarjetas de Video": null,
    "Memoria RAM": null,
    "Almacenamiento": null,
    "Fuentes de Poder": null
  },
  activeFilters: {
    categories: [],
    brands: [],
    priceMin: 0,
    priceMax: 3000,
    searchQuery: ""
  },
  sortBy: "featured"
};

// --- LOAD AND SAVE TO LOCALSTORAGE ---
function loadCartFromStorage() {
  const storedCart = localStorage.getItem("nexus_cart");
  if (storedCart) {
    try {
      STATE.cart = JSON.parse(storedCart);
    } catch(e) {
      STATE.cart = [];
    }
  }
}

function saveCartToStorage() {
  localStorage.setItem("nexus_cart", JSON.stringify(STATE.cart));
}

// --- DYNAMIC SVG GENERATOR HELPER ---
function getProductSVG(category, brand) {
  const brandColor = brand === "Intel" ? "#0071c5" : (brand === "AMD" ? "#ed1c24" : (brand === "NVIDIA" ? "#76b900" : (brand === "ASUS" ? "#ab20fd" : "#00f0ff")));
  
  if (category === "Procesadores") {
    return `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: 100%;">
        <rect x="15" y="15" width="70" height="70" rx="4" fill="#1b1c28" stroke="${brandColor}" stroke-width="2.5" />
        <rect x="25" y="25" width="50" height="50" rx="2" fill="#2d3047" stroke="#3d4263" stroke-width="1.5" />
        <!-- Pins Grid details -->
        <circle cx="35" cy="35" r="2" fill="${brandColor}" opacity="0.8"/>
        <circle cx="45" cy="35" r="2" fill="#fff" opacity="0.6"/>
        <circle cx="55" cy="35" r="2" fill="#fff" opacity="0.6"/>
        <circle cx="65" cy="35" r="2" fill="${brandColor}" opacity="0.8"/>
        <circle cx="35" cy="45" r="2" fill="#fff" opacity="0.6"/>
        <circle cx="65" cy="45" r="2" fill="#fff" opacity="0.6"/>
        <circle cx="35" cy="55" r="2" fill="#fff" opacity="0.6"/>
        <circle cx="65" cy="55" r="2" fill="#fff" opacity="0.6"/>
        <circle cx="35" cy="65" r="2" fill="${brandColor}" opacity="0.8"/>
        <circle cx="45" cy="65" r="2" fill="#fff" opacity="0.6"/>
        <circle cx="55" cy="65" r="2" fill="#fff" opacity="0.6"/>
        <circle cx="65" cy="65" r="2" fill="${brandColor}" opacity="0.8"/>
        <!-- Core text -->
        <text x="50" y="54" font-family="'Outfit', sans-serif" font-weight="800" font-size="10" fill="#fff" text-anchor="middle">${brand}</text>
      </svg>
    `;
  }
  
  if (category === "Tarjetas Madre") {
    return `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: 100%;">
        <rect x="10" y="10" width="80" height="80" rx="4" fill="#0f111a" stroke="#2a2c3d" stroke-width="2" />
        <!-- CPU Socket -->
        <rect x="38" y="25" width="24" height="24" rx="2" fill="#2d3047" stroke="${brandColor}" stroke-width="1.5" />
        <rect x="44" y="31" width="12" height="12" fill="#1b1c28" opacity="0.8"/>
        <!-- RAM Slots -->
        <rect x="70" y="20" width="3" height="34" rx="1" fill="#1e2030" stroke="#3d4263" stroke-width="0.5"/>
        <rect x="75" y="20" width="3" height="34" rx="1" fill="#1e2030" stroke="${brandColor}" stroke-width="0.5"/>
        <rect x="80" y="20" width="3" height="34" rx="1" fill="#1e2030" stroke="#3d4263" stroke-width="0.5"/>
        <!-- PCIe Slots -->
        <rect x="20" y="65" width="50" height="4" rx="1" fill="#2d3047" stroke="${brandColor}" stroke-width="0.8"/>
        <rect x="20" y="77" width="40" height="3" rx="1" fill="#1e2030" stroke="#3d4263" stroke-width="0.5"/>
        <!-- Heatsink design -->
        <rect x="15" y="20" width="16" height="30" rx="1" fill="#1b1c28" stroke="#3d4263" stroke-width="0.8" />
        <path d="M 18 25 L 28 25 M 18 30 L 28 30 M 18 35 L 28 35" stroke="#3d4263" stroke-width="1"/>
      </svg>
    `;
  }
  
  if (category === "Tarjetas de Video") {
    return `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: 100%;">
        <rect x="10" y="30" width="80" height="40" rx="4" fill="#1a1c29" stroke="${brandColor}" stroke-width="2" />
        <!-- Cooling Fan 1 -->
        <circle cx="34" cy="50" r="13" fill="#0c0d15" stroke="#2d3047" stroke-width="1.5" />
        <circle cx="34" cy="50" r="4" fill="${brandColor}" />
        <!-- Cooling Fan 2 -->
        <circle cx="66" cy="50" r="13" fill="#0c0d15" stroke="#2d3047" stroke-width="1.5" />
        <circle cx="66" cy="50" r="4" fill="${brandColor}" />
        <!-- Connectors PCIe -->
        <rect x="25" y="70" width="50" height="3" fill="#cca300" rx="0.5"/>
        <!-- Design Lines -->
        <path d="M 12 35 L 88 35" stroke="${brandColor}" stroke-width="1.5" opacity="0.6"/>
        <text x="50" y="22" font-family="'Outfit', sans-serif" font-weight="700" font-size="7" fill="#8e94a5" text-anchor="middle">GEFORCE RTX</text>
      </svg>
    `;
  }
  
  if (category === "Memoria RAM") {
    return `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: 100%;">
        <rect x="5" y="40" width="90" height="20" rx="2" fill="#151722" stroke="#2d3047" stroke-width="1.5" />
        <!-- RAM Gold pins -->
        <rect x="10" y="60" width="80" height="2.5" fill="#cca300"/>
        <!-- Memory modules -->
        <rect x="15" y="44" width="10" height="12" rx="1" fill="#2d3047"/>
        <rect x="30" y="44" width="10" height="12" rx="1" fill="#2d3047"/>
        <rect x="45" y="44" width="10" height="12" rx="1" fill="#2d3047"/>
        <rect x="60" y="44" width="10" height="12" rx="1" fill="#2d3047"/>
        <rect x="75" y="44" width="10" height="12" rx="1" fill="#2d3047"/>
        <!-- LED top glow bar -->
        <rect x="8" y="37" width="84" height="3" rx="0.5" fill="${brandColor}" opacity="0.9"/>
      </svg>
    `;
  }
  
  if (category === "Almacenamiento") {
    return `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: 100%;">
        <rect x="15" y="35" width="70" height="30" rx="3" fill="#1d1e2c" stroke="#3d4263" stroke-width="1.8" />
        <!-- Pins and connector -->
        <rect x="15" y="42" width="4" height="16" fill="#cca300"/>
        <!-- Storage chips -->
        <rect x="28" y="40" width="14" height="20" rx="1" fill="#0f111a" stroke="${brandColor}" stroke-width="0.8"/>
        <rect x="48" y="40" width="14" height="20" rx="1" fill="#0f111a" stroke="${brandColor}" stroke-width="0.8"/>
        <!-- Brand Sticker details -->
        <rect x="67" y="38" width="12" height="24" rx="0.5" fill="${brandColor}" opacity="0.3"/>
        <text x="73" y="52" font-family="'Outfit', sans-serif" font-weight="700" font-size="6" fill="#fff" text-anchor="middle">M.2</text>
      </svg>
    `;
  }
  
  if (category === "Fuentes de Poder") {
    return `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: 100%;">
        <rect x="15" y="15" width="70" height="70" rx="6" fill="#161824" stroke="#2d3047" stroke-width="2" />
        <!-- Fan grill circular pattern -->
        <circle cx="50" cy="50" r="24" fill="#0c0d15" stroke="${brandColor}" stroke-width="1.5" />
        <circle cx="50" cy="50" r="18" fill="none" stroke="#2d3047" stroke-width="1" />
        <circle cx="50" cy="50" r="12" fill="none" stroke="#2d3047" stroke-width="1" />
        <!-- Inner Fan structure -->
        <circle cx="50" cy="50" r="4" fill="${brandColor}"/>
        <!-- Ventilation honeycomb dots -->
        <circle cx="25" cy="25" r="1" fill="#fff" opacity="0.3"/>
        <circle cx="25" cy="35" r="1" fill="#fff" opacity="0.3"/>
        <circle cx="25" cy="45" r="1" fill="#fff" opacity="0.3"/>
        <circle cx="25" cy="55" r="1" fill="#fff" opacity="0.3"/>
        <circle cx="25" cy="65" r="1" fill="#fff" opacity="0.3"/>
        <circle cx="25" cy="75" r="1" fill="#fff" opacity="0.3"/>
        <!-- Cable bundle exit -->
        <rect x="76" y="65" width="12" height="12" rx="1" fill="#2d3047" />
        <path d="M 82 71 Q 95 71 95 85" fill="none" stroke="#000" stroke-width="4"/>
        <path d="M 82 71 Q 95 71 95 85" fill="none" stroke="#cca300" stroke-width="1"/>
      </svg>
    `;
  }
  
  return `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: 100%;">
      <circle cx="50" cy="50" r="40" fill="#2d3047" stroke="${brandColor}" stroke-width="2" />
      <text x="50" y="55" fill="#fff" text-anchor="middle">TECH</text>
    </svg>
  `;
}

// --- TOAST NOTIFICATIONS ---
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  const icon = type === "success" ? "fa-check-circle" : "fa-exclamation-triangle";
  toast.innerHTML = `
    <i class="fas ${icon}"></i>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  // Slide out after 3.5s
  setTimeout(() => {
    toast.style.animation = "none";
    toast.offsetHeight; // Trigger reflow
    toast.style.animation = "slide-in-toast var(--transition-normal) reverse forwards";
    
    // Remove from DOM
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3500);
}

// --- SHOPPING CART MANAGEMENT ---
function updateCartUI() {
  const itemsContainer = document.getElementById("cart-items-container");
  const cartCounter = document.getElementById("cart-counter");
  const cartSubtotal = document.getElementById("cart-subtotal");
  const cartShipping = document.getElementById("cart-shipping");
  const cartTax = document.getElementById("cart-tax");
  const cartTotal = document.getElementById("cart-total");
  
  if (!itemsContainer) return;
  
  // Count items
  const totalItemsCount = STATE.cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCounter.textContent = totalItemsCount;
  
  if (STATE.cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="cart-empty">
        <i class="fas fa-shopping-basket"></i>
        <p>Tu carrito está vacío. ¡Explora el catálogo y añade componentes de ensueño!</p>
        <a href="#catalog" class="btn btn-primary btn-sm" onclick="toggleCartDrawer(false)">Ver Catálogo</a>
      </div>
    `;
    cartSubtotal.textContent = "$0.00";
    cartShipping.textContent = "$0.00";
    cartTax.textContent = "$0.00";
    cartTotal.textContent = "$0.00";
    return;
  }
  
  // Render items
  itemsContainer.innerHTML = STATE.cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">
        ${getProductSVG(item.product.category, item.product.brand)}
      </div>
      <div class="cart-item-info">
        <h4>${item.product.name}</h4>
        <div class="cart-item-price">$${(item.product.price * item.quantity).toFixed(2)}</div>
        <div style="font-size: 0.75rem; color: var(--text-dim)">$${item.product.price.toFixed(2)} c/u</div>
      </div>
      <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 8px;">
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="adjustCartQuantity('${item.product.id}', -1)" aria-label="Reducir">
            <i class="fas fa-minus"></i>
          </button>
          <span class="qty-val">${item.quantity}</span>
          <button class="qty-btn" onclick="adjustCartQuantity('${item.product.id}', 1)" aria-label="Aumentar">
            <i class="fas fa-plus"></i>
          </button>
        </div>
        <button class="cart-item-delete" onclick="removeFromCart('${item.product.id}')" aria-label="Eliminar item">
          <i class="far fa-trash-alt"></i> Eliminar
        </button>
      </div>
    </div>
  `).join("");
  
  // Calculate pricing
  const subtotal = STATE.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  // Free shipping over $500, else $15
  const shipping = subtotal > 500 ? 0.00 : 15.00;
  const tax = subtotal * 0.16; // 16% IVA
  const total = subtotal + shipping + tax;
  
  cartSubtotal.textContent = `$${subtotal.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
  cartShipping.textContent = shipping === 0 ? "GRATIS" : `$${shipping.toFixed(2)}`;
  cartTax.textContent = `$${tax.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
  cartTotal.textContent = `$${total.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
}

function addToCart(productId, silent = false) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  
  const existingItemIndex = STATE.cart.findIndex(item => item.product.id === productId);
  
  if (existingItemIndex > -1) {
    if (STATE.cart[existingItemIndex].quantity < product.stock) {
      STATE.cart[existingItemIndex].quantity += 1;
    } else {
      showToast(`Stock máximo alcanzado para este producto (${product.stock} unidades)`, "warning");
      return;
    }
  } else {
    STATE.cart.push({
      product: product,
      quantity: 1
    });
  }
  
  saveCartToStorage();
  updateCartUI();
  
  if (!silent) {
    showToast(`"${product.name}" añadido al carrito.`);
  }
}

function removeFromCart(productId) {
  const item = STATE.cart.find(i => i.product.id === productId);
  STATE.cart = STATE.cart.filter(item => item.product.id !== productId);
  saveCartToStorage();
  updateCartUI();
  if (item) {
    showToast(`"${item.product.name}" eliminado del carrito.`, "warning");
  }
}

function adjustCartQuantity(productId, amount) {
  const item = STATE.cart.find(i => i.product.id === productId);
  if (!item) return;
  
  const newQty = item.quantity + amount;
  if (newQty <= 0) {
    removeFromCart(productId);
  } else if (newQty > item.product.stock) {
    showToast(`No hay más existencias disponibles en stock`, "warning");
  } else {
    item.quantity = newQty;
    saveCartToStorage();
    updateCartUI();
  }
}

function toggleCartDrawer(open) {
  const drawer = document.getElementById("cart-drawer");
  if (open) {
    drawer.classList.add("open");
  } else {
    drawer.classList.remove("open");
  }
}

// --- PRODUCT DETAILS MODAL ---
function openProductModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  
  const modal = document.getElementById("product-modal");
  const gridContainer = document.getElementById("modal-content-grid");
  
  // Render stars
  let starsHtml = "";
  const ratingInt = Math.floor(product.rating);
  for (let i = 1; i <= 5; i++) {
    if (i <= ratingInt) {
      starsHtml += '<i class="fas fa-star"></i>';
    } else if (i - 0.5 === product.rating) {
      starsHtml += '<i class="fas fa-star-half-alt"></i>';
    } else {
      starsHtml += '<i class="far fa-star"></i>';
    }
  }
  
  // Render specs list
  const specsHtml = Object.entries(product.specs).map(([name, val]) => `
    <div class="spec-item">
      <div class="spec-name">${name}</div>
      <div class="spec-val">${val}</div>
    </div>
  `).join("");
  
  gridContainer.innerHTML = `
    <div class="modal-image-wrap">
      ${getProductSVG(product.category, product.brand)}
    </div>
    <div class="modal-details">
      <div class="modal-meta">
        <span class="badge badge-purple">${product.category}</span>
        <span class="badge badge-cyan">${product.brand}</span>
        <span style="font-size: 0.85rem; color: ${product.stock > 5 ? 'var(--accent-green)' : 'var(--accent-orange)'}">
          <i class="fas fa-circle" style="font-size: 0.65rem; margin-right: 6px;"></i>
          ${product.stock > 0 ? `En Stock (${product.stock} u.)` : 'Agotado'}
        </span>
      </div>
      
      <h2 class="modal-title">${product.name}</h2>
      
      <div class="modal-rating">
        ${starsHtml}
        <span>(${product.reviews} reseñas de clientes)</span>
      </div>
      
      <div class="modal-price">$${product.price.toLocaleString('en-US', {minimumFractionDigits: 2})}</div>
      
      <p class="modal-desc">${product.description}</p>
      
      <div class="modal-specs-title">Especificaciones Técnicas</div>
      <div class="modal-specs">
        ${specsHtml}
      </div>
      
      <div class="modal-actions">
        <button class="btn btn-primary" onclick="addToCart('${product.id}'); closeModal();" style="flex: 1;" ${product.stock === 0 ? 'disabled' : ''}>
          <i class="fas fa-cart-plus"></i> Añadir al Carrito
        </button>
        <button class="btn btn-secondary" onclick="closeModal();">Cerrar</button>
      </div>
    </div>
  `;
  
  modal.classList.add("open");
}

function closeModal() {
  const modal = document.getElementById("product-modal");
  modal.classList.remove("open");
}

// --- CATALOG RENDERING & FILTERING ---
function renderCatalogFilters() {
  const categoryContainer = document.getElementById("category-filters-container");
  const brandContainer = document.getElementById("brand-filters-container");
  
  if (!categoryContainer || !brandContainer) return;
  
  // Unique categories
  const categories = [...new Set(PRODUCTS.map(p => p.category))];
  // Unique brands
  const brands = [...new Set(PRODUCTS.map(p => p.brand))];
  
  // Render category checkboxes
  categoryContainer.innerHTML = categories.map(cat => {
    const count = PRODUCTS.filter(p => p.category === cat).length;
    const isChecked = STATE.activeFilters.categories.includes(cat) ? "checked" : "";
    return `
      <label class="filter-checkbox">
        <input type="checkbox" value="${cat}" class="category-filter-input" ${isChecked} onchange="handleCategoryFilterChange()">
        <div class="checkbox-custom"></div>
        <span>${cat}</span>
        <span class="filter-count">(${count})</span>
      </label>
    `;
  }).join("");
  
  // Render brand checkboxes
  brandContainer.innerHTML = brands.map(brand => {
    const count = PRODUCTS.filter(p => p.brand === brand).length;
    const isChecked = STATE.activeFilters.brands.includes(brand) ? "checked" : "";
    return `
      <label class="filter-checkbox">
        <input type="checkbox" value="${brand}" class="brand-filter-input" ${isChecked} onchange="handleBrandFilterChange()">
        <div class="checkbox-custom"></div>
        <span>${brand}</span>
        <span class="filter-count">(${count})</span>
      </label>
    `;
  }).join("");
}

function renderCatalogProducts() {
  const grid = document.getElementById("products-grid");
  const counter = document.getElementById("results-counter");
  
  if (!grid) return;
  
  // Filter products
  let filtered = PRODUCTS.filter(product => {
    // Category check
    if (STATE.activeFilters.categories.length > 0 && !STATE.activeFilters.categories.includes(product.category)) {
      return false;
    }
    // Brand check
    if (STATE.activeFilters.brands.length > 0 && !STATE.activeFilters.brands.includes(product.brand)) {
      return false;
    }
    // Price range check
    if (product.price < STATE.activeFilters.priceMin || product.price > STATE.activeFilters.priceMax) {
      return false;
    }
    // Search query check
    if (STATE.activeFilters.searchQuery) {
      const q = STATE.activeFilters.searchQuery.toLowerCase();
      const inName = product.name.toLowerCase().includes(q);
      const inDesc = product.description.toLowerCase().includes(q);
      const inBrand = product.brand.toLowerCase().includes(q);
      const inSpecs = Object.entries(product.specs).some(([k, v]) => v.toLowerCase().includes(q));
      if (!inName && !inDesc && !inBrand && !inSpecs) return false;
    }
    return true;
  });
  
  // Sort products
  if (STATE.sortBy === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (STATE.sortBy === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (STATE.sortBy === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else {
    // Featured / default sorting
    filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }
  
  // Update results counter
  counter.textContent = `Mostrando ${filtered.length} de ${PRODUCTS.length} productos`;
  
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <i class="fas fa-search-minus"></i>
        <h3>No se encontraron productos</h3>
        <p>Prueba ajustando los filtros de precio o quitando las categorías seleccionadas.</p>
        <button class="btn btn-secondary btn-sm" onclick="resetAllFilters()" style="margin-top: 14px;">Restablecer Filtros</button>
      </div>
    `;
    return;
  }
  
  // Render cards
  grid.innerHTML = filtered.map(product => {
    // Rating star rendering
    let starsHtml = "";
    const ratingInt = Math.floor(product.rating);
    for (let i = 1; i <= 5; i++) {
      if (i <= ratingInt) {
        starsHtml += '<i class="fas fa-star"></i>';
      } else if (i - 0.5 === product.rating) {
        starsHtml += '<i class="fas fa-star-half-alt"></i>';
      } else {
        starsHtml += '<i class="far fa-star"></i>';
      }
    }
    
    // Spec hints to put on the card
    const keySpecName = product.category === "Procesadores" ? "Socket" : (product.category === "Tarjetas Madre" ? "Socket" : (product.category === "Tarjetas de Video" ? "Memoria de Video" : "Capacidad"));
    const keySpecVal = product.specs[keySpecName] || "";
    
    return `
      <div class="product-card glass-panel">
        ${product.featured ? '<span class="product-card-badge badge badge-purple">Elite</span>' : ''}
        
        <div class="product-card-image" onclick="openProductModal('${product.id}')" style="cursor: pointer;">
          ${getProductSVG(product.category, product.brand)}
        </div>
        
        <div class="product-card-info">
          <div class="product-card-category">${product.category}</div>
          <h3 class="product-card-title" onclick="openProductModal('${product.id}')" style="cursor: pointer;">${product.name}</h3>
          
          <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 12px;">
            <strong>${keySpecName}:</strong> ${keySpecVal}
          </div>
          
          <div class="product-card-rating">
            ${starsHtml}
            <span>(${product.reviews})</span>
          </div>
          
          <div class="product-card-footer">
            <div class="product-card-price">
              <span class="price-currency">$</span>${product.price.toFixed(2)}
            </div>
            <div class="product-card-actions">
              <button class="btn-icon" onclick="openProductModal('${product.id}')" aria-label="Ver detalles">
                <i class="far fa-eye"></i>
              </button>
              <button class="btn btn-primary" style="padding: 10px 14px;" onclick="addToCart('${product.id}')" aria-label="Añadir al carrito" ${product.stock === 0 ? 'disabled' : ''}>
                <i class="fas fa-cart-plus"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// --- FILTER EVENT HANDLERS ---
function handleCategoryFilterChange() {
  const checkboxes = document.querySelectorAll(".category-filter-input");
  STATE.activeFilters.categories = Array.from(checkboxes)
    .filter(cb => cb.checked)
    .map(cb => cb.value);
  renderCatalogProducts();
}

function handleBrandFilterChange() {
  const checkboxes = document.querySelectorAll(".brand-filter-input");
  STATE.activeFilters.brands = Array.from(checkboxes)
    .filter(cb => cb.checked)
    .map(cb => cb.value);
  renderCatalogProducts();
}

function initPriceSlider() {
  const minInput = document.getElementById("price-min-input");
  const maxInput = document.getElementById("price-max-input");
  const minBox = document.getElementById("price-min-box");
  const maxBox = document.getElementById("price-max-box");
  
  if (!minInput || !maxInput) return;
  
  const updateSlider = () => {
    let minVal = parseInt(minInput.value);
    let maxVal = parseInt(maxInput.value);
    
    // Don't overlap
    if (minVal > maxVal - 50) {
      if (this === minInput) {
        minInput.value = maxVal - 50;
        minVal = maxVal - 50;
      } else {
        maxInput.value = minVal + 50;
        maxVal = minVal + 50;
      }
    }
    
    STATE.activeFilters.priceMin = minVal;
    STATE.activeFilters.priceMax = maxVal;
    
    minBox.textContent = `$${minVal}`;
    maxBox.textContent = `$${maxVal}`;
    
    renderCatalogProducts();
  };
  
  minInput.addEventListener("input", updateSlider);
  maxInput.addEventListener("input", updateSlider);
}

function resetAllFilters() {
  STATE.activeFilters.categories = [];
  STATE.activeFilters.brands = [];
  STATE.activeFilters.priceMin = 0;
  STATE.activeFilters.priceMax = 3000;
  STATE.activeFilters.searchQuery = "";
  
  const searchInput = document.getElementById("search-input");
  if (searchInput) searchInput.value = "";
  
  const minInput = document.getElementById("price-min-input");
  const maxInput = document.getElementById("price-max-input");
  if (minInput && maxInput) {
    minInput.value = 0;
    maxInput.value = 3000;
    document.getElementById("price-min-box").textContent = "$0";
    document.getElementById("price-max-box").textContent = "$3,000";
  }
  
  renderCatalogFilters();
  renderCatalogProducts();
}

// --- PC BUILDER WIZARD LOGIC ---
let currentSelectionCategory = null;

function openBuilderSelection(category) {
  currentSelectionCategory = category;
  const overlay = document.getElementById("builder-selection-overlay");
  const overlayTitle = document.getElementById("overlay-title");
  const listContainer = document.getElementById("overlay-list-container");
  
  overlayTitle.textContent = `Seleccionar ${category}`;
  
  // Filter products for this category
  const filtered = PRODUCTS.filter(p => p.category === category);
  
  if (filtered.length === 0) {
    listContainer.innerHTML = `<div style="text-align: center; color: var(--text-dim); padding: 40px 0;">No hay componentes en esta categoría.</div>`;
  } else {
    listContainer.innerHTML = filtered.map(item => {
      // Extra details for PC builder decision
      let metaStr = "";
      if (category === "Procesadores") {
        metaStr = `Socket: ${item.specs["Socket"]} | TDP: ${item.specs["TDP (Consumo)"]}`;
      } else if (category === "Tarjetas Madre") {
        metaStr = `Socket: ${item.specs["Socket"]} | RAM: ${item.specs["Tipo de Memoria"]}`;
      } else if (category === "Tarjetas de Video") {
        metaStr = `Consumo: ${item.specs["Consumo (TDP)"]} | PSU Mínima: ${item.specs["PSU Recomendada"]}`;
      } else if (category === "Memoria RAM") {
        metaStr = `Tipo: ${item.specs["Tipo de Memoria"]} | Frecuencia: ${item.specs["Frecuencia"]}`;
      } else if (category === "Fuentes de Poder") {
        metaStr = `Potencia: ${item.specs["Potencia"]} | Eficiencia: ${item.specs["Certificación"]}`;
      } else if (category === "Almacenamiento") {
        metaStr = `Formato: ${item.specs["Formato"]} | Lectura: ${item.specs["Lectura Secuencial"]}`;
      }
      
      // Highlight if current item is selected
      const isSelected = STATE.pcBuild[category] && STATE.pcBuild[category].id === item.id;
      const selectBtnTxt = isSelected ? "Seleccionado" : "Elegir";
      const selectBtnClass = isSelected ? "btn-secondary" : "btn-primary";
      
      return `
        <div class="overlay-item">
          <div class="item-img-placeholder">
            ${getProductSVG(item.category, item.brand)}
          </div>
          <div class="overlay-item-details">
            <h4>${item.name}</h4>
            <p>${metaStr}</p>
            <p style="font-size: 0.75rem; margin-top: 4px; color: ${item.stock > 0 ? 'var(--accent-green)' : 'var(--accent-pink)'}">
              ${item.stock > 0 ? 'Disponible' : 'Agotado'}
            </p>
          </div>
          <div class="overlay-item-right">
            <span class="overlay-item-price">$${item.price.toFixed(2)}</span>
            <button class="btn ${selectBtnClass}" onclick="selectBuilderItem('${item.id}')" ${item.stock === 0 ? 'disabled' : ''}>
              ${selectBtnTxt}
            </button>
          </div>
        </div>
      `;
    }).join("");
  }
  
  overlay.classList.add("open");
}

function closeBuilderSelection() {
  const overlay = document.getElementById("builder-selection-overlay");
  overlay.classList.remove("open");
  currentSelectionCategory = null;
}

function selectBuilderItem(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  
  const category = product.category;
  STATE.pcBuild[category] = product;
  
  closeBuilderSelection();
  updateBuilderUI();
  showToast(`Añadido "${product.name}" al ensamble.`);
}

function removeBuilderItem(category) {
  if (STATE.pcBuild[category]) {
    const name = STATE.pcBuild[category].name;
    STATE.pcBuild[category] = null;
    updateBuilderUI();
    showToast(`Se quitó "${name}" del ensamble.`, "warning");
  }
}

function resetBuilder() {
  Object.keys(STATE.pcBuild).forEach(k => {
    STATE.pcBuild[k] = null;
  });
  updateBuilderUI();
  showToast("Ensamble reiniciado por completo.", "warning");
}

function parseWattage(wattageStr) {
  if (!wattageStr) return 0;
  return parseInt(wattageStr.replace(/[^0-9]/g, '')) || 0;
}

function updateBuilderUI() {
  let totalBuildCost = 0;
  let totalWatts = 0;
  let itemsSelectedCount = 0;
  
  // Base background consumption for Motherboard + RAM + Storage + Fans
  let baseWatts = 0;
  
  // Loop categories
  Object.entries(STATE.pcBuild).forEach(([category, item]) => {
    const stepElement = document.querySelector(`.builder-step[data-category="${category}"]`);
    if (!stepElement) return;
    
    const nameLabel = stepElement.querySelector(".step-selected-item");
    const priceLabel = stepElement.querySelector(".step-price");
    const selectBtn = stepElement.querySelector(".btn-step-select");
    const removeBtn = stepElement.querySelector(".btn-step-remove");
    
    if (item) {
      itemsSelectedCount++;
      totalBuildCost += item.price;
      
      // Update element states
      stepElement.classList.add("completed");
      nameLabel.textContent = item.name;
      nameLabel.classList.remove("empty");
      priceLabel.textContent = `$${item.price.toFixed(2)}`;
      
      selectBtn.textContent = "Cambiar";
      removeBtn.style.display = "inline-block";
      
      // Calculate Watts
      if (category === "Procesadores") {
        totalWatts += parseWattage(item.specs["TDP (Consumo)"]);
      } else if (category === "Tarjetas de Video") {
        totalWatts += parseWattage(item.specs["Consumo (TDP)"]);
      } else if (category === "Tarjetas Madre") {
        baseWatts += 50; // standard motherboard draw
      } else if (category === "Memoria RAM") {
        baseWatts += 15;
      } else if (category === "Almacenamiento") {
        baseWatts += 10;
      }
    } else {
      stepElement.classList.remove("completed");
      stepElement.classList.remove("active");
      
      nameLabel.textContent = category === "Tarjetas de Video" ? "Sin seleccionar (Opcional si el CPU tiene integrados)" : "Sin seleccionar";
      nameLabel.classList.add("empty");
      priceLabel.textContent = "$0.00";
      
      selectBtn.textContent = "Seleccionar";
      removeBtn.style.display = "none";
    }
  });
  
  // Add base motherboard/RAM draw if at least motherboard/RAM is selected
  totalWatts += baseWatts;
  if (itemsSelectedCount > 0 && totalWatts === 0) totalWatts = 40; // minimum standby
  
  // Set current active step in builder (first empty step)
  let foundActive = false;
  Object.keys(STATE.pcBuild).forEach(category => {
    const stepElement = document.querySelector(`.builder-step[data-category="${category}"]`);
    if (!stepElement) return;
    
    if (!STATE.pcBuild[category] && !foundActive) {
      stepElement.classList.add("active");
      foundActive = true;
    } else {
      stepElement.classList.remove("active");
    }
  });
  
  // Update sidebar totals
  document.getElementById("builder-selected-count").textContent = `${itemsSelectedCount} / 6`;
  document.getElementById("builder-total-watts").textContent = `${totalWatts} W`;
  document.getElementById("builder-total-price").textContent = `$${totalBuildCost.toLocaleString('en-US', {minimumFractionDigits: 2})}`;
  
  // Enable / disable checkout button
  // A complete build requires CPU, Motherboard, RAM, Storage, and PSU (GPU can be optional technically, but we check if PSU is there to calculate wattage)
  const isEssentialSelected = STATE.pcBuild["Procesadores"] && 
                               STATE.pcBuild["Tarjetas Madre"] && 
                               STATE.pcBuild["Memoria RAM"] && 
                               STATE.pcBuild["Almacenamiento"] && 
                               STATE.pcBuild["Fuentes de Poder"];
                               
  const addToCartBtn = document.getElementById("btn-add-build-to-cart");
  if (isEssentialSelected) {
    addToCartBtn.disabled = false;
  } else {
    addToCartBtn.disabled = true;
  }
  
  // Compatibility Engine validations
  validateCompatibility(totalWatts);
}

function validateCompatibility(totalWatts) {
  const box = document.getElementById("compatibility-box");
  const title = document.getElementById("compatibility-title");
  const desc = document.getElementById("compatibility-desc");
  
  if (!box) return;
  
  const cpu = STATE.pcBuild["Procesadores"];
  const mb = STATE.pcBuild["Tarjetas Madre"];
  const psu = STATE.pcBuild["Fuentes de Poder"];
  const ram = STATE.pcBuild["Memoria RAM"];
  
  // Reset style
  box.className = "compatibility-status ok";
  box.querySelector("i").className = "fas fa-check-circle";
  title.textContent = "Componentes Compatibles";
  desc.textContent = "¡Todo va de maravilla! No hay conflictos lógicos de sockets ni de consumo eléctrico en tu ensamble actual.";
  
  // 1. Check socket CPU vs Motherboard
  if (cpu && mb) {
    const cpuSocket = cpu.specs["Socket"];
    const mbSocket = mb.specs["Socket"];
    
    if (cpuSocket !== mbSocket) {
      box.className = "compatibility-status error";
      box.querySelector("i").className = "fas fa-times-circle";
      title.textContent = "Conflicto de Socket";
      desc.textContent = `Error crítico: El procesador seleccionado utiliza el socket ${cpuSocket}, pero la placa madre utiliza el socket ${mbSocket}. Físicamente no encajarán.`;
      return;
    }
  }
  
  // 2. Check RAM type compatibility (DDR4 vs DDR5)
  if (mb && ram) {
    const mbRamType = mb.specs["Tipo de Memoria"];
    const ramType = ram.specs["Tipo de Memoria"];
    
    if (mbRamType !== ramType) {
      box.className = "compatibility-status error";
      box.querySelector("i").className = "fas fa-times-circle";
      title.textContent = "Incompatibilidad de Memoria RAM";
      desc.textContent = `Error crítico: La placa madre soporta memoria tipo ${mbRamType}, pero has seleccionado memoria RAM tipo ${ramType}.`;
      return;
    }
  }
  
  // 3. Power supply capacity vs power requirements
  if (psu) {
    const psuWatts = parseWattage(psu.specs["Potencia"]);
    
    if (psuWatts < totalWatts) {
      box.className = "compatibility-status error";
      box.querySelector("i").className = "fas fa-exclamation-triangle";
      title.textContent = "Insuficiencia de Poder (PSU)";
      desc.textContent = `Error crítico: Tu configuración requiere aproximadamente ${totalWatts}W, pero tu fuente de poder solo provee ${psuWatts}W. El sistema no encenderá o se apagará bajo carga.`;
      return;
    } else if (psuWatts < totalWatts * 1.2) {
      // Safe margin warning (20%)
      box.className = "compatibility-status warning";
      box.querySelector("i").className = "fas fa-exclamation-triangle";
      title.textContent = "Margen de Energía Reducido";
      desc.textContent = `Advertencia: El consumo estimado (${totalWatts}W) está muy cerca de la capacidad de la fuente (${psuWatts}W). Te recomendamos elegir una fuente de mayor wattage para tener un margen seguro (min. 20%).`;
      return;
    }
  }
  
  // 4. Default start prompt
  const itemsCount = Object.values(STATE.pcBuild).filter(item => item !== null).length;
  if (itemsCount === 0) {
    box.className = "compatibility-status ok";
    title.textContent = "Ensamble Limpio";
    desc.textContent = "Empieza a seleccionar tus componentes para verificar compatibilidad técnica en tiempo real.";
  }
}

function addBuildToCart() {
  Object.values(STATE.pcBuild).forEach(item => {
    if (item) {
      addToCart(item.id, true); // add silently
    }
  });
  showToast("¡Todo tu ensamble personalizado ha sido añadido al carrito!");
  toggleCartDrawer(true);
}

// --- EVENT INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
  // Load stored cart
  loadCartFromStorage();
  updateCartUI();
  
  // Render filters and products
  renderCatalogFilters();
  renderCatalogProducts();
  
  // Price range slider initialization
  initPriceSlider();
  
  // Main Header scroll layout modification
  window.addEventListener("scroll", () => {
    const header = document.getElementById("main-header");
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
  
  // Global search input keypress listener
  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      STATE.activeFilters.searchQuery = e.target.value;
      renderCatalogProducts();
    });
  }
  
  // Sort selection changes
  const sortSelect = document.getElementById("sort-select");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      STATE.sortBy = e.target.value;
      renderCatalogProducts();
    });
  }
  
  // Cart toggle buttons
  const cartToggleBtn = document.getElementById("cart-toggle-btn");
  const cartCloseBtn = document.getElementById("cart-close-btn");
  const cartOverlay = document.getElementById("cart-overlay");
  
  if (cartToggleBtn) cartToggleBtn.addEventListener("click", () => toggleCartDrawer(true));
  if (cartCloseBtn) cartCloseBtn.addEventListener("click", () => toggleCartDrawer(false));
  if (cartOverlay) cartOverlay.addEventListener("click", () => toggleCartDrawer(false));
  
  // Add PC builder click redirection from headers
  const headerBuilderBtn = document.getElementById("header-builder-btn");
  if (headerBuilderBtn) {
    headerBuilderBtn.addEventListener("click", () => {
      document.getElementById("pc-builder").scrollIntoView({ behavior: 'smooth' });
    });
  }
  
  // Add whole build to cart click
  const addBuildBtn = document.getElementById("btn-add-build-to-cart");
  if (addBuildBtn) {
    addBuildBtn.addEventListener("click", addBuildToCart);
  }
  
  // Reset build layout click
  const resetBuildBtn = document.getElementById("btn-reset-build");
  if (resetBuildBtn) {
    resetBuildBtn.addEventListener("click", resetBuilder);
  }
  
  // Close product modal clicking on backdrop
  const productModal = document.getElementById("product-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  if (productModal) {
    productModal.addEventListener("click", (e) => {
      if (e.target === productModal) closeModal();
    });
  }
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }
  
  // Clean dynamic categories filter action
  const clearCategoriesBtn = document.getElementById("clear-categories-btn");
  if (clearCategoriesBtn) {
    clearCategoriesBtn.addEventListener("click", () => {
      document.querySelectorAll(".category-filter-input").forEach(cb => cb.checked = false);
      STATE.activeFilters.categories = [];
      renderCatalogProducts();
    });
  }
  
  // Simulated payment checkout event
  const checkoutBtn = document.getElementById("cart-checkout-btn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (STATE.cart.length === 0) return;
      
      checkoutBtn.disabled = true;
      checkoutBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Procesando Pago...';
      
      setTimeout(() => {
        showToast("¡Compra Simulada con Éxito! Se ha enviado tu recibo de pago por correo.", "success");
        STATE.cart = [];
        saveCartToStorage();
        updateCartUI();
        toggleCartDrawer(false);
        
        checkoutBtn.disabled = false;
        checkoutBtn.innerHTML = '<i class="fas fa-credit-card"></i> Proceder al Pago';
      }, 2000);
    });
  }
  
  // Mobile Nav menu toggler
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener("click", () => {
      if (navMenu.style.display === "flex") {
        navMenu.style.display = "none";
      } else {
        navMenu.style.display = "flex";
        navMenu.style.flexDirection = "column";
        navMenu.style.position = "absolute";
        navMenu.style.top = "70px";
        navMenu.style.left = "0";
        navMenu.style.width = "100%";
        navMenu.style.background = "var(--bg-panel)";
        navMenu.style.padding = "20px";
        navMenu.style.borderBottom = "1px solid var(--border-glass)";
        navMenu.style.gap = "16px";
      }
    });
  }
  
  // Initialize PC Builder steps UI
  updateBuilderUI();
});
