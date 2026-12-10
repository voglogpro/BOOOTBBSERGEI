'use strict';

// Посадочные страницы под поисковые запросы. Здесь только тексты и разметка:
// контакты и цена берутся из public/site-config.js, поэтому ничего не дублируется.
// Пишите только то, что правда: никаких выдуманных отзывов, сроков и цифр.

const escape = value => String(value ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Города, куда мастер может приехать по согласованию.
const nearby = {
  krasnodar: ['Горячий Ключ', 'Адыгейск', 'Усть-Лабинск', 'Тимашевск', 'Майкоп', 'Крымск', 'Новороссийск', 'Анапа'],
  rostov: ['Батайск', 'Аксай', 'Азов', 'Новочеркасск', 'Таганрог', 'Шахты']
};

const commonFaq = price => [
  ['Сколько стоит шоколадный фонтан на праздник?', `Пакет «Всё включено» — ${price}: пятиярусный фонтан высотой 80 см, 3,5 кг бельгийского шоколада Barry Callebaut, бананы, маршмеллоу, мастер и выезд по городу.`],
  ['Можно добавить свои фрукты и ягоды?', 'Да. Свои фрукты мастер нарежет бесплатно. Клубнику, ананас или виноград можно обсудить в переписке.'],
  ['Вы выезжаете за город?', 'Выезд по Краснодару и Ростову-на-Дону уже в цене. В другие города — по согласованию: напишите, где и когда праздник.'],
  ['Кто обслуживает фонтан?', 'Мастер привозит, устанавливает и обслуживает фонтан на мероприятии. Вам не нужно отвлекаться на стол с угощениями.']
];

const landings = {
  svadba: {
    link: 'На свадьбу',
    title: 'Шоколадный фонтан на свадьбу — аренда в Краснодаре и Ростове',
    description: 'Шоколадный фонтан на свадьбу с мастером: Краснодар, Ростов-на-Дону и выезд по области. Бельгийский шоколад, бананы, маршмеллоу. Всё включено — 12 000 ₽.',
    h1: 'Шоколадный фонтан на свадьбу',
    lead: 'Сладкая точка свадебного фуршета, у которой гости знакомятся, фотографируются и задерживаются. Мастер всё привезёт, установит и будет рядом.',
    photo: ['/gallery/event-terrace.jpg', 'Шоколадный фонтан с ягодами на летней террасе'],
    sections: [
      ['Когда подавать на свадьбе', ['К фуршету или welcome-зоне: пока молодожёны на фотосессии, гостям есть чем заняться.', 'К десерту: фонтан дополняет свадебный торт и даёт гостям повод выйти из-за стола.', 'На выездной регистрации или на террасе, если на площадке есть место и электричество. Это обсудим заранее.']],
      ['Что заранее сообщить мастеру', ['Дату и время, адрес площадки, примерное число гостей.', 'Будет ли фонтан в помещении или на улице.', 'Хотите ли добавить свои фрукты или ягоды.']]
    ],
    faq: [['За сколько бронировать дату?', 'Чем раньше, тем лучше: выходные и праздничные даты разбирают заранее. Напишите дату — мастер ответит, свободна ли она.']]
  },
  korporativ: {
    link: 'На корпоратив',
    title: 'Шоколадный фонтан на корпоратив и Новый год — Краснодар, Ростов',
    description: 'Шоколадный фонтан на новогодний корпоратив, юбилей компании и открытие: Краснодар и Ростов-на-Дону. Мастер, всё включено — 12 000 ₽. Узнайте свободную дату.',
    h1: 'Шоколадный фонтан на корпоратив',
    lead: 'Новогодний вечер, юбилей компании, открытие салона или день клиента: фонтан становится местом, вокруг которого собираются люди. Организатору не нужно ничего готовить.',
    photo: ['/gallery/event-fruit-table.jpg', 'Два шоколадных фонтана и фруктовый стол на открытии бутика'],
    sections: [
      ['Для каких мероприятий', ['Новогодние корпоративы и праздники 23 февраля и 8 марта.', 'Юбилеи компаний, открытия, презентации и клиентские дни.', 'Выставки, ярмарки и семейные дни для сотрудников.']],
      ['Что получает организатор', ['Одна понятная цена за пакет, без скрытых доплат по городу.', 'Мастер сам устанавливает фонтан, обслуживает гостей и всё забирает.', 'Опыт 10 лет с шоколадными фонтанами.']]
    ],
    faq: [['Можно ли заказать несколько фонтанов на большое мероприятие?', 'Напишите число гостей и формат — мастер предложит вариант и назовёт стоимость.']],
    clients: true
  },
  'detskij-prazdnik': {
    link: 'На детский праздник',
    title: 'Шоколадный фонтан на детский праздник — Краснодар и Ростов',
    description: 'Шоколадный фонтан на детский день рождения, выпускной в саду или школе: Краснодар и Ростов-на-Дону. Мастер рядом, всё включено — 12 000 ₽.',
    h1: 'Шоколадный фонтан на детский праздник',
    lead: 'Дети сами макают бананы и маршмеллоу в тёплый шоколад, а мастер всё это время обслуживает фонтан.',
    photo: ['/gallery/event-stage.jpg', 'Дети у шоколадного фонтана на праздничном концерте'],
    sections: [
      ['Где это уместно', ['День рождения дома, в кафе или игровой комнате.', 'Выпускной в детском саду и начальной школе.', 'Гендер-пати и семейные праздники.']],
      ['О чём предупредить мастера', ['Возраст и число детей.', 'Есть ли у кого-то аллергия на шоколад, молоко или другие продукты: состав обсудите с мастером заранее.', 'Где будет стоять стол и есть ли рядом розетка.']]
    ],
    faq: []
  }
};

function contacts(config, heading) {
  const cards = Object.entries(config.cities).map(([key, city]) => {
    const text = encodeURIComponent(`Здравствуйте! Хочу узнать про шоколадный фонтан: «${heading}», ${city.name}.`);
    return `<article class="city-card">
      <h3>${escape(city.name)}</h3>
      <p>Мастер — ${escape(city.owner)}</p>
      <a class="btn btn-main" data-goal="phone" href="tel:${escape(city.phone)}">${escape(city.phoneText)}</a>
      ${city.vkChat ? `<a class="btn" data-goal="vk" href="${escape(city.vkChat)}" target="_blank" rel="noopener">Написать ВКонтакте</a>` : ''}
      ${city.whatsapp ? `<a class="btn" data-goal="whatsapp" href="https://wa.me/${escape(city.whatsapp)}?text=${text}" target="_blank" rel="noopener">Написать в WhatsApp</a>` : ''}
      <a class="more" href="/${escape(key)}">Шоколадный фонтан ${escape(city.in)} →</a>
    </article>`;
  }).join('');
  return `<section id="contacts"><h2>Узнать свободную дату</h2><div class="cities">${cards}</div></section>`;
}

function renderLanding({ slug, config, base }) {
  const page = landings[slug];
  const url = `${base}/${slug}`;
  const faq = [...page.faq, ...commonFaq(config.price)];
  const clients = page.clients
    ? Object.values(config.cities).flatMap(city => city.clients || [])
    : [];
  const data = [
    {
      '@context': 'https://schema.org', '@type': 'Service', name: page.h1, serviceType: 'Аренда шоколадного фонтана', url,
      areaServed: Object.values(config.cities).map(city => city.name),
      provider: { '@type': 'LocalBusiness', '@id': `${base}/#business`, name: config.brand, url: `${base}/`, image: `${base}/assets/og-image.jpg`, telephone: Object.values(config.cities).map(city => city.phone) },
      offers: { '@type': 'Offer', price: String(config.price).replace(/\D/g, ''), priceCurrency: 'RUB' }
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Шоколадный фонтан', item: `${base}/` },
      { '@type': 'ListItem', position: 2, name: page.h1, item: url }
    ] }
  ];
  return `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#1a0f0b">
<title>${escape(page.title)}</title>
<meta name="description" content="${escape(page.description)}">
<link rel="canonical" href="${escape(url)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="ru_RU">
<meta property="og:url" content="${escape(url)}">
<meta property="og:site_name" content="${escape(config.brand)}">
<meta property="og:title" content="${escape(page.title)}">
<meta property="og:description" content="${escape(page.description)}">
<meta property="og:image" content="${escape(base)}/assets/og-image.jpg">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
<link rel="stylesheet" href="/fonts.css?v=1">
<link rel="stylesheet" href="/landing.css?v=2">
<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
<script defer src="/site-config.js?v=10"></script>
<script defer src="/landing.js?v=1"></script>
</head>
<body>
<header><a class="brand" href="/">${escape(config.brand)}</a><a class="btn btn-main" href="#contacts">Узнать дату</a></header>
<main>
<nav class="crumbs" aria-label="Хлебные крошки"><a href="/">Шоколадный фонтан</a> / <span>${escape(page.link)}</span></nav>
<section class="hero">
  <div>
    <h1>${escape(page.h1)}</h1>
    <p class="lead">${escape(page.lead)}</p>
    <p class="price"><strong>${escape(config.price)}</strong> пакет «Всё включено», Краснодар и Ростов-на-Дону</p>
    <a class="btn btn-main" href="#contacts">Проверить свободную дату</a>
  </div>
  <img src="${page.photo[0]}" alt="${escape(page.photo[1])}" width="900" height="1100" fetchpriority="high">
</section>
<section><h2>Что входит в пакет</h2><ul>
  <li>Фонтан 5 ярусов, высота 80 см</li>
  <li>3,5 кг бельгийского шоколада Barry Callebaut</li>
  <li>Бананы и маршмеллоу на шпажках</li>
  <li>Обслуживание фонтана мастером</li>
  <li>Бесплатный выезд по городу</li>
</ul></section>
${page.sections.map(([title, items]) => `<section><h2>${escape(title)}</h2><ul>${items.map(item => `<li>${escape(item)}</li>`).join('')}</ul></section>`).join('\n')}
${clients.length ? `<section><h2>Нас заказывали</h2><ul>${clients.map(client => `<li>${escape(client.name)}${client.note ? ` — ${escape(client.note)}` : ''}</li>`).join('')}</ul></section>` : ''}
<section><h2>Выезд в соседние города</h2>
  <p>Основные города — Краснодар и Ростов-на-Дону. По согласованию мастер может приехать и дальше, стоимость дороги обсуждается отдельно.</p>
  <p><b>От Краснодара:</b> ${nearby.krasnodar.join(', ')}.</p>
  <p><b>От Ростова-на-Дону:</b> ${nearby.rostov.join(', ')}.</p>
</section>
<section><h2>Вопросы и ответы</h2>${faq.map(([q, a]) => `<h3>${escape(q)}</h3><p>${escape(a)}</p>`).join('')}</section>
${contacts(config, page.h1)}
</main>
<footer><nav aria-label="Разделы">${Object.entries(landings).filter(([key]) => key !== slug).map(([key, other]) => `<a href="/${key}">${escape(other.link)}</a>`).join('')}${Object.entries(config.cities).map(([key, city]) => `<a href="/${key}">${escape(city.name)}</a>`).join('')}</nav><p>${escape(config.brand)}</p></footer>
</body>
</html>`;
}

module.exports = { landings, renderLanding };
