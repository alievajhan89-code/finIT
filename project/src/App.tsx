import { useEffect, useState } from 'react';
import { AuthPage } from './components/AuthPage';
import { Dashboard } from './components/Dashboard';
import { Transactions } from './components/Transactions';
import { Courses } from './components/Courses';
import { CourseViewer } from './components/CourseViewer';
import { Profile } from './components/Profile';
import { Calculators } from './components/Calculators';
import { Goals } from './components/Goals';
import { DealFinder } from './components/DealFinder';
import { SpendingInsights } from './components/SpendingInsights';
import { CurrencyConverter } from './components/CurrencyConverter';
import { BankAnalyzer } from './components/BankAnalyzer';
import { Button } from './components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { 
  LayoutDashboard, 
  CreditCard, 
  BookOpen, 
  User,
  Menu,
  X,
  DollarSign,
  Calculator,
  Target,
  ShoppingBag,
  Lightbulb,
  Globe,
  RefreshCw
} from 'lucide-react';
import { Toaster } from './components/ui/sonner';
import { AppProvider, useApp } from './contexts/AppContext';
import { Feedback } from './components/Feedback';
import { SecurityChecker } from './components/SecurityChecker';
import { ThemeToggle } from './components/ThemeToggle';
import { motion } from 'motion/react';

type View = 'dashboard' | 'transactions' | 'courses' | 'course-viewer' | 'profile' | 'calculators' | 'goals' | 'deals' | 'insights' | 'feedback' | 'security' | 'converter' | 'bank-analyzer';

