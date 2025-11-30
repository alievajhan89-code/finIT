import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { MessageSquare, Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { useApp } from '../contexts/AppContext';

export function Feedback() {
  const { t } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Симуляция отправки
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success(t('feedback.successMessage'));

    // Сброс формы через 3 секунды
    setTimeout(() => {
      setName('');
      setEmail('');
      setCategory('');
      setMessage('');
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2>{t('feedback.title')}</h2>
        <p className="text-gray-600 dark:text-gray-400">{t('feedback.subtitle')}</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Contact Cards */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="h-full hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mb-2">
                <Phone className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <CardTitle>{t('feedback.phone')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <a href="tel:+994123456789" className="block text-indigo-600 hover:underline">
                +994 (12) 345-67-89
              </a>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t('feedback.hotline')}</p>
              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 pt-2">
                <Clock className="h-4 w-4 mr-2" />
                <span>{t('feedback.hours')}</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="h-full hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-2">
                <Mail className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <CardTitle>{t('feedback.email')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <a href="mailto:support@finit.az" className="block text-purple-600 hover:underline">
                support@finit.az
              </a>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t('feedback.techSupport')}</p>
              <a href="mailto:info@finit.az" className="block text-purple-600 hover:underline pt-2">
                info@finit.az
              </a>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t('feedback.generalQuestions')}</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="h-full hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-2">
                <MapPin className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <CardTitle>{t('feedback.address')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-gray-700 dark:text-gray-300" style={{ whiteSpace: 'pre-line' }}>
                {t('feedback.officeAddress')}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 pt-2">{t('feedback.postalCode')}</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Feedback Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center">
                <MessageSquare className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <CardTitle>{t('feedback.formTitle')}</CardTitle>
                <CardDescription>
                  {t('feedback.formSubtitle')}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {isSubmitted ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-12"
              >
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-2xl mb-2">{t('feedback.thankYou')}</h3>
                <p className="text-gray-600 dark:text-gray-400">{t('feedback.successMessage')}</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">{t('feedback.name')}</Label>
                    <Input
                      id="name"
                      placeholder={t('feedback.namePlaceholder')}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">{t('feedback.email')}</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder={t('feedback.emailPlaceholder')}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">{t('feedback.category')}</Label>
                  <Select value={category} onValueChange={setCategory} required>
                    <SelectTrigger>
                      <SelectValue placeholder={t('feedback.categoryPlaceholder')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="support">{t('feedback.categorySupport')}</SelectItem>
                      <SelectItem value="feature">{t('feedback.categoryFeature')}</SelectItem>
                      <SelectItem value="bug">{t('feedback.categoryBug')}</SelectItem>
                      <SelectItem value="question">{t('feedback.categoryQuestion')}</SelectItem>
                      <SelectItem value="partnership">{t('feedback.categoryPartnership')}</SelectItem>
                      <SelectItem value="other">{t('feedback.categoryOther')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">{t('feedback.message')}</Label>
                  <Textarea
                    id="message"
                    placeholder={t('feedback.messagePlaceholder')}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={6}
                    required
                  />
                </div>

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      {t('feedback.sending')}
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      {t('feedback.send')}
                    </>
                  )}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* FAQ Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>{t('feedback.faqTitle')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h4 className="font-medium dark:text-white">{t('feedback.faq1Q')}</h4>
              <p className="text-gray-600 dark:text-gray-400">{t('feedback.faq1A')}</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium dark:text-white">{t('feedback.faq2Q')}</h4>
              <p className="text-gray-600 dark:text-gray-400">{t('feedback.faq2A')}</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium dark:text-white">{t('feedback.faq3Q')}</h4>
              <p className="text-gray-600 dark:text-gray-400">{t('feedback.faq3A')}</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
