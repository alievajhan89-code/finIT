import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Shield, AlertTriangle, CheckCircle, XCircle, Lock, Globe, Server, Eye, Search } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

interface SecurityResult {
  url: string;
  isSecure: boolean;
  score: number;
  checks: {
    https: boolean;
    validDomain: boolean;
    suspiciousPatterns: boolean;
    certificateValid: boolean;
    reputationScore: number;
  };
  risks: string[];
  recommendations: string[];
}

export function SecurityChecker() {
  const { t } = useApp();
  const [url, setUrl] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState<SecurityResult | null>(null);

  const checkWebsiteSecurity = async (websiteUrl: string): Promise<SecurityResult> => {
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000));

    let score = 100;
    const risks: string[] = [];
    const recommendations: string[] = [];

    // HTTPS check
    const hasHttps = websiteUrl.toLowerCase().startsWith('https://');
    if (!hasHttps) {
      score -= 30;
      risks.push('Сайт не использует защищенное HTTPS соединение');
      recommendations.push('Избегайте ввода личных данных на этом сайте');
    }

    // Domain validation
    const validDomainPattern = /^https?:\/\/(www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}/;
    const validDomain = validDomainPattern.test(websiteUrl);
    if (!validDomain) {
      score -= 40;
      risks.push('Неверный формат доменного имени');
      recommendations.push('Проверьте правильность URL адреса');
    }

    // Suspicious patterns
    const suspiciousPatterns = [
      'login', 'verify', 'account', 'secure', 'update', 'confirm',
      'banking', 'paypal', 'amazon', 'ebay', 'wallet', 'crypto'
    ];
    const hasSuspiciousPattern = suspiciousPatterns.some(pattern => 
      websiteUrl.toLowerCase().includes(pattern)
    );
    if (hasSuspiciousPattern && !hasHttps) {
      score -= 20;
      risks.push('Подозрительные ключевые слова в URL без HTTPS');
      recommendations.push('Будьте осторожны! Возможная фишинговая атака');
    }

    // IP address check
    const isIpAddress = /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/.test(websiteUrl);
    if (isIpAddress) {
      score -= 25;
      risks.push('Использование IP адреса вместо доменного имени');
      recommendations.push('Легитимные сайты обычно используют доменные имена');
    }

    // Short URLs
    const shortUrlPatterns = ['bit.ly', 'tinyurl', 'goo.gl', 't.co', 'ow.ly'];
    const isShortUrl = shortUrlPatterns.some(pattern => websiteUrl.includes(pattern));
    if (isShortUrl) {
      score -= 15;
      risks.push('Использование сервиса сокращения ссылок');
      recommendations.push('Короткие ссылки могут скрывать реальный адрес сайта');
    }

    // Certificate simulation (would be real API call in production)
    const certificateValid = hasHttps;

    // Reputation score (simulated)
    let reputationScore = 70;
    if (hasHttps) reputationScore += 20;
    if (validDomain) reputationScore += 10;

    // Domain age simulation
    const commonDomains = ['google', 'facebook', 'youtube', 'amazon', 'microsoft', 'apple'];
    const isWellKnown = commonDomains.some(domain => websiteUrl.toLowerCase().includes(domain));
    if (isWellKnown) {
      reputationScore = 100;
      recommendations.push('Известный и проверенный сайт');
    }

    // Typosquatting check
    const typoPatterns = ['g00gle', 'faceb00k', 'amaz0n', 'micr0soft', 'paypa1'];
    const hasTypo = typoPatterns.some(pattern => websiteUrl.toLowerCase().includes(pattern));
    if (hasTypo) {
      score -= 50;
      risks.push('КРИТИЧЕСКАЯ ОПАСНОСТЬ: Подозрение на typosquatting (поддельный сайт)');
      recommendations.push('НЕ ВВОДИТЕ ДАННЫЕ! Это может быть фишинговый сайт');
    }

    if (score < 0) score = 0;

    return {
      url: websiteUrl,
      isSecure: score >= 70,
      score,
      checks: {
        https: hasHttps,
        validDomain,
        suspiciousPatterns: !hasSuspiciousPattern,
        certificateValid,
        reputationScore
      },
      risks,
      recommendations
    };
  };

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setIsChecking(true);
    try {
      const result = await checkWebsiteSecurity(url);
      setResult(result);
    } catch (error) {
      console.error('Error checking security:', error);
    } finally {
      setIsChecking(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 dark:text-green-400';
    if (score >= 60) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-100 dark:bg-green-900/20';
    if (score >= 60) return 'bg-yellow-100 dark:bg-yellow-900/20';
    return 'bg-red-100 dark:bg-red-900/20';
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2>🛡️ AI Проверка безопасности сайтов</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Проверьте безопасность любого веб-сайта перед использованием
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center">
                <Shield className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <CardTitle>Проверить сайт</CardTitle>
                <CardDescription>Введите URL адрес для анализа безопасности</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCheck} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="url">URL адрес сайта</Label>
                <div className="flex space-x-2">
                  <Input
                    id="url"
                    type="text"
                    placeholder="https://example.com"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    required
                  />
                  <Button
                    type="submit"
                    disabled={isChecking}
                    className="bg-gradient-to-r from-indigo-600 to-purple-600"
                  >
                    {isChecking ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                        >
                          <Search className="h-4 w-4 mr-2" />
                        </motion.div>
                        Проверка...
                      </>
                    ) : (
                      <>
                        <Search className="h-4 w-4 mr-2" />
                        Проверить
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="space-y-4"
          >
            {/* Overall Score */}
            <Card className={getScoreBgColor(result.score)}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {result.score >= 80 ? (
                      <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" />
                    ) : result.score >= 60 ? (
                      <AlertTriangle className="h-12 w-12 text-yellow-600 dark:text-yellow-400" />
                    ) : (
                      <XCircle className="h-12 w-12 text-red-600 dark:text-red-400" />
                    )}
                    <div>
                      <h3 className={`text-2xl ${getScoreColor(result.score)}`}>
                        Оценка безопасности: {result.score}/100
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {result.isSecure
                          ? '✅ Сайт относительно безопасен'
                          : '⚠️ Обнаружены проблемы безопасности'}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Security Checks */}
            <Card>
              <CardHeader>
                <CardTitle>Результаты проверки</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Lock className="h-5 w-5 text-gray-500" />
                    <span>HTTPS соединение</span>
                  </div>
                  {result.checks.https ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-600" />
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Globe className="h-5 w-5 text-gray-500" />
                    <span>Валидный домен</span>
                  </div>
                  {result.checks.validDomain ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-600" />
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Eye className="h-5 w-5 text-gray-500" />
                    <span>Отсутствие подозрительных паттернов</span>
                  </div>
                  {result.checks.suspiciousPatterns ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-600" />
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Server className="h-5 w-5 text-gray-500" />
                    <span>Репутация сайта</span>
                  </div>
                  <span className={`font-medium ${
                    result.checks.reputationScore >= 80 ? 'text-green-600' :
                    result.checks.reputationScore >= 60 ? 'text-yellow-600' :
                    'text-red-600'
                  }`}>
                    {result.checks.reputationScore}/100
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Risks */}
            {result.risks.length > 0 && (
              <Card className="border-red-200 dark:border-red-800">
                <CardHeader>
                  <CardTitle className="text-red-600 dark:text-red-400 flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2" />
                    Обнаруженные риски
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {result.risks.map((risk, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start space-x-2"
                      >
                        <XCircle className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{risk}</span>
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Recommendations */}
            {result.recommendations.length > 0 && (
              <Card className="border-blue-200 dark:border-blue-800">
                <CardHeader>
                  <CardTitle className="text-blue-600 dark:text-blue-400 flex items-center">
                    <Shield className="h-5 w-5 mr-2" />
                    Рекомендации
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {result.recommendations.map((rec, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start space-x-2"
                      >
                        <CheckCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{rec}</span>
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
