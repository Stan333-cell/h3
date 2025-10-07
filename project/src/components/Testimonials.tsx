import { Star, CheckCircle } from 'lucide-react';

const testimonials = [
  {
    name: 'Mihai Georgescu',
    location: 'Bucuresti, Romania',
    rating: 5,
    text: '4DETAILING a transformat complet BMW-ul meu. Polish-ul în 2 pași și ceramica pe caroserie sunt incredibile. Chiar de la zgârieturi la WOW!',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Ana Popescu',
    location: 'Bucuresti, Romania',
    rating: 5,
    text: 'Retapitarea plafonului și ceramica pe piele au făcut interiorul să arate ca nou. Atenția la detalii este impresionantă. Recomand cu încredere!',
    image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Cristian Marinescu',
    location: 'Bucuresti, Romania',
    rating: 5,
    text: 'Revopsitul scaunului șofer a fost perfect executat. Echipa de la 4DETAILING sunt adevărați profesioniști. Rezultatul a depășit așteptările!',
    image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 via-black to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.pexels.com/photos/3422964/pexels-photo-3422964.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ce spun <span className="text-orange-500">clienții noștri</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Nu ne lua doar pe cuvânt, lată impresiile celor care ne-au ales și au rămas pe deplin mulțumiți.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 hover:border-orange-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/20"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="relative">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-orange-500 rounded-full p-1">
                    <CheckCircle className="text-white" size={16} />
                  </div>
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-gray-400 text-sm">{testimonial.location}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-orange-500 fill-orange-500" size={20} />
                ))}
              </div>

              <p className="text-gray-300 leading-relaxed italic">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <div className="bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-sm border border-gray-800 rounded-2xl px-8 py-5 inline-flex items-center gap-4">
            <div className="flex items-center gap-3">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
                alt="Google"
                className="w-10 h-10"
              />
              <span className="text-white font-bold text-xl">Google Reviews</span>
            </div>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="text-orange-500 fill-orange-500" size={24} />
              ))}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-white font-bold text-2xl">5.0</span>
              <span className="text-gray-400">(50+ reviews)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
