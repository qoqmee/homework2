'use client';

import { useState } from 'react';
import Link from 'next/link';
import Footer from '../about/components/Footer';
import Header from '../about/components/Header';

// Типы и данные
interface MenuItem {
  id: string;
  name: string;
  category: 'coffee' | 'tea' | 'dessert' | 'breakfast' | 'special';
  price: number;
  description: string;
  popular?: boolean;
}

const menuItems: MenuItem[] = [
  // Кофе
  { id: '1', name: 'Эспрессо', category: 'coffee', price: 180, description: 'Классический крепкий кофе, 30 мл' },
  { id: '2', name: 'Американо', category: 'coffee', price: 200, description: 'Эспрессо с горячей водой, 200 мл', popular: true },
  { id: '3', name: 'Капучино', category: 'coffee', price: 220, description: 'Кофе с молоком и плотной пенкой, 200 мл', popular: true },
  { id: '4', name: 'Латте', category: 'coffee', price: 240, description: 'Больше молока, меньше пены, 300 мл' },
  { id: '5', name: 'Флэт Уайт', category: 'coffee', price: 230, description: 'Двойной ристретто с микропеной, 180 мл' },
  { id: '6', name: 'Раф кофе', category: 'coffee', price: 260, description: 'Кофе со сливками и ванильным сиропом', popular: true },
  { id: '7', name: 'Мокко', category: 'coffee', price: 250, description: 'Кофе с шоколадом и молоком' },
  { id: '8', name: 'Кофе по-восточному', category: 'coffee', price: 210, description: 'В турке с кардамоном' },
  
  // Чай
  { id: '9', name: 'Черный чай', category: 'tea', price: 150, description: 'Классический цейлонский, 300 мл' },
  { id: '10', name: 'Зеленый чай', category: 'tea', price: 150, description: 'Китайский жасминовый, 300 мл' },
  { id: '11', name: 'Фруктовый чай', category: 'tea', price: 180, description: 'Смесь ягод и трав, 300 мл' },
  { id: '12', name: 'Чай матча', category: 'tea', price: 280, description: 'Японский зеленый чай, взбитый в пену' },
  { id: '13', name: 'Имбирный чай', category: 'tea', price: 170, description: 'С медом и лимоном, 300 мл' },
  
  // Десерты
  { id: '14', name: 'Морковный торт', category: 'dessert', price: 280, description: 'С грецкими орехами и крем-чизом' },
  { id: '15', name: 'Чизкейк Нью-Йорк', category: 'dessert', price: 320, description: 'Классический с ягодным соусом', popular: true },
  { id: '16', name: 'Тирамису', category: 'dessert', price: 290, description: 'Итальянский десерт с кофе' },
  { id: '17', name: 'Брауни', category: 'dessert', price: 240, description: 'Шоколадный пирог с орехами' },
  { id: '18', name: 'Панна котта', category: 'dessert', price: 260, description: 'С ванилью и ягодным соусом' },
  { id: '19', name: 'Макаруны', category: 'dessert', price: 180, description: '3 штуки на выбор' },
  
  // Завтраки
  { id: '20', name: 'Сырники', category: 'breakfast', price: 320, description: 'С творогом, сметаной и вареньем', popular: true },
  { id: '21', name: 'Омлет с овощами', category: 'breakfast', price: 280, description: 'С помидорами, перцем и зеленью' },
  { id: '22', name: 'Гранола с йогуртом', category: 'breakfast', price: 240, description: 'Домашняя гранола, греческий йогурт, ягоды' },
  { id: '23', name: 'Авокадо-тост', category: 'breakfast', price: 260, description: 'На чиабатте с яйцом пашот' },
  { id: '24', name: 'Французские тосты', category: 'breakfast', price: 290, description: 'С бананом и кленовым сиропом' },
  
  // Специальные предложения
  { id: '25', name: 'Кофе дня', category: 'special', price: 190, description: 'Особый сорт по специальной цене' },
  { id: '26', name: 'Десерт дня', category: 'special', price: 220, description: 'Авторский десерт от шефа' },
  { id: '27', name: 'Завтрак до 12:00', category: 'special', price: 350, description: 'Кофе + сырники/омлет на выбор' },
];

const categoryIcons = {
  coffee: '☕️',
  tea: '🍵',
  dessert: '🍰',
  breakfast: '🥞',
  special: '⭐️',
};

