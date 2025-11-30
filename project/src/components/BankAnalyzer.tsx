import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, TrendingDown, Search, Loader, Building2, Percent, Calendar, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

interface BankOffer {
  id: string;
  bank: string;
  logo: string;
  type: 'loan' | 'deposit';
  interestRate: number;
  minAmount: number;
  maxAmount: number;
  term: string;
  features: string[];
  rating: number;
  bestFor: string;
}

const azerbaijanBanks: BankOffer[] = [
  // Loans - Кредиты
  {
    id: 'kapital-loan',
    bank: 'Kapital Bank',
    logo: '🏦',
    type: 'loan',
    interestRate: 14.5,
    minAmount: 500,
    maxAmount: 50000,
    term: '1-5 il',
    features: ['Onlayn müraciət', 'Tez təsdiq', 'Zəmanətsiz', 'İlkin ödəniş yoxdur'],
    rating: 4.8,
    bestFor: 'Kiçik məbləğli kreditlər'
  },
  {
    id: 'pasha-loan',
    bank: 'Pasha Bank',
    logo: '🏛️',
    type: 'loan',
    interestRate: 13.9,
    minAmount: 1000,
    maxAmount: 100000,
    term: '1-7 il',
    features: ['Aşağı faiz', 'Erkən ödəniş cəriməsiz', 'Sənəd paketı minimal', 'VIP müştərilər üçün endirim'],
    rating: 4.9,
    bestFor: 'Böyük məbləğli kreditlər'
  },
  {
    id: 'yapi-kredi-loan',
    bank: 'Yapı Kredi Bank',
    logo: '🏢',
    type: 'loan',
    interestRate: 15.2,
    minAmount: 300,
    maxAmount: 30000,
    term: '6 ay - 3 il',
    features: ['Sürətli baxış', '30 dəqiqəyə qərar', 'SMS ilə idarəetmə', 'Mobil tətbiq'],
    rating: 4.6,
    bestFor: 'Təcili kreditlər'
  },
  {
    id: 'accessbank-loan',
    bank: 'AccessBank',
    logo: '💼',
    type: 'loan',
    interestRate: 14.0,
    minAmount: 500,
    maxAmount: 40000,
    term: '1-4 il',
    features: ['Sadə rəsmiləşdirmə', 'Sığorta daxildir', '24/7 dəstək', 'Qeyri-rezidentlər üçün'],
    rating: 4.7,
    bestFor: 'Etibarlı və sadə'
  },
  {
    id: 'rabitabank-loan',
    bank: 'Rabitabank',
    logo: '🏪',
    type: 'loan',
    interestRate: 15.8,
    minAmount: 200,
    maxAmount: 25000,
    term: '3 ay - 2 il',
    features: ['Kredit kartı ilə', 'Nağd pul dərhal', 'Onlayn ödəniş', 'Cashback bonusları'],
    rating: 4.5,
    bestFor: 'Kiçik qısa müddətli kreditlər'
  },
  
  // Deposits - Депозиты
  {
    id: 'kapital-deposit',
    bank: 'Kapital Bank',
    logo: '🏦',
    type: 'deposit',
    interestRate: 9.5,
    minAmount: 100,
    maxAmount: 1000000,
    term: '3-36 ay',
    features: ['Yüksək faiz', 'Aylıq faiz ödənişi', 'Avtomatik yenilənmə', 'Onlayn açılış'],
    rating: 4.8,
    bestFor: 'Yüksək gəlirlilik'
  },
  {
    id: 'pasha-deposit',
    bank: 'Pasha Bank',
    logo: '🏛️',
    type: 'deposit',
    interestRate: 9.0,
    minAmount: 500,
    maxAmount: 5000000,
    term: '6-60 ay',
    features: ['Premium xidmət', 'VIP müştərilərə +0.5%', 'Əlavə kapitalizasiya', 'Şəxsi menecer'],
    rating: 4.9,
    bestFor: 'Böyük depozitlər'
  },
  {
    id: 'yapi-kredi-deposit',
    bank: 'Yapı Kredi Bank',
    logo: '🏢',
    type: 'deposit',
    interestRate: 8.5,
    minAmount: 50,
    maxAmount: 500000,
    term: '1-24 ay',
    features: ['Aşağı minimal məbləğ', 'Mobil idarəetmə', 'İstənilən vaxt artırma', 'SMS bildirişlər'],
    rating: 4.6,
    bestFor: 'Başlanğıc səviyyə'
  },
  {
    id: 'accessbank-deposit',
    bank: 'AccessBank',
    logo: '💼',
    type: 'deposit',
    interestRate: 8.8,
    minAmount: 200,
    maxAmount: 2000000,
    term: '3-48 ay',
    features: ['Çevik şərtlər', 'Vaxtından əvvəl çıxarma', 'Etibarlı bank', 'Beynəlxalq standartlar'],
    rating: 4.7,
    bestFor: 'Çeviklik və etibarlılıq'
  },
  {
    id: 'rabitabank-deposit',
    bank: 'Rabitabank',
    logo: '🏪',
    type: 'deposit',
    interestRate: 8.2,
    minAmount: 100,
    maxAmount: 1000000,
    term: '1-36 ay',
    features: ['Gündəlik faiz', 'Bonuslar', 'Kart ilə açılış', 'Tez prosessinq'],
    rating: 4.5,
    bestFor: 'Sürətli açılış'
  },
  {
    id: 'uni-deposit',
    bank: 'Unibank',
    logo: '🏛️',
    type: 'deposit',
    interestRate: 9.2,
    minAmount: 300,
    maxAmount: 3000000,
    term: '6-60 ay',
    features: ['Rəqabətli faiz', 'İllik kapitalizasiya', 'Pulsuz köçürmə', 'Sabit şərtlər'],
    rating: 4.7,
    bestFor: 'Uzunmüddətli yığım'
  },
  {
    id: 'expressbank-deposit',
    bank: 'Express Bank',
    logo: '⚡',
    type: 'deposit',
    interestRate: 8.0,
    minAmount: 50,
    maxAmount: 500000,
    term: '1-12 ay',
    features: ['Sürətli xidmət', 'Minimal rəsmiləşdirmə', 'Onlayn açılış', '24/7 əlçatanlıq'],
    rating: 4.4,
    bestFor: 'Qısamüddətli depozit'
  }
];

