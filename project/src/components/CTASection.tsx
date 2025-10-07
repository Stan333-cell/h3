import { Phone, MapPin, Calendar } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-600 via-red-600 to-orange-700"></div>

      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3422964/pexels-photo-3422964.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-20"></div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/50"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Pregătit să Faci Mașina Ta<br />Să Strălucească?
        </h2>

        <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
          Rezervă-ți locul astăzi și experimentează diferența unui detailing profesional realizat de experți
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a
            href="tel:0758374467"
            className="group bg-white hover:bg-gray-100 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center justify-center gap-2"
          >
            <Phone size={22} />
            Sună: 0758 374 467
          </a>
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-black/30 backdrop-blur-sm hover:bg-black/50 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 border-2 border-white/50 hover:border-white flex items-center justify-center gap-2"
          >
            <Calendar size={22} />
            Trimite Mesaj
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="bg-black/20 backdrop-blur-sm border border-white/20 rounded-xl p-6">
            <Phone className="text-white mb-3 mx-auto" size={32} />
            <h3 className="text-white font-bold text-lg mb-2">Contactează-ne</h3>
            <p className="text-white/80 text-sm">
              Disponibili Luni - Sâmbătă<br />09:00 - 19:00
            </p>
          </div>

          <div className="bg-black/20 backdrop-blur-sm border border-white/20 rounded-xl p-6">
            <MapPin className="text-white mb-3 mx-auto" size={32} />
            <h3 className="text-white font-bold text-lg mb-2">Locație</h3>
            <p className="text-white/80 text-sm">
              Zona Coresi, Brașov<br />Preluare/Predare
            </p>
          </div>

          <div className="bg-black/20 backdrop-blur-sm border border-white/20 rounded-xl p-6">
            <Calendar className="text-white mb-3 mx-auto" size={32} />
            <h3 className="text-white font-bold text-lg mb-2">Programare</h3>
            <p className="text-white/80 text-sm">
              Rezervă cu 3-5 zile<br />înainte pentru rezultate optime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
