import { useState } from 'react';
import { Dialog, DialogContent } from './ui/dialog';
import { Button } from './ui/button';

interface GameProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Game({ isOpen, onClose }: GameProps) {
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [gameState, setGameState] = useState({
    ageGroup: null as string | null,
    selectedGoal: null as any,
    koins: 0,
    month: 1,
    goalAmount: 0,
    maxMonths: 12,
    healthNeglectCount: 0,
    investmentCount: 0,
    savingsStreak: 0,
    greedLevel: 0
  });
  const [eventActive, setEventActive] = useState(false);
  const [currentEvent, setCurrentEvent] = useState<any>(null);
  const [currentDecisions, setCurrentDecisions] = useState<any[]>([]);
  const [showNextButton, setShowNextButton] = useState(false);

  const ageConfigs: any = {
    "6-12": {
      learning: [
        { title: "💰 Доходы", text: "Это деньги, которые ты получаешь, например, от родителей на карманные расходы." },
        { title: "🛒 Расходы", text: "Это деньги, которые ты тратишь на сладости, игрушки или развлечения." },
        { title: "⚖️ Баланс важен!", text: "Если копить слишком много и ничего не тратить — можно пропустить важное! Нужно найти баланс." }
      ],
      goals: [
        { id: "bike", icon: "🚲", name: "Велосипед", amount: 5000 },
        { id: "toy", icon: "🎮", name: "Игровая приставка", amount: 3000 },
        { id: "phone", icon: "📱", name: "Телефон", amount: 4000 }
      ],
      startKoins: 500,
      monthlyIncome: 500,
      decisions: [
        { text: "Купить мороженое за 50 KOINS?", cost: 50, impact: "fun" },
        { text: "Отложить деньги на свою цель?", cost: 0, impact: "save" },
        { text: "Купить новую игрушку за 200 KOINS?", cost: 200, impact: "fun" },
        { text: "Пойти в кино с друзьями за 150 KOINS?", cost: 150, impact: "fun" },
        { text: "Купить комиксы за 100 KOINS?", cost: 100, impact: "fun" },
        { text: "Накопить и ничего не тратить?", cost: 0, impact: "save" },
        { text: "Купить сладости за 80 KOINS?", cost: 80, impact: "fun" },
        { text: "Подарить другу подарок за 120 KOINS?", cost: 120, impact: "fun" }
      ],
      events: [
        { text: "🎉 Родители дали бонус!", amount: 200 },
        { text: "😢 Потерял немного денег", amount: -100 },
        { text: "🎁 Подарок от бабушки!", amount: 300 }
      ],
      greedPenalties: [
        { text: "💔 Ты так экономил, что пропустил день рождения друга. Теперь он обижен, и пришлось покупать дорогой подарок для извинений!", amount: -400 },
        { text: "😢 Из-за экономии купил дешёвую игрушку — она сломалась на следующий день. Приходится покупать новую!", amount: -350 },
        { text: "🎮 Слишком долго копил на приставку — цены выросли! Теперь она дороже!", amount: -300 }
      ]
    },
    "12-20": {
      learning: [
        { title: "💵 Доходы", text: "Это могут быть карманные деньги, подработка или стипендия." },
        { title: "💸 Расходы", text: "Кино, кафе, одежда, развлечения — всё это расходы." },
        { title: "⚖️ Опасность жадности", text: "Постоянная экономия может привести к пропущенным возможностям и большим проблемам!" }
      ],
      goals: [
        { id: "laptop", icon: "💻", name: "Ноутбук", amount: 8000 },
        { id: "trip", icon: "✈️", name: "Поездка с друзьями", amount: 6000 },
        { id: "course", icon: "📚", name: "Онлайн-курс", amount: 4000 }
      ],
      startKoins: 1000,
      monthlyIncome: 800,
      decisions: [
        { text: "Сходить в кино с друзьями за 300 KOINS?", cost: 300, impact: "fun" },
        { text: "Отложить деньги на свою цель?", cost: 0, impact: "save" },
        { text: "Купить новую одежду за 500 KOINS?", cost: 500, impact: "fun" },
        { text: "Купить новые наушники за 400 KOINS?", cost: 400, impact: "fun" },
        { text: "Пойти в кафе с друзьями за 350 KOINS?", cost: 350, impact: "fun" },
        { text: "Накопить и ничего не тратить?", cost: 0, impact: "save" },
        { text: "Купить подписку на стриминг за 200 KOINS?", cost: 200, impact: "fun" },
        { text: "Купить косметику/аксессуары за 250 KOINS?", cost: 250, impact: "fun" },
        { text: "Сходить на концерт за 600 KOINS?", cost: 600, impact: "fun" },
        { text: "Купить книги для учёбы за 300 KOINS?", cost: 300, impact: "education" }
      ],
      events: [
        { text: "💼 Получил подработку!", amount: 500 },
        { text: "📱 Сломался телефон", amount: -600 },
        { text: "🎓 Получил стипендию!", amount: 400 }
      ],
      greedPenalties: [
        { text: "💔 Экономил на транспорте и опоздал на важный экзамен — пришлось пересдавать платно!", amount: -800 },
        { text: "😢 Купил дешёвую технику — она сломалась через неделю. Ремонт дороже новой!", amount: -700 },
        { text: "📱 Так экономил на интернете, что пропустил важное объявление об акции. Упущенная выгода!", amount: -600 },
        { text: "👕 Дешёвая одежда быстро износилась — приходится покупать заново!", amount: -550 }
      ]
    },
    "20-40": {
      learning: [
        { title: "💼 Доходы", text: "Зарплата, фриланс, инвестиции — источники вашего дохода." },
        { title: "🏠 Расходы", text: "Аренда, продукты, транспорт, развлечения — всё это нужно планировать." },
        { title: "💎 Качество vs Количество", text: "Иногда лучше потратить больше на качество, чем постоянно покупать дешёвое!" }
      ],
      goals: [
        { id: "apartment", icon: "🏠", name: "Первый взнос за квартиру", amount: 15000 },
        { id: "car", icon: "🚗", name: "Автомобиль", amount: 12000 },
        { id: "business", icon: "💼", name: "Стартап", amount: 10000 }
      ],
      startKoins: 3000,
      monthlyIncome: 2000,
      decisions: [
        { text: "Инвестировать в акции 800 KOINS?", cost: 800, impact: "invest" },
        { text: "Отложить деньги на свою цель?", cost: 0, impact: "save" },
        { text: "Оплатить ремонт квартиры за 1000 KOINS?", cost: 1000, impact: "expense" },
        { text: "Пропустить страховку и рискнуть?", cost: 0, impact: "risk" },
        { text: "Купить новую мебель за 1500 KOINS?", cost: 1500, impact: "expense" },
        { text: "Оплатить фитнес-клуб за 600 KOINS?", cost: 600, impact: "health" },
        { text: "Накопить и ничего не тратить?", cost: 0, impact: "save" },
        { text: "Поехать в отпуск за 2000 KOINS?", cost: 2000, impact: "fun" },
        { text: "Купить новую технику за 1800 KOINS?", cost: 1800, impact: "expense" },
        { text: "Пройти курсы повышения квалификации за 1200 KOINS?", cost: 1200, impact: "education" }
      ],
      events: [
        { text: "📈 Инвестиции выросли!", amount: 1000 },
        { text: "🚗 Внеплановый ремонт машины", amount: -1500 },
        { text: "💰 Премия на работе!", amount: 2000 }
      ],
      greedPenalties: [
        { text: "🏠 Экономили на ремонте — протекла труба! Теперь ремонт обошёлся в 3 раза дороже!", amount: -2500 },
        { text: "🚗 Пропустили ТО машины, экономя деньги. Двигатель сломался — дорогостоящий ремонт!", amount: -3000 },
        { text: "💼 Отказались от курсов повышения квалификации. Коллега прошёл и получил повышение вместо вас!", amount: -1500 },
        { text: "🏥 Экономия на профилактике здоровья привела к болезни и дорогому лечению!", amount: -2200 },
        { text: "⚡ Дешёвая техника вышла из строя в самый неподходящий момент — срочно купили дорогую!", amount: -2800 }
      ]
    },
    "40-65": {
      learning: [
        { title: "💰 Накопления", text: "Важно создавать резервы для пенсии и непредвиденных расходов." },
        { title: "🏥 Здоровье", text: "Расходы на медицину становятся важной частью бюджета." },
        { title: "💡 Мудрая экономия", text: "Экономия на здоровье и качестве жизни может обернуться катастрофой!" }
      ],
      goals: [
        { id: "pension", icon: "🏖️", name: "Накопления на пенсию", amount: 20000 },
        { id: "education", icon: "🎓", name: "Образование детей", amount: 15000 },
        { id: "house", icon: "🏡", name: "Загородный дом", amount: 25000 }
      ],
      startKoins: 5000,
      monthlyIncome: 3000,
      decisions: [
        { text: "Отложить деньги на пенсию?", cost: 0, impact: "save" },
        { text: "Купить новую технику за 1500 KOINS?", cost: 1500, impact: "expense" },
        { text: "Помочь детям финансово 1000 KOINS?", cost: 1000, impact: "family" },
        { text: "Пройти медицинское обследование за 1200 KOINS?", cost: 1200, impact: "health" },
        { text: "Накопить и ничего не тратить?", cost: 0, impact: "save" },
        { text: "Оплатить образование детей 2500 KOINS?", cost: 2500, impact: "family" },
        { text: "Купить путёвку в санаторий за 2000 KOINS?", cost: 2000, impact: "health" },
        { text: "Инвестировать в недвижимость 3000 KOINS?", cost: 3000, impact: "invest" }
      ],
      events: [
        { text: "🎉 Бонус от работодателя!", amount: 3000 },
        { text: "🏥 Непредвиденные медицинские расходы", amount: -2000 },
        { text: "📊 Дивиденды от инвестиций", amount: 1500 }
      ],
      greedPenalties: [
        { text: "🏥 Отказались от профилактического обследования — обнаружили болезнь на поздней стадии. Лечение обошлось в огромную сумму!", amount: -4500 },
        { text: "🦷 Экономили на стоматологе — потеряли зубы. Протезирование стоит целое состояние!", amount: -5000 },
        { text: "🏠 Не делали ремонт вовремя — дом пришёл в аварийное состояние. Капремонт неизбежен!", amount: -6000 },
        { text: "💊 Покупали дешёвые аналоги лекарств — получили осложнения. Дорогое лечение!", amount: -3500 },
        { text: "👓 Игнорировали проблемы со зрением — теперь нужна сложная операция!", amount: -4000 }
      ]
    },
    "65+": {
      learning: [
        { title: "💊 Здоровье превыше всего", text: "Основные расходы связаны с медициной и поддержанием здоровья." },
        { title: "🏠 Комфорт", text: "Важно обеспечить себе комфортное проживание." },
        { title: "⚠️ Опасность экономии", text: "В этом возрасте экономия на здоровье может стоить жизни!" }
      ],
      goals: [
        { id: "health", icon: "🏥", name: "Фонд на лечение", amount: 10000 },
        { id: "comfort", icon: "🛋️", name: "Улучшение жилья", amount: 8000 },
        { id: "legacy", icon: "👨‍👩‍👧‍👦", name: "Помощь внукам", amount: 12000 }
      ],
      startKoins: 3000,
      monthlyIncome: 1500,
      decisions: [
        { text: "Заплатить за лекарства 500 KOINS (важно для здоровья!)?", cost: 500, impact: "health" },
        { text: "Отложить деньги на крупные расходы?", cost: 0, impact: "save" },
        { text: "Подарить внукам 800 KOINS?", cost: 800, impact: "family" },
        { text: "Пропустить визит к врачу и сэкономить деньги?", cost: 0, impact: "health_neglect" },
        { text: "Купить необходимые продукты за 400 KOINS?", cost: 400, impact: "expense" },
        { text: "Накопить и ничего не тратить?", cost: 0, impact: "save" },
        { text: "Оплатить коммунальные услуги за 600 KOINS?", cost: 600, impact: "expense" },
        { text: "Сходить к стоматологу за 700 KOINS?", cost: 700, impact: "health" }
      ],
      events: [
        { text: "💊 Скидка в аптеке!", amount: 200 },
        { text: "🏥 Дополнительное обследование", amount: -1000 },
        { text: "🎁 Пенсионная надбавка", amount: 500 }
      ],
      greedPenalties: [
        { text: "💔 Отказывались от лекарств, экономя — состояние резко ухудшилось. Срочная госпитализация!", amount: -5000 },
        { text: "🏥 Пропускали визиты к врачу — болезнь запустили. Теперь нужна дорогая операция!", amount: -6000 },
        { text: "💊 Покупали дешёвые лекарства без рецепта — получили серьёзные побочные эффекты. Лечение!", amount: -4000 },
        { text: "🦴 Экономили на ортопедических принадлежностях — упали и сломали кость. Долгое лечение!", amount: -5500 },
        { text: "🏠 Не оплатили вовремя коммуналку из-за экономии — отключили отопление зимой. Заболели!", amount: -3500 }
      ]
    }
  };

