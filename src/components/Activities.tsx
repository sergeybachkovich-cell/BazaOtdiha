const activities = [
  {
    title: 'Пейнтбол',
    desc: 'Профессиональная площадка с укреплениями и препятствиями. Аренда оборудования, инструктор, различные сценарии игр для команд от 6 человек.',
    icon: '🎯',
    image: './images/paintball.jpg',
    features: ['Площадка в лесу', 'Оборудование в аренду', 'Инструктор', 'От 6 человек'],
  },
  {
    title: 'Лазертаг',
    desc: 'Современное лазертаг-оборудование на открытых площадках. Безопасная альтернатива пейнтболу для взрослых и детей.',
    icon: '🔫',
    image: './images/paintball.jpg',
    features: ['Открытые площадки', 'Безопасно для детей', 'Современное оборудование', 'Различные режимы'],
  },
  {
    title: 'Тиры',
    desc: 'Стрельба из лука и арбалета, пневматический тир. Отличное развлечение для всей семьи под руководством опытного инструктора.',
    icon: '🏹',
    image: './images/paintball.jpg',
    features: ['Стрельба из лука', 'Арбалет', 'Пневматический тир', 'Инструктор'],
  },
  {
    title: 'Квесты и тимбилдинг',
    desc: 'Командные программы для корпоративных мероприятий и дружеских компаний. Уникальные сценарии на свежем воздухе.',
    icon: '🧩',
    image: './images/paintball.jpg',
    features: ['Командные игры', 'Корпоративные программы', 'Уникальные сценарии', 'На свежем воздухе'],
  },
  {
    title: 'Сауна',
    desc: 'Традиционная баня на дровах с комнатой отдыха. Идеальный способ расслабиться после активного дня на природе.',
    icon: '🧖',
    image: './images/sauna.jpg',
    features: ['Баня на дровах', 'Комната отдыха', 'Купель', 'Веники в ассортименте'],
  },
  {
    title: 'Прокат и спорт',
    desc: 'Прокат квадроциклов, велосипедов, спортивного инвентаря. Волейбольная и футбольная площадки на территории.',
    icon: '🚴',
    image: './images/hero.jpg',
    features: ['Квадроциклы', 'Велосипеды', 'Волейбольная площадка', 'Футбольное поле'],
  },
];

export default function Activities() {
  return (
    <section id="activities" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 font-[Montserrat]">
            Активный отдых
          </h2>
          <div className="section-divider mx-auto mb-6" />
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Обширные возможности для активных занятий спортом и развлечений на свежем воздухе
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((a) => (
            <div
              key={a.title}
              className="group bg-white rounded-2xl border border-gray-100 overflow-hidden card-hover shadow-sm"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={a.image}
                  alt={a.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-3">
                  <span className="text-3xl">{a.icon}</span>
                  <h3 className="font-bold text-xl text-white font-[Montserrat]">{a.title}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{a.desc}</p>
                <div className="grid grid-cols-2 gap-2">
                  {a.features.map((f) => (
                    <span key={f} className="flex items-center gap-1 text-xs text-gray-500">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full shrink-0" />
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
