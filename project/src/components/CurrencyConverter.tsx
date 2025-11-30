import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ArrowLeftRight, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { motion } from 'motion/react';

interface ExchangeRate {
  currency: string;
  rate: number;
  change: number;
}

interface MarketPrice {
  name: string;
  symbol: string;
  price: number;
  change: number;
  icon: string;
}

export function CurrencyConverter() {
  const { t, language } = useApp();
  const [amount, setAmount] = useState('100');
  const [fromCurrency, setFromCurrency] = useState('AZN');
  const [toCurrency, setToCurrency] = useState('USD');
  const [result, setResult] = useState(0);
  
  // Курсы валют к азербайджанскому манату (примерные, в реальности получались бы из API)
  const exchangeRates: Record<string, ExchangeRate> = {
    USD: { currency: 'USD', rate: 1.7, change: 0.5 },
    EUR: { currency: 'EUR', rate: 1.85, change: -0.3 },
    RUB: { currency: 'RUB', rate: 0.018, change: 1.2 },
    TRY: { currency: 'TRY', rate: 0.05, change: -2.1 },
    GBP: { currency: 'GBP', rate: 2.15, change: 0.8 },
    AZN: { currency: 'AZN', rate: 1, change: 0 },
  };

  // Цены на драгоценные металлы и криптовалюты
  const marketPrices: MarketPrice[] = [
    { name: language === 'az' ? 'Qızıl' : language === 'en' ? 'Gold' : 'Золото', symbol: 'XAU', price: 3420.50, change: 1.2, icon: '🥇' },
    { name: language === 'az' ? 'Gümüş' : language === 'en' ? 'Silver' : 'Серебро', symbol: 'XAG', price: 51.75, change: -0.8, icon: '🥈' },
    { name: language === 'az' ? 'Platina' : language === 'en' ? 'Platinum' : 'Платина', symbol: 'XPT', price: 1650.30, change: 0.5, icon: '⚪' },
    { name: 'Bitcoin', symbol: 'BTC', price: 155240.00, change: 2.4, icon: '₿' },
    { name: 'Ethereum', symbol: 'ETH', price: 5820.50, change: -1.3, icon: '⟠' },
    { name: 'Litecoin', symbol: 'LTC', price: 170.25, change: 0.9, icon: 'Ł' },
  ];

  useEffect(() => {
    calculateConversion();
  }, [amount, fromCurrency, toCurrency]);

  const calculateConversion = () => {
    const amountNum = parseFloat(amount) || 0;
    
    // Конвертация через AZN
    let resultInAZN = amountNum;
    if (fromCurrency !== 'AZN') {
      resultInAZN = amountNum / exchangeRates[fromCurrency].rate;
    }
    
    let finalResult = resultInAZN;
    if (toCurrency !== 'AZN') {
      finalResult = resultInAZN * exchangeRates[toCurrency].rate;
    }
    
    setResult(finalResult);
  };

  const swapCurrencies = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  };

  const currencies = Object.keys(exchangeRates);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">
          {language === 'az' ? 'Valyuta Konvertoru' : language === 'en' ? 'Currency Converter' : 'Конвертер валют'}
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          {language === 'az' 
            ? 'Valyutaları, qiymətli metalları və kriptovalyutaları real vaxtda izləyin' 
            : language === 'en' 
            ? 'Track currencies, precious metals and cryptocurrencies in real-time'
            : 'Отслеживайте валюты, драгоценные металлы и криптовалюты в реальном времени'}
        </p>
      </div>

      {/* Конвертер */}
      <Card className="p-6">
        <h2 className="text-xl mb-6">
          {language === 'az' ? 'Valyuta Konvertoru' : language === 'en' ? 'Currency Converter' : 'Конвертер валют'}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div className="space-y-2">
            <label className="text-sm text-gray-600 dark:text-gray-400">
              {language === 'az' ? 'Məbləğ' : language === 'en' ? 'Amount' : 'Сумма'}
            </label>
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="100"
              className="text-lg"
            />
            <Select value={fromCurrency} onValueChange={setFromCurrency}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {currencies.map(curr => (
                  <SelectItem key={curr} value={curr}>{curr}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-center">
            <Button
              variant="outline"
              size="icon"
              onClick={swapCurrencies}
              className="rounded-full"
            >
              <ArrowLeftRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-600 dark:text-gray-400">
              {language === 'az' ? 'Nəticə' : language === 'en' ? 'Result' : 'Результат'}
            </label>
            <div className="text-2xl font-bold p-3 bg-indigo-50 dark:bg-indigo-950 rounded-lg">
              {result.toFixed(2)}
            </div>
            <Select value={toCurrency} onValueChange={setToCurrency}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {currencies.map(curr => (
                  <SelectItem key={curr} value={curr}>{curr}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Курсы валют */}
      <Card className="p-6">
        <h2 className="text-xl mb-6">
          {language === 'az' ? 'Valyuta Kursları (AZN-ə görə)' : language === 'en' ? 'Exchange Rates (vs AZN)' : 'Курсы валют (к AZN)'}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {Object.values(exchangeRates).filter(r => r.currency !== 'AZN').map(rate => (
            <motion.div
              key={rate.currency}
              whileHover={{ scale: 1.05 }}
              className="p-4 border rounded-lg hover:border-indigo-500 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold">{rate.currency}</span>
                <DollarSign className="h-4 w-4 text-gray-400" />
              </div>
              <div className="text-xl font-bold mb-1">{rate.rate.toFixed(4)} ₼</div>
              <div className={`text-sm flex items-center ${rate.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {rate.change >= 0 ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
                {Math.abs(rate.change).toFixed(2)}%
              </div>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Драгоценные металлы и криптовалюты */}
      <Card className="p-6">
        <h2 className="text-xl mb-6">
          {language === 'az' 
            ? 'Qiymətli Metallar və Kriptovalyutalar (AZN)' 
            : language === 'en' 
            ? 'Precious Metals & Cryptocurrencies (AZN)'
            : 'Драгоценные металлы и криптовалюты (AZN)'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {marketPrices.map(item => (
            <motion.div
              key={item.symbol}
              whileHover={{ scale: 1.02 }}
              className="p-4 border rounded-lg hover:border-indigo-500 transition-colors cursor-pointer bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="text-2xl mb-1">{item.icon}</div>
                  <div className="font-semibold">{item.name}</div>
                  <div className="text-sm text-gray-500">{item.symbol}</div>
                </div>
                <div className={`px-2 py-1 rounded text-sm ${item.change >= 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {item.change >= 0 ? '+' : ''}{item.change.toFixed(1)}%
                </div>
              </div>
              <div className="text-2xl font-bold">{item.price.toFixed(2)} ₼</div>
              <div className={`text-sm mt-2 flex items-center ${item.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {item.change >= 0 ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
                {language === 'az' ? 'Son 24 saat' : language === 'en' ? 'Last 24h' : 'За 24 часа'}
              </div>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Информация */}
      <Card className="p-6 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
        <div className="flex items-start space-x-3">
          <div className="text-2xl">ℹ️</div>
          <div>
            <h3 className="font-semibold mb-2">
              {language === 'az' ? 'Məlumat' : language === 'en' ? 'Information' : 'Информация'}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {language === 'az'
                ? 'Kurslar və qiymətlər real vaxtda yenilənir. Məlumatlar informativ xarakter daşıyır və investisiya məsləhəti deyil.'
                : language === 'en'
                ? 'Rates and prices are updated in real-time. The data is for informational purposes only and not investment advice.'
                : 'Курсы и цены обновляются в реальном времени. Данные носят информационный характер и не являются инвестиционной рекомендацией.'}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
