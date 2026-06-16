// ===== DATOS DE PAÍSES Y CARACTERÍSTICAS GEOGRÁFICAS =====

const countriesData = {
    // NORTEAMÉRICA
    mexico: {
        name: 'México',
        region: 'Norteamérica',
        capital: 'Ciudad de México',
        area: '1,964,375 km²',
        population: '128 millones',
        mountain: 'Pico de Orizaba (5,636 m)',
        description: 'País ubicado en la región más septentrional de Mesoamérica. Posee una rica biodiversidad y patrimonio cultural milenario. Su economía es la segunda más grande de América Latina.',
        languages: 'Español, lenguas indígenas',
        religion: 'Catolicismo'
    },
    usa: {
        name: 'Estados Unidos',
        region: 'Norteamérica',
        capital: 'Washington D.C.',
        area: '9,833,517 km²',
        population: '331 millones',
        mountain: 'Monte Denali (6,190 m)',
        description: 'Potencia mundial con la economía más grande de América. Ubicado parcialmente en el continente americano, es líder en tecnología, innovación y desarrollo industrial.',
        languages: 'Inglés, español',
        religion: 'Protestantismo, catolicismo'
    },
    canada: {
        name: 'Canadá',
        region: 'Norteamérica',
        capital: 'Ottawa',
        area: '9,984,670 km²',
        population: '39 millones',
        mountain: 'Monte Robson (3,954 m)',
        description: 'Segundo país más grande del mundo en extensión territorial. Miembro del G7 con una economía desarrollada basada en recursos naturales y tecnología.',
        languages: 'Inglés, francés',
        religion: 'Catolicismo, protestantismo'
    },

    // CENTROAMÉRICA
    guatemala: {
        name: 'Guatemala',
        region: 'Centroamérica',
        capital: 'Ciudad de Guatemala',
        area: '108,889 km²',
        population: '18 millones',
        mountain: 'Volcán Tajumulco (4,220 m)',
        description: 'País montañoso con gran patrimonio maya. Posee volcanes activos y es considerado una joya de la biodiversidad centroamericana.',
        languages: 'Español, lenguas mayas',
        religion: 'Catolicismo, protestantismo'
    },
    belize: {
        name: 'Belice',
        region: 'Centroamérica',
        capital: 'Belmopán',
        area: '22,966 km²',
        population: '0.4 millones',
        mountain: 'Montaña Victoria (1,124 m)',
        description: 'Único país centroamericano de habla inglesa. Posee arrecifes coralinos y es destino turístico importante.',
        languages: 'Inglés, español',
        religion: 'Catolicismo, protestantismo'
    },
    honduras: {
        name: 'Honduras',
        region: 'Centroamérica',
        capital: 'Tegucigalpa',
        area: '112,090 km²',
        population: '10 millones',
        mountain: 'Volcán Cerro Las Minas (2,730 m)',
        description: 'País montañoso con importantes recursos naturales. Acceso a dos océanos (Atlántico y Pacífico).',
        languages: 'Español',
        religion: 'Catolicismo'
    },
    elsalvador: {
        name: 'El Salvador',
        region: 'Centroamérica',
        capital: 'San Salvador',
        area: '21,041 km²',
        population: '6.3 millones',
        mountain: 'Volcán Santa Ana (2,381 m)',
        description: 'País más pequeño y densamente poblado de Centroamérica. Conocido por sus volcanes y playas del Pacífico.',
        languages: 'Español',
        religion: 'Catolicismo, protestantismo'
    },
    nicaragua: {
        name: 'Nicaragua',
        region: 'Centroamérica',
        capital: 'Managua',
        area: '130,373 km²',
        population: '7 millones',
        mountain: 'Volcán Momotombo (1,297 m)',
        description: 'País con numerosos volcanes activos. Posee el lago más grande de Centroamérica.',
        languages: 'Español',
        religion: 'Catolicismo'
    },
    costarica: {
        name: 'Costa Rica',
        region: 'Centroamérica',
        capital: 'San José',
        area: '51,100 km²',
        population: '5.2 millones',
        mountain: 'Volcán Cerro Chirripó (3,820 m)',
        description: 'Pionero en conservación ambiental. Reconocido por su biodiversidad y estabilidad política en la región.',
        languages: 'Español',
        religion: 'Catolicismo'
    },
    panama: {
        name: 'Panamá',
        region: 'Centroamérica',
        capital: 'Ciudad de Panamá',
        area: '75,417 km²',
        population: '4.4 millones',
        mountain: 'Volcán Barú (3,475 m)',
        description: 'Ubicado estratégicamente entre dos océanos. Famoso por el Canal de Panamá, vital para el comercio mundial.',
        languages: 'Español, inglés',
        religion: 'Catolicismo'
    },

    // SUDAMÉRICA - REGIÓN ANDINA
    colombia: {
        name: 'Colombia',
        region: 'Sudamérica - Región Andina',
        capital: 'Bogotá',
        area: '1,141,748 km²',
        population: '52 millones',
        mountain: 'Pico Cristóbal Colón (5,730 m)',
        description: 'País ubicado en el noroeste de Sudamérica. Poseedor de la mayor biodiversidad por unidad de área en el mundo. Importante productor de café.',
        languages: 'Español',
        religion: 'Catolicismo'
    },
    ecuador: {
        name: 'Ecuador',
        region: 'Sudamérica - Región Andina',
        capital: 'Quito',
        area: '283,561 km²',
        population: '18 millones',
        mountain: 'Volcán Chimborazo (6,267 m)',
        description: 'Ubicado en la línea ecuatorial (de ahí su nombre). Hogar de la Amazonía occidental y las Islas Galápagos.',
        languages: 'Español, quechua',
        religion: 'Catolicismo'
    },
    peru: {
        name: 'Perú',
        region: 'Sudamérica - Región Andina',
        capital: 'Lima',
        area: '1,285,216 km²',
        population: '34 millones',
        mountain: 'Nevado Huascarán (6,768 m)',
        description: 'Cuna de la civilización inca. Posee patrimonio arqueológico incomparable, incluyendo Machu Picchu. Importante productor de minerales.',
        languages: 'Español, quechua, aimara',
        religion: 'Catolicismo'
    },
    bolivia: {
        name: 'Bolivia',
        region: 'Sudamérica - Región Andina',
        capital: 'La Paz/Sucre',
        area: '1,098,581 km²',
        population: '12 millones',
        mountain: 'Nevado Sajama (6,542 m)',
        description: 'País sin litoral ubicado en los Andes. Posee importantes depósitos de minerales y es el corazón cultural andino.',
        languages: 'Español, quechua, aimara',
        religion: 'Catolicismo'
    },
    chile: {
        name: 'Chile',
        region: 'Sudamérica - Región Andina',
        capital: 'Santiago',
        area: '756,096 km²',
        population: '19 millones',
        mountain: 'Volcán Ojos del Salado (6,893 m)',
        description: 'País alargado en la costa occidental de Sudamérica. Destacado por su economía desarrollada y estabilidad política en la región.',
        languages: 'Español',
        religion: 'Catolicismo'
    },
    argentina: {
        name: 'Argentina',
        region: 'Sudamérica - Cuenca del Plata',
        capital: 'Buenos Aires',
        area: '2,780,400 km²',
        population: '46 millones',
        mountain: 'Aconcagua (6,961 m - punto más alto de América)',
        description: 'Segunda economía más grande de América Latina. Ubicada en la región de la Cuenca del Plata, es líder en desarrollo humano de la región.',
        languages: 'Español',
        religion: 'Catolicismo'
    },

    // SUDAMÉRICA - REGIÓN AMAZÓNICA
    brasil: {
        name: 'Brasil',
        region: 'Sudamérica - Región Amazónica',
        capital: 'Brasilia',
        area: '8,514,877 km²',
        population: '215 millones',
        mountain: 'Pico da Neblina (2,994 m)',
        description: 'País más grande del continente americano. Posee el 60% de la Amazonía mundial, la mayor selva tropical del planeta. Economía más grande de América Latina.',
        languages: 'Portugués',
        religion: 'Catolicismo, protestantismo'
    },
    venezuela: {
        name: 'Venezuela',
        region: 'Sudamérica',
        capital: 'Caracas',
        area: '916,445 km²',
        population: '29 millones',
        mountain: 'Pico Espejo (4,942 m)',
        description: 'Ubicada en la costa noroccidental de Sudamérica. Rica en recursos naturales, especialmente petróleo.',
        languages: 'Español',
        religion: 'Catolicismo'
    },
    guyana: {
        name: 'Guyana',
        region: 'Sudamérica - Región Amazónica',
        capital: 'Georgetown',
        area: '214,969 km²',
        population: '0.8 millones',
        mountain: 'Monte Roraima (2,810 m)',
        description: 'Única excolonia británica en América del Sur. Rica en selva tropical y recursos naturales.',
        languages: 'Inglés, criollos',
        religion: 'Protestantismo, hinduismo'
    },
    surinam: {
        name: 'Surinam',
        region: 'Sudamérica - Región Amazónica',
        capital: 'Paramaribo',
        area: '163,820 km²',
        population: '0.6 millones',
        mountain: 'Juliana Top (1,230 m)',
        description: 'Excolonia holandesa. Ubicado en la región amazónica con importante biodiversidad.',
        languages: 'Neerlandés, inglés, holandés criollo',
        religion: 'Hinduismo, protestantismo, catolicismo'
    },
    paraguay: {
        name: 'Paraguay',
        region: 'Sudamérica - Cuenca del Plata',
        capital: 'Asunción',
        area: '406,752 km²',
        population: '7.3 millones',
        mountain: 'Cerro Peró (842 m)',
        description: 'País sin litoral en el corazón de Sudamérica. Ubicado en la región de la Cuenca del Plata, es importante productor hidroeléctrico.',
        languages: 'Español, guaraní',
        religion: 'Catolicismo'
    },
    uruguay: {
        name: 'Uruguay',
        region: 'Sudamérica - Cuenca del Plata',
        capital: 'Montevideo',
        area: '176,215 km²',
        population: '3.5 millones',
        mountain: 'Cerro Catedral (513 m)',
        description: 'Ubicado entre Argentina y Brasil. Destaca por su estabilidad política, educación de calidad e igualdad social en la región.',
        languages: 'Español',
        religion: 'Catolicismo, sin religión'
    },

    // AMÉRICA INSULAR
    cuba: {
        name: 'Cuba',
        region: 'América Insular - Caribe',
        capital: 'La Habana',
        area: '110,860 km²',
        population: '11 millones',
        mountain: 'Pico Turquino (1,974 m)',
        description: 'Isla más grande del Caribe. Ubicada estratégicamente entre el Golfo de México y el Mar Caribe.',
        languages: 'Español',
        religion: 'Catolicismo, santería'
    },
    republica_dominicana: {
        name: 'República Dominicana',
        region: 'América Insular - Caribe',
        capital: 'Santo Domingo',
        area: '48,671 km²',
        population: '11 millones',
        mountain: 'Pico Duarte (3,098 m)',
        description: 'Ubicada en la isla de La Hispaniola. Destino turístico importante del Caribe con playas de renombre mundial.',
        languages: 'Español',
        religion: 'Catolicismo'
    },
    haiti: {
        name: 'Haití',
        region: 'América Insular - Caribe',
        capital: 'Puerto Príncipe',
        area: '27,750 km²',
        population: '11 millones',
        mountain: 'Chaîne de la Selle (2,680 m)',
        description: 'Primer país independiente de América Latina (1804). Ubicado en la mitad occidental de la isla de La Hispaniola.',
        languages: 'Francés, criollo haitiano',
        religion: 'Catolicismo, vudú'
    },
    jamaica: {
        name: 'Jamaica',
        region: 'América Insular - Caribe',
        capital: 'Kingston',
        area: '11,424 km²',
        population: '2.8 millones',
        mountain: 'Blue Mountain Peak (2,256 m)',
        description: 'Isla ubicada al sur de Cuba. Importante destino turístico y productor de bauxita y aluminio.',
        languages: 'Inglés, criollo jamaicano',
        religion: 'Protestantismo, catolicismo'
    },
    "trinidad_tobago": {
        name: 'Trinidad y Tobago',
        region: 'América Insular - Caribe',
        capital: 'Puerto España',
        area: '5,128 km²',
        population: '1.4 millones',
        mountain: 'Pico del Norte (940 m)',
        description: 'Archipiélago ubicado frente a la costa de Venezuela. Rico en petróleo y recursos naturales.',
        languages: 'Inglés, español, hindi',
        religion: 'Protestantismo, catolicismo, hinduismo'
    },
    bahamas: {
        name: 'Bahamas',
        region: 'América Insular - Caribe',
        capital: 'Nassau',
        area: '13,878 km²',
        population: '0.4 millones',
        mountain: 'Monte Alvernia (63 m)',
        description: 'Archipiélago ubicado al norte del Caribe, cercano a Florida. Importante centro financiero.',
        languages: 'Inglés',
        religion: 'Protestantismo'
    }
};

