import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { AlertTriangle, Coffee, ShoppingBag, Film, DollarSign, Bike, Plane, Laptop } from 'lucide-react';
import { projectId } from '../utils/supabase/info';
import { useApp } from '../contexts/AppContext';

interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description: string;
  date: string;
}

interface Insight {
  category: string;
  monthlySpend: number;
  suggestion: string;
  couldAfford: { item: string; days: number }[];
  icon: any;
}

interface SpendingInsightsProps {
  accessToken: string;
}

const UNNECESSARY_CATEGORIES = [
  'Entertainment',
  'Dining out',
  'Shopping',
  'Subscriptions',
  'Other Expense'
];

const GOALS_ITEMS = [
  { item: 'Coffee machine', price: 200, icon: Coffee },
  { item: 'New bicycle', price: 500, icon: Bike },
  { item: 'Weekend trip', price: 800, icon: Plane },
  { item: 'New laptop', price: 1200, icon: Laptop },
  { item: 'Designer bag', price: 1500, icon: ShoppingBag },
];

export function SpendingInsights({ accessToken }: SpendingInsightsProps) {
  const { t, formatCurrency } = useApp();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [insights, setInsights] = useState<Insight[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-f394e66d/transactions`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );
      const data = await response.json();
      const trans = data.transactions || [];
      setTransactions(trans);
      analyzeSpending(trans);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const analyzeSpending = (trans: Transaction[]) => {
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Filter last 30 days expenses
    const recentExpenses = trans.filter(t => 
      t.type === 'expense' && 
      new Date(t.date) >= thirtyDaysAgo
    );

    // Group by category
    const categorySpending: { [key: string]: number } = {};
    recentExpenses.forEach(t => {
      if (!categorySpending[t.category]) {
        categorySpending[t.category] = 0;
      }
      categorySpending[t.category] += t.amount;
    });

    // Analyze unnecessary spending
    const newInsights: Insight[] = [];
    UNNECESSARY_CATEGORIES.forEach(category => {
      const spending = categorySpending[category] || 0;
      if (spending > 50) { // Significant spending threshold
        const dailyAverage = spending / 30;
        const couldAfford = GOALS_ITEMS.map(goal => ({
          ...goal,
          days: Math.ceil(goal.price / dailyAverage)
        })).filter(g => g.days <= 180); // Only show items achievable within 6 months

        let icon;
        switch(category) {
          case 'Entertainment': icon = Film; break;
          case 'Dining out': icon = Coffee; break;
          case 'Shopping': icon = ShoppingBag; break;
          default: icon = DollarSign;
        }

        newInsights.push({
          category,
          monthlySpend: spending,
          suggestion: `You spend ${formatCurrency(spending)} on ${category} per month. Consider reducing by 50% to save ${formatCurrency(spending * 0.5)}/month.`,
          couldAfford,
          icon
        });
      }
    });

    // Frequent small purchases
    const coffeeTransactions = recentExpenses.filter(t => 
      t.description.toLowerCase().includes('coffee') || 
      t.description.toLowerCase().includes('cafe') ||
      (t.category === 'Food' && t.amount < 10)
    );

    if (coffeeTransactions.length > 10) {
      const total = coffeeTransactions.reduce((sum, t) => sum + t.amount, 0);
      const dailyAverage = total / 30;
      const couldAfford = GOALS_ITEMS.map(goal => ({
        ...goal,
        days: Math.ceil(goal.price / dailyAverage)
      })).filter(g => g.days <= 180);

      newInsights.push({
        category: 'Daily Coffee/Snacks',
        monthlySpend: total,
        suggestion: `You buy coffee/snacks frequently (${coffeeTransactions.length} times in 30 days). Brewing at home could save ${formatCurrency(total * 0.7)}/month.`,
        couldAfford,
        icon: Coffee
      });
    }

    setInsights(newInsights.sort((a, b) => b.monthlySpend - a.monthlySpend));
  };

  if (isLoading) {
    return <div className="text-center py-8">{t('common.loading')}</div>;
  }

  const totalUnnecessarySpending = insights.reduce((sum, i) => sum + i.monthlySpend, 0);
  const annualSavingsPotential = totalUnnecessarySpending * 12;

  return (
    <div className="space-y-6">
      <div>
        <h2>{t('insights.title')}</h2>
        <p className="text-gray-600">{t('insights.subtitle')}</p>
      </div>

      {insights.length > 0 ? (
        <>
          {/* Summary Card */}
          <Card className="bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-6 w-6 text-orange-600" />
                <CardTitle>{t('insights.unnecessarySpending')}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Monthly unnecessary spending:</p>
                  <p className="text-3xl text-orange-600">{formatCurrency(totalUnnecessarySpending)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Potential annual savings:</p>
                  <p className="text-3xl text-green-600">{formatCurrency(annualSavingsPotential)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Individual Insights */}
          <div className="space-y-4">
            {insights.map((insight, index) => {
              const Icon = insight.icon;
              return (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-orange-100 rounded-lg">
                          <Icon className="h-5 w-5 text-orange-600" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{insight.category}</CardTitle>
                          <CardDescription className="text-orange-600">
                            {formatCurrency(insight.monthlySpend)}/month
                          </CardDescription>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-orange-600 border-orange-600">
                        Reduce spending
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-700">{insight.suggestion}</p>
                    
                    {insight.couldAfford.length > 0 && (
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <p className="text-sm mb-3">{t('insights.whatIf')}</p>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {insight.couldAfford.slice(0, 3).map((goal, i) => {
                            const GoalIcon = goal.icon;
                            return (
                              <div key={i} className="flex items-center space-x-2 text-sm">
                                <GoalIcon className="h-4 w-4 text-blue-600" />
                                <div>
                                  <p>{goal.item}</p>
                                  <p className="text-xs text-gray-600">in {goal.days} days</p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Action Card */}
          <Card className="bg-green-50 border-green-200">
            <CardHeader>
              <CardTitle>Take Action</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p>💡 <strong>Set a budget</strong> for discretionary spending categories</p>
              <p>🎯 <strong>Create a savings goal</strong> for something you really want</p>
              <p>📊 <strong>Track your progress</strong> weekly to stay accountable</p>
              <p>✅ <strong>Use the 24-hour rule</strong> before non-essential purchases</p>
            </CardContent>
          </Card>
        </>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-2">Great job! No major spending issues detected.</p>
            <p className="text-sm text-gray-500">Keep tracking your expenses to maintain good habits.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