  const resetGame = () => {
    setCurrentScreen('welcome');
    setGameState({
      ageGroup: null,
      selectedGoal: null,
      koins: 0,
      month: 1,
      goalAmount: 0,
      maxMonths: 12,
      healthNeglectCount: 0,
      investmentCount: 0,
      savingsStreak: 0,
      greedLevel: 0
    });
    setEventActive(false);
    setCurrentEvent(null);
    setCurrentDecisions([]);
    setShowNextButton(false);
  };

  const selectAge = (age: string) => {
    setGameState({ ...gameState, ageGroup: age });
    setCurrentScreen('learning');
  };

  const startGame = () => {
    setCurrentScreen('goal-select');
  };

  const selectGoal = (goal: any) => {
    const config = ageConfigs[gameState.ageGroup!];
    const newState = {
      ...gameState,
      selectedGoal: goal,
      koins: config.startKoins,
      goalAmount: goal.amount,
      month: 1,
      healthNeglectCount: 0,
      investmentCount: 0,
      savingsStreak: 0,
      greedLevel: 0
    };
    setGameState(newState);
    setCurrentScreen('game');
    // Передаем goalAmount явно
    processMonth(config.startKoins, 1, 0, 0, 0, goal.amount);
  };

  const processMonth = (currentKoins: number, month: number, healthCount: number, investCount: number, savingsCount: number, goalAmount: number) => {
    const config = ageConfigs[gameState.ageGroup!];
    const newKoins = currentKoins + config.monthlyIncome;
    
    let updatedState = {
      ...gameState,
      koins: newKoins,
      month: month,
      goalAmount: goalAmount, // Сохраняем goalAmount
      healthNeglectCount: healthCount,
      investmentCount: investCount,
      savingsStreak: savingsCount
    };
    setGameState(updatedState);

    // Показать событие с вероятностью 60%
    if (!eventActive && Math.random() < 0.6) {
      const event = config.events[Math.floor(Math.random() * config.events.length)];
      setCurrentEvent(event);
      setEventActive(true);
      updatedState.koins = newKoins + event.amount;
      setGameState(updatedState);
      setShowNextButton(true);
    } else {
      // Показать решения
      showDecision(config);
    }
  };

