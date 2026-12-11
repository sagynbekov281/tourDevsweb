// Strings added after the first version. They are merged into i18n WITHOUT overwriting anything already in ru/ky/en.json,
// so a missing key can never show up on the site as "project.task". Change a text in ru.json and it wins over this file.
export const extra: Record<string, Record<string, any>> = {
  ru: {
    common: { contactBtn: 'Связаться', placeholder: 'Заглушка', preview: 'Превью проекта', allProjects: 'Все проекты' },
    form: { phName: 'Ваше имя', phContact: 'Ваш номер', phMessage: 'Сообщение (необязательно)', demo: 'Демо-режим: форма пока не подключена к серверу.' },
    project: { task: 'Задача', solution: 'Решение', tech: 'Технологии', related: 'Проекты', none: 'Проекты по этому направлению скоро появятся', close: 'Закрыть', prev: 'Назад', next: 'Вперёд', details: 'Подробнее', more: 'Подробнее', partner: 'Партнёр' },
    stages: { step: 'Шаг', of: 'из', you: 'Что делаете вы', we: 'Что делаем мы' },
    pages: { services: 'Что мы делаем и как проходит работа над проектом', about: 'Кто мы и чем занимаемся', why: 'Из чего складывается наша работа', pricing: 'Выберите подходящий тариф и свяжитесь с нами', projects: 'Наши работы по направлениям', contacts: 'Свяжитесь с нами удобным способом' },
    extra: { all: 'Все', projectsCount: 'проектов', viewProjects: 'Смотреть проекты', features: 'Что входит', noFilter: 'Проекты по этому направлению скоро появятся' }
  },
  en: {
    common: { contactBtn: 'Contact', placeholder: 'Placeholder', preview: 'Project preview', allProjects: 'All projects' },
    form: { phName: 'Your name', phContact: 'Your phone', phMessage: 'Message (optional)', demo: 'Demo mode: the form is not connected to a server yet.' },
    project: { task: 'Task', solution: 'Solution', tech: 'Technologies', related: 'Projects', none: 'Projects for this area are coming soon', close: 'Close', prev: 'Previous', next: 'Next', details: 'Details', more: 'Learn more', partner: 'Partner' },
    stages: { step: 'Step', of: 'of', you: 'You', we: 'We' },
    pages: { services: 'What we do and how a project goes', about: 'Who we are', why: 'What our work is made of', pricing: 'Choose a plan and contact us', projects: 'Our work by area', contacts: 'Contact us in a convenient way' },
    extra: { all: 'All', projectsCount: 'projects', viewProjects: 'View projects', features: 'Includes', noFilter: 'Projects for this area are coming soon' }
  },
  ky: {
    common: { contactBtn: 'Байланышуу', placeholder: 'Убактылуу', preview: 'Долбоордун превьюсу', allProjects: 'Бардык долбоорлор' },
    form: { phName: 'Атыңыз', phContact: 'Номериңиз', phMessage: 'Билдирүү (милдеттүү эмес)', demo: 'Демо режим: форма серверге туташкан эмес.' },
    project: { task: 'Милдет', solution: 'Чечим', tech: 'Технологиялар', related: 'Долбоорлор', none: 'Бул багыт боюнча долбоорлор жакында чыгат', close: 'Жабуу', prev: 'Артка', next: 'Алдыга', details: 'Кеңири', more: 'Кеңири', partner: 'Өнөктөш' },
    stages: { step: 'Кадам', of: '/', you: 'Сиз кыласыз', we: 'Биз кылабыз' },
    pages: { services: 'Биз эмне кылабыз', about: 'Биз кимбиз', why: 'Биздин иш эмнеден турат', pricing: 'Тарифти тандаңыз', projects: 'Багыттар боюнча иштер', contacts: 'Ыңгайлуу жол менен байланышыңыз' },
    extra: { all: 'Баары', projectsCount: 'долбоор', viewProjects: 'Долбоорлорду көрүү', features: 'Эмнелер кирет', noFilter: 'Бул багыт боюнча долбоорлор жакында чыгат' }
  }
};