const countryNameAliases = {
    'united states': 'usa',
    'united states of america': 'usa',
    'estados unidos': 'usa',
    'republica dominicana': 'republica_dominicana',
    'republica dominicana': 'republica_dominicana',
    'dominican republic': 'republica_dominicana',
    'trinidad and tobago': 'trinidad_tobago',
    'trinidad y tobago': 'trinidad_tobago',
    'saint kitts and nevis': 'saint_kitts_and_nevis',
    'antigua and barbuda': 'antigua_and_barbuda',
    'saint lucia': 'saint_lucia',
    'saint vincent and the grenadines': 'saint_vincent_and_the_grenadines'
};

// ===== REGIONES ESPECIALES =====
const specialRegions = {
    amazon: {
        name: 'Selva Amazónica',
        description: 'Mayor selva tropical del mundo, que ocupa aproximadamente 5.5 millones de km². Se extiende principalmente por Brasil (60%), pero también abarca territorios de Perú, Colombia, Venezuela, Ecuador, Bolivia, Guyana, Surinam y Guayana Francesa. Es considerada el "pulmón del mundo" por su importancia en la regulación del clima global. Alberga el 10% de todas las especies de vida del planeta.',
        coords: [-2, -60]
    },
    andes: {
        name: 'Región Andina',
        description: 'Cordillera más larga del mundo, extendida por 7,000 km a lo largo de la costa occidental de Sudamérica. Atraviesa Venezuela, Colombia, Ecuador, Perú, Bolivia, Chile y Argentina. Produce las montañas más altas de América, incluyendo el Aconcagua (6,961 m). Es centro de civilizaciones antiguas y recursos minerales valiosos.',
        coords: [-15, -70]
    },
    plataSub: {
        name: 'Cuenca del Plata',
        description: 'Segunda cuenca fluvial más grande del mundo (3.2 millones de km²), formada por los ríos Paraná, Uruguay y Paraguay. Abraza territorios de Argentina, Brasil, Bolivia, Paraguay y Uruguay. Es vital para la agricultura, transporte fluvial y energía hidroeléctrica de la región. Sus llanuras son entre las más fértiles del mundo.',
        coords: [-32, -58]
    }
};

