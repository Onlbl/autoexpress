// Глобальні дані для пошуку по всьому сайту
var siteContent = [
  {
    title: 'Головна сторінка',
    url: '/',
    text: 'авто з сша під ключ пікапи седани кросовери електромобілі аукціони copart iaai carfax доставка розмитнення'
  },
  {
    title: 'Ford F-150 — Пікап',
    url: '/catalog',
    text: 'ford f-150 пікап 2021 3.5l ecoboost 45000 км білий найпопулярніший пікап америки потужний надійний'
  },
  {
    title: 'Tesla Model 3 — Електро',
    url: '/catalog',
    text: 'tesla model 3 електро 2022 358 л.с. 30000 км чорний найдоступніший електромобіль запас ходу 500 км'
  },
  {
    title: 'Dodge Charger — Седан',
    url: '/catalog',
    text: 'dodge charger седан 2020 5.7l hemi v8 60000 км червоний легендарний масл-кар потужний двигун'
  },
  {
    title: 'Chevrolet Tahoe — Кросовер',
    url: '/catalog',
    text: 'chevrolet tahoe кросовер 2021 5.3l v8 40000 км сірий великий сімейний позашляховик повний привід'
  },
  {
    title: 'Cadillac Escalade — Кросовер',
    url: '/catalog',
    text: 'cadillac escalade кросовер 2022 6.2l v8 25000 км чорний флагманський преміальний позашляховик'
  },
  {
    title: 'Chevrolet Silverado — Пікап',
    url: '/catalog',
    text: 'chevrolet silverado пікап 2020 6.2l ecotec3 v8 70000 км синій надійний робочий пікап вантажний'
  },
  {
    title: 'Ford Mustang — Седан',
    url: '/catalog',
    text: 'ford mustang седан 2021 5.0l ti-vct v8 35000 км жовтий іконічний американський масл-кар'
  },
  {
    title: 'Tesla Model Y — Електро',
    url: '/catalog',
    text: 'tesla model y електро кросовер 2023 450 л.с. 15000 км білий найпопулярніший електро-кросовер'
  },
  {
    title: 'Як це працює — Кроки',
    url: '/how-it-works',
    text: 'вибір авто оплата купівля аукціон доставка морем baltimore houston клайпеда розмитнення реєстрація отримання'
  },
  {
    title: 'Контакти — Залишити заявку',
    url: '/contacts',
    text: 'контакти заявка менеджер консультація телефон email київ хрещатик'
  }
];

// Пошук по всьому сайту (navbar)
function globalSearch(query) {
  var overlay = document.getElementById('searchOverlay');
  var resultsEl = document.getElementById('searchResults');

  if (!query || query.trim().length < 2) {
    overlay.style.display = 'none';
    return;
  }

  var q = query.toLowerCase().trim();
  var results = siteContent.filter(function(item) {
    return item.title.toLowerCase().includes(q) || item.text.toLowerCase().includes(q);
  });

  overlay.style.display = 'flex';

  if (results.length === 0) {
    resultsEl.innerHTML = '<p style="color:#6b7280;text-align:center;padding:20px">Нічого не знайдено за запитом «' + query + '»</p>';
    return;
  }

  resultsEl.innerHTML = results.map(function(item) {
    var snippet = item.text;
    var idx = snippet.toLowerCase().indexOf(q);
    if (idx !== -1) {
      snippet = '...' + snippet.substring(Math.max(0, idx - 30), idx + q.length + 60) + '...';
    } else {
      snippet = snippet.substring(0, 100) + '...';
    }
    return '<div class="search-result-item">' +
      '<a href="' + item.url + '">' + item.title + '</a>' +
      '<p>' + snippet + '</p>' +
      '</div>';
  }).join('');
}

function closeSearch() {
  document.getElementById('searchOverlay').style.display = 'none';
  var input = document.getElementById('globalSearch');
  if (input) input.value = '';
}

// Закрити оверлей при кліку на фон
document.addEventListener('click', function(e) {
  var overlay = document.getElementById('searchOverlay');
  if (e.target === overlay) closeSearch();
});

// Закрити при Escape
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeSearch();
});

// ===== Фільтр по каталогу =====
function filterCars(query) {
  var cards = document.querySelectorAll('.car-card');
  var noResults = document.getElementById('noResults');
  if (!cards.length) return;

  var q = (query || '').toLowerCase().trim();
  var visible = 0;

  cards.forEach(function(card) {
    var text = card.getAttribute('data-text') || '';
    var match = !q || text.includes(q);
    card.classList.toggle('hidden', !match);
    if (match) visible++;
  });

  if (noResults) {
    noResults.style.display = visible === 0 ? 'block' : 'none';
  }
}

// ===== Фільтр по категоріях =====
function filterByCategory(btn, category) {
  // Активна кнопка
  document.querySelectorAll('.filter-btn').forEach(function(b) {
    b.classList.remove('active');
  });
  btn.classList.add('active');

  // Скинути текстовий пошук
  var searchInput = document.getElementById('catalogSearch');
  if (searchInput) searchInput.value = '';

  var cards = document.querySelectorAll('.car-card');
  var noResults = document.getElementById('noResults');
  var visible = 0;

  cards.forEach(function(card) {
    var cat = card.getAttribute('data-category') || '';
    var match = category === 'Всі' || cat === category;
    card.classList.toggle('hidden', !match);
    if (match) visible++;
  });

  if (noResults) {
    noResults.style.display = visible === 0 ? 'block' : 'none';
  }
}

// ===== FAQ аккордеон =====
function toggleFaq(btn) {
  var item = btn.closest('.faq-item');
  item.classList.toggle('open');
}
