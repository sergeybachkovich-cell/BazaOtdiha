const images = [
  { src: './images/hero.jpg', alt: 'Территория базы отдыха', label: 'Территория' },
  { src: './images/cabin.jpg', alt: 'Домики для проживания', label: 'Домики' },
  { src: './images/gazebo.jpg', alt: 'Беседки', label: 'Беседки' },
  { src: './images/paintball.jpg', alt: 'Пейнтбол', label: 'Пейнтбол' },
  { src: './images/sauna.jpg', alt: 'Сауна', label: 'Сауна' },
  { src: './images/banquet.jpg', alt: 'Банкет в шатре', label: 'Мероприятия' },
];

export default function Gallery() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 font-[Montserrat]">
            Фотогалерея
          </h2>
          <div className="section-divider mx-auto mb-6" />
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Посмотрите, как выглядит наша база отдыха — уют и природа ждут вас
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className={`relative group overflow-hidden rounded-2xl ${
                i === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className={`w-full object-cover group-hover:scale-110 transition-transform duration-500 ${
                  i === 0 ? 'h-64 md:h-full' : 'h-48 md:h-56'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 left-4 text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-[Montserrat]">
                {img.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
