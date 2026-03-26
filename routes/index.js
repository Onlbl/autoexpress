const express = require('express');
const router = express.Router();

// Дані для головної сторінки
const homeData = {
  title: 'AutoExport USA — Авто з Америки під ключ',
  hero: {
    heading: 'Авто з США під ключ',
    subheading: 'Пікапи, седани, кросовери та електромобілі прямо з американських аукціонів',
    cta: 'Переглянути каталог'
  },
  stats: [
    { value: '500+', label: 'Авто доставлено' },
    { value: '5', label: 'Років досвіду' },
    { value: '98%', label: 'Задоволених клієнтів' },
    { value: '30', label: 'Днів доставки' }
  ],
  advantages: [
    {
      icon: '🏆',
      title: 'Офіційні аукціони',
      text: 'Працюємо з Copart та IAAI — найбільшими аукціонами США'
    },
    {
      icon: '🛡️',
      title: 'Повна прозорість',
      text: 'Надаємо Carfax звіт, фото та відео авто до покупки'
    },
    {
      icon: '🚢',
      title: 'Доставка під ключ',
      text: 'Від аукціону до вашого міста — морем та автовозом'
    },
    {
      icon: '📋',
      title: 'Допомога з митницею',
      text: 'Повний супровід розмитнення та реєстрації авто'
    }
  ]
};

// Дані для каталогу
const catalogData = {
  title: 'Каталог авто з США',
  categories: ['Всі', 'Седани', 'Кросовери', 'Пікапи', 'Електро'],
  cars: [
    {
      id: 1,
      name: 'Ford F-150',
      category: 'Пікапи',
      year: 2021,
      price: '$28,000',
      engine: '3.5L EcoBoost',
      mileage: '45,000 км',
      color: 'Білий',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop',
      desc: 'Найпопулярніший пікап Америки. Потужний та надійний.'
    },
    {
      id: 2,
      name: 'Tesla Model 3',
      category: 'Електро',
      year: 2022,
      price: '$32,000',
      engine: 'Електро 358 л.с.',
      mileage: '30,000 км',
      color: 'Чорний',
      image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=250&fit=crop',
      desc: 'Найдоступніший електромобіль Tesla з запасом ходу 500 км.'
    },
    {
      id: 3,
      name: 'Dodge Charger',
      category: 'Седани',
      year: 2020,
      price: '$22,000',
      engine: '5.7L HEMI V8',
      mileage: '60,000 км',
      color: 'Червоний',
      image: 'https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?w=400&h=250&fit=crop',
      desc: 'Легендарний масл-кар з потужним двигуном V8.'
    },
    {
      id: 4,
      name: 'Chevrolet Tahoe',
      category: 'Кросовери',
      year: 2021,
      price: '$35,000',
      engine: '5.3L V8',
      mileage: '40,000 км',
      color: 'Сірий',
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&h=250&fit=crop',
      desc: 'Великий сімейний позашляховик з повним приводом.'
    },
    {
      id: 5,
      name: 'Cadillac Escalade',
      category: 'Кросовери',
      year: 2022,
      price: '$55,000',
      engine: '6.2L V8',
      mileage: '25,000 км',
      color: 'Чорний',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=250&fit=crop',
      desc: 'Флагманський преміальний позашляховик Cadillac.'
    },
    {
      id: 6,
      name: 'Chevrolet Silverado',
      category: 'Пікапи',
      year: 2020,
      price: '$25,000',
      engine: '6.2L EcoTec3 V8',
      mileage: '70,000 км',
      color: 'Синій',
      image: 'https://images.unsplash.com/photo-1558979158-65a1eaa08691?w=400&h=250&fit=crop',
      desc: 'Надійний робочий пікап з великим вантажним відсіком.'
    },
    {
      id: 7,
      name: 'Ford Mustang',
      category: 'Седани',
      year: 2021,
      price: '$27,000',
      engine: '5.0L Ti-VCT V8',
      mileage: '35,000 км',
      color: 'Жовтий',
      image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=250&fit=crop',
      desc: 'Іконічний американський масл-кар з V8 двигуном.'
    },
    {
      id: 8,
      name: 'Tesla Model Y',
      category: 'Електро',
      year: 2023,
      price: '$42,000',
      engine: 'Електро 450 л.с.',
      mileage: '15,000 км',
      color: 'Білий',
      image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=400&h=250&fit=crop',
      desc: 'Найпопулярніший електро-кросовер Tesla.'
    }
  ]
};