// ===== INICIALIZAR MAPA =====
let map;
let geoJsonLayer;
let countryLayers = {};

function initMap() {
    // Centro de América (aprox)
    const centerLat = 4.5;
    const centerLng = -74.2;

    // Crear mapa
    map = L.map('map').setView([centerLat, centerLng], 3);

    // Capa de tiles con tono azul suave
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '© OpenStreetMap contributors © CARTO',
        maxZoom: 19,
        minZoom: 2
    }).addTo(map);

    // Cargar países con marcadores interactivos
    addCountryMarkers();

    // Agregar marcadores para regiones especiales
    addSpecialRegionMarkers();

    // Cerrar modal al hacer clic afuera
    setupModalHandlers();
}

// ===== CARGAR GEOJSON DE PAÍSES =====
function loadCountriesGeoJSON() {
    // Esta función ya no se usa - se reemplazó con marcadores
}

// ===== CENTROIDES DE PAÍSES (COORDENADAS APROX) =====
const countryCoordinates = {
    'Mexico': [23.6, -102.5],
    'United States of America': [38, -95],
    'Canada': [60, -107],
    'Guatemala': [15.5, -90.3],
    'Belize': [17.2, -88.9],
    'Honduras': [15, -86],
    'El Salvador': [13.8, -88.9],
    'Nicaragua': [13, -85],
    'Costa Rica': [10, -84],
    'Panama': [8, -80],
    'Colombia': [4.6, -74.3],
    'Ecuador': [-0.2, -78.5],
    'Peru': [-10, -75.7],
    'Brazil': [-10.3, -53.2],
    'Venezuela': [6.4, -66.6],
    'Guyana': [4.8, -58.9],
    'Suriname': [3.9, -56.1],
    'Bolivia': [-16.3, -63.6],
    'Chile': [-35.7, -71.5],
    'Argentina': [-38, -63.6],
    'Uruguay': [-33, -56],
    'Paraguay': [-23.4, -58.4],
    'Jamaica': [18.1, -77.3],
    'Cuba': [21.5, -77.8],
    'Dominican Republic': [18.9, -70.3],
    'Haiti': [19, -72.3],
    'Trinidad and Tobago': [10.7, -61.2],
    'Bahamas': [24.2, -76.1],
    'Barbados': [13.2, -59.5],
    'Grenada': [12, -61.7],
    'Saint Lucia': [13.9, -60.9],
    'Saint Vincent and the Grenadines': [12.9, -61.2],
    'Antigua and Barbuda': [17.1, -61.8],
    'Saint Kitts and Nevis': [17.3, -62.8]
};

