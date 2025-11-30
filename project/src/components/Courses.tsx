import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { BookOpen, Clock, Award, CheckCircle } from 'lucide-react';
import { courses } from '../data/courses';
import { projectId } from '../utils/supabase/info';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from '../contexts/AppContext';

interface CoursesProps {
  accessToken: string;
  onSelectCourse: (courseId: string) => void;
}

interface CourseProgress {
  courseId: string;
  completedLessons: string[];
  lastAccessed: string;
}

export function Courses({ accessToken, onSelectCourse }: CoursesProps) {
  const { t } = useApp();
  const [courseProgress, setCourseProgress] = useState<CourseProgress[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Course translation keys mapping
  const getCourseTranslation = (courseId: string) => {
    const translations: Record<string, { name: string; desc: string }> = {
      'budgeting-basics': { name: 'course.budgeting.name', desc: 'course.budgeting.desc' },
      'investing-101': { name: 'course.investing.name', desc: 'course.investing.desc' },
      'credit-debt-management': { name: 'course.creditdebt.name', desc: 'course.creditdebt.desc' },
      'security-basics': { name: 'course.security.name', desc: 'course.security.desc' },
    };
    return translations[courseId] || { name: '', desc: '' };
  };

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-f394e66d/course-progress`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );
      const data = await response.json();
      setCourseProgress(data.progress || []);
    } catch (error) {
      console.error('Error fetching course progress:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getProgress = (courseId: string) => {
    const progress = courseProgress.find(p => p.courseId === courseId);
    const course = courses.find(c => c.id === courseId);
    
    if (!progress || !course) return 0;
    
    const totalLessons = course.lessons.length;
    const completedLessons = progress.completedLessons.length;
    
    return (completedLessons / totalLessons) * 100;
  };

  const isStarted = (courseId: string) => {
    return courseProgress.some(p => p.courseId === courseId);
  };

  const isCompleted = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    const progress = courseProgress.find(p => p.courseId === courseId);
    
    if (!course || !progress) return false;
    
    return progress.completedLessons.length === course.lessons.length;
  };

  const getLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'beginner':
        return 'bg-green-100 text-green-800';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2>{t('courses.title')}</h2>
        <p className="text-gray-600 dark:text-gray-300">
          {t('courses.subtitle')}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">{t('courses.totalCourses')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{courses.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">{t('courses.inProgress')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-blue-600">
              {courseProgress.filter(p => {
                const course = courses.find(c => c.id === p.courseId);
                return course && p.completedLessons.length < course.lessons.length;
              }).length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">{t('courses.completed')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">
              {courseProgress.filter(p => {
                const course = courses.find(c => c.id === p.courseId);
                return course && p.completedLessons.length === course.lessons.length;
              }).length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => {
          const progress = getProgress(course.id);
          const started = isStarted(course.id);
          const completed = isCompleted(course.id);

          const translation = getCourseTranslation(course.id);
          const translatedName = translation.name ? t(translation.name) : course.title;
          const translatedDesc = translation.desc ? t(translation.desc) : course.description;

          return (
            <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video overflow-hidden bg-gray-200">
                <ImageWithFallback
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-xl">{translatedName}</CardTitle>
                  {completed && (
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0" />
                  )}
                </div>
                <CardDescription className="line-clamp-2">
                  {translatedDesc}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <Badge className={getLevelColor(course.level)}>
                    {course.level}
                  </Badge>
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-4 w-4 mr-1" />
                    {course.duration}
                  </div>
                </div>

                <div className="flex items-center text-sm text-gray-600">
                  <BookOpen className="h-4 w-4 mr-2" />
                  {course.lessons.length} Lessons
                </div>

                {started && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-300">{t('goals.progress')}</span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} />
                  </div>
                )}

                <Button 
                  className="w-full" 
                  onClick={() => onSelectCourse(course.id)}
                  variant={completed ? 'outline' : 'default'}
                >
                  {completed ? t('courses.reviewCourse') : started ? t('courses.continueLearning') : t('courses.startCourse')}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}