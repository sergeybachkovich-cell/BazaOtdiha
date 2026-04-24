export default function About() {
  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
      ),
      title: 'Уютные домики',
      desc: 'Различные варианты размещения для любого бюджета — от бюджетных номеров до домов на 12 человек',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      ),
      title: 'Активный отдых',
      desc: 'Пейнтбол, лазертаг, тиры, квесты, тимбилдинг — развлечения для любой компании',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0A1.75 1.75 0 003 15.546m18-3.046c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0A1.75 1.75 0 003 12.5m18-3.046c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0" /></svg>
      ),
      title: 'Банкеты и праздники',
      desc: 'Свадьбы, юбилеи, корпоративы — шатёр и беседки различной вместимости',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
      ),
      title: 'Сауна и релакс',
      desc: 'Отдохните душой и телом в нашей бане, наслаждаясь природной красотой белорусского пригорода',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 font-[Montserrat]">
            О базе отдыха
          </h2>
          <div className="section-divider mx-auto mb-6" />
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Всё необходимое для комфортного и весёлого отдыха всей семьей или большой компанией друзей
          </p>
        </div>

        {/* Content grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <img
              src="./images/about.jpg"
              alt="База отдыха"
              className="rounded-2xl shadow-xl w-full h-[400px] object-cover"
            />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 font-[Montserrat]">
              Добро пожаловать на природу и настоящий качественный отдых!
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              База отдыха «Жуков Луг» расположена всего в 5&nbsp;км от Минска по трассе М2 
              (Минск&nbsp;— Национальный аэропорт «Минск»). Это огромная территория в лесном 
              массиве, где вы сможете отвлечься от повседневных проблем и провести время 
              в компании близких людей.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Здесь вас ждёт превосходный отдых на любой вкус и кошелёк! Мы предлагаем 
              различные варианты размещения, обширные возможности для активных развлечений, 
              возможность организовать банкет или просто пожарить шашлык на свежем воздухе.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium">🌲 Лесной массив</span>
              <span className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium">🏡 Уютные домики</span>
              <span className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium">🎯 Пейнтбол</span>
              <span className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium">🧖 Сауна</span>
              <span className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium">🎉 Праздники</span>
            </div>
          </div>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f) => (
            <div key={f.title} className="text-center p-6 rounded-2xl bg-gray-50 card-hover">
              <div className="w-16 h-16 mx-auto mb-4 bg-green-100 text-green-700 rounded-2xl flex items-center justify-center">
                {f.icon}
              </div>
              <h4 className="font-bold text-gray-900 mb-2 font-[Montserrat]">{f.title}</h4>
              <p className="text-sm text-gray-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
