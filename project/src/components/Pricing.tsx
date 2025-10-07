import { Check, Star } from 'lucide-react';

const packages = [
  {
    name: 'Exterior Basic',
    price: '150',
    duration: '2-3 ore',
    description: 'Perfect pentru întreținere regulată',
    features: [
      'Spălare exterioară completă',
      'Curățare jante și anvelope',
      'Aplicare ceară protecție',
      'Curățare geamuri exterior',
      'Dressing anvelope'
    ],
    popular: false
  },
  {
    name: 'Interior Premium',
    price: '250',
    duration: '4-5 ore',
    description: 'Curățare profundă pentru interior impecabil',
    features: [
      'Aspirare completă interior',
      'Curățare pete scaune și mochetă',
      'Curățare plafon',
      'Tratament bord și plastice',
      'Ozonizare habitaclu',
      'Curățare geamuri interior',
      'Eliminare păr animale'
    ],
    popular: true
  },
  {
    name: 'Detailing Complet',
    price: '450',
    duration: '6-8 ore',
    description: 'Transformare completă exterior + interior',
    features: [
      'Toate serviciile Exterior Basic',
      'Toate serviciile Interior Premium',
      'Polish mono-step',
      'Aplicare ceramică 1 an',
      'Polish faruri',
      'Tratament cauciucuri',
      'Raport foto detaliat'
    ],
    popular: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-600 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Prețuri Transparente</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Pachete Pentru Fiecare Nevoie
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Alege pachetul potrivit pentru vehiculul tău. Toate prețurile includ produse premium și munca specialiștilor noștri
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 ${
                pkg.popular
                  ? 'border-2 border-orange-500 shadow-2xl shadow-orange-500/30'
                  : 'border border-gray-800 hover:border-orange-500/50'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
                    <Star size={14} className="fill-white" />
                    Cel Mai Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                <div className="text-4xl font-bold text-transparent bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text mb-2">
                  {pkg.price === 'Custom' ? 'Custom' : `${pkg.price} RON`}
                </div>
                <p className="text-gray-400 text-sm mb-3">{pkg.duration}</p>
                <p className="text-gray-500 text-sm">{pkg.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-300 text-sm">
                    <Check className="text-orange-500 flex-shrink-0 mt-0.5" size={18} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="tel:0758374467"
                className={`block w-full text-center py-3 rounded-lg font-semibold transition-all duration-300 ${
                  pkg.popular
                    ? 'bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white shadow-lg hover:shadow-orange-500/50'
                    : 'bg-white/5 hover:bg-gradient-to-r hover:from-orange-600 hover:to-red-600 text-white border border-white/10 hover:border-transparent'
                }`}
              >
                Rezervă Acum
              </a>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-br from-gray-900 via-black to-gray-900 border border-orange-500/30 rounded-3xl p-12 text-center shadow-2xl shadow-orange-500/10">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Fiecare mașină este unică
          </h3>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Îți oferim un plan de îngrijire complet personalizat, adaptat nevoilor tale.
          </p>
          <a
            href="tel:0758374467"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-orange-500/50 hover:scale-105"
          >
            Contactează-ne
          </a>
        </div>
      </div>
    </section>
  );
}