  const showDecision = (config: any) => {
    const numChoices = Math.random() < 0.5 ? 3 : 4;
    const shuffled = [...config.decisions].sort(() => Math.random() - 0.5);
    setCurrentDecisions(shuffled.slice(0, numChoices));
    setEventActive(false);
    setCurrentEvent(null);
  };

  const makeDecision = (decision: any) => {
    const config = ageConfigs[gameState.ageGroup!];
    let newState = { ...gameState };
    newState.koins -= decision.cost;

    // Обработка различных типов решений
    if (decision.impact === 'health_neglect') {
      newState.healthNeglectCount++;
      if (newState.healthNeglectCount >= 3) {
        const healthCrisis = {
          text: "⚠️ КРИЗИС ЗДОРОВЬЯ! Из-за игнорирования медицинских нужд возникли серьёзные проблемы со здоровьем. Срочное дорогостоящее лечение!",
          amount: -3000,
          isGreed: true
        };
        newState.koins -= 3000;
        newState.healthNeglectCount = 0;
        setCurrentEvent(healthCrisis);
        setEventActive(true);
        setGameState(newState);
        setCurrentDecisions([]);
        setShowNextButton(true);
        return;
      } else if (newState.healthNeglectCount === 2) {
        const warning = {
          text: "⚠️ Внимание! Игнорирование здоровья может привести к серьёзным последствиям и большим расходам!",
          amount: 0,
          isWarning: true
        };
        setCurrentEvent(warning);
        setEventActive(true);
        setGameState(newState);
        setCurrentDecisions([]);
        setShowNextButton(true);
        return;
      }
    } else if (decision.impact === 'health') {
      if (newState.healthNeglectCount > 0) newState.healthNeglectCount--;
    } else if (decision.impact === 'invest') {
      newState.investmentCount++;
      if (newState.investmentCount >= 3) {
        const investBonus = {
          text: "📈 Ваши регулярные инвестиции начали приносить стабильный доход!",
          amount: 1500,
          isBonus: true
        };
        newState.koins += 1500;
        newState.investmentCount = 0;
        setCurrentEvent(investBonus);
        setEventActive(true);
        setGameState(newState);
        setCurrentDecisions([]);
        setShowNextButton(true);
        return;
      }
    } else if (decision.impact === 'save') {
      newState.savingsStreak++;
      newState.greedLevel++;
      if (newState.savingsStreak >= 3 && Math.random() < 0.75) {
        const penalty = config.greedPenalties[Math.floor(Math.random() * config.greedPenalties.length)];
        const greedEvent = {
          text: penalty.text,
          amount: penalty.amount,
          isGreed: true
        };
        newState.koins += penalty.amount;
        newState.savingsStreak = 0;
        newState.greedLevel = 0;
        setCurrentEvent(greedEvent);
        setEventActive(true);
        setGameState(newState);
        setCurrentDecisions([]);
        setShowNextButton(true);
        return;
      }
    } else {
      newState.savingsStreak = 0;
    }

    // Рискованные решения
    if (decision.impact === 'risk' && Math.random() < 0.6) {
      const riskEvent = {
        text: "⚠️ Риск не оправдался! Произошла непредвиденная ситуация, требующая срочных расходов.",
        amount: -1200,
        isRisk: true
      };
      newState.koins -= 1200;
      setCurrentEvent(riskEvent);
      setEventActive(true);
      setGameState(newState);
      setCurrentDecisions([]);
      setShowNextButton(true);
      return;
    }

    // Случайные сюрпризы
    if (Math.random() < 0.2) {
      const surprises = [
        { text: "🎁 Неожиданная удача! Нашли старую банкноту в кармане!", amount: 300 },
        { text: "🎰 Выиграли в небольшую лотерею!", amount: 500 },
        { text: "💼 Коллега вернул старый долг!", amount: 400 },
        { text: "☕ Случайная поломка бытовой техники требует ремонта", amount: -450 },
        { text: "🚗 Царапина на машине от неизвестного", amount: -350 },
        { text: "📱 Упал и разбил экран телефона", amount: -600 }
      ];
      const surprise = surprises[Math.floor(Math.random() * surprises.length)];
      newState.koins += surprise.amount;
      setCurrentEvent(surprise);
      setEventActive(true);
      setGameState(newState);
      setCurrentDecisions([]);
      setShowNextButton(true);
      return;
    }

    setGameState(newState);
    setCurrentDecisions([]);
    setShowNextButton(true);
  };

