import { Sparkles, Wind, Shield, Droplets, Lightbulb, Armchair } from 'lucide-react';

const services = [
  {
    icon: Sparkles,
    title: 'DETAILING COMPLET',
    description: 'Servicii complete de detailing exterior și interior',
    image: 'https://images.pexels.com/photos/3752169/pexels-photo-3752169.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    icon: Shield,
    title: 'PROTECȚIE CERAMICĂ',
    description: 'Protecție profesională cu acoperire ceramică',
    image: 'https://images.pexels.com/photos/6873019/pexels-photo-6873019.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    icon: Lightbulb,
    title: 'RECONDITIONARE FARURI',
    description: 'Recondiționăm farurile și le facem să arate ca în prima zi',
    image: 'https://images.pexels.com/photos/13861/IMG_3496bfree.jpg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    icon: Wind,
    title: 'FOLIE PROTECȚIE VOPSEA',
    description: 'Instalare folie protectoare transparentă',
    image: 'https://images.pexels.com/photos/3422964/pexels-photo-3422964.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    icon: Droplets,
    title: 'POLISH',
    description: 'Eliminăm zgârieturile și alte imperfecțiuni',
    image: 'https://images.pexels.com/photos/6872664/pexels-photo-6872664.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    icon: Armchair,
    title: 'OZONIFICARE',
    description: 'Eliminã bacteriile și mirosurile neplăcute, rapid și eficient',
    image: 'https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3752169/pexels-photo-3752169.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-5"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Servicii Premium</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Pachetele Noastre de Detailing
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Oferim cele mai complete servicii de îngrijire auto din Brașov, folosind doar produse premium
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${service.image})` }}
                ></div>

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300"></div>

                <div className="absolute top-6 left-6">
                  <div className="w-12 h-12 rounded-lg border-2 border-orange-500 bg-black/40 backdrop-blur-sm flex items-center justify-center group-hover:bg-orange-500 group-hover:scale-110 transition-all duration-300">
                    <Icon className="text-orange-500 group-hover:text-white transition-colors duration-300" size={24} />
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-0 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-2xl font-bold text-white mb-3 uppercase tracking-wide">
                    {service.title}
                  </h3>
                  <p className="text-gray-200 text-base leading-relaxed opacity-90">
                    {service.description}
                  </p>

                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <button className="text-orange-500 font-semibold flex items-center gap-2 hover:gap-3 transition-all duration-300">
                      Află Mai Mult
                      <span>→</span>
                    </button>
                  </div>
                </div>

                <div className="absolute inset-0 border-2 border-transparent group-hover:border-orange-500 rounded-2xl transition-all duration-300"></div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <a
            href="tel:0758374467"
            className="inline-block bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-10 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-orange-500/50"
          >
            Solicită Ofertă Personalizată
          </a>
        </div>
      </div>
    </section>
  );
}