// Дані для "Як це працює"
const howItWorksData = {
  title: 'Як це працює',
  subtitle: 'Від вибору авто до отримання ключів — 5 простих кроків',
  steps: [
    {
      number: '01',
      title: 'Вибір авто',
      text: 'Ви обираєте авто на нашому сайті або на аукціонах Copart/IAAI. Ми надаємо повний Carfax звіт та фото.',
      icon: '🔍'
    },
    {
      number: '02',
      title: 'Оплата та купівля',
      text: 'Ви вносите аванс, ми беремо участь в аукціоні та викупляємо авто за найкращою ціною.',
      icon: '💳'
    },
    {
      number: '03',
      title: 'Доставка морем',
      text: 'Авто відправляємо з портів США (Baltimore, Houston) до порту Клайпеда або Чорноморськ. Термін: 3-4 тижні.',
      icon: '🚢'
    },
    {
      number: '04',
      title: 'Розмитнення',
      text: 'Наші брокери повністю супроводжують процес розмитнення та сплату всіх зборів.',
      icon: '📋'
    },
    {
      number: '05',
      title: 'Отримання авто',
      text: 'Ви отримуєте авто в Україні з усіма документами, готове до реєстрації в сервісному центрі.',
      icon: '🏁'
    }
  ],
  faq: [
    {
      q: 'Скільки коштує розмитнення?',
      a: 'Вартість залежить від об\'єму двигуна та року випуску. Для авто до 3.0L — від $3,000 до $5,000.'
    },
    {
      q: 'Чи є гарантія на авто?',
      a: 'Ми надаємо повний звіт Carfax та перевірку авто перед купівлею. Гарантія від аукціону — 30 днів.'
    },
    {
      q: 'Як відстежити де знаходиться авто?',
      a: 'Ми надаємо трекінг номер судна та постійно інформуємо вас про статус доставки.'
    }
  ]
};

// Дані для контактів
const contactsData = {
  title: 'Зв\'яжіться з нами',
  subtitle: 'Залиште заявку і наш менеджер зв\'яжеться з вами протягом 30 хвилин',
  info: [
    { icon: '📞', label: 'Телефон', value: '+38 (067) 123-45-67' },
    { icon: '📧', label: 'Email', value: 'info@autoexportusa.ua' },
    { icon: '📍', label: 'Адреса', value: 'м. Київ, вул. Хрещатик, 1' },
    { icon: '🕐', label: 'Графік', value: 'Пн-Пт: 9:00 - 18:00' }
  ],
  bodyTypes: ['Седан', 'Кросовер', 'Пікап', 'Електромобіль', 'Мінівен', 'Кабріолет'],
  budgets: ['До $15,000', '$15,000 - $25,000', '$25,000 - $40,000', '$40,000 - $60,000', 'Від $60,000']
};

// Роути
router.get('/', (req, res) => {
  res.render('index', homeData);
});

router.get('/catalog', (req, res) => {
  res.render('catalog', catalogData);
});

router.get('/how-it-works', (req, res) => {
  res.render('how-it-works', howItWorksData);
});

router.get('/contacts', (req, res) => {
  res.render('contacts', { ...contactsData, success: false, error: false });
});

router.post('/contacts', (req, res) => {
  const { name, phone, email, bodyType, budget, comment, agree } = req.body;

  if (!name || !phone || !email || !bodyType || !budget || !agree) {
    return res.render('contacts', {
      ...contactsData,
      success: false,
      error: 'Будь ласка, заповніть всі обов\'язкові поля',
      formData: req.body
    });
  }

  console.log('Нова заявка:', { name, phone, email, bodyType, budget, comment });

  res.render('contacts', {
    ...contactsData,
    success: true,
    error: false
  });
});

module.exports = router;
