
import Image from 'next/image';
import Link from 'next/link';
import Footer from './components/Footer';
import Header from './components/Header';

export default function AboutPage() {
  const teamMembers = [
    { name: "Анна Петрова", role: "Основатель и главный бариста", bio: "Более 10 лет опыта в кофейной индустрии. Проходила обучение в Италии и Колумбии.", avatar: "👩‍🍳" },
    { name: "Михаил Смирнов", role: "Шеф-кондитер", bio: "Специализируется на авторских десертах. Работал в лучших кондитерских Парижа.", avatar: "👨‍🍳" },
    { name: "Елена Козлова", role: "Менеджер", bio: "Создает уютную атмосферу и следит за качеством обслуживания.", avatar: "👩‍💼" },
    { name: "Дмитрий Иванов", role: "Бариста", bio: "Мастер латте-арта. Победитель городских чемпионатов по кофейному искусству.", avatar: "👨‍🎨" },
  ];

  const milestones = [
    { year: "2015", event: "Открытие первой кофейни", description: "Небольшое уютное пространство на 20 мест" },
    { year: "2017", event: "Собственная обжарка", description: "Запустили мини-производство по обжарке кофейных зерен" },
    { year: "2019", event: "Расширение меню", description: "Добавили линию полезных завтраков и веганских десертов" },
    { year: "2021", event: "Обновление пространства", description: "Реновация интерьера и увеличение площади" },
    { year: "2023", event: "Эко-инициатива", description: "Перешли на биоразлагаемую упаковку и многоразовые стаканы" },
  ];

  const values = [
    { 
      icon: "🌱", 
      title: "Качество", 
      description: "Используем только зерна спешелти сортов от проверенных фермеров. Каждую партию тестируем на каппинге." 
    },
    { 
      icon: "❤️", 
      title: "Забота", 
      description: "Каждый гость для нас — особенный. Создаем персонализированный опыт и помним ваши любимые напитки." 
    },
    { 
      icon: "♻️", 
      title: "Устойчивость", 
      description: "Сортируем отходы, используем компостируемые стаканы и поддерживаем локальных поставщиков." 
    },
    { 
      icon: "🏆", 
      title: "Профессионализм", 
      description: "Наши бариста проходят регулярное обучение и участвуют в профессиональных чемпионатах." 
    },
  ];

  const suppliers = [
    { name: "Эфиопия, Сидамо", type: "Арабика", notes: "Яркие ягодные и цитрусовые ноты" },
    { name: "Колумбия, Уила", type: "Арабика", notes: "Сбалансированный вкус с шоколадными оттенками" },
    { name: "Бразилия, Сантос", type: "Арабика", notes: "Ореховые и карамельные тона" },
    { name: "Индия, Майсур", type: "Робуста", notes: "Для создания классических смесей" },
  ];

  return (
    <div className=''>
    <Header />
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      {/* Герой-секция */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-900/90 to-amber-700/90">
          <div className="absolute inset-0 bg-[url('/coffee-pattern.svg')] opacity-10"></div>
        </div>
        <div className="container mx-auto relative z-10 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
            Наша история
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-amber-100">
            С 2015 года создаем пространство, где каждый глоток кофе становится моментом наслаждения
          </p>
        </div>
      </section>
      {/* Основное содержание */}
      <div className="container mx-auto px-4 py-16">
        {/* Блок с философией */}
        <section className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-amber-900 mb-8">
                Наша философия
              </h2>
              <div className="space-y-6 text-lg text-gray-700">
                <p>
                  Мы верим, что настоящая кофейня — это не просто место, где подают кофе. 
                  Это пространство для встреч, творчества и вдохновения. Место, где замедляется время, 
                  а обычный день превращается в особенное событие.
                </p>
                <p>
                  Каждая чашка кофе в нашей кофейне — это результат тщательной работы: от выбора 
                  зеленых зерен на плантациях до мастерского приготовления напитка нашими бариста.
                </p>
                <p className="text-2xl font-serif italic text-amber-800 border-l-4 border-amber-500 pl-6 py-2">
                  «Мы не просто готовим кофе — мы создаем моменты»
                </p>
              </div>
            </div>
            <div className="bg-amber-100 rounded-2xl p-8 shadow-xl">
              <div className="aspect-square rounded-xl bg-gradient-to-br from-amber-200 to-amber-400 flex items-center justify-center">
                <span className="text-9xl">☕️</span>
              </div>
            </div>
          </div>
        </section>

        {/* Ценности */}
        <section className="mb-24">
          <h2 className="text-4xl font-bold text-center text-amber-900 mb-16">
            Наши ценности
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-amber-100">
                <div className="text-5xl mb-6 text-center">{value.icon}</div>
                <h3 className="text-2xl font-bold text-center mb-4 text-amber-800">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-center">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </section>
        </div>
        </div>
        <Footer />
        </div>
  );
}