  const nextMonth = () => {
    setShowNextButton(false);
    setEventActive(false);
    setCurrentEvent(null);
    
    // Проверка условий победы/поражения СРАЗУ после текущего месяца
    if (gameState.koins >= gameState.goalAmount) {
      setCurrentScreen('result-win');
      return;
    } else if (gameState.koins <= 0) {
      setCurrentScreen('result-lose');
      return;
    } else if (gameState.month >= gameState.maxMonths) {
      // Если достигли максимума месяцев, но не достигли цели
      setCurrentScreen('result-lose');
      return;
    }
    
    // Переход к следующему месяцу
    const newMonth = gameState.month + 1;
    processMonth(gameState.koins, newMonth, gameState.healthNeglectCount, gameState.investmentCount, gameState.savingsStreak, gameState.goalAmount);
  };

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-6">
        <div className="game-container">
          {/* Welcome Screen */}
          {currentScreen === 'welcome' && (
            <div className="text-center space-y-6">
              <h2 className="text-3xl dark:text-white">Добро пожаловать в мир финансов!</h2>
              <p className="text-gray-600 dark:text-gray-400">Здесь вы научитесь управлять деньгами через увлекательную игру</p>
              
              <div className="space-y-4">
                <div className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl">
                  <h3 className="text-xl mb-2 dark:text-white">💰 Что такое деньги?</h3>
                  <p className="text-gray-600 dark:text-gray-400">Деньги — это инструмент обмена, который помогает нам получать то, что нам нужно.</p>
                </div>
                <div className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl">
                  <h3 className="text-xl mb-2 dark:text-white">📊 Доход и расход</h3>
                  <p className="text-gray-600 dark:text-gray-400">Доход — это деньги, которые вы получаете. Расход — это деньги, которые вы тратите.</p>
                </div>
                <div className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl">
                  <h3 className="text-xl mb-2 dark:text-white">⚖️ Баланс — ключ к успеху!</h3>
                  <p className="text-gray-600 dark:text-gray-400">Важно найти баланс между экономией и тратами. Слишком много экономии может обернуться большими проблемами!</p>
                </div>
              </div>

              <Button onClick={() => setCurrentScreen('age-select')} size="lg" className="mt-6">
                НАЧАТЬ
              </Button>
            </div>
          )}