const categoryNames = {
  coffee: 'Кофе',
  tea: 'Чай',
  dessert: 'Десерты',
  breakfast: 'Завтраки',
  special: 'Специальные предложения',
};

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'default' | 'price' | 'name'>('default');
  // Фильтрация и сортировка
  const filteredItems = menuItems
    .filter(item => activeCategory === 'all' || item.category === activeCategory)
    .sort((a, b) => {
      if (sortBy === 'price') return a.price - b.price;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });

  // Группировка по категориям для отображения
  const categories = {
    coffee: menuItems.filter(item => item.category === 'coffee'),
    tea: menuItems.filter(item => item.category === 'tea'),
    dessert: menuItems.filter(item => item.category === 'dessert'),
    breakfast: menuItems.filter(item => item.category === 'breakfast'),
    special: menuItems.filter(item => item.category === 'special'),
  };

  // Популярные товары
  const popularItems = menuItems.filter(item => item.popular);

  return (
    <div className=''>
        <Header />
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      {/* Герой-секция */}
      <section className="relative bg-gradient-to-r from-amber-800 to-amber-600 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Наше меню</h1>
            <p className="text-lg md:text-xl text-amber-100 max-w-2xl mx-auto">
              Каждый напиток и десерт приготовлен с любовью и вниманием к деталям
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        {/* Популярные товары */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-amber-900 mb-6 flex items-center gap-2">
            <span className="text-3xl">🔥</span> Самые популярные
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl p-6 shadow-lg border-2 border-amber-200 hover:border-amber-400 transition-all duration-300 hover:shadow-xl"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{categoryIcons[item.category]}</span>
                    <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
                  </div>
                  <div className="bg-amber-100 text-amber-800 font-bold py-1 px-3 rounded-full">
                    {item.price} ₽
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
        {/* Фильтры и сортировка */}
        <div className="mb-8 p-6 bg-white rounded-xl shadow-md">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h3 className="font-bold text-gray-700 mb-3">Категории:</h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveCategory('all')}
                  className={`px-4 py-2 rounded-full transition-all ${activeCategory === 'all' 
                    ? 'bg-amber-600 text-white' 
                    : 'bg-amber-100 text-amber-800 hover:bg-amber-200'}`}
                >
                  Все
                </button>
                {Object.keys(categories).map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full transition-all flex items-center gap-2 ${activeCategory === category 
                      ? 'bg-amber-600 text-white' 
                      : 'bg-amber-100 text-amber-800 hover:bg-amber-200'}`}
                  >
                    <span>{categoryIcons[category as keyof typeof categoryIcons]}</span>
                    <span>{categoryNames[category as keyof typeof categoryNames]}</span>
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="font-bold text-gray-700 mb-3">Сортировка:</h3>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="border border-amber-300 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option value="default">По умолчанию</option>
                <option value="price">По цене (сначала дешевые)</option>
                <option value="name">По названию (А-Я)</option>
              </select>
            </div>
          </div>
        </div>
        {/* Если выбрана конкретная категория */}
        {activeCategory !== 'all' ? (
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="text-4xl">{categoryIcons[activeCategory as keyof typeof categoryIcons]}</div>
              <div>
                <h2 className="text-3xl font-bold text-amber-900">
                  {categoryNames[activeCategory as keyof typeof categoryNames]}
                </h2>
                <p className="text-gray-600">
                  {filteredItems.length} {filteredItems.length === 1 ? 'позиция' : 
                    filteredItems.length > 1 && filteredItems.length < 5 ? 'позиции' : 'позиций'}
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredItems.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        ) : (
          /* Если выбраны все категории */
          <div className="space-y-16">
            {Object.entries(categories).map(([category, items]) => (
              <section key={category} className="scroll-mt-20" id={category}>
                <div className="flex items-center gap-3 mb-8">
                  <div className="text-4xl">{categoryIcons[category as keyof typeof categoryIcons]}</div>
                  <div>
                    <h2 className="text-3xl font-bold text-amber-900">
                      {categoryNames[category as keyof typeof categoryNames]}
                    </h2>
                    <p className="text-gray-600">{items.length} позиций</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {items.map((item) => (
                    <MenuItemCard key={item.id} item={item} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
    <Footer />
    </div>
  );
}

// Компонент карточки товара
function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <div className="group bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-amber-100 hover:border-amber-300">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl group-hover:scale-110 transition-transform duration-300">
            {categoryIcons[item.category]}
          </span>
          <div>
            <h3 className="text-xl font-bold text-gray-800 group-hover:text-amber-800 transition-colors">
              {item.name}
            </h3>
            {item.popular && (
              <span className="text-xs bg-amber-500 text-white px-2 py-1 rounded-full">Популярное</span>
            )}
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-amber-700">{item.price} ₽</div>
          <div className="text-sm text-gray-500">цена</div>
        </div>
      </div>
      
      <p className="text-gray-600 mb-6">{item.description}</p>
      
      <div className="flex justify-between items-center">
        
        <button className="bg-amber-100 hover:bg-amber-200 text-amber-800 font-medium py-2 px-4 rounded-lg transition-colors duration-300">
          В корзину
        </button>
      </div>
    </div>
  );
}