// src/components/populateData.js
import { setProduct } from './Firebase'; // Імпортуйте функцію setProduct з firebase.js

// Масив з даними для заповнення бази даних
    const initializeProduct = [
/*    {
      name: 'Повітряний фільтр Mann',
      price: 160,
      description: 'Високоякісний повітряний фільтр для покращення продуктивності двигуна.',
      category: 'Фільтри',
      imageUrl: 'https://example.com/mann-air-filter.jpg'
    },
    {
      name: 'Масляний фільтр Bosch',
      price: 180,
      description: 'Продуктивний масляний фільтр для ефективної роботи двигуна.',
      category: 'Фільтри',
      imageUrl: 'https://example.com/bosch-oil-filter.jpg'
    },
    {
      name: 'Тормозні колодки Brembo',
      price: 250,
      description: 'Високоефективні тормозні колодки для надійного гальмування.',
      category: 'Тормозні системи',
      imageUrl: 'https://example.com/brembo-brake-pads.jpg'
    },
    {
      name: 'Свічки запалювання NGK',
      price: 150,
      description: 'Свічки запалювання відомого виробника для надійного запуску двигуна.',
      category: 'Запалювання',
      imageUrl: 'https://example.com/ngk-spark-plugs.jpg'
    },
    {
      name: 'Акумулятор Exide',
      price: 300,
      description: 'Потужний акумулятор з високою ємністю для надійного запуску автомобіля.',
      category: 'Електрика',
      imageUrl: 'https://example.com/exide-battery.jpg'
    },
    {
      name: 'Антифриз Motul',
      price: 80,
      description: 'Високоякісний антифриз для захисту системи охолодження двигуна.',
      category: 'Хімічні засоби',
      imageUrl: 'https://example.com/motul-coolant.jpg'
    },
    {
      name: 'Масло моторне Shell',
      price: 200,
      description: 'Сучасне моторне масло для підвищення ефективності роботи двигуна.',
      category: 'Масла та змазки',
      imageUrl: 'https://example.com/shell-motor-oil.jpg'
    },
    {
      name: 'Гальмівна рідина Castrol',
      price: 150,
      description: 'Надійна гальмівна рідина для забезпечення безпеки під час гальмування.',
      category: 'Тормозні системи',
      imageUrl: 'https://example.com/castrol-brake-fluid.jpg'
    },
    {
      name: 'Фільтр салону Mann',
      price: 100,
      description: 'Фільтр салону для чистого та свіжого повітря в салоні автомобіля.',
      category: 'Фільтри',
      imageUrl: 'https://example.com/mann-cabin-filter.jpg'
    },
    {
      name: 'Шини Michelin',
      price: 350,
      description: 'Високоякісні шини для комфортної їзди та відмінного зчеплення з дорогою.',
      category: 'Шини та диски',
      imageUrl: 'https://example.com/michelin-tires.jpg'
    },
    {
      name: 'Диски BBS',
      price: 700,
      description: 'Легкі та міцні литі диски для стильного вигляду та покращення маневреності автомобіля.',
      category: 'Шини та диски',
      imageUrl: 'https://example.com/bbs-wheels.jpg'
    },
    {
      name: 'Ремінь генератора Gates',
      price: 80,
      description: 'Надійний ремінь для ефективного функціонування генератора автомобіля.',
      category: 'Ремені',
      imageUrl: 'https://example.com/gates-alternator-belt.jpg'
    },
    {
      name: 'Фарба для дисков Foliatec',
      price: 50,
      description: 'Фарба для забарвлення дисков для індивідуального стилю вашого авто.',
      category: 'Шини та диски',
      imageUrl: 'https://example.com/foliatec-wheel-paint.jpg'
    },
    {
      name: 'Підвіска Bilstein',
      price: 1200,
      description: 'Спортивна підвіска для підвищення керованості та стабільності автомобіля.',
      category: 'Підвіска',
      imageUrl: 'https://example.com/bilstein-suspension.jpg'
    },
    {
      name: 'Щітки склоочисника Bosch',
      price: 40,
      description: 'Надійні щітки склоочисника для забезпечення чистоти відмінного видимості на дорозі.',
      category: 'Автохімія',
      imageUrl: 'https://example.com/bosch-wipers.jpg'
    },
    {
      name: 'Глушник Remus',
      price: 600,
      description: 'Спортивний глушник для покращення звучання та продуктивності вашого автомобіля.',
      category: 'Вихлопна система',
      imageUrl: 'https://example.com/remus-exhaust.jpg'
    },
    {
      name: 'Комплект гальмівних дисків Zimmermann',
      price: 500,
      description: 'Комплект високоякісних гальмівних дисків для максимальної ефективності гальмування.',
      category: 'Тормозні системи',
      imageUrl: 'https://example.com/zimmermann-brake-discs.jpg'
    },
    {
      name: 'Паливний фільтр Mahle',
      price: 90,
      description: 'Ефективний паливний фільтр для забезпечення чистоти палива в системі живлення двигуна.',
      category: 'Фільтри',
      imageUrl: 'https://example.com/mahle-fuel-filter.jpg'
    },
    {
      name: 'Датчик тиску шин VDO',
      price: 30,
      description: 'Надійний датчик для моніторингу тиску у шинах та забезпечення безпеки на дорозі.',
      category: 'Електроніка',
      imageUrl: 'https://example.com/vdo-tire-pressure-sensor.jpg'
    },
    {
      name: 'Термостат Wahler',
      price: 60,
      description: 'Термостат для контролю температури охолоджувальної системи двигуна.',
      category: 'Холодильна система',
      imageUrl: 'https://example.com/wahler-thermostat.jpg'
    },
    {
      name: 'Розширювач системи охолодження Nissens',
      price: 50,
      description: 'Розширювач для поповнення охолоджуючої рідини в системі охолодження двигуна.',
      category: 'Холодильна система',
      imageUrl: 'https://example.com/nissens-cooling-expansion-tank.jpg'
    },
    {
      name: 'Олива Motul 8100 X-clean+',
      price: 250,
      description: 'Синтетична моторна олива для захисту двигуна та зниження витрат палива.',
      category: 'Масла та змазки',
      imageUrl: 'https://example.com/motul-engine-oil.jpg'
    },
    {
      name: 'Антифриз Liqui Moly',
      price: 100,
      description: 'Антифриз з високим коефіцієнтом захисту від корозії для двигуна.',
      category: 'Хімічні засоби',
      imageUrl: 'https://example.com/liqui-moly-coolant.jpg'
    },
    {
      name: 'Каталізатор HJS',
      price: 700,
      description: 'Високоефективний каталізатор для зменшення викидів токсичних речовин у вихлопних газах.',
      category: 'Вихлопна система',
      imageUrl: 'https://example.com/hjs-catalytic-converter.jpg'
    },
    {
      name: 'Трос ручного гальма Febi',
      price: 40,
      description: 'Трос для надійного управління ручним гальмом вашого автомобіля.',
      category: 'Ручне гальмо',
      imageUrl: 'https://example.com/febi-handbrake-cable.jpg'
    },
    {
      name: 'Водяний насос Saleri',
      price: 120,
      description: 'Надійний водяний насос для системи охолодження двигуна.',
      category: 'Холодильна система',
      imageUrl: 'https://example.com/saleri-water-pump.jpg'
    },
    {
      name: 'Рульовий накінечник Lemforder',
      price: 25,
      description: 'Рульовий накінечник для забезпечення надійного керування автомобілем.',
      category: 'Рульове управління',
      imageUrl: 'https://example.com/lemforder-tie-rod-end.jpg'
    },
    {
      name: 'Комплект пружин H&R',
      price: 500,
      description: 'Спортивні пружини для покращення витривалості та керованості автомобіля.',
      category: 'Підвіска',
      imageUrl: 'https://example.com/hr-springs.jpg'
    },
    {
      name: 'Фари LED HELLA',
      price: 800,
      description: 'Сучасні LED фари для покращеного освітлення та безпеки на дорозі.',
      category: 'Освітлення',
      imageUrl: 'https://example.com/hella-led-headlights.jpg'
    },
    {
      name: 'Термопаста Arctic MX-4',
      price: 20,
      description: 'Високоефективна термопаста для зниження температури процесора вашого автомобіля.',
      category: 'Електроніка',
      imageUrl: 'https://example.com/arctic-mx4-thermal-paste.jpg'
    },
    {
      name: 'Комплект колісних гайок McGard',
      price: 30,
      description: 'Надійні колісні гайки для забезпечення безпеки та захисту коліс автомобіля.',
      category: 'Шини та диски',
      imageUrl: 'https://example.com/mcgard-wheel-nuts.jpg'
    }
 */   ]; 

// Функція для заповнення бази даних
async function populateData() {
  try {
    for (const product of initializeProduct) {
      await setProduct(product);
      console.log(`Product ${product.name} added to Firestore`);
    }
    console.log('Database populated successfully!');
  } catch (error) {
    console.error('Error populating database:', error);
  }
}

export default populateData;