          {/* Age Selection */}
          {currentScreen === 'age-select' && (
            <div className="text-center space-y-6">
              <h2 className="text-2xl dark:text-white">Выберите вашу возрастную категорию</h2>
              <p className="text-gray-600 dark:text-gray-400">Каждая категория адаптирована под ваш жизненный опыт</p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {['6-12', '12-20', '20-40', '40-65', '65+'].map(age => (
                  <button
                    key={age}
                    onClick={() => selectAge(age)}
                    className="p-6 border-2 border-indigo-500 text-indigo-600 dark:text-indigo-400 rounded-xl hover:bg-indigo-500 hover:text-white dark:hover:text-white transition-all font-semibold"
                  >
                    {age} лет
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Learning Screen */}
          {currentScreen === 'learning' && gameState.ageGroup && (
            <div className="text-center space-y-6">
              <h2 className="text-2xl dark:text-white">Основы финансов</h2>
              
              <div className="space-y-4">
                {ageConfigs[gameState.ageGroup].learning.map((item: any, i: number) => (
                  <div key={i} className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl">
                    <h3 className="text-xl mb-2 dark:text-white">{item.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{item.text}</p>
                  </div>
                ))}
              </div>

              <Button onClick={startGame} size="lg">
                Начать игру
              </Button>
            </div>
          )}

          {/* Goal Selection */}
          {currentScreen === 'goal-select' && gameState.ageGroup && (
            <div className="text-center space-y-6">
              <h2 className="text-2xl dark:text-white">Выберите вашу финансовую цель</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {ageConfigs[gameState.ageGroup].goals.map((goal: any) => (
                  <button
                    key={goal.id}
                    onClick={() => selectGoal(goal)}
                    className="p-6 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-indigo-500 hover:shadow-lg transition-all"
                  >
                    <div className="text-5xl mb-2">{goal.icon}</div>
                    <h4 className="text-lg mb-1 dark:text-white">{goal.name}</h4>
                    <p className="text-gray-600 dark:text-gray-400">{goal.amount} KOINS</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Game Screen */}
          {currentScreen === 'game' && (
            <div className="space-y-6">
              <div className="p-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl">
                <h2 className="text-2xl mb-4">Финансовый Квест</h2>
                <div className="flex justify-around flex-wrap gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold">{gameState.koins}</div>
                    <div className="text-sm">KOINS</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold">{gameState.month}</div>
                    <div className="text-sm">Месяц</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold">{Math.min(100, Math.round((gameState.koins / gameState.goalAmount) * 100))}%</div>
                    <div className="text-sm">Прогресс к цели</div>
                  </div>
                </div>
                
                {/* Progress bar */}
                <div className="mt-4">
                  <div className="flex justify-between text-xs mb-1">
                    <span>Текущий баланс: {gameState.koins} KOINS</span>
                    <span>Цель: {gameState.goalAmount} KOINS</span>
                  </div>
                  <div className="w-full bg-white/30 rounded-full h-3">
                    <div 
                      className="bg-white h-3 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (gameState.koins / gameState.goalAmount) * 100)}%` }}
                    ></div>
                  </div>
                  <div className="text-center text-xs mt-1">
                    Осталось: {Math.max(0, gameState.goalAmount - gameState.koins)} KOINS
                  </div>
                </div>
              </div>

              {currentEvent && eventActive && (
                <div className={`p-6 rounded-xl border-2 text-center ${
                  currentEvent.isGreed ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 
                  currentEvent.isWarning ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20' :
                  currentEvent.isBonus ? 'border-green-500 bg-green-50 dark:bg-green-900/20' :
                  'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
                }`}>
                  <h3 className="text-xl mb-2 font-bold dark:text-white">
                    {currentEvent.isGreed ? '💥 ПОСЛЕДСТВИЯ ЖАДНОСТИ!' : 
                     currentEvent.isWarning ? '⚠️ ПРЕДУПРЕЖДЕНИЕ' :
                     currentEvent.isBonus ? '🎉 БОНУС!' :
                     'Событие месяца!'}
                  </h3>
                  <p className="mb-2 dark:text-gray-200">{currentEvent.text}</p>
                  {currentEvent.amount !== 0 && (
                    <p className="text-2xl font-bold" style={{ color: currentEvent.amount > 0 ? '#10b981' : '#ef4444' }}>
                      {currentEvent.amount > 0 ? '+' : ''}{currentEvent.amount} KOINS
                    </p>
                  )}
                </div>
              )}

              {currentDecisions.length > 0 && !eventActive && (
                <div className="space-y-4">
                  <h3 className="text-center text-xl dark:text-white">Примите решение:</h3>
                  {currentDecisions.map((decision, i) => {
                    const canAfford = decision.cost <= gameState.koins;
                    return (
                      <button
                        key={i}
                        onClick={() => canAfford && makeDecision(decision)}
                        disabled={!canAfford}
                        className={`w-full p-4 border-2 rounded-xl text-left transition-all ${
                          canAfford 
                            ? 'border-gray-200 dark:border-gray-700 hover:border-indigo-500 hover:shadow-lg' 
                            : 'border-gray-200 dark:border-gray-700 opacity-50 cursor-not-allowed'
                        }`}
                      >
                        <h4 className="mb-2 dark:text-white">
                          {decision.text}
                          {decision.impact === 'save' && gameState.savingsStreak >= 2 && (
                            <span className="ml-2 text-red-600 dark:text-red-400">⚠️ РИСК</span>
                          )}
                        </h4>
                        <p className={`font-semibold ${canAfford ? 'text-indigo-600 dark:text-indigo-400' : 'text-red-600 dark:text-red-400'}`}>
                          Стоимость: {decision.cost} KOINS {!canAfford && '(Недостаточно средств)'}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}

              {showNextButton && (
                <Button onClick={nextMonth} size="lg" className="w-full">
                  Следующий месяц
                </Button>
              )}
            </div>
          )}

          {/* Result Screens */}
          {(currentScreen === 'result-win' || currentScreen === 'result-lose') && (
            <div className="text-center space-y-6">
              <div className={`p-8 rounded-xl ${
                currentScreen === 'result-win' 
                  ? 'bg-green-50 dark:bg-green-900/20 border-2 border-green-500' 
                  : 'bg-red-50 dark:bg-red-900/20 border-2 border-red-500'
              }`}>
                <h3 className="text-3xl mb-4 dark:text-white">
                  {currentScreen === 'result-win' ? '🎉 Победа!' : '😢 Не получилось'}
                </h3>
                <p className="text-lg mb-6 dark:text-gray-200">
                  {currentScreen === 'result-win' 
                    ? `Поздравляем! Вы достигли своей цели "${gameState.selectedGoal?.name}" и научились находить баланс между экономией и тратами!`
                    : gameState.koins <= 0 
                      ? 'К сожалению, вы потеряли все деньги. Помните: чрезмерная экономия так же опасна, как и расточительство!'
                      : 'К сожалению, вы не достигли цели. Попробуйте найти баланс между тратами и накоплениями!'
                  }
                </p>

                <div className="flex justify-around mb-6">
                  <div>
                    <div className="text-2xl font-bold dark:text-white">{gameState.koins}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Финальный баланс</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold dark:text-white">{gameState.month}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Месяцев сыграно</div>
                  </div>
                </div>
              </div>

              <Button onClick={resetGame} size="lg">
                Играть снова
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}