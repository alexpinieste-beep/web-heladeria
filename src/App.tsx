import { useState, useEffect } from 'react';
import { 
  Menu, X, MapPin, Phone, Instagram, Facebook, Twitter, 
  Star, Coffee, IceCream, Utensils, GlassWater, ChefHat, 
  Wheat, Milk, Egg, Fish, Bean, CakeSlice
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { motion, AnimatePresence } from 'motion/react';

// Fix Leaflet's default icon issue in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const REVIEWS = [
  {
    initials: "AM",
    name: "Alberto M.",
    time: "Hace 2 semanas",
    text: "\"Los mejores helados de Alcalá sin duda. El local es precioso y el servicio muy atento. Recomiendo el crêpe de chocolate blanco.\""
  },
  {
    initials: "SR",
    name: "Sofía R.",
    time: "Hace 1 mes",
    text: "\"El ambiente es muy elegante, ideal para una cita. Los chimney cakes son brutales, no los he visto en otro sitio iguales.\""
  },
  {
    initials: "JL",
    name: "Juan Luis",
    time: "Hace 3 días",
    text: "\"Calidad premium en cada detalle. Merece la pena pagar un poco más por productos tan bien elaborados. ¡Volveremos!\""
  }
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % REVIEWS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <div className="min-h-screen bg-dark text-white font-sans selection:bg-brand selection:text-white">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-dark/90 backdrop-blur-md py-3 shadow-lg shadow-black/50' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full overflow-hidden bg-brand group-hover:scale-110 transition-transform">
              <picture>
                <source srcSet="/img/logosibarys.webp" type="image/webp" />
                <img
                  src="/img/logosibarys.jpg"
                  alt="Logo Sibarys"
                  className="w-full h-full object-cover"
                />
              </picture>
            </div>
            <span className="font-display font-bold text-2xl tracking-tight">Sibarys</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#sabores" className="text-sm font-medium text-gray-300 hover:text-brand transition-colors">Sabores</a>
            <a href="#carta" className="text-sm font-medium text-gray-300 hover:text-brand transition-colors">Carta</a>
            <a href="#opiniones" className="text-sm font-medium text-gray-300 hover:text-brand transition-colors">Opiniones</a>
            <a href="#ambiente" className="text-sm font-medium text-gray-300 hover:text-brand transition-colors">Ambiente</a>
            <a href="#contacto" className="text-sm font-medium text-gray-300 hover:text-brand transition-colors">Contacto</a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-dark-card border-t border-dark-border py-4 px-6 flex flex-col gap-4 shadow-xl">
            <a href="#sabores" onClick={closeMenu} className="text-lg font-medium text-gray-300 hover:text-brand">Sabores</a>
            <a href="#carta" onClick={closeMenu} className="text-lg font-medium text-gray-300 hover:text-brand">Carta</a>
            <a href="#opiniones" onClick={closeMenu} className="text-lg font-medium text-gray-300 hover:text-brand">Opiniones</a>
            <a href="#ambiente" onClick={closeMenu} className="text-lg font-medium text-gray-300 hover:text-brand">Ambiente</a>
            <a href="#contacto" onClick={closeMenu} className="text-lg font-medium text-gray-300 hover:text-brand">Contacto</a>
            <a href="#contacto" onClick={closeMenu} className="bg-brand text-center text-white px-6 py-3 rounded-full text-base font-semibold mt-2">
              Reservar
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=2000&auto=format&fit=crop" 
            alt="Crepe with chocolate" 
            className="w-full h-64 md:h-full object-cover rounded-xl opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark/80 via-dark/50 to-dark"></div>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl leading-tight mb-4">
            Indulgencia<br/>
            <span className="font-script text-brand font-normal text-6xl md:text-8xl lg:text-9xl -mt-4 block transform -rotate-2">Artesanal</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Descubre el placer de nuestros helados gourmet y crêpes recién hechos en el corazón de Alcalá. Un rincón exclusivo para paladares sibaritas.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#carta" className="w-full sm:w-auto bg-brand hover:bg-brand-hover text-white px-8 py-4 rounded-full text-base font-semibold transition-colors text-center">
              Ver Menú
            </a>
            <a href="#sabores" className="w-full sm:w-auto bg-transparent border border-gray-500 hover:border-white text-white px-8 py-4 rounded-full text-base font-semibold transition-colors text-center">
              Explorar
            </a>
          </div>
        </div>
      </section>

      {/* Sabores Emblemáticos */}
      <section id="sabores" className="py-24 px-6 bg-dark scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Sabores Emblemáticos</h2>
            <div className="w-24 h-1 bg-brand mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-dark-card rounded-2xl overflow-hidden group border border-dark-border hover:border-brand/50 transition-colors">
              <div className="h-64 overflow-hidden">
                <picture>
                  <source srcSet="/img/gelato.webp" type="image/webp" />
                  <img 
                    src="/img/gelato.jpg"
                    alt="Gelatos de Autor" 
                    className="w-full h-64 object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                  />
                </picture>
              </div>
              <div className="p-8">
                <h3 className="font-display text-2xl font-bold text-brand mb-3">Gelatos de Autor</h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  Receta tradicional italiana con ingredientes 100% naturales. Textura cremosa y sabores intensos que te transportarán.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-dark-card rounded-2xl overflow-hidden group border border-dark-border hover:border-brand/50 transition-colors">
              <div className="h-64 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=600&auto=format&fit=crop" 
                  alt="Crêpes Dulces" 
                  className="w-full h-64 object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <h3 className="font-display text-2xl font-bold text-brand mb-3">Crêpes Dulces</h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  Masa artesanal fina y ligera, rellena con las mejores cremas, frutas frescas y chocolates premium.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-dark-card rounded-2xl overflow-hidden group border border-dark-border hover:border-brand/50 transition-colors">
              <div className="h-64 overflow-hidden">
                <picture>
                  <source srcSet="/img/waffle.webp" type="image/webp" />
                  <img 
                    src="/img/waffle.jpg"
                    alt="Gofres Premium" 
                    className="w-full h-64 object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                  />
                </picture>
              </div>
              <div className="p-8">
                <h3 className="font-display text-2xl font-bold text-brand mb-3">Gofres Premium</h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  Textura crujiente por fuera y tierna por dentro. Una delicia belga horneada al momento para ti.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nuestra Carta */}
      <section id="carta" className="py-24 px-6 bg-[#141414] scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-brand font-bold tracking-widest text-sm uppercase mb-2 block">Menú Degustación</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Nuestra Carta 📜</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
            
            {/* Category 1 */}
            <div>
              <div className="flex items-center gap-3 mb-6 border-b border-dark-border pb-3">
                <Coffee className="text-brand" size={24} />
                <h3 className="font-display text-xl font-bold tracking-wide">CAFETERÍA</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Café</span>
                  <span className="text-brand font-medium">1,50€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Café Bombón</span>
                  <span className="text-brand font-medium">2,40€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Café Irlandés</span>
                  <span className="text-brand font-medium">4,60€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Colacao</span>
                  <span className="text-brand font-medium">1,50€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Chocolate caliente</span>
                  <span className="text-brand font-medium">3,50€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Té e infusiones</span>
                  <span className="text-brand font-medium">2,50€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Bollería</span>
                  <span className="text-brand font-medium">1,50€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Croissant mixto / Mixto</span>
                  <span className="text-brand font-medium">2,50€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Barrita</span>
                  <span className="text-brand font-medium">2,00€</span>
                </li>
              </ul>
            </div>

            {/* Category 2 */}
            <div>
              <div className="flex items-center gap-3 mb-6 border-b border-dark-border pb-3">
                <CakeSlice className="text-brand" size={24} />
                <h3 className="font-display text-xl font-bold tracking-wide">CRÊPES Y TORTITAS</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Crêpe</span>
                  <span className="text-brand font-medium">5,00€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">1 Tortita</span>
                  <span className="text-brand font-medium">3,00€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">2 Tortitas</span>
                  <span className="text-brand font-medium">5,00€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">+ Extra bola de helado</span>
                  <span className="text-brand font-medium">2,00€</span>
                </li>
              </ul>
            </div>

            {/* Category 3 */}
            <div>
              <div className="flex items-center gap-3 mb-6 border-b border-dark-border pb-3">
                <ChefHat className="text-brand" size={24} />
                <h3 className="font-display text-xl font-bold tracking-wide">CRÊPES SALADOS</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Clásico</span>
                  <span className="text-brand font-medium">7,50€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Caprese</span>
                  <span className="text-brand font-medium">8,50€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Sibarys</span>
                  <span className="text-brand font-medium">9,00€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Amaltea</span>
                  <span className="text-brand font-medium">9,00€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">3 Quesos</span>
                  <span className="text-brand font-medium">10,00€</span>
                </li>
              </ul>
            </div>

            {/* Category 4 */}
            <div>
              <div className="flex items-center gap-3 mb-6 border-b border-dark-border pb-3">
                <IceCream className="text-brand" size={24} />
                <h3 className="font-display text-xl font-bold tracking-wide">HELADOS</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">1 bola</span>
                  <span className="text-brand font-medium">3,10€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">2 bolas</span>
                  <span className="text-brand font-medium">4,80€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">3 bolas</span>
                  <span className="text-brand font-medium">5,50€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Cucurucho pequeño</span>
                  <span className="text-brand font-medium">2,80€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Medio litro</span>
                  <span className="text-brand font-medium">11,00€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">1 Litro</span>
                  <span className="text-brand font-medium">20,00€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Batido Helado</span>
                  <span className="text-brand font-medium">5,50€</span>
                </li>
              </ul>
            </div>

            {/* Category 5 */}
            <div>
              <div className="flex items-center gap-3 mb-6 border-b border-dark-border pb-3">
                <Utensils className="text-brand" size={24} />
                <h3 className="font-display text-xl font-bold tracking-wide">CHIMENEAS</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Clásica</span>
                  <span className="text-brand font-medium">5,00€</span>
                </li>
              </ul>
            </div>

            {/* Category 6 */}
            <div>
              <div className="flex items-center gap-3 mb-6 border-b border-dark-border pb-3">
                <GlassWater className="text-brand" size={24} />
                <h3 className="font-display text-xl font-bold tracking-wide">BEBIDAS</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Refrescos / Cerveza (Tercio)</span>
                  <span className="text-brand font-medium">2,50€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Agua Mineral (con/sin gas)</span>
                  <span className="text-brand font-medium">1,50€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Zumo de Naranja Natural</span>
                  <span className="text-brand font-medium">3,50€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Zumos envasados</span>
                  <span className="text-brand font-medium">2,80€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Copa de Vino</span>
                  <span className="text-brand font-medium">2,80€</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-300">Combinados</span>
                  <span className="text-brand font-medium">7,50€</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Opiniones */}
      <section id="opiniones" className="py-24 px-6 bg-dark scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex justify-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="text-yellow-500 fill-yellow-500" size={24} />
              ))}
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-2">Lo que dicen nuestros clientes</h2>
            <p className="text-gray-400">Valorado con 4.8/5 en Google Maps</p>
          </div>

          <div className="relative h-[250px] max-w-2xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentReview}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <div className="bg-dark-card p-8 rounded-2xl border border-dark-border h-full flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-orange-900/50 flex items-center justify-center text-brand font-bold">
                      {REVIEWS[currentReview].initials}
                    </div>
                    <div>
                      <h4 className="font-bold">{REVIEWS[currentReview].name}</h4>
                      <p className="text-xs text-gray-500">{REVIEWS[currentReview].time}</p>
                    </div>
                  </div>
                  <p className="text-gray-300 italic text-sm leading-relaxed">
                    {REVIEWS[currentReview].text}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
            
            {/* Dots */}
            <div className="absolute -bottom-12 left-0 right-0 flex justify-center gap-2">
              {REVIEWS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentReview(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${idx === currentReview ? 'bg-brand' : 'bg-dark-border hover:bg-gray-600'}`}
                  aria-label={`Ver opinión ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ambiente / Fotos */}
      <section id="ambiente" className="py-16 px-6 bg-[#141414] scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Nuestro local</h2>
            <div className="w-24 h-1 bg-brand mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-auto md:h-[220px]">
            {/* Large Left Image */}
            <div className="rounded-2xl overflow-hidden h-[160px] md:h-full">
              <picture>
                <source srcSet="/img/interior-local.webp" type="image/webp" />
                <img 
                  src="/img/interior-local.jpg"
                  alt="Interior del local" 
                  className="w-full h-64 object-cover rounded-xl hover:scale-105 transition-transform duration-700"
                />
              </picture>
            </div>
            
            {/* Right Grid */}
            <div className="grid grid-cols-2 gap-4 h-[160px] md:h-full">
              <div className="rounded-2xl overflow-hidden">
                <picture>
                  <source srcSet="/img/tortitas-chocolate-helado.webp" type="image/webp" />
                  <img 
                    src="/img/tortitas-chocolate-helado.jpg"
                    alt="Tortitas con chocolate y helado" 
                    className="w-full h-64 object-cover rounded-xl hover:scale-105 transition-transform duration-700"
                  />
                </picture>
              </div>
              <div className="rounded-2xl overflow-hidden">
                <picture>
                  <source srcSet="/img/helados-cucurucho.webp" type="image/webp" />
                  <img 
                    src="/img/helados-cucurucho.jpg"
                    alt="Helados en cucurucho" 
                    className="w-full h-64 object-cover rounded-xl hover:scale-105 transition-transform duration-700"
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section id="contacto" className="py-24 px-6 bg-dark scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-3xl overflow-hidden h-[400px] relative border border-dark-border shadow-2xl z-0">
            <MapContainer center={[40.5055, -3.3615]} zoom={15} scrollWheelZoom={false} className="w-full h-full">
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              />
              <Marker position={[40.5055, -3.3615]}>
                <Popup className="text-dark font-sans">
                  <strong>Sibarys</strong><br />
                  Av. Juan Carlos I, 13, local 40<br />
                  28806 Alcalá de Henares, Madrid
                </Popup>
              </Marker>
            </MapContainer>
          </div>
        </div>
      </section>

      {/* Alérgenos */}
      <section className="py-16 px-6 bg-dark border-t border-dark-border">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="h-px bg-dark-border flex-1"></div>
            <h2 className="font-display text-2xl md:text-3xl font-bold px-4">Información de Alérgenos</h2>
            <div className="h-px bg-dark-border flex-1"></div>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 mb-12">
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full border border-dark-border flex items-center justify-center text-brand">
                <Wheat size={28} />
              </div>
              <span className="text-sm text-gray-400">Gluten</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full border border-dark-border flex items-center justify-center text-brand">
                <Milk size={28} />
              </div>
              <span className="text-sm text-gray-400">Lácteos</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full border border-dark-border flex items-center justify-center text-brand">
                <Bean size={28} />
              </div>
              <span className="text-sm text-gray-400">Frutos de cáscara</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full border border-dark-border flex items-center justify-center text-brand">
                <Egg size={28} />
              </div>
              <span className="text-sm text-gray-400">Huevos</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full border border-dark-border flex items-center justify-center text-brand">
                <Fish size={28} />
              </div>
              <span className="text-sm text-gray-400">Pescado</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full border border-dark-border flex items-center justify-center text-brand">
                <Bean size={28} />
              </div>
              <span className="text-sm text-gray-400">Soja</span>
            </div>
          </div>

          <div className="bg-dark-card border border-dark-border rounded-xl p-6 text-center">
            <p className="text-gray-400 text-sm italic">
              Para cualquier consulta específica sobre alergias o intolerancias, no dudes en preguntar a nuestro personal. Estamos aquí para ayudarte a disfrutar de tu experiencia con total seguridad.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a0a0a] pt-20 pb-10 px-6 border-t border-dark-border">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-6 group">
              <div className="w-8 h-8 rounded-full overflow-hidden bg-brand group-hover:scale-110 transition-transform">
                <picture>
                  <source srcSet="/img/logosibarys.webp" type="image/webp" />
                  <img
                    src="/img/logosibarys.jpg"
                    alt="Logo Sibarys"
                    className="w-full h-full object-cover"
                  />
                </picture>
              </div>
              <span className="font-display font-bold text-2xl tracking-tight">Sibarys</span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Artesanía, sabor y exclusividad en cada bocado. Te esperamos para endulzar tus mejores momentos.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-dark-card border border-dark-border flex items-center justify-center text-gray-400 hover:text-brand hover:border-brand transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-dark-card border border-dark-border flex items-center justify-center text-gray-400 hover:text-brand hover:border-brand transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-dark-card border border-dark-border flex items-center justify-center text-gray-400 hover:text-brand hover:border-brand transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 tracking-wide">INFORMACIÓN</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-brand text-sm transition-colors">Información de Alérgenos</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brand text-sm transition-colors">Política de Privacidad</a></li>
            </ul>
          </div>

          {/* Location */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 tracking-wide">DÓNDE ESTAMOS</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-brand shrink-0 mt-0.5" size={18} />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Av.+Juan+Carlos+I+13+local+40+28806+Alcal%C3%A1+de+Henares+Madrid"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 text-sm leading-relaxed hover:text-brand transition-colors"
                >
                  Av. Juan Carlos I, 13, local 40<br/>
                  28806 Alcalá de Henares, Madrid
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-brand shrink-0" size={18} />
                <a
                  href="tel:+34613340662"
                  className="text-gray-400 text-sm hover:text-brand transition-colors"
                >
                  +34 613 34 06 62
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 tracking-wide">HORARIO</h4>
            <ul className="space-y-2">
              <li className="flex justify-between items-start text-sm gap-4">
                <span className="text-gray-400">Lunes:</span>
                <span className="text-gray-300 text-right">8:30–13:00, 16:00–22:00</span>
              </li>
              <li className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Martes:</span>
                <span className="text-gray-300">Cerrado</span>
              </li>
              <li className="flex justify-between items-start text-sm gap-4">
                <span className="text-gray-400">Miércoles:</span>
                <span className="text-gray-300 text-right">8:30–13:00, 16:00–22:00</span>
              </li>
              <li className="flex justify-between items-start text-sm gap-4">
                <span className="text-gray-400">Jueves:</span>
                <span className="text-gray-300 text-right">8:30–13:00, 16:00–22:00</span>
              </li>
              <li className="flex justify-between items-start text-sm gap-4">
                <span className="text-brand font-medium">Viernes:</span>
                <span className="text-brand font-medium text-right">8:30–13:00, 16:00–24:00</span>
              </li>
              <li className="flex justify-between items-center text-sm">
                <span className="text-brand font-medium">Sábado:</span>
                <span className="text-brand font-medium">8:30–24:00</span>
              </li>
              <li className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Domingo:</span>
                <span className="text-gray-300">8:30–22:00</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-dark-border text-center">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Sibarys. Todos los derechos reservados. Diseñado para sibaritas.
          </p>
        </div>
      </footer>
    </div>
  );
}
