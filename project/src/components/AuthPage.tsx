import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { AlertCircle, DollarSign, TrendingUp, Shield, BookOpen } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';
import { useApp } from '../contexts/AppContext';

interface AuthPageProps {
  onAuthSuccess: (accessToken: string) => void;
}

export function AuthPage({ onAuthSuccess }: AuthPageProps) {
  const { t } = useApp();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Signup form state
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');

  const supabase = createClient(
    `https://${projectId}.supabase.co`,
    publicAnonKey
  );

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Проверяем, существует ли пользователь в localStorage
      const usersData = localStorage.getItem('finit_users') || '[]';
      const users = JSON.parse(usersData);
      
      // Пытаемся войти через Supabase
      const { data, error } = await supabase.auth.signInWithPassword({
        email: loginEmail,
        password: loginPassword,
      });

      if (error) {
        // Если не получилось войти через Supabase, проверяем локальных пользователей
        const localUser = users.find((u: any) => u.email === loginEmail && u.password === loginPassword);
        
        if (localUser) {
          // Загружаем данные локального пользователя
          localStorage.setItem('finit_current_user', JSON.stringify({
            email: localUser.email,
            name: localUser.name,
            registrationDate: localUser.registrationDate
          }));
          
          onAuthSuccess('local_' + Date.now());
        } else {
          throw new Error('Неверный email или пароль');
        }
      } else if (data.session?.access_token) {
        // Успешный вход через Supabase
        localStorage.setItem('finit_current_user', JSON.stringify({
          email: loginEmail,
          name: data.user?.user_metadata?.name || 'User',
          token: data.session.access_token
        }));
        
        onAuthSuccess(data.session.access_token);
      }
    } catch (err: any) {
      console.error('Login error:', err);
      setError(err.message || 'Ошибка входа');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (signupPassword !== signupConfirmPassword) {
      setError('Пароли не совпадают');
      return;
    }

    if (signupPassword.length < 6) {
      setError('Пароль должен быть не менее 6 символов');
      return;
    }

    setIsLoading(true);

    try {
      const registrationDate = new Date().toISOString();
      
      // Сохраняем пользователя в список всех пользователей
      const usersData = localStorage.getItem('finit_users') || '[]';
      const users = JSON.parse(usersData);
      
      // Проверяем, не существует ли уже пользователь с таким email
      if (users.some((u: any) => u.email === signupEmail)) {
        setError('Пользователь с таким email уже существует');
        setIsLoading(false);
        return;
      }
      
      const newUser = {
        email: signupEmail,
        password: signupPassword,
        name: signupName,
        registrationDate: registrationDate
      };
      
      users.push(newUser);
      localStorage.setItem('finit_users', JSON.stringify(users));

      // Сохраняем данные текущего пользователя
      localStorage.setItem('finit_current_user', JSON.stringify({
        email: signupEmail,
        name: signupName,
        registrationDate: registrationDate
      }));

      // Инициализируем пустые данные для нового пользователя
      localStorage.setItem('finit_transactions', JSON.stringify([]));
      localStorage.setItem('finit_goals', JSON.stringify([]));
      localStorage.setItem('finit_course_progress', JSON.stringify({}));
      localStorage.setItem('finit_certificates', JSON.stringify([]));

      // Автоматический вход после регистрации
      onAuthSuccess('local_' + Date.now());
    } catch (err: any) {
      console.error('Registration error:', err);
      setError(err.message || 'Ошибка регистрации');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 p-4 overflow-hidden relative">
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 opacity-30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
      >
        <motion.div
          className="absolute top-10 left-10 w-72 h-72 bg-indigo-400 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 20,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-96 h-96 bg-purple-400 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 15,
            ease: "easeInOut"
          }}
        />
      </motion.div>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
        {/* Left Side - Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:block space-y-8"
        >
          <div>
            <motion.h1 
              className="text-5xl mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              FinIT
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-700"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Ваш личный финансовый трекер и образовательная платформа
            </motion.p>
          </div>

          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <motion.div 
              className="flex items-start space-x-4"
              whileHover={{ x: 10 }}
            >
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <h3 className="text-lg mb-1">Управление финансами</h3>
                <p className="text-gray-600">Отслеживайте доходы и расходы, ставьте цели</p>
              </div>
            </motion.div>

            <motion.div 
              className="flex items-start space-x-4"
              whileHover={{ x: 10 }}
            >
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="text-lg mb-1">Обучение</h3>
                <p className="text-gray-600">9 полных курсов по финансовой грамотности</p>
              </div>
            </motion.div>

            <motion.div 
              className="flex items-start space-x-4"
              whileHover={{ x: 10 }}
            >
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg mb-1">Безопасность</h3>
                <p className="text-gray-600">Ваши данные защищены и зашифрованы</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Right Side - Auth Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="w-full shadow-2xl">
            <CardHeader className="text-center">
              <motion.div 
                className="flex justify-center mb-4"
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                  ease: "easeInOut"
                }}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                  <DollarSign className="w-10 h-10 text-white" />
                </div>
              </motion.div>
              <CardTitle className="text-3xl">FinIT</CardTitle>
              <CardDescription>Финансовый трекер и обучающая платформа</CardDescription>
            </CardHeader>
            <CardContent>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Alert variant="destructive" className="mb-4">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                </motion.div>
              )}

              <Tabs defaultValue="login" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="login">Вход</TabsTrigger>
                  <TabsTrigger value="signup">Регистрация</TabsTrigger>
                </TabsList>

                <TabsContent value="login">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="login-email">Email</Label>
                      <Input
                        id="login-email"
                        type="email"
                        placeholder="email@example.com"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="login-password">Пароль</Label>
                      <Input
                        id="login-password"
                        type="password"
                        placeholder="••••••••"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        required
                      />
                    </div>

                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        type="submit"
                        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                        disabled={isLoading}
                      >
                        {isLoading ? 'Вход...' : 'Войти'}
                      </Button>
                    </motion.div>
                  </form>
                </TabsContent>

                <TabsContent value="signup">
                  <form onSubmit={handleSignup} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="signup-name">Полное имя</Label>
                      <Input
                        id="signup-name"
                        placeholder="Иван Иванов"
                        value={signupName}
                        onChange={(e) => setSignupName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-email">Email</Label>
                      <Input
                        id="signup-email"
                        type="email"
                        placeholder="email@example.com"
                        value={signupEmail}
                        onChange={(e) => setSignupEmail(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-password">Пароль</Label>
                      <Input
                        id="signup-password"
                        type="password"
                        placeholder="••••••••"
                        value={signupPassword}
                        onChange={(e) => setSignupPassword(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-confirm">Подтвердите пароль</Label>
                      <Input
                        id="signup-confirm"
                        type="password"
                        placeholder="••••••••"
                        value={signupConfirmPassword}
                        onChange={(e) => setSignupConfirmPassword(e.target.value)}
                        required
                      />
                    </div>

                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        type="submit"
                        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                        disabled={isLoading}
                      >
                        {isLoading ? 'Создание аккаунта...' : 'Создать аккаунт'}
                      </Button>
                    </motion.div>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}