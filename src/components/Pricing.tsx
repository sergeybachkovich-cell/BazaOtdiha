const prices = [
  {
    category: 'Проживание',
    icon: '🏡',
    items: [
      { name: 'Двухместный номер', price: 'от 80 BYN / сут.' },
      { name: 'Трёхместный номер', price: 'от 100 BYN / сут.' },
      { name: 'Четырёхместный номер', price: 'от 130 BYN / сут.' },
      { name: 'Дом на 8 человек', price: 'от 250 BYN / сут.' },
      { name: 'Дом на 10 человек', price: 'от 350 BYN / сут.' },
      { name: 'Дом на 12 человек', price: 'от 450 BYN / сут.' },
    ],
  },
  {
    category: 'Беседки',
    icon: '⛺',
    items: [
      { name: 'Беседка до 15 чел.', price: 'от 60 BYN' },
      { name: 'Беседка до 25 чел.', price: 'от 100 BYN' },
      { name: 'Беседка до 35 чел.', price: 'от 150 BYN' },
      { name: 'Шатёр до 100 чел.', price: 'по запросу' },
    ],
  },
  {
    category: 'Развлечения',
    icon: '🎯',
    items: [
      { name: 'Пейнтбол (за чел.)', price: 'от 25 BYN' },
      { name: 'Лазертаг (за чел.)', price: 'от 20 BYN' },
      { name: 'Тир (30 мин.)', price: 'от 15 BYN' },
      { name: 'Квест / тимбилдинг', price: 'от 30 BYN / чел.' },
      { name: 'Сауна (2 часа)', price: 'от 80 BYN' },
      { name: 'Прокат квадроцикла (1 час)', price: 'от 50 BYN' },
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 font-[Montserrat]">
            Цены
          </h2>
          <div className="section-divider mx-auto mb-6" />
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Отдых доступен каждому — выберите подходящий вариант для вашего бюджета
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {prices.map((cat) => (
            <div key={cat.category} className="price-card rounded-2xl p-8">
              <div className="text-center mb-6">
                <span className="text-4xl mb-3 block">{cat.icon}</span>
                <h3 className="text-xl font-bold text-gray-900 font-[Montserrat]">{cat.category}</h3>
              </div>
              <div className="space-y-4">
                {cat.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between py-3 border-b border-green-200/50 last:border-0"
                  >
                    <span className="text-sm text-gray-700">{item.name}</span>
                    <span className="text-sm font-semibold text-green-700 whitespace-nowrap ml-2">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-green-800 rounded-2xl p-8 sm:p-12 text-center text-white">
          <h3 className="text-2xl sm:text-3xl font-bold mb-4 font-[Montserrat]">
            Нужна индивидуальная программа?
          </h3>
          <p className="text-green-200 mb-8 max-w-xl mx-auto">
            Свяжитесь с нами для расчёта стоимости корпоратива, свадьбы или другого мероприятия.
            Мы подберём оптимальный вариант под ваш бюджет.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+375295999622"
              className="bg-white text-green-800 px-8 py-3 rounded-full font-semibold hover:bg-green-50 transition-colors"
            >
              📞 +375 (29) 599-96-22
            </a>
            <a
              href="#contacts"
              className="border-2 border-white/40 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors"
            >
              Написать нам
            </a>
          </div>
        </div>

        <p className="text-center text-gray-400 text-xs mt-8">
          * Указанные цены являются ориентировочными. Точную стоимость уточняйте по телефону.
          Действуют скидки в будние дни.
        </p>
      </div>
    </section>
  );
}
