import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const FAQ_RESPONSES: Record<string, string> = {
  'привет': 'Здравствуйте! 👋 Я ваш AI помощник FinIT. Чем могу помочь?',
  'помощь': 'Я могу помочь вам:\n\n📊 Управлять финансами\n💰 Отслеживать транзакции\n🎓 Учиться финансовой грамотности\n📈 Использовать калькуляторы\n🎯 Ставить цели\n🛍️ Искать выгодные предложения\n🛡️ Проверять безопасность сайтов\n\nЗадайте мне вопрос!',
  'безопасн': 'Для проверки безопасности сайта:\n\n🛡️ Перейдите в меню\n🔍 Выберите "AI Проверка безопасности"\n🌐 Введите URL сайта\n✅ Получите подробный анализ\n\nЯ проверю:\n• HTTPS соединение\n• Валидность домена\n• Репутацию сайта\n• Подозрительные паттерны\n• SSL сертификат',
  'проверк': 'Для проверки безопасности сайта:\n\n🛡️ Перейдите в меню\n🔍 Выберите "AI Проверка безопасности"\n🌐 Введите URL сайта\n✅ Получите подробный анализ\n\nЯ проверю:\n• HTTPS соединение\n• Валидность домена\n• Репутацию сайта\n• Подозрительные паттерны\n• SSL сертификат',
  'транзакц': 'Для добавления транзакции перейдите в раздел "Транзакции" в меню. Там вы можете:\n\n✅ Добавить доход или расход\n✅ Выбрать категорию\n✅ Указать сумму и описание\n✅ Просмотреть статистику',
  'курс': 'У нас есть 6 полных курсов:\n\n1️⃣ Основы бюджетирования\n2️⃣ Сбережения и инвестиции\n3️⃣ Управление долгами\n4️⃣ Планирование пенсии\n5️⃣ Инвестиции в недвижимость\n6️⃣ Налоговые стратегии\n\nПерейдите в раздел "Курсы" чтобы начать обучение!',
  'калькулятор': 'В разделе "Калькуляторы" доступны:\n\n💹 Калькулятор инвестиций\n🏠 Калькулятор кредита\n💳 Кредитный калькулятор\n🏦 Калькулятор депозита\n\nОни помогут спланировать ваши финансы!',
  'цел': 'Создайте финансовую цель в разделе "Цели":\n\n🎯 Укажите название\n💰 Целевую сумму\n📅 Срок достижения\n\nСистема покажет сколько нужно откладывать ежемесячно!',
  'скидк': 'AI поиск скидок находит лучшие предложения:\n\n🔍 Введите название товара\n📍 Выберите регион\n💰 Сравните цены\n🔗 Перейдите на сайт магазина',
  'сертификат': 'Чтобы получить сертификат:\n\n📚 Пройдите все уроки курса\n✅ Сдайте итоговый тест\n🎯 Наберите минимум 70%\n📜 Скачайте сертификат!',
  'язык': 'Вы можете переключить язык и валюту в правом верхнем углу:\n\n🌍 Английский / Русский\n💱 USD / RUB',
  'contact': 'Свяжитесь с нами:\n\n📞 +7 (999) 123-45-67\n📧 support@finit.ru\n🕐 Пн-Пт: 9:00-18:00 (МСК)\n\nИли оставьте отзыв через форму обратной связи!',
};

export function AIAssistant() {
  const { t } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Здравствуйте! Я AI помощник FinIT. Напишите "помощь" чтобы узнать что я умею, или задайте любой вопрос! 😊',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Поиск по ключевым словам
    for (const [key, response] of Object.entries(FAQ_RESPONSES)) {
      if (lowerMessage.includes(key)) {
        return response;
      }
    }

    // Специальные случаи
    if (lowerMessage.includes('как') || lowerMessage.includes('что')) {
      return 'Я постараюсь помочь! Попробуйте спросить о:\n\n• Транзакциях\n• Курсах\n• Калькуляторах\n• Целях\n• Скидках\n\nИли напишите "помощь" для полного списка возможностей.';
    }

    if (lowerMessage.includes('спасибо') || lowerMessage.includes('благодар')) {
      return 'Пожалуйста! Рад помочь! 😊 Если возникнут ещё вопросы - обращайтесь!';
    }

    // Дефолтный ответ
    return 'Интересный вопрос! Я могу помочь с:\n\n📊 Финансовым учётом\n🎓 Обучением\n🧮 Расчётами\n🎯 Постановкой целей\n\nНапишите "помощь" для подробностей или свяжитесь с нашей поддержкой: +7 (999) 123-45-67';
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Симуляция задержки для реалистичности
    await new Promise(resolve => setTimeout(resolve, 800));

    const botResponse: Message = {
      id: (Date.now() + 1).toString(),
      text: getBotResponse(input),
      sender: 'bot',
      timestamp: new Date()
    };

    setIsTyping(false);
    setMessages(prev => [...prev, botResponse]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <Button
              onClick={() => setIsOpen(true)}
              size="lg"
              className="w-16 h-16 rounded-full shadow-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
            >
              <MessageCircle className="h-8 w-8" />
            </Button>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-3rem)]"
          >
            <Card className="shadow-2xl border-2">
              <CardHeader className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-t-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                      <Bot className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-white">AI Помощник</CardTitle>
                      <p className="text-sm text-white/80">Онлайн</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsOpen(false)}
                    className="text-white hover:bg-white/20"
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="p-0">
                {/* Messages */}
                <div className="h-96 overflow-y-auto p-4 space-y-4 bg-gray-50">
                  <AnimatePresence mode="popLayout">
                    {messages.map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`flex items-start space-x-2 max-w-[80%] ${
                            message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                              message.sender === 'user'
                                ? 'bg-indigo-600'
                                : 'bg-purple-600'
                            }`}
                          >
                            {message.sender === 'user' ? (
                              <User className="h-5 w-5 text-white" />
                            ) : (
                              <Bot className="h-5 w-5 text-white" />
                            )}
                          </div>
                          <div
                            className={`rounded-2xl px-4 py-2 ${
                              message.sender === 'user'
                                ? 'bg-indigo-600 text-white'
                                : 'bg-white border shadow-sm'
                            }`}
                          >
                            <p className="text-sm whitespace-pre-line">{message.text}</p>
                            <p className={`text-xs mt-1 ${
                              message.sender === 'user' ? 'text-indigo-200' : 'text-gray-400'
                            }`}>
                              {message.timestamp.toLocaleTimeString('ru-RU', {
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-start space-x-2"
                    >
                      <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                        <Bot className="h-5 w-5 text-white" />
                      </div>
                      <div className="bg-white border shadow-sm rounded-2xl px-4 py-3">
                        <div className="flex space-x-2">
                          <motion.div
                            animate={{ y: [0, -8, 0] }}
                            transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                            className="w-2 h-2 bg-gray-400 rounded-full"
                          />
                          <motion.div
                            animate={{ y: [0, -8, 0] }}
                            transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                            className="w-2 h-2 bg-gray-400 rounded-full"
                          />
                          <motion.div
                            animate={{ y: [0, -8, 0] }}
                            transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                            className="w-2 h-2 bg-gray-400 rounded-full"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 bg-white border-t">
                  <div className="flex space-x-2">
                    <Input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Напишите сообщение..."
                      className="flex-1"
                    />
                    <Button
                      onClick={handleSend}
                      disabled={!input.trim() || isTyping}
                      className="bg-gradient-to-r from-indigo-600 to-purple-600"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
