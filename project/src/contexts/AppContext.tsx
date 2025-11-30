import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ru' | 'az';
type Currency = 'USD' | 'RUB' | 'AZN';
type Theme = 'light' | 'dark';

interface AppContextType {
  language: Language;
  currency: Currency;
  theme: Theme;
  setLanguage: (lang: Language) => void;
  setCurrency: (curr: Currency) => void;
  setTheme: (theme: Theme) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  formatCurrency: (amount: number) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.dashboard': 'Dashboard',
    'nav.transactions': 'Transactions',
    'nav.courses': 'Courses',
    'nav.calculators': 'Calculators',
    'nav.deals': 'Deal Finder',
    'nav.goals': 'Goals',
    'nav.insights': 'Insights',
    'nav.profile': 'Profile',
    'nav.logout': 'Logout',
    'nav.converter': 'Converter',
    'nav.bankAnalyzer': 'AI Bank Analyzer',
    'nav.security': 'AI Security',
    'nav.feedback': 'Feedback',
    
    // Auth
    'auth.login': 'Login',
    'auth.signup': 'Sign Up',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.confirmPassword': 'Confirm Password',
    'auth.name': 'Full Name',
    'auth.signin': 'Sign In',
    'auth.createAccount': 'Create Account',
    'auth.signingIn': 'Signing in...',
    'auth.creatingAccount': 'Creating account...',
    
    // Dashboard
    'dashboard.title': 'Financial Overview',
    'dashboard.subtitle': 'Track your income, expenses, and financial goals',
    'dashboard.totalBalance': 'Total Balance',
    'dashboard.totalIncome': 'Total Income',
    'dashboard.totalExpenses': 'Total Expenses',
    'dashboard.recentTransactions': 'Recent Transactions',
    'dashboard.learningProgress': 'Learning Progress',
    'dashboard.coursesStarted': 'Courses Started',
    'dashboard.lessonsCompleted': 'Lessons Completed',
    
    // Transactions
    'trans.title': 'Transactions',
    'trans.subtitle': 'Manage your income and expenses',
    'trans.addTransaction': 'Add Transaction',
    'trans.type': 'Type',
    'trans.income': 'Income',
    'trans.expense': 'Expense',
    'trans.amount': 'Amount',
    'trans.category': 'Category',
    'trans.description': 'Description',
    'trans.date': 'Date',
    'trans.netBalance': 'Net Balance',
    
    // Transaction Categories - Income
    'cat.income.salary': 'Salary',
    'cat.income.freelance': 'Freelance',
    'cat.income.business': 'Business',
    'cat.income.investment': 'Investment',
    'cat.income.other': 'Other Income',
    
    // Transaction Categories - Expense
    'cat.expense.food': 'Food',
    'cat.expense.transport': 'Transport',
    'cat.expense.entertainment': 'Entertainment',
    'cat.expense.shopping': 'Shopping',
    'cat.expense.utilities': 'Utilities',
    'cat.expense.healthcare': 'Healthcare',
    'cat.expense.education': 'Education',
    'cat.expense.other': 'Other Expense',
    
    // Courses
    'courses.title': 'Financial Literacy Courses',
    'courses.subtitle': 'Build your financial knowledge',
    'courses.totalCourses': 'Total Courses',
    'courses.inProgress': 'In Progress',
    'courses.completed': 'Completed',
    'courses.startCourse': 'Start Course',
    'courses.continueLearning': 'Continue Learning',
    'courses.reviewCourse': 'Review Course',
    'courses.lessons': 'Lessons',
    
    // Course Names and Descriptions
    'course.budgeting.name': 'Budgeting Basics',
    'course.budgeting.desc': 'Learn to create and manage a personal budget',
    'course.investing.name': 'Introduction to Investing',
    'course.investing.desc': 'Understand stocks, bonds, and portfolio management',
    'course.creditdebt.name': 'Credit & Debt Management',
    'course.creditdebt.desc': 'Master credit scores, loans, and debt reduction strategies',
    'course.security.name': 'Internet Security & Financial Safety',
    'course.security.desc': 'Protect yourself from online scams and fraud',
    
    // Course Viewer
    'course.backToOverview': 'Back to Overview',
    'course.backToCourses': 'Back to Courses',
    'course.courseProgress': 'Course Progress',
    'course.bestQuizScore': 'Best Quiz Score',
    'course.finalQuiz': 'Final Quiz',
    'course.startQuiz': 'Start Quiz',
    'course.retakeQuiz': 'Retake Quiz',
    'course.completeAllLessons': 'Complete all lessons first',
    'course.markComplete': 'Mark as Complete',
    'course.previousLesson': 'Previous Lesson',
    'course.nextLesson': 'Next Lesson',
    'course.submitQuiz': 'Submit Quiz',
    'course.congratulations': '🎉 Congratulations!',
    'course.keepLearning': 'Keep Learning!',
    'course.youScored': 'You scored',
    'course.getCertificate': 'Get Certificate',
    
    // Calculators
    'calc.title': 'Financial Calculators',
    'calc.investment': 'Investment Calculator',
    'calc.loan': 'Loan Calculator',
    'calc.credit': 'Credit Calculator',
    'calc.deposit': 'Deposit Calculator',
    'calc.calculate': 'Calculate',
    'calc.initialAmount': 'Initial Amount',
    'calc.monthlyContribution': 'Monthly Contribution',
    'calc.interestRate': 'Interest Rate',
    'calc.years': 'Years',
    'calc.loanAmount': 'Loan Amount',
    'calc.result': 'Result',
    
