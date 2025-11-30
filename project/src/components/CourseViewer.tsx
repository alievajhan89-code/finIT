import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { 
  ArrowLeft, 
  CheckCircle, 
  Circle, 
  Award,
  BookOpen,
  Clock
} from 'lucide-react';
import { courses, Course, Lesson, QuizQuestion } from '../data/courses';
import { projectId } from '../utils/supabase/info';
import ReactMarkdown from 'react-markdown';
import { Certificate } from './Certificate';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';

interface CourseViewerProps {
  courseId: string;
  accessToken: string;
  onBack: () => void;
  userName?: string;
}

interface CourseProgress {
  courseId: string;
  completedLessons: string[];
  lastAccessed: string;
}

interface QuizResult {
  score: number;
  totalQuestions: number;
  percentage: number;
  submittedAt: string;
}

export function CourseViewer({ courseId, accessToken, onBack, userName = 'Student' }: CourseViewerProps) {
  const course = courses.find(c => c.id === courseId);
  const [currentView, setCurrentView] = useState<'overview' | 'lesson' | 'quiz'>('overview');
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [progress, setProgress] = useState<CourseProgress | null>(null);
  const [quizResults, setQuizResults] = useState<QuizResult[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<{ [key: string]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    fetchProgress();
    fetchQuizResults();
  }, []);

  const fetchProgress = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-f394e66d/course-progress?courseId=${courseId}`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );
      const data = await response.json();
      setProgress(data.progress);
    } catch (error) {
      console.error('Error fetching progress:', error);
    }
  };

  const fetchQuizResults = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-f394e66d/quiz-results?courseId=${courseId}`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );
      const data = await response.json();
      setQuizResults(data.results || []);
    } catch (error) {
      console.error('Error fetching quiz results:', error);
    }
  };

  const markLessonComplete = async (lessonId: string) => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-f394e66d/course-progress`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
          },
          body: JSON.stringify({
            courseId,
            lessonId,
            completed: true
          })
        }
      );

      if (response.ok) {
        await fetchProgress();
      }
    } catch (error) {
      console.error('Error marking lesson complete:', error);
    }
  };

  const submitQuiz = async () => {
    if (!course) return;

    let score = 0;
    course.quiz.forEach(question => {
      if (quizAnswers[question.id] === question.correctAnswer) {
        score++;
      }
    });

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-f394e66d/quiz-results`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
          },
          body: JSON.stringify({
            courseId,
            score,
            totalQuestions: course.quiz.length,
            answers: quizAnswers
          })
        }
      );

      if (response.ok) {
        setQuizSubmitted(true);
        await fetchQuizResults();
      }
    } catch (error) {
      console.error('Error submitting quiz:', error);
    }
  };

  if (!course) {
    return <div>Course not found</div>;
  }

  const isLessonCompleted = (lessonId: string) => {
    return progress?.completedLessons.includes(lessonId) || false;
  };

  const completedLessons = progress?.completedLessons.length || 0;
  const totalLessons = course.lessons.length;
  const progressPercentage = (completedLessons / totalLessons) * 100;

  const currentLesson = course.lessons[currentLessonIndex];

  const bestQuizResult = quizResults.length > 0
    ? quizResults.reduce((best, current) => 
        current.percentage > best.percentage ? current : best
      )
    : null;

  // Overview View
  if (currentView === 'overview') {
    return (
      <div className="space-y-6">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Courses
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-3xl">{course.title}</CardTitle>
                    <CardDescription className="mt-2">{course.description}</CardDescription>
                  </div>
                  {completedLessons === totalLessons && bestQuizResult && (
                    <Award className="h-8 w-8 text-yellow-500" />
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Badge>{course.level}</Badge>
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    {course.duration}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <BookOpen className="h-4 w-4 mr-2" />
                    {course.lessons.length} Lessons
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Course Progress</span>
                    <span>{completedLessons} / {totalLessons} lessons</span>
                  </div>
                  <Progress value={progressPercentage} />
                </div>

                {bestQuizResult && (
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Best Quiz Score</p>
                        <p className="text-2xl text-green-600">
                          {bestQuizResult.percentage.toFixed(0)}%
                        </p>
                      </div>
                      <Award className="h-8 w-8 text-green-600" />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Course Lessons</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {course.lessons.map((lesson, index) => (
                    <div
                      key={lesson.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                      onClick={() => {
                        setCurrentLessonIndex(index);
                        setCurrentView('lesson');
                      }}
                    >
                      <div className="flex items-center space-x-4">
                        {isLessonCompleted(lesson.id) ? (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        ) : (
                          <Circle className="h-5 w-5 text-gray-400" />
                        )}
                        <div>
                          <p>Lesson {index + 1}: {lesson.title}</p>
                          <p className="text-sm text-gray-500">{lesson.duration}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        {isLessonCompleted(lesson.id) ? 'Review' : 'Start'}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>Final Quiz</CardTitle>
                <CardDescription>Test your knowledge</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center py-4">
                  <div className="text-4xl mb-2">{course.quiz.length}</div>
                  <p className="text-sm text-gray-600">Questions</p>
                </div>

                {quizResults.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">Attempts: {quizResults.length}</p>
                    <p className="text-sm text-gray-600">
                      Best Score: {bestQuizResult?.percentage.toFixed(0)}%
                    </p>
                  </div>
                )}

                <Button 
                  className="w-full" 
                  onClick={() => {
                    setCurrentView('quiz');
                    setQuizAnswers({});
                    setQuizSubmitted(false);
                  }}
                  disabled={completedLessons < totalLessons}
                >
                  {completedLessons < totalLessons 
                    ? 'Complete all lessons first' 
                    : quizResults.length > 0 
                    ? 'Retake Quiz' 
                    : 'Start Quiz'}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Lesson View
  if (currentView === 'lesson' && currentLesson) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => setCurrentView('overview')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Overview
          </Button>
          <span className="text-sm text-gray-600">
            Lesson {currentLessonIndex + 1} of {totalLessons}
          </span>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">{currentLesson.title}</CardTitle>
                <CardDescription>{currentLesson.duration}</CardDescription>
              </div>
              {isLessonCompleted(currentLesson.id) && (
                <CheckCircle className="h-6 w-6 text-green-600" />
              )}
            </div>
          </CardHeader>
          <CardContent className="prose max-w-none">
            <ReactMarkdown>{currentLesson.content}</ReactMarkdown>
          </CardContent>
        </Card>

        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => {
              if (currentLessonIndex > 0) {
                setCurrentLessonIndex(currentLessonIndex - 1);
              }
            }}
            disabled={currentLessonIndex === 0}
          >
            Previous Lesson
          </Button>

          {!isLessonCompleted(currentLesson.id) && (
            <Button onClick={() => markLessonComplete(currentLesson.id)}>
              <CheckCircle className="h-4 w-4 mr-2" />
              Mark as Complete
            </Button>
          )}

          <Button
            onClick={() => {
              if (currentLessonIndex < totalLessons - 1) {
                setCurrentLessonIndex(currentLessonIndex + 1);
              } else {
                setCurrentView('overview');
              }
            }}
          >
            {currentLessonIndex < totalLessons - 1 ? 'Next Lesson' : 'Finish'}
          </Button>
        </div>
      </div>
    );
  }

  // Quiz View
  if (currentView === 'quiz') {
    const score = quizSubmitted 
      ? course.quiz.filter(q => quizAnswers[q.id] === q.correctAnswer).length
      : 0;
    const percentage = quizSubmitted ? (score / course.quiz.length) * 100 : 0;

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <Button variant="ghost" onClick={() => setCurrentView('overview')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Overview
        </Button>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Final Quiz</CardTitle>
            <CardDescription>
              Test your knowledge of {course.title}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {!quizSubmitted ? (
              <>
                {course.quiz.map((question, index) => (
                  <div key={question.id} className="space-y-4">
                    <p className="font-medium">
                      {index + 1}. {question.question}
                    </p>
                    <RadioGroup
                      value={quizAnswers[question.id]?.toString()}
                      onValueChange={(value) => 
                        setQuizAnswers({ ...quizAnswers, [question.id]: parseInt(value) })
                      }
                    >
                      {question.options.map((option, optionIndex) => (
                        <div key={optionIndex} className="flex items-center space-x-2">
                          <RadioGroupItem 
                            value={optionIndex.toString()} 
                            id={`${question.id}-${optionIndex}`} 
                          />
                          <Label htmlFor={`${question.id}-${optionIndex}`} className="cursor-pointer">
                            {option}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                ))}

                <Button 
                  className="w-full" 
                  onClick={submitQuiz}
                  disabled={Object.keys(quizAnswers).length < course.quiz.length}
                >
                  Submit Quiz
                </Button>
              </>
            ) : (
              <div className="space-y-6">
                <div className="text-center py-8">
                  <div className={`text-6xl mb-4 ${percentage >= 70 ? 'text-green-600' : 'text-orange-600'}`}>
                    {percentage.toFixed(0)}%
                  </div>
                  <p className="text-xl mb-2">
                    {percentage >= 70 ? '🎉 Congratulations!' : 'Keep Learning!'}
                  </p>
                  <p className="text-gray-600">
                    You scored {score} out of {course.quiz.length}
                  </p>
                  
                  {percentage >= 70 && completedLessons === totalLessons && (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button className="mt-4" variant="outline">
                          <Award className="h-4 w-4 mr-2" />
                          Get Certificate
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>Your Certificate</DialogTitle>
                        </DialogHeader>
                        <Certificate
                          courseName={course.title}
                          userName={userName}
                          completionDate={new Date().toISOString()}
                          score={Math.round(percentage)}
                        />
                      </DialogContent>
                    </Dialog>
                  )}
                </div>

                {course.quiz.map((question, index) => {
                  const userAnswer = quizAnswers[question.id];
                  const isCorrect = userAnswer === question.correctAnswer;

                  return (
                    <div key={question.id} className="space-y-2">
                      <p className="font-medium">
                        {index + 1}. {question.question}
                      </p>
                      <div className="space-y-1">
                        {question.options.map((option, optionIndex) => {
                          const isUserAnswer = userAnswer === optionIndex;
                          const isCorrectAnswer = question.correctAnswer === optionIndex;

                          return (
                            <div
                              key={optionIndex}
                              className={`p-2 rounded ${
                                isCorrectAnswer
                                  ? 'bg-green-100 border-green-500'
                                  : isUserAnswer
                                  ? 'bg-red-100 border-red-500'
                                  : 'bg-gray-50'
                              } border`}
                            >
                              {option}
                              {isCorrectAnswer && ' ✓'}
                              {isUserAnswer && !isCorrect && ' ✗'}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}

                <div className="flex space-x-4">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => setCurrentView('overview')}
                  >
                    Return to Overview
                  </Button>
                  <Button 
                    className="flex-1"
                    onClick={() => {
                      setQuizAnswers({});
                      setQuizSubmitted(false);
                    }}
                  >
                    Retake Quiz
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
}