// ===== AGREGAR MARCADORES DE PAÍSES (FALLBACK) =====
function addCountryMarkers() {
    for (let countryName in countryCoordinates) {
        const coords = countryCoordinates[countryName];
        const marker = L.circleMarker([coords[0], coords[1]], {
            radius: 8,
            fillColor: '#e8f0f7',
            color: '#0056b3',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.7
        }).addTo(map);

        marker.on('click', () => {
            showCountryDetails(countryName);
        });

        marker.bindTooltip(countryName, { permanent: false });
        countryLayers[countryName] = marker;

        // Hover effects
        marker.on('mouseover', () => {
            marker.setStyle({
                fillColor: '#b3d9ff',
                fillOpacity: 0.95,
                weight: 4
            });
        });

        marker.on('mouseout', () => {
            marker.setStyle({
                fillColor: '#e8f0f7',
                fillOpacity: 0.7,
                weight: 2
            });
        });
    }
}

// ===== ESTILOS DE PAÍSES =====
function getCountryStyle(feature) {
    return {
        weight: 2,
        opacity: 1,
        color: '#0056b3',
        dashArray: '',
        fillColor: '#e8f0f7',
        fillOpacity: 0.6
    };
}

// ===== FUNCIÓN PARA CADA CARACTERÍSTICA DEL GEOJSON =====
function onEachFeature(feature, layer) {
    // Esta función ya no se usa - se reemplazó con marcadores
}

