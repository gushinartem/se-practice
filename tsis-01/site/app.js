const translations = {
  kk: {
    pageTitle: "Жеке портфолио", description: "Үш тілдегі жеке портфолио.", skip: "Негізгі мазмұнға өту", brand: "Жеке портфолио",
    navLabel: "Негізгі навигация", languageLabel: "Тілді таңдау", navEducation: "Білім", navInterests: "Қызығушылықтар", navProjects: "Жобалар", navPlans: "Жоспарлар", navContact: "Байланыс",
    eyebrow: "Жеке портфолио", introTitle: "Оқуым, қызығушылықтарым және жобаларым", introText: "Бұл сайт білімім, қызығушылықтарым және жұмыс үлгілерім туралы ақпаратты үш тілде ұсынады.", projectsLink: "Жобаларды көру",
    educationTitle: "Білім", educationText: "Бұл бөлімде мектептегі және университеттегі оқуым туралы тексерілген мәлімет беріледі.", interestsTitle: "Қызығушылықтар мен қызмет", interestsText: "Бұл бөлімде қызығушылықтарым, хоббиім және сабақтан тыс қызметім сипатталады.", projectTitle: "Жобалар мен дағдылар", projectText: "Бұл бөлімде аяқталған жобаларым мен оларда қолданған дағдыларым туралы нақты ақпарат беріледі.", plansTitle: "Болашақ жоспарлар", plansText: "Бұл бөлімде оқу мен мансапқа қатысты жоспарларым жазылады.", contactEyebrow: "Кері байланыс", contactTitle: "Байланыс және құпиялылық", contactText: "Байланыс үшін кәсіби ашық арна қолданылады. Бұл сайт телефон нөмірін, мекенжайды немесе келушілер туралы деректерді жарияламайды.", footer: "Жеке портфолио · Қазақша · Русский · English", top: "Жоғарыға"
  },
  ru: {
    pageTitle: "Личное портфолио", description: "Личное портфолио на трёх языках.", skip: "Перейти к основному содержанию", brand: "Личное портфолио",
    navLabel: "Основная навигация", languageLabel: "Выбор языка", navEducation: "Образование", navInterests: "Интересы", navProjects: "Проекты", navPlans: "Планы", navContact: "Контакты",
    eyebrow: "Личное портфолио", introTitle: "Учёба, интересы и проекты", introText: "На этом сайте представлена информация об образовании, интересах и работах на трёх языках.", projectsLink: "Посмотреть проекты",
    educationTitle: "Образование", educationText: "В этом разделе представлены проверенные сведения об учёбе в школе и университете.", interestsTitle: "Интересы и деятельность", interestsText: "В этом разделе описаны интересы, увлечения и внеучебная деятельность.", projectTitle: "Проекты и навыки", projectText: "В этом разделе приведена точная информация о завершённых проектах и использованных навыках.", plansTitle: "Планы на будущее", plansText: "В этом разделе описаны планы, связанные с учёбой и карьерой.", contactEyebrow: "Связаться", contactTitle: "Контакты и конфиденциальность", contactText: "Для связи используется профессиональный открытый канал. Сайт не публикует номер телефона, адрес или данные посетителей.", footer: "Личное портфолио · Қазақша · Русский · English", top: "Наверх"
  },
  en: {
    pageTitle: "Personal Portfolio", description: "A personal portfolio in three languages.", skip: "Skip to main content", brand: "Personal Portfolio",
    navLabel: "Main navigation", languageLabel: "Choose language", navEducation: "Education", navInterests: "Interests", navProjects: "Projects", navPlans: "Plans", navContact: "Contact",
    eyebrow: "Personal Portfolio", introTitle: "Study, interests, and projects", introText: "This site presents information about education, interests, and work samples in three languages.", projectsLink: "View projects",
    educationTitle: "Education", educationText: "This section presents verified information about school and university study.", interestsTitle: "Interests and activities", interestsText: "This section describes interests, hobbies, and extracurricular activities.", projectTitle: "Projects and skills", projectText: "This section gives accurate information about completed projects and the skills used in them.", plansTitle: "Future plans", plansText: "This section describes plans related to further study and a career.", contactEyebrow: "Get in touch", contactTitle: "Contact and privacy", contactText: "A public professional channel is used for contact. This site does not publish a phone number, home address, or visitor data.", footer: "Personal portfolio · Қазақша · Русский · English", top: "Back to top"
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
