// ==========================================================
// Textos y datos del sitio. Editá acá y se actualiza todo.
// Lo que está entre [corchetes] falta completar (ver README).
// ==========================================================
import topZaino from '../assets/fotos/top_zaino.jpg';
import detalleArgolla from '../assets/fotos/detalle_argolla.jpg';
import bayo from '../assets/fotos/bayo.jpg';
import detalleCostura from '../assets/fotos/detalle_costura.jpg';
import bayoP1 from '../assets/fotos/bayo_percha_1.jpg';
import bayoP2 from '../assets/fotos/bayo_percha_2.jpg';
import bayoP3 from '../assets/fotos/bayo_percha_3.jpg';
import bayoTachas from '../assets/fotos/bayo_tachas.jpg';
import detalleChaleco from '../assets/fotos/detalle_chaleco.jpg';
import tachasP1 from '../assets/fotos/bayo_tachas_percha_1.jpg';
import tachasP2 from '../assets/fotos/bayo_tachas_percha_2.jpg';
import tachasP3 from '../assets/fotos/bayo_tachas_percha_3.jpg';
import moro from '../assets/fotos/moro.jpg';
import moroPerfil from '../assets/fotos/moro_perfil.jpg';
import moroP1 from '../assets/fotos/moro_percha_1.jpg';
import moroP2 from '../assets/fotos/moro_percha_2.jpg';
import moroP3 from '../assets/fotos/moro_percha_3.jpg';
import cinturon1 from '../assets/fotos/cinturon_1.jpg';
import cinturon2 from '../assets/fotos/cinturon_2.jpg';

/** Número de WhatsApp en formato internacional, solo dígitos (54 país · 9 celular · área · número). */
export const WHATSAPP = '5492944642443';
/** Cómo se muestra el número en la página. */
export const WHATSAPP_VISIBLE = '+54 9 2944 64-2443';

export const INSTAGRAM_CUEROS = { usuario: '@alfilo.cueros', url: 'https://www.instagram.com/alfilo.cueros/' };
export const INSTAGRAM_CUCHILLOS = { usuario: '@alfilo.patagonia', url: 'https://www.instagram.com/alfilo.patagonia/' };