// ===== MOSTRAR DETALLES DEL PAÍS EN MODAL =====
function normalizeCountryName(name) {
    return name.toLowerCase().trim()
        .replace(/\s+/g, ' ')
        .replace(/á/g, 'a')
        .replace(/é/g, 'e')
        .replace(/í/g, 'i')
        .replace(/ó/g, 'o')
        .replace(/ú/g, 'u')
        .replace(/ñ/g, 'n')
        .replace(/&/g, 'and')
        .replace(/[^a-z0-9 ]/g, '')
        .replace(/\s+/g, '_');
}

function showCountryDetails(countryName) {
    // Buscar país en los datos
    let countryData = null;
    let keyName = '';
    const normalizedName = normalizeCountryName(countryName);

    for (let key in countriesData) {
        if (countriesData[key].name.toLowerCase() === countryName.toLowerCase()) {
            countryData = countriesData[key];
            keyName = key;
            break;
        }
    }

    // Buscar por alias directo
    if (!countryData && countryNameAliases[normalizedName]) {
        keyName = countryNameAliases[normalizedName];
        countryData = countriesData[keyName];
    }

    // Si no encuentra, intentar búsqueda aproximada
    if (!countryData) {
        for (let key in countriesData) {
            const normalizedKey = normalizeCountryName(key);
            const normalizedDataName = normalizeCountryName(countriesData[key].name);
            if (normalizedKey === normalizedName || normalizedDataName === normalizedName || normalizedDataName.includes(normalizedName) || normalizedName.includes(normalizedKey)) {
                countryData = countriesData[key];
                keyName = key;
                break;
            }
        }
    }


    if (!countryData) {
        // Mostrar mensaje genérico si no hay datos
        showModal(countryName, `
            <div class="modal-section">
                <p>Información disponible para los países del continente americano.</p>
            </div>
        `);
        return;
    }

    // Construir contenido del modal
    const modalContent = `
        <div class="modal-section">
            <h3>Información General</h3>
            <p><strong>Región:</strong> ${countryData.region}</p>
            <p><strong>Capital:</strong> ${countryData.capital}</p>
            <p><strong>Área:</strong> ${countryData.area}</p>
            <p><strong>Población:</strong> ${countryData.population}</p>
        </div>

        <div class="modal-section">
            <h3>Característica Geográfica Principal</h3>
            <p><strong>${countryData.mountain}</strong></p>
        </div>

        <div class="modal-section">
            <h3>Descripción</h3>
            <p>${countryData.description}</p>
        </div>

        <div class="modal-section">
            <h3>Idiomas</h3>
            <p>${countryData.languages}</p>
        </div>

        <div class="modal-section">
            <h3>Religiones Principales</h3>
            <p>${countryData.religion}</p>
        </div>
    `;

    showModal(countryData.name, modalContent);
}

