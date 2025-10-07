import { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';

const faqs = [
  {
    question: 'Cât durează un detailing complet?',
    answer: 'Un detailing complet durează în medie 6-8 ore, în funcție de starea vehiculului și pachetul ales. Pentru servicii de exterior simplu (spălare + ceară), durează aproximativ 2-3 ore. Pentru interior profunzime cu ozonizare, aproximativ 4-5 ore.'
  },
  {
    question: 'Oferiți serviciu de ridicare și livrare?',
    answer: 'Da! Oferim serviciu gratuit de preluare și predare a vehiculului în zona Coresi, Brașov. Pentru alte zone din oraș, vă rugăm să ne contactați pentru detalii.'
  },
  {
    question: 'Ce produse folosiți?',
    answer: 'Folosim exclusiv produse profesionale premium de la branduri recunoscute internațional. Toate produsele sunt certificate, sigure pentru vopsea și materiale, și oferă protecție de lungă durată.'
  },
  {
    question: 'Cu cât timp înainte trebuie să programez?',
    answer: 'Recomandăm să programați cu cel puțin 3-5 zile înainte, mai ales pentru servicii complexe precum corecție vopsea și ceramică. Pentru servicii simple, putem avea disponibilitate și în 1-2 zile.'
  },
  {
    question: 'Cât timp durează protecția ceramică?',
    answer: 'Protecția ceramică durează între 2-5 ani în funcție de calitatea produsului aplicat și condițiile de întreținere. Oferim și servicii de reaplicare și întreținere periodică pentru durabilitate maximă.'
  },
  {
    question: 'Pot urmări progresul lucrărilor?',
    answer: 'Absolut! Trimitem actualizări cu fotografii pe WhatsApp pe parcursul lucrărilor pentru a vă ține la curent cu progresul și rezultatele obținute.'
  },
  {
    question: 'Oferiți garanție pentru servicii?',
    answer: 'Da, oferim garanție pentru toate serviciile noastre. Pentru ceramică oferim garanție extinsă de până la 3 ani. Dacă nu sunteți mulțumit, revenim asupra lucrării până când sunteți 100% satisfăcut.'
  },
  {
    question: 'Acceptați toate tipurile de vehicule?',
    answer: 'Da, lucrăm cu toate tipurile de vehicule: autoturisme, SUV-uri, mașini sport, vehicule de lux, și chiar motociclete. Fiecare vehicul primește atenția personalizată de care are nevoie.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-96 h-96 bg-orange-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-red-600 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Întrebări Frecvente</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Răspunsuri la Întrebările Tale
          </h2>
          <p className="text-gray-400 text-lg">
            Tot ce trebuie să știi despre serviciile noastre de detailing auto
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl overflow-hidden hover:border-orange-500/50 transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-white font-semibold text-lg pr-8">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`text-orange-500 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  size={24}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5 text-gray-400 leading-relaxed border-t border-gray-800 pt-4">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-gradient-to-r from-orange-600/10 to-red-600/10 border border-orange-500/30 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-white mb-4">
            Mai ai întrebări?
          </h3>
          <p className="text-gray-300 mb-6">
            Suntem aici să te ajutăm! Contactează-ne telefonic sau vizitează secțiunea de contact.
          </p>
          <a
            href="tel:0758374467"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-orange-500/50"
          >
            <Phone size={20} />
            Sună Acum: 0758 374 467
          </a>
        </div>
      </div>
    </section>
  );
}
