export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="./images/hero.jpg"
          alt="База отдыха Жуков Луг"
          className="w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white fade-in">
        <div className="inline-block mb-6 px-5 py-2 border border-white/30 rounded-full text-sm tracking-widest uppercase">
          База отдыха под Минском
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 leading-tight font-[Montserrat]">
          Жуков Луг
        </h1>
        <p className="text-xl sm:text-2xl md:text-3xl font-light mb-4 text-green-200">
          Отдых доступен каждому!
        </p>
        <p className="text-base sm:text-lg max-w-2xl mx-auto mb-10 text-white/80 leading-relaxed">
          Идеальное место для праздника, корпоратива или семейного отдыха — всего в 5&nbsp;км от Минска по трассе М2
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#accommodation"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all hover:scale-105 shadow-lg shadow-green-900/30"
          >
            Забронировать
          </a>
          <a
            href="#about"
            className="border-2 border-white/40 hover:border-white text-white px-8 py-4 rounded-full text-lg font-semibold transition-all hover:bg-white/10"
          >
            Узнать больше
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { num: '5 км', label: 'от Минска' },
            { num: '10+', label: 'Домиков' },
            { num: '15+', label: 'Беседок' },
            { num: '10 лет', label: 'Опыта' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-green-300">{s.num}</div>
              <div className="text-sm text-white/70 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
      </div>
    </section>
  );
}