// ===== MOSTRAR MODAL =====
function showModal(title, content) {
    const modal = document.getElementById('countryModal');
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = content;
    modal.style.display = 'block';
}

// ===== CERRAR MODAL =====
function setupModalHandlers() {
    const modal = document.getElementById('countryModal');
    const closeBtn = document.querySelector('.close');

    closeBtn.onclick = () => {
        modal.style.display = 'none';
    };

    window.onclick = (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
}

// ===== AGREGAR MARCADORES PARA REGIONES ESPECIALES =====
function addSpecialRegionMarkers() {
    // Marcador para Selva Amazónica
    L.circleMarker(specialRegions.amazon.coords, {
        radius: 40,
        fillColor: '#4a9d6f',
        color: '#0056b3',
        weight: 2,
        opacity: 0.3,
        fillOpacity: 0.1,
        dashArray: '5, 5'
    }).addTo(map).on('click', () => {
        showSpecialRegionModal(specialRegions.amazon);
    }).bindTooltip('Selva Amazónica - Haz clic para más info', { permanent: false });

    // Marcador para Región Andina
    L.circleMarker(specialRegions.andes.coords, {
        radius: 35,
        fillColor: '#8b7355',
        color: '#0056b3',
        weight: 2,
        opacity: 0.3,
        fillOpacity: 0.1,
        dashArray: '5, 5'
    }).addTo(map).on('click', () => {
        showSpecialRegionModal(specialRegions.andes);
    }).bindTooltip('Región Andina - Haz clic para más info', { permanent: false });

    // Marcador para Cuenca del Plata
    L.circleMarker(specialRegions.plataSub.coords, {
        radius: 30,
        fillColor: '#4a90e2',
        color: '#0056b3',
        weight: 2,
        opacity: 0.3,
        fillOpacity: 0.1,
        dashArray: '5, 5'
    }).addTo(map).on('click', () => {
        showSpecialRegionModal(specialRegions.plataSub);
    }).bindTooltip('Cuenca del Plata - Haz clic para más info', { permanent: false });
}

// ===== MOSTRAR INFORMACIÓN DE REGIONES ESPECIALES =====
function showSpecialRegionModal(region) {
    const content = `
        <div class="modal-section">
            <h3>Características Principales</h3>
            <p>${region.description}</p>
        </div>
    `;
    showModal(region.name, content);
}

// ===== INICIALIZAR AL CARGAR LA PÁGINA =====
document.addEventListener('DOMContentLoaded', () => {
    initMap();
});
