import { Phone, Mail, MapPin, Facebook, Instagram, Clock } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="bg-black border-t border-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 to-black"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <img
              src="/539158953_122156839766596704_8244503419885922019_n.jpg"
              alt="Harman Detailing Studio"
              className="h-20 w-auto mb-6"
            />
            <p className="text-gray-400 mb-6 leading-relaxed">
              Servicii profesionale de detailing auto în Brașov. Redăm strălucirea mașinii tale cu atenție la fiecare detaliu.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="bg-white/10 hover:bg-gradient-to-r hover:from-orange-600 hover:to-red-600 text-white p-3 rounded-lg transition-all duration-300"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="bg-white/10 hover:bg-gradient-to-r hover:from-orange-600 hover:to-red-600 text-white p-3 rounded-lg transition-all duration-300"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Navigare Rapidă</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection('hero')}
                  className="text-gray-400 hover:text-orange-500 transition-colors"
                >
                  Acasă
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-gray-400 hover:text-orange-500 transition-colors"
                >
                  Servicii
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('gallery')}
                  className="text-gray-400 hover:text-orange-500 transition-colors"
                >
                  Galerie
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('pricing')}
                  className="text-gray-400 hover:text-orange-500 transition-colors"
                >
                  Prețuri
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('faq')}
                  className="text-gray-400 hover:text-orange-500 transition-colors"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Servicii Populare</h3>
            <ul className="space-y-3 text-gray-400">
              <li>Detailing Interior</li>
              <li>Polish & Ceramică</li>
              <li>Protecție PPF</li>
              <li>Restaurare Faruri</li>
              <li>Restaurare Piele</li>
              <li>Ozonizare Habitaclu</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="text-orange-500 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-gray-400 text-sm mb-1">Telefon</p>
                  <a href="tel:0758374467" className="text-white hover:text-orange-500 transition-colors font-semibold">
                    0758 374 467
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-orange-500 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-gray-400 text-sm mb-1">Locație</p>
                  <p className="text-white">Zona Coresi, Brașov</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="text-orange-500 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-gray-400 text-sm mb-1">Program</p>
                  <p className="text-white">Luni - Sâmbătă</p>
                  <p className="text-white">09:00 - 19:00</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-900 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © 2025 Harman Detailing Studio. Toate drepturile rezervate.
            </p>
            <p className="text-gray-500 text-sm">
              Designed with precision for automotive excellence
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
