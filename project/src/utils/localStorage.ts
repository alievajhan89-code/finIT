// Простая система локального хранения данных без Supabase

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description: string;
  date: string;
  user_email: string;
}

export interface Goal {
  id: string;
  title: string;
  target_amount: number;
  current_amount: number;
  deadline: string;
  user_email: string;
}

export interface CourseProgress {
  course_id: string;
  completed_lessons: string[];
  quiz_score: number;
  completed: boolean;
}

// Получить текущего пользователя
export const getCurrentUser = () => {
  const user = localStorage.getItem('finit_current_user');
  return user ? JSON.parse(user) : null;
};

// Транзакции
export const getTransactions = (): Transaction[] => {
  const user = getCurrentUser();
  if (!user) return [];
  
  const key = `finit_transactions_${user.email}`;
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

export const saveTransactions = (transactions: Transaction[]) => {
  const user = getCurrentUser();
  if (!user) return;
  
  const key = `finit_transactions_${user.email}`;
  localStorage.setItem(key, JSON.stringify(transactions));
};

export const addTransaction = (transaction: Omit<Transaction, 'id' | 'user_email'>): Transaction => {
  const user = getCurrentUser();
  if (!user) throw new Error('No user logged in');
  
  const transactions = getTransactions();
  const newTransaction: Transaction = {
    ...transaction,
    id: `trans_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    user_email: user.email
  };
  
  transactions.push(newTransaction);
  saveTransactions(transactions);
  return newTransaction;
};

export const deleteTransaction = (id: string) => {
  const transactions = getTransactions();
  const filtered = transactions.filter(t => t.id !== id);
  saveTransactions(filtered);
};

// Цели
export const getGoals = (): Goal[] => {
  const user = getCurrentUser();
  if (!user) return [];
  
  const key = `finit_goals_${user.email}`;
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

export const saveGoals = (goals: Goal[]) => {
  const user = getCurrentUser();
  if (!user) return;
  
  const key = `finit_goals_${user.email}`;
  localStorage.setItem(key, JSON.stringify(goals));
};

export const addGoal = (goal: Omit<Goal, 'id' | 'user_email'>): Goal => {
  const user = getCurrentUser();
  if (!user) throw new Error('No user logged in');
  
  const goals = getGoals();
  const newGoal: Goal = {
    ...goal,
    id: `goal_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    user_email: user.email
  };
  
  goals.push(newGoal);
  saveGoals(goals);
  return newGoal;
};

export const updateGoal = (id: string, updates: Partial<Goal>) => {
  const goals = getGoals();
  const index = goals.findIndex(g => g.id === id);
  if (index !== -1) {
    goals[index] = { ...goals[index], ...updates };
    saveGoals(goals);
  }
};

export const deleteGoal = (id: string) => {
  const goals = getGoals();
  const filtered = goals.filter(g => g.id !== id);
  saveGoals(filtered);
};

// Прогресс курсов
export const getCourseProgress = (): Record<string, CourseProgress> => {
  const user = getCurrentUser();
  if (!user) return {};
  
  const key = `finit_course_progress_${user.email}`;
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : {};
};

export const saveCourseProgress = (progress: Record<string, CourseProgress>) => {
  const user = getCurrentUser();
  if (!user) return;
  
  const key = `finit_course_progress_${user.email}`;
  localStorage.setItem(key, JSON.stringify(progress));
};

export const updateCourseProgress = (courseId: string, updates: Partial<CourseProgress>) => {
  const progress = getCourseProgress();
  
  if (!progress[courseId]) {
    progress[courseId] = {
      course_id: courseId,
      completed_lessons: [],
      quiz_score: 0,
      completed: false
    };
  }
  
  progress[courseId] = { ...progress[courseId], ...updates };
  saveCourseProgress(progress);
};

export const markLessonComplete = (courseId: string, lessonId: string) => {
  const progress = getCourseProgress();
  
  if (!progress[courseId]) {
    progress[courseId] = {
      course_id: courseId,
      completed_lessons: [],
      quiz_score: 0,
      completed: false
    };
  }
  
  if (!progress[courseId].completed_lessons.includes(lessonId)) {
    progress[courseId].completed_lessons.push(lessonId);
    saveCourseProgress(progress);
  }
};

export const setQuizScore = (courseId: string, score: number) => {
  updateCourseProgress(courseId, { quiz_score: score });
  
  // Если набрали 80%+, отмечаем курс как завершенный
  if (score >= 80) {
    updateCourseProgress(courseId, { completed: true });
  }
};
