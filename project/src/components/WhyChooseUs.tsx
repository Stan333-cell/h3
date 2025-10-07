import { CheckCircle } from 'lucide-react';

const benefits = [
  'Produse CARLEXX certificate',
  'Echipă de specialiști cu experiență',
  'Tehnici avansate de detailing',
  'Garanție de satisfacție 100%',
  'Excelență în fiecare detaliu',
  'Transformăm vehiculele cu precizie și dedicare'
];

const stats = [
  { value: '10+', label: 'Ani Experiență' },
  { value: '500+', label: 'Clienți Mulțumiți' },
  { value: '100%', label: 'Satisfacție Garantată' }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-gradient-to-b from-black via-gray-900 to-black relative">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-orange-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-red-600 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left side - Video and Statistics */}
          <div className="space-y-8">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-orange-600/20 to-red-600/20 rounded-3xl blur-xl"></div>
              <div className="relative rounded-2xl overflow-hidden border-4 border-orange-500/30">
                <span className="absolute top-6 left-6 bg-white text-gray-900 px-4 py-2 rounded-full text-sm font-semibold z-10">
                  Procesul Nostru
                </span>
                <video
                  src="/539158953_122156839766596704_8244503419885922019_n.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-[500px] object-cover"
                />
              </div>
            </div>

            {/* Statistics - directly under video */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-6 text-center hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-500/20 transition-all duration-300"
                >
                  <div className="text-4xl font-bold text-orange-500 mb-2">{stat.value}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Content */}
          <div>
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">De Ce Harman?</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
              Nu este doar un detailing auto. <span className="text-orange-500">Este artă automotivă.</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              LUS Detailing s-a născut din pasiunea pentru automobile și dorința de a oferi servicii de detailing care depășesc așteptările. Cu o echipă de specialiști dedicați și utilizând cele mai avansate tehnici din industrie, transformăm fiecare vehicul într-o operă de artă.
            </p>

            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3 group">
                  <CheckCircle className="text-orange-500 flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" size={24} />
                  <span className="text-gray-300 text-lg">{benefit}</span>
                </div>
              ))}
            </div>

            <button className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-orange-500/50 hover:scale-105 transition-all duration-300">
              Despre Noi
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
