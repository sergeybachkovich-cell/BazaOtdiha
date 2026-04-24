const gazebos = [
  {
    title: 'Беседка до 15 человек',
    desc: 'Уютная деревянная беседка для небольшой компании. Идеально подходит для дня рождения, семейного застолья или дружеского пикника.',
    capacity: 'до 15 чел.',
    price: 'от 60 BYN',
    features: ['Мангальная зона', 'Мебель и посуда', 'Электричество', 'Освещение'],
  },
  {
    title: 'Беседка до 25 человек',
    desc: 'Просторная беседка для средних компаний. Подходит для юбилеев, корпоративов и семейных праздников.',
    capacity: 'до 25 чел.',
    price: 'от 100 BYN',
    features: ['Большой мангал', 'Мебель и посуда', 'Электричество', 'Музыкальное оборудование'],
  },
  {
    title: 'Беседка до 35 человек',
    desc: 'Большая беседка для больших компаний. Идеальный вариант для масштабных корпоративных мероприятий и праздников.',
    capacity: 'до 35 чел.',
    price: 'от 150 BYN',
    features: ['Большой мангал', 'Полная сервировка', 'Электричество', 'Аудиосистема'],
  },
];

export default function Gazebos() {
  return (
    <section id="gazebos" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 font-[Montserrat]">
            Беседки и залы
          </h2>
          <div className="section-divider mx-auto mb-6" />
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Беседки различной вместимости для любого мероприятия — от уютного пикника до большого праздника
          </p>
        </div>

        {/* Gazebos */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {gazebos.map((g) => (
            <div
              key={g.title}
              className="bg-white rounded-2xl p-8 shadow-md card-hover text-center"
            >
              <div className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                </svg>
              </div>
              <h3 className="font-bold text-xl text-gray-900 mb-2 font-[Montserrat]">{g.title}</h3>
              <div className="inline-block bg-green-50 text-green-700 text-sm font-semibold px-4 py-1 rounded-full mb-4">
                👥 {g.capacity}
              </div>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">{g.desc}</p>
              <ul className="space-y-2 mb-6 text-left">
                {g.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="text-2xl font-bold text-green-700 mb-4">{g.price}</div>
              <a
                href="tel:+375295999622"
                className="inline-block w-full bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-semibold transition-colors"
              >
                Забронировать
              </a>
            </div>
          ))}
        </div>

        {/* Tent / Шатёр */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
          <div className="grid lg:grid-cols-2">
            <div className="relative h-64 lg:h-auto">
              <img
                src="./images/banquet.jpg"
                alt="Шатёр для мероприятий"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent lg:hidden" />
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <span className="inline-block bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 self-start">
                ⭐ Хит сезона
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 font-[Montserrat]">
                Большой современный шатёр
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Идеальное решение для свадебных торжеств, юбилеев и масштабных корпоративных
                мероприятий. Вместимость до 100 человек, полная сервировка, профессиональное
                освещение и звуковое оборудование.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {['До 100 человек', 'Банкетная мебель', 'Профессиональный свет', 'Аудиосистема', 'Танцпол', 'Кейтеринг'].map((f) => (
                  <span key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </span>
                ))}
              </div>
              <a
                href="tel:+375295999622"
                className="inline-block self-start bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold transition-colors"
              >
                Узнать подробности
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