    // Goals
    'goals.title': 'Financial Goals',
    'goals.subtitle': 'Track your savings goals',
    'goals.addGoal': 'Add Goal',
    'goals.goalName': 'Goal Name',
    'goals.targetAmount': 'Target Amount',
    'goals.currentAmount': 'Current Amount',
    'goals.deadline': 'Deadline',
    'goals.progress': 'Progress',
    
    // Deal Finder
    'deals.title': 'AI Deal Finder',
    'deals.subtitle': 'Find the best deals in Azerbaijan',
    'deals.search': 'Search for products...',
    'deals.region': 'Region',
    'deals.searching': 'Searching...',
    'deals.viewDeal': 'View Deal',
    'deals.rating': 'Rating',
    'deals.from': 'From',
    
    // Insights
    'insights.title': 'Spending Insights',
    'insights.subtitle': 'Optimize your spending habits',
    'insights.unnecessarySpending': 'Unnecessary Spending Detected',
    'insights.whatIf': 'What if you saved this money?',
    'insights.youCouldBuy': 'You could buy',
    'insights.inDays': 'in {days} days',
    
    // Profile
    'profile.title': 'Profile',
    'profile.subtitle': 'Your account and achievements',
    'profile.memberSince': 'Member since',
    'profile.coursesCompleted': 'Courses Completed',
    'profile.averageQuizScore': 'Average Quiz Score',
    'profile.totalSaved': 'Total Saved',
    'profile.goalsAchieved': 'Goals Achieved',
    
    // Game
    'game.title': 'Financial Game',
    'game.subtitle': 'Learn while playing',
    'game.play': 'Play',
    'game.exit': 'Exit',
    
    // Footer
    'footer.description': 'Your trusted partner in financial education and management',
    'footer.contact': 'Contact',
    'footer.address': 'Baku, Azerbaijan',
    'footer.hours': 'Mon-Fri: 9:00-18:00',
    'footer.sections': 'Sections',
    'footer.features': 'Features',
    'footer.feature1': 'AI-powered financial analysis',
    'footer.feature2': 'Comprehensive courses',
    'footer.feature3': 'Smart calculators',
    'footer.feature4': 'Deal finder',
    'footer.feature5': 'Goal tracking',
    'footer.feature6': 'Security checker',
    'footer.rights': 'All rights reserved.',
    'footer.tagline': 'Smart finances for a better future',
    
    // Common
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.loading': 'Loading...',
    'common.all': 'All',
    
    // Feedback
    'feedback.title': 'Feedback',
    'feedback.subtitle': 'Get in touch - we\'re always happy to help!',
    'feedback.phone': 'Phone',
    'feedback.email': 'Email',
    'feedback.address': 'Address',
    'feedback.hotline': 'Support Hotline',
    'feedback.hours': 'Mon-Fri: 9:00-18:00 AZT',
    'feedback.techSupport': 'Technical Support',
    'feedback.generalQuestions': 'General Questions',
    'feedback.officeAddress': 'Baku, Azerbaijan\n28 May Street, 123\nOffice 456',
    'feedback.postalCode': 'Postal Code: AZ1000',
    'feedback.formTitle': 'Feedback Form',
    'feedback.formSubtitle': 'Fill out the form and we\'ll get back to you within 24 hours',
    'feedback.name': 'Name',
    'feedback.namePlaceholder': 'Your name',
    'feedback.emailPlaceholder': 'email@example.com',
    'feedback.category': 'Category',
    'feedback.categoryPlaceholder': 'Select a category',
    'feedback.categorySupport': 'Technical Support',
    'feedback.categoryFeature': 'Feature Suggestion',
    'feedback.categoryBug': 'Bug Report',
    'feedback.categoryQuestion': 'General Question',
    'feedback.categoryPartnership': 'Partnership',
    'feedback.categoryOther': 'Other',
    'feedback.message': 'Message',
    'feedback.messagePlaceholder': 'Tell us more about your question or suggestion...',
    'feedback.sending': 'Sending...',
    'feedback.send': 'Send Message',
    'feedback.thankYou': 'Thank You!',
    'feedback.successMessage': 'Your message has been sent successfully',
    'feedback.faqTitle': 'Frequently Asked Questions',
    'feedback.faq1Q': 'How quickly do you respond?',
    'feedback.faq1A': 'We try to respond to all requests within 24 hours on business days.',
    'feedback.faq2Q': 'Do you work on weekends?',
    'feedback.faq2A': 'Our technical support works 24/7. Administrative matters are processed on business days.',
    'feedback.faq3Q': 'Can I call anytime?',
    'feedback.faq3A': 'Phone line is available Mon-Fri from 9:00 to 18:00 AZT. At other times you can email or use the form.',
    
    // Security Checker
    'security.title': 'AI Security Checker',
    'security.subtitle': 'Check website security and protect yourself from scams',
    'security.urlLabel': 'Website URL',
    'security.urlPlaceholder': 'https://example.com',
    'security.checkButton': 'Check Security',
    'security.checking': 'Checking...',
    'security.secureScore': 'Security Score',
    'security.secureWebsite': 'Secure Website',
    'security.moderateRisk': 'Moderate Risk',
    'security.highRisk': 'High Risk',
    'security.https': 'HTTPS Connection',
    'security.validDomain': 'Valid Domain',
    'security.certificate': 'Valid Certificate',
    'security.reputation': 'Reputation Score',
    'security.risksDetected': 'Risks Detected',
    'security.recommendations': 'Recommendations',
    'security.noHttps': 'Website does not use secure HTTPS connection',
    'security.invalidDomain': 'Invalid domain name format',
    'security.suspiciousPattern': 'Suspicious keywords in URL without HTTPS',
    'security.ipAddress': 'Using IP address instead of domain name',
    'security.shortUrl': 'Using URL shortening service',
    'security.avoidPersonalData': 'Avoid entering personal data on this site',
    'security.checkUrl': 'Check the URL correctness',
    'security.possiblePhishing': 'Be careful! Possible phishing attack',
    'security.legitimateSites': 'Legitimate sites usually use domain names',
    'security.shortUrlsHide': 'Short URLs can hide the real website address',
    'security.knownSite': 'Known and verified website',
    
