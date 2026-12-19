// Strings added after the first version. They are merged into i18n WITHOUT overwriting anything already in ru/ky/en.json,
// so a missing key can never show up on the site as "project.task". Change a text in ru.json and it wins over this file.
export const extra: Record<string, Record<string, any>> = {
  ru: {
    common: { contactBtn: 'Связаться', placeholder: 'Заглушка', preview: 'Превью проекта', allProjects: 'Все проекты', skip: 'Перейти к содержимому' },
    nav: { close: 'Закрыть' },
    language: { label: 'Язык', select: 'Переключить язык на {{language}}', current: 'Язык: {{language}}', ru: 'Русский', ky: 'Кыргызский', en: 'Английский' },
    layout: { mainNav: 'Основная навигация', mobileMenu: 'Мобильное меню', mobileNav: 'Мобильная навигация' },
    contact: { aboutFallback: 'ИП Аманбаев — команда, которая усиливает ваш бизнес с помощью передовых технологий.', mapAlt: 'Карта: г. Бишкек, ул. Токтогула, 230', hours: 'График работы' },
    form: { phName: 'Ваше имя', phContact: 'Ваш номер', phMessage: 'Сообщение (необязательно)', demo: 'Демо-режим: форма пока не подключена к серверу.' },
    project: { task: 'Задача', solution: 'Решение', tech: 'Технологии', related: 'Проекты', none: 'Проекты по этому направлению скоро появятся', close: 'Закрыть', prev: 'Назад', next: 'Вперёд', details: 'Подробнее', more: 'Подробнее', partner: 'Партнёр', direction: 'Направление', client: 'Заказчик', year: 'Год', duration: 'Срок', result: 'Результат', needSimilar: 'Нужен похожий проект?', estimate: 'Оценим сроки и стоимость бесплатно', openSite: 'Открыть сайт', projectPrefix: 'Проект', discuss: 'Обсудить проект', viewProject: 'Смотреть проект' },
    stages: { step: 'Шаг', of: 'из', you: 'Что делаете вы', we: 'Что делаем мы' },
    pages: { services: 'Что мы делаем и как проходит работа над проектом', about: 'Кто мы и чем занимаемся', why: 'Из чего складывается наша работа', pricing: 'Выберите подходящий тариф и свяжитесь с нами', projects: 'Наши работы по направлениям', contacts: 'Свяжитесь с нами удобным способом' },
    extra: { all: 'Все', projectsCount: 'проектов', viewProjects: 'Смотреть проекты', features: 'Что входит', noFilter: 'Проекты по этому направлению скоро появятся' }
  },
  en: {
    common: { contactBtn: 'Contact', placeholder: 'Placeholder', preview: 'Project preview', allProjects: 'All projects', skip: 'Skip to content' },
    nav: { close: 'Close' },
    language: { label: 'Language', select: 'Switch language to {{language}}', current: 'Language: {{language}}', ru: 'Russian', ky: 'Kyrgyz', en: 'English' },
    layout: { mainNav: 'Main navigation', mobileMenu: 'Mobile menu', mobileNav: 'Mobile navigation' },
    contact: { aboutFallback: 'IP Amanbaev is a team that strengthens your business with advanced technology.', mapAlt: 'Map: 230 Toktogul Street, Bishkek', hours: 'Working hours' },
    form: { phName: 'Your name', phContact: 'Your phone', phMessage: 'Message (optional)', demo: 'Demo mode: the form is not connected to a server yet.' },
    project: { task: 'Task', solution: 'Solution', tech: 'Technologies', related: 'Projects', none: 'Projects for this area are coming soon', close: 'Close', prev: 'Previous', next: 'Next', details: 'Details', more: 'Learn more', partner: 'Partner', direction: 'Service', client: 'Client', year: 'Year', duration: 'Duration', result: 'Result', needSimilar: 'Need a similar project?', estimate: 'We will estimate the timeline and cost free of charge', openSite: 'Open website', projectPrefix: 'Project', discuss: 'Discuss the project', viewProject: 'View project' },
    stages: { step: 'Step', of: 'of', you: 'You', we: 'We' },
    pages: { services: 'What we do and how a project goes', about: 'Who we are', why: 'What our work is made of', pricing: 'Choose a plan and contact us', projects: 'Our work by area', contacts: 'Contact us in a convenient way' },
    extra: { all: 'All', projectsCount: 'projects', viewProjects: 'View projects', features: 'Includes', noFilter: 'Projects for this area are coming soon' }
  },
  ky: {
    common: { contactBtn: 'Байланышуу', placeholder: 'Убактылуу', preview: 'Долбоордун превьюсу', allProjects: 'Бардык долбоорлор', skip: 'Негизги мазмунга өтүү' },
    nav: { close: 'Жабуу' },
    language: { label: 'Тил', select: 'Тилди өзгөртүү: {{language}}', current: 'Тил: {{language}}', ru: 'Орусча', ky: 'Кыргызча', en: 'Англисче' },
    layout: { mainNav: 'Негизги багыттоо', mobileMenu: 'Мобилдик меню', mobileNav: 'Мобилдик багыттоо' },
    contact: { aboutFallback: 'ИП Аманбаев — бизнесиңизди алдыңкы технологиялар менен өнүктүргөн команда.', mapAlt: 'Карта: Бишкек ш., Токтогул көч., 230', hours: 'Иш убактысы' },
    form: { phName: 'Атыңыз', phContact: 'Номериңиз', phMessage: 'Билдирүү (милдеттүү эмес)', demo: 'Демо режим: форма серверге туташкан эмес.' },
    project: { task: 'Милдет', solution: 'Чечим', tech: 'Технологиялар', related: 'Долбоорлор', none: 'Бул багыт боюнча долбоорлор жакында чыгат', close: 'Жабуу', prev: 'Артка', next: 'Алдыга', details: 'Кеңири', more: 'Кеңири', partner: 'Өнөктөш', direction: 'Багыты', client: 'Кардар', year: 'Жылы', duration: 'Мөөнөтү', result: 'Жыйынтык', needSimilar: 'Ушундай долбоор керекпи?', estimate: 'Мөөнөтү менен баасын акысыз эсептейбиз', openSite: 'Сайтты ачуу', projectPrefix: 'Долбоор', discuss: 'Долбоорду талкуулоо', viewProject: 'Долбоорду көрүү' },
    stages: { step: 'Кадам', of: '/', you: 'Сиз кыласыз', we: 'Биз кылабыз' },
    pages: { services: 'Биз эмне кылабыз', about: 'Биз кимбиз', why: 'Биздин иш эмнеден турат', pricing: 'Тарифти тандаңыз', projects: 'Багыттар боюнча иштер', contacts: 'Ыңгайлуу жол менен байланышыңыз' },
    extra: { all: 'Баары', projectsCount: 'долбоор', viewProjects: 'Долбоорлорду көрүү', features: 'Эмнелер кирет', noFilter: 'Бул багыт боюнча долбоорлор жакында чыгат' }
  }
};
