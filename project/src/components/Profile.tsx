import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Award, BookOpen, TrendingUp, LogOut, User } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { createClient } from '@supabase/supabase-js';
import { courses } from '../data/courses';
import { useApp } from '../contexts/AppContext';

interface ProfileProps {
  accessToken: string;
  onLogout: () => void;
}

interface UserProfile {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

interface CourseProgress {
  courseId: string;
  completedLessons: string[];
  lastAccessed: string;
}

interface QuizResult {
  courseId: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  submittedAt: string;
}

export function Profile({ accessToken, onLogout }: ProfileProps) {
  const { t, formatCurrency } = useApp();
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [courseProgress, setCourseProgress] = useState<CourseProgress[]>([]);
  const [quizResults, setQuizResults] = useState<QuizResult[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Fetch user profile
      const userResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-f394e66d/user`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );
      const userData = await userResponse.json();
      setUserProfile(userData.user);

      // Fetch course progress
      const progressResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-f394e66d/course-progress`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );
      const progressData = await progressResponse.json();
      setCourseProgress(progressData.progress || []);

      // Fetch quiz results
      const quizResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-f394e66d/quiz-results`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );
      const quizData = await quizResponse.json();
      setQuizResults(quizData.results || []);

      // Fetch transactions
      const transResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-f394e66d/transactions`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );
      const transData = await transResponse.json();
      setTransactions(transData.transactions || []);
    } catch (error) {
      console.error('Error fetching profile data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    const supabase = createClient(
      `https://${projectId}.supabase.co`,
      publicAnonKey
    );
    await supabase.auth.signOut();
    onLogout();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  const totalLessonsCompleted = courseProgress.reduce(
    (sum, p) => sum + p.completedLessons.length, 
    0
  );

  const completedCourses = courseProgress.filter(p => {
    const course = courses.find(c => c.id === p.courseId);
    return course && p.completedLessons.length === course.lessons.length;
  }).length;

  const averageQuizScore = quizResults.length > 0
    ? quizResults.reduce((sum, r) => sum + r.percentage, 0) / quizResults.length
    : 0;

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const memberSince = userProfile?.createdAt 
    ? new Date(userProfile.createdAt).toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })
    : '';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>{t('profile.title')}</h2>
          <p className="text-gray-600 dark:text-gray-300">{t('profile.subtitle')}</p>
        </div>
        <Button onClick={handleLogout} variant="outline">
          <LogOut className="h-4 w-4 mr-2" />
          {t('nav.logout')}
        </Button>
      </div>

      {/* Profile Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <CardTitle className="text-2xl">{userProfile?.name}</CardTitle>
              <CardDescription>{userProfile?.email}</CardDescription>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t('profile.memberSince')} {memberSince}</p>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">{t('profile.coursesCompleted')}</CardTitle>
            <BookOpen className="h-4 w-4 text-gray-500 dark:text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{completedCourses}</div>
            <p className="text-xs text-gray-500 dark:text-gray-400">out of {courses.length} courses</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">{t('dashboard.lessonsCompleted')}</CardTitle>
            <Award className="h-4 w-4 text-gray-500 dark:text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{totalLessonsCompleted}</div>
            <p className="text-xs text-gray-500 dark:text-gray-400">total lessons</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">{t('profile.averageQuizScore')}</CardTitle>
            <TrendingUp className="h-4 w-4 text-gray-500 dark:text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{averageQuizScore.toFixed(0)}%</div>
            <p className="text-xs text-gray-500 dark:text-gray-400">{quizResults.length} quizzes taken</p>
          </CardContent>
        </Card>
      </div>

      {/* Learning Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Learning Progress</CardTitle>
          <CardDescription>Your course achievements</CardDescription>
        </CardHeader>
        <CardContent>
          {courseProgress.length > 0 ? (
            <div className="space-y-4">
              {courseProgress.map(progress => {
                const course = courses.find(c => c.id === progress.courseId);
                if (!course) return null;

                const percentage = (progress.completedLessons.length / course.lessons.length) * 100;
                const isCompleted = percentage === 100;

                return (
                  <div key={progress.courseId} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <p>{course.title}</p>
                        {isCompleted && <Badge variant="secondary">Completed</Badge>}
                      </div>
                      <span className="text-sm text-gray-600">
                        {progress.completedLessons.length} / {course.lessons.length} lessons
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-indigo-600 h-2 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-8">
              No courses started yet. Begin your learning journey today!
            </p>
          )}
        </CardContent>
      </Card>

      {/* Quiz Results */}
      <Card>
        <CardHeader>
          <CardTitle>Quiz Results</CardTitle>
          <CardDescription>Your best scores</CardDescription>
        </CardHeader>
        <CardContent>
          {quizResults.length > 0 ? (
            <div className="space-y-3">
              {Array.from(new Set(quizResults.map(r => r.courseId))).map(courseId => {
                const course = courses.find(c => c.id === courseId);
                const courseResults = quizResults.filter(r => r.courseId === courseId);
                const bestResult = courseResults.reduce((best, current) => 
                  current.percentage > best.percentage ? current : best
                );

                return (
                  <div key={courseId} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p>{course?.title}</p>
                      <p className="text-sm text-gray-500">
                        {courseResults.length} attempt{courseResults.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className={`text-xl ${bestResult.percentage >= 70 ? 'text-green-600' : 'text-orange-600'}`}>
                        {bestResult.percentage.toFixed(0)}%
                      </p>
                      <p className="text-sm text-gray-500">
                        {bestResult.score}/{bestResult.totalQuestions}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-8">
              No quizzes taken yet
            </p>
          )}
        </CardContent>
      </Card>

      {/* Financial Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Financial Summary</CardTitle>
          <CardDescription>Your financial tracking overview</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-sm text-gray-600">Total Income</p>
              <p className="text-xl text-green-600">{formatCurrency(totalIncome)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Expenses</p>
              <p className="text-xl text-red-600">{formatCurrency(totalExpenses)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Net Balance</p>
              <p className={`text-xl ${totalIncome - totalExpenses >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(totalIncome - totalExpenses)}
              </p>
            </div>
          </div>
          <p className="text-center text-sm text-gray-500 mt-4">
            {transactions.length} transaction{transactions.length !== 1 ? 's' : ''} recorded
          </p>
        </CardContent>
      </Card>
    </div>
  );
}