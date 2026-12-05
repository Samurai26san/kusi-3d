// Catálogo. Precios referenciales en bolivianos (Bs). Edita libremente.
// edad: rango mínimo/máximo recomendado. ilustracion: clave del dibujo SVG en main.js.
// imagen: prefijo del render en img/; se usan <prefijo>_iso|_frontal|_trasera.webp (reemplaza al dibujo). nuevo: muestra la insignia "Nuevo".
export const CATEGORIAS = {
  bolivia: 'Bolivia y cultura',
  mates: 'Matemáticas',
  lenguaje: 'Lenguaje',
  stem: 'Ciencia y STEM',
  peques: 'Primera infancia',
};

export const PRODUCTOS = [
  {
    id: 'engranajes-tablero',
    nombre: 'Engranajes: tablero 8×8',
    descripcion: 'Tablero de 25 × 25 cm, 13 engranajes de colores y manivela. Descubre por qué uno chico gira más rápido y uno grande tiene más fuerza.',
    categoria: 'stem', edadMin: 6, edadMax: 12, precio: 215,
    ilustracion: 'engranaje', nuevo: true, imagen: 'img/tablero_8x8',
  },
  {
    id: 'engranajes-rieles',
    nombre: 'Engranajes: caja con rieles',
    descripcion: '5 rieles con regla y pernos deslizables: arma trenes de engranajes en zigzag y mide la distancia entre ejes.',
    categoria: 'stem', edadMin: 8, edadMax: 14, precio: 200,
    ilustracion: 'engranaje', nuevo: true, imagen: 'img/caja_rieles',
  },
  {
    id: 'catapulta',
    nombre: 'Catapulta de Leonardo',
    descripcion: 'Arcos flexibles y trinquete para cargar y disparar. Elige 20°, 40° o 60° y descubre qué ángulo llega más lejos.',
    categoria: 'stem', edadMin: 8, edadMax: 14, precio: 125,
    ilustracion: 'engranaje', nuevo: true, imagen: 'img/catapulta',
  },
  {
    id: 'praxinoscopio',
    nombre: 'Praxinoscopio de manivela',
    descripcion: 'El juguete que dio origen al cine: gira la manivela y los dibujos cobran vida en el cono de 12 espejos.',
    categoria: 'stem', edadMin: 6, edadMax: 12, precio: 160,
    ilustracion: 'engranaje', nuevo: true, imagen: 'img/praxinoscopio',
  },
  {
    id: 'tensegridad',
    nombre: 'Mesa flotante de tensegridad',
    descripcion: 'Una plataforma que parece flotar, sostenida solo por hilos. Para armar y entender tensión y equilibrio.',
    categoria: 'stem', edadMin: 9, edadMax: 16, precio: 65,
    ilustracion: 'engranaje', nuevo: true, imagen: 'img/tensegridad',
  },
  {
    id: 'rompecabezas-bolivia',
    nombre: 'Rompecabezas de Bolivia',
    descripcion: 'Los 9 departamentos en piezas encajables, cada uno con su capital en relieve.',
    categoria: 'bolivia', edadMin: 5, edadMax: 10, precio: 115,
    ilustracion: 'mapa', imagen: 'img/rompecabezas_bolivia', destacado: true,
  },
  {
    id: 'animales-bolivia',
    nombre: 'Animales de Bolivia',
    descripcion: '9 animales de Bolivia para encajar con su silueta: llama, cóndor, jucumari, jaguar, bufeo, paraba, flamenco, quirquincho y tucán.',
    categoria: 'peques', edadMin: 3, edadMax: 6, precio: 110,
    ilustracion: 'llama', imagen: 'img/animales_bolivia', destacado: true,
  },
  {
    id: 'yupana',
    nombre: 'Yupana: el ábaco andino',
    descripcion: 'El tablero de cálculo de nuestros ancestros, con fichas para sumar y restar.',
    categoria: 'mates', edadMin: 5, edadMax: 10, precio: 95,
    ilustracion: 'yupana', imagen: 'img/yupana', destacado: true,
  },
  {
    id: 'abecedario',
    nombre: 'Abecedario encajable con Ñ',
    descripcion: '27 letras en relieve con su base; ideales para formar sílabas y su nombre.',
    categoria: 'lenguaje', edadMin: 3, edadMax: 7, precio: 115,
    ilustracion: 'letras', imagen: 'img/abecedario',
  },
  {
    id: 'puerta-del-sol',
    nombre: 'Puerta del Sol 3D',
    descripcion: 'Rompecabezas tridimensional de Tiwanaku para armar y aprender su historia.',
    categoria: 'bolivia', edadMin: 8, edadMax: 14, precio: 95,
    ilustracion: 'puerta', imagen: 'img/puerta_del_sol',
  },
  {
    id: 'fracciones',
    nombre: 'Pizza de fracciones',
    descripcion: 'Círculos divididos en medios, tercios, cuartos y sextos para ver las fracciones.',
    categoria: 'mates', edadMin: 6, edadMax: 10, precio: 110,
    ilustracion: 'fracciones', imagen: 'img/pizza_fracciones',
  },
  {
    id: 'sistema-solar',
    nombre: 'Sistema solar para armar',
    descripcion: 'Sol y 8 planetas a escala didáctica con base giratoria. Incluye guía para colorear.',
    categoria: 'stem', edadMin: 7, edadMax: 12, precio: 75,
    ilustracion: 'planetas', imagen: 'img/sistema_solar',
  },
  {
    id: 'torre-formas',
    nombre: 'Torre de formas y colores',
    descripcion: 'Piezas grandes para apilar y clasificar por forma y color. Sin piezas pequeñas.',
    categoria: 'peques', edadMin: 3, edadMax: 5, precio: 105,
    ilustracion: 'torre', imagen: 'img/torre_formas',
  },
  {
    id: 'nombre-personalizado',
    nombre: 'Su nombre en piezas',
    descripcion: 'El nombre de tu niño o niña en letras encajables, en los colores que elijas.',
    categoria: 'lenguaje', edadMin: 3, edadMax: 8, precio: 50,
    ilustracion: 'nombre', imagen: 'img/su_nombre', personalizado: true,
  },
];