function AppContent() {
  const { language, currency, setLanguage, setCurrency, t } = useApp();
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userName, setUserName] = useState('Student');

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = () => {
    // Проверяем локальное хранилище
    const currentUser = localStorage.getItem('finit_current_user');
    if (currentUser) {
      try {
        const user = JSON.parse(currentUser);
        setAccessToken(user.token);
        setUserName(user.name || 'Student');
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('finit_current_user');
      }
    }
  };

  const handleAuthSuccess = (token: string) => {
    setAccessToken(token);
    setCurrentView('dashboard');
    
    // Получаем имя пользователя из localStorage
    const currentUser = localStorage.getItem('finit_current_user');
    if (currentUser) {
      try {
        const user = JSON.parse(currentUser);
        setUserName(user.name || 'Student');
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
  };

  const handleLogout = () => {
    setAccessToken(null);
    setCurrentView('dashboard');
    localStorage.removeItem('finit_current_user');
  };

  const handleNavigate = (view: View) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
  };

  const handleSelectCourse = (courseId: string) => {
    setSelectedCourseId(courseId);
    setCurrentView('course-viewer');
  };

  const handleBackFromCourse = () => {
    setSelectedCourseId(null);
    setCurrentView('courses');
  };

  if (!accessToken) {
    return <AuthPage onAuthSuccess={handleAuthSuccess} />;
  }

  const navItems = [
    { view: 'dashboard' as View, label: t('nav.dashboard'), icon: LayoutDashboard },
    { view: 'transactions' as View, label: t('nav.transactions'), icon: CreditCard },
    { view: 'courses' as View, label: t('nav.courses'), icon: BookOpen },
    { view: 'calculators' as View, label: t('nav.calculators'), icon: Calculator },
    { view: 'goals' as View, label: t('nav.goals'), icon: Target },
    { view: 'converter' as View, label: t('nav.converter'), icon: RefreshCw },
    { view: 'deals' as View, label: t('nav.deals'), icon: ShoppingBag },
    { view: 'bank-analyzer' as View, label: t('nav.bankAnalyzer'), icon: DollarSign },
    { view: 'insights' as View, label: t('nav.insights'), icon: Lightbulb },
    { view: 'security' as View, label: t('nav.security'), icon: Menu },
    { view: 'feedback' as View, label: t('nav.feedback'), icon: Menu },
    { view: 'profile' as View, label: t('nav.profile'), icon: User },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Toaster />
      
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 sticky top-0 z-50 transition-colors">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl">FinIT</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-1">
              {navItems.slice(0, 4).map(item => {
                const Icon = item.icon;
                return (
                  <Button
                    key={item.view}
                    variant={currentView === item.view ? 'default' : 'ghost'}
                    onClick={() => handleNavigate(item.view)}
                    size="sm"
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {item.label}
                  </Button>
                );
              })}
            </nav>

            {/* Language Selector & Theme Toggle */}
            <div className="hidden md:flex items-center space-x-3">
              <ThemeToggle />
              
              <Select value={language} onValueChange={(val: 'en' | 'ru' | 'az') => setLanguage(val)}>
                <SelectTrigger className="w-32">
                  <Globe className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="az">🇦🇿 Azərbaycan</SelectItem>
                  <SelectItem value="en">🇬🇧 English</SelectItem>
                  <SelectItem value="ru">🇷🇺 Русский</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <nav className="lg:hidden mt-4 space-y-2">
              {navItems.map(item => {
                const Icon = item.icon;
                return (
                  <Button
                    key={item.view}
                    variant={currentView === item.view ? 'default' : 'ghost'}
                    className="w-full justify-start"
                    onClick={() => handleNavigate(item.view)}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {item.label}
                  </Button>
                );
              })}
              <div className="pt-2 space-y-2">
                <Select value={language} onValueChange={(val: 'en' | 'ru' | 'az') => setLanguage(val)}>
                  <SelectTrigger>
                    <Globe className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="az">🇦🇿 Azərbaycan</SelectItem>
                    <SelectItem value="en">🇬🇧 English</SelectItem>
                    <SelectItem value="ru">🇷🇺 Русский</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </nav>
          )}
        </div>

        {/* Secondary Nav for more items */}
        <div className="hidden lg:block border-t bg-gray-50">
          <div className="container mx-auto px-4 py-2">
            <div className="flex items-center space-x-1">
              {navItems.slice(4).map(item => {
                const Icon = item.icon;
                return (
                  <Button
                    key={item.view}
                    variant={currentView === item.view ? 'default' : 'ghost'}
                    onClick={() => handleNavigate(item.view)}
                    size="sm"
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {item.label}
                  </Button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <motion.div
          key={currentView}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {currentView === 'dashboard' && (
            <Dashboard accessToken={accessToken} onNavigate={handleNavigate} />
          )}
          {currentView === 'transactions' && (
            <Transactions accessToken={accessToken} />
          )}
          {currentView === 'courses' && (
            <Courses accessToken={accessToken} onSelectCourse={handleSelectCourse} />
          )}
          {currentView === 'course-viewer' && selectedCourseId && (
            <CourseViewer 
              courseId={selectedCourseId} 
              accessToken={accessToken}
              onBack={handleBackFromCourse}
              userName={userName}
            />
          )}
          {currentView === 'calculators' && (
            <Calculators />
          )}
          {currentView === 'goals' && (
            <Goals accessToken={accessToken} />
          )}
          {currentView === 'deals' && (
            <DealFinder />
          )}
          {currentView === 'bank-analyzer' && (
            <BankAnalyzer />
          )}
          {currentView === 'insights' && (
            <SpendingInsights accessToken={accessToken} />
          )}
          {currentView === 'feedback' && (
            <Feedback />
          )}
          {currentView === 'security' && (
            <SecurityChecker />
          )}
          {currentView === 'converter' && (
            <CurrencyConverter />
          )}
          {currentView === 'profile' && (
            <Profile accessToken={accessToken} onLogout={handleLogout} />
          )}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-indigo-900 to-purple-900 text-white mt-16">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg mb-4 flex items-center">
                <DollarSign className="h-5 w-5 mr-2" />
                FinIT
              </h3>
              <p className="text-sm text-indigo-200">
                {t('footer.description')}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h3 className="text-lg mb-4">{t('footer.contact')}</h3>
              <div className="space-y-2 text-sm text-indigo-200">
                <p>📞 +994 (12) 345-67-89</p>
                <p>📧 info@finit.az</p>
                <p>🏢 {t('footer.address')}</p>
                <p>🕐 {t('footer.hours')}</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-lg mb-4">{t('footer.sections')}</h3>
              <div className="space-y-2 text-sm text-indigo-200">
                <button onClick={() => handleNavigate('dashboard')} className="block hover:text-white transition-colors">
                  {t('nav.dashboard')}
                </button>
                <button onClick={() => handleNavigate('courses')} className="block hover:text-white transition-colors">
                  {t('nav.courses')}
                </button>
                <button onClick={() => handleNavigate('calculators')} className="block hover:text-white transition-colors">
                  {t('nav.calculators')}
                </button>
                <button onClick={() => handleNavigate('feedback')} className="block hover:text-white transition-colors">
                  {t('nav.feedback')}
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-lg mb-4">{t('footer.features')}</h3>
              <div className="space-y-2 text-sm text-indigo-200">
                <p>✓ {t('footer.feature1')}</p>
                <p>✓ {t('footer.feature2')}</p>
                <p>✓ {t('footer.feature3')}</p>
                <p>✓ {t('footer.feature4')}</p>
                <p>✓ {t('footer.feature5')}</p>
                <p>✓ {t('footer.feature6')}</p>
              </div>
            </motion.div>
          </div>

          <motion.div 
            className="border-t border-indigo-700 mt-8 pt-8 text-center text-sm text-indigo-200"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <p>© 2025 FinIT. {t('footer.rights')}</p>
            <p className="mt-2">{t('footer.tagline')}</p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}