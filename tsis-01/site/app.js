const translations = {
  kk: {
    pageTitle: "Artem Guchshin — Жеке портфолио", description: "Artem Guchshin-нің үш тілдегі жеке портфолиосы.", skip: "Негізгі мазмұнға өту", brand: "Artem Guchshin",
    navLabel: "Негізгі навигация", languageLabel: "Тілді таңдау", navEducation: "Білім", navInterests: "Қызығушылықтар", navProjects: "Жобалар", navPlans: "Жоспарлар", navContact: "Байланыс",
    eyebrow: "Жеке портфолио", introTitle: "Оқуым, қызығушылықтарым және жобаларым", introText: "Мен ҚБТУ-да компьютерлік ғылымдар (Computer Science) мамандығында оқимын, гитарада ойнағанды ұнатамын және болашақта аға әзірлеуші болуды мақсат етемін.", projectsLink: "Жобаларды көру",
    educationTitle: "Білім", educationText: "Мен ҚБТУ-да компьютерлік ғылымдар (Computer Science) мамандығында оқимын. Бұрынғы мектебімнің атауын жарияламауды таңдадым.", interestsTitle: "Қызығушылықтар мен қызмет", interestsText: "Мен гитарада ойнағанды ұнатамын.", projectTitle: "Жобалар мен дағдылар", projectText: "Электрондық сауда жобасында ASP.NET және дерекқормен жұмыс істеймін.", plansTitle: "Болашақ жоспарлар", plansText: "Мақсатым — аға бағдарламалық жасақтама әзірлеушісі болу.", contactEyebrow: "Кері байланыс", contactTitle: "Байланыс және құпиялылық", contactText: "Жеке байланыс деректерін жарияламауды таңдадым. Бұл сайт телефон нөмірін, мекенжайды немесе келушілер туралы деректерді жарияламайды.", footer: "Жеке портфолио · Қазақша · Русский · English", top: "Жоғарыға"
  },
  ru: {
    pageTitle: "Artem Guchshin — Личное портфолио", description: "Личное портфолио Artem Guchshin на трёх языках.", skip: "Перейти к основному содержанию", brand: "Artem Guchshin",
    navLabel: "Основная навигация", languageLabel: "Выбор языка", navEducation: "Образование", navInterests: "Интересы", navProjects: "Проекты", navPlans: "Планы", navContact: "Контакты",
    eyebrow: "Личное портфолио", introTitle: "Учёба, интересы и проекты", introText: "Я учусь на специальности «Компьютерные науки» (Computer Science) в КБТУ, люблю играть на гитаре и стремлюсь стать старшим разработчиком.", projectsLink: "Посмотреть проекты",
    educationTitle: "Образование", educationText: "Я учусь на специальности «Компьютерные науки» (Computer Science) в КБТУ. Название предыдущей школы я решил не публиковать.", interestsTitle: "Интересы и деятельность", interestsText: "Мне нравится играть на гитаре.", projectTitle: "Проекты и навыки", projectText: "В проекте электронной торговли я работаю с базой данных и использую ASP.NET.", plansTitle: "Планы на будущее", plansText: "Моя цель — стать старшим разработчиком программного обеспечения.", contactEyebrow: "Связаться", contactTitle: "Контакты и конфиденциальность", contactText: "Я решил не публиковать личные контактные данные. Сайт не публикует номер телефона, адрес или данные посетителей.", footer: "Личное портфолио · Қазақша · Русский · English", top: "Наверх"
  },
  en: {
    pageTitle: "Artem Guchshin — Personal Portfolio", description: "A three-language personal portfolio by Artem Guchshin.", skip: "Skip to main content", brand: "Artem Guchshin",
    navLabel: "Main navigation", languageLabel: "Choose language", navEducation: "Education", navInterests: "Interests", navProjects: "Projects", navPlans: "Plans", navContact: "Contact",
    eyebrow: "Personal Portfolio", introTitle: "Study, interests, and projects", introText: "I study Computer Science at KBTU, enjoy playing guitar, and aim to become a senior developer.", projectsLink: "View projects",
    educationTitle: "Education", educationText: "I study Computer Science at KBTU. I have chosen not to publish the name of my previous school.", interestsTitle: "Interests and activities", interestsText: "I enjoy playing guitar.", projectTitle: "Projects and skills", projectText: "I am working on an e-commerce project with a database and ASP.NET.", plansTitle: "Future plans", plansText: "My goal is to become a senior software developer.", contactEyebrow: "Get in touch", contactTitle: "Contact and privacy", contactText: "I have chosen not to publish personal contact details. This site does not publish a phone number, home address, or visitor data.", footer: "Personal portfolio · Қазақша · Русский · English", top: "Back to top"
  }
};

const languageButtons = document.querySelectorAll("[data-language]");

function setLanguage(language) {
  const copy = translations[language] || translations.kk;
  document.documentElement.lang = language;
  document.title = copy.pageTitle;
  document.querySelector('meta[name="description"]').content = copy.description;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = copy[element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", copy[element.dataset.i18nAria]);
  });
  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
  try { sessionStorage.setItem("portfolio-language", language); } catch { /* Storage is optional. */ }
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

let startingLanguage = "kk";
try {
  const savedLanguage = sessionStorage.getItem("portfolio-language");
  if (savedLanguage && translations[savedLanguage]) startingLanguage = savedLanguage;
} catch { /* The default language remains available without storage. */ }
setLanguage(startingLanguage);
