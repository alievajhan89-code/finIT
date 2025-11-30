import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { TrendingUp, Home, CreditCard, PiggyBank, Calculator as CalcIcon, Info } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

interface InvestmentBreakdown {
  totalValue: number;
  totalContributions: number;
  totalInterest: number;
  yearByYear: Array<{
    year: number;
    balance: number;
    contributions: number;
    interest: number;
  }>;
}

interface LoanBreakdown {
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
  monthByMonth: Array<{
    month: number;
    payment: number;
    principal: number;
    interest: number;
    balance: number;
  }>;
}

export function Calculators() {
  const { t, formatCurrency } = useApp();
  
  // Investment Calculator State
  const [invInitial, setInvInitial] = useState('10000');
  const [invMonthly, setInvMonthly] = useState('500');
  const [invRate, setInvRate] = useState('8');
  const [invYears, setInvYears] = useState('20');
  const [invResult, setInvResult] = useState<InvestmentBreakdown | null>(null);

  // Loan Calculator State
  const [loanAmount, setLoanAmount] = useState('200000');
  const [loanRate, setLoanRate] = useState('6');
  const [loanYears, setLoanYears] = useState('30');
  const [loanResult, setLoanResult] = useState<LoanBreakdown | null>(null);

  // Credit Calculator State
  const [creditBalance, setCreditBalance] = useState('5000');
  const [creditRate, setCreditRate] = useState('18');
  const [creditPayment, setCreditPayment] = useState('200');
  const [creditResult, setCreditResult] = useState<{ months: number; totalPaid: number; interest: number } | null>(null);

  // Deposit Calculator State
  const [depositInitial, setDepositInitial] = useState('5000');
  const [depositRate, setDepositRate] = useState('4');
  const [depositYears, setDepositYears] = useState('5');
  const [depositResult, setDepositResult] = useState<{ finalAmount: number; interest: number; yearByYear: Array<{ year: number; balance: number; interest: number }> } | null>(null);

  const calculateInvestment = () => {
    const initial = parseFloat(invInitial);
    const monthly = parseFloat(invMonthly);
    const annualRate = parseFloat(invRate) / 100;
    const years = parseFloat(invYears);
    const months = years * 12;
    const monthlyRate = annualRate / 12;

    let balance = initial;
    let totalContributions = initial;
    const yearByYear: InvestmentBreakdown['yearByYear'] = [];

    for (let year = 1; year <= years; year++) {
      let yearStartBalance = balance;
      let yearContributions = 0;
      
      for (let month = 1; month <= 12; month++) {
        balance = balance * (1 + monthlyRate) + monthly;
        yearContributions += monthly;
      }
      
      totalContributions += yearContributions;
      const yearInterest = balance - yearStartBalance - yearContributions;
      
      yearByYear.push({
        year,
        balance,
        contributions: yearContributions,
        interest: yearInterest
      });
    }

    const totalInterest = balance - totalContributions;

    setInvResult({
      totalValue: balance,
      totalContributions,
      totalInterest,
      yearByYear
    });
  };

  const calculateLoan = () => {
    const principal = parseFloat(loanAmount);
    const annualRate = parseFloat(loanRate) / 100;
    const years = parseFloat(loanYears);
    const months = years * 12;
    const monthlyRate = annualRate / 12;

    const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, months)) / 
                          (Math.pow(1 + monthlyRate, months) - 1);

    let balance = principal;
    const monthByMonth: LoanBreakdown['monthByMonth'] = [];

    for (let month = 1; month <= Math.min(months, 360); month++) {
      const interestPayment = balance * monthlyRate;
      const principalPayment = monthlyPayment - interestPayment;
      balance -= principalPayment;

      if (month <= 12 || month % 12 === 0) {
        monthByMonth.push({
          month,
          payment: monthlyPayment,
          principal: principalPayment,
          interest: interestPayment,
          balance: Math.max(0, balance)
        });
      }
    }

    const totalPayment = monthlyPayment * months;
    const totalInterest = totalPayment - principal;

    setLoanResult({
      monthlyPayment,
      totalPayment,
      totalInterest,
      monthByMonth
    });
  };

  const calculateCredit = () => {
    const balance = parseFloat(creditBalance);
    const annualRate = parseFloat(creditRate) / 100;
    const payment = parseFloat(creditPayment);
    const monthlyRate = annualRate / 12;

    let remainingBalance = balance;
    let months = 0;
    let totalPaid = 0;

    while (remainingBalance > 0 && months < 600) {
      const interest = remainingBalance * monthlyRate;
      const principal = payment - interest;
      
      if (principal <= 0) {
        break;
      }
      
      remainingBalance -= principal;
      totalPaid += payment;
      months++;
    }

    const totalInterest = totalPaid - balance;

    setCreditResult({
      months,
      totalPaid,
      interest: totalInterest
    });
  };

  const calculateDeposit = () => {
    const initial = parseFloat(depositInitial);
    const annualRate = parseFloat(depositRate) / 100;
    const years = parseFloat(depositYears);

    let balance = initial;
    const yearByYear: Array<{ year: number; balance: number; interest: number }> = [];

    for (let year = 1; year <= years; year++) {
      const yearInterest = balance * annualRate;
      balance += yearInterest;
      
      yearByYear.push({
        year,
        balance,
        interest: yearInterest
      });
    }

    const totalInterest = balance - initial;

    setDepositResult({
      finalAmount: balance,
      interest: totalInterest,
      yearByYear
    });
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2>{t('calc.title')}</h2>
        <p className="text-gray-600 dark:text-gray-400">{t('calc.subtitle')}</p>
      </motion.div>

      <Tabs defaultValue="investment" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
          <TabsTrigger value="investment">
            <TrendingUp className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">{t('calc.investment')}</span>
            <span className="sm:hidden">Инвестиции</span>
          </TabsTrigger>
          <TabsTrigger value="loan">
            <Home className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">{t('calc.loan')}</span>
            <span className="sm:hidden">Кредит</span>
          </TabsTrigger>
          <TabsTrigger value="credit">
            <CreditCard className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">{t('calc.credit')}</span>
            <span className="sm:hidden">Кредитка</span>
          </TabsTrigger>
          <TabsTrigger value="deposit">
            <PiggyBank className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">{t('calc.deposit')}</span>
            <span className="sm:hidden">Депозит</span>
          </TabsTrigger>
        </TabsList>

        {/* Investment Calculator */}
        <TabsContent value="investment" className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  {t('calc.investment')}
                </CardTitle>
                <CardDescription>
                  Рассчитайте будущую стоимость ваших инвестиций с учетом сложного процента
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="inv-initial">{t('calc.initialAmount')}</Label>
                    <Input
                      id="inv-initial"
                      type="number"
                      value={invInitial}
                      onChange={(e) => setInvInitial(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="inv-monthly">{t('calc.monthlyContribution')}</Label>
                    <Input
                      id="inv-monthly"
                      type="number"
                      value={invMonthly}
                      onChange={(e) => setInvMonthly(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="inv-rate">{t('calc.interestRate')} (%)</Label>
                    <Input
                      id="inv-rate"
                      type="number"
                      value={invRate}
                      onChange={(e) => setInvRate(e.target.value)}
                      step="0.1"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="inv-years">{t('calc.years')}</Label>
                    <Input
                      id="inv-years"
                      type="number"
                      value={invYears}
                      onChange={(e) => setInvYears(e.target.value)}
                    />
                  </div>
                </div>

                <Button onClick={calculateInvestment} className="w-full" size="lg">
                  <CalcIcon className="h-4 w-4 mr-2" />
                  {t('calc.calculate')}
                </Button>

                {invResult && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-4 mt-6"
                  >
                    <div className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg border-2 border-green-200 dark:border-green-800">
                      <div className="text-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Итоговая стоимость через {invYears} лет</p>
                        <p className="text-4xl text-green-600 dark:text-green-400 mb-4">
                          {formatCurrency(invResult.totalValue)}
                        </p>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-gray-600 dark:text-gray-400">Ваши взносы</p>
                            <p className="text-xl text-blue-600 dark:text-blue-400">{formatCurrency(invResult.totalContributions)}</p>
                          </div>
                          <div>
                            <p className="text-gray-600 dark:text-gray-400">Доход от инвестиций</p>
                            <p className="text-xl text-green-600 dark:text-green-400">{formatCurrency(invResult.totalInterest)}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">📊 Детальный разбор по годам</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3 max-h-96 overflow-y-auto">
                          {invResult.yearByYear.map((yearData) => (
                            <motion.div
                              key={yearData.year}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: yearData.year * 0.05 }}
                              className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                            >
                              <div className="flex justify-between items-center mb-2">
                                <span className="font-medium">Год {yearData.year}</span>
                                <span className="text-lg text-green-600 dark:text-green-400">{formatCurrency(yearData.balance)}</span>
                              </div>
                              <div className="grid grid-cols-2 gap-2 text-sm">
                                <div className="text-gray-600 dark:text-gray-400">
                                  💰 Взносы: {formatCurrency(yearData.contributions)}
                                </div>
                                <div className="text-gray-600 dark:text-gray-400">
                                  📈 Доход: {formatCurrency(yearData.interest)}
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
                      <CardContent className="pt-6">
                        <div className="flex items-start space-x-3">
                          <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                          <div className="text-sm text-gray-700 dark:text-gray-300">
                            <p className="font-medium mb-2">Как работает расчет:</p>
                            <ul className="space-y-1 list-disc list-inside">
                              <li>Используется формула сложного процента с ежемесячной капитализацией</li>
                              <li>Ежемесячные взносы добавляются в конце каждого месяца</li>
                              <li>Процент начисляется на всю сумму включая предыдущие доходы</li>
                              <li>ROI (возврат инвестиций): {((invResult.totalInterest / invResult.totalContributions) * 100).toFixed(2)}%</li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Loan Calculator */}
        <TabsContent value="loan" className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Home className="h-5 w-5 mr-2" />
                  {t('calc.loan')}
                </CardTitle>
                <CardDescription>
                  Рассчитайте ежемесячный платеж и общую стоимость кредита
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="loan-amount">{t('calc.loanAmount')}</Label>
                    <Input
                      id="loan-amount"
                      type="number"
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="loan-rate">{t('calc.interestRate')} (%)</Label>
                    <Input
                      id="loan-rate"
                      type="number"
                      value={loanRate}
                      onChange={(e) => setLoanRate(e.target.value)}
                      step="0.1"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="loan-years">{t('calc.years')}</Label>
                    <Input
                      id="loan-years"
                      type="number"
                      value={loanYears}
                      onChange={(e) => setLoanYears(e.target.value)}
                    />
                  </div>
                </div>

                <Button onClick={calculateLoan} className="w-full" size="lg">
                  <CalcIcon className="h-4 w-4 mr-2" />
                  {t('calc.calculate')}
                </Button>

                {loanResult && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-4 mt-6"
                  >
                    <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg border-2 border-blue-200 dark:border-blue-800">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Ежемесячный платеж</p>
                          <p className="text-3xl text-blue-600 dark:text-blue-400">{formatCurrency(loanResult.monthlyPayment)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Общая выплата</p>
                          <p className="text-3xl text-purple-600 dark:text-purple-400">{formatCurrency(loanResult.totalPayment)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Переплата</p>
                          <p className="text-3xl text-red-600 dark:text-red-400">{formatCurrency(loanResult.totalInterest)}</p>
                        </div>
                      </div>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">📊 График погашения кредита</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3 max-h-96 overflow-y-auto">
                          {loanResult.monthByMonth.map((monthData) => (
                            <motion.div
                              key={monthData.month}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: monthData.month * 0.02 }}
                              className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                            >
                              <div className="flex justify-between items-center mb-2">
                                <span className="font-medium">Месяц {monthData.month}</span>
                                <span className="text-sm text-gray-600 dark:text-gray-400">Остаток: {formatCurrency(monthData.balance)}</span>
                              </div>
                              <div className="grid grid-cols-3 gap-2 text-sm">
                                <div className="text-gray-600 dark:text-gray-400">
                                  💵 Платеж: {formatCurrency(monthData.payment)}
                                </div>
                                <div className="text-gray-600 dark:text-gray-400">
                                  🏦 Основной долг: {formatCurrency(monthData.principal)}
                                </div>
                                <div className="text-gray-600 dark:text-gray-400">
                                  📊 Проценты: {formatCurrency(monthData.interest)}
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800">
                      <CardContent className="pt-6">
                        <div className="flex items-start space-x-3">
                          <Info className="h-5 w-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                          <div className="text-sm text-gray-700 dark:text-gray-300">
                            <p className="font-medium mb-2">Как работает расчет:</p>
                            <ul className="space-y-1 list-disc list-inside">
                              <li>Используется аннуитетная формула расчета платежей</li>
                              <li>Платеж одинаковый каждый месяц</li>
                              <li>В начале больше идет на проценты, в конце - на основной долг</li>
                              <li>Переплата составляет {((loanResult.totalInterest / parseFloat(loanAmount)) * 100).toFixed(2)}% от суммы кредита</li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Credit Calculator */}
        <TabsContent value="credit" className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="h-5 w-5 mr-2" />
                  {t('calc.credit')}
                </CardTitle>
                <CardDescription>
                  Рассчитайте срок погашения кредитной карты
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="credit-balance">Баланс кредитки</Label>
                    <Input
                      id="credit-balance"
                      type="number"
                      value={creditBalance}
                      onChange={(e) => setCreditBalance(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="credit-rate">Годовая ставка (%)</Label>
                    <Input
                      id="credit-rate"
                      type="number"
                      value={creditRate}
                      onChange={(e) => setCreditRate(e.target.value)}
                      step="0.1"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="credit-payment">Ежемесячный платеж</Label>
                    <Input
                      id="credit-payment"
                      type="number"
                      value={creditPayment}
                      onChange={(e) => setCreditPayment(e.target.value)}
                    />
                  </div>
                </div>

                <Button onClick={calculateCredit} className="w-full" size="lg">
                  <CalcIcon className="h-4 w-4 mr-2" />
                  {t('calc.calculate')}
                </Button>

                {creditResult && creditResult.months > 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-6"
                  >
                    <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg border-2 border-purple-200 dark:border-purple-800">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Срок погашения</p>
                          <p className="text-3xl text-purple-600 dark:text-purple-400">{creditResult.months} мес.</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            ({(creditResult.months / 12).toFixed(1)} лет)
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Общая выплата</p>
                          <p className="text-3xl text-blue-600 dark:text-blue-400">{formatCurrency(creditResult.totalPaid)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Переплата</p>
                          <p className="text-3xl text-red-600 dark:text-red-400">{formatCurrency(creditResult.interest)}</p>
                        </div>
                      </div>
                    </div>

                    <Card className="mt-4 bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800">
                      <CardContent className="pt-6">
                        <div className="flex items-start space-x-3">
                          <Info className="h-5 w-5 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
                          <div className="text-sm text-gray-700 dark:text-gray-300">
                            <p className="font-medium mb-2">Совет:</p>
                            <p>Чем больше ваш ежемесячный платеж, тем быстрее вы погасите долг и меньше переплатите. Увеличение платежа на {formatCurrency(100)} сократит срок погашения!</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}

                {creditResult && creditResult.months === 0 && (
                  <div className="p-4 bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 rounded-lg text-center">
                    <p className="text-red-600 dark:text-red-400">
                      ⚠️ Платеж слишком мал! Увеличьте ежемесячный платеж, чтобы покрывать начисляемые проценты.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Deposit Calculator */}
        <TabsContent value="deposit" className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <PiggyBank className="h-5 w-5 mr-2" />
                  {t('calc.deposit')}
                </CardTitle>
                <CardDescription>
                  Рассчитайте доход от депозита с капитализацией процентов
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="deposit-initial">Сумма депозита</Label>
                    <Input
                      id="deposit-initial"
                      type="number"
                      value={depositInitial}
                      onChange={(e) => setDepositInitial(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="deposit-rate">Годовая ставка (%)</Label>
                    <Input
                      id="deposit-rate"
                      type="number"
                      value={depositRate}
                      onChange={(e) => setDepositRate(e.target.value)}
                      step="0.1"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="deposit-years">Срок (лет)</Label>
                    <Input
                      id="deposit-years"
                      type="number"
                      value={depositYears}
                      onChange={(e) => setDepositYears(e.target.value)}
                    />
                  </div>
                </div>

                <Button onClick={calculateDeposit} className="w-full" size="lg">
                  <CalcIcon className="h-4 w-4 mr-2" />
                  {t('calc.calculate')}
                </Button>

                {depositResult && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-4 mt-6"
                  >
                    <div className="p-6 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-lg border-2 border-emerald-200 dark:border-emerald-800">
                      <div className="text-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Итоговая сумма через {depositYears} лет</p>
                        <p className="text-4xl text-emerald-600 dark:text-emerald-400 mb-4">
                          {formatCurrency(depositResult.finalAmount)}
                        </p>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-gray-600 dark:text-gray-400">Начальный вклад</p>
                            <p className="text-xl text-blue-600 dark:text-blue-400">{formatCurrency(parseFloat(depositInitial))}</p>
                          </div>
                          <div>
                            <p className="text-gray-600 dark:text-gray-400">Доход от процентов</p>
                            <p className="text-xl text-green-600 dark:text-green-400">{formatCurrency(depositResult.interest)}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">📊 Рост депозита по годам</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {depositResult.yearByYear.map((yearData) => (
                            <motion.div
                              key={yearData.year}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: yearData.year * 0.1 }}
                              className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                            >
                              <div className="flex justify-between items-center mb-2">
                                <span className="font-medium">Год {yearData.year}</span>
                                <span className="text-lg text-emerald-600 dark:text-emerald-400">{formatCurrency(yearData.balance)}</span>
                              </div>
                              <div className="text-sm text-gray-600 dark:text-gray-400">
                                💰 Начислено процентов: {formatCurrency(yearData.interest)}
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                      <CardContent className="pt-6">
                        <div className="flex items-start space-x-3">
                          <Info className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                          <div className="text-sm text-gray-700 dark:text-gray-300">
                            <p className="font-medium mb-2">Как работает расчет:</p>
                            <ul className="space-y-1 list-disc list-inside">
                              <li>Используется формула сложного процента с годовой капитализацией</li>
                              <li>Проценты начисляются на всю сумму включая ранее начисленные проценты</li>
                              <li>Эффективная доходность: {((depositResult.interest / parseFloat(depositInitial)) * 100).toFixed(2)}%</li>
                              <li>Среднегодовой доход: {formatCurrency(depositResult.interest / parseFloat(depositYears))}</li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
