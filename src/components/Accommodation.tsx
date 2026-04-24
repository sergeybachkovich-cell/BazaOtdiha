const rooms = [
  {
    title: 'Двухместный номер',
    subtitle: 'Домик №11 (номера 3–7)',
    capacity: '2 чел.',
    price: 'от 80 BYN / сут.',
    features: ['Двуспальная кровать', 'Душ и туалет', 'Телевизор', 'Wi-Fi'],
    image: './images/cabin.jpg',
    badge: 'Популярный',
  },
  {
    title: 'Трёхместный номер',
    subtitle: 'Домик №11 (номера 1, 2, 8)',
    capacity: '3 чел.',
    price: 'от 100 BYN / сут.',
    features: ['Двуспальная + односпальная кровать', 'Душ и туалет', 'Холодильник', 'Wi-Fi'],
    image: './images/cabin.jpg',
    badge: '',
  },
  {
    title: 'Четырёхместный номер',
    subtitle: 'Домик №4 и №5',
    capacity: '4 чел.',
    price: 'от 130 BYN / сут.',
    features: ['2 двуспальные кровати', 'Душ и туалет', 'Мини-кухня', 'Wi-Fi'],
    image: './images/cabin.jpg',
    badge: '',
  },
  {
    title: 'Дом на 8 человек',
    subtitle: 'Отдельный дом',
    capacity: '8 чел.',
    price: 'от 250 BYN / сут.',
    features: ['4 спальни', 'Кухня-гостиная', '2 санузла', 'Терраса с мангалом'],
    image: './images/cabin.jpg',
    badge: 'Для семьи',
  },
  {
    title: 'Дом на 10 человек',
    subtitle: 'Дома №7, 8, 9',
    capacity: '10 чел.',
    price: 'от 350 BYN / сут.',
    features: ['5 спален', 'Кухня-гостиная', '2 санузла', 'Терраса и барбекю'],
    image: './images/cabin.jpg',
    badge: 'Для компании',
  },
  {
    title: 'Дом на 12 человек',
    subtitle: 'Дом №6',
    capacity: '12 чел.',
    price: 'от 450 BYN / сут.',
    features: ['6 спален', 'Большая гостиная', '3 санузла', 'Собственная беседка'],
    image: './images/cabin.jpg',
    badge: 'Премиум',
  },
];

export default function Accommodation() {
  return (
    <section id="accommodation" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 font-[Montserrat]">
            Проживание
          </h2>
          <div className="section-divider mx-auto mb-6" />
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Различные варианты размещения — от уютных номеров до просторных домов для большой компании
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div
              key={room.title + room.subtitle}
              className="bg-white rounded-2xl overflow-hidden shadow-md card-hover"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                {room.badge && (
                  <span className="absolute top-3 right-3 bg-green-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {room.badge}
                  </span>
                )}
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
                  👥 {room.capacity}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-1 font-[Montserrat]">
                  {room.title}
                </h3>
                <p className="text-sm text-gray-500 mb-4">{room.subtitle}</p>
                <ul className="space-y-2 mb-6">
                  {room.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between">
                  <span className="text-green-700 font-bold text-lg">{room.price}</span>
                  <a
                    href="tel:+375295999622"
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors"
                  >
                    Забронировать
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-gray-500 text-sm">
            * Также доступны бюджетные номера для рабочих и командированных. Звоните для уточнения.
          </p>
        </div>
      </div>
    </section>
  );
}