export function BankAnalyzer() {
  const { t, formatCurrency, language } = useApp();
  const [searchType, setSearchType] = useState<'loan' | 'deposit' | 'all'>('all');
  const [minAmount, setMinAmount] = useState('');
  const [results, setResults] = useState<BankOffer[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [bestDeal, setBestDeal] = useState<BankOffer | null>(null);

  const translations = {
    title: {
      en: 'AI Bank Analyzer',
      ru: 'AI Анализатор Банков',
      az: 'AI Bank Analizçisi'
    },
    subtitle: {
      en: 'Find the best banking offers in Azerbaijan',
      ru: 'Найдите лучшие банковские предложения в Азербайджане',
      az: 'Azərbaycanda ən yaxşı bank təkliflərini tapın'
    },
    searchType: {
      en: 'What are you looking for?',
      ru: 'Что вы ищете?',
      az: 'Nə axtarırsınız?'
    },
    all: {
      en: 'All Offers',
      ru: 'Все предложения',
      az: 'Bütün təkliflər'
    },
    loan: {
      en: 'Loans',
      ru: 'Кредиты',
      az: 'Kreditlər'
    },
    deposit: {
      en: 'Deposits',
      ru: 'Депозиты',
      az: 'Depozitlər'
    },
    amount: {
      en: 'Amount (₼)',
      ru: 'Сумма (₼)',
      az: 'Məbləğ (₼)'
    },
    analyze: {
      en: 'Analyze Offers',
      ru: 'Анализировать предложения',
      az: 'Təklifləri təhlil et'
    },
    analyzing: {
      en: 'Analyzing best offers...',
      ru: 'Анализируем лучшие предложения...',
      az: 'Ən yaxşı təkliflər təhlil edilir...'
    },
    bestOffer: {
      en: '🏆 Best Offer',
      ru: '🏆 Лучшее предложение',
      az: '🏆 Ən yaxşı təklif'
    },
    interestRate: {
      en: 'Interest Rate',
      ru: 'Процентная ставка',
      az: 'Faiz dərəcəsi'
    },
    term: {
      en: 'Term',
      ru: 'Срок',
      az: 'Müddət'
    },
    features: {
      en: 'Features',
      ru: 'Преимущества',
      az: 'Xüsusiyyətlər'
    },
    bestFor: {
      en: 'Best for',
      ru: 'Подходит для',
      az: 'Uyğundur'
    },
    rating: {
      en: 'Rating',
      ru: 'Рейтинг',
      az: 'Reytinq'
    },
    range: {
      en: 'Amount Range',
      ru: 'Диапазон суммы',
      az: 'Məbləğ diapazonu'
    },
    otherOffers: {
      en: 'Other Competitive Offers',
      ru: 'Другие выгодные предложения',
      az: 'Digər rəqabətli təkliflər'
    },
    noResults: {
      en: 'No offers found. Try adjusting your search criteria.',
      ru: 'Предложения не найдены. Попробуйте изменить критерии поиска.',
      az: 'Təklif tapılmadı. Axtarış meyarlarını dəyişdirin.'
    }
  };

  const t2 = (key: keyof typeof translations) => translations[key][language];

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const amount = parseFloat(minAmount) || 0;
    
    // Filter offers based on criteria
    let filtered = azerbaijanBanks.filter(offer => {
      // Filter by type
      if (searchType !== 'all' && offer.type !== searchType) return false;
      
      // Filter by amount
      if (amount > 0) {
        if (amount < offer.minAmount || amount > offer.maxAmount) return false;
      }
      
      return true;
    });
    
    // Sort by best rate (lowest for loans, highest for deposits)
    filtered.sort((a, b) => {
      if (a.type === 'loan') {
        // For loans, lower rate is better
        return a.interestRate - b.interestRate;
      } else {
        // For deposits, higher rate is better
        return b.interestRate - a.interestRate;
      }
    });
    
    // Also sort by rating as secondary factor
    filtered.sort((a, b) => {
      const rateDiff = a.type === 'loan' 
        ? a.interestRate - b.interestRate 
        : b.interestRate - a.interestRate;
      
      if (Math.abs(rateDiff) < 0.5) {
        return b.rating - a.rating;
      }
      return 0;
    });
    
    setBestDeal(filtered[0] || null);
    setResults(filtered.slice(1, 6)); // Show top 5 other offers
    setIsAnalyzing(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="flex items-center justify-center mb-4">
          <Sparkles className="h-8 w-8 mr-3 text-purple-600" />
          <h1 className="text-3xl">{t2('title')}</h1>
        </div>
        <p className="text-gray-600 dark:text-gray-400">
          {t2('subtitle')}
        </p>
      </motion.div>

      {/* Search Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6"
      >
        <div className="space-y-4">
          {/* Type Selection */}
          <div>
            <label className="block mb-2">{t2('searchType')}</label>
            <div className="grid grid-cols-3 gap-3">
              {(['all', 'loan', 'deposit'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setSearchType(type)}
                  className={`py-3 px-4 rounded-xl transition-all ${
                    searchType === type
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {type === 'all' ? t2('all') : type === 'loan' ? t2('loan') : t2('deposit')}
                </button>
              ))}
            </div>
          </div>

          {/* Amount Input */}
          <div>
            <label className="block mb-2">{t2('amount')}</label>
            <input
              type="number"
              value={minAmount}
              onChange={(e) => setMinAmount(e.target.value)}
              placeholder="5000"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Analyze Button */}
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 rounded-xl hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center"
          >
            {isAnalyzing ? (
              <>
                <Loader className="h-5 w-5 mr-2 animate-spin" />
                {t2('analyzing')}
              </>
            ) : (
              <>
                <Search className="h-5 w-5 mr-2" />
                {t2('analyze')}
              </>
            )}
          </button>
        </div>
      </motion.div>

      {/* Results */}
      <AnimatePresence>
        {bestDeal && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="space-y-6"
          >
            {/* Best Offer */}
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 rounded-2xl shadow-2xl p-6 border-2 border-amber-400">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl flex items-center">
                  {t2('bestOffer')}
                </h3>
                <div className="flex items-center bg-amber-400 text-black px-3 py-1 rounded-full">
                  ⭐ {bestDeal.rating}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center mb-3">
                    <span className="text-4xl mr-3">{bestDeal.logo}</span>
                    <div>
                      <h4 className="text-xl">{bestDeal.bank}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{bestDeal.bestFor}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between py-2 border-b border-amber-300 dark:border-amber-700">
                      <span className="flex items-center">
                        <Percent className="h-4 w-4 mr-2" />
                        {t2('interestRate')}
                      </span>
                      <span className="text-xl text-purple-600 dark:text-purple-400">
                        {bestDeal.interestRate}%
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-2 border-b border-amber-300 dark:border-amber-700">
                      <span className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2" />
                        {t2('term')}
                      </span>
                      <span>{bestDeal.term}</span>
                    </div>

                    <div className="flex items-center justify-between py-2">
                      <span className="flex items-center">
                        <TrendingUp className="h-4 w-4 mr-2" />
                        {t2('range')}
                      </span>
                      <span className="text-sm">
                        {bestDeal.minAmount} - {bestDeal.maxAmount} ₼
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h5 className="mb-3 flex items-center">
                    <CheckCircle2 className="h-5 w-5 mr-2 text-green-600" />
                    {t2('features')}
                  </h5>
                  <div className="space-y-2">
                    {bestDeal.features.map((feature, index) => (
                      <div key={index} className="flex items-start">
                        <span className="text-green-600 mr-2">✓</span>
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Other Offers */}
            {results.length > 0 && (
              <div>
                <h3 className="text-xl mb-4">{t2('otherOffers')}</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {results.map((offer) => (
                    <motion.div
                      key={offer.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-5 hover:shadow-xl transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center">
                          <span className="text-3xl mr-3">{offer.logo}</span>
                          <div>
                            <h4>{offer.bank}</h4>
                            <p className="text-xs text-gray-500">{offer.bestFor}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`text-xl ${offer.type === 'loan' ? 'text-red-600' : 'text-green-600'}`}>
                            {offer.interestRate}%
                          </div>
                          <div className="text-xs text-gray-500">⭐ {offer.rating}</div>
                        </div>
                      </div>

                      <div className="space-y-1 text-sm">
                        {offer.features.slice(0, 3).map((feature, index) => (
                          <div key={index} className="flex items-center text-gray-600 dark:text-gray-400">
                            <span className="text-purple-600 mr-2">•</span>
                            {feature}
                          </div>
                        ))}
                      </div>

                      <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700 text-xs text-gray-500">
                        {offer.minAmount} - {offer.maxAmount} ₼ • {offer.term}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {!bestDeal && !isAnalyzing && results.length === 0 && minAmount && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 text-gray-500"
          >
            <AlertCircle className="h-12 w-12 mx-auto mb-3 text-gray-400" />
            <p>{t2('noResults')}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