/** Arma el link de WhatsApp con el mensaje precargado. Sin número, abre WhatsApp para elegir contacto. */
export const linkWhatsApp = (mensaje: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

/** Línea cuchillos: tiene su propio WhatsApp, que sale de src/data/cuchillos.json. */
import cuchillos from './cuchillos.json';
export const linkWhatsAppCuchillos = (mensaje: string) =>
  `${cuchillos.marca.whatsapp_link}?text=${encodeURIComponent(mensaje)}`;

export const SEO = {
  titulo: 'Al Filo Cueros · Prendas de cuero hechas a mano en la Patagonia',
  descripcion:
    'Piezas únicas en cuero vacuno, hechas a mano en un taller de Villa La Angostura, Neuquén. Pedí la tuya por mensaje.',
};

export const MENU = [
  { texto: 'Colección', href: '/#coleccion' },
  { texto: 'Hecho a mano', href: '/#hecho-a-mano' },
  { texto: 'Taller', href: '/#taller' },
  { texto: 'Cuidados', href: '/#cuidados' },
  { texto: 'Cómo pedir', href: '/#como-pedir' },
  { texto: 'Cinturones', href: '/cinturones/' },
  { texto: 'Cuchillos', href: '/#cuchillos' },
];

/** Modelos de la colección. La primera foto de `fotos` es la portada en la página principal;
 *  todas se ven en la página del modelo (/modelos/{slug}/). */
export const MODELOS = [
  {
    slug: 'top-zaino', tipo: 'Top', nombre: 'Zaino',
    linea: 'Top de cuero vacuno con argolla.',
    fotos: [
      { src: topZaino, alt: 'Mujer en el bosque con el Top Zaino, un top marrón oscuro de cuero gamuzado atado al cuello con una argolla de metal.' },
      { src: detalleArgolla, alt: 'Primer plano de la argolla de metal del Top Zaino, sujeta al cuero con dos remaches.' },
    ],
  },
  {
    slug: 'chaleco-bayo', tipo: 'Chaleco', nombre: 'Bayo',
    linea: 'Chaleco con costura de tiento a mano.',
    fotos: [
      { src: bayo, alt: 'Manos atando el cordón del Chaleco Bayo, de gamuza marrón clara con el borde cosido con tiento, sobre una camisa blanca bordada.' },
      { src: bayoP1, alt: 'Chaleco Bayo colgado en una percha de madera sobre una cerca de troncos, visto de tres cuartos, con la costura de tiento en todo el borde.' },
      { src: bayoP2, alt: 'Chaleco Bayo de frente en una percha sobre la cerca de madera, con los cordones de tiento colgando al frente y a los costados.' },
      { src: bayoP3, alt: 'Una mano sostiene la percha con el Chaleco Bayo al sol, mostrando la textura del cuero gamuzado.' },
      { src: detalleCostura, alt: 'Detalle del borde del Chaleco Bayo cosido a mano con tiento de cuero.' },
    ],
  },
  {
    slug: 'chaleco-bayo-con-tachas', tipo: 'Chaleco', nombre: 'Bayo con tachas',
    linea: 'Chaleco con tachas y cordón lateral.',
    fotos: [
      { src: bayoTachas, alt: 'Chaleco Bayo con tachas de metal en todo el borde, puesto sobre una camisa blanca.' },
      { src: tachasP1, alt: 'Chaleco Bayo con tachas colgado en una percha sobre la cerca de troncos, con el cordón cruzado en el costado.' },
      { src: tachasP2, alt: 'Chaleco Bayo con tachas visto de tres cuartos al sol, con la fila de tachas al frente y el cordón lateral.' },
      { src: tachasP3, alt: 'Una mano sostiene la percha con el Chaleco Bayo con tachas, mostrando los dos costados con cordón.' },
      { src: detalleChaleco, alt: 'Costado del Chaleco Bayo con tachas puesto, con el cordón lateral que cruza el cuero vacuno gamuzado.' },
    ],
  },
  {
    slug: 'chaleco-moro', tipo: 'Chaleco', nombre: 'Moro',
    linea: 'Chaleco de cuero graneado con tachas y tiento.',
    fotos: [
      { src: moro, alt: 'Chaleco Moro de cuero graneado gris oscuro con tachas, cerrado al frente con un tiento claro.' },
      { src: moroP1, alt: 'Chaleco Moro colgado en una percha sobre la cerca de troncos, con dos argollas al frente y el tiento claro colgando.' },
      { src: moroP2, alt: 'Chaleco Moro de frente al sol, con la textura graneada del cuero, las tachas y el tiento suelto.' },
      { src: moroP3, alt: 'Chaleco Moro en la percha con el tiento atado en moño entre las dos argollas.' },
      { src: moroPerfil, alt: 'Perfil del Chaleco Moro puesto, que deja ver el corte y la caída del cuero graneado.' },
    ],
  },
];

/** Cinturones: tienen su propia página (/cinturones/), a la que se llega desde el menú
 *  y desde el botón «Ver cinturones» de la colección. La primera foto es la principal. */
export const CINTURON = {
  tipo: 'Cinturón', nombre: 'de cuero',
  linea: 'Cinturón de cuero con hebilla ovalada de metal.',
  fotos: [
    { src: cinturon1, alt: 'Cinturón de cuero marrón con una gran hebilla ovalada de metal dorado cepillado, puesto con un jean y una blusa blanca calada.' },
    { src: cinturon2, alt: 'Manos en la cintura sosteniendo el cinturón de cuero marrón con hebilla ovalada dorada, pasado por las presillas de un jean.' },
  ],
};

/** Perchero de la página principal. `perchero` es la foto que se ve colgada; `giro` son las fotos
 *  del giro, en orden de ángulo (para un 360 completo: 24 fotos girando la prenda 15° cada vez);
 *  `inicio` es la posición en `giro` de la foto que se ve en el perchero. */
export const PERCHERO = [
  { slug: 'chaleco-bayo', perchero: bayoP2, giro: [bayoP1, bayoP2, bayoP3], inicio: 1 },
  { slug: 'chaleco-bayo-con-tachas', perchero: tachasP2, giro: [tachasP1, tachasP3, tachasP2], inicio: 2 },
  { slug: 'chaleco-moro', perchero: moroP2, giro: [moroP1, moroP2, moroP3], inicio: 1 },
];

export const nombreModelo = (m: (typeof MODELOS)[number]) => `${m.tipo} ${m.nombre}`;

export const CUIDADOS = [
  'No lavar en lavarropas ni sumergir en agua.',
  'Para quitar manchas, usar un cepillo suave, siempre con movimientos delicados.',
  'Guardar en un lugar seco y ventilado, sin aplastar ni doblar excesivamente la prenda.',
];

export const PEDIDOS = [
  { titulo: 'Envíos', texto: 'A todo el país' },
  { titulo: 'Pagos', texto: 'Mercado Pago · Transferencia' },
  { titulo: 'Cómo pedir', texto: 'Comunicate por WhatsApp o por Instagram' },
];