    // Currency Converter
    'converter.title': 'Currency Converter',
    'converter.subtitle': 'Convert currencies at the current rate',
    'converter.from': 'From',
    'converter.to': 'To',
    'converter.amount': 'Amount',
    'converter.convert': 'Convert',
    'converter.result': 'Result',
    'converter.rate': 'Rate',
    
    // Bank Analyzer
    'bank.title': 'AI Bank Analyzer',
    'bank.subtitle': 'Analyze the terms of banking products',
    'bank.selectBank': 'Select Bank',
    'bank.selectProduct': 'Select Product',
    'bank.productType': 'Product Type',
    'bank.loan': 'Loan',
    'bank.deposit': 'Deposit',
    'bank.card': 'Card',
    'bank.analyze': 'Analyze',
    'bank.analyzing': 'Analyzing...',
    'bank.interestRate': 'Interest Rate',
    'bank.term': 'Term',
    'bank.minAmount': 'Minimum Amount',
    'bank.maxAmount': 'Maximum Amount',
    'bank.commission': 'Commission',
    'bank.advantages': 'Advantages',
    'bank.disadvantages': 'Disadvantages',
    'bank.recommendation': 'Recommendation',
  },
  ru: {
    // Navigation
    'nav.dashboard': 'Панель',
    'nav.transactions': 'Транзакции',
    'nav.courses': 'Курсы',
    'nav.calculators': 'Калькуляторы',
    'nav.deals': 'Поиск скидок',
    'nav.goals': 'Цели',
    'nav.insights': 'Аналитика',
    'nav.profile': 'Профиль',
    'nav.logout': 'Выйти',
    'nav.converter': 'Конвертер',
    'nav.bankAnalyzer': 'AI Анализатор банка',
    'nav.security': 'AI Безопасность',
    'nav.feedback': 'Отзывы',
    
    // Auth
    'auth.login': 'Вход',
    'auth.signup': 'Регистрация',
    'auth.email': 'Email',
    'auth.password': 'Пароль',
    'auth.confirmPassword': 'Подтвердите пароль',
    'auth.name': 'Полное имя',
    'auth.signin': 'Войти',
    'auth.createAccount': 'Создать аккаунт',
    'auth.signingIn': 'Вход...',
    'auth.creatingAccount': 'Создание аккаунта...',
    
    // Dashboard
    'dashboard.title': 'Финансовый обзор',
    'dashboard.subtitle': 'Отслеживайте доходы, расходы и финансовые цели',
    'dashboard.totalBalance': 'Общий баланс',
    'dashboard.totalIncome': 'Общий доход',
    'dashboard.totalExpenses': 'Общие расходы',
    'dashboard.recentTransactions': 'Последние транзакции',
    'dashboard.learningProgress': 'Прогресс обучения',
    'dashboard.coursesStarted': 'Начатые курсы',
    'dashboard.lessonsCompleted': 'Завершенные уроки',
    
    // Transactions
    'trans.title': 'Транзакции',
    'trans.subtitle': 'Управляйте доходами и расходами',
    'trans.addTransaction': 'Добавить транзакцию',
    'trans.type': 'Тип',
    'trans.income': 'Доход',
    'trans.expense': 'Расход',
    'trans.amount': 'Сумма',
    'trans.category': 'Категория',
    'trans.description': 'Описание',
    'trans.date': 'Дата',
    'trans.netBalance': 'Чистый баланс',
    
    // Transaction Categories - Income
    'cat.income.salary': 'Зарплата',
    'cat.income.freelance': 'Фриланс',
    'cat.income.business': 'Бизнес',
    'cat.income.investment': 'Инвестиции',
    'cat.income.other': 'Другой доход',
    
    // Transaction Categories - Expense
    'cat.expense.food': 'Еда',
    'cat.expense.transport': 'Транспорт',
    'cat.expense.entertainment': 'Развлечения',
    'cat.expense.shopping': 'Покупки',
    'cat.expense.utilities': 'Коммунальные услуги',
    'cat.expense.healthcare': 'Здоровье',
    'cat.expense.education': 'Образование',
    'cat.expense.other': 'Другие расходы',
    
    // Courses
    'courses.title': 'Курсы финансовой грамотности',
    'courses.subtitle': 'Повысьте свои финансовые знания',
    'courses.totalCourses': 'Всего курсов',
    'courses.inProgress': 'В процессе',
    'courses.completed': 'Завершено',
    'courses.startCourse': 'Начать курс',
    'courses.continueLearning': 'Продолжить обучение',
    'courses.reviewCourse': 'Повторить курс',
    'courses.lessons': 'Уроки',
    
    // Course Names and Descriptions
    'course.budgeting.name': 'Основы бюджетирования',
    'course.budgeting.desc': 'Научитесь создавать и управлять личным бюджетом',
    'course.investing.name': 'Введение в инвестирование',
    'course.investing.desc': 'Узнайте об акциях, облигациях и управлении портфелем',
    'course.creditdebt.name': 'Кредит и управление долгами',
    'course.creditdebt.desc': 'Освойте кредитные рейтинги, кредиты и стратегии снижения долгов',
    'course.security.name': 'Интернет-безопасность и финансовая защита',
    'course.security.desc': 'Защитите себя от онлайн-мошенничества и обмана',
    
    // Course Viewer
    'course.backToOverview': 'Назад к обзору',
    'course.backToCourses': 'Назад к курсам',
    'course.courseProgress': 'Прогресс курса',
    'course.bestQuizScore': 'Лучший результат теста',
    'course.finalQuiz': 'Итоговый тест',
    'course.startQuiz': 'Начать тест',
    'course.retakeQuiz': 'Пересдать тест',
    'course.completeAllLessons': 'Сначала завершите все уроки',
    'course.markComplete': 'Отметить выполненным',
    'course.previousLesson': 'Предыдущий урок',
    'course.nextLesson': 'Следующий урок',
    'course.submitQuiz': 'Отправить тест',
    'course.congratulations': '🎉 Поздравляем!',
    'course.keepLearning': 'Продолжайте учиться!',
    'course.youScored': 'Ваш результат',
    'course.getCertificate': 'Получить сертификат',
    
    // Calculators
    'calc.title': 'Финансовые калькуляторы',
    'calc.investment': 'Калькулятор инвестиций',
    'calc.loan': 'Калькулятор кредита',
    'calc.credit': 'Кредитный калькулятор',
    'calc.deposit': 'Калькулятор депозита',
    'calc.calculate': 'Рассчитать',
    'calc.initialAmount': 'Начальная сумма',
    'calc.monthlyContribution': 'Ежемесячный взнос',
    'calc.interestRate': 'Процентная ставка',
    'calc.years': 'Лет',
    'calc.loanAmount': 'Сумма кредита',
    'calc.result': 'Результат',
    
    // Goals
    'goals.title': 'Финансовые цели',
    'goals.subtitle': 'Отслеживайте цели накопления',
    'goals.addGoal': 'Добавить цель',
    'goals.goalName': 'Название цели',
    'goals.targetAmount': 'Целевая сумма',
    'goals.currentAmount': 'Текущая сумма',
    'goals.deadline': 'Срок',
    'goals.progress': 'Прогресс',
    
    // Deal Finder
    'deals.title': 'AI поиск скидок',
    'deals.subtitle': 'Найдите лучшие предложения в Азербайджане',
    'deals.search': 'Поиск товаров...',
    'deals.region': 'Регион',
    'deals.searching': 'Поиск...',
    'deals.viewDeal': 'Посмотреть',
    'deals.rating': 'Рейтинг',
    'deals.from': 'От',
    
    // Insights
    'insights.title': 'Анализ расходов',
    'insights.subtitle': 'Оптимизируйте свои привычки расходов',
    'insights.unnecessarySpending': 'Обнаружены ненужные расходы',
    'insights.whatIf': 'Что если вы сэкономите эти деньги?',
    'insights.youCouldBuy': 'Вы могли бы купить',
    'insights.inDays': 'через {days} дней',
    
    // Profile
    'profile.title': 'Профиль',
    'profile.subtitle': 'Ваш аккаунт и достижения',
    'profile.memberSince': 'Участник с',
    'profile.coursesCompleted': 'Завершенные курсы',
    'profile.averageQuizScore': 'Средний балл тестов',
    'profile.totalSaved': 'Всего сэкономлено',
    'profile.goalsAchieved': 'Достигнутые цели',
    
    // Game
    'game.title': 'Финансовая игра',
    'game.subtitle': 'Учитесь, играя',
    'game.play': 'Играть',
    'game.exit': 'Выйти',
    
    // Footer
    'footer.description': 'Ваш надежный партнер в финансовой образовании и управлении',
    'footer.contact': 'Контакт',
    'footer.address': 'Баку, Азербайджан',
    'footer.hours': 'Пн-Пт: 9:00-18:00',
    'footer.sections': 'Разделы',
    'footer.features': 'Функции',
    'footer.feature1': 'Анализ финансовых данных с использованием ИИ',
    'footer.feature2': 'Комплексные курсы',
    'footer.feature3': 'Умные калькуляторы',
    'footer.feature4': 'Поиск выгодных предложений',
    'footer.feature5': 'Отслеживание целей',
    'footer.feature6': 'Проверка безопасности',
    'footer.rights': 'Все права защищены.',
    'footer.tagline': 'Умные финансы для лучшего будущего',
    
    // Common
    'common.save': 'Сохранить',
    'common.cancel': 'Отмена',
    'common.delete': 'Удалить',
    'common.edit': 'Редактировать',
    'common.loading': 'Загрузка...',
    'common.all': 'Все',
    
    // Feedback
    'feedback.title': 'Обратная связь',
    'feedback.subtitle': 'Свяжитесь с нами - мы всегда рады помочь!',
    'feedback.phone': 'Телефон',
    'feedback.email': 'Email',
    'feedback.address': 'Адрес',
    'feedback.hotline': 'Горячая линия поддержки',
    'feedback.hours': 'Пн-Пт: 9:00-18:00 AZT',
    'feedback.techSupport': 'Техническая поддержка',
    'feedback.generalQuestions': 'Общие вопросы',
    'feedback.officeAddress': 'Баку, Азербайджан\nул. 28 Мая, 123\nОфис 456',
    'feedback.postalCode': 'Почтовый индекс: AZ1000',
    'feedback.formTitle': 'Форма обратной связи',
    'feedback.formSubtitle': 'Заполните форму и мы свяжемся с вами в течение 24 часов',
    'feedback.name': 'Имя',
    'feedback.namePlaceholder': 'Ваше имя',
    'feedback.emailPlaceholder': 'email@example.com',
    'feedback.category': 'Категория',
    'feedback.categoryPlaceholder': 'Выберите категорию',
    'feedback.categorySupport': 'Техническая поддержка',
    'feedback.categoryFeature': 'Предложение функции',
    'feedback.categoryBug': 'Сообщение об ошибке',
    'feedback.categoryQuestion': 'Общий вопрос',
    'feedback.categoryPartnership': 'Партнерство',
    'feedback.categoryOther': 'Другое',
    'feedback.message': 'Сообщение',
    'feedback.messagePlaceholder': 'Расскажите нам больше о вашем вопросе или предложении...',
    'feedback.sending': 'Отправка...',
    'feedback.send': 'Отправить сообщение',
    'feedback.thankYou': 'Спасибо!',
    'feedback.successMessage': 'Ваше сообщение успешно отправлено',
    'feedback.faqTitle': 'Часто задаваемые вопросы',
    'feedback.faq1Q': 'Как быстро вы отвечаете?',
    'feedback.faq1A': 'Мы стараемся отвечать на все запросы в течение 24 часов в рабочие дни.',
    'feedback.faq2Q': 'Вы работаете в выходные?',
    'feedback.faq2A': 'Наша техническая поддержка работает 24/7. Административные вопросы обрабатываются в рабочие дни.',
    'feedback.faq3Q': 'Можно ли звонить в любое время?',
    'feedback.faq3A': 'Телефонная линия доступна Пн-Пт с 9:00 до 18:00 AZT. В другое время вы можете написать на email или использовать форму.',
    
    // Security Checker
    'security.title': 'AI проверка безопасности',
    'security.subtitle': 'Проверьте безопасность сайта и защитите себя от мошенничества',
    'security.urlLabel': 'URL сайта',
    'security.urlPlaceholder': 'https://example.com',
    'security.checkButton': 'Проверить безопасность',
    'security.checking': 'Проверка...',
    'security.secureScore': 'Оценка безопасности',
    'security.secureWebsite': 'Безопасный сайт',
    'security.moderateRisk': 'Умеренный риск',
    'security.highRisk': 'Высокий риск',
    'security.https': 'HTTPS соединение',
    'security.validDomain': 'Действительный домен',
    'security.certificate': 'Действительный сертификат',
    'security.reputation': 'Оценка репутации',
    'security.risksDetected': 'Обнаруженные риски',
    'security.recommendations': 'Рекомендации',
    'security.noHttps': 'Сайт не использует защищенное HTTPS соединение',
    'security.invalidDomain': 'Недопустимый формат доменного имени',
    'security.suspiciousPattern': 'Подозрительные ключевые слова в URL без HTTPS',
    'security.ipAddress': 'Используется IP-адрес вместо доменного имени',
    'security.shortUrl': 'Используется служба сокращения URL',
    'security.avoidPersonalData': 'Избегайте ввода личных данных на этом сайте',
    'security.checkUrl': 'Проверьте правильность URL',
    'security.possiblePhishing': 'Будьте осторожны! Возможная фишинговая атака',
    'security.legitimateSites': 'Легитимные сайты обычно используют доменные имена',
    'security.shortUrlsHide': 'Короткие URL могут скрывать реальный адрес сайта',
    'security.knownSite': 'Известный и проверенный сайт',
    
    // Currency Converter
    'converter.title': 'Конвертер валют',
    'converter.subtitle': 'Конвертируйте валюты по текущему курсу',
    'converter.from': 'Из',
    'converter.to': 'В',
    'converter.amount': 'Сумма',
    'converter.convert': 'Конвертировать',
    'converter.result': 'Результат',
    'converter.rate': 'Курс',
    
    // Bank Analyzer
    'bank.title': 'AI Анализатор банка',
    'bank.subtitle': 'Проанализируйте условия банковских продуктов',
    'bank.selectBank': 'Выберите банк',
    'bank.selectProduct': 'Выберите продукт',
    'bank.productType': 'Тип продукта',
    'bank.loan': 'Кредит',
    'bank.deposit': 'Депозит',
    'bank.card': 'Карта',
    'bank.analyze': 'Анализировать',
    'bank.analyzing': 'Анализ...',
    'bank.interestRate': 'Процентная ставка',
    'bank.term': 'Срок',
    'bank.minAmount': 'Минимальная сумма',
    'bank.maxAmount': 'Максимальная сумма',
    'bank.commission': 'Комиссия',
    'bank.advantages': 'Преимущества',
    'bank.disadvantages': 'Недостатки',
    'bank.recommendation': 'Рекомендация',
  },
  az: {
    // Navigation
    'nav.dashboard': 'Panel',
    'nav.transactions': 'Əməliyyatlar',
    'nav.courses': 'Kurslar',
    'nav.calculators': 'Kalkulyatorlar',
    'nav.deals': 'Endirimlər',
    'nav.goals': 'Məqsədlər',
    'nav.insights': 'Analitika',
    'nav.profile': 'Profil',
    'nav.logout': 'Çıxış',
    'nav.converter': 'Koventer',
    'nav.bankAnalyzer': 'AI Bank Analizi',
    'nav.security': 'AI Təhlükəsizlik',
    'nav.feedback': 'Rəy',
    
    // Auth
    'auth.login': 'Giriş',
    'auth.signup': 'Qeydiyyat',
    'auth.email': 'Email',
    'auth.password': 'Şifrə',
    'auth.confirmPassword': 'Şifrəni təsdiqləyin',
    'auth.name': 'Tam ad',
    'auth.signin': 'Daxil ol',
    'auth.createAccount': 'Hesab yarat',
    'auth.signingIn': 'Daxil olunur...',
    'auth.creatingAccount': 'Hesab yaradılır...',
    
    // Dashboard
    'dashboard.title': 'Maliyyə icmalı',
    'dashboard.subtitle': 'Gəlir, xərc və maliyyə məqsədlərinizi izləyin',
    'dashboard.totalBalance': 'Ümumi balans',
    'dashboard.totalIncome': 'Ümumi gəlir',
    'dashboard.totalExpenses': 'Ümumi xərclər',
    'dashboard.recentTransactions': 'Son əməliyyatlar',
    'dashboard.learningProgress': 'Öyrənmə tərəqqisi',
    'dashboard.coursesStarted': 'Başlanmış kurslar',
    'dashboard.lessonsCompleted': 'Tamamlanmış dərslər',
    
    // Transactions
    'trans.title': 'Əməliyyatlar',
    'trans.subtitle': 'Gəlir və xərclərinizi idarə edin',
    'trans.addTransaction': 'Əməliyyat əlavə et',
    'trans.type': 'Növ',
    'trans.income': 'Gəlir',
    'trans.expense': 'Xərc',
    'trans.amount': 'Məbləğ',
    'trans.category': 'Kateqoriya',
    'trans.description': 'Təsvir',
    'trans.date': 'Tarix',
    'trans.netBalance': 'Xalis balans',
    
    // Transaction Categories - Income
    'cat.income.salary': 'Maaş',
    'cat.income.freelance': 'Freelance',
    'cat.income.business': 'Biznes',
    'cat.income.investment': 'İnvestisiya',
    'cat.income.other': 'Digər gəlir',
    
    // Transaction Categories - Expense
    'cat.expense.food': 'Yemək',
    'cat.expense.transport': 'Nəqliyyat',
    'cat.expense.entertainment': 'Əyləncə',
    'cat.expense.shopping': 'Alış-veriş',
    'cat.expense.utilities': 'Kommunal xidmətlər',
    'cat.expense.healthcare': 'Səhiyyə',
    'cat.expense.education': 'Təhsil',
    'cat.expense.other': 'Digər xərclər',
    
    // Courses
    'courses.title': 'Maliyyə savadlılığı kursları',
    'courses.subtitle': 'Maliyyə biliyinizi artırın',
    'courses.totalCourses': 'Cəmi kurslar',
    'courses.inProgress': 'Davam edir',
    'courses.completed': 'Tamamlandı',
    'courses.startCourse': 'Kursa başla',
    'courses.continueLearning': 'Öyrənməyə davam et',
    'courses.reviewCourse': 'Kursu təkrarla',
    'courses.lessons': 'Dərslər',
    
    // Course Names and Descriptions
    'course.budgeting.name': 'Büdcələşdirmə əsasları',
    'course.budgeting.desc': 'Şəxsi büdcə yaratmağı və idarə etməyi öyrənin',
    'course.investing.name': 'İnvestisiyaya giriş',
    'course.investing.desc': 'Səhmlər, istiqrazlar və portfel idarəçiliyi haqqında məlumat',
    'course.creditdebt.name': 'Kredit və borc idarəçiliği',
    'course.creditdebt.desc': 'Kredit reytinqləri, kreditlər və borc azaltma strategiyaları',
    'course.security.name': 'İnternet təhlükəsizliyi və maliyyə müdafiəsi',
    'course.security.desc': 'Onlayn fırıldaqçılıq və saxtakarlıqdan özünüzü qoruyun',
    
    // Course Viewer
    'course.backToOverview': 'İcmala qayıt',
    'course.backToCourses': 'Kurslara qayıt',
    'course.courseProgress': 'Kurs tərəqqisi',
    'course.bestQuizScore': 'Ən yaxşı test nəticəsi',
    'course.finalQuiz': 'Yekun test',
    'course.startQuiz': 'Testə başla',
    'course.retakeQuiz': 'Testi təkrarla',
    'course.completeAllLessons': 'Əvvəlcə bütün dərsləri tamamlayın',
    'course.markComplete': 'Tamamlanmış kimi qeyd et',
    'course.previousLesson': 'Əvvəlki dərs',
    'course.nextLesson': 'Növbəti dərs',
    'course.submitQuiz': 'Testi göndər',
    'course.congratulations': '🎉 Təbriklər!',
    'course.keepLearning': 'Öyrənməyə davam edin!',
    'course.youScored': 'Nəticəniz',
    'course.getCertificate': 'Sertifikat al',
    
    // Calculators
    'calc.title': 'Maliyyə kalkulyatorları',
    'calc.investment': 'İnvestisiya kalkulyatoru',
    'calc.loan': 'Kredit kalkulyatoru',
    'calc.credit': 'Kredit kalkulyatoru',
    'calc.deposit': 'Depozit kalkulyatoru',
    'calc.calculate': 'Hesabla',
    'calc.initialAmount': 'İlkin məbləğ',
    'calc.monthlyContribution': 'Aylıq töhfə',
    'calc.interestRate': 'Faiz dərəcəsi',
    'calc.years': 'İl',
    'calc.loanAmount': 'Kredit məbləği',
    'calc.result': 'Nəticə',
    
    // Goals
    'goals.title': 'Maliyyə məqsədləri',
    'goals.subtitle': 'Yığım məqsədlərinizi izləyin',
    'goals.addGoal': 'Məqsəd əlavə et',
    'goals.goalName': 'Məqsəd adı',
    'goals.targetAmount': 'Hədəf məbləği',
    'goals.currentAmount': 'Cari məbləğ',
    'goals.deadline': 'Son tarix',
    'goals.progress': 'Tərəqqi',
    
    // Deal Finder
    'deals.title': 'AI endirimlər axtarışı',
    'deals.subtitle': 'Azərbaycanda ən yaxşı təklifləri tapın',
    'deals.search': 'Məhsul axtar...',
    'deals.region': 'Region',
    'deals.searching': 'Axtarılır...',
    'deals.viewDeal': 'Bax',
    'deals.rating': 'Reytinq',
    'deals.from': 'Mənbə',
    
    // Insights
    'insights.title': 'Xərclərin təhlili',
    'insights.subtitle': 'Xərcləmə vərdişlərinizi optimallaşdırın',
    'insights.unnecessarySpending': 'Lazımsız xərclər aşkar edildi',
    'insights.whatIf': 'Bu pulu yığsanız nə olar?',
    'insights.youCouldBuy': 'Ala bilərdiniz',
    'insights.inDays': '{days} gündən sonra',
    
    // Profile
    'profile.title': 'Profil',
    'profile.subtitle': 'Hesabınız və nailiyyətləriniz',
    'profile.memberSince': 'Üzv tarixindən',
    'profile.coursesCompleted': 'Tamamlanmış kurslar',
    'profile.averageQuizScore': 'Orta test balı',
    'profile.totalSaved': 'Cəmi qənaət',
    'profile.goalsAchieved': 'Əldə edilmiş məqsədlər',
    
    // Game
    'game.title': 'Maliyyə oyunu',
    'game.subtitle': 'Oynayaraq öyrənin',
    'game.play': 'Oyna',
    'game.exit': 'Çıxış',
    
    // Footer
    'footer.description': 'Maliyyə təhsili və idarəçiliyi üzrə təhlükəsiz partneriniz',
    'footer.contact': 'Əlaqə',
    'footer.address': 'Bakü, Azərbaycan',
    'footer.hours': 'Dənşəmbə-Cümə: 9:00-18:00',
    'footer.sections': 'Bölmələr',
    'footer.features': 'Xüsusiyyətlər',
    'footer.feature1': 'AI tərəfindən idarə olunan maliyyə analizi',
    'footer.feature2': 'Təkmil kurslar',
    'footer.feature3': 'Akıllı kalkulyatorlar',
    'footer.feature4': 'Endirim axtarışı',
    'footer.feature5': 'Məqsədləri izləmə',
    'footer.feature6': 'Təhlükəsizlik yoxlaması',
    'footer.rights': 'Bütün hüquqlar qorunur.',
    'footer.tagline': 'Yaxşı bir gələcək üçün akıllı maliyyə',
    
    // Common
    'common.save': 'Saxla',
    'common.cancel': 'Ləğv et',
    'common.delete': 'Sil',
    'common.edit': 'Redaktə et',
    'common.loading': 'Yüklənir...',
    'common.all': 'Hamısı',
    
    // Feedback
    'feedback.title': 'Əlaqə',
    'feedback.subtitle': 'Bizimlə əlaqə saxlayın - biz həmişə kömək etməyə hazırıq!',
    'feedback.phone': 'Telefon',
    'feedback.email': 'Email',
    'feedback.address': 'Ünvan',
    'feedback.hotline': 'Dəstək xətti',
    'feedback.hours': 'Dənşəmbə-Cümə: 9:00-18:00 AZT',
    'feedback.techSupport': 'Texniki dəstək',
    'feedback.generalQuestions': 'Ümumi suallar',
    'feedback.officeAddress': 'Bakı, Azərbaycan\n28 May küçəsi, 123\nOfis 456',
    'feedback.postalCode': 'Poçt indeksi: AZ1000',
    'feedback.formTitle': 'Əlaqə forması',
    'feedback.formSubtitle': 'Formu doldurun və biz 24 saat ərzində sizinlə əlaqə saxlayacağıq',
    'feedback.name': 'Ad',
    'feedback.namePlaceholder': 'Adınız',
    'feedback.emailPlaceholder': 'email@example.com',
    'feedback.category': 'Kateqoriya',
    'feedback.categoryPlaceholder': 'Kateqoriya seçin',
    'feedback.categorySupport': 'Texniki dəstək',
    'feedback.categoryFeature': 'Funksiya təklifi',
    'feedback.categoryBug': 'Xəta bildirişi',
    'feedback.categoryQuestion': 'Ümumi sual',
    'feedback.categoryPartnership': 'Tərəfdaşlıq',
    'feedback.categoryOther': 'Digər',
    'feedback.message': 'Mesaj',
    'feedback.messagePlaceholder': 'Sualınız və ya təklifiniz haqqında daha çox məlumat verin...',
    'feedback.sending': 'Göndərilir...',
    'feedback.send': 'Mesaj göndər',
    'feedback.thankYou': 'Təşəkkür edirik!',
    'feedback.successMessage': 'Mesajınız uğurla göndərildi',
    'feedback.faqTitle': 'Tez-tez verilən suallar',
    'feedback.faq1Q': 'Nə qədər tez cavab verirsiniz?',
    'feedback.faq1A': 'Biz iş günlərində bütün sorğulara 24 saat ərzində cavab verməyə çalışırıq.',
    'feedback.faq2Q': 'Həftə sonları işləyirsiniz?',
    'feedback.faq2A': 'Texniki dəstəyimiz 24/7 işləyir. İnzibati məsələlər iş günlərində həll edilir.',
    'feedback.faq3Q': 'İstənilən vaxt zəng edə bilərəm?',
    'feedback.faq3A': 'Telefon xətti Dənşəmbə-Cümə saat 9:00-dan 18:00-a qədər əlçatandır. Digər vaxtlarda email və ya forma istifadə edə bilərsiniz.',
    
    // Security Checker
    'security.title': 'AI Təhlükəsizlik yoxlayıcısı',
    'security.subtitle': 'Saytın təhlükəsizliyini yoxlayın və fırıldaqlardan qorunun',
    'security.urlLabel': 'Sayt URL',
    'security.urlPlaceholder': 'https://example.com',
    'security.checkButton': 'Təhlükəsizliyi yoxla',
    'security.checking': 'Yoxlanılır...',
    'security.secureScore': 'Təhlükəsizlik balı',
    'security.secureWebsite': 'Təhlükəsiz sayt',
    'security.moderateRisk': 'Orta risk',
    'security.highRisk': 'Yüksək risk',
    'security.https': 'HTTPS bağlantısı',
    'security.validDomain': 'Etibarlı domen',
    'security.certificate': 'Etibarlı sertifikat',
    'security.reputation': 'Reputasiya balı',
    'security.risksDetected': 'Aşkar edilmiş risklər',
    'security.recommendations': 'Tövsiyələr',
    'security.noHttps': 'Sayt təhlükəsiz HTTPS bağlantısından istifadə etmir',
    'security.invalidDomain': 'Etibarsız domen adı formatı',
    'security.suspiciousPattern': 'HTTPS olmadan URL-də şübhəli açar sözlər',
    'security.ipAddress': 'Domen adı əvəzinə IP ünvanından istifadə olunur',
    'security.shortUrl': 'URL qısaltma xidmətindən istifadə',
    'security.avoidPersonalData': 'Bu saytda şəxsi məlumatlarınızı daxil etməyin',
    'security.checkUrl': 'URL-in düzgünlüyünü yoxlayın',
    'security.possiblePhishing': 'Diqqətli olun! Mümkün fişinq hücumu',
    'security.legitimateSites': 'Qanuni saytlar adətən domen adlarından istifadə edir',
    'security.shortUrlsHide': 'Qısa URL-lər real sayt ünvanını gizlədə bilər',
    'security.knownSite': 'Məlum və yoxlanılmış sayt',
    
    // Currency Converter
    'converter.title': 'Valyuta konvertoru',
    'converter.subtitle': 'Cari məzənnə ilə valyutaları çevirin',
    'converter.from': 'Haradan',
    'converter.to': 'Hara',
    'converter.amount': 'Məbləğ',
    'converter.convert': 'Çevir',
    'converter.result': 'Nəticə',
    'converter.rate': 'Məzənnə',
    
    // Bank Analyzer
    'bank.title': 'AI Bank Analizi',
    'bank.subtitle': 'Bank məhsullarının şərtlərini təhlil edin',
    'bank.selectBank': 'Bank seçin',
    'bank.selectProduct': 'Məhsul seçin',
    'bank.productType': 'Məhsul növü',
    'bank.loan': 'Kredit',
    'bank.deposit': 'Depozit',
    'bank.card': 'Kart',
    'bank.analyze': 'Təhlil et',
    'bank.analyzing': 'Təhlil edilir...',
    'bank.interestRate': 'Faiz dərəcəsi',
    'bank.term': 'Müddət',
    'bank.minAmount': 'Minimum məbləğ',
    'bank.maxAmount': 'Maksimum məbləğ',
    'bank.commission': 'Komissiya',
    'bank.advantages': 'Üstünlüklər',
    'bank.disadvantages': 'Çatışmazlıqlar',
    'bank.recommendation': 'Tövsiyə',
  }
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('az');
  const [currency, setCurrency] = useState<Currency>('AZN'); // Фиксируем на манатах
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    // Load saved preferences
    const savedLang = localStorage.getItem('language') as Language;
    const savedTheme = localStorage.getItem('theme') as Theme;
    if (savedLang) setLanguage(savedLang);
    // Всегда используем AZN, игнорируем сохраненную валюту
    if (savedTheme) setTheme(savedTheme);
  }, []);

  useEffect(() => {
    // Apply theme to document
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
    // Валюта всегда остается AZN, не переключаем
  };

  const handleSetCurrency = (curr: Currency) => {
    // Всегда оставляем AZN
    setCurrency('AZN');
    localStorage.setItem('currency', 'AZN');
  };

  const handleSetTheme = (newTheme: Theme) => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const t = (key: string, params?: Record<string, string | number>) => {
    let text = translations[language][key] || key;
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        text = text.replace(`{${key}}`, String(value));
      });
    }
    return text;
  };

  const formatCurrency = (amount: number) => {
    // Всегда используем манаты
    return `${amount.toFixed(2)} ₼`;
  };

  return (
    <AppContext.Provider value={{
      language,
      currency,
      theme,
      setLanguage: handleSetLanguage,
      setCurrency: handleSetCurrency,
      setTheme: handleSetTheme,
      t,
      formatCurrency
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}